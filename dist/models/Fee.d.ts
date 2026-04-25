import mongoose, { Document } from 'mongoose';
export interface IFee extends Document {
    student: mongoose.Types.ObjectId;
    amount: number;
    status: 'paid' | 'pending';
    dueDate: Date;
    paidDate?: Date;
    createdAt: Date;
}
export declare const Fee: mongoose.Model<IFee, {}, {}, {}, mongoose.Document<unknown, {}, IFee, {}, {}> & IFee & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Fee.d.ts.map