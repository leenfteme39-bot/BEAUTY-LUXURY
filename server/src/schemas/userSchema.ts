import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string().min(2, "Name must contain at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must contain at least 8 characters"),
  phone: z.string().regex(/^05\d{8}$/, "Invalid phone number"),
  role:{type: String, enum:["customer","admin"], default:"customer",},
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

