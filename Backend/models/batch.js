const mongoose = require("mongoose");

const batchSchema = new mongoose.Schema({
  batch_id: { type: String, required: true, unique: true },
  year: { type: String, required: true },
  division: { type: String, required: true },
  semester: { type: String, required: true },
  studentsCount: { type: Number, required: true },
  students_id: [{ type: String }]   // optional array if you want student IDs
});

module.exports = mongoose.models.Batch || mongoose.model("Batch", batchSchema);

