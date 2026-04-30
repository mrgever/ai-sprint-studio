import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  course: z.string().min(2),
});

export const companyLeadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().min(2),
  phone: z.string().min(6),
  teamSize: z.string().min(1),
  goals: z.string().min(10),
});
