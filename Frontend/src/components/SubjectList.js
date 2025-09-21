import React, { useEffect, useState } from "react";
import SubjectForm from "./SubjectForm";

function SubjectList() {
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = () => {
    fetch("http://localhost:5000/api/subjects")
      .then((res) => res.json())
      .then((data) => setSubjects(data));
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:5000/api/subjects/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then(() => fetchSubjects());
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Subjects</h1>

      {/* Form for Add / Edit */}
     <SubjectForm
  selectedSubject={selectedSubject}
  onSave={(updated) => {
    if (updated) {
      // If backend returns updated object, update local state immediately
      setSubjects((prev) =>
        prev.map((s) => (s._id === updated._id ? updated : s))
      );
    } else {
      // fallback: refetch all
      fetchSubjects();
    }
    setSelectedSubject(null);
  }}
/>


      {/* Subject Table */}
      <table border="1" cellPadding="8" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Subject ID</th>
            <th>Name</th>
            <th>Type</th>
            <th>Credits</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((s) => (
            <tr key={s._id}>
              <td>{s.subject_id}</td>
              <td>{s.name}</td>
              <td>{s.type}</td>
              <td>{s.credits}</td>
              <td>
                <button onClick={() => setSelectedSubject(s)}>Edit</button>
                <button
                  onClick={() => handleDelete(s._id)}
                  style={{ marginLeft: "10px", background: "red", color: "white" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SubjectList;
