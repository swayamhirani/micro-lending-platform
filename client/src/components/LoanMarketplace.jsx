import React, { useState } from 'react';

const mockLoans = [
  {
    id: 'L-101',
    title: 'Eco-Solar Irrigation Pumps for Organic Farm',
    borrower: 'GreenHarvest Co-op',
    category: 'Agriculture',
    amountNeeded: 5000,
    amountFunded: 3750,
    interestRate: 11.5,
    tenureMonths: 12,
    riskGrade: 'A+',
    creditScore: 780,
    purpose: 'Installing solar-powered water pumps to increase crop yield by 35% during dry season.',
    location: 'Oregon, USA',
    borrowerRepayments: '12 / 12 Successful past loans',
  },
  {
    id: 'L-102',
    title: 'Inventory Expansion for Artisan Coffee Roastery',
    borrower: 'Elena Rostova',
    category: 'Small Business',
    amountNeeded: 8500,
    amountFunded: 6200,
    interestRate: 13.2,
    tenureMonths: 18,
    riskGrade: 'A',
    creditScore: 740,
    purpose: 'Purchasing 2 metric tons of direct-trade specialty coffee beans from smallholders.',
    location: 'Seattle, WA',
    borrowerRepayments: '8 / 8 Successful past loans',
  },
  {
    id: 'L-103',
    title: 'Final Semester Tuition & Coding Bootcamp',
    borrower: 'Marcus Vance',
    category: 'Education',
    amountNeeded: 3200,
    amountFunded: 2800,
    interestRate: 9.8,
    tenureMonths: 24,
    riskGrade: 'A+',
    creditScore: 795,
    purpose: 'Covering remaining tuition for Full-Stack Web Development certification program.',
    location: 'Austin, TX',
    borrowerRepayments: '3 / 3 Successful past loans',
  },
  {
    id: 'L-104',
    title: 'Community Health Clinic Equipment Upgrade',
    borrower: 'Apex Medical Services',
    category: 'Healthcare',
    amountNeeded: 12000,
    amountFunded: 4500,
    interestRate: 12.0,
    tenureMonths: 24,
    riskGrade: 'A',
    creditScore: 760,
    purpose: 'Procuring portable ultrasound machines for rural telemedicine consultations.',
    location: 'Denver, CO',
    borrowerRepayments: '15 / 15 Successful past loans',
  },
  {
    id: 'L-105',
    title: 'Local Bakery Electric Delivery Van Upgrade',
    borrower: 'SweetCrust Bakery',
    category: 'Green Energy',
    amountNeeded: 6500,
    amountFunded: 1300,
    interestRate: 14.5,
    tenureMonths: 18,
    riskGrade: 'B',
    creditScore: 690,
    purpose: 'Converting store delivery fleet to zero-emission electric vehicles.',
    location: 'Portland, OR',
    borrowerRepayments: '5 / 6 Successful past loans',
  },
  {
    id: 'L-106',
    title: 'Handmade Textile Workshop Equipment',
    borrower: 'Sofia & Sisters Weaving',
    category: 'Small Business',
    amountNeeded: 2500,
    amountFunded: 2100,
    interestRate: 10.5,
    tenureMonths: 12,
    riskGrade: 'A',
    creditScore: 755,
    purpose: 'Purchasing high-capacity looms and organic cotton dye materials.',
    location: 'Santa Fe, NM',
    borrowerRepayments: '4 / 4 Successful past loans',
  },
];

