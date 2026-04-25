"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAttendance = exports.bulkMarkAttendance = exports.markAttendance = exports.getAttendanceRecords = void 0;
const Attendance_1 = require("../models/Attendance");
const getAttendanceRecords = async (req, res) => {
    try {
        const { className, date, student } = req.query;
        const filter = {};
        if (className)
            filter.className = className;
        if (date)
            filter.date = new Date(date);
        if (student)
            filter.student = student;
        const attendance = await Attendance_1.Attendance.find(filter)
            .populate('student', 'name rollNumber')
            .sort({ date: -1 });
        res.json(attendance);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getAttendanceRecords = getAttendanceRecords;
const markAttendance = async (req, res) => {
    try {
        const { student, date, status, className } = req.body;
        const attendance = await Attendance_1.Attendance.create({
            student,
            date: date || Date.now(),
            status,
            className
        });
        const populated = await Attendance_1.Attendance.findById(attendance._id).populate('student', 'name rollNumber');
        res.status(201).json(populated);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.markAttendance = markAttendance;
const bulkMarkAttendance = async (req, res) => {
    try {
        const { records, className, date } = req.body;
        const attendanceRecords = records.map((record) => ({
            student: record.student,
            date: date || Date.now(),
            status: record.status,
            className
        }));
        await Attendance_1.Attendance.insertMany(attendanceRecords);
        res.json({ message: 'Attendance marked successfully' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.bulkMarkAttendance = bulkMarkAttendance;
const updateAttendance = async (req, res) => {
    try {
        const { status } = req.body;
        const attendance = await Attendance_1.Attendance.findById(req.params.id);
        if (!attendance) {
            res.status(404).json({ message: 'Attendance record not found' });
            return;
        }
        attendance.status = status;
        await attendance.save();
        const populated = await Attendance_1.Attendance.findById(attendance._id).populate('student', 'name rollNumber');
        res.json(populated);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.updateAttendance = updateAttendance;
//# sourceMappingURL=attendanceController.js.map