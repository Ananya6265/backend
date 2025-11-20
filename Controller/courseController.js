// controllers/courseController.js
const Course = require("../Models/courseModel");

// Add Course
exports.addCourseController = async (req, res) => {
  try {
    const { name, description, students, teacher } = req.body;

    // Validation
    if (!name || !description || !students || !teacher) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create course
    const newCourse = await Course.create({
      name,
      description,
      students,
      teacher,
    });

    res.status(201).json({
      message: "Course added successfully",
      course: newCourse,
    });

  } catch (err) {
    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};
