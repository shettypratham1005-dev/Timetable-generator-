import React, { useEffect, useState } from "react";
import RoomForm from "./RoomForm";

function RoomList() {
  const [rooms, setRooms] = useState([]);
  const [editingRoom, setEditingRoom] = useState(null);

  const fetchRooms = () => {
    fetch("http://localhost:5000/api/rooms")
      .then((res) => res.json())
      .then((data) => setRooms(data));
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/rooms/${id}`, { method: "DELETE" });
    fetchRooms();
  };

  const handleSave = () => {
    setEditingRoom(null);
    fetchRooms();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Rooms</h1>

      {editingRoom && (
        <RoomForm selectedRoom={editingRoom} onSave={handleSave} />
      )}

      <table>
        <thead>
          <tr>
            <th>Room ID</th>
            <th>Name</th>
            <th>Capacity</th>
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((r) => (
            <tr key={r._id}>
              <td>{r.room_id}</td>
              <td>{r.name}</td>
              <td>{r.capacity}</td>
              <td>{r.type}</td>
              <td>
                <button className="edit" onClick={() => setEditingRoom(r)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(r._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RoomList;
