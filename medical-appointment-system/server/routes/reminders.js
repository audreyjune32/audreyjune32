const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");
const User = require("../models/user");
const sendReminder = require("../utils/sendReminder");

router.post("/send-reminders", async (req, res) => {
  try {
    const upcomingAppointments = await Appointment.find({
      date: { $gte: new Date() },
    }).populate("patientId");

    for (const appt of upcomingAppointments) {
      const user = await User.findById(appt.patientId);
      if (user && user.email) {
        await sendReminder(
          user.email,
          "Appointment Reminder",
          `<p>Dear ${user.name},</p>
           <p>This is a reminder for your appointment with Dr. ${
             appt.doctorName
           } on <strong>${appt.date.toDateString()}</strong> at <strong>${
            appt.time
          }</strong>.</p>`
        );
      }
    }
    res.status(200).json({ message: "Reminders sent successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to send reminders." });
  }
});

module.exports = router;
