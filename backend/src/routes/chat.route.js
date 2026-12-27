import express from "express";
import { protectedRoute } from "../middleware/middleware.js";
import { getStreamToken } from "../controllers/chat.control.js";

const router=express.Router();

router.get("/token",protectedRoute,getStreamToken);

export default router;