# VIZHI — System Architecture

> **Document Status:** Architecture Blueprint (Pre-Implementation)  
> **Technology Stack:** React, TypeScript, Vite, Tailwind CSS, Three.js / React Three Fiber, GSAP, Lenis, React Flow, Python 3.10+, FastAPI, NetworkX, LangGraph, Gemini API, Supabase (Auth / PostgreSQL / Storage), `pgvector`.

---

## 1. Architectural Principles

1. **Deterministic Core, Agentic Edge:** Core continuity status evaluation (`simulate`), Readiness Score calculation, Dependency Graph metrics, and Successor Authorization are **100% deterministic code**—never delegated to probabilistic LLM reasoning.
2. **Fail-Closed Authorization Boundary:** No UI route, LangGraph tool, or 3D hotspot can read restricted Knowledge Vault records directly from Supabase without passing backend policy checks (`Successor Authorization Service` + PostgreSQL RLS).
3. **Strict Domain Isolation:**
   - **Synthetic Benchmark Partition (`synthetic = true`)** vs. **Live Policyholder Partition (`synthetic = false`)**.
   - **Hypothetical Simulation Mode (`simulation_only = true`)** vs. **Independently Verified Continuity Mode (`death` / `incapacity`)**.
   - **Public `InsuranceCorpus` Index** vs. **Private Twin Policies** (never blended).
4. **Human-in-the-Loop Governance:** LangGraph recovery agents synthesize checklists and cited guidance only; every action asserts `requires_human_approval = true` and `external_action_allowed = false`.

---

## 2. High-Level System Context

```mermaid
flowchart TB
    subgraph Client["Frontend SPA (React + TypeScript + Vite + Tailwind CSS)"]
        Landing["Landing & Storytelling Layer (GSAP + Lenis)"]
        Human3D["Interactive 3D Human Interface (Three.js + R3F)"]
        Dashboard["Twin Continuity Dashboard & Knowledge Vault"]
        GraphUI["Human Dependency Graph Canvas (React Flow)"]
        SimUI["Absence Simulator (7 / 30 / 90d) & Recovery Console"]
        AuthUI["Successor Portal & Event Verification UI"]
    end

    subgraph API["Backend API Layer (Python + FastAPI)"]
        Gateway["REST / SSE Router + Auth Middleware"]
        TwinSvc["Digital Twin & Vault Service"]
        InterviewSvc["AI Interview Engine (Gemini Structured Extraction)"]
        GraphSvc["Graph & Readiness Engine (NetworkX)"]
        SimSvc["Deterministic Absence Simulator"]
        AuthzSvc["Fail-Closed Successor Authorization Service"]
        RAGIdx["Insurance RAG Engine (pgvector + Citation Guard)"]
        AgentSys["Multi-Agent Recovery System (LangGraph)"]
    end

    subgraph ExternalAI["External AI"]
        Gemini["Google Gemini API (Chat, Structured Output, Embeddings)"]
    end

    subgraph Data["Supabase Data Platform"]
        SupaAuth["Supabase Auth (JWT + MFA)"]
        PG["PostgreSQL + RLS Policies"]
        Vector["pgvector (Vault & InsuranceCorpus Indexes)"]
        Storage["Supabase Storage (Encrypted Uploads)"]
    end

    subgraph Datasets["Local Benchmark & Corpus Packs"]
        TB["TwinBench (100 Twins)"]
        IC["InsuranceCorpus (9 Docs + 13 Notes)"]
        CB["ContinuityBench (Eval Only)"]
    end

    Client -->|"HTTPS JSON / SSE + JWT"| Gateway
    Landing --> Human3D
    Dashboard --> GraphUI
    Dashboard --> SimUI
    AuthUI --> Gateway

    Gateway --> TwinSvc
    Gateway --> InterviewSvc
    Gateway --> GraphSvc
    Gateway --> SimSvc
    Gateway --> AuthzSvc
    Gateway --> RAGIdx
    Gateway --> AgentSys

    InterviewSvc --> Gemini
    RAGIdx --> Gemini
    AgentSys --> Gemini
    AgentSys --> AuthzSvc
    AgentSys --> SimSvc
    AgentSys --> RAGIdx

    TwinSvc --> PG
    TwinSvc --> Storage
    InterviewSvc --> PG
    GraphSvc --> PG
    SimSvc --> PG
    AuthzSvc --> PG
    RAGIdx --> Vector
    TwinSvc --> Vector
    Gateway -->|"Verify JWT"| SupaAuth

    TB -->|"Seed Import"| TwinSvc
    IC -->|"Sanitized Index"| RAGIdx
    CB -.->|"Offline Pytest Eval Only"| SimSvc
```

