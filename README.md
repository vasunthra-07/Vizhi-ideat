# VIZHI — AI-Powered Human Digital Twin Platform

> **Insure the knowledge. Preserve the future.**  
> Operational digital twin, insurance-linked continuity, agentic recovery coordination, and fail-closed successor authorization.

---

## Project Status

- **Phase 1 (Completed):** Architecture & planning documentation in [`docs/`](./docs/).
- **Phase 2 (Current Foundation):** Workspace organization, isolated Python & React/Vite/TypeScript setups, health-check API, dataset validation, temporary connectivity verification screen, and local Git initialization.

---

## Workspace Structure

```text
.
├── assets/
│   ├── brand/                 # Reserved for brand SVG marks (pending Phase 3+)
│   ├── models/                # Reserved for 3D twin models (pending Phase 3+)
│   └── reference-images/      # Visual design reference (landing page.png)
├── backend/
│   ├── .venv/                 # Isolated Python virtual environment (gitignored)
│   ├── app/
│   │   ├── api/v1/            # Versioned FastAPI routes (/api/v1/health)
│   │   ├── agents/            # LangGraph multi-agent recovery & interviews
│   │   ├── core/              # Portable settings & environment configuration
│   │   ├── db/                # Supabase / PostgreSQL / pgvector integration
│   │   ├── models/            # Pydantic request/response schemas
│   │   ├── services/          # Twin, Vault, Graph, RAG & Authorization services
│   │   └── simulations/       # Deterministic absence simulation engine
│   ├── tests/                 # Automated pytest suite
│   ├── pyproject.toml
│   ├── requirements.txt
│   └── requirements-lock.txt
├── data/
│   ├── backups/               # Archive backup (VIZHI_Dataset_Pack_backup.zip)
│   └── VIZHI_Dataset_Pack/    # Flattened TwinBench, InsuranceCorpus & ContinuityBench
├── docs/                      # Architecture, DB, API, security & dataset docs
├── frontend/
│   ├── src/
│   │   ├── components/        # common, layout, twin3d, graph, simulator, vault, successor
│   │   ├── config/            # Vite environment configuration
│   │   ├── pages/             # Temporary connectivity check screen
│   │   ├── services/          # Typed API clients
│   │   └── types/             # TypeScript API contracts
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.ts
├── .env.example
└── .gitignore
```

---

## Prerequisites

- **Node.js** `>= 20` and **npm** `>= 10`
- **Python** `>= 3.10` and **pip**
- **Git**

*(No paid API keys, Gemini credits, or Supabase credentials are required to run the Phase 2 local foundation.)*

---

## Local Setup & Startup Instructions

### 1. Environment Configuration (Optional for Local Defaults)

Copy `.env.example` to `.env` if you want to customize ports or paths:

```bash
cp .env.example .env
```

All paths default portably relative to the repository root (`VIZHI_DATA_DIR=data/VIZHI_Dataset_Pack`).

### 2. Validate Datasets

```bash
python3 data/VIZHI_Dataset_Pack/tools/validate_datasets.py
```

### 3. Start the Backend API

```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

*(If port `8000` is already in use on your machine, start on port `8001` and launch the frontend with `VITE_API_BASE_URL=http://127.0.0.1:8001 npm run dev`.)*

- Root health check: `http://127.0.0.1:8000/health`
- Versioned health check: `http://127.0.0.1:8000/api/v1/health`
- Interactive OpenAPI docs: `http://127.0.0.1:8000/docs`

Run backend tests:

```bash
cd backend
.venv/bin/pytest -v
```

### 4. Start the Frontend App

In a second terminal:

```bash
cd frontend
npm run dev
```

- Frontend URL: `http://127.0.0.1:5173`

---

## Documentation Index

- [Project Requirements](./docs/PROJECT_REQUIREMENTS.md)
- [System Architecture](./docs/ARCHITECTURE.md)
- [Development Plan](./docs/DEVELOPMENT_PLAN.md)
- [Database Schema](./docs/DATABASE_SCHEMA.md)
- [API Contracts](./docs/API_CONTRACTS.md)
- [Security Requirements](./docs/SECURITY_REQUIREMENTS.md)
- [Dataset Integration](./docs/DATASET_INTEGRATION.md)
