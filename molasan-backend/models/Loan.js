const mongoose = require("mongoose");

const LoanSchema = new mongoose.Schema(
    {
        memberName: { type: String, required: true },
        memberEmail: { type: String, required: true },
        amount: { type: Number, required: true },
        purpose: { type: String, required: true },
        termMonths: { type: Number, required: true },
        status: { type: String, default: "Pending", enum: ["Pending", "Approved", "Rejected", "Completed", "Disbursed"] },
        notes: { type: String, default: "" },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Loan", LoanSchema);
