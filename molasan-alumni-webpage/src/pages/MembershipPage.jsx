import React, { useState, useEffect } from "react";
import { FaEnvelope, FaPhone, FaBriefcase, FaVenusMars, FaCalendarAlt, FaMapMarkerAlt, FaGraduationCap } from "react-icons/fa";

const MembershipPage = ({ members: membersProp = [] }) => {
    const [members, setMembers] = useState(membersProp);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (Array.isArray(membersProp) && membersProp.length > 0 && !searchQuery) {
            setMembers(membersProp);
            return;
        }

        const controller = new AbortController();

        const fetchMembers = async () => {
            setLoading(true);
            setError("");

            try {
                const url = searchQuery
                    ? `http://localhost:5000/api/members/search?q=${encodeURIComponent(searchQuery)}`
                    : "http://localhost:5000/api/members";

                const response = await fetch(url, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }

                const data = await response.json();
                const normalizedMembers = Array.isArray(data) ? data : data.members || [];
                setMembers(normalizedMembers);
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Error fetching members:", error);
                    setError("Unable to load members right now.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchMembers();

        return () => controller.abort();
    }, [membersProp, searchQuery]);

    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#ecfdf5,_#f8fafc_55%,_#f1f5f9)] px-4 py-8 md:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-[0_25px_80px_-25px_rgba(15,23,42,0.35)] backdrop-blur-xl md:p-10">
                <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <p className="mb-3 inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                            Alumni Community
                        </p>
                        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
                            Meet the people shaping our network
                        </h1>
                        <p className="mt-3 text-lg text-slate-600">
                            Discover members, connect with colleagues, and explore the community behind the movement.
                        </p>
                    </div>

                    <div className="flex w-full max-w-xl items-center rounded-full border border-slate-200 bg-white/90 px-4 py-3 shadow-sm ring-1 ring-slate-100">
                        <span className="mr-3 text-xl text-emerald-600">🔍</span>
                        <input
                            type="text"
                            placeholder="Search by name, phone, occupation or location..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-transparent text-base outline-none placeholder:text-slate-400"
                        />
                    </div>
                </div>

                {loading && (
                    <div className="rounded-2xl border border-emerald-100 bg-emerald-50 px-6 py-4 text-center text-emerald-700">
                        Loading members...
                    </div>
                )}
                {error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-4 text-center text-red-600">
                        {error}
                    </div>
                )}

                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                    {members.map((member) => (
                        <div
                            key={member._id}
                            className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white/90 p-5 shadow-[0_12px_40px_-20px_rgba(15,23,42,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_-15px_rgba(16,185,129,0.35)]"
                        >
                            <div className="flex justify-center">
                                <div className="rounded-full border-4 border-emerald-500/20 bg-emerald-50 p-1.5">
                                    <img
                                        src={member.photo ? `http://localhost:5000/uploads/${member.photo}` : "/default-avatar.png"}
                                        alt="Profile"
                                        className="h-28 w-28 rounded-full object-cover"
                                    />
                                </div>
                            </div>

                            <div className="mt-4 text-center">
                                <h2 className="text-xl font-bold text-slate-900">{member.fullName}</h2>
                                <p className="mt-1 text-sm font-semibold text-emerald-600">{member.occupation || "Member"}</p>
                            </div>

                            <div className="mt-5 space-y-2.5 text-sm text-slate-600">
                                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                                    <FaCalendarAlt className="text-emerald-500" />
                                    <span>{member.dob ? new Date(member.dob).toLocaleDateString() : "N/A"}</span>
                                </div>
                                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                                    <FaPhone className="text-emerald-500" />
                                    <span>{member.phone || "N/A"}</span>
                                </div>
                                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                                    <FaEnvelope className="text-emerald-500" />
                                    <span className="truncate">{member.email || "N/A"}</span>
                                </div>
                                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                                    <FaBriefcase className="text-emerald-500" />
                                    <span>{member.maritalStatus || "N/A"}</span>
                                </div>
                                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                                    <FaVenusMars className="text-emerald-500" />
                                    <span>{member.gender || "N/A"}</span>
                                </div>
                                {member.location && (
                                    <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                                        <FaMapMarkerAlt className="text-emerald-500" />
                                        <span>{member.location}</span>
                                    </div>
                                )}
                                {member.graduationYear && (
                                    <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                                        <FaGraduationCap className="text-emerald-500" />
                                        <span>{member.graduationYear}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {!loading && !error && members.length === 0 && (
                    <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center text-slate-500">
                        No members found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default MembershipPage;
