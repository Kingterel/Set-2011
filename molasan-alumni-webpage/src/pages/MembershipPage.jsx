import React, { useState, useEffect } from "react";
import { FaEnvelope, FaPhone, FaBriefcase, FaVenusMars, FaCalendarAlt } from "react-icons/fa";

const MembershipPage = () => {
    const [members, setMembers] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    // Fetch members from backend API
    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/members"); // Make sure this matches your backend route
                const data = await response.json();
                setMembers(data);
            } catch (error) {
                console.error("Error fetching members:", error);
            }
        };

        fetchMembers();
    }, []);

    // Filter members based on search query
    const filteredMembers = members.filter((member) =>
        member.fullName?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-100 p-10 m-10">
            {/* Page Header */}
            <h1 className="text-5xl font-extrabold text-green-700 mb-8 text-center">
                Members of Set 11
            </h1>

            {/* Search Bar */}
            <div className="flex justify-center mb-8">
                <input
                    type="text"
                    placeholder="🔍 Search Members..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full md:w-2/3 lg:w-1/2 p-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 shadow-md text-lg"
                />
            </div>

            {/* Members Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredMembers.map((member) => (
                    <div
                        key={member._id}
                        className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transform transition duration-300 hover:scale-105 text-center"
                    >
                        {/* Profile Picture */}
                        <div className="flex justify-center">
                            <img
                                src={member.photo ? `http://localhost:5000/uploads/${member.photo}` : "/default-avatar.png"} // Adjust based on where images are stored
                                alt="Profile"
                                className="w-32 h-32 rounded-full object-cover border-4 border-green-500 shadow-md"
                            />
                        </div>

                        {/* Member Name */}
                        <h2 className="text-2 font-bold text-gray-800 mt-4">{member.fullName}</h2>
                        <p className="text-green-600 text-lg font-medium">{member.occupation}</p>

                        {/* Member Details */}
                        {/* Member Details */}
                        <div className="mt-4 text-gray-700 text-sm space-y-3 w-full md:w-100 lg:w-70 mx-auto">
                            <p className="flex items-center justify-left space-x-2">
                                <FaCalendarAlt className="text-green-500" />
                                <span><strong>DOB:</strong> {new Date(member.dob).toLocaleDateString()}</span>
                            </p>
                            <p className="flex items-center justify-left space-x-2">
                                <FaPhone className="text-green-500" />
                                <span><strong>Phone:</strong> {member.phone}</span>
                            </p>
                            <p className="flex items-center justify-left space-x-2">
                                <FaEnvelope className="text-green-500" />
                                <span><strong>Email:</strong> {member.email}</span>
                            </p>
                            <p className="flex items-center justify-left space-x-2">
                                <FaBriefcase className="text-green-500" />
                                <span><strong>Marital Status:</strong> {member.maritalStatus}</span>
                            </p>
                            <p className="flex items-center justify-left space-x-2">
                                <FaVenusMars className="text-green-500" />
                                <span><strong>Gender:</strong> {member.gender}</span>
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* No Members Found Message */}
            {filteredMembers.length === 0 && (
                <p className="text-center text-gray-500 text-lg mt-8">No members found.</p>
            )}
        </div>
    );
};

export default MembershipPage;
