import nodemailer from 'nodemailer';

export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const generatePassword = (enrollmentNo: string): string => {
  const enrollmentPart = enrollmentNo.slice(-4);
  const randomPart = Math.random().toString(36).slice(-4).toUpperCase();
  return enrollmentPart + randomPart;
};

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASS || 'your-app-password'
  }
});

export const sendOTPEmail = async (email: string, otp: string): Promise<void> => {
  const mailOptions = {
    from: process.env.EMAIL_USER || 'your-email@gmail.com',
    to: email,
    subject: 'Password Reset OTP - EduCollege',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">EduCollege Password Reset</h2>
        <p>Your OTP for password reset is:</p>
        <div style="background: #f3f4f6; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #2563eb;">
          ${otp}
        </div>
        <p style="color: #6b7280; font-size: 14px;">This OTP will expire in 10 minutes.</p>
        <p style="color: #6b7280; font-size: 14px;">If you didn't request this, please ignore this email.</p>
      </div>
    `
  };

  await transporter.sendMail(mailOptions);
};

export const sendWelcomeEmail = async (email: string, name: string, enrollmentNo: string): Promise<void> => {
  const mailOptions = {
    from: process.env.EMAIL_USER || 'your-email@gmail.com',
    to: email,
    subject: 'Welcome to EduCollege',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Welcome to EduCollege!</h2>
        <p>Hello ${name},</p>
        <p>Welcome to our college management system. Your account has been created successfully.</p>
        <div style="background: #f3f4f6; padding: 15px; margin: 20px 0;">
          <p style="margin: 5px 0;"><strong>Enrollment No:</strong> ${enrollmentNo}</p>
        </div>
        <p>Please login using your enrollment number and password provided by the admin.</p>
      </div>
    `
  };

  await transporter.sendMail(mailOptions);
};