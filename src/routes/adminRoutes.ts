import { Router } from 'express';
import { User } from '../models/User';
import { Request, Response } from 'express';

const router = Router();

router.post('/create-student', async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, enrollmentNo, dob, role } = req.body;

    if (!name || !email || !enrollmentNo || !dob) {
      res.status(400).json({ message: 'Please provide all required fields' });
      return;
    }

    const userExists = await User.findOne({ $or: [{ email }, { enrollmentNo }] });
    if (userExists) {
      res.status(400).json({ message: 'User already exists' });
      return;
    }

    const defaultPassword = enrollmentNo.slice(-4) + '@1234';
    
    const user = await User.create({
      name,
      email,
      enrollmentNo,
      dob,
      password: defaultPassword,
      role: role || 'student'
    });

    res.status(201).json({
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
      enrollmentNo: user.enrollmentNo,
      role: user.role,
      defaultPassword: defaultPassword,
      message: 'Student created successfully'
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

router.get('/students', async (req: Request, res: Response): Promise<void> => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

export default router;