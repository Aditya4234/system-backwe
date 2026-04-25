import { Response } from 'express';
import { Timetable, ITimetable } from '../models/Timetable';
import { AuthRequest } from '../middleware/authMiddleware';

export const getTimetable = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { className } = req.query;
    const filter = className ? { className } : {};
    const timetable = await Timetable.find(filter).populate('teacher', 'name subject').sort({ day: 1, time: 1 });
    res.json(timetable);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createTimetableEntry = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { className, day, time, subject, teacher } = req.body;
    const entry = await Timetable.create({ className, day, time, subject, teacher });
    const populated = await Timetable.findById(entry._id).populate('teacher', 'name subject');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateTimetableEntry = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { day, time, subject, teacher } = req.body;
    const entry = await Timetable.findByIdAndUpdate(
      req.params.id,
      { day, time, subject, teacher },
      { new: true }
    ).populate('teacher', 'name subject');

    if (!entry) {
      res.status(404).json({ message: 'Timetable entry not found' });
      return;
    }
    res.json(entry);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteTimetableEntry = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const entry = await Timetable.findByIdAndDelete(req.params.id);
    if (!entry) {
      res.status(404).json({ message: 'Timetable entry not found' });
      return;
    }
    res.json({ message: 'Timetable entry deleted' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};