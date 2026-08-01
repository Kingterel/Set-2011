const express = require("express");
const Donation = require("../models/Donation");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const donations = await Donation.find().sort({ createdAt: -1 });
        res.json(donations);
    } catch (error) {
        res.status(500).json({ message: "Failed to load donations", error: error.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const donation = await Donation.create(req.body);
        res.status(201).json(donation);
    } catch (error) {
        res.status(500).json({ message: "Failed to create donation", error: error.message });
    }
});

module.exports = router;
