import express from "express";
import { registerUser, loginUser } from "../controllers/userController";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/profile", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "Access granted",
  });
});
router.get("/admin-test",authMiddleware,adminMiddleware,(req, res) => {res.status(200).json({message: "Welcome Admin!",});});
export default router;