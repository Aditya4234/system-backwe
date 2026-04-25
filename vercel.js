require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', require('./dist/routes/authRoutes'));
app.use('/api/admin', require('./dist/routes/adminRoutes'));
app.use('/api/students', require('./dist/routes/studentRoutes'));
app.use('/api/teachers', require('./dist/routes/teacherRoutes'));
app.use('/api/courses', require('./dist/routes/courseRoutes'));
app.use('/api/attendance', require('./dist/routes/attendanceRoutes'));
app.use('/api/timetable', require('./dist/routes/timetableRoutes'));
app.use('/api/fees', require('./dist/routes/feeRoutes'));
app.use('/api/exams', require('./dist/routes/examRoutes'));
app.use('/api/notices', require('./dist/routes/noticeRoutes'));
app.use('/api/books', require('./dist/routes/bookRoutes'));
app.use('/api/events', require('./dist/routes/eventRoutes'));
app.use('/api/notes', require('./dist/routes/noteRoutes'));
app.use('/api/assignments', require('./dist/routes/assignmentRoutes'));
app.use('/api/admitcards', require('./dist/routes/admitCardRoutes'));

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