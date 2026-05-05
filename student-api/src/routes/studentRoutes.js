const express = require("express");
const router = express.Router();
const {
  createStudent,
  getAllStudents,
  getTopper,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// IMPORTANT: /topper must be defined BEFORE /:id
// so Express doesn't treat "topper" as a dynamic :id param
router.get("/topper", getTopper);

router.post("/", createStudent);
router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

module.exports = router;
