const express = require("express");
const router = express.Router();
const Room = require("../models/Room");

// Create Room
router.post("/", async (req, res) => {
    try {
        const room = new Room(req.body);
        await room.save();
        res.status(201).json(room);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get All Rooms
router.get("/", async (req, res) => {
    try {
        const rooms = await Room.find();
        res.json(rooms);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get Room by room_id
router.get("/:room_id", async (req, res) => {
    try {
        const room = await Room.findOne({ room_id: req.params.room_id });
        if (!room) return res.status(404).json({ error: "Room not found" });
        res.json(room);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Room.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE Room by _id
router.put("/:id", async (req, res) => {
  try {
    const updatedRoom = await Room.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedRoom)
      return res.status(404).json({ error: "Room not found" });
    res.json(updatedRoom);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
