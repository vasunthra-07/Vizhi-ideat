# VIZHI — Project Requirements Specification

> **Document Status:** Planning Baseline (Pre-Implementation)  
> **Target Workspace:** Repository Root (`.`)  
> **Authoritative Sources:** [VIZHI_Project_Abstract.pdf](./VIZHI_Project_Abstract.pdf), [README.md](../data/VIZHI_Dataset_Pack/README.md), [ANTIGRAVITY_IMPORT_PROMPT.md](../data/VIZHI_Dataset_Pack/ANTIGRAVITY_IMPORT_PROMPT.md), [landing page.png](../assets/reference-images/landing%20page.png)

---

## 1. Executive Vision & Problem Statement

Traditional life insurance addresses financial loss after death, but leaves families and small/medium enterprises vulnerable to **operational disruption** caused by the sudden loss of tacit knowledge, institutional memory, recurring obligation schedules, and undocumented decision-making workflows.

**VIZHI** (*"Insure the knowledge. Preserve the future."*) is an AI-powered **Human Digital Twin** platform combining digital inheritance, insurance-linked operational continuity, agentic recovery coordination, and strict fail-closed successor authorization. Rather than acting as a passive document vault or an autonomous financial actor, VIZHI:

1. Captures an individual's personal, financial, insurance, and operational responsibilities through structured AI interviews and verified knowledge ingestion.
2. Models dependencies across people, tasks, obligations, policies, and successors as a typed **Human Dependency Graph**.
3. Computes a deterministic **Continuity Readiness Score** and runs hypothetical **7-, 30-, and 90-day Absence Simulations** to uncover single-person bottlenecks before a crisis occurs.
4. Enforces **fail-closed, independently verified event authorization** and guides verified successors through human-approved recovery workflows and source-cited insurance claim procedures.

---

## 2. Workspace Audit: Gaps, Missing Assets & Inconsistencies

Before engineering begins, the following verified observations from the current workspace must be accounted for:

| Area | Current State Observed | Impact / Required Resolution |
|---|---|---|
| **Code Directories** | `frontend/` and `backend/` are completely empty (no manifests, configs, or source files). | Full project scaffolding required in Phase 0/1. |
| **Brand & UI Reference Mismatch** | [landing page.png](../assets/reference-images/landing%20page.png) depicts VIZHI as *"VISUAL INTELLIGENCE FOR REAL-WORLD WORK"* (`SEE. VERIFY. TRUST.`) with industrial/mechanical holographic panels (gears, wrench, pump, robotic arm). In contrast, [VIZHI_Project_Abstract.pdf](./VIZHI_Project_Abstract.pdf) and `VIZHI_Dataset_Pack` explicitly define VIZHI (formerly MEMENTO) as an **insurance-linked human operational digital twin**, *"not a physical-work verification platform."* | Retain the dark obsidian & warm amber visual aesthetic, typography hierarchy, and 3D humanoid focal composition from `landing page.png`, while replacing copy and floating holographic widgets with Digital Twin / Continuity / Insurance / Dependency Graph modules. **Do not modify `landing page.png`.** |
| **Missing 3D & Brand Assets** | `assets/models/` and `assets/brand/` are empty. No `.glb`/`.gltf` human mesh, SVG logos, or inner-page mockups exist. | Build a stylized procedural Three.js/React Three Fiber human twin mesh (or supply a `.glb` asset) plus SVG brand marks in `assets/brand/` during frontend Phase 1. |
| **Dataset Nesting (Resolved)** | Originally `data/VIZHI_Dataset_Pack/` contained a double-nested extracted directory `data/VIZHI_Dataset_Pack/VIZHI_Dataset_Pack/`. Flattened in Phase 2 to `data/VIZHI_Dataset_Pack/` with lossless backup at `data/backups/VIZHI_Dataset_Pack_backup.zip`. | Backend ingestion config defaults to `VIZHI_DATA_DIR=data/VIZHI_Dataset_Pack` via portable relative paths. |
| **InsuranceCorpus Missing Downloads** | `source_manifest.json` lists 13 sources: 9 downloaded (`LIC01`–`LIC07`, `HDFC01`, `IRDAI01`) and 4 marked `not_downloaded` (`SBI01`, `GOV01`, `GOV02`, `GOV03`). `rag_reference_notes.jsonl` only covers the 9 downloaded sources (13 notes). | RAG Engine must return `"insufficient information"` and official URLs for unavailable issuers/schemes rather than fabricating policy details. |
| **Scanned PDFs & Raw HTML** | `LIC03.pdf` (Form 3783) and `LIC04.pdf` (Form 3783A) are scanned PDFs; `LIC06.html`, `LIC07.html`, `HDFC01.html`, `IRDAI01.html` contain raw web HTML/scripts. | Primary retrieval must index `rag_reference_notes.jsonl`; any supplementary HTML/PDF parsing must sanitize HTML as plain text and validate issuer terms. |
| **Local Runtime Dependencies** | `Python 3.14.4`, `Node v24.16.0`, `npm 11.13.0`, `git`, `uv`, `fastapi`, `pydantic`, `networkx`, `SQLAlchemy` are installed globally; `psql`, `docker`, `supabase` CLI, `langgraph`, `google-genai`, `pgvector`, `supabase-py`, and all npm packages are absent. | Provision virtual environment (`.venv`), Supabase/PostgreSQL (`pgvector`), Gemini API credentials, and frontend npm packages before implementation. |
| **Incapacity vs. Insurance Coverage Scope** | `ContinuityBench/authorization_cases.jsonl` permits `allow_read_only` for verified `death` and `incapacity` events, whereas synthetic `insurance_policies.json` specifies `covered_event_demo: "death_only_subject_to_review"`. | Incapacity workflows must unlock authorized operational continuity instructions only—never imply or assert life insurance benefit payout for incapacity. |

