# Acorde — component-first design reference v11

6 December 2026 · DESIGN REVIEW · not accepted or deployed.

Canonical Framer file: https://framer.com/projects/YxgVoU9DjbRt3FbNFlGO

## Working structure
- /components: searchable directory, 30 individual component topics, 23 composition topics, 251 named states, 502 theme specimens. A named state or rendered specimen is not an independent component or a passed test. Overview is the initial component topic.
- /case: seven visual compositions based on actual local product screenshots; desktop, tablet and phone routes inherit the gallery. Editable 1536 × 864 masters are on a separate design page inside the same file. The mobile gallery is currently scaled landscape artwork, not a fully re-composed portrait case.
- /workspace: interactive local role/scenario prototype. No production or CRM write.
- Five prior design canvases moved into Archive · superseded reviews and sources; active Product scenarios QA retained separately. Legacy scenarios and React playground marked archive and removed from the active system Explore links. Two separate older Framer projects remain present: project-level archiving is not exposed by the current connector. Safe Intake Template may have independent purpose; preserve until reconciled.

## Owner constraints and regression prevention
- Both Light and Dark must be shown together, not a theme switch instead of reference parity. Desktop uses pairs, mobile stacks the same state in light then dark.
- Always show Usage, Anatomy/API, component-specific geometry and acceptance criteria. No mandatory State dropdown and no collapsed acceptance. A separate measurement workbench is supplemental only.
- Primary palette: light #F47C68 / ink #161616; dark #FF8E79 / ink #111111. Light selection #D35B48; dark selection #FF8E79. Actual errors #A52E2D light / #F3A0AE dark; destructive action uses error token. No black primary replacement, copper replacement, beige canvas, emoji, decorative arrows, single-edge strokes, or native textarea resize grip. Preserve gradient material for technical review surfaces.
- Button: 48px minimum, 12px radius, 12/16px padding, 20px icons, 8px gap; stable loading geometry with centered spinner and accessible loading name. Visible status in specimen; blocked repeat activation. Static visual confirmation only; submit/keyboard/focus and dynamic width still need actual interaction tests.
- New reusable local controls: TextLink, Breadcrumbs, Tabs, SegmentedControl, FilterChip, Tooltip, Toast, FilePicker, SortHeader; EmptyState reused. FilePicker reads local filename/size only; extension and size checks, no upload. Tabs implement keyboard navigation; actual keyboard testing outstanding. Long labels, unavailable states and recovery are explicit.
- Shared token file plus exact copied reference token snapshot must remain aligned. Source files at extraction: AcordeTokens.tsx 2535 UTF-16 units / FNV-1a 2808874848; SystemReference.tsx 147728 UTF-16 units / FNV-1a 2286311181; SystemOverview.tsx 25353 UTF-16 units / FNV-1a 1987448840. Framer module diagnostics remain for FoundationReference and DiagramStudio imports in SystemOverview; SystemReference, tokens, OperationsConsole write diagnostics clean at their respective writes. No claim of production-ready builds.

