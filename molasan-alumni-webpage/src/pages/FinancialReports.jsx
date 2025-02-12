import React from "react";

const FinancialReports = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8 m-15">
      <h1 className="text-4xl font-bold text-green-800 mb-8 text-center">Financial Reports</h1>

      {/* Summary Section */}
      <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-green-700 mb-4">Financial Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Total Contributions", amount: "₦25,000" },
            { title: "Total Expenditures", amount: "₦10,500" },
            { title: "Current Balance", amount: "₦14,500" },
          ].map((item, index) => (
            <div key={index} className="bg-gray-100 p-6 rounded-lg shadow-md text-center border-l-8 border-green-600">
              <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
              <p className="text-2xl font-bold text-green-700 mt-2">{item.amount}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Transactions */}
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold text-green-700 mb-4">Transaction History</h2>
        <table className="w-full text-left border-collapse shadow-md rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-green-700 text-white">
              <th className="p-4">Date</th>
              <th className="p-4">Description</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Type</th>
            </tr>
          </thead>
          <tbody>
            {[
              { date: "Jan 10, 2025", description: "Monthly Contribution", amount: "₦500", type: "Credit" },
              { date: "Jan 15, 2025", description: "Hall Rental", amount: "₦300", type: "Debit" },
              { date: "Jan 20, 2025", description: "Annual Dues", amount: "₦1,000", type: "Credit" },
            ].map((transaction, index) => (
              <tr key={index} className="border-b hover:bg-gray-100 transition-colors">
                <td className="p-4 text-lg text-gray-900">{transaction.date}</td>
                <td className="p-4 text-lg text-gray-700">{transaction.description}</td>
                <td className="p-4 text-lg font-bold text-gray-900">{transaction.amount}</td>
                <td className={`p-4 text-lg font-semibold ${transaction.type === "Credit" ? "text-green-700" : "text-red-600"}`}>{transaction.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FinancialReports;
