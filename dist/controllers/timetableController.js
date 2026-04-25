"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTimetableEntry = exports.updateTimetableEntry = exports.createTimetableEntry = exports.getTimetable = void 0;
const Timetable_1 = require("../models/Timetable");
const getTimetable = async (req, res) => {
    try {
        const { className } = req.query;
        const filter = className ? { className } : {};
        const timetable = await Timetable_1.Timetable.find(filter).populate('teacher', 'name subject').sort({ day: 1, time: 1 });
        res.json(timetable);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getTimetable = getTimetable;
const createTimetableEntry = async (req, res) => {
    try {
        const { className, day, time, subject, teacher } = req.body;
        const entry = await Timetable_1.Timetable.create({ className, day, time, subject, teacher });
        const populated = await Timetable_1.Timetable.findById(entry._id).populate('teacher', 'name subject');
        res.status(201).json(populated);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createTimetableEntry = createTimetableEntry;
const updateTimetableEntry = async (req, res) => {
    try {
        const { day, time, subject, teacher } = req.body;
        const entry = await Timetable_1.Timetable.findByIdAndUpdate(req.params.id, { day, time, subject, teacher }, { new: true }).populate('teacher', 'name subject');
        if (!entry) {
            res.status(404).json({ message: 'Timetable entry not found' });
            return;
        }
        res.json(entry);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.updateTimetableEntry = updateTimetableEntry;
const deleteTimetableEntry = async (req, res) => {
    try {
        const entry = await Timetable_1.Timetable.findByIdAndDelete(req.params.id);
        if (!entry) {
            res.status(404).json({ message: 'Timetable entry not found' });
            return;
        }
        res.json({ message: 'Timetable entry deleted' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteTimetableEntry = deleteTimetableEntry;
//# sourceMappingURL=timetableController.js.map