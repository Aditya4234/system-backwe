"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteStudent = exports.updateStudent = exports.createStudent = exports.getStudent = exports.getStudents = void 0;
const Student_1 = require("../models/Student");
const getStudents = async (req, res) => {
    try {
        const students = await Student_1.Student.find().populate('userId', 'name email');
        res.json(students);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getStudents = getStudents;
const getStudent = async (req, res) => {
    try {
        const student = await Student_1.Student.findById(req.params.id).populate('userId', 'name email');
        if (!student) {
            res.status(404).json({ message: 'Student not found' });
            return;
        }
        res.json(student);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getStudent = getStudent;
const createStudent = async (req, res) => {
    try {
        const { name, rollNumber, class: className, email, phone, userId } = req.body;
        const studentExists = await Student_1.Student.findOne({ rollNumber });
        if (studentExists) {
            res.status(400).json({ message: 'Student with this roll number already exists' });
            return;
        }
        const student = await Student_1.Student.create({
            name,
            rollNumber,
            class: className,
            email,
            phone,
            userId
        });
        res.status(201).json(student);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createStudent = createStudent;
const updateStudent = async (req, res) => {
    try {
        const student = await Student_1.Student.findById(req.params.id);
        if (!student) {
            res.status(404).json({ message: 'Student not found' });
            return;
        }
        const { name, rollNumber, class: className, email, phone } = req.body;
        if (name)
            student.name = name;
        if (rollNumber)
            student.rollNumber = rollNumber;
        if (className)
            student.class = className;
        if (email)
            student.email = email;
        if (phone)
            student.phone = phone;
        const updatedStudent = await student.save();
        res.json(updatedStudent);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.updateStudent = updateStudent;
const deleteStudent = async (req, res) => {
    try {
        const student = await Student_1.Student.findById(req.params.id);
        if (!student) {
            res.status(404).json({ message: 'Student not found' });
            return;
        }
        await student.deleteOne();
        res.json({ message: 'Student deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteStudent = deleteStudent;
//# sourceMappingURL=studentController.js.map