import { z } from "zod";

export const contactSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number")
    .max(20)
    .regex(/^[\d\s+\-()]+$/, "Phone number contains invalid characters"),
  subject: z
    .string()
    .min(3, "Subject must be at least 3 characters")
    .max(150),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;
