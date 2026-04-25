import mongoose, { Document, Schema } from 'mongoose';

export interface IAttendance extends Document {
  student: mongoose.Types.ObjectId;
  date: Date;
  status: 'present' | 'absent';
  className: string;
  createdAt: Date;
}

const attendanceSchema = new Schema<IAttendance>({
  student: {
    type: Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['present', 'absent'],
    required: true
  },
  className: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

export const Attendance = mongoose.model<IAttendance>('Attendance', attendanceSchema);