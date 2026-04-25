"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBook = exports.returnBook = exports.issueBook = exports.createBook = exports.getBooks = void 0;
const Book_1 = require("../models/Book");
const getBooks = async (req, res) => {
    try {
        const books = await Book_1.Book.find();
        res.json(books);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getBooks = getBooks;
const createBook = async (req, res) => {
    try {
        const { bookName, author, isbn, copies } = req.body;
        const book = await Book_1.Book.create({ bookName, author, isbn, copies, available: copies });
        res.status(201).json(book);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createBook = createBook;
const issueBook = async (req, res) => {
    try {
        const { student } = req.body;
        const book = await Book_1.Book.findById(req.params.id);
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
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.issueBook = issueBook;
const returnBook = async (req, res) => {
    try {
        const { student } = req.body;
        const book = await Book_1.Book.findById(req.params.id);
        if (!book) {
            res.status(404).json({ message: 'Book not found' });
            return;
        }
        const issueIndex = book.issuedTo.findIndex(issue => issue.student.toString() === student && !issue.returnDate);
        if (issueIndex === -1) {
            res.status(400).json({ message: 'No active issue found' });
            return;
        }
        book.issuedTo[issueIndex].returnDate = new Date();
        book.available += 1;
        await book.save();
        res.json(book);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.returnBook = returnBook;
const deleteBook = async (req, res) => {
    try {
        const book = await Book_1.Book.findByIdAndDelete(req.params.id);
        if (!book) {
            res.status(404).json({ message: 'Book not found' });
            return;
        }
        res.json({ message: 'Book deleted' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteBook = deleteBook;
//# sourceMappingURL=bookController.js.map