"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAssignment = exports.createAssignment = exports.getAssignments = void 0;
const Assignment_1 = require("../models/Assignment");
const getAssignments = async (req, res) => {
    try {
        const { className, subject } = req.query;
        const filter = {};
        if (className)
            filter.className = className;
        if (subject)
            filter.subject = subject;
        const assignments = await Assignment_1.Assignment.find(filter).populate('uploadedBy', 'name').sort({ dueDate: 1 });
        res.json(assignments);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getAssignments = getAssignments;
const createAssignment = async (req, res) => {
    try {
        const { title, description, subject, className, dueDate, totalMarks, fileUrl } = req.body;
        const assignment = await Assignment_1.Assignment.create({
            title,
            description,
            subject,
            className,
            dueDate,
            totalMarks,
            fileUrl,
            uploadedBy: req.user._id
        });
        const populated = await Assignment_1.Assignment.findById(assignment._id).populate('uploadedBy', 'name');
        res.status(201).json(populated);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createAssignment = createAssignment;
const deleteAssignment = async (req, res) => {
    try {
        const assignment = await Assignment_1.Assignment.findByIdAndDelete(req.params.id);
        if (!assignment) {
            res.status(404).json({ message: 'Assignment not found' });
            return;
        }
        res.json({ message: 'Assignment deleted' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteAssignment = deleteAssignment;
//# sourceMappingURL=assignmentController.js.map