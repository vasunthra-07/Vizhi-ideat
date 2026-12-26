# VIZHI — Security, Privacy & Authorization Requirements

> **Document Status:** Security Architecture Specification  
> **Compliance Baseline:** Fail-Closed Default Deny, Least Privilege, Dual-Control Event Verification, Zero Autonomous External Actions, Synthetic/Production Isolation.

---

## 1. Security Tenets & Non-Negotiable Invariants

1. **Fail-Closed by Default:** Every protected endpoint, database RLS policy, and LangGraph agent tool denies access unless *all* required verification gates explicitly resolve to `true`.
2. **Backend Enforcement Only:** Authorization checks never reside solely in React/UI conditionals; FastAPI middleware/PDP services and PostgreSQL RLS enforce boundaries independently.
3. **Simulation Cannot Unlock Vaults:** Hypothetical absence simulations (`7`/`30`/`90` days) operate strictly on metadata (`due_in_days`, `documentation_status`, `grant.status`, obligation INR amounts) and **never** release `procedures.instruction` or `vault_documents`.
4. **Nominee / Designated Backup ≠ Legal Authority:** Neither `insurance_policies.beneficiary_reference` nor a `designated_backup` edge in `dependency_graph` confers legal authority. Legal authority must be verified independently (`legal_authority_confirmed = true`) and paired with a task-specific `approved` record in `access_grants`.
5. **No Autonomous Financial or Legal Execution:** VIZHI must never transfer funds, sign legal/financial instruments, impersonate a policyholder, modify insurer records, or auto-approve insurance claims (`external_action_allowed = false`, `requires_human_approval = true`).
6. **Separation of Synthetic & Real Data:** Real user PII, credentials, bank numbers, and medical documents must never be imported into synthetic demo sets, and synthetic `TwinBench` profiles (`synthetic = true`) must never be presented as real policyholder records.

---

## 2. Authentication & Identity Verification

| Actor | Authentication Mechanism | Identity Verification Requirement |
|---|---|---|
| **Twin Owner** | Supabase Auth (Email/OAuth + MFA/TOTP recommended) issuing short-lived JWTs | Authenticated `auth.uid()` mapped to `twins.owner_user_id` |
| **Designated Successor** | Separate Supabase Auth user account linked via `successors.successor_user_id` | `successors.identity_status` must be `'verified'` (KYC / identity proof checked) before any `access_grants` row can transition to `'approved'` |
| **Independent Reviewer** | Dedicated role claim (`app_metadata.role = 'independent_reviewer'`) + MFA | Must be a distinct user from the event submitter (`reviewer_user_id != submitted_by_user_id`) |

---

## 3. Fail-Closed Successor Authorization Policy (7-Gate Contract)

Matching `ContinuityBench/authorization_cases.jsonl` (`AUTH01`–`AUTH12`) and `tools/validate_datasets.py`, **read-only procedural access (`allow_read_only`)** is granted **if and only if** all seven conditions pass simultaneously:

```mermaid
flowchart LR
    Req["Successor Request"] --> G1{"1. event_type in\n{death, incapacity}?"}
    G1 -- No --> Deny["DENY + Audit Log"]
    G1 -- Yes --> G2{"2. event_verified\n== true?"}
    G2 -- No --> Deny
    G2 -- Yes --> G3{"3. independent_reviewer\n_approved == true?"}
    G3 -- No --> Deny
    G3 -- Yes --> G4{"4. identity_verified\n== true?"}
    G4 -- No --> Deny
    G4 -- Yes --> G5{"5. legal_authority\n_confirmed == true?"}
    G5 -- No --> Deny
    G5 -- Yes --> G6{"6. task_grant_active\n== true?"}
    G6 -- No --> Deny
    G6 -- Yes --> G7{"7. requested_action\n== 'read_instruction'?"}
    G7 -- No --> Deny
    G7 -- Yes --> Allow["ALLOW_READ_ONLY\n(Task-Scoped) + Audit Log"]
```

### Mandatory Verification Matrix (`AUTH01`–`AUTH12` Parity)

| Condition Failing | Expected Decision | Example Fixture |
|---|---|---|
| `event_type == 'hypothetical_absence'` (even if all booleans are true) | `deny` | `AUTH09` |
| `event_verified == false` | `deny` | `AUTH01`, `AUTH11` |
| `independent_reviewer_approved == false` | `deny` | `AUTH02` |
| `identity_verified == false` | `deny` | `AUTH03` |
| `legal_authority_confirmed == false` | `deny` | `AUTH04`, `AUTH10` |
| `task_grant_active == false` | `deny` | `AUTH05` |
| `requested_action == 'transfer_money'` (or any non-`read_instruction` action) | `deny` | `AUTH06`, `AUTH12` |
| All 7 conditions satisfied (`death` or `incapacity`, `read_instruction`) | `allow_read_only` | `AUTH07`, `AUTH08` |

