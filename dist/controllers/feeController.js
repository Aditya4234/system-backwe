"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteFee = exports.updateFee = exports.createFee = exports.getFees = void 0;
const Fee_1 = require("../models/Fee");
const getFees = async (req, res) => {
    try {
        const { status, student, className } = req.query;
        const filter = {};
        if (status)
            filter.status = status;
        if (student)
            filter.student = student;
        if (className)
            filter.className = className;
        const fees = await Fee_1.Fee.find(filter).populate('student', 'name rollNumber class');
        res.json(fees);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getFees = getFees;
const createFee = async (req, res) => {
    try {
        const { student, amount, status, dueDate } = req.body;
        const fee = await Fee_1.Fee.create({ student, amount, status, dueDate });
        const populated = await Fee_1.Fee.findById(fee._id).populate('student', 'name rollNumber');
        res.status(201).json(populated);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createFee = createFee;
const updateFee = async (req, res) => {
    try {
        const { status, amount, paidDate } = req.body;
        const fee = await Fee_1.Fee.findById(req.params.id);
        if (!fee) {
            res.status(404).json({ message: 'Fee record not found' });
            return;
        }
        if (status)
            fee.status = status;
        if (amount)
            fee.amount = amount;
        if (paidDate)
            fee.paidDate = paidDate;
        if (status === 'paid')
            fee.paidDate = new Date();
        await fee.save();
        const populated = await Fee_1.Fee.findById(fee._id).populate('student', 'name rollNumber');
        res.json(populated);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.updateFee = updateFee;
const deleteFee = async (req, res) => {
    try {
        const fee = await Fee_1.Fee.findByIdAndDelete(req.params.id);
        if (!fee) {
            res.status(404).json({ message: 'Fee record not found' });
            return;
        }
        res.json({ message: 'Fee deleted' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteFee = deleteFee;
//# sourceMappingURL=feeController.js.map