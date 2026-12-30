# CrypPay — Labs engineering audit (2026-12-30)

**Scope:** Sample payment progress; no real money or blockchain transactions.

**Classification:** Backend-independent demonstration UI: existing frontend uses local synthetic data; any separately supplied backend is a separate prototype.

## Audited baseline

Master commit: `14e222956e87633ce6e4b17bc4feedb1331e88c0`. Isolated branch only; no deployment or visibility changes.

## Changes

Added a clearly visible demo notice; corrected missing frontend build/style configuration where needed.

Local service defaults: loopback host and limited local frontend CORS origins where applicable. This is **not** authentication or production hardening.

- Changed files (before this audit document): `code/main.jsx`, `code/index.html`, `code/package.json`, `code/tailwind.config.js`, `code/postcss.config.js`, `code/index.css`, `code/main.py`

## Reproduction

```sh
cd code
npm install
npm run build
npm run dev
```

Use sample data only. Do not submit credentials, private data or real transactions.

## Verification performed

- Frontend: PASS bundle 2 outputs; Tailwind CSS 17726 chars.
- Backend: PASS Python syntax.
- Frontend verification used in-memory esbuild 0.19.12 browser bundle and PostCSS/Tailwind 3.4.17 compile with shared installed React 18.2.0, React DOM 18.2.0, framer-motion 11.0.0, lucide-react 0.344.0, recharts 2.10.0 and axios 1.6.0 as applicable; installed versions may differ from existing package ranges. Exact fresh npm install, real browser interaction, responsive/device validation and production deployment were not performed.
- Python verification used in-memory `compile(source, "main.py", "exec")` and, where recorded, isolated FastAPI TestClient GET / with fake data; no external services or network calls. Python 3.12.16, FastAPI 0.141.1, Pydantic 2.13.4, httpx 0.28.1 (shared environment). Exact pinned requirements were not installed. Only syntax compiled; sensitive/simulated operation not exercised.

## Limitations and next work

No production authentication, privacy/security review, real integrations, live hardware, real benchmark, accessibility audit, sustained load test, compliance review, or user acceptance has been established. Original conceptual architecture/marketing and performance figures are not evidence of a working production product. Do not rely on this app for operational, clinical, financial, legal or safety-critical decisions. Existing APIs use mock state; avoid public exposure. 

### Supplemental Chromium UI smoke

Verified local automatic-JSX esbuild bundle and Tailwind CSS in Chromium through Playwright with all network requests blocked, 390×844 viewport. Fixed narrow-screen overflow via scoped responsive layouts and wrapping; no new clipping or hidden content. Rendered demo notice and content, zero unhandled page errors, no horizontal document overflow, no out-of-viewport offending elements, zero blocked network requests. This is an initial render smoke test, not exhaustive interaction, device or production validation.
