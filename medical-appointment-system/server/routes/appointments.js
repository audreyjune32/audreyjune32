const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");
const User = require("../models/user");
const sendReminder = require("../utils/sendReminder");

// Create Appointment
router.post("/", async (req, res) => {
  try {
    const { patientId, doctorName, visitType, date, time } = req.body;
    const user = await User.findById(patientId);
    if (!user) return res.status(404).json({ message: "Patient not found." });

    const appointment = new Appointment({
      patientId,
      doctorName,
      visitType,
      date,
      time,
    });
    const saved = await appointment.save();

    // Send confirmation email
    await sendReminder(
      user.email,
      "Appointment Confirmation",
      `<p>Hello ${user.name},</p>
      <p>Your appointment with Dr. <strong>${doctorName}</strong> has been scheduled for <strong>${date}</strong> at <strong>${time}</strong>.</p>
      <p>Thank you for choosing our services.</p>`
    );

    res.status(201).json(saved);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create appointment." });
  }
});

// Get Appointments
router.get("/", async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const appointments = await Appointment.find(filter).populate(
      "patientId",
      "name email"
    );
    res.status(200).json(appointments);
  } catch (error) {
    console.error("Error fetching appointments:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
