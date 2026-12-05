# Operator UX architecture

## Roles

**Sales user** should only see intake/customer workflow and actionable validation. They should not configure dedup mode, WORM, retention or KMS.

**Reviewer** sees ambiguous identity evidence, conflicting fields, review SLA and an explicit decision with mandatory reason.

**Auditor / DPO** sees searchable audit evidence, object/subject scope, proof state and controlled export.

**Security / compliance admin** sees key health, immutable archive, checkpoint age, retention/legal holds and privileged approvals.

## Design rules

1. Show operational state before implementation detail.
2. Do not use raw JSON as the primary UI.
3. Make `pending / sealed / failed / review-required` visually distinct.
4. Keep PII masked in review lists; disclose only the minimum required in the selected case.
5. Every risky action needs consequence text, scope, actor and reason.
6. Technical proof (hashes, sequence, checkpoint ID) lives one layer deeper in the event drawer.
7. Configuration belongs in Integrations/Controls, not the sales intake surface.
8. The UI must reveal uncertainty rather than collapse it into one confidence number.


## Task-led screen contract — Framer review iteration, 2026-12-05

Status: REVIEW prototype; not accepted, not production implementation. Existing roles, API authorization, data authority and backend rules above remain authoritative. This section documents proposed presentation of those requirements; it does not change server contracts.

### Reviewer task
| Screen | Information visible | Primary next action | Preconditions / outcome |
| --- | --- | --- | --- |
| Review queue | Reference, queue type, priority, SLA, assignee, claim state; no raw PII | Open selected case | Claim using authenticated actor; handle existing lease or conflict. Sort by due date. Bulk select and assignment only on demand; reason required. |
| Evidence | Selected enquiry, candidate records, conflicting fields, existing commitments and ownership | Continue | Reveal only selected-case PII required for review. No confidence score as proof. Technical context behind disclosure. No write yet. |
| Decision | Eligible destinations, separate creation if permitted, defer without CRM write | Review decision | No preselected option. Mandatory reason, independent identity evidence and permission where applicable. Fields appear after selection. Changing target invalidates prior verification. |
| Confirm | Actor, actual object scope, chosen target, reason and consequences | Confirm specific operation | Check current server version/lease/permissions; fail closed on stale evidence; no blind retry. |
| Outcome | Actual returned outcome and reference | Return to queue | Distinguish resolved from deferred, rejected, failed, uncertain and pending. Preserve existing entities and commitments. Technical proof behind disclosure. |

Delivery exception follows a shorter task: original delivery context → check authoritative receipt → confirmed original delivery or unresolved/blocked. Never send a new write just because acknowledgement is missing.

### Other task surfaces (requirements retained; implementation coverage separate)
- Sales intake: ordinary entry → validation → operational outcome or review referral; no dedup configuration, technical log or privileged control.
- Auditor/DPO: searchable scoped events → selected evidence → proof drawer → permission-gated export with recorded audit event. DSR: requested → identity check → collecting → optional legal review → ready → completed; explicit reject/cancel; pseudonymous subject ref.
- Security/compliance admin: controls health → selected check → verify/controlled escalation; policy proposal → structured diff → independent approvals (two for high-risk, no self-approval) → publish; integration configuration separate.
- Assignment/claim: team queue, optional bulk selection, reason, actor, lease and conflict-aware resolution. Server principal and permissions remain authoritative; a Framer menu is not an authorization boundary.

### Presentation rules
One focused task surface, no documentation header inside operational workspace. Width bounded by content; no stretched columns at 4K. On small screens keep candidate columns aligned with corresponding field values and current action reachable; short landscape and keyboard/zoom are independent checks. No generic ornamental card grid. One semantic control and surface radius each; directional accent only on meaningful conflict/active states. Exact design-token reconciliation with the product design system remains review work. Original case artwork preserved; screenshots must reflect current component revision.

### Evidence / open gates
Framer project https://framer.com/projects/YxgVoU9DjbRt3FbNFlGO, existing OperationsConsole.tsx revised. Queue, evidence and decision initial-state renders inspected in desktop and phone layouts. Code diagnostics empty. Preview controls were used to capture separate states: these are NOT evidence of a successful click-through. Local synthetic review/assignment, intake and audit examples are not server authentication, durable storage, cryptographic proof or live integration. Confirm/outcome click paths, all exception/permission/lease scenarios, all role workflows, 320px/landscape/tablet/4K, keyboard, screen reader, actual contrast and human optical approval remain unverified. No release recommendation.


