import { Response, Request } from 'express';
import jwt from 'jsonwebtoken';
import { User, IUser } from '../models/User';
import { generateOTP, generatePassword, sendOTPEmail } from '../utils/authUtils';

const JWT_SECRET = process.env.JWT_SECRET!;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!;

interface TokenPayload {
  id: string;
  role: string;
}

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  maxAge: 7 * 24 * 60 * 60 * 1000
};

const generateAccessToken = (id: string, role: string): string => {
  return jwt.sign({ id, role }, JWT_SECRET, { expiresIn: '15m' });
};

const generateRefreshToken = (id: string, role: string): string => {
  return jwt.sign({ id, role }, JWT_REFRESH_SECRET, { expiresIn: '7d' });
};

const verifyRefreshToken = (token: string): TokenPayload => {
  return jwt.verify(token, JWT_REFRESH_SECRET) as TokenPayload;
};

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, enrollmentNo, dob, password, role } = req.body;

    if (!name || !email || !enrollmentNo || !dob || !password) {
      res.status(400).json({ message: 'Please provide all required fields' });
      return;
    }

    const userExists = await User.findOne({ $or: [{ email }, { enrollmentNo }] });
    if (userExists) {
      res.status(400).json({ message: 'User already exists with this email or enrollment number' });
      return;
    }

    const user = await User.create({
      name,
      email,
      enrollmentNo,
      dob,
      password,
      role: role || 'student'
    });

    const accessToken = generateAccessToken(user._id.toString(), user.role);
    const refreshToken = generateRefreshToken(user._id.toString(), user.role);

    user.refreshToken = refreshToken;
    await user.save();

    res.cookie('accessToken', accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
    res.cookie('refreshToken', refreshToken, cookieOptions);

    res.status(201).json({
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
      enrollmentNo: user.enrollmentNo,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { enrollmentNo, password } = req.body;

    if (!enrollmentNo || !password) {
      res.status(400).json({ message: 'Please provide enrollment number and password' });
      return;
    }

    const user = await User.findOne({ enrollmentNo });
    if (!user) {
      res.status(401).json({ message: 'Invalid enrollment number or password' });
      return;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      res.status(401).json({ message: 'Invalid enrollment number or password' });
      return;
    }

    const accessToken = generateAccessToken(user._id.toString(), user.role);
    const refreshToken = generateRefreshToken(user._id.toString(), user.role);

    user.refreshToken = refreshToken;
    await user.save();

    res.cookie('accessToken', accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
    res.cookie('refreshToken', refreshToken, cookieOptions);

    res.json({
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
      enrollmentNo: user.enrollmentNo,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const refreshToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const refreshTokenFromCookie = req.cookies?.refreshToken;
    const refreshTokenFromBody = req.body.refreshToken;
    const refreshToken = refreshTokenFromCookie || refreshTokenFromBody;

    if (!refreshToken) {
      res.status(400).json({ message: 'Refresh token is required' });
      return;
    }

    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findById(decoded.id);

    if (!user || user.refreshToken !== refreshToken) {
      res.status(401).json({ message: 'Invalid refresh token' });
      return;
    }

    const newAccessToken = generateAccessToken(user._id.toString(), user.role);
    const newRefreshToken = generateRefreshToken(user._id.toString(), user.role);

    user.refreshToken = newRefreshToken;
    await user.save();

    res.cookie('accessToken', newAccessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
    res.cookie('refreshToken', newRefreshToken, cookieOptions);

    res.json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    });
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired refresh token' });
  }
};

export const requestPasswordReset = async (req: Request, res: Response): Promise<void> => {
  try {
    const { enrollmentNo, dob } = req.body;

    if (!enrollmentNo || !dob) {
      res.status(400).json({ message: 'Please provide enrollment number and date of birth' });
      return;
    }

    const user = await User.findOne({ enrollmentNo, dob });
    if (!user) {
      res.status(404).json({ message: 'User not found with provided enrollment number and date of birth' });
      return;
    }

    const otp = generateOTP();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendOTPEmail(user.email, otp);

    res.json({ message: 'OTP sent to your email', email: maskEmail(user.email) });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const verifyOTP = async (req: Request, res: Response): Promise<void> => {
  try {
    const { enrollmentNo, otp } = req.body;

    if (!enrollmentNo || !otp) {
      res.status(400).json({ message: 'Please provide enrollment number and OTP' });
      return;
    }

    const user = await User.findOne({ enrollmentNo, otp });
    if (!user) {
      res.status(401).json({ message: 'Invalid OTP' });
      return;
    }

    if (user.otpExpiry && new Date() > user.otpExpiry) {
      res.status(401).json({ message: 'OTP expired' });
      return;
    }

    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    res.json({ message: 'OTP verified successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { enrollmentNo, otp, newPassword } = req.body;

    if (!enrollmentNo || !otp || !newPassword) {
      res.status(400).json({ message: 'Please provide enrollment number, OTP and new password' });
      return;
    }

    const user = await User.findOne({ enrollmentNo, otp });
    if (!user) {
      res.status(401).json({ message: 'Invalid OTP' });
      return;
    }

    if (user.otpExpiry && new Date() > user.otpExpiry) {
      res.status(401).json({ message: 'OTP expired' });
      return;
    }

    user.password = newPassword;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const refreshTokenFromCookie = req.cookies?.refreshToken;
    const enrollmentNo = req.body.enrollmentNo || req.query.enrollmentNo;
    
    if (enrollmentNo) {
      const user = await User.findOne({ enrollmentNo });
      if (user) {
        user.refreshToken = undefined;
        await user.save();
      }
    } else if (refreshTokenFromCookie) {
      const decoded = verifyRefreshToken(refreshTokenFromCookie);
      const user = await User.findById(decoded.id);
      if (user) {
        user.refreshToken = undefined;
        await user.save();
      }
    }

    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

const maskEmail = (email: string): string => {
  const [local, domain] = email.split('@');
  return local.slice(0, 2) + '***@' + domain;
};

export const generatePasswordByEnrollment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { enrollmentNo, dob } = req.body;

    if (!enrollmentNo || !dob) {
      res.status(400).json({ message: 'Please provide enrollment number and date of birth' });
      return;
    }

    const user = await User.findOne({ enrollmentNo, dob });
    if (!user) {
      res.status(404).json({ message: 'User not found with provided enrollment number and date of birth' });
      return;
    }

    const newPassword = generatePassword(enrollmentNo);
    user.password = newPassword;
    await user.save();

    res.json({ 
      message: 'Password generated successfully!',
      generatedPassword: newPassword
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};