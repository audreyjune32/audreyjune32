const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const appointments = require("./routes/appointments");
const users = require("./routes/users");
const reminders = require("./routes/reminders");

console.log("Reminders route loaded");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointments);
app.use("/api/users", users);
app.use("/api/reminders", reminders);

app.get("/", (req, res) => {
  res.send("Medical Appointment API Running");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("DB Error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
