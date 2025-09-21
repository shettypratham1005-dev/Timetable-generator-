import React, { useState, useEffect } from "react";

function BatchForm({ selectedBatch, onSave }) {
  const [form, setForm] = useState({
    batch_id: "",
    year: "",
    semester: "",
    division: "",
    studentsCount: ""
  });

  useEffect(() => {
    if (selectedBatch) setForm(selectedBatch);
    else setForm({ batch_id: "", year: "", semester: "", division: "", studentsCount: "" });
  }, [selectedBatch]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = selectedBatch ? "PUT" : "POST";
    const url = selectedBatch
      ? `http://localhost:5000/api/batches/${selectedBatch._id}`
      : "http://localhost:5000/api/batches";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) { onSave(); if (!selectedBatch) setForm({ batch_id: "", year: "", semester: "", division: "", studentsCount: "" }); }
    else alert("Error saving batch");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{selectedBatch ? "Edit Batch" : "Add Batch"}</h3>
      <input name="batch_id" value={form.batch_id} onChange={handleChange} placeholder="Batch ID" required disabled={!!selectedBatch} /><br />
      <input name="year" value={form.year} onChange={handleChange} placeholder="Year" /><br />
      <input name="semester" value={form.semester} onChange={handleChange} placeholder="Semester" /><br />
      <input name="division" value={form.division} onChange={handleChange} placeholder="Division" /><br />
      <input name="studentsCount" value={form.studentsCount} onChange={handleChange} placeholder="Students Count" type="number" /><br />
      <button type="submit">{selectedBatch ? "Update" : "Add Batch"}</button>
      {selectedBatch && <button type="button" onClick={() => onSave()} style={{ marginLeft: 8 }}>Cancel</button>}
    </form>
  );
}

export default BatchForm;
