import React, { useState } from "react";

const LoanManagement = ({ close }) => {
    const [loans, setLoans] = useState([
        { id: 1, name: "John Doe", amount: "$500", status: "Pending" },
        { id: 2, name: "Jane Smith", amount: "$1000", status: "Pending" },
    ]);

    const handleApprove = (id) => {
        setLoans(loans.map(loan => loan.id === id ? { ...loan, status: "Approved" } : loan));
    };

    const handleReject = (id) => {
        setLoans(loans.map(loan => loan.id === id ? { ...loan, status: "Rejected" } : loan));
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold text-green-700 mb-4">Manage Loans</h2>
            <button onClick={close} className="mb-4 px-4 py-2 bg-gray-500 text-white rounded">
                Back to Dashboard
            </button>
            <table className="min-w-full bg-white border border-gray-200">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="p-3 text-left">Member</th>
                        <th className="p-3 text-left">Amount</th>
                        <th className="p-3 text-left">Status</th>
                        <th className="p-3 text-left">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {loans.map((loan) => (
                        <tr key={loan.id} className="border-t">
                            <td className="p-3">{loan.name}</td>
                            <td className="p-3">{loan.amount}</td>
                            <td className={`p-3 ${loan.status === "Approved" ? "text-green-600" : loan.status === "Rejected" ? "text-red-600" : "text-yellow-600"}`}>
                                {loan.status}
                            </td>
                            <td className="p-3">
                                {loan.status === "Pending" && (
                                    <>
                                        <button onClick={() => handleApprove(loan.id)} className="px-4 py-2 bg-green-500 text-white rounded mr-2">
                                            Approve
                                        </button>
                                        <button onClick={() => handleReject(loan.id)} className="px-4 py-2 bg-red-500 text-white rounded">
                                            Reject
                                        </button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default LoanManagement;