export default function LoanMarketplace({ onSelectLoanForInvestment }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRisk, setSelectedRisk] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Agriculture', 'Small Business', 'Education', 'Healthcare', 'Green Energy'];
  const riskGrades = ['All', 'A+', 'A', 'B', 'C'];

  const filteredLoans = mockLoans.filter((loan) => {
    const matchesCategory = selectedCategory === 'All' || loan.category === selectedCategory;
    const matchesRisk = selectedRisk === 'All' || loan.riskGrade === selectedRisk;
    const matchesSearch = loan.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          loan.borrower.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          loan.purpose.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesRisk && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
            Peer-to-Peer Marketplace
          </span>
          <h2 className="text-3xl font-display font-extrabold text-surface-900 dark:text-white mt-1">
            Active Micro-Loan Listings
          </h2>
          <p className="text-surface-500 dark:text-surface-400 text-sm mt-1">
            Browse verified borrowers, assess risk tiers, and invest with fractional amounts starting at $25.
          </p>
        </div>

        {/* Search Input */}
        <div className="w-full md:w-72">
          <input
            type="text"
            placeholder="🔍 Search loans or borrowers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 text-surface-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Filter Tabs & Risk Badges */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-surface-200 dark:border-surface-800">
        
        {/* Category Chips */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 hover:bg-surface-200 dark:hover:bg-surface-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Risk Level Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-surface-500 font-medium">Risk Grade:</span>
          {riskGrades.map((grade) => (
            <button
              key={grade}
              onClick={() => setSelectedRisk(grade)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                selectedRisk === grade
                  ? 'bg-accent-500 text-white'
                  : 'bg-surface-100 dark:bg-surface-800 text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-white'
              }`}
            >
              {grade}
            </button>
          ))}
        </div>
      </div>

      {/* Loan Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLoans.map((loan) => {
          const percentFunded = Math.round((loan.amountFunded / loan.amountNeeded) * 100);
          const remainingAmount = loan.amountNeeded - loan.amountFunded;

          return (
            <div
              key={loan.id}
              className="glass p-6 rounded-3xl border border-surface-200 dark:border-surface-800 hover:border-primary-500/40 transition-all duration-300 flex flex-col justify-between group shadow-card hover:shadow-card-hover"
            >
              <div>
                {/* Top Badges */}
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-primary-500/10 text-primary-600 dark:text-primary-400">
                    {loan.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-surface-400 font-mono">Score {loan.creditScore}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-black ${
                        loan.riskGrade === 'A+' || loan.riskGrade === 'A'
                          ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                          : 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      Grade {loan.riskGrade}
                    </span>
                  </div>
                </div>

                {/* Title & Borrower */}
                <h3 className="text-lg font-bold text-surface-900 dark:text-white group-hover:text-primary-500 transition-colors line-clamp-2">
                  {loan.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-surface-500 dark:text-surface-400 mt-1 mb-4">
                  <span>By <strong className="text-surface-700 dark:text-surface-200">{loan.borrower}</strong></span>
                  <span>📍 {loan.location}</span>
                </div>

                <p className="text-xs text-surface-600 dark:text-surface-300 line-clamp-3 mb-5">
                  {loan.purpose}
                </p>

                {/* Key Metrics Row */}
                <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-surface-100/70 dark:bg-surface-800/70 text-center mb-5">
                  <div>
                    <div className="text-[10px] uppercase font-semibold text-surface-500">APY Return</div>
                    <div className="text-sm font-extrabold text-accent-600 dark:text-accent-400">
                      {loan.interestRate}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-semibold text-surface-500">Tenure</div>
                    <div className="text-sm font-extrabold text-surface-900 dark:text-white">
                      {loan.tenureMonths} mos
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-semibold text-surface-500">Remaining</div>
                    <div className="text-sm font-extrabold text-surface-900 dark:text-white">
                      ${remainingAmount.toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Funding Progress Bar */}
                <div className="space-y-1.5 mb-6">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-surface-600 dark:text-surface-300">${loan.amountFunded.toLocaleString()} raised</span>
                    <span className="text-primary-600 dark:text-primary-400">{percentFunded}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-500"
                      style={{ width: `${percentFunded}%` }}
                    ></div>
                  </div>
                  <div className="text-[11px] text-surface-400 text-right">
                    Target: ${loan.amountNeeded.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Fund Action Button */}
              <button
                onClick={() => onSelectLoanForInvestment(loan)}
                className="w-full py-3 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-semibold text-sm transition-all shadow-sm hover:shadow-glow flex items-center justify-center gap-2"
              >
                <span>Invest in Loan</span>
                <span>→</span>
              </button>

            </div>
          );
        })}
      </div>

      {filteredLoans.length === 0 && (
        <div className="text-center py-16 glass rounded-3xl border border-surface-200 dark:border-surface-800">
          <div className="text-4xl mb-3">🔍</div>
          <h3 className="text-xl font-bold text-surface-900 dark:text-white">No Loans Matched Your Filter</h3>
          <p className="text-surface-500 text-sm mt-1">Try clearing your search query or selecting another category.</p>
        </div>
      )}

    </div>
  );
}
