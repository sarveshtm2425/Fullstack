const Project = require("../models/project");
const mongoose = require("mongoose");

const createProject = async (req, res) => {
    try {

        const {
            projectname,
            description,
            priority,
            status,
            startdate,
            deadline
        } = req.body;

        if (new Date(deadline) < new Date(startdate)) {
            return res.status(400).json({
                success: false,
                message: "Deadline cannot be before start date"
            });
        }

        const project = await Project.create({
            projectname,
            description,
            priority,
            status,
            startdate,
            deadline,
            userid: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });

    } catch (error) {
        return res.status(
            error.name === "ValidationError" ? 400 : 500
        ).json({
            success: false,
            message: error.message
        });
    }
};

const getProjects = async (req, res) => {
    try {

        const projects = await Project.find({
            userid: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            data: projects
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateProject = async (req, res) => {
    try {

        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        const {
            projectname,
            description,
            priority,
            status,
            startdate,
            deadline
        } = req.body;

        if (!projectname || !description || !priority ||
            !status || !startdate || !deadline) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (new Date(deadline) < new Date(startdate)) {
            return res.status(400).json({
                success: false,
                message: "Deadline cannot be before start date"
            });
        }

        const project = await Project.findOneAndUpdate(
            {
                _id: id,
                userid: req.user.id
            },
            {
                projectname,
                description,
                priority,
                status,
                startdate,
                deadline
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: project
        });

    } catch (error) {
        return res.status(
            error.name === "ValidationError" ? 400 : 500
        ).json({
            success: false,
            message: error.message
        });
    }
};

const deleteProject = async (req, res) => {
    try {

        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        const project = await Project.findOneAndDelete({
            _id: id,
            userid: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createProject,
    getProjects,
    updateProject,
    deleteProject
};