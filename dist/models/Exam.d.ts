import mongoose, { Document } from 'mongoose';
export interface IExam extends Document {
    subject: string;
    className: string;
    date: Date;
    time: string;
    duration?: string;
    room?: string;
    createdAt: Date;
}
export declare const Exam: mongoose.Model<IExam, {}, {}, {}, mongoose.Document<unknown, {}, IExam, {}, {}> & IExam & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Exam.d.ts.map