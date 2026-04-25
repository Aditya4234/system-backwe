import mongoose, { Document } from 'mongoose';
export interface IAdmitCard extends Document {
    student: mongoose.Types.ObjectId;
    exam: mongoose.Types.ObjectId;
    examDate: Date;
    examTime: string;
    roomNumber: string;
    className: string;
    subject: string;
    issuedDate: Date;
    createdAt: Date;
}
export declare const AdmitCard: mongoose.Model<IAdmitCard, {}, {}, {}, mongoose.Document<unknown, {}, IAdmitCard, {}, {}> & IAdmitCard & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=AdmitCard.d.ts.map