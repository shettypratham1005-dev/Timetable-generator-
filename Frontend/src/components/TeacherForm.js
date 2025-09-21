// src/components/TeacherForm.js
import React, { useState, useEffect } from "react";

function TeacherForm({ selectedTeacher, onSave }) {
  const [formData, setFormData] = useState({
    teacher_id: "",
    name: "",
    department: ""
  });

  useEffect(() => {
    if (selectedTeacher) {
      // copy only fields you expect (avoid MongoDB _id leaking into form)
      setFormData({
        teacher_id: selectedTeacher.teacher_id || "",
        name: selectedTeacher.name || "",
        department: selectedTeacher.department || ""
      });
    } else {
      setFormData({ teacher_id: "", name: "", department: "" });
    }
  }, [selectedTeacher]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const method = selectedTeacher ? "PUT" : "POST";
      // if editing use DB _id else POST to collection
      const url = selectedTeacher
        ? `http://localhost:5000/api/teachers/${selectedTeacher._id}`
        : "http://localhost:5000/api/teachers";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const err = await res.json();
        alert("Error: " + (err.error || res.statusText));
        return;
      }

      // success
      if (onSave) onSave(); // parent will refresh list and clear selection
      if (!selectedTeacher) {
        setFormData({ teacher_id: "", name: "", department: "" });
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 16 }}>
      <h3>{selectedTeacher ? "Edit Teacher" : "Add Teacher"}</h3>

      <input
        name="teacher_id"
        value={formData.teacher_id}
        onChange={handleChange}
        placeholder="Teacher ID"
        required
        // typically don't allow changing unique ID while editing:
        disabled={!!selectedTeacher}
      />
      <br />
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
        required
      />
      <br />
      <input
        name="department"
        value={formData.department}
        onChange={handleChange}
        placeholder="Department"
      />
      <br />
      <button type="submit">
        {selectedTeacher ? "Update Teacher" : "Add Teacher"}
      </button>
      {selectedTeacher && (
        <button
          type="button"
          onClick={() => {
            // cancel editing
            if (onSave) onSave(); // parent should clear selection & refresh
          }}
          style={{ marginLeft: 8 }}
        >
          Cancel
        </button>
      )}
    </form>
  );
}

export default TeacherForm;
