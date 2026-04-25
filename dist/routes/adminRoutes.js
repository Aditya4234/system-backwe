"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const User_1 = require("../models/User");
const router = (0, express_1.Router)();
router.post('/create-student', async (req, res) => {
    try {
        const { name, email, enrollmentNo, dob, role } = req.body;
        if (!name || !email || !enrollmentNo || !dob) {
            res.status(400).json({ message: 'Please provide all required fields' });
            return;
        }
        const userExists = await User_1.User.findOne({ $or: [{ email }, { enrollmentNo }] });
        if (userExists) {
            res.status(400).json({ message: 'User already exists' });
            return;
        }
        const defaultPassword = enrollmentNo.slice(-4) + '@1234';
        const user = await User_1.User.create({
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
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.get('/students', async (req, res) => {
    try {
        const students = await User_1.User.find({ role: 'student' }).select('-password');
        res.json(students);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const user = await User_1.User.findByIdAndDelete(req.params.id);
        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }
        res.json({ message: 'User deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.default = router;
//# sourceMappingURL=adminRoutes.js.map