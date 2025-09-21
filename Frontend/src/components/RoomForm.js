// src/components/RoomForm.js
import React, { useState, useEffect } from "react";

function RoomForm({ selectedRoom, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    room_id: "",
    name: "",
    type: "",
    capacity: "",
  });

  // Prefill when editing
  useEffect(() => {
    if (selectedRoom) {
      setFormData(selectedRoom);
    } else {
      setFormData({ room_id: "", name: "", type: "", capacity: "" });
    }
  }, [selectedRoom]);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = selectedRoom ? "PUT" : "POST";
    const url = selectedRoom
      ? `http://localhost:5000/api/rooms/${selectedRoom._id}`
      : "http://localhost:5000/api/rooms";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    alert(selectedRoom ? "Room updated successfully!" : "Room added successfully!");
    onSave(); // refresh list
    setFormData({ room_id: "", name: "", type: "", capacity: "" }); // reset
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h2>{selectedRoom ? "Edit Room" : "Add Room"}</h2>
      <input
        type="text"
        name="room_id"
        placeholder="Room ID"
        value={formData.room_id}
        onChange={handleChange}
        required
        disabled={!!selectedRoom} // disable editing room_id when updating
      />
      <br />
      <input
        type="text"
        name="name"
        placeholder="Room Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <br />
      <input
        type="text"
        name="type"
        placeholder="Type (Lecture Hall / Lab)"
        value={formData.type}
        onChange={handleChange}
        required
      />
      <br />
      <input
        type="number"
        name="capacity"
        placeholder="Capacity"
        value={formData.capacity}
        onChange={handleChange}
        required
      />
      <br />
      <button type="submit">{selectedRoom ? "Update" : "Add"}</button>
      {selectedRoom && (
        <button type="button" onClick={onCancel} style={{ marginLeft: "10px" }}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default RoomForm;
