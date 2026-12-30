
import { Response } from "express";
import Appointment from "../../models/Appointment";
import { AuthRequest } from "./appointmentTypes";

export const getMyAppointments = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const appointments = await Appointment.find({
      customer: req.userId,
    })
      .populate("service", "name price duration")
      .sort({ startAt: -1 });

    return res.status(200).json({
      appointments,
    });
  } catch (error) {
    console.error("Error getting my appointments:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};
