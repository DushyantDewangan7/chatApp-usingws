const express = require("express");
const router = express.Router();

// const { getMessages, sendMessage, getAllUsers } = require("../controllers/message.controllers");
const {login,userExists,createUser} = require("../controllers/user.controller.js");

router.post("/login", login);
router.post("/userExists", userExists);
router.post("/createUser", createUser);

module.exports = router;