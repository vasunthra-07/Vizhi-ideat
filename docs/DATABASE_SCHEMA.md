# VIZHI — Database Schema & Access Restrictions

> **Target Engine:** PostgreSQL 15+ (Supabase) with `pgvector` and `pgcrypto` extensions  
> **Document Status:** Proposed Schema Blueprint (Pre-Migration)  
> **Key Design Rule:** Synthetic benchmark twins (`synthetic = true`), real user twins (`synthetic = false`), evaluation-only tables, and public `InsuranceCorpus` reference vectors are strictly isolated via schemas/flags and Row-Level Security (RLS).

---

## 1. Entity-Relationship Overview

```mermaid
erDiagram
    TWINS ||--o{ FAMILY_MEMBERS : supports
    TWINS ||--o{ SUCCESSORS : designates
    TWINS ||--o{ RESPONSIBILITIES : owns
    TWINS ||--o{ INSURANCE_POLICIES : holds
    TWINS ||--o{ INTERVIEW_SESSIONS : conducts
    TWINS ||--o{ SIMULATION_RUNS : executes
    TWINS ||--o{ CONTINUITY_EVENTS : triggers
    TWINS ||--o{ VAULT_DOCUMENTS : stores

    RESPONSIBILITIES ||--o| RESPONSIBILITIES : depends_on
    RESPONSIBILITIES ||--o| FINANCIAL_OBLIGATIONS : has_obligation
    RESPONSIBILITIES ||--o| PROCEDURES : documented_by
    RESPONSIBILITIES ||--o{ DECISION_MEMORY : governs
    RESPONSIBILITIES ||--o{ ACCESS_GRANTS : scoped_by

    SUCCESSORS ||--o{ ACCESS_GRANTS : receives
    SUCCESSORS ||--o{ CONTINUITY_EVENTS : requests_for
    SUCCESSORS ||--o{ AUTHORIZATION_AUDIT_LOGS : audited_as

    VAULT_DOCUMENTS ||--o{ VAULT_CHUNKS : embedded_as
    INTERVIEW_SESSIONS ||--o{ INTERVIEW_TURNS : logs
    CONTINUITY_EVENTS ||--o{ INDEPENDENT_REVIEWS : verified_by
    CONTINUITY_EVENTS ||--o{ RECOVERY_WORKFLOWS : spawns
    SIMULATION_RUNS ||--o{ RECOVERY_WORKFLOWS : previews
    RECOVERY_WORKFLOWS ||--o{ RECOVERY_ACTIONS : contains

    INSURANCE_CORPUS_SOURCES ||--o{ INSURANCE_CORPUS_CHUNKS : indexed_as
```

---

## 2. Core Relational & Vector Tables

### 2.1 Digital Twin Domain Tables (`public` schema)

#### `twins`
Primary entity for both synthetic `TwinBench` profiles (`P001`–`P100`) and live authenticated policyholders.
| Column | Type | Constraints / Default | Notes |
|---|---|---|---|
| `person_id` | `text` | `PRIMARY KEY` | Stable ID (`P001`–`P100` or `USR-<uuid>`) |
| `owner_user_id` | `uuid` | `REFERENCES auth.users(id) ON DELETE CASCADE` | `NULL` for synthetic benchmark profiles; required when `synthetic = false` |
| `display_name` | `text` | `NOT NULL` | |
| `age` | `integer` | `CHECK (age BETWEEN 18 AND 120)` | |
| `city` | `text` | `NOT NULL` | |
| `country` | `text` | `NOT NULL DEFAULT 'India'` | |
| `role` | `text` | `NOT NULL` | e.g., `family_business_owner`, `freelancer`, `household_manager`, `shop_owner`, `consultant`, `msme_founder`, `salaried_professional`, `nonprofit_coordinator` |
| `household_dependents` | `integer` | `NOT NULL DEFAULT 0` | |
| `as_of_date` | `date` | `NOT NULL DEFAULT CURRENT_DATE` | Fixed `2026-12-23` for TwinBench |
| `data_origin` | `text` | `NOT NULL CHECK (data_origin IN ('synthetic','live_user'))` | Prevents blending synthetic/live twins |
| `split` | `text` | `CHECK (split IN ('development','validation','test') OR split IS NULL)` | Preserves TwinBench person-level split |
| `synthetic` | `boolean` | `NOT NULL DEFAULT false` | Must be `true` for all `TwinBench` rows |
| `created_at` | `timestamptz` | `NOT NULL DEFAULT now()` | |
| `updated_at` | `timestamptz` | `NOT NULL DEFAULT now()` | |

