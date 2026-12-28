
import { Request, Response } from "express";
import Appointment from "../models/Appointment";
import Service from "../models/Service";
import { createAppointmentSchema } from "../schemas/appointmentSchema";

interface AuthRequest extends Request {
  userId?: string;
  role?: "customer" | "admin";
}

export const createAppointment = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const validation = createAppointmentSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        message: "Invalid appointment data",
        errors: validation.error.issues,
      });
    }

    const { service, startAt } = validation.data;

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
      appointmentStart.getTime() + selectedService.duration * 60 * 1000
    );

    const israelFormatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jerusalem",
      weekday: "long",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });

    const startParts = israelFormatter.formatToParts(appointmentStart);
    const endParts = israelFormatter.formatToParts(appointmentEnd);

    const getPart = (
      parts: Intl.DateTimeFormatPart[],
      type: string
    ) => parts.find((part) => part.type === type)?.value;

    const startDay = getPart(startParts, "weekday");
    const startHour = Number(getPart(startParts, "hour"));
    const startMinute = Number(getPart(startParts, "minute"));

    const endHour = Number(getPart(endParts, "hour"));
    const endMinute = Number(getPart(endParts, "minute"));

    const startDate = appointmentStart.toLocaleDateString("en-CA", {
      timeZone: "Asia/Jerusalem",
    });

    const endDate = appointmentEnd.toLocaleDateString("en-CA", {
      timeZone: "Asia/Jerusalem",
    });

    if (appointmentStart.getTime() <= Date.now()) {
      return res.status(400).json({
        message: "Cannot book an appointment in the past",
      });
    }

    if (startDay === "Friday") {
      return res.status(400).json({
        message: "Friday is closed for online bookings",
      });
    }

    const startTimeInMinutes = startHour * 60 + startMinute;
    const endTimeInMinutes = endHour * 60 + endMinute;

    if (
      startTimeInMinutes < 600 ||
      endDate !== startDate ||
      endTimeInMinutes > 1140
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
        message: "This appointment time is already booked",
      });
    }

    const newAppointment = await Appointment.create({
      customer: req.userId,
      customerName: validation.data.customerName,
      customerPhone: validation.data.customerPhone,
      service: selectedService._id,
      startAt: appointmentStart,
      endAt: appointmentEnd,
      duration: selectedService.duration,
      status: "booked",
      createdByAdmin: false,
    });

    return res.status(201).json({
      message: "Appointment created successfully",
      appointment: newAppointment,
    });

  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return res.status(409).json({
        message: "This appointment time is already booked",
      });
    }

    return res.status(500).json({
      message: "Failed to create appointment",
    });
  }
};
