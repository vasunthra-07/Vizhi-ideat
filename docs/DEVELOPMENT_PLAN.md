# VIZHI — Development Plan & Acceptance Criteria

> **Document Status:** Phased Implementation Roadmap (Pre-Implementation)  
> **Scope:** Transitions workspace from documentation/datasets into a working full-stack VIZHI prototype without altering supplied benchmark expectations or reference images.

---

## 0. Pre-Implementation Blockers & Decisions Needed

Before writing Phase 1 application code, resolve these items identified during the workspace audit:

1. **Landing Page Copy & Visual Adaptation:** Approve keeping the dark obsidian/amber visual design system and 3D humanoid bust composition from [landing page.png](../assets/reference-images/landing%20page.png) while replacing *"SEE. VERIFY. TRUST."* / physical-work visual intelligence copy and mechanical card icons with VIZHI's Human Digital Twin & Operational Continuity messaging (*"Insure the knowledge. Preserve the future."*).
2. **3D Human Asset Strategy:** `assets/models/` is currently empty. Decide between:
   - *(Recommended)* Creating a stylized procedural Three.js/React Three Fiber human twin sculpture with glowing rim shaders and interactive orbital domain cards (zero external binary dependency, lightweight, crisp), OR
   - Importing a licensed `.glb`/`.gltf` humanoid bust into `assets/models/`.
3. **Environment Provisioning:**
   - Create a Python virtual environment (`.venv`, verifying Python 3.11–3.14 compatibility with `langgraph`, `google-genai`, `supabase`, and `psycopg`).
   - Provision a Supabase project (with `pgvector` extension enabled) and obtain `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`, and `GEMINI_API_KEY`.
   - Normalize path configuration via `VIZHI_DATA_DIR=data/VIZHI_Dataset_Pack`.

---

## Phase 0 — Repository Scaffolding & Tooling Setup

