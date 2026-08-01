const mongoose = require("mongoose");

const AnnouncementSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        body: { type: String, required: true },
        type: { type: String, required: true, enum: ["Meeting", "Welfare", "Election", "Celebration", "Emergency"] },
        pinned: { type: Boolean, default: false },
        active: { type: Boolean, default: true },
        author: { type: String, default: "Admin" },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Announcement", AnnouncementSchema);
