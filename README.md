# Kwa_Dli Forex Analysis GOLD

A fresh, GitHub-tracked application for educational XAUUSD (Gold) market analysis.

## Project goals

- Analyse XAUUSD across M5, M15, H1 and H4 timeframes.
- Identify chart patterns and technical-indicator confluence.
- Confirm setups across multiple timeframes.
- Present transparent analysis, signal rationale and invalidation conditions.
- Support manual review and paper simulation only.

## Planned technology

- **Frontend:** React
- **Backend:** Django REST Framework
- **Database:** PostgreSQL
- **Version control:** Git and GitHub

Technology versions and deployment choices will be documented before implementation.

## Operating boundaries

- Analysis and paper simulation only; no live broker connection or real-money order execution.
- A signal or confluence score is not a guarantee or probability of profit.
- Missing, stale or invalid market data must be clearly identified.
- No signal should be presented as actionable without its rationale, timeframe context and invalidation conditions.

## Initial development milestones

1. **Foundation:** repository rules, project structure, environment configuration and development documentation.
2. **Backend foundation:** Django project, API structure, configuration and automated tests.
3. **Market-data layer:** validated XAUUSD candle data and timeframe handling.
4. **Signal analysis:** pattern and indicator recognition with multi-timeframe confirmation.
5. **Frontend:** dashboard, chart context, signal details and simple notifications.
6. **Quality and release:** security review, tests, documentation and deployment preparation.

## Development principles

- Build from a clean codebase.
- Keep frontend, backend and configuration clearly separated.
- Never commit secrets, credentials, local databases or environment files.
- Add automated tests for important behavior.
- Preserve clear documentation of signal logic and changes.

## Project status

**Status:** Initial repository setup. Application code has not yet been added.
