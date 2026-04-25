import { Response } from 'express';
import { Attendance, IAttendance } from '../models/Attendance';
import { AuthRequest } from '../middleware/authMiddleware';

export const getAttendanceRecords = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { className, date, student } = req.query;
    const filter: Record<string, unknown> = {};

    if (className) filter.className = className;
    if (date) filter.date = new Date(date as string);
    if (student) filter.student = student;

    const attendance = await Attendance.find(filter)
      .populate('student', 'name rollNumber')
      .sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const markAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { student, date, status, className } = req.body;

    const attendance = await Attendance.create({
      student,
      date: date || Date.now(),
      status,
      className
    });

    const populated = await Attendance.findById(attendance._id).populate('student', 'name rollNumber');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const bulkMarkAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { records, className, date } = req.body;

    const attendanceRecords = records.map((record: { student: string; status: string }) => ({
      student: record.student,
      date: date || Date.now(),
      status: record.status,
      className
    }));

    await Attendance.insertMany(attendanceRecords);
    res.json({ message: 'Attendance marked successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status } = req.body;
    const attendance = await Attendance.findById(req.params.id);

    if (!attendance) {
      res.status(404).json({ message: 'Attendance record not found' });
      return;
    }

    attendance.status = status;
    await attendance.save();

    const populated = await Attendance.findById(attendance._id).populate('student', 'name rollNumber');
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};