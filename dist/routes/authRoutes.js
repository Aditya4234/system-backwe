"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const router = (0, express_1.Router)();
router.post('/register', authController_1.register);
router.post('/login', authController_1.login);
router.post('/refresh-token', authController_1.refreshToken);
router.post('/request-password-reset', authController_1.requestPasswordReset);
router.post('/verify-otp', authController_1.verifyOTP);
router.post('/reset-password', authController_1.resetPassword);
router.post('/logout', authController_1.logout);
router.post('/generate-password', authController_1.generatePasswordByEnrollment);
exports.default = router;
//# sourceMappingURL=authRoutes.js.map