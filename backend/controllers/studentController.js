const Student = require("../models/Student");

// Add Student
const addStudent = async (req, res) => {
    try {
        const { studentName, class: studentClass, stream, interests } = req.body;

        const student = await Student.create({
            user: req.user.id,
            studentName,
            class: studentClass,
            stream,
            interests
        });

        res.status(201).json({
            success: true,
            message: "Student added successfully",
            data: student
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Students
const getStudents = async (req, res) => {
    try {
        const students = await Student.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get Single Student
const getStudent = async (req, res) => {
    try {
        const student = await Student.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            data: student
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid student ID"
        });
    }
};


// Update Student
const updateStudent = async (req, res) => {
    try {
        const { studentName, class: studentClass, stream, interests } = req.body;

        const student = await Student.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                studentName,
                class: studentClass,
                stream,
                interests
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            data: student
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Student
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid student ID"
        });
    }
};


module.exports = {
    addStudent,
    getStudents,
    getStudent,
    updateStudent,
    deleteStudent
};