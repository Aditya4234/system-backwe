"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const adminRoutes_1 = __importDefault(require("./routes/adminRoutes"));
const studentRoutes_1 = __importDefault(require("./routes/studentRoutes"));
const teacherRoutes_1 = __importDefault(require("./routes/teacherRoutes"));
const courseRoutes_1 = __importDefault(require("./routes/courseRoutes"));
const attendanceRoutes_1 = __importDefault(require("./routes/attendanceRoutes"));
const timetableRoutes_1 = __importDefault(require("./routes/timetableRoutes"));
const feeRoutes_1 = __importDefault(require("./routes/feeRoutes"));
const examRoutes_1 = __importDefault(require("./routes/examRoutes"));
const noticeRoutes_1 = __importDefault(require("./routes/noticeRoutes"));
const bookRoutes_1 = __importDefault(require("./routes/bookRoutes"));
const eventRoutes_1 = __importDefault(require("./routes/eventRoutes"));
const noteRoutes_1 = __importDefault(require("./routes/noteRoutes"));
const assignmentRoutes_1 = __importDefault(require("./routes/assignmentRoutes"));
const admitCardRoutes_1 = __importDefault(require("./routes/admitCardRoutes"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.use('/api/auth', authRoutes_1.default);
app.use('/api/admin', adminRoutes_1.default);
app.use('/api/students', studentRoutes_1.default);
app.use('/api/teachers', teacherRoutes_1.default);
app.use('/api/courses', courseRoutes_1.default);
app.use('/api/attendance', attendanceRoutes_1.default);
app.use('/api/timetable', timetableRoutes_1.default);
app.use('/api/fees', feeRoutes_1.default);
app.use('/api/exams', examRoutes_1.default);
app.use('/api/notices', noticeRoutes_1.default);
app.use('/api/books', bookRoutes_1.default);
app.use('/api/events', eventRoutes_1.default);
app.use('/api/notes', noteRoutes_1.default);
app.use('/api/assignments', assignmentRoutes_1.default);
app.use('/api/admitcards', admitCardRoutes_1.default);
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'College Management API is running' });
});
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});
exports.default = app;
//# sourceMappingURL=app.js.map