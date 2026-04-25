import { Response } from 'express';
import { Fee, IFee } from '../models/Fee';
import { AuthRequest } from '../middleware/authMiddleware';

export const getFees = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, student, className } = req.query;
    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;
    if (student) filter.student = student;
    if (className) filter.className = className;

    const fees = await Fee.find(filter).populate('student', 'name rollNumber class');
    res.json(fees);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createFee = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { student, amount, status, dueDate } = req.body;
    const fee = await Fee.create({ student, amount, status, dueDate });
    const populated = await Fee.findById(fee._id).populate('student', 'name rollNumber');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateFee = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, amount, paidDate } = req.body;
    const fee = await Fee.findById(req.params.id);

    if (!fee) {
      res.status(404).json({ message: 'Fee record not found' });
      return;
    }

    if (status) fee.status = status;
    if (amount) fee.amount = amount;
    if (paidDate) fee.paidDate = paidDate;
    if (status === 'paid') fee.paidDate = new Date();

    await fee.save();
    const populated = await Fee.findById(fee._id).populate('student', 'name rollNumber');
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteFee = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const fee = await Fee.findByIdAndDelete(req.params.id);
    if (!fee) {
      res.status(404).json({ message: 'Fee record not found' });
      return;
    }
    res.json({ message: 'Fee deleted' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};