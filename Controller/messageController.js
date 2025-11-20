const Message = require("../Models/messageModel");

exports.sendMessageController = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields required" });
    }

    const newMsg = await Message.create({ name, email, message });

    res.status(201).json({
      message: "Message sent successfully",
      data: newMsg,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get all messages for Admin
exports.getAllMessages = async (req, res) => {
  try {
    const msgs = await Message.find().sort({ createdAt: -1 });
    res.status(200).json(msgs);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
