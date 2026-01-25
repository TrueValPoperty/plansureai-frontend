# FinanceReady

Lender readiness assessment for UK property developers.

**Live:** https://financeready.co

## Stack
- Frontend: Vite + React (Vercel)
- Backend: Python + Flask (Railway)
- Engine: plansureai-lender-readiness

## What it does
10-minute form → get lender-readiness verdict before approaching banks.

## Architecture overview
Three-repo setup with a shared evaluation engine:
- plansureai-risk-web: Planning risk assessment (Next.js, plansureai.com)
- plansureai-lender-readiness: Shared TypeScript rules engine
- plansureai-frontend: FinanceReady lender assessment (this repo)