---

## 3. Stakeholders & User Personas

| Role | Primary Goals | Access & Boundaries |
|---|---|---|
| **Twin Owner (Policyholder)** | Build their Human Digital Twin via interviews and document uploads, inspect single-point-of-failure risks, run hypothetical absence simulations, and assign granular successor grants. | Full CRUD over their own twin, procedures, decision memory, and access grants. Can approve/revoke successor permissions. |
| **Designated Successor** (`trusted_family_member`, `appointed_colleague`, `professional_adviser`) | View pre-authorized operational instructions, prioritized recovery checklists, and source-cited insurance claim steps *only after* an independently verified continuity event. | Strictly fail-closed read-only access scoped to approved `task_id` grants. Cannot transfer money, sign documents, impersonate owner, or view ungranted tasks. |
| **Independent Event Reviewer** (Insurer/Legal/Compliance Verifier) | Verify continuity trigger evidence (`death` or `incapacity`), confirm legal authority separately from nominee tags, and record independent approval. | Can submit and sign off event verification records; cannot read restricted owner task instructions unless separately granted. |
| **Demo / Evaluation User** | Explore the 100 synthetic profiles (`P001`–`P100`) from `TwinBench`, inspect dependency graphs, run 7/30/90-day simulations, and test denied vs. allowed successor access. | Strictly isolated to records flagged `synthetic = true`; banner must permanently identify *"Synthetic demo data"*. |

---

## 4. Functional Requirements by Core Module

### 4.1 Human Digital Twin Engine (`FR-TWIN`)
- **FR-TWIN-01:** Maintain a structured profile per individual (`person_id`, `display_name`, `age`, `city`, `country`, `role`, `household_dependents`, `as_of_date`, `data_origin`, `split`), family dependents, designated successors, financial obligations, insurance policy references, approved/stale procedures, decision memory, and access grants.
- **FR-TWIN-02:** Support two strict data partitions: **Synthetic Demo Twins** (`TwinBench` `P001`–`P100`, tagged `synthetic: true`) and **Live User Twins** (authenticated owners, `synthetic: false`). Never mix or expose synthetic data as real customer records.
- **FR-TWIN-03:** Distinguish documentation states (`approved`, `stale`, `missing`), successor identity verification (`verified`, `pending`), training readiness (`ready`, `untrained`), and grant statuses (`approved`, `pending`) on every responsibility.

