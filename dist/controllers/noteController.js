"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteNote = exports.createNote = exports.getNotes = void 0;
const Note_1 = require("../models/Note");
const getNotes = async (req, res) => {
    try {
        const { className, subject } = req.query;
        const filter = {};
        if (className)
            filter.className = className;
        if (subject)
            filter.subject = subject;
        const notes = await Note_1.Note.find(filter).populate('uploadedBy', 'name').sort({ createdAt: -1 });
        res.json(notes);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getNotes = getNotes;
const createNote = async (req, res) => {
    try {
        const { title, description, subject, className, fileUrl } = req.body;
        const note = await Note_1.Note.create({
            title,
            description,
            subject,
            className,
            fileUrl,
            uploadedBy: req.user._id
        });
        const populated = await Note_1.Note.findById(note._id).populate('uploadedBy', 'name');
        res.status(201).json(populated);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createNote = createNote;
const deleteNote = async (req, res) => {
    try {
        const note = await Note_1.Note.findByIdAndDelete(req.params.id);
        if (!note) {
            res.status(404).json({ message: 'Note not found' });
            return;
        }
        res.json({ message: 'Note deleted' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteNote = deleteNote;
//# sourceMappingURL=noteController.js.map