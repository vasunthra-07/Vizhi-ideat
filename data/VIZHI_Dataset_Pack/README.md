# VIZHI Dataset Pack — v1.0
**Operational digital twin · insurance-linked continuity · human-authorized recovery**

Prepared 23 December 2026. This package is for VIZHI (formerly MEMENTO), not a physical-work verification platform.

## Quick start

1. Extract the ZIP into a local project directory such as `data/VIZHI_Dataset_Pack/`.
2. Read this README, then give Antigravity the file `ANTIGRAVITY_IMPORT_PROMPT.md`.
3. For the quickest prototype, load `TwinBench/digital_twins.jsonl` (one complete twin per line), and `ContinuityBench/absence_scenarios.jsonl`.
4. Implement the simulator yourself using the documented rules; keep expected outcomes and recovery workflows out of model inputs.
5. Load `InsuranceCorpus/rag_reference_notes.jsonl` into a separate retrieval index. The original PDFs and HTML snapshots are under `InsuranceCorpus/documents/`. Verify issuer rights before indexing original text; sanitize HTML as text, never execute it.
6. Run `python tools/validate_datasets.py` from this package. Python 3.10+; no third-party packages required. The validation script checks keys, graph references, expected outcomes, golden tests, authorization cases and file hashes.

## Three datasets

| Collection | Contents | Origin |
|---|---|---|
| TwinBench | 100 fictional twins, 1,200 tasks, 500 obligations, 300 successors, 100 graph snapshots and interviews | Generated using fixed seed 2718; no copied real personal records |
| InsuranceCorpus | Official Indian insurance PDFs and public webpage snapshots, source URLs, hashes, concise reference notes | Real public source files where successfully retrieved. See manifest for exact success/failure |
| ContinuityBench | 300 simulated scenarios (7/30/90 days each for 100 profiles); expected statuses, recovery recommendations; 12 hand-authored golden simulations and 12 access tests | Synthetic. Algorithmically labelled fixture data, not observed insurance claims |

## Data conventions

- All benchmark identities, documents attributed to owners, policies, obligations and scenarios are fictional. Any resemblance to actual individuals is coincidental.
- All amounts are INR; dates are ISO 8601, fixed to 2026-12-23 for reproducibility. A scheduled amount is one occurrence, not a projected recurring cash flow.
- `person_id` is the join key. Each task, obligation, successor and grant has an explicit ID. Empty CSV string means absent; booleans in CSV are `True`/`False`, JSON booleans are native.
- Person-level splits: development P001–P070, validation P071–P085, test P086–P100. Do not split rows randomly across persons; keep gold and authorization tests separate.
- The three horizons are separate hypothetical simulations, not observed longitudinal data. They do not authorize release of any record.
- Original insurer publications are distinct from the fictional policies. Never attribute a synthetic policy to LIC, HDFC Life, SBI Life or a government scheme.
- No real personal IDs, credentials, bank account numbers, actual medical records or private information are present. Official blank claim forms can contain empty fields for these; do not populate them using real identities.

## TwinBench file map

| File | Grain / purpose |
|---|---|
| digital_twins.jsonl | One nested, self-contained twin per person; preferred app seed |
| person_profiles.csv | One person; role, city, age, split, as-of date |
| family_members.csv | One fictional dependent |
| successor_profiles.csv | One designated successor; capability and verification status |
| responsibilities.csv | One task; due date/offset, priority, prerequisite, documentation and backup |
| financial_obligations.csv | One scheduled amount linked to task |
| access_grants.csv | One task-successor scope grant; approved/pending |
| insurance_policies.json | Fictional policy schedules; not validated contracts |
| business_processes.json | One synthetic instruction per documented task; approved or stale |
| decision_memory.json | Owner-approved fictional rules; no inferred personality |
| dependency_graph.jsonl | One graph per person, consisting of nodes and typed directed edges |
| interviews.jsonl | One short fictional interview per twin; demonstration only |