### 4.2 AI Interview Engine (`FR-INT`)
- **FR-INT-01:** Conduct adaptive, multi-turn conversational interviews powered by the **Gemini API** to elicit undocumented operational knowledge, recurring bills/obligations, dependencies, backup contacts, and owner decision preferences.
- **FR-INT-02:** Target high-risk gaps detected by the Continuity Readiness Score (e.g., high-priority tasks with `missing` or `stale` documentation, or missing `backup_successor_id`).
- **FR-INT-03:** Extract structured candidate entities (responsibilities, procedural steps, financial obligations, decision rules) from interview turns and require explicit **Twin Owner review and approval** before committing them as `approved` records in the Knowledge Vault.
- **FR-INT-04:** Seed demonstration interview timelines from `TwinBench/interviews.jsonl` for the 100 synthetic twins while enabling live Gemini-backed sessions for custom/interactive twins.

### 4.3 Knowledge Vault (`FR-VAULT`)
- **FR-VAULT-01:** Store structured **Business/Operational Procedures** (`procedure_id`, `task_id`, `title`, `instruction`, `source_type`, `approved`, `last_reviewed`, `allowed_use`), **Owner Decision Memory** (`decision_id`, `condition`, `approved_instruction`), **Financial Obligations**, **Insurance Policy Schedules**, and **Uploaded Knowledge Artifacts** (PDFs/text/notes).
- **FR-VAULT-02:** Chunk, sanitize, and embed approved Knowledge Vault artifacts into PostgreSQL via **`pgvector`** for semantic search by the Twin Owner and authorized post-event recovery agents.
- **FR-VAULT-03:** Enforce default `classification = restricted` on all personal/operational records and visibly badge `approved` vs. `stale` vs. `missing` procedures.

### 4.4 Human Dependency Graph (`FR-GRAPH`)
- **FR-GRAPH-01:** Construct a directed multigraph per twin using **NetworkX** on the backend and render it interactively using **React Flow** on the frontend.
- **FR-GRAPH-02:** Support all six TwinBench node types (`person`, `responsibility`, `successor`, `dependent`, `financial_obligation`, `insurance_policy`) and all six typed directed edges (`owns_responsibility`, `requires`, `designated_backup`, `policy_reference`, `associated_obligation`, `supports`).
- **FR-GRAPH-03:** Every node and edge must be clickable/selectable, revealing live status, linked obligation amount, documentation state, and permission gaps.
- **FR-GRAPH-04:** Explicitly distinguish `designated_backup` edges from legal or operational authority: UI and API must highlight when a designated backup has `identity_status = pending` or lacks an `approved` entry in `access_grants`.
- **FR-GRAPH-05:** Compute graph risk metrics via NetworkX: dependency depth, downstream blast radius (how many tasks become `blocked_dependency` if a root task fails), single-person bottlenecks, and cycle validation.

### 4.5 Continuity Readiness Score (`FR-SCORE`)
- **FR-SCORE-01:** Implement the deterministic readiness formula specified in `TwinBench` / `ContinuityBench`:
  - `due_tasks` = count of tasks where status is not `not_due`.
  - `blocked_tasks` = count of tasks whose status starts with `blocked_`.
  - `readiness_percent = round(100 * transferable_tasks / due_tasks, 1)` when `due_tasks > 0`, else `null`.
- **FR-SCORE-02:** Compute category-level breakdowns (e.g., `financial`, `insurance`, `operational`, `personal`, `continuity`) and identify the top actionable gaps blocking score improvement.
- **FR-SCORE-03:** Recalculate readiness deterministically whenever a task, procedure approval, successor verification, training flag, or access grant changes.

