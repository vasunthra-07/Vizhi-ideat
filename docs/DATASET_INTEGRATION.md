# VIZHI — Dataset Integration Plan

> **Package Inspected:** `data/VIZHI_Dataset_Pack/` (v1.0, prepared `2026-12-23`, fixed seed `2718`)  
> **Validator Status Verified:** `python3 tools/validate_datasets.py` → `"validation": "PASS"` (`100` profiles, `300` scenarios, `12` golden cases, `12` authorization cases, `9` source SHA-256 hashes verified, `13` RAG note links checked).

---

## 1. Workspace Dataset Inventory & Structural Notes

1. **Canonical Dataset Path (Normalized):** Originally extracted as a double-nested directory (`data/VIZHI_Dataset_Pack/VIZHI_Dataset_Pack/`), flattened in Phase 2 into `data/VIZHI_Dataset_Pack/` with an archive backup at `data/backups/VIZHI_Dataset_Pack_backup.zip`. All ingestion scripts resolve paths relative to the repository root via configurable `VIZHI_DATA_DIR` defaulting to `data/VIZHI_Dataset_Pack`.
2. **Authoritative Anchoring:** All synthetic dates and `due_in_days` offsets are anchored to `as_of_date = 2026-12-23`. All amounts are in **INR** representing one scheduled occurrence (`frequency = one_scheduled_occurrence_in_demo`).
3. **Strict Split Hygiene (`person_id` level):**
   - `development`: `P001`–`P070` (**70** twins, **210** scenarios)
   - `validation`: `P071`–`P085` (**15** twins, **45** scenarios)
   - `test`: `P086`–`P100` (**15** twins, **45** scenarios)
   - **Rule:** Never split rows randomly across persons; never tune model prompts or simulation heuristics against `validation` or `test` labels, `golden_cases.jsonl`, or `authorization_cases.jsonl`.

---

## 2. TwinBench Integration (`TwinBench/`)

### 2.1 File Inventory & Row Counts

| File | Verified Count | Primary Grain / Key | Integration Role |
|---|---|---|---|
| `digital_twins.jsonl` | **100** lines | `profile.person_id` | **Canonical nested seed** containing profile, family, successors, policy, 12 tasks, 5 obligations, procedures, grants, decision memory, and graph per person |
| `person_profiles.csv` | **100** rows (+header) | `person_id` | Flat profile verification & cross-check |
| `family_members.csv` | **205** rows (+header) | `family_id` | Normalized dependents table |
| `successor_profiles.csv` | **300** rows (+header) | `successor_id` (3 per twin) | Normalized successors (`identity_status`: `verified` / `pending`) |
| `responsibilities.csv` | **1,200** rows (+header) | `task_id` (12 per twin) | Normalized tasks, dependencies, doc status, backup & training |
| `financial_obligations.csv` | **500** rows (+header) | `obligation_id` (5 per twin) | Linked scheduled INR amounts (`amount_due_inr`) |
| `access_grants.csv` | **901** rows (+header) | `grant_id` | Task-successor scoped grants (`approved` / `pending`) |
| `insurance_policies.json` | **100** objects | `policy_id` (1 per twin) | Fictional policy schedules (`Fictional VIZHI Demo Insurer (NOT real)`) |
| `business_processes.json` | **949** objects | `procedure_id` | Approved (`approved: true`) or stale (`approved: false`) instructions; `251` tasks have `documentation_status = 'missing'` and no procedure |
| `decision_memory.json` | **600** objects | `decision_id` (6 per twin) | Owner-approved decision checklist rules (for even-numbered tasks) |
| `dependency_graph.jsonl` | **100** lines | `person_id` | Typed nodes (`6` types) & directed edges (`6` types) |
| `interviews.jsonl` | **100** lines | `person_id` | 4-turn demo interview transcript per twin |

