import { useState, useEffect } from 'react';

export default function ApplyLoanModal({ isOpen, onClose, initialAmount = 5000, initialTenure = 12 }) {
  const [amount, setAmount] = useState(initialAmount);
  const [tenure, setTenure] = useState(initialTenure);
  const [category, setCategory] = useState('Small Business');
  const [title, setTitle] = useState('');
  const [purpose, setPurpose] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Sync state when modal opens with new props
  useEffect(() => {
    if (isOpen) {
      setAmount(initialAmount);
      setTenure(initialTenure);
      setTitle('');
      setPurpose('');
      setSubmitted(false);
    }
  }, [isOpen, initialAmount, initialTenure]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-950/60 backdrop-blur-sm animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
    >
      <div className="glass max-w-xl w-full rounded-3xl p-6 sm:p-8 border border-surface-200 dark:border-surface-800 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-surface-400 hover:text-surface-900 dark:hover:text-white text-xl"
        >
          ✕
        </button>

        {submitted ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 text-3xl flex items-center justify-center mx-auto animate-bounce">
              ✓
            </div>
            <h3 className="text-2xl font-bold text-surface-900 dark:text-white">Loan Request Submitted!</h3>
            <p className="text-surface-500 text-sm">
              Our AI Credit Engine is verifying your documents. Your listing will go live on the P2P Marketplace shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                Application Form
              </span>
              <h2 className="text-2xl font-bold text-surface-900 dark:text-white mt-1">
                Apply for Micro-Loan
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-surface-600 dark:text-surface-300 mb-1">
                  Loan Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 text-sm text-surface-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option>Small Business</option>
                  <option>Agriculture</option>
                  <option>Education</option>
                  <option>Healthcare</option>
                  <option>Green Energy</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-surface-600 dark:text-surface-300 mb-1">
                  Amount Requested ($)
                </label>
                <input
                  type="number"
                  min="500"
                  max="50000"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 text-sm font-mono text-surface-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-600 dark:text-surface-300 mb-1">
                Project / Loan Title
              </label>
              <input
                type="text"
                placeholder="e.g. Solar panels installation for eco-farm"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 text-sm text-surface-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-600 dark:text-surface-300 mb-1">
                Detailed Purpose & Revenue Model
              </label>
              <textarea
                rows="3"
                placeholder="Explain how funds will be used and how you plan to generate revenue for repayments..."
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 text-sm text-surface-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-surface-600 dark:text-surface-300 mb-1">
                  Tenure (Months)
                </label>
                <select
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 text-sm text-surface-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value={6}>6 Months</option>
                  <option value={12}>12 Months</option>
                  <option value={18}>18 Months</option>
                  <option value={24}>24 Months</option>
                  <option value={36}>36 Months</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-surface-600 dark:text-surface-300 mb-1">
                  Credit Check Verification
                </label>
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
                  <span>🛡️ Pre-Approved Grade A</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white font-semibold text-sm shadow-glow transition-all"
            >
              Submit Loan Application →
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
