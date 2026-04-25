"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAdmitCardByStudent = exports.createAdmitCard = exports.getAdmitCards = void 0;
const AdmitCard_1 = require("../models/AdmitCard");
const getAdmitCards = async (req, res) => {
    try {
        const { student, className } = req.query;
        const filter = {};
        if (student)
            filter.student = student;
        if (className)
            filter.className = className;
        const admitCards = await AdmitCard_1.AdmitCard.find(filter)
            .populate('student', 'name rollNumber class')
            .populate('exam', 'subject')
            .sort({ examDate: 1 });
        res.json(admitCards);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getAdmitCards = getAdmitCards;
const createAdmitCard = async (req, res) => {
    try {
        const { student, exam, examDate, examTime, roomNumber, className, subject } = req.body;
        const admitCard = await AdmitCard_1.AdmitCard.create({
            student,
            exam,
            examDate,
            examTime,
            roomNumber,
            className,
            subject
        });
        const populated = await AdmitCard_1.AdmitCard.findById(admitCard._id)
            .populate('student', 'name rollNumber class')
            .populate('exam', 'subject');
        res.status(201).json(populated);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createAdmitCard = createAdmitCard;
const getAdmitCardByStudent = async (req, res) => {
    try {
        const { studentId } = req.params;
        const admitCards = await AdmitCard_1.AdmitCard.find({ student: studentId })
            .populate('exam', 'subject date time')
            .sort({ examDate: 1 });
        res.json(admitCards);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getAdmitCardByStudent = getAdmitCardByStudent;
//# sourceMappingURL=admitCardController.js.map