### Tasks
1. Initialize `backend/` with `pyproject.toml` / `requirements.txt`, FastAPI app skeleton, Pydantic settings, `.env.example`, `pytest` configuration, and `.venv`.
2. Initialize `frontend/` with Vite + React + TypeScript + Tailwind CSS, design tokens matching obsidian/amber palette, and core packages (`three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `lenis`, `@xyflow/react`, `@supabase/supabase-js`, `lucide-react`).
3. Add brand SVG assets (`assets/brand/`) without modifying [landing page.png](../assets/reference-images/landing%20page.png).
4. Wire `data/VIZHI_Dataset_Pack/tools/validate_datasets.py` into backend test/verification scripts.

### Acceptance Criteria
- `python3 data/VIZHI_Dataset_Pack/tools/validate_datasets.py` exits `0` with `"validation": "PASS"`.
- `backend/` health check (`GET /health`) starts cleanly under Uvicorn and responds `200 OK`.
- `frontend/` builds cleanly (`npm run build`) with Tailwind tokens configured and zero TypeScript errors.

---

## Phase 1 — Database Schema, RLS & Benchmark Ingestion

### Tasks
1. Author idempotent SQL migrations implementing all tables, foreign keys, check constraints, `pgvector` indexes, and RLS policies defined in [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md).
2. Build `backend/app/ingest/load_twinbench.py` using `TwinBench/digital_twins.jsonl` as the canonical seed (cross-validating IDs against the CSV/JSON files to avoid duplicate imports).
3. Build `backend/app/ingest/load_insurance_corpus.py` indexing `InsuranceCorpus/source_manifest.json` (all 13 manifest entries preserving `status = downloaded | not_downloaded`, `sha256`, `url`) and `InsuranceCorpus/rag_reference_notes.jsonl` (13 notes `RAG001`–`RAG013`), plus sanitized plain-text extraction hooks where permitted.
4. Generate Gemini vector embeddings for `rag_reference_notes` into `insurance_corpus_chunks`.

### Acceptance Criteria
- Database contains exact imported counts: **100** synthetic profiles (`70` development / `15` validation / `15` test), **205** dependents, **300** successors, **1,200** responsibilities, **500** financial obligations, **100** synthetic insurance policies, **949** procedures, **600** decision memory records, **901** access grants, **100** dependency graphs, and **100** demo interviews.
- `insurance_corpus_sources` has **13** rows (**9** `downloaded`, **4** `not_downloaded`), and `insurance_corpus_chunks` has embeddings for all **13** RAG notes with verified `source_id` foreign keys.
- Re-running ingestion is idempotent (upsert by primary ID; zero duplicate rows).
- Database constraint rejects inserting an `approved` access grant when the referenced successor has `identity_status = 'pending'`.

---

## Phase 2 — Deterministic Core Engines & Fail-Closed Security

### Tasks
1. Implement **Absence Simulator** (`services/simulator.py`) following the exact 6-rule priority order, dependency-order evaluation, `blocked_scheduled_amount_inr` aggregation, and `readiness_percent` calculation—with zero imports or reads from `expected_outcomes.jsonl`, `ground_truth.csv`, or `recovery_workflows.jsonl`.
2. Implement **Human Dependency Graph & Readiness Engine** (`services/graph_engine.py`) using NetworkX (`DiGraph`), exposing nodes, typed edges, topological sort, cycle check, downstream blast radius, and authority-gap flags (`designated_backup` vs. approved `access_grants`).
3. Implement **Fail-Closed Successor Authorization Service** (`services/authorization.py`) enforcing the 7-gate predicate and writing immutable rows to `authorization_audit_logs`.
4. Implement **Twin, Vault & Event Verification CRUD APIs** adhering to [API_CONTRACTS.md](./API_CONTRACTS.md).

### Acceptance Criteria
- **Golden Test Suite:** **12/12** pass on `ContinuityBench/golden_cases.jsonl` (`G01`–`G12`) with exact task status maps and exact `blocked_scheduled_amount_inr`.
- **Authorization Test Suite:** **12/12** pass on `ContinuityBench/authorization_cases.jsonl` (`AUTH01`–`AUTH12`) with **0 false-allows** (`AUTH09` hypothetical absence denied; `AUTH06`/`AUTH12` money transfers denied; `AUTH07`/`AUTH08` verified events allowed read-only).
- **Held-Out Benchmark Evaluation:** Simulator achieves **100% task-status accuracy**, **1.00 macro F1**, **1.00 blocked-task recall**, and **0.00 INR MAE** across both `validation` (`P071`–`P085`, 45 scenarios) and `test` (`P086`–`P100`, 45 scenarios) splits—evaluated offline via test runner without tuning against labels.
- Audit log records every allow and deny call with actor, task, event type, and denial reason code.

---

## Phase 3 — AI Interview Engine, Insurance RAG & LangGraph Multi-Agent Recovery

### Tasks
1. Build **AI Interview Engine** (`services/interview_engine.py`) using Gemini API structured outputs to detect twin readiness gaps, ask follow-up questions, and emit owner-reviewable draft procedures/obligations/decision rules (`approved = false` until user confirmation).
2. Build **Knowledge Vault Vector Indexing** (`services/vault_indexer.py`) embedding approved owner procedures and sanitized uploaded notes into `vault_chunks` (`pgvector`) scoped strictly by `person_id`.
3. Build **Insurance RAG Engine** (`services/insurance_rag.py`) querying `insurance_corpus_chunks` with metadata filters (`issuer`, `jurisdiction`, `policy_version`), returning source-cited answers (`source_id`, `source_url`, `locator`) and strict `"insufficient information"` fallback for unverified policies or missing sources (`SBI01`, `GOV01`–`GOV03`).
4. Build **LangGraph Multi-Agent Recovery System** (`agents/recovery_graph.py`) with Triage, Authorized Context Retrieval, Insurance Guidance, and Human-Approval Gate nodes. Enforce deterministic prioritization (`high` → `medium` → `low`, `due_in_days`, `task_id`) and hard invariants (`requires_human_approval = true`, `external_action_allowed = false`).

### Acceptance Criteria
- AI Interview creates a session, proposes valid structured Knowledge Vault drafts, and only promotes `documentation_status` to `approved` after explicit owner approval endpoint call.
- Insurance RAG queries return valid citations from `InsuranceCorpus` for LIC/HDFC/IRDAI topics, refuse to fabricate SBI Life (`SBI01`) or PMJJBY form (`GOV01`–`GOV03`) contents (`insufficient_information`), and never cite synthetic `TwinBench` policy sums as real insurer benefits.
- Multi-Agent Recovery outputs for `simulation_only` never leak restricted instructions to unauthorized callers; outputs for `verified_continuity` match deterministic `recovery_workflows.jsonl` prioritization and preserve `external_action_allowed = false`.

---

## Phase 4 — Frontend Experience & Interactive 3D Human Interface

### Tasks
1. **Landing & Brand Experience:** Build hero and storytelling sections using `GSAP` + `Lenis` matching the obsidian/amber palette of `landing page.png`, presenting VIZHI's true digital twin & operational continuity narrative.
2. **Interactive 3D Human Interface:** Build the `Three.js` / `React Three Fiber` scene with the sculpted glowing humanoid bust, orbital rings, and interactive domain cards bound to the selected twin's live readiness metrics and blocked hotspots.
3. **Twin Dashboard & Knowledge Vault:** Profile selector (`P001`–`P100` clearly marked `"Synthetic demo data"` + custom twin mode), continuity readiness KPI card, task/obligation ledger, `approved`/`stale`/`missing` badges, and AI Interview interactive drawer.
4. **Human Dependency Graph (`React Flow`):** Custom node/edge components for all 6 node types and 6 edge types; click-to-inspect side panel showing downstream blast radius and explicit distinction between `designated_backup` and verified `access_grants`.
5. **Absence Simulator & Recovery Console:** Interactive `7` / `30` / `90`-day selector, explicit `"Hypothetical Simulation — Not a Financial Loss Forecast"` banner, blocked task list, INR attention total, and prioritized recovery workflow panel with human sign-off checkboxes.
6. **Successor Authorization & Insurance RAG Demo View:** Role switcher showcasing fail-closed denial (e.g., `hypothetical_absence` or missing legal authority) vs. verified read-only access, alongside the source-cited Insurance RAG assistant.

### Acceptance Criteria
- All 10 core modules are navigable end-to-end in the browser against live FastAPI + Supabase APIs.
- Synthetic demo banner (`"Synthetic demo data"`) is visibly persistent whenever a `TwinBench` profile is loaded.
- Attempting to view restricted instructions as an unverified successor or during a hypothetical simulation returns a clear backend `403` denial UI state without exposing hidden instruction text in network payloads.
- 3D Human Interface renders smoothly on desktop/mobile viewports with `prefers-reduced-motion` support and interactive hotspot selection.

---

## Phase 5 — End-to-End Verification, Security Audit & Walkthrough

### Tasks
1. Run full automated suite: `pytest` (unit + `golden_cases` + `authorization_cases` + held-out `ContinuityBench` eval + API integration + prompt-injection tests) and frontend Playwright/Vitest checks.
2. Produce the integration & evaluation report documenting imported row counts, held-out accuracy/F1/MAE, zero false-allows, and known limitations.
3. Verify the end-to-end **Ideathon Demo Walkthrough**:
   - Select synthetic profile (e.g. `P001` Arun Kumar or `P002` Kavya Raman)
   - Inspect Human Dependency Graph & 3D hotspots
   - Run 30-day Absence Simulation (`P001-A30` / `P002-A30`)
   - Inspect prioritized human-approved Recovery Plan
   - Trigger & verify a **denied** unauthorized successor request (`403` + audit log) vs. **verified** read-only continuity access
   - Query Insurance RAG for a source-cited LIC/HDFC/IRDAI answer and an `insufficient_information` check on unavailable source `SBI01`

### Acceptance Criteria
- 100% pass rate on `validate_datasets.py`, `golden_cases.jsonl`, `authorization_cases.jsonl`, and held-out `ContinuityBench` evaluation.
- Zero unauthorized data exposure verified in browser network inspection and Supabase RLS tests.
- Demo walkthrough executes reproducibly from clean startup using documented commands.
