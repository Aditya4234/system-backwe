import mongoose, { Document, Schema } from 'mongoose';

export interface IExam extends Document {
  subject: string;
  className: string;
  date: Date;
  time: string;
  duration?: string;
  room?: string;
  createdAt: Date;
}

const examSchema = new Schema<IExam>({
  subject: {
    type: String,
    required: true,
    trim: true
  },
  className: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true,
    trim: true
  },
  duration: {
    type: String,
    trim: true
  },
  room: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

export const Exam = mongoose.model<IExam>('Exam', examSchema);