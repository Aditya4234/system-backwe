import { z } from 'zod';

export const createStudentSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required'),
    rollNumber: z.string().min(1, 'Roll number is required'),
    class: z.string().min(1, 'Class is required'),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    userId: z.string().optional()
  })
});

export const updateStudentSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    rollNumber: z.string().optional(),
    class: z.string().optional(),
    email: z.string().email().optional(),
    phone: z.string().optional()
  }),
  params: z.object({
    id: z.string()
  })
});

export const studentIdSchema = z.object({
  params: z.object({
    id: z.string()
  })
});