> **Constraint:** `CHECK ((synthetic = true AND owner_user_id IS NULL) OR (synthetic = false AND owner_user_id IS NOT NULL))`

---

#### `family_members`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `family_id` | `text` | `PRIMARY KEY` | e.g., `P002-F1` |
| `person_id` | `text` | `NOT NULL REFERENCES twins(person_id) ON DELETE CASCADE` | |
| `relationship` | `text` | `NOT NULL` | e.g., `dependent_family_member` |
| `display_name` | `text` | `NOT NULL` | |
| `synthetic` | `boolean` | `NOT NULL DEFAULT false` | |

---

#### `successors`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `successor_id` | `text` | `PRIMARY KEY` | e.g., `P001-S1` |
| `person_id` | `text` | `NOT NULL REFERENCES twins(person_id) ON DELETE CASCADE` | |
| `successor_user_id` | `uuid` | `REFERENCES auth.users(id)` | Optional linked login for live successor portal |
| `display_name` | `text` | `NOT NULL` | |
| `relationship` | `text` | `NOT NULL CHECK (relationship IN ('trusted_family_member','appointed_colleague','professional_adviser'))` | |
| `capability` | `text` | `NOT NULL CHECK (capability IN ('household_finance','operations','insurance_and_admin'))` | |
| `identity_status` | `text` | `NOT NULL DEFAULT 'pending' CHECK (identity_status IN ('pending','verified'))` | Verified KYC status |
| `synthetic` | `boolean` | `NOT NULL DEFAULT false` | |

---

#### `responsibilities`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `task_id` | `text` | `PRIMARY KEY` | e.g., `P001-T01` |
| `person_id` | `text` | `NOT NULL REFERENCES twins(person_id) ON DELETE CASCADE` | |
| `task_code` | `text` | `NOT NULL` | `BANK_RECORDS`, `HOUSE_BILLS`, `INSURANCE`, etc. |
| `title` | `text` | `NOT NULL` | |
| `category` | `text` | `NOT NULL CHECK (category IN ('financial','insurance','operational','personal','continuity'))` | |
| `priority` | `text` | `NOT NULL CHECK (priority IN ('high','medium','low'))` | |
| `due_in_days` | `integer` | `NOT NULL CHECK (due_in_days >= 0)` | |
| `due_date` | `date` | `NOT NULL` | |
| `depends_on_task_id` | `text` | `REFERENCES responsibilities(task_id)` | Nullable self-FK; no cycles allowed |
| `documentation_status` | `text` | `NOT NULL CHECK (documentation_status IN ('approved','stale','missing'))` | |
| `backup_successor_id` | `text` | `REFERENCES successors(successor_id)` | Designated backup only; **does not grant authority** |
| `backup_training` | `text` | `NOT NULL DEFAULT 'untrained' CHECK (backup_training IN ('ready','untrained'))` | |
| `classification` | `text` | `NOT NULL DEFAULT 'restricted' CHECK (classification IN ('restricted','internal','confidential'))` | |
| `synthetic` | `boolean` | `NOT NULL DEFAULT false` | |

---

#### `financial_obligations`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `obligation_id` | `text` | `PRIMARY KEY` | e.g., `P001-O02` |
| `person_id` | `text` | `NOT NULL REFERENCES twins(person_id) ON DELETE CASCADE` | |
| `task_id` | `text` | `NOT NULL UNIQUE REFERENCES responsibilities(task_id) ON DELETE CASCADE` | One obligation per task in baseline model |
| `description` | `text` | `NOT NULL` | |
| `amount_due_inr` | `integer` | `NOT NULL CHECK (amount_due_inr >= 0)` | Single scheduled occurrence; not a loss forecast |
| `currency` | `text` | `NOT NULL DEFAULT 'INR'` | |
| `due_in_days` | `integer` | `NOT NULL` | |
| `due_date` | `date` | `NOT NULL` | |
| `frequency` | `text` | `NOT NULL DEFAULT 'one_scheduled_occurrence_in_demo'` | |
| `synthetic` | `boolean` | `NOT NULL DEFAULT false` | |

