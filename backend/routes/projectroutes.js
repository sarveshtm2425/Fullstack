const express = require("express");
const router = express.Router();

const {
    createProject,
    getProjects,
    updateProject,
    deleteProject
} = require("../controller/projectcontroller");

const authmiddleware = require("../middleware/authmiddle");

router.post("/createproject", authmiddleware, createProject);

router.get("/getprojects", authmiddleware, getProjects);

router.put("/updateproject/:id", authmiddleware, updateProject);

router.delete("/deleteproject/:id", authmiddleware, deleteProject);

module.exports = router;