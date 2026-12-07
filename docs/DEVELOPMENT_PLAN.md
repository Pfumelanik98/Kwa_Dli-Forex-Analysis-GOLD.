# Development Plan

## Phase 1 — Foundation
- [x] Initialize repository documentation and ignore rules.
- [ ] Add Django/DRF backend scaffold and health endpoint.
- [ ] Add React/Vite frontend shell.
- [ ] Configure PostgreSQL through environment variables.
- [ ] Add baseline backend and frontend tests.
- [ ] Document local setup and verify both applications.

## Phase 2 — Market-data foundation
- Define candle data contracts and validation.
- Add a controlled market-data provider interface.
- Handle missing, stale, duplicate and malformed candles.
- Add tests for supported XAUUSD timeframes: M5, M15, H1 and H4.

## Phase 3 — Signal engine
- Define versioned pattern and indicator rules.
- Add multi-timeframe confirmation.
- Return transparent explanations, invalidation and expiry.
- Prevent duplicate signals and suppress signals on inadequate data.
- Validate with deterministic fixtures before any UI integration.

## Phase 4 — Analysis dashboard
- Show market-data status and timeframe context.
- Present signal rationale and status clearly.
- Add a simple in-app notification for newly detected analysis signals.
- Keep chart review manual.

## Phase 5 — Paper simulation and evaluation
- Add paper-only trade records and journal.
- Add historical evaluation with realistic data-quality assumptions.
- Report limitations and avoid presenting backtest results as guarantees.

## Delivery rule
Each phase should have tests, documentation and a reviewable Git commit. Do not begin the signal engine until the foundation is reviewed and working.
