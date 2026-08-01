import React from "react";

const FinancialReports = () => {
  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-white/70 p-6 shadow-[0_20px_80px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl md:p-8 lg:p-10">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Reports</p>
          <h1 className="text-3xl font-black text-slate-900 sm:text-4xl">Financial reports</h1>
          <p className="mt-2 text-slate-600">Track contributions, spending, and balance clearly.</p>
        </div>

        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50/90 p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Financial overview</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { title: "Total Contributions", amount: "₦25,000" },
              { title: "Total Expenditures", amount: "₦10,500" },
              { title: "Current Balance", amount: "₦14,500" },
            ].map((item) => (
              <div key={item.title} className="rounded-[1.25rem] border border-slate-200 bg-white p-5 text-center shadow-sm">
                <h3 className="text-lg font-semibold text-slate-700">{item.title}</h3>
                <p className="mt-2 text-2xl font-black text-emerald-600">{item.amount}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="text-xl font-semibold text-slate-900">Transaction history</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-3">Date</th>
                  <th className="p-3">Description</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Type</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { date: "Jan 10, 2025", description: "Monthly Contribution", amount: "₦500", type: "Credit" },
                  { date: "Jan 15, 2025", description: "Hall Rental", amount: "₦300", type: "Debit" },
                  { date: "Jan 20, 2025", description: "Annual Dues", amount: "₦1,000", type: "Credit" },
                ].map((transaction, index) => (
                  <tr key={index} className="border-b border-slate-100 bg-white hover:bg-slate-50">
                    <td className="p-3 text-slate-700">{transaction.date}</td>
                    <td className="p-3 text-slate-700">{transaction.description}</td>
                    <td className="p-3 font-semibold text-slate-900">{transaction.amount}</td>
                    <td className={`p-3 font-semibold ${transaction.type === "Credit" ? "text-emerald-600" : "text-rose-600"}`}>{transaction.type}</td>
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

export default FinancialReports;
