// Models/courseModel.js
const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  students: { type: Number, required: true },
  teacher: { type: String, required: true }
});

module.exports = mongoose.model("Course", courseSchema);