## Coverage registry
| Topic | Named states |
|---|---|
| Text link | Default, Visited, Long label, Unavailable |
| Breadcrumbs | Two levels, Deep path, Long title, Root only |
| Tabs | Default, Selected, Disabled item, Long labels, Single tab |
| Segmented control | Two options, Three options, Disabled, Long labels |
| Filter chip | Inactive, Active, Long label, Disabled |
| Tooltip | Resting, Visible, Long content, Dismissed |
| Toast | Success, Information, Error, Long content, Dismissed |
| File picker | Empty, Selected, Invalid type, Too large, Long name, Disabled |
| Empty state | No data, No results, Restricted, Unavailable |
| Table header | Unsorted, Ascending, Descending, Disabled |
| Button | Primary, Secondary, Quiet, Destructive, Loading, Disabled, Long label, Hover, Pressed, Focus, Leading icon, Trailing icon, Icon only, Fill width, Narrow container |
| Icon button | Resting, Pressed, Disabled, Focus |
| Text input | Empty, Filled, Required error, Read only, Disabled, Long label, Character limit |
| Search input | Empty, Filled, Long query, Disabled |
| Number input | Empty, Zero, Negative, Maximum, Overflow |
| Date input | Empty, Filled, Out of range, Read only, Disabled |
| Textarea | Empty, Filled, Long content, Character limit, Error, Disabled |
| Select | Placeholder, Selected, Required error, Disabled, Long option, No options |
| Checkbox | Unchecked, Checked, Mixed, Disabled, Long label |
| Radio group | Unselected, Selected, Disabled, Long options |
| Switch | Off, On, Disabled off, Disabled on |
| Selection chip | Selected, Long value, Disabled, Removed |
| Status label | Neutral, Review, Confirmed, Locked, Unknown, Error |
| Inline notice | Information, Warning, Error, Long message |
| Progress indicator | Zero, Partial, Unknown, Complete, Interrupted, Paused |
| Skeleton | Short, Multi-line, Reduced motion, Loaded |
| Pagination | First, Middle, Last, Empty |
| Disclosure | Closed, Open, Long title, Unavailable |
| Dialog | Ready, Long content, Blocked, Cancelled |
| Identifier | Short, Long, Missing, Copy failed |
| Navigation | First page, Last page, No pages, Long contextual label |
| Record lists | No records, No results, Last page, Locked selection, Long record |
| Identity comparison | No conflicts, Missing value, Long value, Conflicting roles |
| Audit & evidence | No events, Redacted event, Unverified proof, Long event |
| Permissions & policy | Read only, Legal hold, Access revoked, Authorized review |
| Disclosure & material | Collapsed, Expanded, Long content, Unavailable details |
| Data import | Empty file, Invalid extension, Too large, Malformed JSON, Valid preview |
| Field mapping | Missing required, Duplicate target, Valid mapping, Changed after validation |
| Policy diff | No changes, Changed field, Removed field, Scope changed |
| Operational analytics | No observations, Zero outcomes, Large values, Small denominator |
| Search & inspection | No results, Long reference, Restricted record, Copy failure |
| Notifications & layers | No unread, Unread item, Read not resolved, Dismiss feedback |
| Async & motion | Waiting, Interrupted, Unknown outcome, Completed, Reduced motion |
| Actions | Resting, Loading, Disabled, Destructive, Long label |
| Text & number | Empty required, Invalid with help, Read only, Disabled, At length limit, Zero amount, Search clear |
| Selection | Mixed checkbox, Disabled, Limit reached, Unavailable option, Long label |
| Status & feedback | Zero progress, Unknown progress, Paused, Interrupted, Complete, Invalid total |
| Decision & confirmation | Review before commit, Cancel confirmation, Blocked permission |
| Delivery & recovery | Unknown receipt, Retry blocked, Delivered receipt |
| Structured input | Empty form, Invalid range, Zero amount, Long text, Valid form |
| Inline editing | Idle, Dirty draft, Stale version, Revoked access, Save failure |
| Bulk actions | Nothing selected, Partial selection, All eligible, Partial failure |
| Content & identifiers | Long ID, Missing value, Copy failure, Long localized label |

## Inspected visual evidence
- Directory (final): https://framerusercontent.com/screenshots/on-demand/9879f622-6730-4f11-bbf6-ab537d0142fd.jpg
- Button (15 states): https://framerusercontent.com/screenshots/on-demand/4ae0dba3-c347-425c-9ad3-9c9b60fedbdc.jpg
- Tabs desktop: https://framerusercontent.com/screenshots/on-demand/b9058d97-212b-43a6-b387-9d0558e8956e.jpg
- Tabs phone: https://framerusercontent.com/screenshots/on-demand/8035e04d-4e8b-4030-9c16-f7a4db0900e0.jpg
- File picker (final): https://framerusercontent.com/screenshots/on-demand/cce12bd9-2a92-4216-8b80-4f083a39434c.jpg
- Case mobile (existing scaled layout): https://framerusercontent.com/screenshots/on-demand/038c580d-acdb-42bd-9922-cb6d145609fc.jpg

## Acceptance gates still open
Systematic actual browser interaction and after-action evidence for all 53 topics and cross-role product journeys; 320/390/768/1200/1920 widths, 200% zoom, keyboard, screen reader, localization, touch, scroll, long labels, and reduced motion. Need single-source primitive use in runtime: current OperationsConsole still contains independent controls; 502 specimens are configured, not 502 verified tests. Dedicated portrait case compositions, role/JTBD traceability, more domain composites and missing primitives (combobox, dropdown/menu, drawer, date range, data table cells/filtering, attachment preview, etc.), documentation completeness, remaining import diagnostics, staging integration and owner approval. Do not mark accepted based on count.