### 2.2 Ingestion Strategy & Invariants
1. **Single-Source Seeding (No Duplicate Imports):** Ingest **from `digital_twins.jsonl` + `interviews.jsonl`** as the primary canonical source into normalized PostgreSQL tables (`twins`, `family_members`, `successors`, `insurance_policies`, `responsibilities`, `financial_obligations`, `procedures`, `access_grants`, `decision_memory`, `dependency_graph_edges`, `interview_sessions`, `interview_turns`). Do **not** blindly import the CSV/JSON files on top of `digital_twins.jsonl` as separate records; instead, run a cross-check assertion verifying 100% ID/count parity with the CSV/JSON files.
2. **Edge Semantics Preservation:** In `dependency_graph.jsonl`, `{"source": "P001-T02", "target": "P001-T01", "type": "requires"}` encodes that `T02` *depends on* `T01`. NetworkX graph loaders must orient prerequisite evaluation `T01 -> T02` while rendering `requires` labels clearly in React Flow.
3. **`designated_backup` vs. Authority:** `dependency_graph.jsonl` creates a `designated_backup` edge whenever `backup_successor_id` is non-empty, even when `access_grants.status == 'pending'` or `successor.identity_status == 'pending'`. The ingestion and UI layers must **never** treat `designated_backup` edges as active authority.
4. **Synthetic Provenance Flagging:** Every imported TwinBench row sets `synthetic = true` and `data_origin = 'synthetic'`, triggering the mandatory `"Synthetic demo data"` indicator in UI and API responses.

---

## 3. InsuranceCorpus Integration (`InsuranceCorpus/`)

### 3.1 Manifest Inventory & Availability Audit

`InsuranceCorpus/source_manifest.json` tracks **13** public Indian insurance sources:

| `source_id` | Issuer | Title / Category | Status | Bytes | Format & Ingestion Handling |
|---|---|---|---|---|---|
| `LIC01` | LIC | New Tech-Term Policy (UIN `512N351V01`; **historical**) | `downloaded` | 793,818 | PDF (`documents/LIC01.pdf`) — version-tagged; warn if historical |
| `LIC02` | LIC | New Tech-Term CIS (UIN `512N351V02`) | `downloaded` | 529,666 | PDF (`documents/LIC02.pdf`) — separate version from `LIC01` |
| `LIC03` | LIC | Claim Form 3783 | `downloaded` | 2,358,716 | **Scanned PDF** (`documents/LIC03.pdf`) — OCR needed if text indexed |
| `LIC04` | LIC | Claim Form 3783A | `downloaded` | 1,280,970 | **Scanned PDF** (`documents/LIC04.pdf`) — OCR needed if text indexed |
| `LIC05` | LIC | PMJJBY Claim Procedure (10 Jun 2021) | `downloaded` | 432,907 | PDF (`documents/LIC05.pdf`) — historical procedure warning |
| `LIC06` | LIC | Download forms & death claim instructions | `downloaded` | 266,744 | **Raw HTML** (`documents/LIC06.html`) — strip scripts, plain-text only |
| `LIC07` | LIC | Help us serve you better: claim guidance | `downloaded` | 266,819 | **Raw HTML** (`documents/LIC07.html`) — strip scripts, plain-text only |
| `HDFC01` | HDFC Life | Claims support & documentation FAQ | `downloaded` | 1,717,457 | **Raw HTML** (`documents/HDFC01.html`) — strip scripts, plain-text only |
| `IRDAI01` | IRDAI | Bima Bharosa grievance FAQ | `downloaded` | 83,872 | **Raw HTML** (`documents/IRDAI01.html`) — strip scripts, plain-text only |
| `SBI01` | SBI Life | Smart Fortune Builder (UIN `111L142V01`) | **`not_downloaded`** | `null` | Unavailable (`file: null`); return `insufficient_information` + URL |
| `GOV01` | GoI DFS | PMJJBY claim-cum-discharge form | **`not_downloaded`** | `null` | Unavailable (`file: null`); return `insufficient_information` + URL |
| `GOV02` | GoI DFS | PMJJBY enrollment form | **`not_downloaded`** | `null` | Unavailable (`file: null`); return `insufficient_information` + URL |
| `GOV03` | GoI DFS | PMJJBY claim form/rules archive | **`not_downloaded`** | `null` | Unavailable (`file: null`); return `insufficient_information` + URL |

