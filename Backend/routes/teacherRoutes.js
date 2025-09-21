const express = require("express");
const router = express.Router();
const Teacher = require("../models/teacher");

// Create Teacher
router.post("/", async (req, res) => {
    try {
        const teacher = new Teacher(req.body);
        await teacher.save();
        res.status(201).json(teacher);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get All Teachers
router.get("/", async (req, res) => {
    try {
        const teachers = await Teacher.find();
        res.json(teachers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get Teacher by teacher_id (from ERD, not Mongo _id)
router.get("/:teacher_id", async (req, res) => {
    try {
        const teacher = await Teacher.findOne({ teacher_id: req.params.teacher_id });
        if (!teacher) return res.status(404).json({ error: "Teacher not found" });
        res.json(teacher);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Teacher.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE Teacher by _id
router.put("/:id", async (req, res) => {
  try {
    const updatedTeacher = await Teacher.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedTeacher) return res.status(404).json({ error: "Teacher not found" });
    res.json(updatedTeacher);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


module.exports = router;
