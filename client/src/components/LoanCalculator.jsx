import React, { useState } from 'react';

export default function LoanCalculator({ onApplyWithAmount }) {
  const [amount, setAmount] = useState(5000);
  const [tenure, setTenure] = useState(12);
  const [rate, setRate] = useState(11.5);

  // EMI Calculation: P * r * (1+r)^n / ((1+r)^n - 1)
  const monthlyRate = rate / 12 / 100;
  const emi = monthlyRate > 0
    ? Math.round((amount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1))
    : Math.round(amount / tenure);

  const totalPayment = emi * tenure;
  const totalInterest = Math.max(0, totalPayment - amount);

  // Lender Return Estimation (assuming 1.5% platform fee)
  const lenderNetRate = Math.max(0, rate - 1.5);
  const lenderMonthlyRate = lenderNetRate / 12 / 100;
  const lenderTotalReturn = Math.round(amount * (1 + (lenderNetRate / 100) * (tenure / 12)));
  const lenderProfit = lenderTotalReturn - amount;

  const presets = [
    { label: 'Micro Start-up', amount: 1500, tenure: 6, rate: 10.0 },
    { label: 'Equipment Upgrade', amount: 5000, tenure: 12, rate: 11.5 },
    { label: 'Working Capital', amount: 15000, tenure: 24, rate: 13.0 },
    { label: 'Major Expansion', amount: 35000, tenure: 36, rate: 14.5 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
          Financial Planning Tool
        </span>
        <h2 className="text-3xl font-display font-extrabold text-surface-900 dark:text-white mt-1">
          Interactive Loan & ROI Calculator
        </h2>
        <p className="text-surface-500 dark:text-surface-400 text-sm mt-2">
          Adjust the parameters below to compute monthly repayments for borrowers or projected fixed returns for lenders.
        </p>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
        <span className="text-xs font-semibold text-surface-400">Quick Presets:</span>
        {presets.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => {
              setAmount(preset.amount);
              setTenure(preset.tenure);
              setRate(preset.rate);
            }}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-200 hover:bg-primary-500 hover:text-white transition-all border border-surface-200 dark:border-surface-700"
          >
            {preset.label} (${preset.amount.toLocaleString()})
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Input Sliders Card */}
        <div className="lg:col-span-7 glass p-8 rounded-3xl border border-surface-200 dark:border-surface-800 space-y-8">
          
          {/* Amount Slider */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-semibold text-surface-700 dark:text-surface-200">
                Required Loan Amount
              </label>
              <span className="text-xl font-display font-extrabold text-primary-600 dark:text-primary-400 font-mono">
                ${amount.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="500"
              max="50000"
              step="500"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-2.5 bg-surface-200 dark:bg-surface-700 rounded-lg appearance-none cursor-pointer accent-primary-600"
            />
            <div className="flex justify-between text-xs text-surface-400 mt-1 font-mono">
              <span>$500</span>
              <span>$25,000</span>
              <span>$50,000</span>
            </div>
          </div>

          {/* Tenure Slider */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-semibold text-surface-700 dark:text-surface-200">
                Loan Tenure (Months)
              </label>
              <span className="text-xl font-display font-extrabold text-primary-600 dark:text-primary-400 font-mono">
                {tenure} Months
              </span>
            </div>
            <input
              type="range"
              min="3"
              max="36"
              step="1"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full h-2.5 bg-surface-200 dark:bg-surface-700 rounded-lg appearance-none cursor-pointer accent-primary-600"
            />
            <div className="flex justify-between text-xs text-surface-400 mt-1 font-mono">
              <span>3 mos</span>
              <span>12 mos</span>
              <span>24 mos</span>
              <span>36 mos</span>
            </div>
          </div>

          {/* Interest Rate Slider */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-semibold text-surface-700 dark:text-surface-200">
                Annual Interest Rate (APY)
              </label>
              <span className="text-xl font-display font-extrabold text-accent-600 dark:text-accent-400 font-mono">
                {rate}%
              </span>
            </div>
            <input
              type="range"
              min="6.0"
              max="24.0"
              step="0.5"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-2.5 bg-surface-200 dark:bg-surface-700 rounded-lg appearance-none cursor-pointer accent-accent-500"
            />
            <div className="flex justify-between text-xs text-surface-400 mt-1 font-mono">
              <span>6.0% (Tier A+)</span>
              <span>15.0% (Tier B)</span>
              <span>24.0% (Tier C)</span>
            </div>
          </div>

        </div>

        {/* Calculation Summary Card */}
        <div className="lg:col-span-5 glass p-8 rounded-3xl border border-surface-200 dark:border-surface-800 bg-gradient-to-b from-surface-50/50 to-surface-100/50 dark:from-surface-900/50 dark:to-surface-800/50 space-y-6">
          
          <h3 className="text-lg font-bold text-surface-900 dark:text-white border-b border-surface-200 dark:border-surface-700 pb-3">
            Calculation Breakdown
          </h3>

          {/* Monthly Payment Hero Stat */}
          <div className="p-5 rounded-2xl bg-primary-500/10 border border-primary-500/20 text-center">
            <div className="text-xs uppercase font-semibold text-primary-600 dark:text-primary-400 tracking-wider">
              Estimated Monthly EMI
            </div>
            <div className="text-4xl font-display font-black text-primary-600 dark:text-primary-400 mt-1 font-mono">
              ${emi.toLocaleString()}
            </div>
            <div className="text-xs text-surface-500 mt-1">
              Fixed monthly auto-debit schedule
            </div>
          </div>

          {/* Breakdown Rows */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-surface-200/50 dark:border-surface-700/50">
              <span className="text-surface-500">Principal Amount:</span>
              <span className="font-semibold text-surface-900 dark:text-white font-mono">${amount.toLocaleString()}</span>
            </div>

            <div className="flex justify-between py-2 border-b border-surface-200/50 dark:border-surface-700/50">
              <span className="text-surface-500">Total Interest Payable:</span>
              <span className="font-semibold text-accent-600 dark:text-accent-400 font-mono">+${totalInterest.toLocaleString()}</span>
            </div>

            <div className="flex justify-between py-2 border-b border-surface-200/50 dark:border-surface-700/50">
              <span className="text-surface-500">Total Borrower Repayment:</span>
              <span className="font-bold text-surface-900 dark:text-white font-mono">${totalPayment.toLocaleString()}</span>
            </div>

            <div className="flex justify-between py-2 border-b border-surface-200/50 dark:border-surface-700/50">
              <span className="text-surface-500">Estimated Lender Net Profit:</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">+${lenderProfit.toLocaleString()} ({lenderNetRate}% APY)</span>
            </div>
          </div>

          {/* Apply Button */}
          <button
            onClick={() => onApplyWithAmount(amount, tenure, rate)}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-600 to-accent-500 hover:from-primary-500 hover:to-accent-400 text-white font-semibold text-sm shadow-glow transition-all"
          >
            Apply for ${amount.toLocaleString()} Loan Now →
          </button>

        </div>

      </div>

    </div>
  );
}
