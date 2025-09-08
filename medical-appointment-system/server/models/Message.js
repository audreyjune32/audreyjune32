const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  userId: String,
  from: String,
  subject: String,
  content: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Message", MessageSchema);
