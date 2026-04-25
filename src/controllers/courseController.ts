import { Response } from 'express';
import { Course, ICourse } from '../models/Course';
import { AuthRequest } from '../middleware/authMiddleware';

export const getCourses = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const courses = await Course.find().populate('teacher', 'name subject');
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getCourse = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const course = await Course.findById(req.params.id).populate('teacher', 'name subject');
    if (!course) {
      res.status(404).json({ message: 'Course not found' });
      return;
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createCourse = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { courseName, courseCode, duration, teacher, className, credits } = req.body;
    const course = await Course.create({ courseName, courseCode, duration, teacher, className, credits });
    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateCourse = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404).json({ message: 'Course not found' });
      return;
    }

    const { courseName, courseCode, duration, teacher, className, credits } = req.body;
    if (courseName) course.courseName = courseName;
    if (courseCode) course.courseCode = courseCode;
    if (duration) course.duration = duration;
    if (teacher) course.teacher = teacher;
    if (className) course.className = className;
    if (credits !== undefined) course.credits = credits;

    const updatedCourse = await course.save();
    res.json(updatedCourse);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteCourse = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404).json({ message: 'Course not found' });
      return;
    }

    await course.deleteOne();
    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};