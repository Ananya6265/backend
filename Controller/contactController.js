const ContactMessage = require("../Models/contactModel");

// ADD CONTACT MESSAGE
exports.addMessageController = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newMessage = await ContactMessage.create({
      name, email, message
    });

    res.status(201).json({
      message: "Message sent successfully",
      data: newMessage
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET ALL CONTACT MESSAGES (Admin)
exports.getAllMessagesController = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });

    res.status(200).json(messages);

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
