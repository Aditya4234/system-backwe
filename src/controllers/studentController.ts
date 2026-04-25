import { Response } from 'express';
import { Student, IStudent } from '../models/Student';
import { AuthRequest } from '../middleware/authMiddleware';

export const getStudents = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const students = await Student.find().populate('userId', 'name email');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getStudent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const student = await Student.findById(req.params.id).populate('userId', 'name email');
    if (!student) {
      res.status(404).json({ message: 'Student not found' });
      return;
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createStudent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, rollNumber, class: className, email, phone, userId } = req.body;

    const studentExists = await Student.findOne({ rollNumber });
    if (studentExists) {
      res.status(400).json({ message: 'Student with this roll number already exists' });
      return;
    }

    const student = await Student.create({
      name,
      rollNumber,
      class: className,
      email,
      phone,
      userId
    });

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateStudent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(404).json({ message: 'Student not found' });
      return;
    }

    const { name, rollNumber, class: className, email, phone } = req.body;
    if (name) student.name = name;
    if (rollNumber) student.rollNumber = rollNumber;
    if (className) student.class = className;
    if (email) student.email = email;
    if (phone) student.phone = phone;

    const updatedStudent = await student.save();
    res.json(updatedStudent);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteStudent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(404).json({ message: 'Student not found' });
      return;
    }

    await student.deleteOne();
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};