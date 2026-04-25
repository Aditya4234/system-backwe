import mongoose, { Document, Schema } from 'mongoose';

export interface IIssueRecord {
  student: mongoose.Types.ObjectId;
  issueDate: Date;
  returnDate?: Date;
}

export interface IBook extends Document {
  bookName: string;
  author: string;
  isbn?: string;
  copies: number;
  available: number;
  issuedTo: IIssueRecord[];
  createdAt: Date;
}

const bookSchema = new Schema<IBook>({
  bookName: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  isbn: {
    type: String,
    trim: true
  },
  copies: {
    type: Number,
    default: 1
  },
  available: {
    type: Number,
    default: 1
  },
  issuedTo: [{
    student: {
      type: Schema.Types.ObjectId,
      ref: 'Student'
    },
    issueDate: {
      type: Date
    },
    returnDate: {
      type: Date
    }
  }]
}, {
  timestamps: true
});

export const Book = mongoose.model<IBook>('Book', bookSchema);