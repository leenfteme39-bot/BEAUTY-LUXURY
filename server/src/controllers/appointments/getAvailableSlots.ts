
import { Request, Response } from "express";
import mongoose from "mongoose";
import Appointment from "../../models/Appointment";
import Service from "../../models/Service";
import {
  getIsraelDateParts,
  israelTimeToUTC,
  getIsraelDayRange,
  OPENING_HOUR,
  CLOSING_HOUR,
} from "./appointmentHelpers";

export const getAvailableSlots = async (
  req: Request,
  res: Response
) => {
  try {
    const { date, service } = req.query;

    if (
      typeof date !== "string" ||
      typeof service !== "string"
    ) {
      return res.status(400).json({
        message: "Date and service are required",
      });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({
        message: "Invalid date format",
      });
    }

    const selectedDate = new Date(`${date}T00:00:00Z`);

    if (
      isNaN(selectedDate.getTime()) ||
      selectedDate.toISOString().slice(0, 10) !== date
    ) {
      return res.status(400).json({
        message: "Invalid date",
      });
    }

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

    const dateParts = getIsraelDateParts(
      israelTimeToUTC(date, "12:00")
    );

    if (dateParts.weekday === "Friday") {
      return res.status(200).json({
        date,
        availableSlots: [],
        message: "Friday is closed for online bookings",
      });
    }

    const { start: dayStart, end: dayEnd } =
      getIsraelDayRange(date);

    const bookedAppointments = await Appointment.find({
      status: "booked",
      startAt: { $lt: dayEnd },
      endAt: { $gt: dayStart },
    }).select("startAt endAt");

    const availableSlots: string[] = [];

    for (
      let hour = OPENING_HOUR;
      hour < CLOSING_HOUR;
      hour++
    ) {
      const time = `${String(hour).padStart(2, "0")}:00`;

      const slotStart = israelTimeToUTC(date, time);

      const slotEnd = new Date(
        slotStart.getTime() +
          selectedService.duration * 60 * 1000
      );

      const slotEndParts = getIsraelDateParts(slotEnd);

      const slotEndDate = `${slotEndParts.year}-${String(
        slotEndParts.month
      ).padStart(2, "0")}-${String(slotEndParts.day).padStart(2, "0")}`;

      const slotEndMinutes =
        slotEndParts.hour * 60 + slotEndParts.minute;

      if (slotStart.getTime() <= Date.now()) {
        continue;
      }

      if (
        slotEndDate !== date ||
        slotEndMinutes > CLOSING_HOUR * 60
      ) {
        continue;
      }

      const isBooked = bookedAppointments.some(
        (appointment) => {
          return (
            slotStart.getTime() < appointment.endAt.getTime() &&
            slotEnd.getTime() > appointment.startAt.getTime()
          );
        }
      );

      if (!isBooked) {
        availableSlots.push(time);
      }
    }

    return res.status(200).json({
      date,
      service: selectedService._id,
      duration: selectedService.duration,
      availableSlots,
    });
  } catch (error) {
    console.error("Error getting available slots:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};