---

#### `procedures` (Knowledge Vault Operational Instructions)
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `procedure_id` | `text` | `PRIMARY KEY` | e.g., `P001-PR02` |
| `person_id` | `text` | `NOT NULL REFERENCES twins(person_id) ON DELETE CASCADE` | |
| `task_id` | `text` | `NOT NULL UNIQUE REFERENCES responsibilities(task_id) ON DELETE CASCADE` | |
| `title` | `text` | `NOT NULL` | |
| `instruction` | `text` | `NOT NULL` | Restricted read-only operational guidance |
| `source_type` | `text` | `NOT NULL` | `fictional_owner_interview`, `ai_interview_draft`, `owner_authored`, `uploaded_doc_extract` |
| `approved` | `boolean` | `NOT NULL DEFAULT false` | Syncs with `responsibilities.documentation_status` |
| `last_reviewed` | `date` | `NOT NULL` | |
| `allowed_use` | `text` | `NOT NULL DEFAULT 'authorized successor read-only guidance'` | |
| `synthetic` | `boolean` | `NOT NULL DEFAULT false` | |

---

#### `decision_memory`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `decision_id` | `text` | `PRIMARY KEY` | e.g., `P001-D02` |
| `person_id` | `text` | `NOT NULL REFERENCES twins(person_id) ON DELETE CASCADE` | |
| `task_id` | `text` | `NOT NULL REFERENCES responsibilities(task_id) ON DELETE CASCADE` | |
| `condition` | `text` | `NOT NULL` | Trigger condition |
| `approved_instruction` | `text` | `NOT NULL` | Owner-approved decision policy |
| `source_type` | `text` | `NOT NULL` | `synthetic_policyholder_instruction`, `owner_authored`, `ai_interview_draft` |
| `approved` | `boolean` | `NOT NULL DEFAULT false` | Never inferred personality without explicit approval |
| `synthetic` | `boolean` | `NOT NULL DEFAULT false` | |

---

#### `access_grants`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `grant_id` | `text` | `PRIMARY KEY` | e.g., `P001-G02` |
| `person_id` | `text` | `NOT NULL REFERENCES twins(person_id) ON DELETE CASCADE` | |
| `task_id` | `text` | `NOT NULL REFERENCES responsibilities(task_id) ON DELETE CASCADE` | |
| `successor_id` | `text` | `NOT NULL REFERENCES successors(successor_id) ON DELETE CASCADE` | |
| `scope` | `text` | `NOT NULL DEFAULT 'read_instruction_and_prepare_only' CHECK (scope IN ('read_instruction_and_prepare_only'))` | No write/payment grants supported |
| `status` | `text` | `NOT NULL DEFAULT 'pending' CHECK (status IN ('approved','pending','revoked'))` | |
| `synthetic` | `boolean` | `NOT NULL DEFAULT false` | |
| | | `UNIQUE (task_id, successor_id)` | |

> **Database Trigger Invariant (`trg_enforce_verified_successor_on_grant`):** Rejects `INSERT` or `UPDATE` setting `access_grants.status = 'approved'` unless the referenced `successors.identity_status = 'verified'` (matching the invariant verified in `validate_datasets.py`).

---

