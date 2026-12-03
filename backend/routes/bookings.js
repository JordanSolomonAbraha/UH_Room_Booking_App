const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/jsonStore");
const { randomUUID } = require("crypto");

router.get("/", (req, res) => {
  res.json(readData("bookings.json"));
});

router.post("/", (req, res) => {
  const { roomId, clubName, date, startTime, endTime, purpose = "" } = req.body || {};
  if (![roomId, clubName, date, startTime, endTime].every(value => typeof value === "string" && value.trim()) || typeof purpose !== "string") {
    return res.status(400).json({ error: "Please complete all required fields." });
  }
  if (!readData("rooms.json").some(room => room.id === roomId)) {
    return res.status(400).json({ error: "Invalid room." });
  }
  const parsedDate = new Date(date + "T00:00:00Z");
  const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date || !timePattern.test(startTime) || !timePattern.test(endTime) || endTime <= startTime) {
    return res.status(400).json({ error: "Enter a valid date and an end time after the start time." });
  }
  const bookings = readData("bookings.json");
  // Overlapping reservations for the same room are not allowed.
  if (bookings.some(b => b.roomId === roomId && b.date === date && startTime < b.endTime && endTime > b.startTime)) {
    return res.status(409).json({ error: "This room is already booked during that time." });
  }
  const newBooking = { id: randomUUID(), roomId, clubName: clubName.trim(), date, startTime, endTime, purpose: purpose.trim() };
  bookings.push(newBooking);
  writeData("bookings.json", bookings);
  res.status(201).json(newBooking);
});

router.delete("/:id", (req, res) => {
  const bookings = readData("bookings.json");
  const remaining = bookings.filter(b => b.id !== req.params.id);
  if (remaining.length === bookings.length) return res.status(404).json({ error: "Booking not found" });
  writeData("bookings.json", remaining);
  res.status(200).json({ message: "Booking canceled" });
});
module.exports = router;
