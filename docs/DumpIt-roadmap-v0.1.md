> Continuity note —28 November2026: older execution/checkpoint notices below are historical. See [engineering.md](../engineering.md) for verified current status and latest authorised scope, and [canonical documentation](../README.md) for document ownership. Full requirements, decision labels and original evidence are preserved. Coded Admin audit v0.2 recommends READY FOR OWNER FUNCTIONAL ACCEPTANCE; final owner sign-off is pending, historical FigCraft acceptance remains BLOCKED, and O1–O8 remain unresolved. Current work is the repository/documentation baseline only.

# DumpIt — Delivery roadmap and review checklist

Owner authorisation (24 November 2026; attachment f25aa4f1-0308-434a-b7fe-2e248242f04d): B13 A65–A69 v0.1 is owner approved for design progression based on reported completion and verification; this records the owner decision, not an independent visual audit. Active FigCraft design is exactly final batch B14 A70–A75: Roles and permissions; Audit history; Settings and policy configuration; Imports and opening balances; System recovery and background jobs; Pickup-media deletion monitor. B14 requires owner visual review. Preserve prior prototypes, masters, documents and assets. Return B14 before the separate complete Super Admin acceptance audit; do not start another batch, public construction, frontends, backend, migrations, providers or live operations. O1–O8, staff/dual-role/approval authority, accounting/opening basis, legal/identity/retention and final Admin-logo policies remain unresolved. All prototypes approved → all frontends accepted with mock data → backend integration.

Owner authorisation (20 November 2026): Shared/Customer01–45 and Driver46–60 have completed prototype design and acceptance. Current task is Super Admin foundation and screen planning only. Approved Admin visual reference: design/references/Dumpiit Waste Services Dashboard.png; Admin uses black/white/greyscale with no green theme. Proposed register: docs/DumpIt-Admin-Screen-Register-v0.1.md (75 primary screens in14 batches), with Admin-specific rules in DESIGN.md. The register and proposed tokens await owner approval before any new FigCraft Admin screen. Preserve all mobile native files/assets and their accepted styling. No Admin drawing/export, public web construction, frontend coding or backend/provider integration is authorised by this planning task. O1–O8, legal/identity/retention, staff capability scope and Admin-logo treatment remain unresolved. All prototypes approved → all frontends accepted with mock data → backend integration.

Historical draft statuses below are superseded by this current owner authorisation; business requirements and unresolved policies remain.

Version: 0.1 · Updated planning draft · 16 November 2026

## Confirmed delivery order

The owner wants frontend first: approve editable prototypes for every Customer, Driver and Super Admin screen; build all mobile and admin frontends with sample data; accept those frontends; then implement and connect the backend. This update supersedes the earlier backend-first technical connection stage.

Within the prototype phase the latest owner correction is mandatory: **Shared from splash + complete Customer → complete Driver → Super Admin → public companion/cross-role final review**. Proposed role checkpoints require owner acceptance before starting the next role. Preserve premature work but hold it; no Admin sample or parallel Admin design task is authorised during mobile design. See `DumpIt-mobile-design-order.md` for the numbered register and first review batch.

One Expo/React Native/TypeScript mobile app serves customers and authorised company drivers on Android and iOS. Super Admin is a separate web frontend. The approved style uses black backgrounds, white text, charcoal panels and illustrations. FigCraft is the owner's prototype tool; the installed Windows0.18.1 attached save/edit/render/reopen/export workflow was verified during the completed mobile stages. Reuse the working connection.

This is a product delivery roadmap. An actionable coding plan will use the actual repository layout and approved designs. Existing database and business-rule drafts remain planning references throughout the frontend stages.

## Stage 1 — Screen coverage and design foundations

Deliver: the complete shared/customer/driver/admin inventory; navigation; screen and component naming; the approved reference assets; typography, spacing, colours and reusable component proposals; Android/iOS variants; empty/loading/error/permission states.

Read the installed Taste, UI UX Pro Max and Impeccable definitions and relevant references before design decisions. Record the actual skill names/locations, assign complementary responsibilities and apply only guidance compatible with the active FigCraft stage and target platform. Compare current exports with the approved images. The owner has not accepted the reported current Codex output.

Resolve O1–O8 alongside design. Screens may demonstrate labelled proposals, but unresolved renewal dates, prices, refunds and return rules are not turned into confirmed promises. The four-collection monthly entitlement is already fixed.

Review evidence: every requested business function maps to a screen, sheet or state. Finance, salaries, inventory, office fuel, washing and bin returns are included. Internal driver assignment never appears as a customer step.

## Stage 2 — FigCraft setup and representative prototype check

Deliver: a verified connection to the already installed FigCraft copy, using active Shared/Customer screens for any remaining tool check. Prefer attached mode so the owner can see the canvas being edited. Reuse a connection already proven locally; do not reinstall or repeat setup without a concrete failure.

Review evidence: Codex reads the document, edits an allowed Shared/Customer frame, renders it, saves a native .figcraft file, reopens it and exports a PNG. The old three-role representative sample is superseded. Check the shared entry/customer flow without creating Driver or Admin designs ahead of their stage.

Use a release verified at setup time. If it cannot support the required workflow, document the observed limitation and agree a compatible prototype route while preserving the approved design direction.

## Stage 3 — Complete all interactive prototypes

