const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

const teacherRoutes = require("./routes/teacherRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const roomRoutes = require("./routes/roomRoutes");
const batchRoutes = require("./routes/batchRoutes");
const timetableRoutes = require("./routes/timetableRoutes"); // ✅ ADD THIS
const timetableGenerateRoutes = require("./routes/timetableGenerateRoutes");


const app = express();

app.use(cors());
app.use(bodyParser.json());

// Register Routes
app.use("/api/teachers", teacherRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/batches", batchRoutes);
app.use("/api/timetables", timetableRoutes); // ✅ ADD THIS
app.use("/api/timetableGenerate", timetableGenerateRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/timetableDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB connection error:", err));

app.listen(5000, () => console.log("Server running on port 5000"));
