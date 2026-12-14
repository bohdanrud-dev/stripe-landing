import { z } from "zod";

export const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email"),
  message: z.string().trim().min(10, "Message is too short").max(2000, "Message is too long"),
  // Honeypot: real users never see or fill this field.
  website: z.string().max(0).optional().default(""),
});

export type ContactInput = z.infer<typeof ContactSchema>;
