import React, { useEffect, useState } from "react";
import TeacherForm from "./TeacherForm";

function TeacherList() {
  const [teachers, setTeachers] = useState([]);
  const [editingTeacher, setEditingTeacher] = useState(null);

  const fetchTeachers = () => {
    fetch("http://localhost:5000/api/teachers")
      .then((res) => res.json())
      .then((data) => setTeachers(data));
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/teachers/${id}`, { method: "DELETE" });
    fetchTeachers();
  };

  const handleSave = () => {
    setEditingTeacher(null);
    fetchTeachers();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Teachers</h1>

      {editingTeacher && (
        <TeacherForm selectedTeacher={editingTeacher} onSave={handleSave} />
      )}

      <table>
        <thead>
          <tr>
            <th>Teacher ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((t) => (
            <tr key={t._id}>
              <td>{t.teacher_id}</td>
              <td>{t.name}</td>
              <td>{t.department}</td>
              <td>
                <button className="edit" onClick={() => setEditingTeacher(t)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(t._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TeacherList;
