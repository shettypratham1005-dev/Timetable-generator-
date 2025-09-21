import React, { useState, useEffect } from "react";

function SubjectForm({ selectedSubject, onSave }) {
  const [formData, setFormData] = useState({
    subject_id: "",
    name: "",
    type: "",
    credits: "",
  });

  // Prefill form if editing
  useEffect(() => {
    if (selectedSubject) {
      setFormData({
        subject_id: selectedSubject.subject_id || "",
        name: selectedSubject.name || "",
        type: selectedSubject.type || "",
        credits: selectedSubject.credits || "",
      });
    }
  }, [selectedSubject]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  const method = selectedSubject ? "PUT" : "POST";
  const url = selectedSubject
    ? `http://localhost:5000/api/subjects/${selectedSubject._id}`
    : "http://localhost:5000/api/subjects";

  fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  })
    .then((res) => res.json())
    .then((data) => {
      onSave(data);   // ✅ Pass updated subject back to SubjectList.js
    })
    .catch((err) => console.error("Error saving subject:", err));
};

  return (
    <form onSubmit={handleSubmit} style={{ margin: "20px" }}>
      <h2>{selectedSubject ? "Edit Subject" : "Add Subject"}</h2>

      <input
        type="text"
        name="subject_id"
        placeholder="Subject ID"
        value={formData.subject_id}
        onChange={handleChange}
        required
      />
      <br />

      <input
        type="text"
        name="name"
        placeholder="Subject Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <br />

      <input
        type="text"
        name="type"
        placeholder="Type (Theor\y/Lab)"
        value={formData.type}
        onChange={handleChange}
      />
      <br />

      <input
        type="number"
        name="credits"
        placeholder="Credits"
        value={formData.credits}
        onChange={handleChange}
      />
      <br />

      <button type="submit">
        {selectedSubject ? "Update Subject" : "Add Subject"}
      </button>
    </form>
  );
}

export default SubjectForm;
