import { Response } from 'express';
import { Teacher, ITeacher } from '../models/Teacher';
import { AuthRequest } from '../middleware/authMiddleware';

export const getTeachers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const teachers = await Teacher.find().populate('userId', 'name email');
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getTeacher = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const teacher = await Teacher.findById(req.params.id).populate('userId', 'name email');
    if (!teacher) {
      res.status(404).json({ message: 'Teacher not found' });
      return;
    }
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createTeacher = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, email, phone, subject, qualification, userId } = req.body;

    const teacherExists = await Teacher.findOne({ email });
    if (teacherExists) {
      res.status(400).json({ message: 'Teacher with this email already exists' });
      return;
    }

    const teacher = await Teacher.create({
      name,
      email,
      phone,
      subject,
      qualification,
      userId
    });

    res.status(201).json(teacher);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateTeacher = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) {
      res.status(404).json({ message: 'Teacher not found' });
      return;
    }

    const { name, email, phone, subject, qualification } = req.body;
    if (name) teacher.name = name;
    if (email) teacher.email = email;
    if (phone) teacher.phone = phone;
    if (subject) teacher.subject = subject;
    if (qualification) teacher.qualification = qualification;

    const updatedTeacher = await teacher.save();
    res.json(updatedTeacher);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteTeacher = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) {
      res.status(404).json({ message: 'Teacher not found' });
      return;
    }

    await teacher.deleteOne();
    res.json({ message: 'Teacher deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};