import { upsertStreamUser } from "../lib/stream.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const signup= async (req, res) => {
  const { name, password, email} = req.body;

  try {
    if(!email || !password || !name) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,5}$/;
    if(!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }
    const exUser= await User.findOne({email});
    if(exUser){
        return res.status(400).json({message:"User already exists with this email"});
    }
    const idx=Math.floor(Math.random()*100)+1;
    const randomImg=`https://api.dicebear.com/9.x/avataaars/svg?seed=${idx}`;
    const newUser=await User.create({
        name,
        email,
        password,
        profilePicture: randomImg
    })

    //Add user to stream
    try {
      await upsertStreamUser({
        id: newUser._id.toString(),
        name: newUser.name,
        image: newUser.profilePicture
      });
      console.log(`User added to Stream successfully for user ID: ${newUser._id}`);
    } catch (error) {
      console.error("Error adding user to Stream:", error);
    }

    const token=jwt.sign({userId:newUser._id},process.env.JWT_SECRET_KEY,{
        expiresIn:"7d"
    })
    res.cookie("jwt",token,{
        maxAge:7*24*60*60*1000,
        httpOnly:true,
        sameSite:"strict",
        secure:process.env.JWT_NODE_ENV==="production"
    })

    res.status(201).json({success:true, user:newUser, message:"User created successfully"});
  } catch (error) {
    console.log("Error in signup:", error);
    res.status(500).json({message:"Internal server error"});
  }
};

const login = async (req, res) => {
  const{email,password}=req.body;
  try{
    if(!email||!password){
      return res.status(400).json({message:"Please fill all the fields"});
  }
  const user=await User.findOne({email});
  if(!user){
    return res.status(401).json({message:"Invalid email or password"});
  }
  const isPasswordMatch=await user.comparePassword(password);
  if(!isPasswordMatch){
    return res.status(401).json({message:"Invalid email or password"});
  }
  
  const token=jwt.sign({userId:user._id},process.env.JWT_SECRET_KEY,{
        expiresIn:"7d"
  })
  res.cookie("jwt",token,{
        maxAge:7*24*60*60*1000,
        httpOnly:true,
        sameSite:"strict",
        secure:process.env.JWT_NODE_ENV==="production"
  })
  res.status(200).json({success:true, user, message:"Login successful"});
  
  }
  catch(error){
    console.log("Error in login:", error);
    return res.status(500).json({message:"Internal server error"});
  }

};

const logout = (req, res) => {
  res.clearCookie("jwt");
  res.status(200).json({success:true,message:"Logout successful"});
};

const onboard = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { name, bio, nativeLanguage, learningLanguage, location } = req.body;

    if (!name || !bio || !nativeLanguage || !learningLanguage || !location) {
      return res.status(400).json({ 
        message: "Please fill all the fields",
        missingFields:[
          !name ? "name" : null,
          !bio ? "bio" : null,
          !nativeLanguage ? "nativeLanguage" : null,
          !learningLanguage ? "learningLanguage" : null,
          !location ? "location" : null
        ]
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        name,
        bio,
        nativeLanguage,
        learningLanguage,
        location,
        isOnBoarded: true
      },
      { new: true }
    );

    if(!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    // Update user in Stream
    try {
      await upsertStreamUser({
        id: userId,
        name: updatedUser.name,
        image: updatedUser.profilePicture
      });
      console.log(`User updated in Stream successfully for user ID: ${userId}`);
    } catch (error) {
      console.error("Error updating user in Stream:", error);
    }

    return res.status(200).json({
      success: true,
      user: updatedUser,
      message: "Onboarding successful"
    });
  } catch (error) {
    console.log("Error in onboarding:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export { signup, login, logout , onboard };
