import { Response } from 'express';
import { AdmitCard, IAdmitCard } from '../models/AdmitCard';
import { AuthRequest } from '../middleware/authMiddleware';

export const getAdmitCards = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { student, className } = req.query;
    const filter: Record<string, unknown> = {};
    if (student) filter.student = student;
    if (className) filter.className = className;

    const admitCards = await AdmitCard.find(filter)
      .populate('student', 'name rollNumber class')
      .populate('exam', 'subject')
      .sort({ examDate: 1 });
    res.json(admitCards);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createAdmitCard = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { student, exam, examDate, examTime, roomNumber, className, subject } = req.body;
    const admitCard = await AdmitCard.create({
      student,
      exam,
      examDate,
      examTime,
      roomNumber,
      className,
      subject
    });
    const populated = await AdmitCard.findById(admitCard._id)
      .populate('student', 'name rollNumber class')
      .populate('exam', 'subject');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getAdmitCardByStudent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { studentId } = req.params;
    const admitCards = await AdmitCard.find({ student: studentId })
      .populate('exam', 'subject date time')
      .sort({ examDate: 1 });
    res.json(admitCards);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};