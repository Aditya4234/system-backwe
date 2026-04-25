import mongoose, { Document, Schema } from 'mongoose';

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

const admitCardSchema = new Schema<IAdmitCard>({
  student: {
    type: Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  exam: {
    type: Schema.Types.ObjectId,
    ref: 'Exam',
    required: true
  },
  examDate: {
    type: Date,
    required: true
  },
  examTime: {
    type: String,
    required: true,
    trim: true
  },
  roomNumber: {
    type: String,
    required: true,
    trim: true
  },
  className: {
    type: String,
    required: true,
    trim: true
  },
  subject: {
    type: String,
    required: true,
    trim: true
  },
  issuedDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

export const AdmitCard = mongoose.model<IAdmitCard>('AdmitCard', admitCardSchema);