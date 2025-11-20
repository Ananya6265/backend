const express = require('express');
const { registerController, loginController, logoutController } = require('../Controller/userController');
const { addCourseController } = require("../Controller/courseController");
const { addMessageController } = require("../Controller/contactController");
const { sendMessageController, getAllMessages } = require("../Controller/messageController");

const router = express.Router();

router.post('/register', registerController);
router.post('/login', loginController);
router.post('/logout', logoutController);

router.post('/api/course/add', addCourseController);
router.post("/contact/add", addMessageController);
router.post("/send-message", sendMessageController);
router.get("/all-messages", getAllMessages);

module.exports = router;
