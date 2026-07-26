export const USER_ROLES = {
  BORROWER: 'borrower',
  LENDER: 'lender',
  ADMIN: 'admin'
};

export const LOAN_STATUS = {
  DRAFT: 'draft',
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  FUNDING: 'funding',
  FUNDED: 'funded',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  DEFAULTED: 'defaulted',
  CANCELLED: 'cancelled'
};

export const REPAYMENT_STATUS = {
  UPCOMING: 'upcoming',
  DUE: 'due',
  PAID: 'paid',
  OVERDUE: 'overdue',
  DEFAULTED: 'defaulted'
};

export const TRANSACTION_TYPE = {
  INVESTMENT: 'investment',
  REPAYMENT: 'repayment',
  REFUND: 'refund',
  WITHDRAWAL: 'withdrawal',
  FEE: 'fee',
  DISBURSEMENT: 'disbursement'
};

export const TRANSACTION_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed'
};

export const KYC_STATUS = {
  PENDING: 'pending',
  SUBMITTED: 'submitted',
  APPROVED: 'approved',
  REJECTED: 'rejected'
};

export const NOTIFICATION_TYPE = {
  LOAN_FUNDED: 'loan_funded',
  LOAN_APPROVED: 'loan_approved',
  LOAN_REJECTED: 'loan_rejected',
  REPAYMENT_DUE: 'repayment_due',
  REPAYMENT_SUCCESS: 'repayment_success',
  REPAYMENT_FAILED: 'repayment_failed',
  INVESTMENT_SUCCESS: 'investment_success',
  KYC_APPROVED: 'kyc_approved',
  KYC_REJECTED: 'kyc_rejected',
  WELCOME: 'welcome'
};

export const RISK_GRADES = ['A', 'B', 'C', 'D', 'E', 'F'];

export const LOAN_PURPOSES = [
  'education',
  'medical',
  'business',
  'personal',
  'home_improvement',
  'debt_consolidation',
  'travel',
  'wedding',
  'other'
];

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100
};

export const LOAN_LIMITS = {
  MIN_AMOUNT: 1000,
  MAX_AMOUNT: 500000,
  MIN_DURATION: 3,
  MAX_DURATION: 36,
  MIN_INTEREST: 5,
  MAX_INTEREST: 36
};
