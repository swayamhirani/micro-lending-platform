import React, { useState } from 'react';

export default function LenderDashboard({ onExploreMoreLoans }) {
  const [autoReinvest, setAutoReinvest] = useState(true);

  const portfolio = [
    {
      id: 'INV-901',
      borrower: 'GreenHarvest Co-op',
      loanTitle: 'Eco-Solar Irrigation Pumps',
      investedAmount: 1500,
      apy: 11.5,
      interestEarned: 129.38,
      riskGrade: 'A+',
      status: 'Performing',
    },
    {
      id: 'INV-842',
      borrower: 'Elena Rostova',
      loanTitle: 'Inventory Expansion Coffee Roastery',
      investedAmount: 2000,
      apy: 13.2,
      interestEarned: 198.00,
      riskGrade: 'A',
      status: 'Performing',
    },
    {
      id: 'INV-733',
      borrower: 'Apex Medical Services',
      loanTitle: 'Community Health Clinic Equipment',
      investedAmount: 1000,
      apy: 12.0,
      interestEarned: 90.00,
      riskGrade: 'A',
      status: 'Performing',
    },
  ];

  const totalInvested = portfolio.reduce((acc, item) => acc + item.investedAmount, 0);
  const totalEarned = portfolio.reduce((acc, item) => acc + item.interestEarned, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400">
            Investor Portfolio
          </span>
          <h2 className="text-3xl font-display font-extrabold text-surface-900 dark:text-white mt-1">
            Lender Yield & Cashflow
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 glass px-4 py-2 rounded-xl border border-surface-200 dark:border-surface-800">
            <span className="text-xs font-semibold text-surface-600 dark:text-surface-300">Auto-Reinvest Returns</span>
            <button
              onClick={() => setAutoReinvest(!autoReinvest)}
              className={`w-11 h-6 rounded-full transition-colors relative ${
                autoReinvest ? 'bg-accent-500' : 'bg-surface-400'
              }`}
            >
              <div
                className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${
                  autoReinvest ? 'right-1' : 'left-1'
                }`}
              ></div>
            </button>
          </div>

          <button
            onClick={onExploreMoreLoans}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-400 hover:to-accent-500 text-white font-semibold text-sm shadow-glow"
          >
            + Deploy Capital
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="glass p-6 rounded-2xl border border-surface-200 dark:border-surface-800">
          <div className="text-xs font-semibold text-surface-500 uppercase">Capital Deployed</div>
          <div className="text-3xl font-bold text-surface-900 dark:text-white mt-2 font-mono">
            ${totalInvested.toLocaleString()}
          </div>
          <p className="text-xs text-accent-600 font-medium mt-2">Active across 3 micro-loans</p>
        </div>

        <div className="glass p-6 rounded-2xl border border-surface-200 dark:border-surface-800">
          <div className="text-xs font-semibold text-surface-500 uppercase">Total Interest Earned</div>
          <div className="text-3xl font-bold text-accent-600 dark:text-accent-400 mt-2 font-mono">
            +${totalEarned.toFixed(2)}
          </div>
          <p className="text-xs text-surface-400 mt-2">Paid directly to wallet balance</p>
        </div>

        <div className="glass p-6 rounded-2xl border border-surface-200 dark:border-surface-800">
          <div className="text-xs font-semibold text-surface-500 uppercase">Weighted Portfolio APY</div>
          <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mt-2 font-mono">
            12.35%
          </div>
          <p className="text-xs text-emerald-600 font-medium mt-2">✓ 4.2% above index benchmark</p>
        </div>

        <div className="glass p-6 rounded-2xl border border-surface-200 dark:border-surface-800">
          <div className="text-xs font-semibold text-surface-500 uppercase">Monthly Cashflow</div>
          <div className="text-3xl font-bold text-surface-900 dark:text-white mt-2 font-mono">
            $418.50
          </div>
          <p className="text-xs text-surface-400 mt-2">Next payment expected Aug 05</p>
        </div>

      </div>

      {/* Portfolio Holdings Table */}
      <div className="glass rounded-3xl border border-surface-200 dark:border-surface-800 overflow-hidden">
        <div className="p-6 border-b border-surface-200 dark:border-surface-800 flex justify-between items-center">
          <h3 className="text-lg font-bold text-surface-900 dark:text-white">Active Portfolio Holdings</h3>
          <span className="text-xs text-surface-400 font-mono">Escrow-backed investments</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-surface-200 dark:border-surface-800 bg-surface-100/50 dark:bg-surface-800/50 text-xs font-semibold text-surface-500">
                <th className="p-4">Investment Reference</th>
                <th className="p-4">Borrower / Purpose</th>
                <th className="p-4">Invested Amount</th>
                <th className="p-4">Fixed APY</th>
                <th className="p-4">Earned Returns</th>
                <th className="p-4">Risk Grade</th>
                <th className="p-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 dark:divide-surface-800 text-sm">
              {portfolio.map((item) => (
                <tr key={item.id} className="hover:bg-surface-100/30 dark:hover:bg-surface-800/30 transition-colors">
                  <td className="p-4 font-mono text-xs font-semibold text-surface-400">
                    {item.id}
                  </td>

                  <td className="p-4">
                    <div className="font-bold text-surface-900 dark:text-white">{item.loanTitle}</div>
                    <div className="text-xs text-surface-400">{item.borrower}</div>
                  </td>

                  <td className="p-4 font-mono font-bold">${item.investedAmount.toLocaleString()}</td>

                  <td className="p-4 font-mono font-bold text-accent-600 dark:text-accent-400">
                    {item.apy}%
                  </td>

                  <td className="p-4 font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                    +${item.interestEarned.toFixed(2)}
                  </td>

                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-extrabold text-xs">
                      Grade {item.riskGrade}
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
