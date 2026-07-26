import mongoose from 'mongoose';
import { KYC_STATUS } from '../config/constants.js';

const kycSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  documentType: { type: String, enum: ['aadhaar', 'passport', 'drivers_license', 'voter_id', 'pan_card'], required: true },
  documentNumber: { type: String, required: true, trim: true },
  documentFront: { type: String, required: true },
  documentBack: { type: String },
  selfie: { type: String },
  fullName: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  address: { 
    street: { type: String }, 
    city: { type: String }, 
    state: { type: String }, 
    pincode: { type: String }, 
    country: { type: String, default: 'India' } 
  },
  status: { type: String, enum: Object.values(KYC_STATUS), default: 'submitted' },
  rejectionReason: { type: String },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  reviewedAt: { type: Date },
  submittedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

kycSchema.index({ userId: 1 }, { unique: true });
kycSchema.index({ status: 1 });

export default mongoose.model('KYC', kycSchema);
