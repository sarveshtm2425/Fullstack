const express = require("express");
const router = express.Router();

const { createTask } = require("../controller/taskcontroller");
const authmiddleware = require("../middleware/authmiddle");

router.post("/createtask", authmiddleware, createTask);

module.exports = router;
