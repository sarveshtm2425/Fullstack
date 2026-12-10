const express = require("express");
const router = express.Router();

const { createTask, getTasks, updateTask, deleteTask } = require("../controller/taskcontroller");
const authmiddleware = require("../middleware/authmiddle");

router.post("/createtask", authmiddleware, createTask);
router.get("/gettasks", authmiddleware, getTasks);
router.put("/updatetask/:id", authmiddleware, updateTask);
router.delete("/deletetask/:id", authmiddleware, deleteTask);

module.exports = router;
