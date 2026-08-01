const express = require("express");
const multer = require("multer");
const Member = require("../models/Member");

const router = express.Router();

// Set up Multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

// @route   POST /api/members
// @desc    Register a new member
router.post("/", upload.single("photo"), async (req, res) => {
    try {
        console.log("📩 Request received:", req.body);
        console.log("📷 Uploaded file:", req.file);

        const { fullName, dob, phone, email, occupation, maritalStatus, gender, location, graduationYear } = req.body;
        if (!fullName || !dob || !phone || !email || !occupation || !maritalStatus || !gender) {
            console.log("⚠️ Missing required fields");
            return res.status(400).json({ message: "All fields are required." });
        }

        // Ensure email is unique
        const existingMember = await Member.findOne({ email });
        if (existingMember) {
            return res.status(400).json({ message: "Email already exists." });
        }

        const photo = req.file ? req.file.filename : null;

        console.log("📝 Creating new member...");
        const newMember = new Member({
            fullName,
            dob,
            phone,
            email,
            occupation,
            maritalStatus,
            gender,
            location,
            graduationYear,
            photo,
        });

        await newMember.save();
        console.log("✅ Member registered successfully!");
        res.status(201).json({ message: "Member registered successfully!" });
    } catch (error) {
        console.error("❌ Server error:", error.stack);
        res.status(500).json({ message: "Server error. Please try again.", error: error.message });
    }
});

// @route   GET /api/members
// @desc    Get all registered members
router.get("/", async (req, res) => {
    try {
        const members = await Member.find().sort({ fullName: 1 });
        res.json(members);
    } catch (error) {
        console.error("❌ Error fetching members:", error.stack);
        res.status(500).json({ message: "Server error. Please try again." });
    }
});

router.get("/search", async (req, res) => {
    try {
        const query = req.query.q || "";
        const filter = query
            ? {
                $or: [
                    { fullName: { $regex: query, $options: "i" } },
                    { phone: { $regex: query, $options: "i" } },
                    { occupation: { $regex: query, $options: "i" } },
                    { location: { $regex: query, $options: "i" } },
                    { graduationYear: { $regex: query, $options: "i" } },
                ],
            }
            : {};
        const members = await Member.find(filter).sort({ fullName: 1 });
        res.json(members);
    } catch (error) {
        console.error("❌ Error searching members:", error.stack);
        res.status(500).json({ message: "Server error. Please try again." });
    }
});

module.exports = router;
