import React from "react";
import { FiCreditCard, FiCheckCircle, FiClock } from "react-icons/fi";

const LoansPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-8 flex flex-col items-center m-18">
            <h1 className="text-4xl font-extrabold text-green-800 mb-8 text-center">Loan Management</h1>

            {/* Loan Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
                {[
                    { title: "Total Loans", amount: "₦25,000", icon: <FiCreditCard />, color: "bg-green-500" },
                    { title: "Repaid Loans", amount: "₦15,000", icon: <FiCheckCircle />, color: "bg-blue-500" },
                    { title: "Pending Loans", amount: "₦10,000", icon: <FiClock />, color: "bg-yellow-500" },
                ].map((item, index) => (
                    <div
                        key={index}
                        className={`p-6 rounded-2xl shadow-lg flex items-center space-x-4 ${item.color} text-white transform hover:scale-105 transition-transform`}
                    >
                        <div className="text-4xl">{item.icon}</div>
                        <div>
                            <h2 className="text-lg font-semibold">{item.title}</h2>
                            <p className="text-xl font-bold">{item.amount}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Loan Request Form */}
            <div className="bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-xl mt-10 w-full max-w-md">
                <h2 className="text-2xl font-semibold text-green-800 mb-4 text-center">Request a Loan</h2>
                <form className="space-y-4">
                    <div>
                        <label className="block text-gray-700 font-medium">Loan Amount (₦)</label>
                        <input
                            type="number"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                            placeholder="Enter amount"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium">Repayment Period</label>
                        <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none">
                            <option>3 Months</option>
                            <option>6 Months</option>
                            <option>12 Months</option>
                        </select>
                    </div>
                    <button className="w-full bg-green-600 text-white p-3 rounded-lg font-bold hover:bg-green-700 transition-all">
                        Submit Request
                    </button>
                </form>
            </div>

            {/* Loan History */}
            <div className="bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-xl mt-10 w-full max-w-2xl">
                <h2 className="text-2xl font-semibold text-green-800 mb-4 text-center">Loan History</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse rounded-lg overflow-hidden">
                        <thead>
                            <tr className="bg-green-600 text-white text-lg">
                                <th className="p-4">Amount (₦)</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Repayment Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { amount: "₦1,500", status: "Paid", date: "Jan 10, 2025" },
                                { amount: "₦3,000", status: "Pending", date: "Feb 15, 2025" },
                                { amount: "₦2,000", status: "Overdue", date: "Dec 20, 2024" },
                            ].map((loan, index) => (
                                <tr
                                    key={index}
                                    className="border-b hover:bg-gray-100 transition-all text-lg"
                                >
                                    <td className="p-4">{loan.amount}</td>
                                    <td
                                        className={`p-4 font-semibold ${loan.status === "Overdue"
                                            ? "text-red-600"
                                            : loan.status === "Paid"
                                                ? "text-green-600"
                                                : "text-yellow-600"
                                            }`}
                                    >
                                        {loan.status}
                                    </td>
                                    <td className="p-4">{loan.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default LoansPage;
