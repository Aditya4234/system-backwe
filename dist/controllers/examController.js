"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteExam = exports.updateExam = exports.createExam = exports.getExams = void 0;
const Exam_1 = require("../models/Exam");
const getExams = async (req, res) => {
    try {
        const { className, subject } = req.query;
        const filter = {};
        if (className)
            filter.className = className;
        if (subject)
            filter.subject = subject;
        const exams = await Exam_1.Exam.find(filter).sort({ date: 1 });
        res.json(exams);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getExams = getExams;
const createExam = async (req, res) => {
    try {
        const { subject, className, date, time, duration, room } = req.body;
        const exam = await Exam_1.Exam.create({ subject, className, date, time, duration, room });
        res.status(201).json(exam);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createExam = createExam;
const updateExam = async (req, res) => {
    try {
        const exam = await Exam_1.Exam.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!exam) {
            res.status(404).json({ message: 'Exam not found' });
            return;
        }
        res.json(exam);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.updateExam = updateExam;
const deleteExam = async (req, res) => {
    try {
        const exam = await Exam_1.Exam.findByIdAndDelete(req.params.id);
        if (!exam) {
            res.status(404).json({ message: 'Exam not found' });
            return;
        }
        res.json({ message: 'Exam deleted' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteExam = deleteExam;
//# sourceMappingURL=examController.js.map