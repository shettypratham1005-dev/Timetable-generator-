import React, { useEffect, useState } from "react";
import TimetableForm from "./TimetableForm";

function TimetableList() {
  const [timetables, setTimetables] = useState([]);
  const [editingTimetable, setEditingTimetable] = useState(null);

  const fetchTimetables = () => {
    fetch("http://localhost:5000/api/timetables")
      .then((res) => res.json())
      .then((data) => setTimetables(data));
  };

  useEffect(() => {
    fetchTimetables();
  }, []);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/timetables/${id}`, { method: "DELETE" });
    fetchTimetables();
  };

  const handleSave = () => {
    setEditingTimetable(null);
    fetchTimetables();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Timetables</h1>

      {editingTimetable && (
        <TimetableForm selectedTimetable={editingTimetable} onSave={handleSave} />
      )}

      <table>
        <thead>
          <tr>
            <th>Timetable ID</th>
            <th>Day</th>
            <th>Slot</th>
            <th>Teacher</th>
            <th>Subject</th>
            <th>Room</th>
            <th>Batch</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {timetables.map((tt) => (
            <tr key={tt._id}>
              <td>{tt.timetable_id}</td>
              <td>{tt.day}</td>
              <td>{tt.slot}</td>
              <td>{tt.teacher_id}</td>
              <td>{tt.sub_id}</td>
              <td>{tt.room_id}</td>
              <td>{tt.batch_id}</td>
              <td>
                <button className="edit" onClick={() => setEditingTimetable(tt)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(tt._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TimetableList;
