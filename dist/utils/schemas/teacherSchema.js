"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.teacherIdSchema = exports.updateTeacherSchema = exports.createTeacherSchema = void 0;
const zod_1 = require("zod");
exports.createTeacherSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, 'Name is required'),
        employeeId: zod_1.z.string().min(1, 'Employee ID is required'),
        department: zod_1.z.string().min(1, 'Department is required'),
        email: zod_1.z.string().email().optional(),
        phone: zod_1.z.string().optional(),
        qualification: zod_1.z.string().optional(),
        userId: zod_1.z.string().optional()
    })
});
exports.updateTeacherSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().optional(),
        employeeId: zod_1.z.string().optional(),
        department: zod_1.z.string().optional(),
        email: zod_1.z.string().email().optional(),
        phone: zod_1.z.string().optional(),
        qualification: zod_1.z.string().optional()
    }),
    params: zod_1.z.object({
        id: zod_1.z.string()
    })
});
exports.teacherIdSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string()
    })
});
//# sourceMappingURL=teacherSchema.js.map