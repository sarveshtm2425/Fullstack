
const Task = require("../models/task");
const mongoose = require("mongoose");

const createTask = async (req, res) => {
    try {

        const { taskname, description, priority, status, duedate } = req.body;

        const task = await Task.create({
            taskname,
            description,
            priority,
            status,
            duedate,
            userid: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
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

const getTasks = async (req, res) => {
    try {

        const tasks = await Task.find({
            userid: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            data: tasks
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateTask = async (req, res) => {
    try {

        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const { taskname, description, priority, status, duedate } = req.body;

        const task = await Task.findOneAndUpdate(
            {
                _id: id,
                userid: req.user.id
            },
            {
                taskname,
                description,
                priority,
                status,
                duedate
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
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

const deleteTask = async (req, res) => {
    try {

        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const task = await Task.findOneAndDelete({
            _id: id,
            userid: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {createTask, getTasks, updateTask, deleteTask};
