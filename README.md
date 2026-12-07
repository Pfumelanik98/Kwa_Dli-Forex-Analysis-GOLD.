# Kwa_Dli Forex Analysis GOLD

A clean React and Django application for educational XAUUSD (Gold) market analysis.

## Current foundation

- **Frontend:** React 19 + Vite 7
- **Backend:** Django 5.2 + Django REST Framework
- **Database:** PostgreSQL through `DATABASE_URL`; SQLite fallback for initial local setup
- **API health check:** `GET /api/v1/health/`

## Project scope

- XAUUSD only.
- Analysis timeframes: M5, M15, H1 and H4.
- Planned signal recognition: chart patterns and technical indicators.
- Planned confirmation: multi-timeframe analysis.
- Intended operating mode: analysis and paper simulation only.

## Operating boundaries

- No live broker connection or real-money order execution.
- A signal or confluence score is not a guarantee or probability of profit.
- Missing, stale or invalid market data must be clearly identified.
- Signal results must include rationale, timeframe context, invalidation and expiry.
- Do not commit credentials, secrets, local databases or real `.env` files.

## Repository structure

```
backend/   Django API and backend tests
frontend/  React dashboard and frontend tests
docs/      Architecture and development plan
```

## Local setup

### Backend

```bash
cd backend
python -m venv .venv
# Windows PowerShell: .venv\\Scripts\\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
copy .env.example .env
python manage.py migrate
python manage.py test
python manage.py runserver
```

For PostgreSQL, create a database and set `DATABASE_URL` in `backend/.env`. If it is omitted, the scaffold uses SQLite for local bootstrapping only.

### Frontend

In a second terminal:

```bash
cd frontend
npm install
copy .env.example .env
npm run test
npm run build
npm run dev
```

The frontend development server normally runs at `http://127.0.0.1:5173`; the backend runs at `http://127.0.0.1:8000`.

## Development milestones

1. Foundation and baseline tests.
2. Validated market-data contracts and provider boundary.
3. Pattern/indicator signal engine with multi-timeframe confirmation.
4. Dashboard signal presentation and simple notifications.
5. Paper simulation, historical evaluation and release review.

See [Architecture](docs/ARCHITECTURE.md) and [Development Plan](docs/DEVELOPMENT_PLAN.md).
