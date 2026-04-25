import mongoose, { Document, Schema } from 'mongoose';

export interface ITimetable extends Document {
  className: string;
  day: string;
  time: string;
  subject: string;
  teacher?: mongoose.Types.ObjectId;
  createdAt: Date;
}

const timetableSchema = new Schema<ITimetable>({
  className: {
    type: String,
    required: true,
    trim: true
  },
  day: {
    type: String,
    required: true,
    trim: true
  },
  time: {
    type: String,
    required: true,
    trim: true
  },
  subject: {
    type: String,
    required: true,
    trim: true
  },
  teacher: {
    type: Schema.Types.ObjectId,
    ref: 'Teacher'
  }
}, {
  timestamps: true
});

export const Timetable = mongoose.model<ITimetable>('Timetable', timetableSchema);