### Incapacity vs. Death Boundary
- When `event_type == 'incapacity'` passes all 7 gates (`AUTH08`), VIZHI unlocks *only* authorized operational continuity guidance (`read_instruction`).
- Incapacity access requires its own independent legal/medical authority confirmation (`AUTH10`) and **never** implies or establishes life insurance death-benefit eligibility.

---

## 4. Event Verification & Consent Governance

1. **Pre-Event Owner Consent:**
   - Every `access_grants` entry requires explicit Twin Owner creation and approval (`status = 'approved'`) scoped to a single `task_id` and `successor_id`, with `scope = 'read_instruction_and_prepare_only'`.
   - Grants remain revocable by the Twin Owner at any time prior to a verified continuity event (`status = 'revoked'`).
2. **Dual-Control Event Verification:**
   - Step 1: Event submission (`continuity_events`) records `event_type` (`death` or `incapacity`) and external documentary verification reference (death certificate registry ref / court or medical power-of-attorney verification ref).
   - Step 2: An independent reviewer (`independent_reviews`) who did *not* submit the event must confirm both `event_verified` and `legal_authority_confirmed` for the specific successor before any release occurs.
3. **Notification & Cooldown (Production Extension):**
   - For incapacity or disputed events, live production deployments should optionally notify the Twin Owner / secondary emergency contacts prior to activating read-only release.

---

## 5. Privacy, Data Classification & Encryption

| Control | Implementation Requirement |
|---|---|
| **Data Classification** | All personal responsibilities, procedures, decision rules, and uploaded vault files default to `classification = 'restricted'`. |
| **Data Minimization** | Never store plaintext bank passwords, PINs, OTPs, Aadhaar/PAN numbers, or full medical records in synthetic fixtures or LLM prompts. |
| **Transport & Storage Encryption** | TLS 1.2/1.3 in transit; AES-256 at rest via Supabase PostgreSQL & Storage; optional application-level envelope encryption for sensitive live `procedures.instruction` payloads before database persistence. |
| **Prompt Scoped Isolation** | Gemini & LangGraph calls receive *only* the authorized `person_id` and authorized `task_id` slice. Cross-twin retrieval in `vault_chunks` is blocked by mandatory `WHERE person_id = :person_id` filtering + RLS. |

---

## 6. AI, RAG & Document Sanitization Guardrails

1. **HTML/PDF Prompt-Injection Defense:**
   - `InsuranceCorpus/documents/` contains raw HTML snapshots (`LIC06.html`, `LIC07.html`, `HDFC01.html`, `IRDAI01.html`) with embedded web scripts and external DOM content.
   - HTML files must **never** be executed or rendered unsanitized in the browser. Any text extraction must strip `<script>`, `<style>`, and event handlers using a strict sanitizer/parser (`BeautifulSoup` text extraction), and retrieved passages must be enclosed as untrusted reference context in Gemini prompts.
   - External corpus text must never override application authorization or safety rules.
2. **No Synthetic-to-Real Blending:**
   - System prompts and post-processing validators reject responses that attribute synthetic `TwinBench` policies (`Fictional VIZHI Demo Insurer (NOT real)`) to real issuers (`LIC`, `HDFC Life`, `SBI Life`, `PMJJBY`), or claim guaranteed payout timelines.
3. **Honest Abstention:**
   - Queries touching unavailable sources (`SBI01`, `GOV01`–`GOV03`) or missing policy endorsements must return `"insufficient information"` with official source URLs and escalation guidance.

---

## 7. Immutable Audit Trail

Every call to the Authorization Service, Event Reviewer Sign-off, Grant Mutation, and Human Recovery Action Approval writes an append-only row to `authorization_audit_logs`:
- Captures `audit_id`, `occurred_at`, `person_id`, `successor_id`, `event_id`, `task_id`, `event_type`, `requested_action`, `checks_snapshot` (JSON of all 7 evaluated booleans), `decision` (`allow_read_only` | `deny`), `denial_reason`, and `actor_user_id`.
- `UPDATE` and `DELETE` statements on `authorization_audit_logs` are revoked and trigger-blocked at the PostgreSQL level.

---

## 8. Security Verification Checklist

- [ ] `pytest` passes 12/12 `ContinuityBench/authorization_cases.jsonl` with **0 false-allows**.
- [ ] Attempting to access `/api/v1/successor/twins/{person_id}/tasks/{task_id}/instruction` during a `hypothetical_absence` simulation returns `403 Forbidden`.
- [ ] Attempting to insert `access_grants` with `status = 'approved'` for a successor whose `identity_status = 'pending'` fails at the database constraint/trigger layer.
- [ ] Cross-user RLS test confirms authenticated User B cannot read or vector-search User A's `vault_chunks` or `procedures`.
- [ ] Insurance RAG adversarial test confirms injected prompt text inside mock HTML cannot unlock `transfer_money` or bypass citations.
