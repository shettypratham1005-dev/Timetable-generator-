const mongoose = require("mongoose");  // ✅ ADD THIS at the top

const teacherSchema = new mongoose.Schema({
    teacher_id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    department: { type: String, required: true },  // or maxLectures if you want
    maxLectures: { type: Number, required: false },
    availableSlots: [{ type: String }],
    subjects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Subject" }]
});

module.exports = mongoose.models.Teacher || mongoose.model("Teacher", teacherSchema);

