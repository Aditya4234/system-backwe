require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

const authRoutes = require('./dist/routes/authRoutes').default || require('./dist/routes/authRoutes');
const adminRoutes = require('./dist/routes/adminRoutes').default || require('./dist/routes/adminRoutes');
const studentRoutes = require('./dist/routes/studentRoutes').default || require('./dist/routes/studentRoutes');
const teacherRoutes = require('./dist/routes/teacherRoutes').default || require('./dist/routes/teacherRoutes');
const courseRoutes = require('./dist/routes/courseRoutes').default || require('./dist/routes/courseRoutes');
const attendanceRoutes = require('./dist/routes/attendanceRoutes').default || require('./dist/routes/attendanceRoutes');
const timetableRoutes = require('./dist/routes/timetableRoutes').default || require('./dist/routes/timetableRoutes');
const feeRoutes = require('./dist/routes/feeRoutes').default || require('./dist/routes/feeRoutes');
const examRoutes = require('./dist/routes/examRoutes').default || require('./dist/routes/examRoutes');
const noticeRoutes = require('./dist/routes/noticeRoutes').default || require('./dist/routes/noticeRoutes');
const bookRoutes = require('./dist/routes/bookRoutes').default || require('./dist/routes/bookRoutes');
const eventRoutes = require('./dist/routes/eventRoutes').default || require('./dist/routes/eventRoutes');
const noteRoutes = require('./dist/routes/noteRoutes').default || require('./dist/routes/noteRoutes');
const assignmentRoutes = require('./dist/routes/assignmentRoutes').default || require('./dist/routes/assignmentRoutes');
const admitCardRoutes = require('./dist/routes/admitCardRoutes').default || require('./dist/routes/admitCardRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/fees', feeRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/admitcards', admitCardRoutes);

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

module.exports = app;