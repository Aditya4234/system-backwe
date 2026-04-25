import mongoose, { Document } from 'mongoose';
export interface IAttendance extends Document {
    student: mongoose.Types.ObjectId;
    date: Date;
    status: 'present' | 'absent';
    className: string;
    createdAt: Date;
}
export declare const Attendance: mongoose.Model<IAttendance, {}, {}, {}, mongoose.Document<unknown, {}, IAttendance, {}, {}> & IAttendance & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Attendance.d.ts.map