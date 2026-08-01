const express = require("express");
const Loan = require("../models/Loan");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const loans = await Loan.find().sort({ createdAt: -1 });
        res.json(loans);
    } catch (error) {
        res.status(500).json({ message: "Failed to load loans", error: error.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const loan = await Loan.create(req.body);
        res.status(201).json(loan);
    } catch (error) {
        res.status(500).json({ message: "Failed to create loan", error: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const loan = await Loan.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(loan);
    } catch (error) {
        res.status(500).json({ message: "Failed to update loan", error: error.message });
    }
});

module.exports = router;
