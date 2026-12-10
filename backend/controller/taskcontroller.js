
const Task = require("../models/task");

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

module.exports = { createTask };
