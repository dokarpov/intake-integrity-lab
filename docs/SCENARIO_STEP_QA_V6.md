# Acorde — Scenario step and responsive QA v6

5 Dec 2026. DESIGN REVIEW. Local synthetic prototype, no production publication.

## Implementation
Active /workspace uses OperationsConsole. Canvas Product / Scenario steps — REVIEW v6 (sP3gRAES8): 48 scenario state rows × light/dark × desktop/mobile, plus 8 narrow/tablet stress rows × two themes. Total 208 live instances, NOT 208 passed tests. Previous role canvas retained. Direct preview fixtures are synthetic, not actual committed decisions.

Spacing: desktop/mobile outer 32/16, surface 24/16, between sections 24/20, internal gap 12, form gap 16, label gap 8, controls 48, minimum action target 44 CSS px. At <=360: outer/surface 12 and stacked summary rows. Fixed wrong container-query variable scope, radio geometry, selection, disabled and invalid fields, progress and compact navigation. Sticky direct flow footer configured; actual scroll and keyboard not yet tested. Current extracted source 238262 UTF-16 units / FNV-1a 2294058150; concurrent edits mean full active TSX is not Git-synchronized. Exact CSS fragment design-system/scenario-layout-v6.css commit 82db046e74e4e526f613612ea9a049a556d53206. Exact SystemReference.tsx snapshot commit 687711debefda57d2976d9f9f9d0c2fcae1fb1be; neutral palette reconciled to active source (#F7F7F7 light, #111111 dark, #202020 dark surface). Not independent owner approval of concurrent palette edits.

## Review matrix
| Step | Configurations | Evidence |
|---|---|---|
| R01 / Evidence / claimed | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R02 / Evidence / no match | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R03 / Decision / no choice | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R04 / Decision / link selected | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R05 / Decision / create selected | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R06 / Decision / hold selected | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R07 / Confirm / link | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R08 / Confirm / create | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R09 / Confirm / hold | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R10 / Confirm / stale version | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R11 / Confirm / expired lease | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R12 / Confirm / audit failure | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R13 / Delivery / lost receipt | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| S01 / Sales / consent | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| A01 / Audit / event detail | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| A02 / Audit / export scope | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| D01 / DPO / request detail | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| D02 / DPO / assign owner | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| D03 / DPO / choose state | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| D04 / DPO / ready transition | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| D05 / DPO / closed request | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| P01 / Policy / approval | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| P02 / Policy / publication blocked | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| P03 / Policy / approved publication | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| P04 / Policy / published record | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| C01 / Security / controlled actions | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| C02 / Security / create approval | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| C03 / Security / incident escalation | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| C04 / Security / recovery blocked | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I01 / Setup / organization | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I02 / Setup / source and resolver | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I03 / Setup / field mapping | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I04 / Setup / mapping error | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I05 / Setup / review | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I06 / Rollout / baseline | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I07 / Rollout / release review | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I08 / Delivery / succeeded | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I09 / Delivery / pending | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I10 / Delivery / in flight | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I11 / Delivery / retry | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I12 / Delivery / dead letter | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I13 / Delivery / unknown | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| I14 / Delivery / lookup result | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R14 / Outcome / linked | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R15 / Outcome / held | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R16 / Outcome / delivery reconciled | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R17 / Outcome / receipt unknown | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| R18 / Outcome / no recorded result | Desktop Light, Desktop Dark, Mobile Light, Mobile Dark | Live fixture; representative static renders only |
| X01 / Narrow decision / selected | 320 Light, 320 Dark | Live fixture; representative static renders only |
| X02 / Narrow stale recovery | 320 Light, 320 Dark | Live fixture; representative static renders only |
| X03 / Narrow mapping error | 320 Light, 320 Dark | Live fixture; representative static renders only |
| X04 / Narrow privacy transition | 320 Light, 320 Dark | Live fixture; representative static renders only |
| X05 / Narrow unknown delivery | 320 Light, 320 Dark | Live fixture; representative static renders only |
| X06 / Tablet evidence comparison | 768 Light, 768 Dark | Live fixture; representative static renders only |
| X07 / Tablet policy approval | 768 Light, 768 Dark | Live fixture; representative static renders only |
| X08 / Tablet setup review | 768 Light, 768 Dark | Live fixture; representative static renders only |

## Acceptance and unresolved checks
Reviewer: no preselected real decision; target change invalidates evidence; stale/expired/audit-failure blocks commit; refresh restores current evidence; hold no CRM write. No recorded outcome has no success mark or unrelated history. Unknown delivery primary action scoped lookup; reference and unknown status preserved; no automatic retry.
Sales: contact validity and required consent separate, optional marketing; correct invalid contact before submitting. Complete form/consent/result/tracking browser flow outstanding.
DPO: allowed transitions depend on current state; explicit reason and optional evidence; terminal no transition; missing owner/reason explains disabled action. Verify subject scope and closed/denied/assignment journeys.
Policy: proposal, approval, blocked/approved publication, published record; missing approvals and audit failure explained. Verify independent actor, double approval, self-approval and changed scope in browser.
Security: empty approval detail has recovery; positive/expired/consumed UI, digest, grant expiry, incidents, recovery and no false verified claim still require dedicated fixtures and interaction checks.
Integration: four setup steps, organization/source/mapping/review. Duplicate mapping marks both fields; back stays within wizard; save primary, export secondary; no probe before saving in setup path. Rollout starts at actual next phase. Pending/in-flight/retry/dead/unknown/succeeded distinguish actions. Provider disconnected.

## Inspected representative renders
- Selected decision: https://framerusercontent.com/screenshots/on-demand/2ef7c2a5-440c-4fa3-9040-f6f10daaa050.jpg
- Confirmation: https://framerusercontent.com/screenshots/on-demand/7ef61711-ac39-4426-8543-d45dc28cd301.jpg
- Stale recovery: https://framerusercontent.com/screenshots/on-demand/6a542102-4eb5-4f63-90c1-01881dba2d35.jpg
- DPO ready: https://framerusercontent.com/screenshots/on-demand/f00fd198-9fb1-4e90-9c2b-b76bd0544e14.jpg
- Policy blocked: https://framerusercontent.com/screenshots/on-demand/7fc681e9-b430-49cb-b582-20754ded517c.jpg
- Held outcome: https://framerusercontent.com/screenshots/on-demand/7506f9cc-7f81-43ff-b46f-1a073473c918.jpg
- Unknown outcome: https://framerusercontent.com/screenshots/on-demand/504fff83-6af6-4e23-b21b-c21644c6c909.jpg
- Missing outcome: https://framerusercontent.com/screenshots/on-demand/6436173b-cf32-419d-b549-c3a98acd70e1.jpg
- 320 px duplicate mapping: https://framerusercontent.com/screenshots/on-demand/aa080900-50ea-495c-8875-9983b022ec6d.jpg
- 768 px setup review: https://framerusercontent.com/screenshots/on-demand/c3ff08e6-f0e2-4a9e-ba62-95674820b808.jpg
- Current dark component form: https://framerusercontent.com/screenshots/on-demand/06266e8b-3eaa-4088-8566-85bbb41b583d.jpg

## Remaining gate
Not accepted. Full per-row visual inspection across both themes, real clicks/after-action evidence, role handoffs, back, return, scroll, keyboard, 200% zoom, short viewport, localization, remaining loading/permission-revocation/security approval variants, canonical source consolidation, font verification and authorized staging. Human visual acceptance required.


## Revision 7 — control contours (6 Dec 2026)
Owner feedback: one-sided control outlines are rejected. Default text, numeric, date, select and textarea controls use a continuous neutral fill, no bottom underline, side stripe or inset one-edge shadow. Selected radio rows use a raised surface and checked radio, with no decorative edge or curved bottom separators. Errors use a thin continuous 1.5px semantic contour plus explicit field-level text; keyboard focus retains a full 2px focus ring. Disabled controls have no outline. Preserve approved gradient materials on signal surfaces; ordinary list/table separators are not decorative control contours. Applied to active OperationsConsole, assessment and journey/specimens plus SystemReference. Representative static screenshots: light mapping https://framerusercontent.com/screenshots/on-demand/f5671c59-004b-4108-a72f-9c5cad665e7f.jpg ; dark mapping https://framerusercontent.com/screenshots/on-demand/bd8ad105-d6c7-4fb7-b97c-7aedf60ba998.jpg ; light choice https://framerusercontent.com/screenshots/on-demand/5a63d1c4-b506-498c-b951-a69a578621d1.jpg ; dark choice https://framerusercontent.com/screenshots/on-demand/e8baf87f-d2d4-444a-85fe-ec1b1290302e.jpg ; retained signal https://framerusercontent.com/screenshots/on-demand/34696aba-2af8-47e3-9ba9-ab9557040ab2.jpg . Source inspection: product one-edge negative inset/side patterns 0, reference matching patterns 0; current product 248412 UTF-16 units / FNV-1a 2577747133. Status REVIEW; not a full interactive accessibility or contrast audit; no production publish. Canonical full active TSX synchronization remains open due concurrent edits.