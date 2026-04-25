import { Response } from 'express';
import { Book, IBook } from '../models/Book';
import { AuthRequest } from '../middleware/authMiddleware';

export const getBooks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createBook = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { bookName, author, isbn, copies } = req.body;
    const book = await Book.create({ bookName, author, isbn, copies, available: copies });
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const issueBook = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { student } = req.body;
    const book = await Book.findById(req.params.id);

    if (!book) {
      res.status(404).json({ message: 'Book not found' });
      return;
    }
    if (book.available <= 0) {
      res.status(400).json({ message: 'No copies available' });
      return;
    }

    book.issuedTo.push({ student, issueDate: new Date() });
    book.available -= 1;
    await book.save();
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const returnBook = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { student } = req.body;
    const book = await Book.findById(req.params.id);

    if (!book) {
      res.status(404).json({ message: 'Book not found' });
      return;
    }

    const issueIndex = book.issuedTo.findIndex(
      issue => issue.student.toString() === student && !issue.returnDate
    );

    if (issueIndex === -1) {
      res.status(400).json({ message: 'No active issue found' });
      return;
    }

    book.issuedTo[issueIndex].returnDate = new Date();
    book.available += 1;
    await book.save();
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteBook = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      res.status(404).json({ message: 'Book not found' });
      return;
    }
    res.json({ message: 'Book deleted' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};