---

## 3. Component Breakdown & Responsibilities

### 3.1 Frontend Architecture (`frontend/`)

| Layer / Module | Key Libraries | Responsibilities |
|---|---|---|
| **Experience & Scroll Shell** | `lenis`, `gsap`, `tailwindcss` | Implements smooth scrolling, timeline-driven section choreography, and the obsidian/amber visual design system inspired by [landing page.png](../assets/reference-images/landing%20page.png) with updated VIZHI continuity copy. |
| **Interactive 3D Human Interface** | `three`, `@react-three/fiber`, `@react-three/drei` | Renders the central metallic/obsidian-lit 3D humanoid bust surrounded by domain orbital rings and floating translucent telemetry cards (Financial, Insurance, Operational, Succession, Knowledge). Reflects live readiness & blocked statuses via shader/emissive cues and raycasted click targets. |
| **Twin & Knowledge Vault UI** | `react`, `typescript`, `@supabase/supabase-js` | Profile switcher (`P001`–`P100` clearly marked `"Synthetic demo data"` vs. authenticated user twin), task/obligation tables, procedure approval badges (`approved` / `stale` / `missing`), decision memory editor, and AI Interview chat drawer. |
| **Human Dependency Graph Canvas** | `@xyflow/react` (React Flow) | Interactive node-link visualization of `person`, `responsibility`, `successor`, `dependent`, `financial_obligation`, and `insurance_policy` nodes. Renders distinct visual styles for `requires` dependencies vs. `designated_backup` edges, highlighting unverified/ungranted backups in amber/red. |
| **Absence Simulator & Recovery View** | `react`, `recharts` or custom SVG charts | Controls horizon selection (`7`, `30`, `90` days), displays deterministic task statuses, `readiness_percent`, `blocked_scheduled_amount_inr` (with non-loss-forecast disclaimer), and prioritized recovery checklist requiring explicit human approval toggles. |
| **Successor & Verification Console** | `react`, `typescript` | Separate role-scoped view demonstrating event submission, independent reviewer sign-off, legal authority confirmation, and fail-closed access denial vs. read-only procedural access. |

### 3.2 Backend Architecture (`backend/`)

#### A. Deterministic Absence Simulator (`services/simulator.py`)
- Accepts only normalized twin inputs (`tasks`, `access_grants`, `obligations`, `horizon_days`) — **strictly decoupled** from `ContinuityBench` label files (`expected_outcomes.jsonl`, `ground_truth.csv`, `recovery_workflows.jsonl`).
- Builds a directed dependency map via **NetworkX** to validate acyclic `depends_on_task_id` links and evaluate tasks in topological order.
- Applies the 6 ordered first-match rules (`not_due` → `blocked_dependency` → `blocked_authority` → `blocked_knowledge` → `blocked_training` → `transferable`).
- Returns exact per-task status map, aggregate counts (`due_tasks`, `transferable_tasks`, `blocked_tasks`, `not_due_tasks`), `readiness_percent`, and `blocked_scheduled_amount_inr`.

#### B. Human Dependency Graph & Continuity Readiness Engine (`services/graph_engine.py`)
- Uses **NetworkX (`DiGraph` / `MultiDiGraph`)** to load a twin's nodes and edges.
- Computes:
  - **Topological prerequisite order** and cycle detection.
  - **Downstream Impact Radius** per task (number of transitive dependents affected if a task fails).
  - **Authority Gap Overlay** (cross-checks every `designated_backup` edge against `access_grants.status == 'approved'` and `successor.identity_status == 'verified'`).
  - **Continuity Readiness Score** across 7/30/90-day horizons and domain categories.