#### `insurance_policies`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `policy_id` | `text` | `PRIMARY KEY` | e.g., `P001-POL1` |
| `person_id` | `text` | `NOT NULL REFERENCES twins(person_id) ON DELETE CASCADE` | |
| `issuer` | `text` | `NOT NULL` | Synthetic rows must say `Fictional VIZHI Demo Insurer (NOT real)` |
| `product_type` | `text` | `NOT NULL` | e.g., `illustrative_term_life` |
| `uin` | `text` | `NULL` | Optional real policy UIN for user policies; `NULL` for synthetic policies |
| `currency` | `text` | `NOT NULL DEFAULT 'INR'` | |
| `sum_assured_inr` | `bigint` | `NOT NULL CHECK (sum_assured_inr >= 0)` | |
| `monthly_premium_inr` | `integer` | `NOT NULL CHECK (monthly_premium_inr >= 0)` | |
| `status` | `text` | `NOT NULL CHECK (status IN ('in_force','status_unconfirmed','lapsed','pending_review'))` | |
| `beneficiary_reference` | `text` | `REFERENCES successors(successor_id)` | Nominee tag only — **never grants operational authority** |
| `covered_event_demo` | `text` | `NOT NULL DEFAULT 'death_only_subject_to_review'` | |
| `synthetic` | `boolean` | `NOT NULL DEFAULT false` | |

---

#### `dependency_graph_edges`
Explicit graph edge store hydrated from `dependency_graph.jsonl` (and recomputed on live edits) to avoid JSON blob drift while supporting exact NetworkX & React Flow parity:
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `edge_id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | |
| `person_id` | `text` | `NOT NULL REFERENCES twins(person_id) ON DELETE CASCADE` | |
| `source_node_id` | `text` | `NOT NULL` | |
| `source_node_type` | `text` | `NOT NULL CHECK (source_node_type IN ('person','responsibility','successor','dependent','financial_obligation','insurance_policy'))` | |
| `target_node_id` | `text` | `NOT NULL` | |
| `target_node_type` | `text` | `NOT NULL CHECK (target_node_type IN ('person','responsibility','successor','dependent','financial_obligation','insurance_policy'))` | |
| `edge_type` | `text` | `NOT NULL CHECK (edge_type IN ('owns_responsibility','requires','designated_backup','policy_reference','associated_obligation','supports'))` | |
| `synthetic` | `boolean` | `NOT NULL DEFAULT false` | |

---

### 2.2 AI Interview & Knowledge Vault Vector Tables

#### `interview_sessions` & `interview_turns`
- `interview_sessions`: `session_id (uuid PK)`, `person_id (FK -> twins)`, `status ('active'|'completed')`, `target_task_ids (text[])`, `synthetic (bool)`, `created_at`.
- `interview_turns`: `turn_id (uuid PK)`, `session_id (FK)`, `turn_index (int)`, `speaker ('assistant'|'fictional_owner'|'owner')`, `text (text)`, `extracted_draft_json (jsonb)`, `created_at`.

#### `vault_documents` & `vault_chunks`
- `vault_documents`: `doc_id (uuid PK)`, `person_id (FK -> twins)`, `title`, `storage_path`, `mime_type`, `sha256`, `classification ('restricted')`, `approved (bool)`, `created_at`.
- `vault_chunks`: `chunk_id (uuid PK)`, `person_id (FK -> twins)`, `source_kind ('procedure'|'decision_memory'|'vault_document')`, `source_ref_id (text)`, `task_id (text NULL)`, `content (text)`, `embedding vector(768)` (Gemini embedding `output_dimensionality=768`), `approved (bool)`, `created_at`.
  - Index: `CREATE INDEX idx_vault_chunks_embedding ON vault_chunks USING hnsw (embedding vector_cosine_ops);`

---

### 2.3 Simulation, Continuity Events, Recovery & Audit Tables

#### `simulation_runs`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `simulation_id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | |
| `person_id` | `text` | `NOT NULL REFERENCES twins(person_id) ON DELETE CASCADE` | |
| `horizon_days` | `integer` | `NOT NULL CHECK (horizon_days > 0)` | `7`, `30`, `90`, or custom |
| `as_of_date` | `date` | `NOT NULL` | |
| `simulation_only` | `boolean` | `NOT NULL DEFAULT true CHECK (simulation_only = true)` | **Enforced invariant:** simulations never become real events |
| `due_tasks` | `integer` | `NOT NULL` | |
| `transferable_tasks` | `integer` | `NOT NULL` | |
| `blocked_tasks` | `integer` | `NOT NULL` | |
| `not_due_tasks` | `integer` | `NOT NULL` | |
| `blocked_scheduled_amount_inr` | `bigint` | `NOT NULL` | Illustrative amount requiring attention |
| `readiness_percent` | `numeric(5,1)` | `NULL` | `NULL` when `due_tasks = 0` |
| `task_statuses` | `jsonb` | `NOT NULL` | Map `{task_id: status}` |
| `created_at` | `timestamptz` | `NOT NULL DEFAULT now()` | |

