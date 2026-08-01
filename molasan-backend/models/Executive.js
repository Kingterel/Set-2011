const mongoose = require("mongoose");

const ExecutiveSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        position: { type: String, required: true },
        bio: { type: String, default: "" },
        contact: { type: String, default: "" },
        photo: { type: String },
        tenure: { type: String, default: "Current term" },
        active: { type: Boolean, default: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Executive", ExecutiveSchema);
