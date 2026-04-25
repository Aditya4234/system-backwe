"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentIdSchema = exports.updateStudentSchema = exports.createStudentSchema = void 0;
const zod_1 = require("zod");
exports.createStudentSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, 'Name is required'),
        rollNumber: zod_1.z.string().min(1, 'Roll number is required'),
        class: zod_1.z.string().min(1, 'Class is required'),
        email: zod_1.z.string().email().optional(),
        phone: zod_1.z.string().optional(),
        userId: zod_1.z.string().optional()
    })
});
exports.updateStudentSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().optional(),
        rollNumber: zod_1.z.string().optional(),
        class: zod_1.z.string().optional(),
        email: zod_1.z.string().email().optional(),
        phone: zod_1.z.string().optional()
    }),
    params: zod_1.z.object({
        id: zod_1.z.string()
    })
});
exports.studentIdSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string()
    })
});
//# sourceMappingURL=studentSchema.js.map