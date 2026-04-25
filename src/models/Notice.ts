import mongoose, { Document, Schema } from 'mongoose';

export interface INotice extends Document {
  title: string;
  description: string;
  date: Date;
  priority: 'normal' | 'urgent';
  createdAt: Date;
}

const noticeSchema = new Schema<INotice>({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  priority: {
    type: String,
    enum: ['normal', 'urgent'],
    default: 'normal'
  }
}, {
  timestamps: true
});

export const Notice = mongoose.model<INotice>('Notice', noticeSchema);