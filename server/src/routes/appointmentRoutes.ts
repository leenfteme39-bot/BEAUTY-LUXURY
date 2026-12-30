import express from "express";
import {authMiddleware,adminMiddleware,} from "../middleware/authMiddleware";
import { createAppointment } from "../controllers/appointments/createAppointment";
import { getAvailableSlots } from "../controllers/appointments/getAvailableSlots";
import { getMyAppointments } from "../controllers/appointments/getMyAppointments";
import { cancelAppointment } from "../controllers/appointments/cancelAppointment";
import { getAllAppointments } from "../controllers/appointments/getAllAppointments";
import { createAdminAppointment } from "../controllers/appointments/createAdminAppointment";
const router = express.Router();

router.post("/", authMiddleware, createAppointment);
router.get("/available", getAvailableSlots);
router.get("/my", authMiddleware, getMyAppointments);
router.patch("/:id/cancel", authMiddleware, cancelAppointment);
router.get("/admin",authMiddleware,adminMiddleware,getAllAppointments);
router.post("/admin",authMiddleware,adminMiddleware,createAdminAppointment);

export default router;
