"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attendanceQuerySchema = exports.createAttendanceSchema = void 0;
const zod_1 = require("zod");
exports.createAttendanceSchema = zod_1.z.object({
    body: zod_1.z.object({
        studentId: zod_1.z.string().min(1, 'Student ID is required'),
        courseId: zod_1.z.string().min(1, 'Course ID is required'),
        date: zod_1.z.string().min(1, 'Date is required'),
        status: zod_1.z.enum(['present', 'absent', 'late'])
    })
});
exports.attendanceQuerySchema = zod_1.z.object({
    query: zod_1.z.object({
        studentId: zod_1.z.string().optional(),
        courseId: zod_1.z.string().optional(),
        date: zod_1.z.string().optional()
    })
});
//# sourceMappingURL=attendanceSchema.js.map