import mongoose, { Document } from 'mongoose';
export interface IStudent extends Document {
    name: string;
    rollNumber: string;
    class: string;
    email: string;
    phone?: string;
    userId?: mongoose.Types.ObjectId;
    createdAt: Date;
}
export declare const Student: mongoose.Model<IStudent, {}, {}, {}, mongoose.Document<unknown, {}, IStudent, {}, {}> & IStudent & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Student.d.ts.map