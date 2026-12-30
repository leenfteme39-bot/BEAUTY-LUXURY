
import express from "express";
import { registerUser, loginUser } from "../controllers/userController";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";
import User from "../models/User";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select(
      "fullName email phone role"
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
});

router.get(
  "/admin-test",
  authMiddleware,
  adminMiddleware,
  (req, res) => {
    res.status(200).json({
      message: "Welcome Admin!",
    });
  }
);

export default router;
