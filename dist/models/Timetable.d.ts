import mongoose, { Document } from 'mongoose';
export interface ITimetable extends Document {
    className: string;
    day: string;
    time: string;
    subject: string;
    teacher?: mongoose.Types.ObjectId;
    createdAt: Date;
}
export declare const Timetable: mongoose.Model<ITimetable, {}, {}, {}, mongoose.Document<unknown, {}, ITimetable, {}, {}> & ITimetable & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Timetable.d.ts.map