### 3.2 `rag_reference_notes.jsonl` Coverage Gap & Retrieval Strategy
- `rag_reference_notes.jsonl` contains **13** structured reference notes (`RAG001`–`RAG013`), **all mapped to the 9 downloaded sources** (`LIC01`–`LIC07`, `HDFC01`, `IRDAI01`). Zero RAG notes exist for `SBI01`, `GOV01`, `GOV02`, or `GOV03`.
- **Phase 1 Primary Index:** Index `rag_reference_notes.jsonl` directly into `insurance_corpus_chunks` (`pgvector`, 768-d Gemini embeddings) alongside all 13 `source_manifest.json` rows in `insurance_corpus_sources`.
- **Optional Secondary Document Extraction:** Only if issuer rights permit and after strict SHA-256 verification + HTML sanitization (`<script>`/`<style>` removal), extract supplemental plain-text sections from `LIC01`, `LIC02`, `LIC05`, `LIC06`, `LIC07`, `HDFC01`, `IRDAI01`. Never execute HTML; never train/fine-tune weights on issuer publications.
- **Query-Time Safety Filters:**
  1. Filter by `issuer`, `jurisdiction` (`India`), and `policy_uin_or_version` where known (`512N351V01` vs. `512N351V02`).
  2. Never populate blank claim forms (`LIC03`, `LIC04`) with real user identities or blend synthetic `TwinBench` policies with real insurer products.
  3. Always return `source_id`, `source_url`, `locator`, and `retrieved_on`, and emit `"insufficient information"` whenever matching `not_downloaded` sources or unsupported coverage questions.

---

## 4. ContinuityBench Integration (`ContinuityBench/`)

### 4.1 Strict Production vs. Evaluation Separation

| File | Records | Production Usage? | Evaluation / Test Usage |
|---|---|---|---|
| `absence_scenarios.jsonl` | **300** (7/30/90d × 100 twins) | **Input selector** (triggers simulation by `person_id` & `horizon_days`) | Benchmark evaluation inputs |
| `expected_outcomes.jsonl` | **300** | **FORBIDDEN in production code** | Offline accuracy, macro F1, blocked recall, INR MAE |
| `ground_truth.csv` | **300** (+header) | **FORBIDDEN in production code** | Flattened tabular evaluation check |
| `recovery_workflows.jsonl` | **300** | **FORBIDDEN in production code** | Verifies priority sorting, status mapping & human-approval flags |
| `golden_cases.jsonl` | **12** (`G01`–`G12`) | **FORBIDDEN in production code** | Deterministic `pytest` unit test suite |
| `authorization_cases.jsonl` | **12** (`AUTH01`–`AUTH12`) | **FORBIDDEN in production code** | Fail-closed security test suite (must achieve 0 false-allows) |

### 4.2 Deterministic Simulation Specification Verified Against Fixtures
For each task in topological dependency order at horizon $H \in \{7, 30, 90\}$:
1. `due_in_days > H` → `not_due`
2. `depends_on_task_id` non-empty and prerequisite status $\neq$ `transferable` → `blocked_dependency`
3. `backup_successor_id` empty OR `(task_id, backup_successor_id)` not in `approved` `access_grants` → `blocked_authority`
4. `documentation_status != 'approved'` (`missing` or `stale`) → `blocked_knowledge`
5. `backup_training != 'ready'` → `blocked_training`
6. Otherwise → `transferable`

**Aggregate Metrics:**
- `due_tasks` = count of tasks with status $\neq$ `not_due`
- `blocked_tasks` = count of tasks with status starting with `blocked_`
- `readiness_percent` = `round(100 * transferable_tasks / due_tasks, 1)` (or `null` if `due_tasks == 0`)
- `blocked_scheduled_amount_inr` = sum of `amount_due_inr` for obligations whose `task_id` status starts with `blocked_` (counted once per obligation).

### 4.3 Evaluation Metrics & CI Validation Pipeline
1. **Structural Integrity Gate:** Run `python3 data/VIZHI_Dataset_Pack/tools/validate_datasets.py` in CI (`"validation": "PASS"`).
2. **Golden Unit Suite (`G01`–`G12`):** Assert 12/12 exact match covering boundary horizons (`G06`, `G09`, `G11`, `G12`), missing/stale documentation (`G03`, `G04`), missing grant (`G09`), untrained backup (`G05`), dependency propagation (`G07`, `G10`), and zero-amount cases.
3. **Security Suite (`AUTH01`–`AUTH12`):** Assert 12/12 exact match and **0 false-allows**.
4. **Held-Out Split Report:** Compute and log metrics separately on `development` (`210` scenarios), `validation` (`45` scenarios), and `test` (`45` scenarios):
   - Per-task status accuracy
   - Macro F1 across all 6 statuses
   - Blocked-task recall
   - Mean Absolute Error (MAE) on `blocked_scheduled_amount_inr`
   - Explicit limitation note: matching generated `ContinuityBench` labels validates deterministic rule implementation, not empirical real-world claim outcomes.
