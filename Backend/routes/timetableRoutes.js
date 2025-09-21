const express = require("express");
const router = express.Router();
const Timetable = require("../models/timetable");

// POST: Create a new timetable
router.post("/", async (req, res) => {
  try {
    const timetable = new Timetable(req.body);
    await timetable.save();
    res.status(201).json(timetable);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET: Get all timetables
router.get("/", async (req, res) => {
  try {
    const timetables = await Timetable.find();
    res.json(timetables);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Timetable.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE Timetable Entry by _id
router.put("/:id", async (req, res) => {
  try {
    const updatedTimetable = await Timetable.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedTimetable)
      return res.status(404).json({ error: "Timetable not found" });
    res.json(updatedTimetable);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


module.exports = router;

