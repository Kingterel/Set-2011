const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        date: { type: String, required: true },
        time: { type: String, required: true },
        location: { type: String, required: true },
        category: { type: String, default: "Community" },
        bannerImage: { type: String },
        createdBy: { type: String, default: "Admin" },
        attendees: [{ type: String }],
        comments: [
            {
                author: { type: String, default: "Member" },
                message: { type: String, required: true },
                createdAt: { type: Date, default: Date.now },
            },
        ],
    },
    { timestamps: true }
);

module.exports = mongoose.model("Event", EventSchema);
