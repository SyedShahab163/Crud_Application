import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

// MongoDB connect
await mongoose.connect("mongodb://localhost:27017/studentsDB");

// Schema & Model
const StudentSchema = new mongoose.Schema({
  name: String,
  rollNo: Number,
  class: String,
});
const Student = mongoose.model("Student", StudentSchema);

// ==================== CRUD ====================

// (C) CREATE student
app.post("/students", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json({ message: "Student created", student });
});

// (R) READ all students
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// (R) READ single student
app.get("/students/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.json(student);
});

// (U) UPDATE student
app.put("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json({ message: "Student updated", student });
});

// (D) DELETE student
app.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Student deleted" });
});

// Start server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
