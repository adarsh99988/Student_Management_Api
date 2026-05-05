const Student = require("../models/Student");

// POST /students — Create a new student
const createStudent = async (req, res) => {
  try {
    const { name, marks, course } = req.body;

    const student = await Student.create({ name, marks, course });

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// GET /students — Get all students
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// GET /students/topper — Get student with highest marks (BONUS)
const getTopper = async (req, res) => {
  try {
    const topper = await Student.findOne().sort({ marks: -1 });

    if (!topper) {
      return res.status(404).json({ success: false, message: "No students found" });
    }

    res.status(200).json({
      success: true,
      message: "Topper retrieved successfully",
      data: topper,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// GET /students/:id — Get a single student by ID
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    res.status(200).json({ success: true, data: student });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid student ID format" });
    }
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// PUT /students/:id — Update a student
const updateStudent = async (req, res) => {
  try {
    const { name, marks, course } = req.body;

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, marks, course },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid student ID format" });
    }
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// DELETE /students/:id — Delete a student
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: student,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid student ID format" });
    }
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getTopper,
  getStudentById,
  updateStudent,
  deleteStudent,
};
