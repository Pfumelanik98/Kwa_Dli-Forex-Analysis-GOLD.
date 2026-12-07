# Architecture

## Product boundary
Kwa_Dli Forex Analysis GOLD is an educational XAUUSD market-analysis application. The initial release supports analysis and paper simulation only. It must not connect to a broker, place live orders, or imply that a signal guarantees an outcome.

## Stack
- Frontend: React, Vite, JavaScript.
- Backend: Python, Django, Django REST Framework.
- Database: PostgreSQL for normal development and deployment.
- Configuration: environment variables; secrets remain outside Git.

## Initial shape
```
frontend/   React application and UI tests
backend/    Django project, API and backend tests
docs/       architecture, milestones and testing notes
```

## Planned signal-analysis boundary
The signal engine is a later milestone. Its intended input is validated XAUUSD candle data for M5, M15, H1 and H4. Recognition may combine chart patterns and indicators; confirmation is multi-timeframe. Missing, stale, malformed or insufficient market data must result in no signal.

Signal outputs must explain the observed conditions, timeframe alignment, invalidation conditions and expiry. Any confluence score is a heuristic ranking aid, never a probability of profit or a performance guarantee.

## API principles
- Version routes under `/api/v1/`.
- Keep business logic out of views.
- Validate and timestamp market data.
- Do not expose credentials or secrets.
- Add authentication before user-specific or write operations.
- Health checks disclose only basic service availability.

## Future domain concepts
Potential later models include MarketCandle, StrategyVersion, SignalSnapshot, SimulationTrade, RiskAssessment and TradingJournal. Add them only when their requirements and tests are defined.
