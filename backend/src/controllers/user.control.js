import User from "../models/User.js";
import FriendRequest from "../models/FriendReq.js";

export async function getRecommendedUsers(req,res){
    try {
        const currentUserId=req.user.id;
        const currentUser=req.user;

        const recommendedUser=await User.find({
            $and:[
                { _id: { $ne: currentUserId } }, //exclude current user
                { _id: { $nin: currentUser.friendsList } }, //exclude current user's friends
                { isOnBoarded: true } //only onboarded users
            ]
        })
        res.status(200).json(recommendedUser);
    }
    catch (error) {
        console.error("Error fetching recommended users:", error);
        res.status(500).json({message:"Internal server error"});
    }
}

export async function getFriends(req,res){
    try{
        const user=await User.findById(req.user.id).populate("friendsList","name profilePicture bio nativeLanguage learningLanguage location");
        res.status(200).json(user.friendsList);
    }
    catch (error){
        console.error("Error fetching friends list:", error);
        res.status(500).json({message:"Internal server error"});
    }
}

export async function sendFriendRequest(req, res) {
    try{
        const myId=req.user.id;
        const {id:friendId}=req.params;
        //prevent sending request to yourself
        if(myId===friendId){
            return res.status(400).json({message:"You cannot send a friend request to yourself"});
        }
        const friend=await User.findById(friendId);
        if(!friend){
            return res.status(404).json({message:"Recipient not found"});
        }
        //check if they are already friends
        if(friend.friendsList.includes(myId)){
            return res.status(400).json({message:"You are already friends with this user"});
        }
        //check if a friend request already exists
        const existingRequest=await FriendRequest.findOne({
            $or:[
                {sender:myId, receiver:friendId},
                {sender:friendId, receiver:myId}
            ]
        });
        if(existingRequest){
            return res.status(400).json({message:"A friend request already exists between you and this user"});
        }
        const friendRequest=await FriendRequest.create({
            sender:myId,
            receiver:friendId
        });
        res.status(201).json({message:"Friend request sent successfully", friendRequest});
    }
    catch(error){
        console.error("Error sending friend request:", error);
        res.status(500).json({message:"Internal server error"});
    }
}

export async function acceptFriendRequest(req, res) {
    try{
        // const myId=req.user.id;
        const {id:requestId}=req.params;
        const friendRequest=await FriendRequest.findById(requestId);
        if(!friendRequest){
            return res.status(404).json({message:"Friend request not found"});
        }
        //Verify that the logged-in (current) user is the receiver of the friend request
        if(friendRequest.receiver.toString()!==req.user.id){
            return res.status(403).json({message:"You are not authorized to accept this friend request"});
        }
        friendRequest.status="accepted";
        await friendRequest.save();
        //Update both users' friendsList
        // $addToSet: to avoid duplicates (add elements to an array only if they do not already exist in the set)
        await User.findByIdAndUpdate(friendRequest.sender,{
            $addToSet:{friendsList:friendRequest.receiver}
        });
        await User.findByIdAndUpdate(friendRequest.receiver,{
            $addToSet:{friendsList:friendRequest.sender}
        });
        res.status(200).json({message:"Friend request accepted successfully"});
    }
    catch(error){
        console.error("Error accepting friend request:", error);
        res.status(500).json({message:"Internal server error"});
    }
}

export async function getFriendRequests(req, res) {
    try{
        const incomingReqs=await FriendRequest.find({
            receiver:req.user.id,
            status:"pending"
        }).populate("sender","name profilePicture bio nativeLanguage learningLanguage location");
        
        const acceptedReqs=await FriendRequest.find({
            sender:req.user.id,
            status:"accepted"
        }).populate("receiver","name profilePicture bio nativeLanguage learningLanguage location");
        res.status(200).json({incomingReqs, acceptedReqs});
    }
    catch(error){
        console.error("Error fetching friend requests:", error);
        res.status(500).json({message:"Internal server error"});
    }
}

export async function getOutgoingFriendRequests(req, res) { 
    try{
        const outgoingReqs=await FriendRequest.find({
            sender:req.user.id,
            status:"pending"
        }).populate("receiver","name profilePicture bio nativeLanguage learningLanguage location");
        res.status(200).json(outgoingReqs);
    }
    catch(error){
        console.error("Error fetching outgoing friend requests:", error);
        res.status(500).json({message:"Internal server error"});
    }
}