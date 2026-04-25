import mongoose, { Document } from 'mongoose';
export interface IEvent extends Document {
    title: string;
    date: Date;
    location?: string;
    description?: string;
    type: 'academic' | 'sports' | 'cultural';
    createdAt: Date;
}
export declare const Event: mongoose.Model<IEvent, {}, {}, {}, mongoose.Document<unknown, {}, IEvent, {}, {}> & IEvent & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Event.d.ts.map