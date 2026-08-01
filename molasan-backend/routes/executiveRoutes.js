const express = require("express");
const Executive = require("../models/Executive");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const executives = await Executive.find().sort({ createdAt: 1 });
        res.json(executives);
    } catch (error) {
        res.status(500).json({ message: "Failed to load executives", error: error.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const executive = await Executive.create(req.body);
        res.status(201).json(executive);
    } catch (error) {
        res.status(500).json({ message: "Failed to create executive", error: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const executive = await Executive.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(executive);
    } catch (error) {
        res.status(500).json({ message: "Failed to update executive", error: error.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        await Executive.findByIdAndDelete(req.params.id);
        res.json({ message: "Executive removed" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete executive", error: error.message });
    }
});

module.exports = router;
