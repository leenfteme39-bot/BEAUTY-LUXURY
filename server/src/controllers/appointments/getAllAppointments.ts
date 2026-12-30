
import { Response } from "express";
import Appointment from "../../models/Appointment";
import { AuthRequest } from "./appointmentTypes";

export const getAllAppointments = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const appointments = await Appointment.find()
      .populate("service", "name price duration")
      .populate("customer", "fullName email phone")
      .sort({ startAt: 1 });

    return res.status(200).json({
      appointments,
    });
  } catch (error) {
    console.error("Error getting all appointments:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};
