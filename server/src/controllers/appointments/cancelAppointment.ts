
import { Response } from "express";
import mongoose from "mongoose";
import Appointment from "../../models/Appointment";
import { AuthRequest } from "./appointmentTypes";

export const cancelAppointment = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const id = req.params.id;

    if (typeof id !== "string") {
      return res.status(400).json({
        message: "Invalid appointment ID",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid appointment ID",
      });
    }

    const appointment = await Appointment.findOne({
      _id: id,
      customer: req.userId,
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    if (appointment.status === "cancelled") {
      return res.status(400).json({
        message: "Appointment is already cancelled",
      });
    }

    if (appointment.startAt.getTime() <= Date.now()) {
      return res.status(400).json({
        message: "Cannot cancel an appointment that has already started",
      });
    }

    const hoursUntilAppointment =
      (appointment.startAt.getTime() - Date.now()) /
      (1000 * 60 * 60);

    if (hoursUntilAppointment < 24) {
      return res.status(400).json({
        message: "ניתן לבטל תור עד 24 שעות לפני מועד התור בלבד.",
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    return res.status(200).json({
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error) {
    console.error("Error cancelling appointment:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};
