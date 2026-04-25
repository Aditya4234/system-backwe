import mongoose, { Document } from 'mongoose';
export interface INote extends Document {
    title: string;
    description: string;
    subject: string;
    className: string;
    fileUrl?: string;
    uploadedBy: mongoose.Types.ObjectId;
    createdAt: Date;
}
export declare const Note: mongoose.Model<INote, {}, {}, {}, mongoose.Document<unknown, {}, INote, {}, {}> & INote & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Note.d.ts.map