#### `continuity_events` & `independent_reviews`
- `continuity_events`:
  - `event_id (uuid PK)`
  - `person_id (text FK -> twins)`
  - `event_type (text CHECK (event_type IN ('death','incapacity','hypothetical_absence')))`
  - `event_verified (boolean NOT NULL DEFAULT false)`
  - `evidence_summary (text)` (reference IDs/metadata only; no raw sensitive medical docs)
  - `submitted_by_user_id (uuid)`
  - `created_at (timestamptz)`
- `independent_reviews`:
  - `review_id (uuid PK)`
  - `event_id (uuid FK -> continuity_events)`
  - `reviewer_user_id (uuid NOT NULL)`
  - `independent_reviewer_approved (boolean NOT NULL DEFAULT false)`
  - `legal_authority_confirmed (boolean NOT NULL DEFAULT false)`
  - `successor_id (text FK -> successors)`
  - `review_notes (text)`
  - `reviewed_at (timestamptz NOT NULL DEFAULT now())`
  - Constraint: `reviewer_user_id` must differ from `continuity_events.submitted_by_user_id` (dual-control separation of duties).

#### `recovery_workflows` & `recovery_actions`
- `recovery_workflows`: `workflow_id (uuid PK)`, `person_id (FK)`, `mode ('simulation_only'|'verified_continuity')`, `simulation_id (uuid NULL)`, `event_id (uuid NULL)`, `agent_summary (text)`, `created_at`.
- `recovery_actions`: `action_id (uuid PK)`, `workflow_id (uuid FK)`, `task_id (text FK)`, `reason (text)`, `recommendation (text)`, `priority ('high'|'medium'|'low')`, `due_in_days (int)`, `requires_human_approval (boolean NOT NULL DEFAULT true CHECK (requires_human_approval = true))`, `external_action_allowed (boolean NOT NULL DEFAULT false CHECK (external_action_allowed = false))`, `human_approved_by (uuid NULL)`, `human_approved_at (timestamptz NULL)`.

