import { Response } from "express";
import mongoose from "mongoose";
import Appointment from "../../models/Appointment";
import Service from "../../models/Service";
import User from "../../models/User";
import { createAppointmentSchema } from "../../schemas/appointmentSchema";
import { AuthRequest } from "./appointmentTypes";
import {getIsraelDateParts,OPENING_HOUR,CLOSING_HOUR,} from "./appointmentHelpers";

export const createAdminAppointment = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const validation = createAppointmentSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        message: "Invalid appointment data",
        errors: validation.error.issues,
      });
    }

    const {
      service,
      startAt,
      customerName,
      customerPhone,
    } = validation.data;

    if (!mongoose.isValidObjectId(service)) {
      return res.status(400).json({
        message: "Invalid service ID",
      });
    }

    const selectedService = await Service.findOne({
      _id: service,
      isActive: true,
    });

    if (!selectedService) {
      return res.status(404).json({
        message: "Service not found or inactive",
      });
    }

    const appointmentStart = new Date(startAt);

    if (isNaN(appointmentStart.getTime())) {
      return res.status(400).json({
        message: "Invalid appointment date",
      });
    }

    const appointmentEnd = new Date(
      appointmentStart.getTime() +
        selectedService.duration * 60 * 1000
    );

    const startParts = getIsraelDateParts(appointmentStart);
    const endParts = getIsraelDateParts(appointmentEnd);

    const startDate = `${startParts.year}-${String(
      startParts.month
    ).padStart(2, "0")}-${String(startParts.day).padStart(2, "0")}`;

    const endDate = `${endParts.year}-${String(
      endParts.month
    ).padStart(2, "0")}-${String(endParts.day).padStart(2, "0")}`;

    const startTimeInMinutes =
      startParts.hour * 60 + startParts.minute;

    const endTimeInMinutes =
      endParts.hour * 60 + endParts.minute;

    if (appointmentStart.getTime() <= Date.now()) {
      return res.status(400).json({
        message: "Cannot book an appointment in the past",
      });
    }

    if (startParts.weekday === "Friday") {
      return res.status(400).json({
        message: "Friday is closed for bookings",
      });
    }

    if (
      startParts.minute !== 0 ||
      startTimeInMinutes < OPENING_HOUR * 60 ||
      endDate !== startDate ||
      endTimeInMinutes > CLOSING_HOUR * 60
    ) {
      return res.status(400).json({
        message: "Appointment is outside working hours",
      });
    }

    const conflictingAppointment = await Appointment.findOne({
      status: "booked",
      startAt: { $lt: appointmentEnd },
      endAt: { $gt: appointmentStart },
    });

    if (conflictingAppointment) {
      return res.status(409).json({
        message: "This time slot is already booked",
      });
    }

    const existingCustomer = await User.findOne({
      phone: customerPhone,
      role: "customer",
    });

    const newAppointment = await Appointment.create({
      customer: existingCustomer?._id,
      customerName,
      customerPhone,
      service: selectedService._id,
      startAt: appointmentStart,
      endAt: appointmentEnd,
      duration: selectedService.duration,
      status: "booked",
      createdByAdmin: true,
    });

    return res.status(201).json({
      message: "Appointment created successfully",
      appointment: newAppointment,
    });
  } catch (error: any) {
    console.error("Error creating admin appointment:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "This time slot is already booked",
      });
    }

    return res.status(500).json({
      message: "Server error",
    });
  }
};