import express from "express";
import { signup, login, logout, onboard} from "../controllers/auth.control.js";
import { protectedRoute } from "../middleware/middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

router.post("/onboarding",protectedRoute,onboard)

//forget-password

//check if user is logged in (authenticated)
router.get("/me", protectedRoute, async (req, res) => {
    res.status(200).json({success: true, user: req.user});
});

export default router;