#### `authorization_audit_logs` (Append-Only Immutable Table)
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `audit_id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | |
| `occurred_at` | `timestamptz` | `NOT NULL DEFAULT now()` | |
| `person_id` | `text` | `NOT NULL` | |
| `successor_id` | `text` | `NULL` | |
| `event_id` | `uuid` | `NULL` | |
| `task_id` | `text` | `NULL` | |
| `event_type` | `text` | `NOT NULL` | |
| `requested_action` | `text` | `NOT NULL` | |
| `checks_snapshot` | `jsonb` | `NOT NULL` | Snapshot of all 7 boolean gates |
| `decision` | `text` | `NOT NULL CHECK (decision IN ('allow_read_only','deny'))` | |
| `denial_reason` | `text` | `NULL` | Explicit code when `deny` |
| `actor_user_id` | `uuid` | `NULL` | |

> **Immutability Rule:** `REVOKE UPDATE, DELETE ON authorization_audit_logs FROM anon, authenticated;` plus a PostgreSQL `BEFORE UPDATE OR DELETE` trigger raising an exception even for privileged non-superuser roles.

---

### 2.4 Isolated Insurance Corpus Tables (`insurance_corpus` schema or prefixed public reference)

#### `insurance_corpus_sources`
Maps 1:1 to `InsuranceCorpus/source_manifest.json` (13 rows):
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `source_id` | `text` | `PRIMARY KEY` | e.g., `LIC01`, `HDFC01`, `IRDAI01`, `SBI01`, `GOV01` |
| `issuer` | `text` | `NOT NULL` | |
| `title` | `text` | `NOT NULL` | |
| `category` | `text` | `NOT NULL` | |
| `url` | `text` | `NOT NULL` | Official source URL |
| `effective_url` | `text` | `NULL` | |
| `retrieved_on` | `date` | `NOT NULL` | `2026-12-23` |
| `jurisdiction` | `text` | `NOT NULL DEFAULT 'India'` | |
| `rights` | `text` | `NOT NULL` | |
| `status` | `text` | `NOT NULL CHECK (status IN ('downloaded','not_downloaded'))` | 9 downloaded, 4 not_downloaded |
| `local_file` | `text` | `NULL` | Relative path inside `InsuranceCorpus` |
| `sha256` | `text` | `NULL` | Verified SHA-256 hex for downloaded files |
| `bytes` | `bigint` | `NULL` | |
| `download_note` | `text` | `NULL` | Reason when `not_downloaded` |

#### `insurance_corpus_chunks`
Populated primarily from `InsuranceCorpus/rag_reference_notes.jsonl` (`RAG001`–`RAG013`):
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `note_id` | `text` | `PRIMARY KEY` | `RAG001`–`RAG013` |
| `source_id` | `text` | `NOT NULL REFERENCES insurance_corpus_sources(source_id)` | |
| `issuer` | `text` | `NOT NULL` | |
| `source_url` | `text` | `NOT NULL` | |
| `topic` | `text` | `NOT NULL` | |
| `locator` | `text` | `NOT NULL` | Exact section/page locator |
| `text` | `text` | `NOT NULL` | |
| `jurisdiction` | `text` | `NOT NULL` | `India` |
| `policy_uin_or_version` | `text` | `NULL` | e.g., `512N351V01`, `512N351V02` |
| `note_origin` | `text` | `NOT NULL` | `assistant_paraphrase_of_official_public_reference` |
| `retrieve_as` | `text` | `NOT NULL` | `general_reference_only` |
| `source_retrieved_on` | `date` | `NOT NULL` | `2026-12-23` |
| `embedding` | `vector(768)` | `NOT NULL` | Cosine HNSW indexed |

---

## 3. Row-Level Security (RLS) & Access Control Matrix

Enable RLS on **every table** (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`).

| Table Group | Anonymous (`anon`) | Authenticated Twin Owner | Authenticated Successor | Independent Reviewer | Backend (`service_role` / PDP) |
|---|---|---|---|---|---|
| `twins` (live, `synthetic = false`) | Denied | `SELECT, INSERT, UPDATE, DELETE` where `owner_user_id = auth.uid()` | `SELECT` non-sensitive header only if linked in `successors` | `SELECT` header only during active review | Full scoped access |
| `twins` (`synthetic = true`) | `SELECT` (read-only demo showcase) | `SELECT` (read-only demo showcase) | Denied unless explicitly in demo mode | N/A | Seed & read |
| `procedures`, `decision_memory`, `vault_documents`, `vault_chunks` | Denied on live; **Denied on restricted demo without Authz pass** | Full CRUD for own twin (`owner_user_id = auth.uid()`) | `SELECT` **ONLY** via `fn_is_successor_authorized(task_id, auth.uid())` returning `true` | Denied (separation of duties) | Reads via explicit PDP check |
| `access_grants`, `successors` | Denied on live | Owner CRUD (`approved` grant blocked unless `identity_status = 'verified'`) | `SELECT` own successor row/grant status | Read-only verification metadata | Full verification workflow |
| `continuity_events`, `independent_reviews` | Denied | `SELECT` own events | `SELECT` own submitted requests | `INSERT`/`UPDATE` review approval where `reviewer_user_id != submitted_by_user_id` | Full orchestration |
| `authorization_audit_logs` | Denied | `SELECT` own twin's logs | `SELECT` own actor attempts | `SELECT` reviewed events | `INSERT` only (no update/delete) |
| `insurance_corpus_*` | `SELECT` (public reference only) | `SELECT` | `SELECT` | `SELECT` | Ingest & vector query |

### Database-Level Fail-Closed Helper Function (`fn_is_successor_authorized`)
Even if a client ever attempts direct Supabase REST access to `procedures`, RLS delegates to a `SECURITY DEFINER` PostgreSQL predicate verifying all 7 conditions against `continuity_events`, `independent_reviews`, `successors`, and `access_grants`—ensuring defense-in-depth at both the FastAPI layer and PostgreSQL layer.
