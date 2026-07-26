import mongoose from 'mongoose';
import { REPAYMENT_STATUS } from '../config/constants.js';

const repaymentSchema = new mongoose.Schema({
  loanRequestId: { type: mongoose.Schema.Types.ObjectId, ref: 'LoanRequest', required: true, index: true },
  borrowerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  installmentNumber: { type: Number, required: true },
  amount: { type: Number, required: true },
  principalAmount: { type: Number, required: true },
  interestAmount: { type: Number, required: true },
  dueDate: { type: Date, required: true },
  paidDate: { type: Date },
  status: { type: String, enum: Object.values(REPAYMENT_STATUS), default: 'upcoming' },
  stripePaymentId: { type: String },
  lateFee: { type: Number, default: 0 },
  totalPaid: { type: Number, default: 0 }
}, {
  timestamps: true
});

repaymentSchema.index({ loanRequestId: 1, installmentNumber: 1 }, { unique: true });
repaymentSchema.index({ borrowerId: 1 });
repaymentSchema.index({ status: 1 });
repaymentSchema.index({ dueDate: 1 });

export default mongoose.model('Repayment', repaymentSchema);
