"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCourse = exports.updateCourse = exports.createCourse = exports.getCourse = exports.getCourses = void 0;
const Course_1 = require("../models/Course");
const getCourses = async (req, res) => {
    try {
        const courses = await Course_1.Course.find().populate('teacher', 'name subject');
        res.json(courses);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getCourses = getCourses;
const getCourse = async (req, res) => {
    try {
        const course = await Course_1.Course.findById(req.params.id).populate('teacher', 'name subject');
        if (!course) {
            res.status(404).json({ message: 'Course not found' });
            return;
        }
        res.json(course);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getCourse = getCourse;
const createCourse = async (req, res) => {
    try {
        const { courseName, courseCode, duration, teacher, className, credits } = req.body;
        const course = await Course_1.Course.create({ courseName, courseCode, duration, teacher, className, credits });
        res.status(201).json(course);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createCourse = createCourse;
const updateCourse = async (req, res) => {
    try {
        const course = await Course_1.Course.findById(req.params.id);
        if (!course) {
            res.status(404).json({ message: 'Course not found' });
            return;
        }
        const { courseName, courseCode, duration, teacher, className, credits } = req.body;
        if (courseName)
            course.courseName = courseName;
        if (courseCode)
            course.courseCode = courseCode;
        if (duration)
            course.duration = duration;
        if (teacher)
            course.teacher = teacher;
        if (className)
            course.className = className;
        if (credits !== undefined)
            course.credits = credits;
        const updatedCourse = await course.save();
        res.json(updatedCourse);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.updateCourse = updateCourse;
const deleteCourse = async (req, res) => {
    try {
        const course = await Course_1.Course.findById(req.params.id);
        if (!course) {
            res.status(404).json({ message: 'Course not found' });
            return;
        }
        await course.deleteOne();
        res.json({ message: 'Course deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteCourse = deleteCourse;
//# sourceMappingURL=courseController.js.map