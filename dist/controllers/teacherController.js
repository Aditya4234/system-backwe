"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTeacher = exports.updateTeacher = exports.createTeacher = exports.getTeacher = exports.getTeachers = void 0;
const Teacher_1 = require("../models/Teacher");
const getTeachers = async (req, res) => {
    try {
        const teachers = await Teacher_1.Teacher.find().populate('userId', 'name email');
        res.json(teachers);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getTeachers = getTeachers;
const getTeacher = async (req, res) => {
    try {
        const teacher = await Teacher_1.Teacher.findById(req.params.id).populate('userId', 'name email');
        if (!teacher) {
            res.status(404).json({ message: 'Teacher not found' });
            return;
        }
        res.json(teacher);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getTeacher = getTeacher;
const createTeacher = async (req, res) => {
    try {
        const { name, email, phone, subject, qualification, userId } = req.body;
        const teacherExists = await Teacher_1.Teacher.findOne({ email });
        if (teacherExists) {
            res.status(400).json({ message: 'Teacher with this email already exists' });
            return;
        }
        const teacher = await Teacher_1.Teacher.create({
            name,
            email,
            phone,
            subject,
            qualification,
            userId
        });
        res.status(201).json(teacher);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createTeacher = createTeacher;
const updateTeacher = async (req, res) => {
    try {
        const teacher = await Teacher_1.Teacher.findById(req.params.id);
        if (!teacher) {
            res.status(404).json({ message: 'Teacher not found' });
            return;
        }
        const { name, email, phone, subject, qualification } = req.body;
        if (name)
            teacher.name = name;
        if (email)
            teacher.email = email;
        if (phone)
            teacher.phone = phone;
        if (subject)
            teacher.subject = subject;
        if (qualification)
            teacher.qualification = qualification;
        const updatedTeacher = await teacher.save();
        res.json(updatedTeacher);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.updateTeacher = updateTeacher;
const deleteTeacher = async (req, res) => {
    try {
        const teacher = await Teacher_1.Teacher.findById(req.params.id);
        if (!teacher) {
            res.status(404).json({ message: 'Teacher not found' });
            return;
        }
        await teacher.deleteOne();
        res.json({ message: 'Teacher deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteTeacher = deleteTeacher;
//# sourceMappingURL=teacherController.js.map