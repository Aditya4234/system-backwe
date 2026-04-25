import { Response } from 'express';
import { Assignment, IAssignment } from '../models/Assignment';
import { AuthRequest } from '../middleware/authMiddleware';

export const getAssignments = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { className, subject } = req.query;
    const filter: Record<string, unknown> = {};
    if (className) filter.className = className;
    if (subject) filter.subject = subject;

    const assignments = await Assignment.find(filter).populate('uploadedBy', 'name').sort({ dueDate: 1 });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createAssignment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description, subject, className, dueDate, totalMarks, fileUrl } = req.body;
    const assignment = await Assignment.create({
      title,
      description,
      subject,
      className,
      dueDate,
      totalMarks,
      fileUrl,
      uploadedBy: req.user!._id
    });
    const populated = await Assignment.findById(assignment._id).populate('uploadedBy', 'name');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteAssignment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const assignment = await Assignment.findByIdAndDelete(req.params.id);
    if (!assignment) {
      res.status(404).json({ message: 'Assignment not found' });
      return;
    }
    res.json({ message: 'Assignment deleted' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};