import { z } from 'zod';

export const registerSchema = z.object({
  fullName: z.string().min(1),
  birthDate: z.iso.date(),
  email: z.email(),
  password: z.string().min(6),
});

export type RegisterDto = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export type LoginDto = z.infer<typeof loginSchema>;
