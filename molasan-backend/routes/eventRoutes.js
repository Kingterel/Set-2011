const express = require("express");
const multer = require("multer");
const Event = require("../models/Event");

const router = express.Router();
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.get("/", async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: "Failed to load events", error: error.message });
    }
});

router.post("/", upload.single("bannerImage"), async (req, res) => {
    try {
        const { title, description, date, time, location, category } = req.body;
        const bannerImage = req.file ? req.file.filename : null;
        const event = await Event.create({ title, description, date, time, location, category, bannerImage });
        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ message: "Failed to create event", error: error.message });
    }
});

router.put("/:id", upload.single("bannerImage"), async (req, res) => {
    try {
        const update = { ...req.body };
        if (req.file) update.bannerImage = req.file.filename;
        const event = await Event.findByIdAndUpdate(req.params.id, update, { new: true });
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: "Failed to update event", error: error.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        await Event.findByIdAndDelete(req.params.id);
        res.json({ message: "Event deleted" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete event", error: error.message });
    }
});

router.post("/:id/comments", async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        event.comments.push({ author: req.body.author || "Member", message: req.body.message });
        await event.save();
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: "Failed to comment", error: error.message });
    }
});

module.exports = router;
