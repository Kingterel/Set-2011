const mongoose = require("mongoose");

const MemberSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    dob: { type: Date, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    occupation: { type: String, required: true },
    maritalStatus: { type: String, required: true },
    gender: { type: String, required: true },
    photo: { type: String }, // Store image filename

});

module.exports = mongoose.model("Member", MemberSchema);

