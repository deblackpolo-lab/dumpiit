# Dumpiit — decision history

Chronological index reconciled28 November 2026. This owns durable decision references, not current task status. [Original owner-decision record](DumpIt-decisions.md), root [AGENTS](../AGENTS.md), full specs and milestone reports remain preserved; older gates describe their dates and are not rewritten as successes. Where an original decision date is unavailable, “recorded by” is deliberate. Reasons below distinguish documented intent from engineering consequences. [Open questions](OPEN_QUESTIONS.md) cannot be closed by inference.

## DI-001 — product workspaces

**Date:** recorded by 16 November 2026. **Question:** separate role apps and public collector access? **Owner decision:** one Customer/authorised Driver mobile app on Android/iOS; separate Admin web app; company-operated fleet and internal assignments. **Reason:** matches the owner's managed operation. **Modules:** entry, identity, dispatch, all clients. **Consequences:** role selection grants no authority; no public collector marketplace. **Status:** confirmed. **References:** [original decisions](DumpIt-decisions.md), [PRD C01–C04](DumpIt-PRD-v0.1.md).

## DI-002 — automatic commercial terms

**Date:** recorded by 16 November 2026. **Question:** how are collections sold/priced? **Owner decision:** weekly/monthly/pay-as-you-go in scope, automatic configured pricing, monthly package exactly four collections on the selected available weekday. **Reason:** owner clarification supersedes assistant suggestion of every matching weekday. **Modules:** catalogue, pricing, checkout, calendar, subscriptions. **Consequences:** no assumed28-day billing, fifth visit/charge or approved sample rates. **Status:** confirmed count/model; O1/O3/O4 remain open. **References:** [original decisions](DumpIt-decisions.md), [rules §6](DumpIt-business-rules-v0.1.md#6-subscriptions-and-collection-entitlements).

## DI-003 — company bins and independent service obligations

**Date:** recorded by 16 November 2026. **Question:** bin ownership, washing and replacement? **Owner decision:** company-supplied bins stay company property; onsite emptying; paid optional washing; optional extra-fee temporary bin including rubbish at retrieval; pickup can complete before washing/return. **Reason:** reflects the stated service arrangement. **Modules:** booking, custody, washing, returns, finance, Driver. **Consequences:** preserve original return, temporary retrieval and included rubbish independently; no automatic second charge, ownership transfer or inferred deposit. **Status:** confirmed; O2/O5 details open. **References:** [full rules §§8–9](DumpIt-business-rules-v0.1.md), [product](PRODUCT.md).

## DI-004 — provider direction

**Date:** recorded by 16 November 2026. **Question:** future integration services? **Owner decision:** Clerk, Supabase database/initial storage, Resend, Paystack and Cloudflare stack. **Reason:** recorded owner technology direction and initial storage comparison. **Modules:** future auth/data/files/email/payments/hosting. **Consequences:** Workers runtime is proposed; R2 is not the initial storage; selected services are not integrated. **Status:** confirmed direction; exact architecture/channels/authority open. **References:** [PRD C16 and approaches](DumpIt-PRD-v0.1.md), [architecture](ARCHITECTURE.md#intended-mobile-and-providers--not-implemented).

## DI-005 — design and frontend-first delivery

**Date:**16 November 2026. **Question:** delivery order and tool? **Owner decision:** FigCraft editable prototypes, then all frontends with mock data and acceptance, then backend/provider integration; mobile uses React Native/Expo/TypeScript and Admin React/TypeScript. Shared/Customer first, then Driver acceptance, then Admin. **Reason:** review the complete experience before backend construction; correct premature Admin sampling. **Modules:** whole programme. **Consequences:** earlier representative-role sample and backend-first instructions superseded; later-role parallel design disallowed. **Status:** confirmed, later bounded Option B exception DI-012. **References:** [original decisions](DumpIt-decisions.md), [mobile register](DumpIt-mobile-design-order.md).

## DI-006 — visual language, logo and essential copy

**Date:**16 November 2026; later Admin reference recorded 20 November. **Question:** brand/layout direction? **Owner decision:** approved dark mobile references, official supplied logo proportionally on Splash only, unbranded later mobile artwork, purpose headings/essential content. Admin uses approved monochrome office dashboard reference, not a green theme. **Reason:** explicit owner review corrections. **Modules:** all designs/frontends. **Consequences:** no repeated decorative branding, promotional filler or new generic skill palette. **Status:** confirmed; final Admin-logo treatment remains open. **References:** [DESIGN](../DESIGN.md), [original decisions](DumpIt-decisions.md), [M1 review](../design/M1-review.md).

## DI-007 — mobile approvals

**Date:**20 November 2026. **Question:** can Driver/Admin progression begin? **Owner decision:** complete Customer01–45 accepted, then Driver46–60 accepted for Admin planning. **Reason:** explicit owner progression after bounded prototype audits/review. **Modules:**60 unique mobile primaries plus sheets/states. **Consequences:** prototype approval does not establish native-runtime, accessibility, provider or frontend acceptance. **Status:** accepted prototypes. **References:** [Customer owner acceptance](DumpIt-Customer-Owner-Acceptance.md), [Driver audit](DumpIt-Driver-Prototype-Acceptance-v0.1.md), later owner decision recorded in [Admin register](DumpIt-Admin-Screen-Register-v0.1.md).

## DI-008 — Admin structure and batch visual progression

**Date:**21–24 November 2026, progressive owner decisions. **Question:** scope of Admin design? **Owner decision:**75 primary task screens across 21groups/14 batches, each returned for review; B14 direction approved for audit. **Reason:** bounded reviews and complete office workflows. **Modules:** A01–A75. **Consequences:** batch visual approval is distinct from full assembly acceptance; four public PW pages remain separate. **Status:** visual design progression complete. **References:** [Admin register](DumpIt-Admin-Screen-Register-v0.1.md), [historical decisions](DumpIt-decisions.md), owner attachments recorded in AGENTS.

## DI-009 — fuel simulation fixture exception

**Date:** B11 owner response recorded by 24 November 2026; exact original response date not independently established. **Question:** successful fuel simulation without verified GA fuel types? **Owner decision:** explicit test-only Diesel compatibility fixtures for GA-2418-24 and GA-3260-24 during FigCraft simulation only. **Reason:** demonstrate journeys while retaining missing real eligibility. **Modules:** B11 fuel. **Consequences:** no real vehicle update/default fuel; unknown real compatibility must block confirmation; incompatible/stock/duplicate/unauthorised validation retained. **Status:** confirmed bounded exception; real eligibility unresolved. **References:** [B11 review](../design/DumpIt-Admin-B11-review.md), [fuel frontend report](DumpIt-Admin-Frontend-A56-59-v0.1.md).

## DI-010 — full FigCraft audit and remediation

**Date:**24–26 November 2026. **Question:** does the complete Admin prototype pass? **Owner decision:** authorise consolidated audit, then focused remediation/recovery and bounded diagnostic; preserve all originals/evidence. **Reason:** demonstrate cross-batch/session/custody/financial journeys. **Modules:** full Admin assembly. **Consequences:** actual audit/diagnostic verdict remains BLOCKED; bounded successes do not certify assembly acceptance. **Status:** historical BLOCKED, not an owner rejection of later coded functionality. **References:** [v0.1](DumpIt-Admin-Prototype-Acceptance-v0.1.md), [v0.2](DumpIt-Admin-Prototype-Acceptance-v0.2.md), [v0.3](DumpIt-Admin-Prototype-Acceptance-v0.3.md), [v0.4](DumpIt-Admin-Prototype-Acceptance-v0.4.md).

## DI-011 — no policy by prototype

**Date:** ongoing, reiterated throughout16–28 November 2026. **Question:** do samples decide real rules? **Owner decision:** O1–O8, general staff/approval/publication, privacy/identity/retention, real fleet eligibility and accounting authority stay unresolved. **Reason:** explicit repeated scope conditions. **Modules:** whole business. **Consequences:** sample prices, capacities, dates, salary and synthetic authorities remain fixtures, with no production operation or inferred approval. **Status:** unresolved policies retained. **References:** [open register](OPEN_QUESTIONS.md), AGENTS and per-milestone reports.

## DI-012 — Option B coded verification

**Date:**26 November 2026. **Question:** proceed despite full native assembly verification blocker? **Owner decision:** implement Admin A01–A03 in real React/TypeScript with typed synthetic records; verify complex integration in code. **Reason:** owner chose Option B after bounded FigCraft diagnostics. **Modules:** Admin foundation, later explicitly authorised milestones. **Consequences:** historical FigCraft BLOCKED preserved, no more full assembly playback/reinstallation; later frontend scope requires explicit staged authority. **Status:** confirmed exception to the earlier complete-prototype gate. **References:** owner attachment `5ac025c1-d40d-494c-ab4e-405eef408219`, [A01–A03 report](DumpIt-Admin-Frontend-A01-03-v0.1.md), AGENTS.

## DI-013 — functionality-first Admin implementation

**Date:**26 November 2026, continued through 28 November. **Question:** polishing or connected functions next? **Owner decision:** retain style, implement bounded milestones with canonical shared mock state, guarded repeat-safe actions, browser evidence and safe versioned local migration; defer broad polishing/Doctor. **Reason:** explicit functionality-first owner decision. **Modules:** A04–A75 successive approvals. **Consequences:** each milestone stop superseded only by the next owner brief; backend/mobile/public/live operations remain held. **Status:** implementation through A75 complete, whole functional acceptance pending. **References:** owner attachment `20600f5b-4be0-4201-acbc-2a271ae47cac`, [testing report index](TESTING.md#evidence-and-acceptance-journeys), full latest authority retained in AGENTS.

## DI-014 — consolidated coded acceptance and blocker correction

**Date:**28 November 2026. **Question:** is coded Admin ready for owner acceptance? **Owner decision:** audit all 75 primaries/21groups, then correct only demonstrated MAJ-A01 reassignment and MAJ-A02 persisted accessible route order; rerun focused and fresh full checks. **Reason:** passing diagnostic tests initially reproduced missing required functions. **Modules:** A04/A05 and shared projections/persistence. **Consequences:** old v0.1 BLOCKED evidence remains; v0.2 recommendation READY follows317 Chrome/352 unit passes. Started/offline authority still unresolved, MIN-A02 nonblocking. **Status:** remediation complete; **owner final functional sign-off pending**. **References:** [v0.1](DumpIt-Admin-Frontend-Acceptance-v0.1.md), [v0.2](DumpIt-Admin-Frontend-Acceptance-v0.2.md), attachments `3873adb7-10f6-4fa3-b53b-f55c966c194d`, `1da2c6d3-46ea-46eb-86bc-e4baecc02ae9`.

## DI-015 — official repository and continuity protocol

**Date:**28 November 2026. **Question:** preserve saved work and recover context without chats? **Owner decision:** prepare, review, commit and push to `deblackpolo-lab/dumpiit`, establish `engineering.md`, reconciled documents and mandatory AGENTS updates after every task; no application changes. **Reason:** durable engineering memory and safe baseline. **Modules:** repository/docs only. **Consequences:** preserve original native sources using installed LFS, exclude reviewed generated/machine data, verify remote SHA; future pushes follow [workflow](WORKFLOW.md). Local/remote were initially empty; `main` chosen without overwriting history. **Status:** source baseline published and independently verified; completion checkpoint recorded in [engineering](../engineering.md). Newer unrelated local evaluation proposals are not published or approved by this decision. **References:** owner attachment `c757b193-bbff-4371-a9aa-c9be08db00e9`.

## DI-016 — LFS billing constraint

**Date:**28 November 2026. **Question:** preserve2.355 GiB of native files including one112.55 MiB file without paid storage? **Owner decision:** confirmed repository owner's $0 LFS budget and sufficient free storage. **Reason:** ordinary GitHub files cannot exceed 100 MiB; no paid services authorised. **Modules:** baseline Git transport only. **Consequences:** use existing Git LFS for all 80 native files; no billing settings or paid plan changed; future changed native versions/downloads consume quota and require renewed headroom review. **Status:** confirmed for this baseline upload. **References:** explicit owner response to billing question in this task; [baseline log](engineering/2026-11-28-repository-baseline.md).