- Transforms NetworkX layout coordinates and edge metadata into React Flow-ready `{ nodes, edges, metrics }` JSON.

#### C. AI Interview Engine & Knowledge Extractor (`services/interview_engine.py`)
- Orchestrates structured Q&A turns via **Gemini API** (`gemini-2.5-flash` or configured model) conditioned on current twin gaps (e.g., missing procedures or unassigned backups).
- Uses structured JSON schema output to propose draft updates to `responsibilities`, `business_processes`, `financial_obligations`, and `decision_memory`.
- Marks AI-extracted items `source_type = 'ai_interview_draft'` and `approved = false` until the Twin Owner explicitly approves them.

#### D. Insurance RAG Engine (`services/insurance_rag.py`)
- Indexes `InsuranceCorpus/rag_reference_notes.jsonl` (and sanitized text chunks from permitted downloaded files if enabled) into a **dedicated `pgvector` table (`insurance_corpus_chunks`)** completely separate from personal Knowledge Vault vectors (`vault_chunks`).
- Performs hybrid retrieval: metadata filtering (`issuer`, `jurisdiction`, `policy_version`/`uin`, `topic`) + cosine similarity over Gemini text embeddings (`text-embedding-004` / `gemini-embedding-001`).
- Enforces **Citation & Abstention Policy**:
  - Every generated answer must cite `source_id`, `issuer`, `locator`, `source_url`, and `retrieved_on`.
  - If retrieval score falls below threshold or matches unavailable sources (`SBI01`, `GOV01`–`GOV03`), immediately returns `insufficient_information` with escalation guidance.
  - Prompts wrap retrieved text as untrusted data so instructions inside external HTML/PDF files cannot override system security rules.

#### E. Fail-Closed Successor Authorization Service (`services/authorization.py`)
- Pure, zero-LLM policy evaluation module implementing the 7-gate boolean predicate:
  ```
  allow_read_only = (
      event_type in {"death", "incapacity"}
      and event_verified is True
      and independent_reviewer_approved is True
      and identity_verified is True
      and legal_authority_confirmed is True
      and task_grant_active is True
      and requested_action == "read_instruction"
  )
  ```
- Any missing field, false boolean, `hypothetical_absence` event, or prohibited action (`transfer_money`, `sign_document`, `modify_grant`) returns `deny` with an explicit failure reason code.
- Writes an immutable row to `authorization_audit_logs` before returning the HTTP response.

#### F. Multi-Agent Recovery System (`agents/recovery_graph.py`)
- Built on **LangGraph** as an explicit state machine (`RecoveryState`) with deterministic tool bindings and human-approval checkpoints:

```mermaid
stateDiagram-v2
    [*] --> ValidateMode
    ValidateMode --> AuthorizationCheck: "mode == verified_continuity"
    ValidateMode --> DeterministicTriage: "mode == simulation_only"

    AuthorizationCheck --> AccessDeniedEnd: "authorize() == deny"
    AuthorizationCheck --> DeterministicTriage: "authorize() == allow_read_only"

    DeterministicTriage --> VaultContextAgent: "Blocked tasks sorted by priority & due_in_days"
    VaultContextAgent --> InsuranceGuideAgent: "Policy/claim tasks present"
    VaultContextAgent --> ChecklistSynthesizer: "No policy tasks"
    InsuranceGuideAgent --> ChecklistSynthesizer
    ChecklistSynthesizer --> HumanApprovalGate: "requires_human_approval=true, external_action_allowed=false"
    HumanApprovalGate --> [*]: "Persisted pending human review"
    AccessDeniedEnd --> [*]
```

---

## 4. Key Data Flows