Deliver: reusable components and all customer/driver/admin screen families, public support/privacy/account-deletion pages, meaningful links and interactions, platform variants where needed, and important alternate states. Build screens in reviewed batches until coverage is complete.

Start with the coherent entry flow from splash through verified Customer Home for a concrete style review. After that review, complete all Shared/Customer screens, required sheets and states; present that whole experience for acceptance. Then complete and review Driver using the shared entry/components. Begin Admin only after both mobile experiences are accepted. Do not count shared screens a second time or call a few sample screens a completed role. A colleague/subagent may review the active stage but must not design the next role early.

Include the full customer path from onboarding to booking and payment confirmation; internal admin assignment; driver collection and bin handovers; customer collection/washing/return progress; subscriptions; and the financial/stock workflows needed to operate the business.

Review evidence: the owner can follow every journey; back paths and failed/cancelled actions make sense; small and large mobile layouts fit; admin tables/forms remain readable; sample data does not imply a real paid account. Design the verification animation's reduced-motion state too.

**Milestone:** all prototype flows accepted before conversion into the product frontends.

## Stage 4 — Implement every frontend with mock data

Deliver: Expo/React Native customer and driver experiences on Android/iOS, the separate admin web frontend, and the public support/privacy/account-deletion frontends. Implement navigation, reusable components, form validation, interactions, loading/empty/error states and platform behaviour from the approved prototypes.

Use typed mock adapters/fixtures for accounts, pricing, plans, bookings, payments, dispatch, washing, returns, finance and stock. A developer-only scenario selector may make alternate states reproducible; it must not become a production role-privilege switch. Keep provider calls behind interfaces so later integration can replace the mock implementation.

Clerk login, Paystack charging, database writes, notification delivery, server-side assignment updates and automatic storage deletion are simulated in this stage. Label the review environment as demo/sample data. Platform UI permissions and camera/navigation behaviour can be checked without building the business backend.

Review evidence: every in-scope screen is implemented; key tasks work with fixtures; permission refusal is handled; text scaling, keyboard, safe areas, Android back and iOS navigation work; financial sample totals are internally consistent; pickup-complete/washing-pending and loaner-return cases are represented.

## Stage 5 — Frontend acceptance and backend contract finalisation

Deliver: reviewed frontend builds for all three experiences, approved design exports/assets, screen-to-requirement mapping, and final request/response/event contracts. Settle any policy affecting charging, scheduling, deletion, refunds or outstanding bins before implementing that behaviour.

Acceptance includes working frontend forms, date selection, payment return states, admin filters/assignment, driver completion, washing/returns and finance interactions on the target devices.

**Milestone:** explicit owner acceptance of the complete frontend before backend implementation begins. This milestone is outstanding.

## Stage 6 — Implement and integrate the backend

Deliver: actual identity/role enforcement, database migrations, pricing and resource reservations, verified payment processing, subscription scheduling, internal dispatch, bin custody/washing/returns, media cleanup, emails/notifications, financial records and recovery jobs.

Replace mock adapters incrementally against accepted contracts. Begin with one complete paid collection flow, cover subscriptions and washing/returns, and complete financial/stock controls. These are integration steps after frontend acceptance; every planned screen and feature remains in first-release scope.

Review evidence: repeated payment events do not duplicate money or bookings; roles access only permitted records; four credits generate approved service dates; loaner rubbish is included once; actual job objects are deleted after accepted pickup completion; expenses/salaries/stock/fuel movements do not double count.

## Stage 7 — Pilot and release readiness

Deliver: realistic Android/iOS device checks, developer/store configuration, verification of integrated privacy/account-deletion flows and final policy content, reviewer access to customer and authorised-driver features, backup/restore and recovery instructions, support operations and a controlled service-area pilot.

Review evidence: no demo-only privilege or fake payment confirmation ships; pending/offline/failed states reflect actual results; owed returns survive plan expiry; fuel issued is distinguishable from actual consumption; staff can identify outstanding service obligations.

Before live payments, configure real prices and policies, verify enabled payment methods and current provider/store requirements, and confirm staff, vehicles and service/disposal arrangements. Development stays within free allowances where possible; this roadmap activates no paid plan or publication.

## Cross-cutting acceptance checklist

- [ ] Customer, Driver and Admin prototypes all covered and approved.
- [ ] Approved dark visual system used consistently.
- [ ] One Android/iOS mobile app with separate authorised workspaces.
- [ ] No customer-facing driver-assignment waiting step.
- [ ] Booking, payment, collection, washing and return remain distinct.
- [ ] Monthly sample scenarios honour exactly four included collections.
- [ ] Optional temporary-bin retrieval includes its new rubbish without another charge.
- [ ] Finance, salaries, inventory and office fuel included in frontend review.
- [ ] Platform permissions, cancellation, empty and failure states are designed.
- [ ] All frontends reviewed before business-backend implementation.
- [ ] Mock states clearly separated from real effects during integration.
- [ ] Meaningful verification follows the implemented behaviour at each stage.

## Handoff status

Ready now: planning drafts, confirmed frontend-first direction, repository assessment and a proposed screen inventory. Outstanding: local FigCraft/Codex verification, complete prototype generation, frontend implementation/approval, final policy decisions, and later backend integration. No implementation milestone is claimed complete by this document.
