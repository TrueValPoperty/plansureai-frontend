# PlanSureAI Frontend

React frontend for the PlanSureAI lender readiness assessment tool.

## Features

- **6-step form** collecting all required data:
  1. Site details
  2. Planning permission
  3. Land & title
  4. Technical pack
  5. Financial details
  6. Review & submit

- **Real-time validation**
  - LTV calculation displayed
  - Warning if LTV > 75%
  - Required fields marked

- **Results page** showing:
  - Verdict (PASS/GATING/FIXABLE/FATAL)
  - Confidence score
  - Blocking items with actions
  - Time & cost estimates
  - Data gaps

- **Responsive design** (mobile-friendly)
- **Print/download** verdict option

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## API Integration

The frontend expects a backend API at `/api/evaluate` that:

**Request:**
```json
POST /api/evaluate
{
  "site": { ... },
  "planning": { ... },
  "land": { ... },
  "technical": { ... },
  "financial": { ... }
}
```

**Response:**
```json
{
  "verdict": "GATING",
  "confidence": 78,
  "confidence_level": "MEDIUM",
  "summary": "You're blocked by 2 critical missing items.",
  "blocking_items": [ ... ],
  "data_gaps": [ ... ],
  "timestamp": "2026-01-20T21:30:00Z"
}
```

## Backend Setup Required

You need a backend that:

1. Imports the PlanSureAI engine
2. Accepts POST requests at `/api/evaluate`
3. Constructs `SiteInput` from request JSON
4. Calls `evaluate_to_dict(site_input)`
5. Returns the result

The included `server.py` implements this using Flask.

## Development

```bash
# Frontend runs on http://localhost:5173
npm run dev

# Backend should run on http://localhost:5000
python server.py
```

The frontend proxies `/api` requests to the backend automatically (configured in `vite.config.js`).

## Production Deployment

1. Build frontend: `npm run build` (creates `dist/` folder)
2. Deploy backend with engine
3. Serve frontend static files
4. Point frontend to production API endpoint

## Tech Stack

- React 18
- Vite (build tool)
- Tailwind CSS (styling)
- Native fetch API (no axios needed)
