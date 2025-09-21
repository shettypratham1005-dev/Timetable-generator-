import "./styles.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import TeacherList from "./components/TeacherList";
import SubjectList from "./components/SubjectList";
import RoomList from "./components/RoomList";
import BatchList from "./components/BatchList";
import TimetableList from "./components/TimetableList";

import TeacherForm from "./components/TeacherForm";
import SubjectForm from "./components/SubjectForm";
import RoomForm from "./components/RoomForm";
import BatchForm from "./components/BatchForm";
import TimetableForm from "./components/TimetableForm";

function App() {
  return (
    <Router>
      {/* ✅ Navigation Menu */}
      <nav style={{ display: "flex", gap: "15px", padding: "10px" }}>
        <Link to="/teachers">Teachers</Link>
        <Link to="/subjects">Subjects</Link>
        <Link to="/rooms">Rooms</Link>
        <Link to="/batches">Batches</Link>
        <Link to="/timetables">Timetables</Link>
      </nav>

      {/* ✅ All Routes */}
      <Routes>
        {/* List Pages */}
        <Route path="/teachers" element={<TeacherList />} />
        <Route path="/subjects" element={<SubjectList />} />
        <Route path="/rooms" element={<RoomList />} />
        <Route path="/batches" element={<BatchList />} />
        <Route path="/timetables" element={<TimetableList />} />

        {/* Add Forms (⬇️ Add this block inside <Routes> */}
        <Route path="/add-teacher" element={<TeacherForm onSave={() => window.location.href = "/teachers"} />} />
        <Route path="/add-subject" element={<SubjectForm onSave={() => window.location.href = "/subjects"} />} />
        <Route path="/add-room" element={<RoomForm onSave={() => window.location.href = "/rooms"} />} />
        <Route path="/add-batch" element={<BatchForm onSave={() => window.location.href = "/batches"} />} />
        <Route path="/add-timetable" element={<TimetableForm onSave={() => window.location.href = "/timetables"} />} />
      </Routes>
    </Router>
  );
}

export default App;
