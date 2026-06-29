const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  sendMessage,
  getConversation,
} = require("../controllers/messageController");

router.post("/:id", auth, sendMessage);

router.get("/:id", auth, getConversation);

module.exports = router;