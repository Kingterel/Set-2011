import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiUsers, FiDollarSign, FiClipboard } from "react-icons/fi";

const Dashboard = () => {
    // State to store dashboard data
    const [stats, setStats] = useState({
        totalMembers: 0,
        totalContributions: 0,
        activeLoans: 0,
        pendingLoans: 0,
        transactions: [],
    });

    useEffect(() => {
        // Fetch dashboard data from backend
        axios
            .get("http://localhost:5000/api/dashboard", { withCredentials: true }) // Adjust the backend URL
            .then((response) => {
                setStats(response.data); // Update state with backend data
            })
            .catch((error) => {
                console.error("Error fetching dashboard data:", error);
            });
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-6 m-18">
            <h1 className="text-3xl font-bold text-green-700 mb-6">Dashboard</h1>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4 border-l-4 border-green-600">
                    <FiUsers className="text-green-600 text-4xl" />
                    <div>
                        <h2 className="text-xl font-semibold">Members</h2>
                        <p className="text-gray-700">Total: {stats.totalMembers}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4 border-l-4 border-green-600">
                    <FiDollarSign className="text-green-600 text-4xl" />
                    <div>
                        <h2 className="text-xl font-semibold">Contributions</h2>
                        <p className="text-gray-700">This Month: ${stats.totalContributions}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4 border-l-4 border-green-600">
                    <FiClipboard className="text-green-600 text-4xl" />
                    <div>
                        <h2 className="text-xl font-semibold">Loans</h2>
                        <p className="text-gray-700">Active: {stats.activeLoans} | Pending: {stats.pendingLoans}</p>
                    </div>
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                <h2 className="text-2xl font-semibold text-green-700 mb-4">Recent Transactions</h2>
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-green-600 text-white">
                            <th className="p-3">Member</th>
                            <th className="p-3">Type</th>
                            <th className="p-3">Amount</th>
                            <th className="p-3">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stats.transactions.length > 0 ? (
                            stats.transactions.map((transaction, index) => (
                                <tr key={index} className="border-b">
                                    <td className="p-3">{transaction.name}</td>
                                    <td className="p-3">{transaction.type}</td>
                                    <td className="p-3">${transaction.amount}</td>
                                    <td className="p-3">{transaction.date}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="p-3 text-center text-gray-500">
                                    No recent transactions
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
