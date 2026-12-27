import express from "express"

import authRoute from "./routes/auth.route.js"
import userRoute from "./routes/user.route.js"
import chatRoute from "./routes/chat.route.js"
import { connectDB } from "./lib/database.js"
import cookieParser from "cookie-parser"
import cors from "cors"

const app = express()
const PORT = process.env.PORT;

// app.get("/", (req, res) => {
//   res.send("Hello, World!")
// })
connectDB();

app.use(cors({
  origin: "http://localhost:5173", //frontend URL
  credentials: true, //allow frontend to send cookies
}));
app.use(express.json());
app.use(cookieParser());


app.use("/api/auth",authRoute);
app.use("/api/users",userRoute);
app.use("/api/chat",chatRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
