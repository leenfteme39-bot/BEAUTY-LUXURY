
import { z } from "zod";

export const createAppointmentSchema = z.object({
  service: z.string().min(1, "Service is required"),

  startAt: z.string().min(1, "Appointment date and time are required"),

  customerName: z.string().min(2, "Name must contain at least 2 characters"),

  customerPhone: z
    .string()
    .regex(/^05\d{8}$/, "Invalid phone number"),
});
