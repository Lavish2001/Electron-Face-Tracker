const mongoose = require("mongoose");

let sessionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        start: Date,
        end: Date,
        duration: {
            type: Number,
            default: 0
        },
        status: {
            type: String,
            enum: ["active", "paused", "complete", "incomplete"],
            default: "active"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Session", sessionSchema);