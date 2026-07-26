import mongoose from 'mongoose';

const fundedLoanSchema = new mongoose.Schema({
  loanRequestId: { type: mongoose.Schema.Types.ObjectId, ref: 'LoanRequest', required: true, index: true },
  lenderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  amount: { type: Number, required: true, min: 100 },
  expectedReturn: { type: Number, required: true },
  interestEarned: { type: Number, default: 0 },
  status: { type: String, enum: ['active', 'completed', 'defaulted'], default: 'active' },
  stripePaymentIntentId: { type: String },
  fundedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

fundedLoanSchema.index({ loanRequestId: 1, lenderId: 1 });
fundedLoanSchema.index({ lenderId: 1 });
fundedLoanSchema.index({ status: 1 });

export default mongoose.model('FundedLoan', fundedLoanSchema);
