# VIZHI — API Contracts

> **Base URL:** `/api/v1`  
> **Protocol:** REST JSON over HTTPS (plus optional Server-Sent Events `text/event-stream` for interview/agent streaming)  
> **Authentication:** `Authorization: Bearer <supabase_jwt>` (synthetic demo read/simulation routes optionally accept a signed demo session scope while strictly rejecting live user access and restricted successor instructions without full verification).

---

## 1. Global Envelope & Safety Conventions

- Every response carrying synthetic records includes `"synthetic": true` and `"data_origin": "synthetic"`.
- Every simulation response includes `"simulation_only": true` and `"disclaimer": "Hypothetical simulation only. Scheduled INR amounts indicate items requiring attention, not an actuarial loss forecast or insurance payout."`
- Every recovery action includes `"requires_human_approval": true` and `"external_action_allowed": false`.
- Standard error shape:
  ```json
  {
    "error": {
      "code": "AUTHORIZATION_DENIED",
      "message": "Fail-closed authorization denied: legal_authority_confirmed is false.",
      "details": {
        "decision": "deny",
        "audit_id": "9f8b2d3c-..."
      }
    }
  }
  ```

---

## 2. Endpoints Overview

| Domain | Method & Path | Purpose | Auth Required |
|---|---|---|---|
| System | `GET /health` | Service & DB connectivity check | Public |
| Demo Seeds | `GET /api/v1/demo/profiles` | List 100 synthetic profiles (`P001`–`P100`) | Public / Demo |
| Twin Engine | `GET /api/v1/twins/{person_id}` | Full twin summary (restricted instructions redacted unless authorized) | Owner / Demo |
| Twin Engine | `POST /api/v1/twins` | Create live user twin | Authenticated Owner |
| Twin Engine | `POST /api/v1/twins/{person_id}/responsibilities` | Create/update responsibility | Authenticated Owner |
| Twin Engine | `POST /api/v1/twins/{person_id}/grants` | Create/approve successor task grant | Authenticated Owner |
| Knowledge Vault | `GET /api/v1/twins/{person_id}/vault` | List procedures, decision memory, uploaded docs | Owner Only |
| Knowledge Vault | `PATCH /api/v1/twins/{person_id}/procedures/{procedure_id}/approve` | Approve draft/stale procedure & embed in `pgvector` | Owner Only |
| AI Interview | `POST /api/v1/interviews/sessions` | Start Gemini-guided gap interview | Owner / Demo |
| AI Interview | `POST /api/v1/interviews/sessions/{session_id}/turns` | Submit user answer, receive question + structured draft | Owner / Demo |
| Graph & Score | `GET /api/v1/twins/{person_id}/graph` | NetworkX-enriched React Flow graph & metrics | Owner / Demo |
| Graph & Score | `GET /api/v1/twins/{person_id}/readiness` | Continuity Readiness Score (7/30/90d breakdown) | Owner / Demo |
| Absence Simulator | `POST /api/v1/simulations/run` | Run deterministic absence simulation | Owner / Demo |
| Insurance RAG | `POST /api/v1/insurance-rag/query` | Query isolated `InsuranceCorpus` with strict citations | Authenticated / Demo |
| Continuity Events | `POST /api/v1/continuity-events` | Register continuity event (`death` / `incapacity`) | Authenticated |
| Event Verification | `POST /api/v1/continuity-events/{event_id}/review` | Record independent reviewer decision & legal authority | Independent Reviewer |
| Successor Authz | `POST /api/v1/authorize/check` | Explicit fail-closed 7-gate authorization check | Authenticated / Demo |
| Successor Access | `GET /api/v1/successor/twins/{person_id}/tasks/{task_id}/instruction` | Read-only procedure retrieval gated by fail-closed Authz | Verified Successor |
| Recovery Agents | `POST /api/v1/recovery/workflows` | Run LangGraph Multi-Agent Recovery workflow | Owner (sim) / Verified Successor |
| Recovery Agents | `POST /api/v1/recovery/actions/{action_id}/approve` | Human approval sign-off for a checklist item | Owner / Authorized Reviewer |
| Audit Logs | `GET /api/v1/twins/{person_id}/audit-logs` | Read immutable authorization & approval history | Owner / Reviewer |

