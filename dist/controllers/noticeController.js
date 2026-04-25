"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteNotice = exports.updateNotice = exports.createNotice = exports.getNotices = void 0;
const Notice_1 = require("../models/Notice");
const getNotices = async (req, res) => {
    try {
        const { priority } = req.query;
        const filter = priority ? { priority } : {};
        const notices = await Notice_1.Notice.find(filter).sort({ date: -1 });
        res.json(notices);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getNotices = getNotices;
const createNotice = async (req, res) => {
    try {
        const { title, description, priority } = req.body;
        const notice = await Notice_1.Notice.create({ title, description, priority });
        res.status(201).json(notice);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createNotice = createNotice;
const updateNotice = async (req, res) => {
    try {
        const notice = await Notice_1.Notice.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!notice) {
            res.status(404).json({ message: 'Notice not found' });
            return;
        }
        res.json(notice);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.updateNotice = updateNotice;
const deleteNotice = async (req, res) => {
    try {
        const notice = await Notice_1.Notice.findByIdAndDelete(req.params.id);
        if (!notice) {
            res.status(404).json({ message: 'Notice not found' });
            return;
        }
        res.json({ message: 'Notice deleted' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteNotice = deleteNotice;
//# sourceMappingURL=noticeController.js.map