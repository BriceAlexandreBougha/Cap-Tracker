const express = require("express");
const router = express.Router();
const usersController = require("../controllers/users.controller.js");

router.get("/", usersController.getAll);
router.get("/:id", usersController.getUser);
router.post("/", usersController.create);
router.put("/:id", usersController.update);
router.delete("/:id", usersController.remove);

module.exports = router;