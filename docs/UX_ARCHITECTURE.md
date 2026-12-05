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
