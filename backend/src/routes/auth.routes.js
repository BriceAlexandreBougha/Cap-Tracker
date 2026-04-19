const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller.js");
const auth = require("../middleware/auth.middleware");

router.get("/", auth, authController.getAll);
router.post("/refresh", authController.refresh);
router.get("/getRefreshToken", authController.getRefreshToken);

module.exports = router;