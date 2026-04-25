"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.courseIdSchema = exports.updateCourseSchema = exports.createCourseSchema = void 0;
const zod_1 = require("zod");
exports.createCourseSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, 'Course name is required'),
        code: zod_1.z.string().min(1, 'Course code is required'),
        description: zod_1.z.string().optional(),
        credits: zod_1.z.number().optional(),
        teacherId: zod_1.z.string().optional()
    })
});
exports.updateCourseSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().optional(),
        code: zod_1.z.string().optional(),
        description: zod_1.z.string().optional(),
        credits: zod_1.z.number().optional(),
        teacherId: zod_1.z.string().optional()
    }),
    params: zod_1.z.object({
        id: zod_1.z.string()
    })
});
exports.courseIdSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string()
    })
});
//# sourceMappingURL=courseSchema.js.map