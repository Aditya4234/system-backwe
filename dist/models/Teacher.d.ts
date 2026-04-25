import mongoose, { Document } from 'mongoose';
export interface ITeacher extends Document {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    qualification?: string;
    userId?: mongoose.Types.ObjectId;
    createdAt: Date;
}
export declare const Teacher: mongoose.Model<ITeacher, {}, {}, {}, mongoose.Document<unknown, {}, ITeacher, {}, {}> & ITeacher & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Teacher.d.ts.map