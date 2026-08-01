const express = require("express");
const Announcement = require("../models/Announcement");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const announcements = await Announcement.find().sort({ pinned: -1, createdAt: -1 });
        res.json(announcements);
    } catch (error) {
        res.status(500).json({ message: "Failed to load announcements", error: error.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const announcement = await Announcement.create(req.body);
        res.status(201).json(announcement);
    } catch (error) {
        res.status(500).json({ message: "Failed to create announcement", error: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const announcement = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(announcement);
    } catch (error) {
        res.status(500).json({ message: "Failed to update announcement", error: error.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        await Announcement.findByIdAndDelete(req.params.id);
        res.json({ message: "Announcement deleted" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete announcement", error: error.message });
    }
});

module.exports = router;