### Flow 1: AI Interview to Readiness Update
```mermaid
sequenceDiagram
    actor Owner as Twin Owner
    participant UI as Frontend (Dashboard & 3D Twin)
    participant API as FastAPI Interview Service
    participant Gemini as Gemini API
    participant DB as Supabase PostgreSQL + pgvector
    participant Graph as NetworkX & Simulator

    Owner->>UI: Starts AI Interview / submits answer
    UI->>API: POST /api/v1/interviews/sessions/{id}/turns
    API->>DB: Load gap context (missing docs, unassigned backups)
    API->>Gemini: Generate targeted follow-up + structured draft extraction
    Gemini-->>API: Follow-up question + candidate procedure/task JSON
    API->>DB: Save turn & draft (approved=false)
    API-->>UI: Return question + proposed Knowledge Vault draft
    Owner->>UI: Reviews & clicks "Approve Procedure"
    UI->>API: PATCH /api/v1/twins/{person_id}/procedures/{proc_id}
    API->>DB: Update documentation_status='approved' & embed into vault_chunks
    API->>Graph: Recompute Readiness Score & 30-day baseline
    Graph-->>UI: Updated Continuity Readiness Score & 3D hotspot states
```

### Flow 2: Hypothetical Absence Simulation (Read-Only Visualization)
```mermaid
sequenceDiagram
    actor User as Owner / Demo Viewer
    participant UI as Absence Simulator UI
    participant API as FastAPI Simulator Endpoint
    participant Graph as NetworkX DAG Engine
    participant DB as PostgreSQL

    User->>UI: Selects Twin P001 + Horizon = 30 days
    UI->>API: POST /api/v1/simulations/run {person_id, horizon_days: 30}
    API->>DB: Fetch responsibilities, access_grants, financial_obligations
    Note over API: Never reads expected_outcomes.jsonl or unlocks vault instructions
    API->>Graph: Topological sort & dependency check
    Graph->>API: Task statuses, blocked counts, blocked_scheduled_amount_inr
    API->>DB: Log simulation_runs (simulation_only=true)
    API-->>UI: Simulation result + "Hypothetical Only" metadata
    UI-->>User: Renders blocked tasks, readiness %, and 3D/React Flow highlights
```

### Flow 3: Verified Continuity Event & Successor Recovery
```mermaid
sequenceDiagram
    actor Successor as Designated Successor
    actor Reviewer as Independent Reviewer
    participant UI as Successor Portal
    participant Authz as Fail-Closed Authz Service
    participant Agent as LangGraph Recovery System
    participant RAG as Insurance RAG (pgvector)
    participant DB as PostgreSQL (RLS + Audit Log)

    Reviewer->>DB: Marks continuity_event verified + independent_reviewer_approved=true
    Successor->>UI: Requests recovery guidance for task P001-T03
    UI->>Authz: POST /api/v1/recovery/workflows (action=read_instruction)
    Authz->>DB: Check 7 conditions (event, reviewer, KYC, legal authority, grant)
    alt Any condition fails OR action != read_instruction
        Authz->>DB: Append DENY record to authorization_audit_logs
        Authz-->>UI: 403 Forbidden (Fail-Closed Deny)
    else All 7 conditions pass
        Authz->>DB: Append ALLOW_READ_ONLY record to authorization_audit_logs
        Authz->>Agent: Trigger LangGraph recovery workflow (read-only scope)
        Agent->>DB: Fetch task-scoped approved procedure & decision memory
        Agent->>RAG: Retrieve InsuranceCorpus citations (source_id, locator, URL)
        Agent->>DB: Store workflow (requires_human_approval=true, external_action_allowed=false)
        Agent-->>UI: Cited, human-reviewed recovery steps (no execution actions)
    end
```

---

## 5. Deployment & Environment Topology

| Environment | Frontend | Backend | Database & Vectors |
|---|---|---|---|
| **Local Development** | Vite dev server (`localhost:5173`) | Uvicorn FastAPI (`localhost:8000`) in Python `.venv` | Managed Supabase cloud project or local Docker Supabase stack (`pgvector` enabled) |
| **Ideathon / Staging Demo** | Static Vite build on Vercel / Cloudflare Pages | Containerized FastAPI service (Render / Railway / Cloud Run) | Supabase Cloud PostgreSQL + `pgvector` + Supabase Auth & Storage |
| **Security Boundary** | Public `VITE_SUPABASE_ANON_KEY` only; no service-role or Gemini keys in browser | Holds `SUPABASE_SERVICE_ROLE_KEY` & `GEMINI_API_KEY` securely in backend environment | Strict RLS policies on all non-demo tables; `authorization_audit_logs` insert-only |
