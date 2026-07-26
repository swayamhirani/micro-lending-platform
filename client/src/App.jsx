import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LoanMarketplace from './components/LoanMarketplace';
import LoanCalculator from './components/LoanCalculator';
import BorrowerDashboard from './components/BorrowerDashboard';
import LenderDashboard from './components/LenderDashboard';
import ApplyLoanModal from './components/ApplyLoanModal';
import InvestModal from './components/InvestModal';
import Footer from './components/Footer';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [darkMode, setDarkMode] = useState(true);

  // Modals state
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applyAmount, setApplyAmount] = useState(5000);
  const [applyTenure, setApplyTenure] = useState(12);

  const [isInvestModalOpen, setIsInvestModalOpen] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState(null);

  // Sync Dark Mode class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleOpenApplyModal = (amount = 5000, tenure = 12) => {
    setApplyAmount(amount);
    setApplyTenure(tenure);
    setIsApplyModalOpen(true);
  };

  const handleSelectLoanForInvestment = (loan) => {
    setSelectedLoan(loan);
    setIsInvestModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 text-surface-900 dark:text-surface-50 transition-colors duration-300 font-sans selection:bg-primary-500/20">
      
      {/* Top Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenApplyModal={() => handleOpenApplyModal()}
      />

      {/* Main Tab Content */}
      <main className="min-h-[calc(100vh-16rem)]">
        {activeTab === 'home' && (
          <>
            <Hero
              setActiveTab={setActiveTab}
              onOpenApplyModal={() => handleOpenApplyModal()}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-surface-200 dark:border-surface-800 pt-10">
              <LoanMarketplace
                onSelectLoanForInvestment={handleSelectLoanForInvestment}
              />
            </div>
          </>
        )}

        {activeTab === 'marketplace' && (
          <LoanMarketplace
            onSelectLoanForInvestment={handleSelectLoanForInvestment}
          />
        )}

        {activeTab === 'calculator' && (
          <LoanCalculator
            onApplyWithAmount={(amt, ten) => {
              handleOpenApplyModal(amt, ten);
            }}
          />
        )}

        {activeTab === 'borrower' && (
          <BorrowerDashboard
            onOpenApplyModal={() => handleOpenApplyModal()}
          />
        )}

        {activeTab === 'investor' && (
          <LenderDashboard
            onExploreMoreLoans={() => setActiveTab('marketplace')}
          />
        )}
      </main>

      {/* Modals */}
      <ApplyLoanModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        initialAmount={applyAmount}
        initialTenure={applyTenure}
      />

      <InvestModal
        loan={selectedLoan}
        isOpen={isInvestModalOpen}
        onClose={() => setIsInvestModalOpen(false)}
      />

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}

export default App;