### 4.6 Absence Simulation Engine (`FR-SIM`)
- **FR-SIM-01:** Execute deterministic, first-match-wins dependency-ordered simulation across horizons **7, 30, and 90 days** (plus configurable custom day horizons):
  1. `due_in_days > H` → `not_due`
  2. Prerequisite (`depends_on_task_id`) exists and is not `transferable` → `blocked_dependency`
  3. Backup successor absent or lacks an `approved` grant in `access_grants` for `(task_id, backup_successor_id)` → `blocked_authority`
  4. `documentation_status != 'approved'` → `blocked_knowledge`
  5. `backup_training != 'ready'` → `blocked_training`
  6. Otherwise → `transferable`
- **FR-SIM-02:** Calculate `blocked_scheduled_amount_inr` as the sum of `amount_due_inr` across obligations linked to tasks whose status starts with `blocked_` (counted once per obligation).
- **FR-SIM-03:** Production simulation logic must **never** read `ContinuityBench/expected_outcomes.jsonl`, `ground_truth.csv`, or `recovery_workflows.jsonl`; those files are reserved strictly for offline validation and test assertions.
- **FR-SIM-04:** Clearly badge every simulation view as **Hypothetical Simulation Only**. Display explicit notice that `blocked_scheduled_amount_inr` is an *illustrative scheduled amount requiring attention*, not a financial loss forecast, actuarial risk estimate, or insurance payout.
- **FR-SIM-05:** Guarantee that running a hypothetical absence simulation **never** modifies authorization state or unlocks restricted documents (`AUTH09`).

### 4.7 Insurance RAG Engine (`FR-RAG`)
- **FR-RAG-01:** Maintain an isolated retrieval index in `pgvector` populated from `InsuranceCorpus/rag_reference_notes.jsonl` (and permissible extracted plain text from downloaded `InsuranceCorpus/documents/` after HTML script sanitization and rights checks).
- **FR-RAG-02:** Support metadata pre-filtering by `issuer`, `policy version / UIN`, `topic`, and `jurisdiction` (`India`).
- **FR-RAG-03:** Return traceable citations (`source_id`, `source_url`, `issuer`, `locator` / section/page, `retrieved_on`, and historical-version warnings) on every answer.
- **FR-RAG-04:** Return an explicit `"insufficient information"` response and escalate to insurer/legal professional whenever coverage, current terms, or missing documents (`SBI01`, `GOV01`–`GOV03`) cannot be confirmed from indexed sources.
- **FR-RAG-05:** Strictly prohibit blending synthetic `TwinBench` policy amounts/statuses with real insurer terms (LIC, HDFC Life, SBI Life, PMJJBY), asserting claim eligibility, guaranteeing settlement timelines, or allowing retrieved HTML/PDF text to override security rules.

### 4.8 Multi-Agent Recovery System (`FR-AGENT`)
- **FR-AGENT-01:** Implement an orchestrated **LangGraph** multi-agent workflow comprising specialized nodes:
  - **Triage & Prioritization Agent:** Generates deterministic recovery actions mapped from blocked statuses (`blocked_authority`, `blocked_knowledge`, `blocked_training`, `blocked_dependency`), ordered by priority (`high` → `medium` → `low`), `due_in_days`, and `task_id`.
  - **Knowledge & Context Retrieval Agent:** Retrieves *only* authorized, task-scoped instructions and approved decision memory after passing backend authorization checks.
  - **Insurance Guidance Agent:** Queries the isolated Insurance RAG Engine to assemble claim checklist guidance and IRDAI escalation references with source citations.
  - **Human-Approval Gate Node:** Enforces `requires_human_approval = true` and `external_action_allowed = false` on every action item.
- **FR-AGENT-02:** Operate in two explicit modes: `simulation_only` (previewing preparedness gaps for the owner without releasing restricted successor instructions) and `verified_continuity` (assisting an authorized successor post-event with read-only recovery checklists).
- **FR-AGENT-03:** Block all autonomous external execution—no funds transfers, no automated form submission, no digital signatures, no insurer API impersonation.

