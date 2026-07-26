import mongoose from 'mongoose';

const refreshTokenSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  token: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  createdByIp: { type: String },
  revokedAt: { type: Date },
  revokedByIp: { type: String },
  replacedByToken: { type: String }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

refreshTokenSchema.virtual('isExpired').get(function() {
  return this.expiresAt < Date.now();
});

refreshTokenSchema.virtual('isRevoked').get(function() {
  return !!this.revokedAt;
});

refreshTokenSchema.virtual('isActive').get(function() {
  return !this.isExpired && !this.isRevoked;
});

refreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
refreshTokenSchema.index({ userId: 1 });

export default mongoose.model('RefreshToken', refreshTokenSchema);
