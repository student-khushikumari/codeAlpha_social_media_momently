const Message = require("../models/Message");

// Send Message
exports.sendMessage = async (req, res) => {
  try {
    const message = await Message.create({
      sender: req.user.id,
      receiver: req.params.id,
      text: req.body.text,
    });

    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Get Conversation
exports.getConversation = async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        {
          sender: req.user.id,
          receiver: req.params.id,
        },
        {
          sender: req.params.id,
          receiver: req.user.id,
        },
      ],
    })
      .populate("sender", "username avatar")
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};