const express = require("express");
const router = express.Router();

// Import your models
const Teacher = require("../models/Teacher");
const Subject = require("../models/Subject");
const Room = require("../models/Room");
const Batch = require("../models/Batch");
const Timetable = require("../models/Timetable");

// Simple timetable generation endpoint
router.post("/", async (req, res) => {
  try {
    // Example: just pick first teacher, subject, room, batch
    const teacher = await Teacher.findOne();
    const subject = await Subject.findOne();
    const room = await Room.findOne();
    const batch = await Batch.findOne();

    if (!teacher || !subject || !room || !batch) {
      return res.status(400).json({ error: "Not enough data to generate timetable" });
    }

    const timetable = new Timetable({
      timetable_id: "TTGEN1",
      day: "Monday",
      slot: "9AM-10AM",
      teacher_id: teacher.teacher_id,
      sub_id: subject.sub_id,
      room_id: room.room_id,
      batch_id: batch.batch_id,
    });

    await timetable.save();

    res.json({ message: "Timetable generated!", timetable });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
