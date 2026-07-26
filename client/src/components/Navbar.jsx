import React, { useState } from 'react';

export default function Navbar({ activeTab, setActiveTab, darkMode, setDarkMode, onOpenApplyModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'marketplace', label: 'Loan Marketplace' },
    { id: 'calculator', label: 'EMI Calculator' },
    { id: 'borrower', label: 'Borrower Portal' },
    { id: 'investor', label: 'Investor Dashboard' },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full glass border-b border-surface-200 dark:border-surface-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 via-primary-500 to-accent-500 flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform">
              <span className="font-display font-extrabold text-xl tracking-tight">µL</span>
            </div>
            <div>
              <span className="font-display font-bold text-xl sm:text-2xl bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                MicroLend
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs px-2 py-0.5 rounded-full bg-accent-500/10 text-accent-600 dark:text-accent-400 font-medium">
                P2P Platform
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400 font-semibold'
                      : 'text-surface-600 dark:text-surface-300 hover:text-surface-900 dark:hover:text-white hover:bg-surface-100 dark:hover:bg-surface-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
              title="Toggle theme"
            >
              {darkMode ? (
                <span className="text-amber-400">☀️</span>
              ) : (
                <span className="text-slate-700">🌙</span>
              )}
            </button>

            {/* Notification Indicator */}
            <button className="relative p-2.5 rounded-xl bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 hover:text-primary-500 transition-colors">
              <span className="text-lg">🔔</span>
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent-500"></span>
            </button>

            {/* Apply Loan CTA */}
            <button
              onClick={onOpenApplyModal}
              className="btn-primary flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold shadow-glow hover:shadow-glow-lg transition-all"
            >
              <span>Apply for Loan</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-surface-100 dark:bg-surface-800"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden px-4 pt-2 pb-4 space-y-2 border-t border-surface-200 dark:border-surface-800 bg-surface-50 dark:bg-surface-900">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-base font-medium ${
                activeTab === item.id
                  ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400 font-semibold'
                  : 'text-surface-600 dark:text-surface-300'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              onOpenApplyModal();
              setMobileMenuOpen(false);
            }}
            className="w-full mt-2 btn-primary py-3 rounded-xl text-center font-semibold"
          >
            Apply for Loan
          </button>
        </div>
      )}
    </nav>
  );
}
