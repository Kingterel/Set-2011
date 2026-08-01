import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiUsers, FiDollarSign, FiClipboard, FiCalendar, FiBell, FiTrendingUp } from "react-icons/fi";

const Dashboard = () => {
    const [data, setData] = useState({
        memberCount: 0,
        donationCount: 0,
        loanCount: 0,
        executiveCount: 0,
        announcementCount: 0,
        eventCount: 0,
        donations: [],
        loans: [],
        announcements: [],
        events: [],
        monthlyDonations: [],
    });

    useEffect(() => {
        axios
            .get("http://localhost:5000/api/dashboard")
            .then((response) => setData(response.data))
            .catch((error) => console.error("Error fetching dashboard data:", error));
    }, []);

    const statCards = [
        { title: "Total members", value: data.memberCount, subtitle: "Registered alumni", icon: <FiUsers className="text-2xl" />, accent: "from-emerald-500 to-green-600" },
        { title: "Total donations", value: `₦${(data.donations || []).reduce((sum, item) => sum + (item.amount || 0), 0).toLocaleString()}`, subtitle: `${data.donationCount} contributions`, icon: <FiDollarSign className="text-2xl" />, accent: "from-sky-500 to-cyan-600" },
        { title: "Active loans", value: `${(data.loans || []).filter((loan) => loan.status === "Approved" || loan.status === "Disbursed").length}`, subtitle: `${(data.loans || []).filter((loan) => loan.status === "Pending").length} pending`, icon: <FiClipboard className="text-2xl" />, accent: "from-violet-500 to-fuchsia-600" },
        { title: "Executives", value: data.executiveCount, subtitle: "Current officers", icon: <FiTrendingUp className="text-2xl" />, accent: "from-amber-500 to-orange-600" },
        { title: "Announcements", value: data.announcementCount, subtitle: "Live updates", icon: <FiBell className="text-2xl" />, accent: "from-rose-500 to-pink-600" },
        { title: "Upcoming events", value: data.eventCount, subtitle: "Community activities", icon: <FiCalendar className="text-2xl" />, accent: "from-slate-700 to-slate-900" },
    ];

    return (
        <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-white/70 p-6 shadow-[0_20px_80px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl md:p-8 lg:p-10">
                <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Overview</p>
                        <h1 className="text-3xl font-black text-slate-900 sm:text-4xl">Community dashboard</h1>
                    </div>
                    <div className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">Updated from the community records</div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {statCards.map((card) => (
                        <div key={card.title} className="rounded-[1.5rem] border border-slate-200 bg-slate-50/90 p-5 shadow-sm">
                            <div className={`inline-flex rounded-2xl bg-gradient-to-br ${card.accent} p-3 text-white`}>{card.icon}</div>
                            <h2 className="mt-4 text-lg font-semibold text-slate-900">{card.title}</h2>
                            <p className="mt-2 text-3xl font-black text-slate-900">{card.value}</p>
                            <p className="mt-1 text-sm text-slate-600">{card.subtitle}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-8 grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
                    <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold text-slate-900">Donation trend</h2>
                                <p className="text-sm text-slate-600">Monthly donation snapshots</p>
                            </div>
                        </div>
                        <div className="mt-5 space-y-3">
                            {(data.monthlyDonations || []).map((item) => (
                                <div key={`${item._id.year}-${item._id.month}`} className="rounded-2xl bg-slate-50 px-4 py-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-slate-700">{item._id.month}/{item._id.year}</span>
                                        <span className="text-sm font-semibold text-emerald-700">₦{item.total.toLocaleString()}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-slate-900">Latest updates</h2>
                        <div className="mt-4 space-y-3">
                            {(data.announcements || []).map((item) => (
                                <div key={item._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                                    <p className="mt-1 text-sm text-slate-600">{item.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-8 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
                    <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white">
                        <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
                            <h2 className="text-xl font-semibold text-slate-900">Recent activity</h2>
                            <p className="text-sm text-slate-600">Latest donations and loan requests</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-left">
                                <thead>
                                    <tr className="bg-slate-900 text-white">
                                        <th className="p-3">Name</th>
                                        <th className="p-3">Type</th>
                                        <th className="p-3">Amount</th>
                                        <th className="p-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[(data.donations || []).concat(data.loans || []).slice(0, 8)].map((entry, index) => (
                                        <tr key={entry._id || index} className="border-b border-slate-100 bg-white hover:bg-slate-50">
                                            <td className="p-3 text-slate-700">{entry.memberName || entry.title || "Community update"}</td>
                                            <td className="p-3 text-slate-700">{entry.type || entry.status || "Update"}</td>
                                            <td className="p-3 font-semibold text-slate-900">{entry.amount ? `₦${entry.amount.toLocaleString()}` : entry.date || "—"}</td>
                                            <td className="p-3 text-slate-600">{entry.status || "Active"}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-slate-900">Live announcements</h2>
                        <div className="mt-4 space-y-3">
                            {(data.announcements || []).slice(0, 4).map((item) => (
                                <div key={item._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                                    <p className="mt-1 text-sm text-slate-600">{item.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
