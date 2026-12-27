import express from "express";
import { protectedRoute } from "../middleware/middleware.js";
import { getRecommendedUsers, getFriends, sendFriendRequest, acceptFriendRequest, getFriendRequests, getOutgoingFriendRequests } from "../controllers/user.control.js";

const router = express.Router();

//apply auth middleware to all routes
router.use(protectedRoute);

router.get("/",getRecommendedUsers);
router.get("/friends",getFriends);

router.post("/friend-request/:id",sendFriendRequest);
router.put("/friend-request/:id/accept",acceptFriendRequest);
//reject friend request route can be added similarly

router.get("/friend-requests",getFriendRequests);
router.get("/outgoing-friend-requests",getOutgoingFriendRequests);

export default router;