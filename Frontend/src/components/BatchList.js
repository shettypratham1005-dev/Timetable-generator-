import React, { useEffect, useState } from "react";
import BatchForm from "./BatchForm";

function BatchList() {
  const [batches, setBatches] = useState([]);
  const [editingBatch, setEditingBatch] = useState(null);

  const fetchBatches = () => {
    fetch("http://localhost:5000/api/batches")
      .then((res) => res.json())
      .then((data) => setBatches(data));
  };

  useEffect(() => {
    fetchBatches();
  }, []);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/batches/${id}`, { method: "DELETE" });
    fetchBatches();
  };

  const handleSave = () => {
    setEditingBatch(null);
    fetchBatches();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Batches</h1>

      {editingBatch && (
        <BatchForm selectedBatch={editingBatch} onSave={handleSave} />
      )}

      <table>
        <thead>
          <tr>
            <th>Batch ID</th>
            <th>Name</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {batches.map((b) => (
            <tr key={b._id}>
              <td>{b.batch_id}</td>
              <td>{b.name}</td>
              <td>{b.year}</td>
              <td>
                <button className="edit" onClick={() => setEditingBatch(b)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(b._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BatchList;
