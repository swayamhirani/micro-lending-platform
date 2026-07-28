import { useState, useEffect } from 'react';

export default function InvestModal({ loan, isOpen, onClose }) {
  const [pledgeAmount, setPledgeAmount] = useState(250);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (isOpen && loan) {
      setPledgeAmount(Math.min(250, loan.amountNeeded - loan.amountFunded));
      setConfirmed(false);
    }
  }, [isOpen, loan]);

  if (!isOpen || !loan) return null;

  const maxInvestable = loan.amountNeeded - loan.amountFunded;
  const annualReturn = Math.round((pledgeAmount * (loan.interestRate / 100)));
  const totalPayout = pledgeAmount + Math.round(annualReturn * (loan.tenureMonths / 12));

  const handleConfirm = (e) => {
    e.preventDefault();
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      onClose();
    }, 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-950/60 backdrop-blur-sm animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
    >
      <div className="glass max-w-lg w-full rounded-3xl p-6 sm:p-8 border border-surface-200 dark:border-surface-800 shadow-2xl relative">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-surface-400 hover:text-surface-900 dark:hover:text-white text-xl"
        >
          ✕
        </button>

        {confirmed ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 rounded-full bg-accent-500/20 text-accent-500 text-3xl flex items-center justify-center mx-auto animate-bounce">
              🎉
            </div>
            <h3 className="text-2xl font-bold text-surface-900 dark:text-white">Investment Confirmed!</h3>
            <p className="text-surface-500 text-sm">
              Your pledge of <strong>${pledgeAmount}</strong> for <em>{loan.title}</em> is safely placed in Escrow.
            </p>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400">
                P2P Capital Deployment
              </span>
              <h2 className="text-xl font-bold text-surface-900 dark:text-white mt-1">
                Fund Micro-Loan: {loan.borrower}
              </h2>
              <p className="text-xs text-surface-500 mt-1 line-clamp-1">{loan.title}</p>
            </div>

            {/* Loan Card Summary Banner */}
            <div className="p-4 rounded-2xl bg-surface-100/80 dark:bg-surface-800/80 border border-surface-200 dark:border-surface-700 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-[10px] text-surface-400 font-semibold uppercase">Fixed APY</div>
                <div className="text-sm font-extrabold text-accent-600 dark:text-accent-400">{loan.interestRate}%</div>
              </div>
              <div>
                <div className="text-[10px] text-surface-400 font-semibold uppercase">Tenure</div>
                <div className="text-sm font-extrabold text-surface-900 dark:text-white">{loan.tenureMonths} mos</div>
              </div>
              <div>
                <div className="text-[10px] text-surface-400 font-semibold uppercase">Risk Score</div>
                <div className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">Grade {loan.riskGrade}</div>
              </div>
            </div>

            {/* Investment Input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-surface-600 dark:text-surface-300">
                  Select Investment Amount
                </label>
                <span className="text-lg font-bold font-mono text-accent-600 dark:text-accent-400">
                  ${pledgeAmount}
                </span>
              </div>

              <input
                type="range"
                min="25"
                max={Math.max(25, maxInvestable)}
                step="25"
                value={pledgeAmount}
                onChange={(e) => setPledgeAmount(Number(e.target.value))}
                className="w-full h-2.5 bg-surface-200 dark:bg-surface-700 rounded-lg appearance-none cursor-pointer accent-accent-500"
              />
              <div className="flex justify-between text-[11px] text-surface-400 font-mono mt-1">
                <span>Min: $25</span>
                <span>Max Available: ${maxInvestable.toLocaleString()}</span>
              </div>
            </div>

            {/* Projected Returns */}
            <div className="p-4 rounded-2xl bg-accent-500/10 border border-accent-500/20 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-surface-600 dark:text-surface-300">Pledged Principal:</span>
                <span className="font-bold font-mono text-surface-900 dark:text-white">${pledgeAmount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-600 dark:text-surface-300">Projected Total Interest:</span>
                <span className="font-bold font-mono text-accent-600 dark:text-accent-400">+${(totalPayout - pledgeAmount).toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-accent-500/20 text-sm">
                <span className="font-bold text-surface-900 dark:text-white">Estimated Total Return:</span>
                <span className="font-extrabold font-mono text-accent-600 dark:text-accent-400">${totalPayout.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-400 hover:to-accent-500 text-white font-semibold text-sm shadow-glow transition-all"
            >
              Confirm & Deposit Funds →
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
