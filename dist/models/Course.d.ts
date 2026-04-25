import mongoose, { Document } from 'mongoose';
export interface ICourse extends Document {
    courseName: string;
    courseCode?: string;
    duration?: string;
    teacher?: mongoose.Types.ObjectId;
    className: string;
    credits: number;
    createdAt: Date;
}
export declare const Course: mongoose.Model<ICourse, {}, {}, {}, mongoose.Document<unknown, {}, ICourse, {}, {}> & ICourse & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Course.d.ts.map