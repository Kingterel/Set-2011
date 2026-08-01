const mongoose = require("mongoose");

const DonationSchema = new mongoose.Schema(
    {
        memberName: { type: String, required: true },
        memberEmail: { type: String, required: true },
        amount: { type: Number, required: true },
        type: { type: String, required: true, enum: ["Celebration", "Bereavement", "Welfare", "Freewill", "Emergency"] },
        message: { type: String, default: "" },
        receipt: { type: String },
        status: { type: String, default: "Completed" },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Donation", DonationSchema);
