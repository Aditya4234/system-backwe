import { Router } from 'express';
import { register, login, refreshToken, requestPasswordReset, verifyOTP, resetPassword, logout, generatePasswordByEnrollment } from '../controllers/authController';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/refresh-token', refreshToken);
router.post('/request-password-reset', requestPasswordReset);
router.post('/verify-otp', verifyOTP);
router.post('/reset-password', resetPassword);
router.post('/logout', logout);
router.post('/generate-password', generatePasswordByEnrollment);

export default router;