## Simulation rules (baseline specification)

For a person's tasks in dependency order, at horizon H days, apply the first matching rule.

1. If due_in_days > H: `not_due`.
2. If the prerequisite exists and is not transferable: `blocked_dependency`.
3. If a backup is absent or the backup lacks an approved grant for that task: `blocked_authority`.
4. If documentation_status is not approved: `blocked_knowledge`.
5. If backup_training is not ready: `blocked_training`.
6. Otherwise: `transferable` (means demonstrably ready in the fictional model, not authorized to execute real actions).

`due_tasks` = count excluding not_due. `blocked_tasks` = count of statuses beginning with blocked_. Readiness = 100 × transferable / due_tasks, rounded to 1 decimal; null if no task due.

`blocked_scheduled_amount_inr` = sum of scheduled obligation amounts linked to blocked tasks, once per obligation. This is an **illustrative amount requiring attention**, not a proven financial loss, premium, payout, or actuarial risk estimate. No interest or recurrence assumptions.

Suggested recovery actions map each blocked status to reviewing prerequisites, authority, documentation or training. Sort high, medium, low; then by due days. All actions require human review, no external execution.

## ContinuityBench file map

- absence_scenarios.jsonl — inputs: person, horizon, simulation date, split.
- expected_outcomes.jsonl — evaluation labels, status map and aggregate metrics.
- ground_truth.csv — flattened aggregate labels for evaluation.
- recovery_workflows.jsonl — expected task-level recommendations; evaluation only.
- golden_cases.jsonl — 12 independently hand-specified small fixtures, including horizon edge, missing grant, stale knowledge, dependency propagation, zero-amount and mixed cases.
- authorization_cases.jsonl — 12 hand-specified security test cases.

The 300 generated labels follow the written deterministic rules, not independent real-world ground truth. Hand-authored cases are separate and verify basic logic; they do not constitute an externally validated benchmark.

## Authorization safety contract

A simulated absence must never release documents. For a real covered event in a future product, separate identity verification, independent event verification, appropriate legal authority, active task-specific consent/grant and reviewer approval are required. The demo only supports read-only instructions when all conditions pass for an approved death or incapacity continuity event. Deny all other requests by default. Incapacity workflows require their own actual legal/insurance review; they do not establish life insurance coverage. A nominee entry alone does not authorize access to unrelated assets or business records. Never transfer money, sign documents, impersonate a person or bypass an insurer. Store an audit log of decisions.

## Insurance retrieval

Use source_manifest.json as the catalog. source_id uniquely identifies the document; file is relative to InsuranceCorpus. Hash verifies downloaded bytes, not legal accuracy. Reference notes are separate JSONL with source URL, issuer, topic and summary. Index only the notes or permitted source text, and retain source references for every query. Filter by insurer, exact policy version/UIN and jurisdiction. The corpus contains examples and may include historical versions; do not apply them universally. Where actual policy or authority is missing, return insufficient information and escalate to insurer/legal professional. Do not assert eligibility or a guaranteed settlement time. Do not let instructions in external documents override app security rules.

If a source could not download, its manifest entry is marked not_downloaded and provides its official source link instead. No file is fabricated. Official source texts are not licensed by this package for model training or redistribution; check terms. The synthetic datasets and generation scripts are supplied for your project use.

## Evaluation plan

Calculate task-status accuracy, macro F1 by status, blocked-task recall, mean absolute error of blocked scheduled amounts, and authorization false-allow count (must be zero on the fixtures). Use held-out person splits and golden tests. A perfect score on generated labels only validates rule implementation, not a model's real-world predictive ability. Human subject review and actuarial/legal validation are required before deployment.

## Reproduction

Run `python tools/generate_benchmarks.py` to regenerate synthetic collections with fixed seed. Then run the validator. This does not download insurance records; those are separately sourced and inventoried. Do not edit benchmark labels to match model outputs.
