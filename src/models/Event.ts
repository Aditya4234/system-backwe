import mongoose, { Document, Schema } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  date: Date;
  location?: string;
  description?: string;
  type: 'academic' | 'sports' | 'cultural';
  createdAt: Date;
}

const eventSchema = new Schema<IEvent>({
  title: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    required: true
  },
  location: {
    type: String,
    trim: true
  },
  description: {
    type: String
  },
  type: {
    type: String,
    enum: ['academic', 'sports', 'cultural'],
    default: 'academic'
  }
}, {
  timestamps: true
});

export const Event = mongoose.model<IEvent>('Event', eventSchema);