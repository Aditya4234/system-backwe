import { z } from 'zod';

export const createTeacherSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required'),
    employeeId: z.string().min(1, 'Employee ID is required'),
    department: z.string().min(1, 'Department is required'),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    qualification: z.string().optional(),
    userId: z.string().optional()
  })
});

export const updateTeacherSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    employeeId: z.string().optional(),
    department: z.string().optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    qualification: z.string().optional()
  }),
  params: z.object({
    id: z.string()
  })
});

export const teacherIdSchema = z.object({
  params: z.object({
    id: z.string()
  })
});