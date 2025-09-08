const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  
  doctorName: { type: String, required: true },
  visitType: { type: String, default: "General" },
  date: { type: String, required: true },
  time: { type: String, required: true },
  status: {
    type: String,
    enum:  ["confirmed", "completed", "cancelled"],
    default: "",
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Appointment", appointmentSchema);
