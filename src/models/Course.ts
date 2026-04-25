import mongoose, { Document, Schema } from 'mongoose';

export interface ICourse extends Document {
  courseName: string;
  courseCode?: string;
  duration?: string;
  teacher?: mongoose.Types.ObjectId;
  className: string;
  credits: number;
  createdAt: Date;
}

const courseSchema = new Schema<ICourse>({
  courseName: {
    type: String,
    required: true,
    trim: true
  },
  courseCode: {
    type: String,
    trim: true
  },
  duration: {
    type: String,
    trim: true
  },
  teacher: {
    type: Schema.Types.ObjectId,
    ref: 'Teacher'
  },
  className: {
    type: String,
    required: true,
    trim: true
  },
  credits: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

export const Course = mongoose.model<ICourse>('Course', courseSchema);