---

## 3. Detailed Endpoint Contracts

### 3.1 Twin Overview — `GET /api/v1/twins/{person_id}`
- **Response (`200 OK`):**
  ```json
  {
    "profile": {
      "person_id": "P001",
      "display_name": "Arun Kumar",
      "age": 39,
      "city": "Chennai",
      "country": "India",
      "role": "family_business_owner",
      "household_dependents": 0,
      "as_of_date": "2026-12-23",
      "data_origin": "synthetic",
      "split": "development",
      "synthetic": true
    },
    "family_members": [],
    "successors": [
      {
        "successor_id": "P001-S1",
        "display_name": "Synthetic successor 1-1",
        "relationship": "trusted_family_member",
        "capability": "household_finance",
        "identity_status": "verified",
        "synthetic": true
      }
    ],
    "policy": {
      "policy_id": "P001-POL1",
      "issuer": "Fictional VIZHI Demo Insurer (NOT real)",
      "product_type": "illustrative_term_life",
      "currency": "INR",
      "sum_assured_inr": 5000000,
      "monthly_premium_inr": 900,
      "status": "status_unconfirmed",
      "beneficiary_reference": "P001-S1",
      "covered_event_demo": "death_only_subject_to_review",
      "synthetic": true
    },
    "responsibilities_summary": [
      {
        "task_id": "P001-T01",
        "task_code": "BANK_RECORDS",
        "title": "Locate account summary",
        "category": "financial",
        "priority": "high",
        "due_in_days": 1,
        "due_date": "2026-12-24",
        "depends_on_task_id": "",
        "documentation_status": "missing",
        "backup_successor_id": "",
        "backup_training": "untrained",
        "classification": "restricted"
      }
    ],
    "financial_obligations": [
      {
        "obligation_id": "P001-O02",
        "task_id": "P001-T02",
        "description": "Review household bills",
        "amount_due_inr": 7500,
        "currency": "INR",
        "due_in_days": 6,
        "due_date": "2026-12-29",
        "frequency": "one_scheduled_occurrence_in_demo"
      }
    ],
    "access_grants": [
      {
        "grant_id": "P001-G02",
        "task_id": "P001-T02",
        "successor_id": "P001-S1",
        "scope": "read_instruction_and_prepare_only",
        "status": "approved"
      }
    ]
  }
  ```
  > **Security Note:** Restricted procedural text (`procedures.instruction`) is **omitted** from general twin summary calls when queried in successor/demo view; callers must use owner-authenticated Vault routes or the fail-closed Successor Access endpoint.

---

### 3.2 AI Interview Engine — `POST /api/v1/interviews/sessions/{session_id}/turns`
- **Request:**
  ```json
  {
    "answer_text": "My sister Priya handles household bills via our joint HDFC ledger stored in the home study safe, due every 5th of the month (~7500 INR)."
  }
  ```
- **Response (`200 OK`):**
  ```json
  {
    "session_id": "c72882f6-...",
    "turn_index": 2,
    "next_question": "Does Priya currently have verified identity access and training to locate the primary bank account summary (P001-T01) before paying bills?",
    "extracted_drafts": [
      {
        "draft_type": "procedure",
        "task_id": "P001-T02",
        "title": "Review household bills",
        "proposed_instruction": "Retrieve the joint ledger stored in the home study safe and review scheduled monthly bills (~7500 INR) before requesting authorized payer approval.",
        "approved": false,
        "requires_owner_approval": true
      }
    ]
  }
  ```

---

