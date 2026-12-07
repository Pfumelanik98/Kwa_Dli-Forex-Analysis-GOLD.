# Testing Guide

## Backend
From the `backend/` directory, activate the virtual environment, install `requirements.txt`, then run:

```bash
python manage.py check
python manage.py test
```

The health endpoint test verifies that `GET /api/v1/health/` returns HTTP 200 and a basic service status.

## Frontend
From the `frontend/` directory:

```bash
npm install
npm test
npm run build
```

The initial UI test checks that the dashboard renders the XAUUSD workspace and the manual-analysis boundary.

## Verification rule
Run both test suites and the frontend production build before marking a phase complete. Record any environment-dependent checks that could not be run.
