import { z } from 'zod';

export const createCourseSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Course name is required'),
    code: z.string().min(1, 'Course code is required'),
    description: z.string().optional(),
    credits: z.number().optional(),
    teacherId: z.string().optional()
  })
});

export const updateCourseSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    code: z.string().optional(),
    description: z.string().optional(),
    credits: z.number().optional(),
    teacherId: z.string().optional()
  }),
  params: z.object({
    id: z.string()
  })
});

export const courseIdSchema = z.object({
  params: z.object({
    id: z.string()
  })
});