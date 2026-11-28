# Admin frontend A01–A03 — Option B milestone

26 November 2026. **Three coded primary screens, pending owner review.** This is frontend-only implementation under attachment `5ac025c1-d40d-494c-ab4e-405eef408219/Pasted text.txt`. The full 75-screen FigCraft assembly remains **BLOCKED/unaccepted**. Historical acceptance reports are unchanged.

## Open and run

Application: `apps/admin/`. From the workspace root:

```powershell
npm ci
npm run dev
```

Open [local preview](http://127.0.0.1:5173/). It binds loopback only and needs no environment variables or accounts. The existing dev server was left running for review. See [application instructions](../apps/admin/README.md).

## Architecture and extraction decision

The root and empty `DumpIt/` directory contained no application or package architecture. This milestone adds one npm workspace with a single React/TypeScript/Vite web app in `apps/admin` and browser-independent shared contracts/helpers in `packages/domain`. No competing app or mobile scaffold was created. Node24.16.0/npm11.13.0 were used; the lockfile pins the actual package graph. React19.3.1, React Router8.5.3, TypeScript6.0.3 and Vite8.4.0 are installed. Maintained tool documentation was checked against [React](https://react.dev/versions), [Vite](https://vite.dev/guide/) and [React Router](https://reactrouter.com/start/declarative/installation).

The installed Windows FigCraft0.18.1 CLI supports `inspect.code` for React, HTML, CSS, Tailwind and native targets. A read-only headless export of canonical B01 A01/root161 produced16,510 characters of layer/component JSX, with **zero semantic buttons, links or event handlers**. It is useful extraction evidence, not a connected frontend. [Export request](../design/automation/admin-frontend-m1/inspect-export.json), [actual output](../design/automation/admin-frontend-m1/figcraft-react-export.jsonl), [sample JSX](../design/automation/admin-frontend-m1/export-sample.jsx).

Semantic React components were therefore implemented from `DumpIt-Admin-B01-A01-06-v0.2.figcraft`, the approved A01–A03 PNGs and the Admin-specific design documentation. The native source has **32px/40px Bold page headings**; that inspected value takes precedence over older proposed28px prose. No full-assembly playback or installation changes were attempted. No FigCraft UI window/process was operated, including unsaved B08 work.

## Implemented scope and shared foundation

| ID | Route | Implemented behaviour |
|---|---|---|
| A01 | `/` | Derived operational counts, collection progress, obligations and sample financial snapshot; source booking and eligible-record links. |
| A02 | `/bookings` | Six typed records; search, combined filters, eligible-work filter, A–Z/Z–A sorting, selected-row focus, contained table scrolling, recovery/empty states. |
| A03 | `/bookings/:id` | Actual selected record; Service/Payment/History, saved-location dialog, accepted price snapshot, Back with retained list context. |

Reusable foundation: Admin shell/sidebar/topbar, purpose-led type/spacing, button variants, cards, semantic tables, labelled inputs/selects, status, native HTML dialog with Escape/focus return, loading skeleton, refresh error, rendering error boundary, routing, mock session/permission boundary. The sidebar retains planned module groups; later modules and assignment/change/cancellation actions are explicitly unavailable. No A04–A75 workflow was implemented.

The shared fixture store is `src/data/fixtures.ts`; types/currency/date and eligibility helpers are in `packages/domain/src/index.ts`. Dashboard summaries, booking rows and details use this source. Search/filter/sort/selected ID/table position are retained in list URLs; a row records that source before navigation. Browser Back and the in-app Back restore it. Basic mock session recovery retains the current route and prior list context.

The source Adjoa snapshot remains **GH₵20 + GH₵15 + GH₵7 = GH₵42**, DMP-M04 washing requested/not taken, temporary replacement not selected, sample original return19Feb. The Dashboard82 received/12 expense snapshot is derived from the sample records. Paid Kojo remains **Needs resolution / Not confirmed / Not eligible**. Monthly coverage stays distinct. Kofi's unprovided bin identity/return details remain explicitly unrecorded rather than borrowing Ama's custody fixture. All prices, histories, dates and compatibility/authority demonstrations are synthetic, not new business policy.

Super Admin opens local preview controls for loading, empty results, refresh failure, render failure, expired session and booking-permission denial. Recovery preserves the accepted fixture records. These controls neither authenticate staff nor grant company permissions. Bundled records are immediately available; the refresh simulation exposes asynchronous loading.

## Actual browser previews

| Screen | 1440px | 1366px | 1024px | Narrow390px fallback |
|---|---|---|---|---|
| A01 Dashboard | [PNG](evidence/admin-frontend-m1/A01-1440.png) | [PNG](evidence/admin-frontend-m1/A01-1366.png) | [PNG](evidence/admin-frontend-m1/A01-1024.png) | [PNG](evidence/admin-frontend-m1/A01-390.png) |
| A02 Bookings | [PNG](evidence/admin-frontend-m1/A02-1440.png) | [PNG](evidence/admin-frontend-m1/A02-1366.png) | [PNG](evidence/admin-frontend-m1/A02-1024.png) | [PNG](evidence/admin-frontend-m1/A02-390.png) |
| A03 Booking details | [PNG](evidence/admin-frontend-m1/A03-1440.png) | [PNG](evidence/admin-frontend-m1/A03-1366.png) | [PNG](evidence/admin-frontend-m1/A03-1024.png) | [PNG](evidence/admin-frontend-m1/A03-390.png) |

Additional actual coded states: [empty](evidence/admin-frontend-m1/A02-empty.png), [loading](evidence/admin-frontend-m1/A02-loading.png), [refresh failure with retained rows](evidence/admin-frontend-m1/A02-refresh-error.png), [session expiry](evidence/admin-frontend-m1/session-expired.png), [permission denial](evidence/admin-frontend-m1/permission-denied.png), [render failure](evidence/admin-frontend-m1/render-error.png), [Payment tab](evidence/admin-frontend-m1/A03-payment.png).

## Checks and observed corrections

Verification uses the installed Chrome in an isolated temporary profile through Playwright. The connected browser plugin reported a profile conflict; no existing personal browser instance was stopped or repurposed. These are **actual browser/runtime checks**, distinct from the preserved static FigCraft inspections and playback evidence.

- Unit/component suite: **11 tests passed**, covering price/eligibility invariants, derived totals, combined filters, selected-context Back, session recovery, refresh/render failure recovery, permissions and keyboard tabs. [Machine-readable result](evidence/admin-frontend-m1/unit-results.json).
- Browser suite: **12/12 passed in the final complete run**. [Results](evidence/admin-frontend-m1/browser-results.json), [test source](../apps/admin/e2e/admin.spec.ts). It covers connected navigation and browser Back, table scroll restoration, filters/empty state, CtrlK search, native dialog Escape/focus containment/return, session/permission simulations, loading/errors, compact navigation, scrolled full-status readability and three screens at1440/1366/1024/390 without whole-page horizontal overflow.
- **TypeScript/build and lint passed** after the final UI correction. Production bundle:291.35kB JS/90.94kB gzip,16.63kB CSS/4.17kB gzip. No production deployment was performed.
- Impeccable first-viewport checks pass at1440/1366/1024. At390, its fixed desktop-sidebar action selector is outside the viewport because the layout uses a navigation drawer; this is not labelled a universal tool PASS. The compact drawer separately passed a real browser interaction check. [Actual output](evidence/admin-frontend-m1/first-viewport.txt), [drawer proof](evidence/admin-frontend-m1/navigation-drawer-390.png), [focused result](evidence/admin-frontend-m1/drawer-results.json).
- The code design detector ran once: **0 primary findings,15 advisories**, from the pre-existing mobile-oriented design context (Admin sizes/radii/neutrals). No global token/sidecar repair was performed. [Findings](evidence/admin-frontend-m1/design-detector.json).

Corrections observed and applied: moved table scroll restoration out of render; supplied unambiguous row-link names; made filter labels explicit; contained visually hidden labels that extended document width; matched the inspected32px heading; tightened excess Dashboard spacing; restored source-specific service summaries; replaced empty rail placeholders with consistent outline icons; preserved selected context for browser Back as well as in-app Back; reduced table minimum width so all columns fit1366px and kept row actions visible in the narrower scroll region.

The approved black/charcoal and white/grey system remains. Buttons, borders, corners, spacing and table density follow B01. Longer pages scroll vertically; the added functional Back control on A03 shifts content below its static source position without overlapping it.

## Installed skills and concrete use

| Actual installed skill | Exact definition | Version | Applied decisions |
|---|---|---|---|
| design-taste-frontend | `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md` | Not declared | Brief/reference precedence and alignment; its explicit dashboard/data-table exclusion was respected. No marketing layout/font/palette imported. |
| ui-ux-pro-max | `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md` | Not declared | Read quick-reference web guidance: stable Back/context, semantic tables, visible form labels, keyboard labels/focus and recoverable feedback. Native/mobile-only pro-rules were not applied as desktop dimensions. Python search launcher was unavailable; the installed reference text was read directly. |
| impeccable | `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md` | 4.10.0 | Read new-work/comp, Operate and craft-floor guidance; retained established Admin world, fixed type/spacing/overflow, inspected actual captures, used one detector pass and requested independent finish/comparison review. |

Surface contract: [approved-world implementation brief](../apps/admin/.impeccable/surfaces/src-app-tsx.md). Global DESIGN.md and `.impeccable/design.json` were preserved.

## Preservation, limits and next gate

[Hash comparison](evidence/admin-frontend-m1/preservation.json): **2,721 original native documents/assets/references/exports checked,0 changes** against the existing preserved baseline. New extraction evidence is separate. Original75-screen inventory, prior audit reports and unsaved B08 work were not edited.

The independent finish reviewer identified one material issue: pinned Open masked the end of Collection text at1024px. A neutral divider and visible scroll cue were added; browser bounds checks verify every full Collection status is readable after scrolling at1024/390. The divider is painted with the pinned cell because collapsed table borders otherwise stay at their original column position. [1024px proof](evidence/admin-frontend-m1/A02-statuses-1024.png), [390px proof](evidence/admin-frontend-m1/A02-statuses-390.png). Initial focused captures retained a vertical scroll offset from an End key; the capture test was corrected and recaptured from the document top. The complete12-case run passed; focused capture evidence is recorded separately in [status-scroll-results.json](evidence/admin-frontend-m1/status-scroll-results.json) and [table-correction-results.json](evidence/admin-frontend-m1/table-correction-results.json). The independent reviewer scored the listed fix **resolved**, with remaining **clear for that fix only** and disposition **ship**; this is not whole-product or owner acceptance. See [initial review](evidence/admin-frontend-m1/finish-review.md), [scored verdict](evidence/admin-frontend-m1/finish-verdict.md) and [final system comparison](evidence/admin-frontend-m1/system-comparison.md). The final four focused browser checks passed after the divider paint correction. Local preview availability was reconfirmed with HTTP200 after the interruption. Owner acceptance is pending regardless of technical review.

No screen-reader, OS-keyboard, native mobile runtime, physical-device, Firefox/Safari, complete accessibility audit, security audit or real authentication test is claimed. Mock scenarios are in memory and reset on reload. There is no live persistence, payment, assignment, cancellation, refund, custody update or media deletion. The historical full FigCraft assembly remains BLOCKED; this milestone does not resolve its complete acceptance audit or implement75 screens.

A04 onward, mobile/public construction, backend, database/migrations, providers, deployments and paid infrastructure remain held. O1–O8, staff/dual-role/approval authority, accounting/opening basis, legal/identity/retention and final Admin-logo policy remain unresolved. The existing plain sidebar workspace label is preserved; no new logo asset or logo policy is established. Stop here for the owner's review of A01–A03.
