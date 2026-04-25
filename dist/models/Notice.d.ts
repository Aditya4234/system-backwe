import mongoose, { Document } from 'mongoose';
export interface INotice extends Document {
    title: string;
    description: string;
    date: Date;
    priority: 'normal' | 'urgent';
    createdAt: Date;
}
export declare const Notice: mongoose.Model<INotice, {}, {}, {}, mongoose.Document<unknown, {}, INotice, {}, {}> & INotice & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Notice.d.ts.map