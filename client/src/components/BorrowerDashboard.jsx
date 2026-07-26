import React, { useState } from 'react';

export default function BorrowerDashboard({ onOpenApplyModal }) {
  const [paidStatus, setPaidStatus] = useState({});

  const borrowerLoans = [
    {
      id: 'L-208',
      title: 'Commercial Bakery Oven Upgrade',
      amount: 6000,
      balance: 3500,
      nextEmi: 320,
      dueDate: 'Aug 05, 2026',
      totalTenure: 18,
      completedMonths: 7,
      status: 'Active',
    },
    {
      id: 'L-194',
      title: 'Packaging & Branding Redesign',
      amount: 2500,
      balance: 620,
      nextEmi: 215,
      dueDate: 'Aug 12, 2026',
      totalTenure: 12,
      completedMonths: 9,
      status: 'Active',
    },
  ];

  const handlePayEmi = (loanId) => {
    setPaidStatus((prev) => ({ ...prev, [loanId]: true }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header & Quick Stat Cards */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
            Borrower Workspace
          </span>
          <h2 className="text-3xl font-display font-extrabold text-surface-900 dark:text-white mt-1">
            My Loan Portfolio
          </h2>
        </div>

        <button
          onClick={onOpenApplyModal}
          className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold shadow-glow self-start md:self-auto"
        >
          + Request New Loan
        </button>
      </div>

      {/* Overview Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="glass p-6 rounded-2xl border border-surface-200 dark:border-surface-800">
          <div className="text-xs font-semibold text-surface-500 uppercase">AI Credit Score</div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">765</span>
            <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-bold">Grade A</span>
          </div>
          <p className="text-xs text-surface-400 mt-2">Excellent repayment reliability rating</p>
        </div>

        <div className="glass p-6 rounded-2xl border border-surface-200 dark:border-surface-800">
          <div className="text-xs font-semibold text-surface-500 uppercase">Total Active Borrowed</div>
          <div className="text-3xl font-bold text-surface-900 dark:text-white mt-2 font-mono">
            $8,500
          </div>
          <p className="text-xs text-surface-400 mt-2">Across 2 active micro-loans</p>
        </div>

        <div className="glass p-6 rounded-2xl border border-surface-200 dark:border-surface-800">
          <div className="text-xs font-semibold text-surface-500 uppercase">Remaining Principal</div>
          <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mt-2 font-mono">
            $4,120
          </div>
          <p className="text-xs text-surface-400 mt-2">51.5% repaid to date</p>
        </div>

        <div className="glass p-6 rounded-2xl border border-surface-200 dark:border-surface-800">
          <div className="text-xs font-semibold text-surface-500 uppercase">Next EMI Due</div>
          <div className="text-3xl font-bold text-amber-600 dark:text-amber-400 mt-2 font-mono">
            $535
          </div>
          <p className="text-xs text-surface-400 mt-2">Due in 10 days (Aug 05)</p>
        </div>

      </div>

      {/* Active Loans Table */}
      <div className="glass rounded-3xl border border-surface-200 dark:border-surface-800 overflow-hidden">
        <div className="p-6 border-b border-surface-200 dark:border-surface-800 flex justify-between items-center">
          <h3 className="text-lg font-bold text-surface-900 dark:text-white">Active Loan Obligations</h3>
          <span className="text-xs text-surface-400">Auto-debit active on linked bank account</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-surface-200 dark:border-surface-800 bg-surface-100/50 dark:bg-surface-800/50 text-xs font-semibold text-surface-500">
                <th className="p-4">Loan Details</th>
                <th className="p-4">Original Amount</th>
                <th className="p-4">Outstanding</th>
                <th className="p-4">Repayment Progress</th>
                <th className="p-4">Next EMI</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 dark:divide-surface-800 text-sm">
              {borrowerLoans.map((loan) => {
                const percent = Math.round(((loan.amount - loan.balance) / loan.amount) * 100);
                const isPaid = paidStatus[loan.id];

                return (
                  <tr key={loan.id} className="hover:bg-surface-100/30 dark:hover:bg-surface-800/30 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-surface-900 dark:text-white">{loan.title}</div>
                      <div className="text-xs text-surface-400 font-mono">ID: {loan.id}</div>
                    </td>

                    <td className="p-4 font-mono font-semibold">${loan.amount.toLocaleString()}</td>

                    <td className="p-4 font-mono text-primary-600 dark:text-primary-400 font-semibold">
                      ${loan.balance.toLocaleString()}
                    </td>

                    <td className="p-4 w-48">
                      <div className="flex justify-between text-xs mb-1">
                        <span>{loan.completedMonths}/{loan.totalTenure} mos</span>
                        <span className="font-bold">{percent}%</span>
                      </div>
                      <div className="w-full h-2 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent-500 rounded-full"
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="font-bold font-mono">${loan.nextEmi}</div>
                      <div className="text-xs text-surface-400">{loan.dueDate}</div>
                    </td>

                    <td className="p-4 text-right">
                      {isPaid ? (
                        <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                          ✓ EMI Paid
                        </span>
                      ) : (
                        <button
                          onClick={() => handlePayEmi(loan.id)}
                          className="px-3.5 py-1.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-semibold text-xs shadow-sm transition-all"
                        >
                          Pay EMI Now
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
