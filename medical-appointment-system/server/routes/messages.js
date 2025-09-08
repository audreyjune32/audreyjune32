const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

router.get("/:userId", async (req, res) => {
  const messages = await Message.find({ userId: req.params.userId });
  res.json(messages);
});

module.exports = router;