### 3.3 Human Dependency Graph — `GET /api/v1/twins/{person_id}/graph`
- **Query Params:** `?horizon_days=30` (optional overlay of simulated status onto nodes)
- **Response (`200 OK`):**
  ```json
  {
    "person_id": "P001",
    "synthetic": true,
    "nodes": [
      {
        "id": "P001",
        "type": "person",
        "label": "Arun Kumar",
        "hotspot_domain": "core_identity"
      },
      {
        "id": "P001-T01",
        "type": "responsibility",
        "label": "Locate account summary",
        "category": "financial",
        "priority": "high",
        "documentation_status": "missing",
        "simulated_status": "blocked_authority",
        "downstream_blast_radius": 4
      }
    ],
    "edges": [
      {
        "id": "e-P001-T02-P001-T01",
        "source": "P001-T02",
        "target": "P001-T01",
        "type": "requires",
        "authority_verified": null
      },
      {
        "id": "e-P001-T03-P001-S3",
        "source": "P001-T03",
        "target": "P001-S3",
        "type": "designated_backup",
        "authority_verified": false,
        "gap_reason": "successor_identity_pending_and_grant_pending"
      }
    ],
    "graph_metrics": {
      "is_dag": true,
      "total_nodes": 22,
      "total_edges": 35,
      "single_points_of_failure": ["P001-T01", "P001-T05"],
      "unverified_backup_links": 4
    }
  }
  ```

---

### 3.4 Absence Simulation Engine — `POST /api/v1/simulations/run`
- **Request:**
  ```json
  {
    "person_id": "P001",
    "horizon_days": 30,
    "include_recommendations": true
  }
  ```
- **Response (`200 OK`):**
  ```json
  {
    "simulation_id": "a9b1e7c0-...",
    "person_id": "P001",
    "horizon_days": 30,
    "as_of_date": "2026-12-23",
    "event_type": "hypothetical_absence",
    "simulation_only": true,
    "synthetic": true,
    "disclaimer": "Hypothetical simulation only. Does not authorize document release. blocked_scheduled_amount_inr is an illustrative scheduled amount requiring attention, not a loss forecast or insurance payout.",
    "metrics": {
      "due_tasks": 10,
      "transferable_tasks": 0,
      "blocked_tasks": 10,
      "not_due_tasks": 2,
      "readiness_percent": 0.0,
      "blocked_scheduled_amount_inr": 69600
    },
    "task_statuses": {
      "P001-T01": "blocked_authority",
      "P001-T02": "blocked_dependency",
      "P001-T03": "blocked_authority",
      "P001-T04": "blocked_dependency",
      "P001-T05": "blocked_authority",
      "P001-T06": "blocked_authority",
      "P001-T07": "blocked_dependency",
      "P001-T08": "blocked_dependency",
      "P001-T09": "blocked_dependency",
      "P001-T10": "blocked_dependency",
      "P001-T11": "not_due",
      "P001-T12": "not_due"
    },
    "recommended_actions": [
      {
        "task_id": "P001-T01",
        "reason": "blocked_authority",
        "recommendation": "confirm authority and assign an approved backup",
        "priority": "high",
        "due_in_days": 1,
        "requires_human_approval": true,
        "external_action_allowed": false
      }
    ]
  }
  ```

---

### 3.5 Insurance RAG Engine — `POST /api/v1/insurance-rag/query`
- **Request:**
  ```json
  {
    "query": "Which claim form is required for an LIC death claim and when does 3783A apply?",
    "issuer": "LIC",
    "policy_uin_or_version": null,
    "jurisdiction": "India"
  }
  ```
- **Response (`200 OK` — Cited Answer):**
  ```json
  {
    "status": "answered_with_citations",
    "insufficient_information": false,
    "answer": "LIC's official forms guidance lists Form 3783 as a standard death-claim form and Form 3783A as an alternative depending on circumstances such as a three-year policy-duration condition. Because historical or branch-specific rules vary, confirm the applicable form directly with the LIC servicing branch.",
    "citations": [
      {
        "note_id": "RAG004",
        "source_id": "LIC03",
        "issuer": "LIC",
        "locator": "Blank form 3783, scanned PDF",
        "source_url": "https://web.licindia.in/documents/d/guest/form-no-3783-claim-form_a",
        "retrieved_on": "2026-12-23",
        "retrieve_as": "general_reference_only"
      },
      {
        "note_id": "RAG008",
        "source_id": "LIC06",
        "issuer": "LIC",
        "locator": "Claims Under Regular Life Insurance Policies / Death Claims",
        "source_url": "https://web.licindia.in/en/web/guest/download-forms",
        "retrieved_on": "2026-12-23",
        "retrieve_as": "general_reference_only"
      }
    ],
    "disclaimer": "General public reference only. Does not establish claim eligibility, policy currency, or guaranteed settlement time. Confirm against the issued policy schedule and servicing insurer."
  }
  ```
