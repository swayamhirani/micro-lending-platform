import React from 'react';

export default function Footer({ setActiveTab }) {
  return (
    <footer className="border-t border-surface-200 dark:border-surface-800 bg-surface-100/50 dark:bg-surface-900/50 transition-colors mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-600 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
                µL
              </div>
              <span className="font-display font-bold text-xl text-surface-900 dark:text-white">
                MicroLend
              </span>
            </div>
            <p className="text-xs text-surface-500 dark:text-surface-400 leading-relaxed">
              Empowering micro-businesses worldwide with accessible peer-to-peer capital and providing lenders with high-yield fixed returns.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-surface-900 dark:text-white mb-3">
              Platform Navigation
            </h4>
            <ul className="space-y-2 text-xs text-surface-600 dark:text-surface-400">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-primary-500">
                  Home & Overview
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('marketplace')} className="hover:text-primary-500">
                  P2P Loan Marketplace
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('calculator')} className="hover:text-primary-500">
                  EMI & ROI Calculator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('borrower')} className="hover:text-primary-500">
                  Borrower Workspace
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('investor')} className="hover:text-primary-500">
                  Lender Yield Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Security & Risk Disclosure */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-surface-900 dark:text-white mb-3">
              Security & Escrow
            </h4>
            <ul className="space-y-2 text-xs text-surface-600 dark:text-surface-400">
              <li>🔒 256-Bit Bank Level Encryption</li>
              <li>🛡️ AI Risk Scoring Engine</li>
              <li>⚡ Automated Escrow Releases</li>
              <li>📊 Transparent Loan Default Protection</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-surface-900 dark:text-white mb-3">
              Stay Updated
            </h4>
            <p className="text-xs text-surface-500 mb-3">
              Subscribe for new high-yield loan listings and market updates.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full px-3 py-2 rounded-xl bg-surface-200/50 dark:bg-surface-800 border border-surface-300 dark:border-surface-700 text-xs text-surface-900 dark:text-white focus:outline-none"
              />
              <button className="px-3 py-2 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-xs font-semibold">
                Join
              </button>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-surface-200 dark:border-surface-800 text-center text-xs text-surface-400">
          © {new Date().getFullYear()} MicroLend P2P Platform. All rights reserved. Built with Vite, React & Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
