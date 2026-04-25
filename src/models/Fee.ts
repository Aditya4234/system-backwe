import mongoose, { Document, Schema } from 'mongoose';

export interface IFee extends Document {
  student: mongoose.Types.ObjectId;
  amount: number;
  status: 'paid' | 'pending';
  dueDate: Date;
  paidDate?: Date;
  createdAt: Date;
}

const feeSchema = new Schema<IFee>({
  student: {
    type: Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['paid', 'pending'],
    default: 'pending'
  },
  dueDate: {
    type: Date,
    required: true
  },
  paidDate: {
    type: Date
  }
}, {
  timestamps: true
});

export const Fee = mongoose.model<IFee>('Fee', feeSchema);