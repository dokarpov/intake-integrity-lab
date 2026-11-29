# Automation doesn't fix ambiguity

## Acorde Lab — identity resolution and safe intake

**Product systems / B2B automation / decision design**

A shared phone number is a useful contact signal, but not necessarily a unique identity. In self-service intake discovery, one parent could represent multiple children, and the student, legal representative and payer could be different people. A wrong match can propagate into CRM ownership, contracts and billing. The product question is not simply how quickly a duplicate can be resolved, but how far an incorrect decision travels.

## The decision

Replace a binary match/no-match rule with an explicit uncertainty state. Eligible clear records proceed; ambiguous assignments retain source context and route to accountable review; unmatched records can start a new case subject to validation and policy. Keep roles distinct. Separate semantic matching from delivery idempotency so retries cannot be mistaken for new business actions.

| Alternative | Trade-off |
|---|---|
| Binary automatic match | Less friction, but risks treating ambiguous contact data as identity proof. |
| Review every record | Avoids automatic assignment but adds operational workload. |
| Conditional automation with explicit review | Preserves a fast path while introducing review cost and policy maintenance. |

These alternatives explain the design rationale; they are not a claim of a controlled comparison or historical experiment.

## From discovery to implementation

The clean-room generalized Acorde Lab implementation is distinct from the historical intake discovery. The repository documents canonical intake, optional identity resolution, review ownership and reasons, durable delivery, consent, access control and a verifiable ledger. Matching can be disabled without disabling the safety controls.

- [Guided review](https://dokarpov.github.io/intake-integrity-site/preview/)
- [Product site](https://dokarpov.github.io/intake-integrity-site/)
- [Implementation and documented test status](../README.md)

## Evidence and limits

The repository README reports 76/76 local unit/service tests passing, PostgreSQL CI and operator Chromium smoke tests at 320, 390, 768 and 1440px. These are reported technical results, not independently rerun for this case. They do not establish customer adoption, reduction in duplicate records, saved hours or ROI. Production integrations require configured environments. Live demo access has not been rechecked for this revision.

## Ownership and next validation

Daria Karpova is credited by the repository as builder. Historical discovery notes describe her product decision; precise team and AI implementation contributions require confirmation before public attribution. Next: compare incorrect assignment, review rate, resolution time and downstream correction cost against a baseline on consented representative data; establish acceptable guardrails before claiming impact.

Status: implemented clean-room lab, documented technical evidence, public case copy draft; customer outcomes and visual approval unverified.
