const express = require("express");
const router = express.Router();
const Member = require("../models/Member"); // Import your Mongoose model

// GET all members
router.get("/members", async (req, res) => {
    try {
        const members = await Member.find();
        res.json(members);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
});

module.exports = router;
