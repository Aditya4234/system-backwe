import mongoose, { Document } from 'mongoose';
export interface IAssignment extends Document {
    title: string;
    description: string;
    subject: string;
    className: string;
    dueDate: Date;
    totalMarks: number;
    fileUrl?: string;
    uploadedBy: mongoose.Types.ObjectId;
    createdAt: Date;
}
export declare const Assignment: mongoose.Model<IAssignment, {}, {}, {}, mongoose.Document<unknown, {}, IAssignment, {}, {}> & IAssignment & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Assignment.d.ts.map