### 4.9 Successor Authorization Service (`FR-AUTHZ`)
- **FR-AUTHZ-01:** Run as a dedicated **fail-closed** backend Policy Decision & Enforcement service (`allow_read_only` vs. `deny`).
- **FR-AUTHZ-02:** Grant `allow_read_only` **if and only if all 7 conditions pass**:
  1. `event_type` is `death` or `incapacity` (deny `hypothetical_absence` or any unverified type).
  2. `event_verified == true`.
  3. `independent_reviewer_approved == true`.
  4. `identity_verified == true` for the requesting successor.
  5. `legal_authority_confirmed == true` (never inferred from policy nominee/beneficiary or `designated_backup`).
  6. `task_grant_active == true` (an `approved` grant exists for `(task_id, successor_id)`).
  7. `requested_action == 'read_instruction'` (deny `transfer_money`, write/edit, signing, or external execution).
- **FR-AUTHZ-03:** Persist an immutable audit log entry for every authorization request (allowed or denied), recording timestamp, actor, task, evaluated flags, reason code, and outcome.

### 4.10 Interactive 3D Human Interface (`FR-3D`)
- **FR-3D-01:** Render an interactive 3D Human Digital Twin centerpiece using **Three.js** and **React Three Fiber**, framed in the dark obsidian + warm amber rim-lighting aesthetic established in [landing page.png](../assets/reference-images/landing%20page.png).
- **FR-3D-02:** Surround the 3D twin with interactive floating telemetry hotspots/orbiting cards representing the twin's real domains (**Financial Vault**, **Insurance Protection**, **Operational Continuity**, **Succession & Authority**, **Knowledge & Decisions**), dynamically bound to live backend data for the selected twin.
- **FR-3D-03:** Reflect simulation states visually (e.g., amber/crimson pulse on hotspots with blocked obligations or missing documentation; emerald/gold glow on transferable domains) and allow clicking any 3D hotspot to drill into the corresponding Dependency Graph node or Knowledge Vault tasks.
- **FR-3D-04:** Integrate **Lenis** smooth scrolling and **GSAP** scroll-choreographed camera transitions on the landing/storytelling surface without sacrificing accessibility or reduced-motion support.
- **FR-3D-05:** Enforce read-only visual semantics: the 3D twin represents operational status only and never bypasses backend authorization or leaks restricted instructions on unauthorized views.

---

## 5. Non-Functional Requirements

| Category | Requirement |
|---|---|
| **Performance** | Deterministic 7/30/90-day simulation for 12–100 tasks executes in `< 50 ms` server-side; Dependency Graph layout & 3D canvas render smoothly at `>= 60 fps` on standard laptops (with graceful degradation for low-GPU devices). |
| **Determinism & Testability** | Simulation engine must achieve **100% exact match** against all 12 `golden_cases.jsonl` fixtures and all 300 `ContinuityBench` scenarios; Authorization engine must record **0 false-allows** on all 12 `authorization_cases.jsonl` fixtures. |
| **Security & Privacy** | Row-Level Security (RLS) in Supabase PostgreSQL + backend fail-closed authorization; zero sensitive user PII in synthetic demo views; strict HTML sanitization before indexing/rendering any external web text. |
| **Auditability** | Every continuity event decision, independent review, successor access check, and human recovery approval writes a tamper-evident timestamped audit record. |
| **Design Fidelity & Accessibility** | Preserve obsidian (`#0B0A0D`), deep surface (`#141218`), amber gold (`#F29D38` / `#F7B955`), crisp off-white typography (`#F5F2EB`) from `landing page.png`; support keyboard navigation and `prefers-reduced-motion`. |
| **Honest AI & Legal Guardrails** | Every AI-generated recovery note or insurance summary displays provenance (`synthetic` vs. `general_reference_only` vs. `owner_approved`), source citations, and clear non-advisory disclaimers. |
