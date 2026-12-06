# Acorde — P0 component craft, revision 13
6 Dec 2026 · REVIEW / user-rejected previous visual baseline · not accepted.

## Exact sources and decision continuity
Read https://github.com/dokarpov/agency-skills/blob/main/skills/ux-systems-design/SKILL.md (v1.1) and component-release-qa.md, engineering README v0.6.2, live Framer SystemReference and OperationsConsole. Skill conflicts with explicit user requests for coral primary and simultaneous light/dark gallery, and always-visible specifications. Preserve latest direct owner instructions; do not silently revert. No idle single-edge outlines, no decorative perimeter, no unrelated imagery. Skill requires three independent evidence gates; this iteration has static visual evidence and clean reference write diagnostics only.

## Changes and jobs
IdentityCandidatePicker: reviewer compares two accounts before selection. Existing OperationsConsole fixture Sam Lee, Studio North CRM-10052 (Mia, Discovery call, Confirm API scope) and Studio South CRM-10421 (Luca, Webinar, Send walkthrough); shared-phone variant is synthetic. Identity header with radio and functional symbol, aligned owner/contact, optional independent disclosure of commitments. Comparison-card and compact-list layouts on identical content; selected fill stays subtle, equal padding; 9 states. Missing and restricted cases omit irrelevant or restricted content. Choice never commits.
RecordComparison: aligned source/candidate matrix, explicit conflict/equal/missing status, field labels and mobile per-side captions, no evidence and conflicts-only empty handling. Same values are not proof.
DecisionScopePanel: no target means no reason field; choice radio group then relevant evidence/permission; Review decision opens separate exact scope with actor, destination, reason, effect. Edit keeps draft; confirmation rechecks eligibility. Refresh invalidates old choice; audit outage hides material action. 12 states including direct confirmation of link/hold/create. No provider write. Actor and labels supplied by value, not inferred.
DeliveryReceiptPanel: case, real fixture status and attempt count, distinct ordered queue/attempt/receipt stages, provider ref only when present, no blind retry, terminal no repeated action. 8 states.
All four families use shared reference controls and token variables. Runtime OperationsConsole still independently implements the workflows; migration required before release. Layout alternatives reviewed only for candidate family; broader design comparisons outstanding.

## Evidence
Prior candidate: https://framerusercontent.com/screenshots/on-demand/82b3f0b6-1a88-4fd2-8687-a7f644ed8447.jpg
Prior receipt: https://framerusercontent.com/screenshots/on-demand/9dd4246d-4525-4516-9a1f-6e90754a107a.jpg
Revised candidate comparison/list/expanded: https://framerusercontent.com/screenshots/on-demand/70d0f80f-4258-4a49-ad4b-f2933c510e9f.jpg
Revised comparison matrix: https://framerusercontent.com/screenshots/on-demand/6792b8f3-121a-4815-b562-7792a592f43c.jpg
Revised decision gallery (before last prop and playground refinements): https://framerusercontent.com/screenshots/on-demand/d05da394-ceb0-42da-a210-6095fd1fe7ae.jpg
Revised receipt: https://framerusercontent.com/screenshots/on-demand/7bf2995b-21b1-47e1-bb91-435015ce853c.jpg
Final mobile playground static: https://framerusercontent.com/screenshots/on-demand/f9792db8-001b-4da5-bc40-4e45d962a2ef.jpg
Mobile long gallery capture had overlay/stitch artifacts: https://framerusercontent.com/screenshots/on-demand/285f29df-c49b-49b3-a912-41d2f7ea4ca4.jpg — not a pass; real scroll check outstanding.
Registry 63 topics, 328 named states before final prop refinement; not 656 tested instances. No production publication. Full source sync and skill gate execution pending. Required regression: actual click / after-action evidence (select, expand, change, back, confirm, stale, denied, receipt lookup), 320/390/768/1440, short height, keyboard, screen reader, computed bounds, contrast, long localized content, integration and human optical approval. Remaining P0 domain controls still need differentiated structures, not repeated labeled rectangles.
