import { z } from "zod";

export const serviceSchema = z.object({
  name: z.string().min(2, "Name must contain at least 2 characters"),

  description: z.string().min(5, "Description is too short"),

  price: z.number().min(0, "Price cannot be negative"),

  duration: z.number().int().min(1, "Duration must be at least 1 minute"),

  isActive: z.boolean().optional().default(true),
});