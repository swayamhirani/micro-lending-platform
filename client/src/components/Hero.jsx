import React from 'react';

export default function Hero({ setActiveTab, onOpenApplyModal }) {
  const stats = [
    { label: 'Total Funded', value: '$2,845,000+', change: '+18% this month' },
    { label: 'Repayment Rate', value: '98.8%', change: 'Top Tier Security' },
    { label: 'Avg Lender Annual ROI', value: '12.6%', change: 'Fixed Monthly Returns' },
    { label: 'Active Borrowers', value: '4,920+', change: 'Global Micro-Businesses' },
  ];

  const features = [
    {
      icon: '🚀',
      title: 'Fast AI Credit Risk Scoring',
      desc: 'Transparent AI algorithm calculates risk tiers (A+ to C) within seconds, offering fair interest rates to borrowers.',
    },
    {
      icon: '🤝',
      title: 'Direct Peer-to-Peer Funding',
      desc: 'Cut out traditional bank margins. Lenders earn higher returns while borrowers get lower borrowing rates.',
    },
    {
      icon: '🛡️',
      title: 'Automated Escrow & Protection',
      desc: 'Escrow smart contract management ensures funds are released safely upon milestones with monthly auto-debit repayments.',
    },
  ];

  return (
    <div className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/15 dark:bg-primary-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-accent-500/15 dark:bg-accent-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-600 dark:text-primary-400 text-xs sm:text-sm font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
            Next-Generation P2P Lending Ecosystem
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-surface-900 dark:text-white tracking-tight leading-tight">
            Micro-Loans for Entrepreneurs,{' '}
            <span className="bg-gradient-to-r from-primary-500 via-primary-600 to-accent-500 bg-clip-text text-transparent">
              High-Yield Returns for Lenders
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-surface-600 dark:text-surface-300 leading-relaxed font-normal">
            Connect directly with verified micro-businesses and individuals. Earn up to 14.5% annual returns or secure instant, flexible business loans.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setActiveTab('marketplace')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white font-semibold text-base shadow-glow hover:shadow-glow-lg transition-all transform hover:-translate-y-0.5"
            >
              Browse Loan Marketplace
            </button>
            <button
              onClick={onOpenApplyModal}
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass hover:bg-surface-200/50 dark:hover:bg-surface-800/50 text-surface-900 dark:text-white font-semibold text-base border border-surface-300 dark:border-surface-700 transition-all"
            >
              Request a Micro-Loan
            </button>
            <button
              onClick={() => setActiveTab('calculator')}
              className="w-full sm:w-auto text-surface-600 dark:text-surface-400 hover:text-primary-500 font-medium text-sm underline underline-offset-4 transition-colors"
            >
              Calculate Interest & ROI
            </button>
          </div>
        </div>

        {/* Live Metrics Grid */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass p-6 rounded-2xl border border-surface-200/80 dark:border-surface-800/80 hover:border-primary-500/40 transition-all duration-300 hover:shadow-soft"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-surface-500 dark:text-surface-400">
                {stat.label}
              </div>
              <div className="text-2xl sm:text-3xl font-display font-bold text-surface-900 dark:text-white mt-2">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-accent-600 dark:text-accent-400 mt-1">
                ✓ {stat.change}
              </div>
            </div>
          ))}
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-surface-900 dark:text-white">
              Why Choose MicroLend?
            </h2>
            <p className="text-surface-500 dark:text-surface-400 mt-2">
              Designed for transparency, security, and maximum financial growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="glass p-8 rounded-3xl border border-surface-200 dark:border-surface-800 hover:border-primary-500/50 transition-all duration-300 relative group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-3">
                  {feat.title}
                </h3>
                <p className="text-surface-600 dark:text-surface-300 text-sm leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
