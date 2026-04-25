import { Response } from 'express';
import { Notice, INotice } from '../models/Notice';
import { AuthRequest } from '../middleware/authMiddleware';

export const getNotices = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { priority } = req.query;
    const filter = priority ? { priority } : {};
    const notices = await Notice.find(filter as Record<string, string>).sort({ date: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createNotice = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description, priority } = req.body;
    const notice = await Notice.create({ title, description, priority });
    res.status(201).json(notice);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateNotice = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const notice = await Notice.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!notice) {
      res.status(404).json({ message: 'Notice not found' });
      return;
    }
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteNotice = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const notice = await Notice.findByIdAndDelete(req.params.id);
    if (!notice) {
      res.status(404).json({ message: 'Notice not found' });
      return;
    }
    res.json({ message: 'Notice deleted' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};