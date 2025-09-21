const express = require("express");
const router = express.Router();
const Teacher = require("../models/Teacher");
const Subject = require("../models/Subject");
const Room = require("../models/Room");
const Batch = require("../models/Batch");
const Timetable = require("../models/Timetable");

// Generate timetable
router.post("/generate", async (req, res) => {
  try {
    const teachers = await Teacher.find();
    const subjects = await Subject.find();
    const rooms = await Room.find();
    const batches = await Batch.find();

    let timetable = [];

    // 🔹 Simple allocation: random assignment (for testing)
    batches.forEach((batch) => {
      subjects.forEach((sub) => {
        let teacher = teachers[Math.floor(Math.random() * teachers.length)];
        let room = rooms[Math.floor(Math.random() * rooms.length)];

        timetable.push({
          timetable_id: "TT" + Math.floor(Math.random() * 10000),
          day: "Monday",
          slot: "9AM-10AM",
          teacher_id: teacher.teacher_id,
          sub_id: sub.sub_id,
          room_id: room.room_id,
          batch_id: batch.batch_id,
        });
      });
    });

    // Save timetable
    await Timetable.insertMany(timetable);

    res.json({ message: "Timetable generated", data: timetable });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
