import { z } from 'zod';

export const EmployeeSchema = z.object({
  id: z.number(),
  full_name: z.string(),
  email: z.string().email(),
  department: z.string(),
  role: z.string(),
  status: z.enum(['active', 'inactive']),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

export type Employee = z.infer<typeof EmployeeSchema>;

export const CreateEmployeeSchema = z.object({
  full_name: z.string().min(1, 'Full name is required'),
  email: z.string().email('Invalid email'),
  department: z.string().min(1, 'Department is required'),
  role: z.string().min(1, 'Role is required'),
  status: z.enum(['active', 'inactive']),
});

export type CreateEmployeeInput = z.infer<typeof CreateEmployeeSchema>;

export const UpdateEmployeeSchema = CreateEmployeeSchema.partial();
export type UpdateEmployeeInput = z.infer<typeof UpdateEmployeeSchema>;
