import React from "react";
import { FiUser, FiPhone, FiMail } from "react-icons/fi";

const ExcoPage = () => {
    return (
        <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-white/70 p-6 shadow-[0_20px_80px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl md:p-8 lg:p-10">
                <div className="mb-8">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Leadership</p>
                    <h1 className="text-3xl font-black text-slate-900 sm:text-4xl">Executive committee</h1>
                    <p className="mt-2 text-slate-600">Meet the team guiding the alumni movement.</p>
                </div>

                <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50/90 p-6 shadow-sm">
                    <h2 className="text-2xl font-semibold text-slate-900">Current executives</h2>
                    <div className="mt-6 grid gap-5 md:grid-cols-3">
                        {[
                            { name: "Abeh Abel Abee", position: "President", phone: "+123 00 000 000 00", email: "Abeh@example.com" },
                            { name: "James Aondoakaa", position: "Vice President", phone: "+234 00 000 000 00", email: "james@example.com" },
                            { name: "Joy Akaakohol", position: "Secretary", phone: "+234 00 000 000 00", email: "joy@example.com" },
                        ].map((exco) => (
                            <div key={exco.name} className="rounded-[1.25rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-600"><FiUser className="text-2xl" /></div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-slate-900">{exco.name}</h3>
                                        <p className="text-sm font-medium text-emerald-600">{exco.position}</p>
                                    </div>
                                </div>
                                <div className="mt-4 space-y-2 text-sm text-slate-600">
                                    <div className="flex items-center gap-2"><FiPhone className="text-emerald-500" /> <span>{exco.phone}</span></div>
                                    <div className="flex items-center gap-2"><FiMail className="text-emerald-500" /> <span>{exco.email}</span></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white">
                    <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
                        <h2 className="text-xl font-semibold text-slate-900">Past executives</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-left">
                            <thead>
                                <tr className="bg-slate-900 text-white">
                                    <th className="p-3">Name</th>
                                    <th className="p-3">Position</th>
                                    <th className="p-3">Year</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { name: "Chewe Blessing", position: "President", year: "2022-2024" },
                                    { name: "Ibiam Desmond", position: "Vice President", year: "2022-2024" },
                                    { name: "Ngutswen Juliet", position: "Secretary", year: "2022-2024" },
                                ].map((exco) => (
                                    <tr key={exco.name} className="border-b border-slate-100 bg-white hover:bg-slate-50">
                                        <td className="p-3 text-slate-700">{exco.name}</td>
                                        <td className="p-3 text-slate-700">{exco.position}</td>
                                        <td className="p-3 text-slate-700">{exco.year}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExcoPage;