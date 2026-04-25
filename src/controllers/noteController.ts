import { Response } from 'express';
import { Note, INote } from '../models/Note';
import { AuthRequest } from '../middleware/authMiddleware';

export const getNotes = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { className, subject } = req.query;
    const filter: Record<string, unknown> = {};
    if (className) filter.className = className;
    if (subject) filter.subject = subject;

    const notes = await Note.find(filter).populate('uploadedBy', 'name').sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createNote = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description, subject, className, fileUrl } = req.body;
    const note = await Note.create({
      title,
      description,
      subject,
      className,
      fileUrl,
      uploadedBy: req.user!._id
    });
    const populated = await Note.findById(note._id).populate('uploadedBy', 'name');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteNote = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      res.status(404).json({ message: 'Note not found' });
      return;
    }
    res.json({ message: 'Note deleted' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};