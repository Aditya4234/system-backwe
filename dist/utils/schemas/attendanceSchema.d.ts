import { z } from 'zod';
export declare const createAttendanceSchema: z.ZodObject<{
    body: z.ZodObject<{
        studentId: z.ZodString;
        courseId: z.ZodString;
        date: z.ZodString;
        status: z.ZodEnum<{
            present: "present";
            absent: "absent";
            late: "late";
        }>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const attendanceQuerySchema: z.ZodObject<{
    query: z.ZodObject<{
        studentId: z.ZodOptional<z.ZodString>;
        courseId: z.ZodOptional<z.ZodString>;
        date: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
//# sourceMappingURL=attendanceSchema.d.ts.map