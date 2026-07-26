import mongoose from 'mongoose';
import { LOAN_LIMITS, LOAN_PURPOSES, LOAN_STATUS, RISK_GRADES } from '../config/constants.js';

const loanRequestSchema = new mongoose.Schema({
  borrowerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 100 },
  amount: { type: Number, required: true, min: LOAN_LIMITS.MIN_AMOUNT, max: LOAN_LIMITS.MAX_AMOUNT },
  fundedAmount: { type: Number, default: 0, min: 0 },
  interestRate: { type: Number, required: true, min: LOAN_LIMITS.MIN_INTEREST, max: LOAN_LIMITS.MAX_INTEREST },
  purpose: { type: String, enum: LOAN_PURPOSES, required: true },
  description: { type: String, required: true, maxlength: 1000 },
  duration: { type: Number, required: true, min: LOAN_LIMITS.MIN_DURATION, max: LOAN_LIMITS.MAX_DURATION },
  monthlyEMI: { type: Number },
  totalRepayment: { type: Number },
  totalInterest: { type: Number },
  status: { type: String, enum: Object.values(LOAN_STATUS), default: 'pending' },
  riskGrade: { type: String, enum: RISK_GRADES, default: 'C' },
  fundingDeadline: { type: Date },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  approvedAt: { type: Date },
  rejectionReason: { type: String },
  disbursedAt: { type: Date },
  completedAt: { type: Date }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

loanRequestSchema.virtual('fundingProgress').get(function() {
  return this.amount > 0 ? (this.fundedAmount / this.amount) * 100 : 0;
});

loanRequestSchema.virtual('remainingAmount').get(function() {
  return this.amount - this.fundedAmount;
});

loanRequestSchema.index({ borrowerId: 1 });
loanRequestSchema.index({ status: 1 });
loanRequestSchema.index({ riskGrade: 1 });
loanRequestSchema.index({ createdAt: -1 });
loanRequestSchema.index({ purpose: 1 });

export default mongoose.model('LoanRequest', loanRequestSchema);
