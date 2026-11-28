import { z } from "zod";

const email = z.string().trim().toLowerCase().pipe(z.email());

export const loginSchema = z.object({
    email,
    password: z.string().min(1),
});

export const registerSchema = z.object({
    clinicName: z.string().trim().min(2).max(80),
    ownerName: z.string().trim().min(2).max(80),
    email,
    password: z.string().min(8).max(72),
});