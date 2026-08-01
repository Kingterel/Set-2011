import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiCreditCard, FiCheckCircle, FiClock } from "react-icons/fi";

const LoansPage = () => {
    const [loans, setLoans] = useState([]);
    const [form, setForm] = useState({ memberName: "", memberEmail: "", amount: "", purpose: "", termMonths: "" });

    useEffect(() => {
        axios.get("http://localhost:5000/api/loans").then((response) => setLoans(response.data)).catch((error) => console.error(error));
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            await axios.post("http://localhost:5000/api/loans", { ...form, amount: Number(form.amount), termMonths: Number(form.termMonths) });
            setForm({ memberName: "", memberEmail: "", amount: "", purpose: "", termMonths: "" });
            const response = await axios.get("http://localhost:5000/api/loans");
            setLoans(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const summary = {
        total: loans.reduce((sum, loan) => sum + (loan.amount || 0), 0),
        approved: loans.filter((loan) => loan.status === "Approved" || loan.status === "Disbursed").length,
        pending: loans.filter((loan) => loan.status === "Pending").length,
    };

    return (
        <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-white/70 p-6 shadow-[0_20px_80px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl md:p-8 lg:p-10">
                <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Loans</p>
                        <h1 className="text-3xl font-black text-slate-900 sm:text-4xl">Loan management hub</h1>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    {[
                        { title: "Total Loans", amount: `₦${summary.total.toLocaleString()}`, icon: <FiCreditCard />, accent: "from-emerald-500 to-green-600" },
                        { title: "Approved", amount: summary.approved.toString(), icon: <FiCheckCircle />, accent: "from-sky-500 to-cyan-600" },
                        { title: "Pending", amount: summary.pending.toString(), icon: <FiClock />, accent: "from-amber-500 to-orange-600" },
                    ].map((item) => (
                        <div key={item.title} className="rounded-[1.5rem] border border-slate-200 bg-slate-50/90 p-5 shadow-sm">
                            <div className={`inline-flex rounded-2xl bg-gradient-to-br ${item.accent} p-3 text-white`}>{item.icon}</div>
                            <h2 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h2>
                            <p className="mt-2 text-3xl font-black text-slate-900">{item.amount}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
                    <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-2xl font-semibold text-slate-900">Request a loan</h2>
                        <p className="mt-2 text-sm text-slate-600">Submit a request and track the status through the workflow.</p>
                        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                            <input value={form.memberName} onChange={(event) => setForm({ ...form, memberName: event.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400" placeholder="Member name" required />
                            <input value={form.memberEmail} onChange={(event) => setForm({ ...form, memberEmail: event.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400" placeholder="Member email" required />
                            <input type="number" value={form.amount} onChange={(event) => setForm({ ...form, amount: event.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400" placeholder="Loan amount" required />
                            <input value={form.purpose} onChange={(event) => setForm({ ...form, purpose: event.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400" placeholder="Purpose" required />
                            <input type="number" value={form.termMonths} onChange={(event) => setForm({ ...form, termMonths: event.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400" placeholder="Repayment period in months" required />
                            <button className="w-full rounded-2xl bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-700">Submit request</button>
                        </form>
                    </div>

                    <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-2xl font-semibold text-slate-900">Recent requests</h2>
                        <div className="mt-4 space-y-3">
                            {loans.map((loan) => (
                                <div key={loan._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                                    <div className="flex items-center justify-between">
                                        <p className="font-semibold text-slate-900">{loan.memberName}</p>
                                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">{loan.status}</span>
                                    </div>
                                    <p className="mt-2 text-sm text-slate-600">Purpose: {loan.purpose}</p>
                                    <p className="mt-1 text-sm text-slate-600">Amount: ₦{loan.amount?.toLocaleString()}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoansPage;
