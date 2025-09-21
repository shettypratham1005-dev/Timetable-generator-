import React, { useState, useEffect } from "react";

function TimetableForm({ selectedTimetable, onSave }) {
  const [form, setForm] = useState({
    timetable_id: "",
    day: "",
    slot: "",
    teacher_id: "",
    sub_id: "",
    room_id: "",
    batch_id: ""
  });

  useEffect(() => {
    if (selectedTimetable) setForm(selectedTimetable);
    else setForm({ timetable_id: "", day: "", slot: "", teacher_id: "", sub_id: "", room_id: "", batch_id: "" });
  }, [selectedTimetable]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = selectedTimetable ? "PUT" : "POST";
    const url = selectedTimetable
      ? `http://localhost:5000/api/timetables/${selectedTimetable._id}`
      : "http://localhost:5000/api/timetables";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) { onSave(); if (!selectedTimetable) setForm({ timetable_id: "", day: "", slot: "", teacher_id: "", sub_id: "", room_id: "", batch_id: "" }); }
    else alert("Error saving timetable");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{selectedTimetable ? "Edit Timetable" : "Add Timetable"}</h3>
      <input name="timetable_id" value={form.timetable_id} onChange={handleChange} placeholder="Timetable ID" required disabled={!!selectedTimetable} /><br />
      <input name="day" value={form.day} onChange={handleChange} placeholder="Day" /><br />
      <input name="slot" value={form.slot} onChange={handleChange} placeholder="Slot" /><br />
      <input name="teacher_id" value={form.teacher_id} onChange={handleChange} placeholder="Teacher ID" /><br />
      <input name="sub_id" value={form.sub_id} onChange={handleChange} placeholder="Subject ID" /><br />
      <input name="room_id" value={form.room_id} onChange={handleChange} placeholder="Room ID" /><br />
      <input name="batch_id" value={form.batch_id} onChange={handleChange} placeholder="Batch ID" /><br />
      <button type="submit">{selectedTimetable ? "Update" : "Add Timetable"}</button>
      {selectedTimetable && <button type="button" onClick={() => onSave()} style={{ marginLeft: 8 }}>Cancel</button>}
    </form>
  );
}

export default TimetableForm;
