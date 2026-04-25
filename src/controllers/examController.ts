import { Response } from 'express';
import { Exam, IExam } from '../models/Exam';
import { AuthRequest } from '../middleware/authMiddleware';

export const getExams = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { className, subject } = req.query;
    const filter: Record<string, unknown> = {};
    if (className) filter.className = className;
    if (subject) filter.subject = subject;

    const exams = await Exam.find(filter).sort({ date: 1 });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createExam = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { subject, className, date, time, duration, room } = req.body;
    const exam = await Exam.create({ subject, className, date, time, duration, room });
    res.status(201).json(exam);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateExam = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const exam = await Exam.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!exam) {
      res.status(404).json({ message: 'Exam not found' });
      return;
    }
    res.json(exam);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteExam = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const exam = await Exam.findByIdAndDelete(req.params.id);
    if (!exam) {
      res.status(404).json({ message: 'Exam not found' });
      return;
    }
    res.json({ message: 'Exam deleted' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};