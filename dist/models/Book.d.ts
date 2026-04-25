import mongoose, { Document } from 'mongoose';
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
export declare const Book: mongoose.Model<IBook, {}, {}, {}, mongoose.Document<unknown, {}, IBook, {}, {}> & IBook & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Book.d.ts.map