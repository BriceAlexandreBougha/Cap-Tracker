const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profile.controller.js");

router.post("/login", profileController.login);

module.exports = router;