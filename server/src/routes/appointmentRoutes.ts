import express from "express";
import { createAppointment } from "../controllers/appointmentController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/", authMiddleware, createAppointment);

export default router;
