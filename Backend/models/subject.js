const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema({
    sub_id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    type: { type: String },  // theory / practical
    credits: { type: Number }
});
module.exports = mongoose.models.Subject|| mongoose.model("Subject", subjectSchema);

