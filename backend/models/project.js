const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({

    projectname: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },

    startdate: {
        type: Date,
        required: true
    },

    deadline: {
        type: Date,
        required: true
    },

    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);