import { z } from 'zod';

export const AdminSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  created_at: z.string().optional(),
});

export type Admin = z.infer<typeof AdminSchema>;

export const LoginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginInput = z.infer<typeof LoginSchema>;

export const RegisterSchema = LoginSchema;
export type RegisterInput = z.infer<typeof RegisterSchema>;

export interface AuthResponse {
  token: string;
  admin: Admin;
}