## Eight-role scenario coverage — Framer review iteration (2026-12-05)

Source authority: src/service/auth/rbac.js, src/service/app.js, src/sales-envelope.js, src/pipeline.js, src/workflows/dsr-workflow.js, src/policy/change-manager.js, src/delivery/outbox.js, src/compliance/ledger.js, docs/DSR_POLICY_REVIEW_UX.md and the separate intake-integrity-site/mvp/engine.mjs. The site engine's conservative email-based classifier and the lab's canonical sales envelope / phone-role matcher are separate reference implementations, not interchangeable production contracts.

| Role | Framer local workflow | Remaining production boundary |
| --- | --- | --- |
| sales | Contact, email or phone, one optional party, consent records, local intake → reviewer handoff | Full parties array, sales envelope optional commercial fields, authoritative resolver routes, canonical delivery, consent provenance and idempotency |
| reviewer | Masked queue → claim → evidence → decision → confirmation → local outcome; hold remains open; 12-char independent evidence for link/create per site engine; claimed/overdue/held fixtures | Server lease/version/authorization and exact resolve semantics; local CRM fixture changes are not real delivery |
| review_manager | Same review task plus explicit bulk selection and assignment reason | Real manager capacity, partial bulk failure, assignment conflicts and server audit |
| auditor | Search example event references → detail → technical proof disclosure → scope/reason → local JSON export | Authenticated query, action/result filters, scoped/redacted export, genuine ledger proofs |
| dpo | DSR list/create/assign/detail → allowed transition + reason/evidence, all six request types; terminal completed/rejected/cancelled; subject-scope audit | Service pseudonymization, actual evidence collection, outcome delivery and DSR export |
| policy_admin | Proposal ID, version, one field diff, normal/high risk, simulated distinct actors, self/repeat approval blocked, publish only after required approvals | Full structured diff array, server sensitive-value scanning and digest, authorized publish, stale approvals |
| security_admin | Control status unknown when disconnected, local Web Crypto SHA-256 chain example with intact/modified fixture, audit read without export, privileged actions shown unavailable | Authenticated integrity result, signed checkpoints, immutable archive, key/retention health and exact controlled approval routes (library exists, HTTP endpoints absent in inspected app) |
| integration_admin | 1C not configured, read-only probe boundary, example delivery lookup for pending/in_flight/succeeded/retry/dead plus unknown; no blind retry | Real probe/receipt/outbox, missing manual retry route, integration authentication and mapping |

Access: /scenarios is a directory to the same /workspace runtime. The role switch is demo-only, not an authorization boundary. Legacy parallel ProductLab examples are hidden on product/scenarios pages. Local state is not durable and resets on reload. Framer code uses shared Action/Card/Row primitives, shared stylesheet and source v2 geometry (12/20 px) pending design-system-wide reconciliation. Original case artwork preserved; website/case evidence refreshed from revised component.

Visual evidence (Framer rendered states, not click-through results):
- Scenario directory: https://framerusercontent.com/screenshots/on-demand/9daf6cee-bbad-4ac5-b03b-ecba0ffe33f2.jpg
- Review evidence: https://framerusercontent.com/screenshots/on-demand/2702edfc-c963-4ba4-b75a-847399a21a6e.jpg
- 320px DSR: https://framerusercontent.com/screenshots/on-demand/b48f8d78-a750-4298-97da-1c4c7545c520.jpg
- 768px export: https://framerusercontent.com/screenshots/on-demand/29983e54-5365-422d-ab00-022882677d30.jpg
- 3840px policy: https://framerusercontent.com/screenshots/on-demand/12f4842d-94f3-468f-96e0-5aa7bba22115.jpg
- Case: https://framerusercontent.com/screenshots/on-demand/77152833-4e38-4cb3-a5bf-ba6d60277955.jpg

QA status: REVIEW. Code diagnostics empty; visual specimens captured using component properties; click-through, actual downloads, Web Crypto execution, deep links, keyboard, screen reader, physical devices, text zoom, landscape height, all negative paths, integration and human acceptance are UNTESTED. Do not equate the eight role entry points with complete backend scenario coverage. No live publication or backend change.