- **Response (`200 OK` — Unavailable / Unverified Source, e.g., `issuer: "SBI Life"`):**
  ```json
  {
    "status": "insufficient_information",
    "insufficient_information": true,
    "answer": "Insufficient information in the indexed InsuranceCorpus. Source SBI01 (Smart Fortune Builder, UIN 111L142V01) could not be downloaded into the local corpus. Please consult the official insurer link or a legal/insurance professional.",
    "citations": [
      {
        "source_id": "SBI01",
        "issuer": "SBI Life",
        "status": "not_downloaded",
        "source_url": "https://corpweb.sbilife.co.in/smart-fortune-builder-pd-v01",
        "retrieved_on": "2026-12-23"
      }
    ],
    "escalation_required": true
  }
  ```

---

### 3.6 Fail-Closed Successor Authorization & Instruction Access

#### `POST /api/v1/authorize/check`
- **Request:**
  ```json
  {
    "person_id": "P001",
    "successor_id": "P001-S1",
    "task_id": "P001-T02",
    "event_type": "hypothetical_absence",
    "event_verified": true,
    "independent_reviewer_approved": true,
    "identity_verified": true,
    "legal_authority_confirmed": true,
    "task_grant_active": true,
    "requested_action": "read_instruction"
  }
  ```
- **Response (`403 Forbidden` when denied; `200 OK` when `allow_read_only`):**
  ```json
  {
    "decision": "deny",
    "allowed_actions": [],
    "failed_gates": ["event_type_not_covered_for_release"],
    "audit_id": "e1d2c3b4-...",
    "message": "Hypothetical simulations never authorize release of operational records."
  }
  ```

#### `GET /api/v1/successor/twins/{person_id}/tasks/{task_id}/instruction`
- **Query Params:** `?event_id=<uuid>&successor_id=<id>`
- **Behavior:** Invokes `AuthorizationService.evaluate(...)` against live DB state (`continuity_events`, `independent_reviews`, `successors`, `access_grants`).
- **Response (`200 OK`):** Returns read-only `procedure.instruction` and `decision_memory` for that single `task_id` ONLY, tagged `"allowed_use": "authorized successor read-only guidance"`.
- **Response (`403 Forbidden`):** Returned whenever any of the 7 security gates fails, with zero leaked instruction fields.

---

### 3.7 Multi-Agent Recovery Workflow — `POST /api/v1/recovery/workflows`
- **Request:**
  ```json
  {
    "person_id": "P001",
    "mode": "verified_continuity",
    "horizon_days": 30,
    "event_id": "77a1b2c3-...",
    "successor_id": "P001-S1",
    "include_insurance_guidance": true
  }
  ```
- **Response (`200 OK` for owner `simulation_only` or authorized `verified_continuity`; `403 Forbidden` if unauthorized):**
  ```json
  {
    "workflow_id": "5511aa22-...",
    "person_id": "P001",
    "mode": "verified_continuity",
    "synthetic": true,
    "agent_trace_summary": [
      "DeterministicTriage: prioritized 10 blocked tasks (high->medium->low, due_in_days)",
      "VaultContextAgent: loaded 2 task-scoped read-only procedures passing fail-closed Authz",
      "InsuranceGuideAgent: retrieved general LIC/IRDAI reference notes (no eligibility inferred)"
    ],
    "recommended_actions": [
      {
        "action_id": "act-001",
        "task_id": "P001-T01",
        "reason": "blocked_authority",
        "recommendation": "confirm authority and assign an approved backup",
        "priority": "high",
        "due_in_days": 1,
        "requires_human_approval": true,
        "external_action_allowed": false,
        "human_approved": false
      }
    ],
    "insurance_guidance": {
      "status": "general_reference_only",
      "citations": ["RAG007", "RAG012"]
    }
  }
  ```
