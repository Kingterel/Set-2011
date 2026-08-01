const express = require("express");
const Member = require("../models/Member");
const Donation = require("../models/Donation");
const Loan = require("../models/Loan");
const Executive = require("../models/Executive");
const Announcement = require("../models/Announcement");
const Event = require("../models/Event");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const [memberCount, donationCount, loanCount, executiveCount, announcementCount, eventCount] = await Promise.all([
            Member.countDocuments(),
            Donation.countDocuments(),
            Loan.countDocuments(),
            Executive.countDocuments({ active: true }),
            Announcement.countDocuments({ active: true }),
            Event.countDocuments(),
        ]);

        const donations = await Donation.find().sort({ createdAt: -1 }).limit(8);
        const loans = await Loan.find().sort({ createdAt: -1 }).limit(8);
        const announcements = await Announcement.find({ active: true }).sort({ createdAt: -1 }).limit(5);
        const events = await Event.find().sort({ date: 1 }).limit(5);
        const monthlyDonations = await Donation.aggregate([
            { $group: { _id: { month: { $month: "$createdAt" }, year: { $year: "$createdAt" } }, total: { $sum: "$amount" } } },
            { $sort: { _id: 1 } },
        ]);

        res.json({
            memberCount,
            donationCount,
            loanCount,
            executiveCount,
            announcementCount,
            eventCount,
            donations,
            loans,
            announcements,
            events,
            monthlyDonations,
        });
    } catch (error) {
        res.status(500).json({ message: "Failed to load dashboard data", error: error.message });
    }
});

module.exports = router;
