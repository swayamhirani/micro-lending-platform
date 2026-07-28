# MicroLend — Peer-to-Peer Micro-Lending Platform

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8-47A248?logo=mongodb)](https://www.mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A modern, full-stack MERN application enabling peer-to-peer micro-lending. Borrowers can request micro-loans and lenders can invest in those loans, earning competitive fixed returns.

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, Vite 6, Tailwind CSS 3, Framer Motion |
| **Backend** | Node.js 18+, Express 4, Mongoose 8 |
| **Database** | MongoDB with compound indexes & TTL |
| **Security** | JWT (access + refresh), Helmet, CORS, Rate Limiting, Bcrypt |
| **Payments** | Stripe Connect (planned) |
| **Logging** | Winston with daily rotate file |
| **Email** | Nodemailer with SMTP (planned) |

## Project Structure

```
micro-lending-platform/
├── client/                          # React 19 + Vite Frontend
│   ├── src/
│   │   ├── components/              # UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── LoanCalculator.jsx
│   │   │   ├── LoanMarketplace.jsx
│   │   │   ├── BorrowerDashboard.jsx
│   │   │   ├── LenderDashboard.jsx
│   │   │   ├── ApplyLoanModal.jsx
│   │   │   └── InvestModal.jsx
│   │   ├── styles/
│   │   │   └── index.css            # Global styles + design system
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── server/                          # Node.js + Express Backend
│   ├── src/
│   │   ├── config/
│   │   │   ├── constants.js         # App-wide enums & limits
│   │   │   ├── db.js                # MongoDB connection
│   │   │   └── env.js               # Joi-validated env config
│   │   ├── middleware/
│   │   │   ├── errorHandler.js      # Central error handling
│   │   │   └── rateLimiter.js       # Rate limiters (general, auth, payment, API)
│   │   ├── models/                  # Mongoose schemas (9 models)
│   │   │   ├── User.js
│   │   │   ├── KYC.js
│   │   │   ├── LoanRequest.js
│   │   │   ├── FundedLoan.js
│   │   │   ├── Transaction.js
│   │   │   ├── Repayment.js
│   │   │   ├── Notification.js
│   │   │   ├── RefreshToken.js
│   │   │   └── AuditLog.js
│   │   ├── utils/
│   │   │   ├── ApiError.js          # Custom error class with factory methods
│   │   │   ├── ApiResponse.js       # Standardized API response class
│   │   │   ├── emiCalculator.js     # EMI & amortization math
│   │   │   ├── logger.js            # Winston logger config
│   │   │   └── tokenUtils.js        # JWT & crypto token utilities
│   │   └── app.js                   # Express app with middleware stack
│   ├── server.js                    # Entry point with graceful shutdown
│   ├── .env.example                 # Environment variable template
│   └── package.json
│
├── docs/
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- **Node.js** 18.11 or higher
- **MongoDB** 6+ (local or Atlas)
- **npm** 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/micro-lending-platform.git
cd micro-lending-platform

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Environment Setup

```bash
# From the server directory
cp .env.example .env
```

Edit `server/.env` with your configuration:

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGO_URI` | ✅ | MongoDB connection string |
| `JWT_SECRET` | ✅ | Secret key for JWT signing (use a strong random string) |
| `PORT` | ❌ | Server port (default: 5000) |
| `CLIENT_URL` | ❌ | Frontend URL for CORS (default: http://localhost:5173) |
| `SMTP_HOST` | ❌ | Email server host |
| `SMTP_PORT` | ❌ | Email server port |
| `SMTP_USER` | ❌ | Email server username |
| `SMTP_PASS` | ❌ | Email server password |
| `STRIPE_SECRET_KEY` | ❌ | Stripe API secret key |
| `STRIPE_PUBLISHABLE_KEY` | ❌ | Stripe publishable key |
| `STRIPE_WEBHOOK_SECRET` | ❌ | Stripe webhook signing secret |

### Running the Application

```bash
# Terminal 1 — Start the backend server
cd server
npm run dev

# Terminal 2 — Start the frontend
cd client
npm run dev
```

- **Backend API**: http://localhost:5000
- **Frontend**: http://localhost:5173
- **Health Check**: http://localhost:5000/api/health

## API Overview

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Server health check |
| `/api/auth/*` | POST | Authentication (planned) |
| `/api/loans/*` | GET/POST | Loan management (planned) |
| `/api/investments/*` | GET/POST | Investment management (planned) |
| `/api/repayments/*` | GET/POST | Repayment tracking (planned) |
| `/api/stripe/webhook` | POST | Stripe webhook handler (planned) |

## Database Models

| Model | Collection | Purpose |
|-------|------------|------------------|
| User | users | User accounts with roles (borrower/lender/admin) |
| KYC | kycs | Know Your Customer verification documents |
| LoanRequest | loanrequests | Loan applications with funding progress tracking |
| FundedLoan | fundedloans | Individual lender investments in loans |
| Transaction | transactions | Financial transaction ledger |
| Repayment | repayments | EMI installment schedule and payment tracking |
| Notification | notifications | In-app notification system |
| RefreshToken | refreshtokens | JWT refresh token rotation with TTL auto-cleanup |
| AuditLog | auditlogs | System activity and change audit trail |

## Security Features

- **Helmet** — Secure HTTP headers with custom CSP for Stripe
- **CORS** — Configurable origin with credentials support
- **Rate Limiting** — Tiered rate limits (general/auth/payment/API)
- **Mongo Sanitize** — NoSQL injection prevention
- **Bcrypt** — Password hashing with salt rounds of 12
- **JWT** — Access token + refresh token rotation
- **Input Validation** — Joi schema validation for environment variables

## License

This project is licensed under the MIT License.
