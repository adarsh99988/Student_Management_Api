const express = require("express");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student Management API is running",
    endpoints: {
      "POST /students": "Create a new student",
      "GET /students": "Get all students",
      "GET /students/topper": "Get student with highest marks",
      "GET /students/:id": "Get student by ID",
      "PUT /students/:id": "Update student by ID",
      "DELETE /students/:id": "Delete student by ID",
    },
  });
});

// Student routes
app.use("/students", studentRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
