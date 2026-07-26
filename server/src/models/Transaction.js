import mongoose from 'mongoose';
import { TRANSACTION_TYPE, TRANSACTION_STATUS } from '../config/constants.js';

const transactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  type: { type: String, enum: Object.values(TRANSACTION_TYPE), required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: Object.values(TRANSACTION_STATUS), default: 'pending' },
  description: { type: String },
  reference: { type: String },
  referenceModel: { type: String, enum: ['LoanRequest', 'FundedLoan', 'Repayment'] },
  stripePaymentId: { type: String },
  stripeTransferId: { type: String },
  metadata: { type: mongoose.Schema.Types.Mixed },
  processedAt: { type: Date }
}, {
  timestamps: true
});

transactionSchema.index({ userId: 1, createdAt: -1 });
transactionSchema.index({ type: 1 });
transactionSchema.index({ status: 1 });
transactionSchema.index({ stripePaymentId: 1 });

export default mongoose.model('Transaction', transactionSchema);
