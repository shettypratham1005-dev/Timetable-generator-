const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema({
    timetable_id: { type: String, required: true, unique: true },
    day: { type: String, required: true },      // e.g. "Monday"
    slot: { type: String, required: true },     // e.g. "10AM-11AM"

    teacher_id: { type: String, required: true },   // store teacher_id directly
    sub_id: { type: String, required: true },       // store subject_id directly
    room_id: { type: String, required: true },      // store room_id
    batch_id: { type: String, required: true }      // store batch_id
});

module.exports = mongoose.models.Timetable || mongoose.model("Timetable", timetableSchema);

