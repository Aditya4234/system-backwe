import { z } from 'zod';

export const createAttendanceSchema = z.object({
  body: z.object({
    studentId: z.string().min(1, 'Student ID is required'),
    courseId: z.string().min(1, 'Course ID is required'),
    date: z.string().min(1, 'Date is required'),
    status: z.enum(['present', 'absent', 'late'])
  })
});

export const attendanceQuerySchema = z.object({
  query: z.object({
    studentId: z.string().optional(),
    courseId: z.string().optional(),
    date: z.string().optional()
  })
});