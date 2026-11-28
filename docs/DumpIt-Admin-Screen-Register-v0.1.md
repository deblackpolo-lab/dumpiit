> Continuity note —28 November2026: older execution/checkpoint notices below are historical. See [engineering.md](../engineering.md) for verified current status and latest authorised scope, and [canonical documentation](../README.md) for document ownership. Full requirements, decision labels and original evidence are preserved. Coded Admin audit v0.2 recommends READY FOR OWNER FUNCTIONAL ACCEPTANCE; final owner sign-off is pending, historical FigCraft acceptance remains BLOCKED, and O1–O8 remain unresolved. Current work is the repository/documentation baseline only.

# Dumpiit — Super Admin screen register v0.1

Owner authorisation (24 November 2026; attachment d65e69b0-85e0-4fb9-b639-24790047a78b): B14 A70–A75 v0.1 visual direction is owner approved. All 75 planned Admin primaries have been designed across 14 batches. Active work is the consolidated Super Admin prototype acceptance audit only; this is not a new design phase or complete Admin acceptance. Preserve all approved Customer, Driver and Admin native files, components, references, exports and earlier evidence. Correct only demonstrated critical prototype defects in preserved new revisions; report unresolved major acceptance defects explicitly. Stop after the audit. Public companion construction, coded frontends, backend, database migrations, providers and real operations remain held. O1–O8, staff/dual-role/approval authority, accounting/opening basis, legal/identity/retention and final Admin-logo policies remain unresolved. All prototypes approved → all frontends accepted with mock data → backend integration.

Audit result (24 November 2026): **BLOCKED**, with three unresolved Major defects: MAJ-01 missing shared navigation/session destinations in B08–B14; MAJ-02 incomplete cross-batch journeys/state handoffs; MAJ-03 A33 accepted original return versus stale A21 custody projection. See docs/DumpIt-Admin-Prototype-Acceptance-v0.1.md. No approved native design, component or asset changed. Stop after this audit; further remediation/design and later stages require owner authorisation.

24 November 2026 · **75-screen /14-batch structure preserved. B13 approved for progression; final batch B14 A70–A75 authorised. Implementation and complete Admin acceptance remain held.**

Owner authorisation (24 November 2026; attachment f25aa4f1-0308-434a-b7fe-2e248242f04d): B13 A65–A69 v0.1 is owner approved for design progression based on reported completion and verification; this records the owner decision, not an independent visual audit. Active FigCraft design is exactly final batch B14 A70–A75: Roles and permissions; Audit history; Settings and policy configuration; Imports and opening balances; System recovery and background jobs; Pickup-media deletion monitor. B14 requires owner visual review. Preserve prior prototypes, masters, documents and assets. Return B14 before the separate complete Super Admin acceptance audit; do not start another batch, public construction, frontends, backend, migrations, providers or live operations. O1–O8, staff/dual-role/approval authority, accounting/opening basis, legal/identity/retention and final Admin-logo policies remain unresolved. All prototypes approved → all frontends accepted with mock data → backend integration.

The owner states that Customer01–45 and Driver46–60 have completed design and acceptance, and authorises this Super Admin foundation/register. Source: attachment `24053957-2cf2-4925-85a5-f972743b6ff8/Pasted text.txt`. This is the later owner decision that supersedes the Driver audit's earlier acceptance-pending gate. It does not establish native/runtime or provider acceptance. The later21 November owner source `6a6550ec-4e06-4712-a283-4b391d237f4d/Pasted text.txt` approves this register as the working structure and authorises exactly B01. That B01-only gate is historical; the later owner decision below authorises B02. See [B01 review](../design/DumpIt-Admin-B01-review.md).

**Approved working structure:75 primary Admin screens,14 batches of4–6.** This is the approved task-based decomposition, not a claim that21 feature groups inherently demand75 pages. The existing AW-01–AW-21 groups remain canonical; suffixes identify their proposed individual screens. A01–A75 are Admin design numbers and do not extend or renumber the60 mobile primary screens or22 mobile sheet families. Four PW public companion pages remain separately registered and held for later prototype planning/design.

Historical owner decision: attachment `9a62de76-848a-42ad-94d6-bcae68929840/Pasted text.txt` approves B03 v0.1 visual direction and authorises exactly B04 A18–A23. Registered primary definitions remain authoritative; earlier gates are historical. The B13 authorisation at the top is current.

## Authority and design foundation

Read AGENTS, current decisions/design order, PRD, business rules, the AW inventory and cross-role review cases, roadmap, DESIGN.md, Customer acceptance audits v0.1/v0.2 and owner acceptance, and Driver acceptance audit. Customer v0.1's BLOCKED status is historical: v0.2 remediation and owner acceptance supersede it. The current owner brief accepts the Driver stage after its READY audit. Neither historical report is rewritten as though the original tests happened differently.

The actual newly added reference was located and opened: [Dumpiit Waste Services Dashboard.png](../design/references/Dumpiit%20Waste%20Services%20Dashboard.png),1672×941, SHA-256 `b37663fa39c367d174076caf527ea785a319cd59bcad1ef5f134b29206095397`. Its observed proportions, measurement limits, proposed Admin tokens, typography/components, navigation, responsive/accessibility intent and installed-skill evidence are authoritative in [DESIGN.md — Super Admin foundation](../DESIGN.md#super-admin-web-foundation--owner-reference-proposed-tokens), without replacing the mobile frontmatter/rules.

Admin direction: deep black canvas, charcoal grouped sidebar, white/grey text/icons/charts, subtle borders, modest corners, efficient desktop tables and purposeful cards. No green theme, colourful gradients/glow or decorative metrics. Reference appearance does not approve its data or greeting/subtitle. Proposed local Admin type is Segoe UI; mobile remains Poppins. The20 November planning task created no application code or FigCraft screens. The later authorised B01 task creates editable FigCraft A01–A06 and their review previews only; React/TypeScript, dependencies and provider connections remain held.

## Counting and navigation rules

- Count a primary when it has a distinct sustained task or substantial, independently addressable record/editor workspace. Record-detail pages with multiple ledgers/timelines deserve space; long price-rule/import/financial editors are not squeezed into modals.
- Do not count a sidebar shell, tab, filter, map/list toggle, selected route, short form, confirmation, create/edit/read-only mode, source drawer, export preview or state/size variation as another primary. Each tab's actual content still has to be designed/reviewed. A05 contains selected-route ordered stops and collection monitoring; it does not add a second map-detail screen with the same task. A19 contains paid periods/entitlements; A27 contains maintenance/fuel history.
- A49 is the shared business bank/MoMo/cashbook and actual outgoing-payment workspace. Supplier/salary/expense actions link there; no duplicate outgoing-payment primary. A54 is the reusable equipment register with links to specialised bin/vehicle pages. A64 is a parameterised report viewer/catalogue, not one primary for every chart/export.
- Global search, profile/help/preferences/session actions and notifications drawer belong to the shared shell. Admin session access itself is A06, with unauthorised/unavailable/revoked/recovery states; it is private, with no public Admin registration.
- Dashboard is standalone. Group module workspaces under Operations, Services, People & resources, Finance, Inventory & fuel and Administration. Do not expose75 flat navigation links. Record screens keep breadcrumbs and return to their parent's retained filters/page/scroll.
- The register baseline was **Not designed / Not linked / Not reviewed / Not approved**. B01 A01–A06 v0.2 is **Designed / Linked / Reviewed at prototype scope / Owner visual direction approved**. B02 A07–A11 is Designed / Linked / Reviewed at prototype scope / Pending owner visual approval; A12–A75 remain at the baseline. Register approval does not accept a rendered screen or waive later review.

## Coverage of all21 existing feature groups

|Canonical group|Scope|Primary Admin numbers|Count|
|---|---|---|---:|
|AW-01|Admin access/session|A06|1|
|AW-02|Operations overview/attention/close|A01, A07, A08|3|
|AW-03|Booking management|A02, A03|2|
|AW-04|Dispatch/routes/map|A04, A05|2|
|AW-05|Communities/coverage/calendar|A09, A10, A11|3|
|AW-06|Customer/business accounts|A20, A21|2|
|AW-07|Drivers/staff availability|A22, A23|2|
|AW-08|Vehicles/maintenance|A26, A27|2|
|AW-09|Catalogue/plans/pricing|A12, A13, A14, A15, A16, A17|6|
|AW-10|Subscription periods/entitlements|A18, A19|2|
|AW-11|Company bins/custody|A28, A29|2|
|AW-12|Washing/returns|A30, A31, A32, A33|4|
|AW-13|Customer payments/refunds|A34, A35, A36, A37|4|
|AW-14|Provider/bank reconciliation|A38, A39|2|
|AW-15|Expenses/suppliers/purchasing|A40, A41, A42, A43, A44, A45|6|
|AW-16|Employees/salaries/advances|A24, A25, A46, A47, A48|5|
|AW-17|Stock/reusable assets/losses|A50, A51, A52, A53, A54, A55|6|
|AW-18|Office fuel|A56, A57, A58, A59|4|
|AW-19|Money/financial reporting|A49, A60, A61, A62, A63, A64|6|
|AW-20|Support/notifications/deletion coordination|A65, A66, A67, A68, A69|5|
|AW-21|Settings/permissions/audit/system recovery|A70, A71, A72, A73, A74, A75|6|
|**Total**|All21 groups covered|**A01–A75**|**75**|

PRD has18 broader AD modules; the screen inventory has21 AW groups. Mapping is retained: AD01→AW02;02→05;03→03;04→04;05→06/07/21;06→08;07→09;08→10;09→11;10→12;11→13/14 (money account links AW19);12→15;13→16;14→17;15→18;16→19;17→20;18→21. AW01 additionally covers private access/session requirements. Account-deletion coordination in A69 follows NF-13 and the accepted Customer request/status flow; it is not an invented automated legal/retention policy.

## Design batches and review gates

The order is dependency-based and follows the owner's first five operational tasks. Each batch must finish its listed screens, meaningful links, relevant overlay/state coverage and desktop/narrow review before another batch starts. Later-batch destinations use explicit review boundaries; they are not counted as finished. No unrelated module is delegated or designed early.

|Batch|Primary scope|Count|Required review scenario|
|---|---|---:|---|
|B01 · Operations foundation and private access|A01 Dashboard; A02 Bookings; A03 Booking details; A04 Dispatch and assignment; A05 Routes and collection monitoring; A06 Admin access and session recovery|6|Dashboard → bookings/detail → internal assignment → route/list/map monitoring; sign-in/expiry/revocation boundary. Review the desktop shell, real table density, internal-only assignment and a narrow state before expanding the style.|
|B02 · Exceptions, handover and service areas|A07 Attention and exceptions; A08 Daily close and handover; A09 Communities and subareas; A10 Area detail and coverage; A11 Service calendar and capacity|5|Attention → source/recovery boundary; day close retains work; Spintex/Baatsona coverage/calendar change previews affected bookings.|
|B03 · Catalogue, plans and automatic pricing|A12 Service catalogue; A13 Plan definitions; A14 Plan definition editor; A15 Pricing versions; A16 Pricing rule editor; A17 Automatic price preview|6|Waste/bin/vehicle catalogue → plan draft → versioned rules → sample price preview; incomplete O1/O4 policies block publication without hiding launch scope.|
|B04 · Subscriptions, customers and drivers|A18 Subscriptions; A19 Subscription detail and entitlement ledger; A20 Customer and business accounts; A21 Customer account details; A22 Drivers; A23 Driver profile, access and availability|6|Paid-period/entitlement trace → owning customer/location; company-driver invitation/profile/availability; no interface-based role grants.|
|B05 · Employees and fleet|A24 Employees; A25 Employee profile and pay history; A26 Vehicles; A27 Vehicle details, maintenance and fuel history|4|Employee identity/pay-access boundaries and available/restricted vehicles; maintenance/fuel-history links; no new payroll or capacity policy.|
|B06 · Bin custody, washing and returns|A28 Company bin register; A29 Bin identity and custody timeline; A30 Washing queue; A31 Per-bin wash details; A32 Return and retrieval planner; A33 Return task details|6|Original taken/received/washed → same-original return; optional temporary delivery/retrieval/included rubbish; failed and partial handovers stay owed.|
|B07 · Payments, refunds and reconciliation|A34 Customer payments; A35 Payment details and receipt; A36 Refunds; A37 Refund details; A38 Payment reconciliation; A39 Settlement details|6|Payment purpose/receipt → refund states → fee/net settlement/source match; pending/duplicate effects stay distinct.|
|B08 · Expenses, suppliers and purchasing|A40 Expenses; A41 Expense details; A42 Suppliers; A43 Supplier details and payables; A44 Purchases and orders; A45 Purchase details and goods receipt|6|Expense/payable → supplier → order/partial receipt; link actual outgoing payment without duplicating expense or stock.|
|B09 · Salary obligations, advances and money accounts|A46 Salary periods; A47 Salary period review; A48 Advances and driver floats; A49 Business accounts and cashbook|4|Salary owed/part-paid/paid → advances/float settlement → bank/MoMo/cashbook allocations; no invented tax/deduction or customer-cash policy.|
|B10 · Consumables, equipment and losses|A50 Consumable stock; A51 Stock item details; A52 Stock movement ledger; A53 Physical stock count; A54 Company equipment and assets; A55 Losses and damage|6|Purchase receipt → issue/transfer → physical count → attributed adjustment; reusable assets/custody and damage/loss remain distinct.|
|B11 · Office fuel|A56 Office fuel balances; A57 Fuel purchases and receipts; A58 Fuel issues to vehicles; A59 Fuel count and variances|4|Measured receipt → office stock → vehicle issue/return → physical count; issue is not consumption and costing stays O7.|
|B12 · Financial reporting and adjustments|A60 Financial overview; A61 Income and earned-revenue ledger; A62 Financial adjustments; A63 Provisional profit and loss; A64 Reports and analytics|5|Cash versus earned revenue/costs/assets → correction → provisional P&L and source/route reports; missing basis/costs disclosed.|
|B13 · Support, notifications and deletion coordination|A65 Support cases; A66 Support case details; A67 Service recovery queue; A68 Notifications and templates; A69 Account deletion requests and service coordination|5|Issue → reply/recovery → permitted notification; deletion request/identity/service coordination; no restored pickup media or blanket deletion block.|
|B14 · Access, audit, configuration and system recovery|A70 Roles and permissions; A71 Audit history; A72 Settings and policy configuration; A73 Imports and opening balances; A74 System recovery and background jobs; A75 Pickup-media deletion monitor|6|Permission change → audit; draft settings → import/opening-balance review; safe retry and media-cleanup monitor; no live integrations.|

**Recommended first batch: B01, exactly A01–A06.** Establish the reusable shell, navigation, table/filter/form/status patterns inside these screens. Start with Dashboard, Booking management, Booking details, Dispatch/assignment, Routes/collection monitoring, then private access/session states. Use a paid-but-internally-unassigned booking and a separately assigned route, preserving customer confirmation. First-batch approval must cover a real bookings table, selected-route map/list, assignment conflict, unauthorised/session recovery, empty/loading/error, and narrower layout. Historical gate: B01 was subsequently authorised and returned for review. The latest owner approval accepts v0.2 and authorises B02 A07–A11; A12 onward remains held.

## Shared states, permissions and acceptance obligations

Every detailed entry below inherits these definitions; its additional states and criterion remain mandatory.

**L — list/workspace:** loading, truly empty, filtered no-results with Clear, load failure/Retry retaining filters, permission denied, stale/partial data and action-result feedback. A failed load is not an empty dataset or a zero financial amount.

**R — record:** loading, missing/unavailable/forbidden record, read-only historical or corrected information, recoverable error and clear Back. **E — editor/action:** invalid required/units/amount, dirty/discard, submitting, success, failure with retained values/retry, concurrent-edit conflict and related-record eligibility recheck. **S — session:** entering, pending, invalid/expired, retry, unavailable/revoked/unauthorised and safe recovery. These are contextual variants, not permission to omit a listed screen's actual empty/error or successful outcome.

**Permissions:** SA means an already-authorised Super Admin, never a permission gained by choosing a workspace. Every screen/action remains permission checked. OPS, CONFIG, PEOPLE, HR/PAYROLL, FLEET/CUSTODY, FIN, PROCUREMENT/INV/FUEL, SUPPORT, SEC/AUDIT/SYS are proposed capability families to make sensitive boundaries reviewable, not final new roles or granted authority. Entries identify read/write/restricted action scope; the final non-owner staff matrix, approval authority and dual-role identity policy remain owner decisions. Dispatch access does not imply salary, bank, private identity or financial-adjustment access. Forbidden direct links and stale/revoked sessions need meaningful recovery.

**Common acceptance:** retain approved grayscale identity/purpose copy; desktop and narrower layouts have reachable controls with no fixed-action overlap; relevant state/overlay is inspectable; filters/Back retain context; synthetic totals/quantities agree; date/unit/currency/basis are explicit; critical actions have consequences/reason and no duplicate effect in the prototype; accessible keyboard/focus/labels/reduced-motion intent is documented. FigCraft playback/static inspection and later browser/screen-reader/backend testing must be reported separately. O1–O8 branches remain visibly isolated in review material, not silently approved.

## Numbered primary-screen details

### B01 — Operations foundation and private access

#### A01 / AW-02.01 — Dashboard

- **Purpose:** Find the day's actionable work.
- **Required information:** Selected date/area, confirmed pickups, unassigned jobs, separate wash/return obligations, payment/system exceptions and data freshness.
- **Main actions:** Filter date/area; open each counter's source queue. **Related screens:** A02,A04,A05,A07,A30,A32,A60,A75.
- **Dialogs/drawers:** Date/area filter; scoped search results.
- **Required states:** L; partial-data and unavailable-metric blocks.
- **Permissions:** SA; OPS.read; finance blocks additionally FIN.read.
- **Business-rule dependencies:** Internal allocation; separate fulfilment; O4/O7/O8.
- **Specific acceptance criterion:** Each count opens the same period/status records; completed collection cannot imply completed washing or return.

#### A02 / AW-03.01 — Bookings

- **Purpose:** Find accepted requests and commercial exceptions.
- **Required information:** Reference, customer/location, date/window, service, funding, payment, pickup and wash/return statuses.
- **Main actions:** Search/filter/sort; open booking; review eligible bulk action. **Related screens:** A01,A03,A04,A18,A34.
- **Dialogs/drawers:** Filters/columns; bulk affected-set review.
- **Required states:** L; unassigned, paid/service-resolution, cancelled and partial.
- **Permissions:** SA; OPS.read; approved booking changes OPS.write.
- **Business-rule dependencies:** Accepted snapshot; internal assignment; O1/O3/O4/O6.
- **Specific acceptance criterion:** A paid confirmed but internally unassigned booking stays confirmed; customer assignment notices are absent.

#### A03 / AW-03.02 — Booking details

- **Purpose:** Inspect the exact accepted service and its distinct outcomes.
- **Required information:** Accepted itemised price/version, location/access, service date, collection, per-bin washing/return, payment and amendment history tabs.
- **Main actions:** Review automatically repriced change/cancellation; open payment/custody; dispatch eligible work. **Related screens:** A02,A04,A19,A29,A31,A33,A35,A37,A66.
- **Dialogs/drawers:** Change/consequence review; retained receipt preview; reason/confirmation.
- **Required states:** R+E; partial collection, late-paid resolution, media unavailable and amendment failure.
- **Permissions:** SA; OPS.read/write; financial action FIN.write separately.
- **Business-rule dependencies:** Immutable price; temporary rubbish inclusion; media deletion; O1/O3/O5/O6/O8.
- **Specific acceptance criterion:** Changes retain the original snapshot; a completed pickup has no accessible pickup gallery and still shows owed bin work.

#### A04 / AW-04.01 — Dispatch and assignment

- **Purpose:** Allocate company work internally.
- **Required information:** Unassigned/assigned tasks, community/subarea, compatible available drivers/vehicles, load/capacity and booked windows.
- **Main actions:** Select/group/ungroup; assign/reassign with reason; preview conflicts. **Related screens:** A02,A03,A05,A07,A23,A27,A32.
- **Dialogs/drawers:** Driver/vehicle chooser; affected-job review; conflict and reassignment confirmation.
- **Required states:** L+E; unavailable/revoked driver, unavailable vehicle, stale selection and partial bulk failure.
- **Permissions:** SA; OPS.dispatch; eligibility read from PEOPLE/FLEET.
- **Business-rule dependencies:** Own fleet; no arbitrary price; O4/O8.
- **Specific acceptance criterion:** Assignment changes only the authorised internal work; no over-capacity override or customer assignment message is implied.

#### A05 / AW-04.02 — Routes and collection monitoring

- **Purpose:** Monitor routes, ordered stops and actual work.
- **Required information:** Route list/map and selected-route tabs, saved pins/landmarks, stop order, driver/vehicle, per-bin progress, exceptions and outstanding handovers.
- **Main actions:** Select route/stop; switch map/list; reorder with alternative controls; reassign unfinished work; open booking. **Related screens:** A03,A04,A07,A08,A27,A33.
- **Dialogs/drawers:** Stop detail; reorder review; unavailable-map recovery.
- **Required states:** L+R; map failure/denied location, stale driver updates, mixed completed/unfinished stops.
- **Permissions:** SA; OPS.read/dispatch.
- **Business-rule dependencies:** Manual routing; saved accepted locations; no assumed live GPS/route optimisation; O4/O8.
- **Specific acceptance criterion:** List/map retain the selected route and correct stop; route closure cannot complete unserved pickups or owed returns.

#### A06 / AW-01.01 — Admin access and session recovery

- **Purpose:** Enter the private authorised web workspace.
- **Required information:** Staff identity/sign-in context, session recovery, access status and requested permitted destination.
- **Main actions:** Sign in through a simulated boundary; recover expired session; sign out. **Related screens:** A01,A70,A72.
- **Dialogs/drawers:** Re-authentication/session-expiry; sign-out confirmation.
- **Required states:** S; invalid/expired/retry, unavailable/revoked access, safe unauthorised deep link.
- **Permissions:** Existing authorised staff only; no self-service Admin grant.
- **Business-rule dependencies:** Server authorisation intent; unresolved staff/dual-role identity policy.
- **Specific acceptance criterion:** An unauthorised selection never grants Admin; recovery returns only to a permitted destination and retains an eligible draft safely.

### B02 — Exceptions, handover and service areas

#### A07 / AW-02.02 — Attention and exceptions

- **Purpose:** Give unfinished work an accountable next action.
- **Required information:** Failed/uncompleted jobs, overdue originals/temporary bins, access/load/vehicle problems, payment and system issue references, owner and next action.
- **Main actions:** Filter category/age; assign follow-up owner; open source; arrange permitted recovery. **Related screens:** A03,A05,A08,A33,A67,A74,A75.
- **Dialogs/drawers:** Owner/next-action editor; source issue drawer.
- **Required states:** L+E; no issues, unavailable source, reassigned case and stale update.
- **Permissions:** SA; OPS.read/write; finance/system detail separately scoped.
- **Business-rule dependencies:** No automatic fees or false completion; O3/O4/O5/O8.
- **Specific acceptance criterion:** Every issue keeps its source obligation and next action; resolving a report alone does not fulfil physical work.

#### A08 / AW-02.03 — Daily close and handover

- **Purpose:** Review the day without erasing unfinished work.
- **Required information:** Date/area, completed and open tasks, custody still owed, unsynced actions, open exceptions, reviewer/handover notes.
- **Main actions:** Review source rows; record handover/day-close review; reopen source issue. **Related screens:** A01,A05,A07,A32,A74.
- **Dialogs/drawers:** End-day confirmation; outstanding-obligations review.
- **Required states:** L+E; pending sync, unresolved custody, saved review and retry/conflict.
- **Permissions:** SA; OPS.close; no bulk service-completion permission.
- **Business-rule dependencies:** Collection versus custody; O5/O8.
- **Specific acceptance criterion:** Closing review retains unfinished pickups, returns and sync issues with their owners and does not trigger their media deletion.

#### A09 / AW-05.01 — Communities and subareas

- **Purpose:** Manage the configured service hierarchy.
- **Required information:** Community/subarea names, coverage status, availability summary and affected-booking count.
- **Main actions:** Search; add/edit hierarchy draft; open area and calendar. **Related screens:** A10,A11,A04.
- **Dialogs/drawers:** Area add/edit; impact review.
- **Required states:** L+E; duplicate hierarchy, draft/unpublished and referenced area unavailable.
- **Permissions:** SA; CONFIG.areas.
- **Business-rule dependencies:** Community Spintex / Subarea Baatsona; O4.
- **Specific acceptance criterion:** Baatsona remains under Spintex; Sector B/C are not silently configured; existing work is previewed before changes.

#### A10 / AW-05.02 — Area detail and coverage

- **Purpose:** Edit coverage with awareness of paid work.
- **Required information:** Hierarchy, coverage boundary/pins, location exceptions, service windows and related current bookings/returns.
- **Main actions:** Adjust coverage draft; inspect contradictory pin; preview and publish only valid configuration. **Related screens:** A09,A11,A03,A21.
- **Dialogs/drawers:** Coverage/location editor; affected-bookings confirmation.
- **Required states:** R+E; map failure, missing coverage, conflicting classification and publish failure.
- **Permissions:** SA; CONFIG.areas; OPS affected-work read.
- **Business-rule dependencies:** Preserve accepted booking locations/prices; O4.
- **Specific acceptance criterion:** An area edit cannot silently move/reprice accepted bookings; unsupported coverage stays explicitly draft.

#### A11 / AW-05.03 — Service calendar and capacity

- **Purpose:** Configure available service dates and limits.
- **Required information:** Regular weekdays, custom dates/charges linkage, closures, windows and separately constrained collection/wash/return resources.
- **Main actions:** Edit availability/capacity draft; review affected work; open linked price rules. **Related screens:** A09,A10,A16,A04,A32.
- **Dialogs/drawers:** Day/window editor; closure/impact review.
- **Required states:** L+E; unavailable/full dates, conflicting paid reservations, unset capacity and save failure.
- **Permissions:** SA; CONFIG.calendar.
- **Business-rule dependencies:** Special fee never overrides capacity; O1/O4/O5.
- **Specific acceptance criterion:** A calendar change discloses paid-booking/return impact; missing policy is not replaced with an invented window or hold duration.

### B03 — Catalogue, plans and automatic pricing

#### A12 / AW-09.01 — Service catalogue

- **Purpose:** Maintain pictured service inputs and compatibility.
- **Required information:** Tabs for waste categories, bin sizes/images and vehicle categories/images; capacities, availability and compatibility drafts.
- **Main actions:** Add/edit/archive eligible catalogue item; preview images/labels; inspect affected prices. **Related screens:** A14,A16,A17,A27,A29.
- **Dialogs/drawers:** Catalogue editor; image chooser/preview; archive impact.
- **Required states:** L+E; incomplete attributes, unsupported combination and unavailable asset.
- **Permissions:** SA; CONFIG.catalogue.
- **Business-rule dependencies:** Automatic configured prices; O2/O4.
- **Specific acceptance criterion:** All three catalogue types are instantiated; no invented capacity or new vehicle capability becomes published by default.

#### A13 / AW-09.02 — Plan definitions

- **Purpose:** Find launch service products and publication status.
- **Required information:** Pay-as-you-go, weekly and monthly definitions, versions, service eligibility and policy-completeness indicators.
- **Main actions:** Open/create draft; compare published/draft definition. **Related screens:** A14,A15,A18.
- **Dialogs/drawers:** Definition/version chooser; archive review.
- **Required states:** L; weekly unpublished/policy-incomplete is distinct from removed scope.
- **Permissions:** SA; CONFIG.plans.
- **Business-rule dependencies:** Weekly/monthly/paygo scope; O1/O3/O6.
- **Specific acceptance criterion:** Weekly remains present without an invented quota; described monthly product explicitly has four included collections.

#### A14 / AW-09.03 — Plan definition editor

- **Purpose:** Review product rules before publication.
- **Required information:** Service scope, bin/area eligibility, entitlement count, selected weekdays, date-generation/billing fields and effective version.
- **Main actions:** Edit/save draft; preview four-date proposal; review publication consequences. **Related screens:** A13,A11,A16,A17,A19.
- **Dialogs/drawers:** Affected-product publish review; discard confirmation.
- **Required states:** R+E; missing O1 fields, incompatible service and invalid date generation.
- **Permissions:** SA; CONFIG.plans.publish only when required decisions are supplied.
- **Business-rule dependencies:** Exactly four described monthly collections; O1/O3/O4/O5/O6.
- **Specific acceptance criterion:** No 28-day anchor, fifth visit/fee or weekly quota is inferred; policy-incomplete publication remains blocked.

#### A15 / AW-09.04 — Pricing versions

- **Purpose:** Track automatic rules over time.
- **Required information:** Rule versions, effective dates, scope, publication status, change author and affected products.
- **Main actions:** Open/compare versions; create successor draft; inspect price preview. **Related screens:** A12,A14,A16,A17,A03.
- **Dialogs/drawers:** Version comparison; publish/effective-date review.
- **Required states:** L; historical read-only, conflicting dates and incomplete draft.
- **Permissions:** SA; CONFIG.pricing.
- **Business-rule dependencies:** Accepted-price immutability; O1/O3/O4/O6.
- **Specific acceptance criterion:** A new version never edits the stored price of an existing accepted booking.

#### A16 / AW-09.05 — Pricing rule editor

- **Purpose:** Configure deterministic price inputs and fees.
- **Required information:** Collection and transport rules, washing by bin/count, optional temporary fees, special-date charges, compatibility, coverage and effective dates.
- **Main actions:** Edit draft rules; validate overlaps; preview result; review publication. **Related screens:** A11,A12,A14,A15,A17.
- **Dialogs/drawers:** Rule condition editor; impact/publish confirmation.
- **Required states:** R+E; missing rule, overlap, invalid currency/quantity and unapproved-policy state.
- **Permissions:** SA; CONFIG.pricing.write/publish.
- **Business-rule dependencies:** Automatic quote; optional replacement includes its rubbish; O1/O3/O4/O5/O6.
- **Specific acceptance criterion:** No per-booking manual quote field or duplicate included transport/temporary rubbish charge is introduced.

#### A17 / AW-09.06 — Automatic price preview

- **Purpose:** Test a configuration without selling it.
- **Required information:** Sample location/service, bins/waste/vehicle, date, subscription coverage, washing/temporary choices, rule version and itemised result.
- **Main actions:** Change preview inputs; calculate mock quote; compare versions; return to rule. **Related screens:** A03,A14,A15,A16.
- **Dialogs/drawers:** Existing item/location chooser; validation details.
- **Required states:** E; unsupported/unconfigured input, no capacity and calculation failure.
- **Permissions:** SA; CONFIG.preview; no payment or publication effect.
- **Business-rule dependencies:** Snapshot and covered-service rules; O1/O3/O4/O5/O6.
- **Specific acceptance criterion:** Existing illustrative 20+15+7=42 and optional temporary8=50 are labelled samples; declining washing clears dependent temporary/return charges.

### B04 — Subscriptions, customers and drivers

#### A18 / AW-10.01 — Subscriptions

- **Purpose:** Find paid periods and renewal exceptions.
- **Required information:** Customer/location, product, paid period, entitlement summary, generated visits and renewal/payment issue.
- **Main actions:** Filter/open; review policy-eligible management proposal. **Related screens:** A19,A21,A14,A34.
- **Dialogs/drawers:** Filters; management/consequence review.
- **Required states:** L; active/expired/paused draft, no plan and renewal unresolved.
- **Permissions:** SA; OPS.subscriptions.read; permitted commercial change separately scoped.
- **Business-rule dependencies:** No duplicate sale for generated visits; O1/O3/O5/O6.
- **Specific acceptance criterion:** Expired service does not remove owed original returns or temporary-bin retrieval.

#### A19 / AW-10.02 — Subscription detail and entitlement ledger

- **Purpose:** Trace each paid collection entitlement.
- **Required information:** Period/payment tabs, four dates for described monthly package, available/reserved/used/released entries, visits, renewal and amendment history.
- **Main actions:** Open related visit/payment; preview move/cancel/regeneration without silent application. **Related screens:** A18,A03,A14,A35,A33.
- **Dialogs/drawers:** Entitlement/history detail; affected-date management review.
- **Required states:** R+E; renewal unpaid/unconfirmed, partial use, policy-incomplete and duplicate generation.
- **Permissions:** SA; OPS.subscriptions; FIN detail separately scoped.
- **Business-rule dependencies:** Four collections; separate funding; O1/O3/O5/O6.
- **Specific acceptance criterion:** Four reviewed rows remain tied to the same paid period; combined return has no automatic extra credit debit.

#### A20 / AW-06.01 — Customer and business accounts

- **Purpose:** Find permitted customer/service entities.
- **Required information:** Household/business type, authorised contacts, location count and account/service status.
- **Main actions:** Search/filter; open account; add permitted customer draft. **Related screens:** A21,A02,A18,A65.
- **Dialogs/drawers:** Customer create/contact form; scoped search.
- **Required states:** L+E; no customers, duplicate/contact validation and access unavailable.
- **Permissions:** SA; PEOPLE.customers.read/write.
- **Business-rule dependencies:** Own/authorised locations; unresolved business membership/identity policy.
- **Specific acceptance criterion:** Customer and business rows retain meaningful contacts without creating fictional subscriptions or bookings.

#### A21 / AW-06.02 — Customer account details

- **Purpose:** Inspect service relationships and contact/location history.
- **Required information:** Account/contact, authorised business contacts, locations/pins/access, booking/plan/bin/payment timelines and deletion context tabs.
- **Main actions:** Edit contact/location; review membership; open source service/deletion case. **Related screens:** A20,A03,A19,A29,A35,A69.
- **Dialogs/drawers:** Contact/location editor; membership and affected-booking review.
- **Required states:** R+E; lost/revoked access, unavailable location, dirty edit and request pending.
- **Permissions:** SA; PEOPLE.customer; sensitive payment/identity actions separately scoped.
- **Business-rule dependencies:** Accepted location snapshots; O2/O3/O5; identity/retention unresolved.
- **Specific acceptance criterion:** Editing a profile does not silently replace an existing booking's address; no membership or role grant occurs through selection alone.

#### A22 / AW-07.01 — Drivers

- **Purpose:** Manage company-authorised driver availability.
- **Required information:** Driver ID, linked employee, authorised access, invitation/activation and availability, assigned vehicle/route.
- **Main actions:** Search/filter; invite; open driver; review activation/deactivation. **Related screens:** A23,A24,A25,A04.
- **Dialogs/drawers:** Invite/activation/access-change confirmation.
- **Required states:** L+E; invitation expired, unauthorised, unavailable and deactivated with work owed.
- **Permissions:** SA; PEOPLE.drivers; access changes SEC.roles separately.
- **Business-rule dependencies:** Own fleet; no public collector marketplace; O8 and staff identity policy.
- **Specific acceptance criterion:** Only authorised company drivers are assignable; deactivation previews assigned unfinished work.

#### A23 / AW-07.02 — Driver profile, access and availability

- **Purpose:** Review an individual driver's work eligibility.
- **Required information:** Identity/contact, employee link, existing permissions, availability, vehicle/routes, work history and open custody.
- **Main actions:** Edit availability/contact; review authorised access change; open route/history/employee. **Related screens:** A22,A25,A04,A05,A27,A70.
- **Dialogs/drawers:** Availability editor; invite/access review; read-only work record.
- **Required states:** R+E; revoked, expired invite, conflicting assignment and inactive vehicle.
- **Permissions:** SA; PEOPLE.driver; SEC.roles for permission writes; payroll separately restricted.
- **Business-rule dependencies:** Permission-aware assignment; O4/O8; dual-role identity unresolved.
- **Specific acceptance criterion:** Selecting Customer/Driver cannot grant permissions; driver availability changes do not complete, charge or erase assigned work.

### B05 — Employees and fleet

#### A24 / AW-16.01 — Employees

- **Purpose:** Maintain the staff directory beyond driver accounts.
- **Required information:** Employee identity, job/team, active status, linked driver access and pay-record availability.
- **Main actions:** Search/open; create/edit staff draft; initiate authorised invitation. **Related screens:** A25,A22,A46,A70.
- **Dialogs/drawers:** Employee create; invitation/activation review.
- **Required states:** L+E; inactive/duplicate/missing contact and forbidden pay details.
- **Permissions:** SA; PEOPLE.employees; HR/PAYROLL read separately scoped.
- **Business-rule dependencies:** No public staff enrolment; identity and retention unresolved.
- **Specific acceptance criterion:** One employee/driver identity can be linked without duplicating salary obligations or exposing pay to ordinary dispatch users.

#### A25 / AW-16.02 — Employee profile and pay history

- **Purpose:** Review employment and pay records in context.
- **Required information:** Contact, active status, effective pay agreements, approved changes, period obligations, payments/advances and linked driver profile.
- **Main actions:** Edit permitted terms; view source salary/payment; review approved adjustment. **Related screens:** A24,A23,A46,A47,A48,A49.
- **Dialogs/drawers:** Effective-term editor; reasoned adjustment; retained document preview.
- **Required states:** R+E; future terms, unpaid/part-paid, restricted fields and edit conflict.
- **Permissions:** SA; HR/PAYROLL; operational fields separately scoped.
- **Business-rule dependencies:** O7; statutory payroll and deduction rules not invented.
- **Specific acceptance criterion:** Changing future terms does not rewrite paid history; driver incidents do not automatically create deductions.

#### A26 / AW-08.01 — Vehicles

- **Purpose:** Find the operable company fleet.
- **Required information:** Vehicle identity/class, approved capacity, availability, maintenance restriction and current driver/route.
- **Main actions:** Search/open; add/edit vehicle; record restriction. **Related screens:** A27,A04,A05.
- **Dialogs/drawers:** Vehicle editor; breakdown/restriction and affected-route review.
- **Required states:** L+E; no vehicle, unavailable/restricted and incomplete capacity.
- **Permissions:** SA; FLEET.read/write.
- **Business-rule dependencies:** Own fleet and configured capabilities; O4/O7.
- **Specific acceptance criterion:** Only eligible available vehicles are offered to dispatch; no new load/capacity fact is fabricated.

#### A27 / AW-08.02 — Vehicle details, maintenance and fuel history

- **Purpose:** Trace one vehicle's readiness and operating records.
- **Required information:** Vehicle/class, driver/route, maintenance/condition timeline, office fuel issues, separately recorded consumption and linked costs.
- **Main actions:** Record maintenance/fault/restriction; open issue, dispatch or fuel source. **Related screens:** A26,A04,A05,A41,A58,A64.
- **Dialogs/drawers:** Maintenance/fault editor; availability impact review.
- **Required states:** R+E; breakdown, no issued fuel, consumption unrecorded and stale history.
- **Permissions:** SA; FLEET; FIN/FUEL source detail separately scoped.
- **Business-rule dependencies:** Fuel issued is not consumed; O4/O7.
- **Specific acceptance criterion:** 20L office-issued example stays an issue, not route consumption or efficiency; maintenance cannot silently reassign jobs.

### B06 — Bin custody, washing and returns

#### A28 / AW-11.01 — Company bin register

- **Purpose:** Locate original and temporary company bins.
- **Required information:** Unique ID/QR, size, condition, original/temporary purpose, current custody/location and open return/retrieval.
- **Main actions:** Search/filter; open bin; review configured placement/reclaim. **Related screens:** A29,A21,A30,A32,A54,A55.
- **Dialogs/drawers:** Bin identity/label preview; issue/reclaim review.
- **Required states:** L+E; unplaced, reserved, missing/damaged, unreturned temporary and policy-incomplete issuance.
- **Permissions:** SA; CUSTODY.read/write.
- **Business-rule dependencies:** Company ownership; O2/O5.
- **Specific acceptance criterion:** Issuance is custody, never an automatic sale; unpaid future service does not hide owed returns.

#### A29 / AW-11.02 — Bin identity and custody timeline

- **Purpose:** Trace the same physical asset through each handover.
- **Required information:** ID/QR, condition, company ownership, customer/driver/depot events, wash record and related original/temporary links.
- **Main actions:** Inspect/record authorised handover; review correction/incident; open wash/return source. **Related screens:** A28,A31,A33,A21,A55,A71.
- **Dialogs/drawers:** Handover/condition editor; reasoned correction; label preview.
- **Required states:** R+E; wrong/unknown ID, quantity mismatch, partial custody and stale event.
- **Permissions:** SA; CUSTODY; corrections attributed/audited.
- **Business-rule dependencies:** Scan is identity only; O2/O5/O8.
- **Specific acceptance criterion:** A physical handover is separately recorded; no correction silently substitutes a different original or restores pickup media.

#### A30 / AW-12.01 — Washing queue

- **Purpose:** Track bins received, in washing and ready for return.
- **Required information:** Per-original ID, source pickup, taken/received/washing/washed states, depot and owed return.
- **Main actions:** Filter/group; open wash; receive eligible originals; mark actual washing stage. **Related screens:** A31,A29,A32,A03.
- **Dialogs/drawers:** Depot intake/quantity discrepancy; stage review.
- **Required states:** L+E; taken not received, partial multi-bin intake, delayed and unavailable record.
- **Permissions:** SA; CUSTODY.washing.
- **Business-rule dependencies:** Initial collection can be complete; O5/O8.
- **Specific acceptance criterion:** Received and washed are distinct from returned; completing washing does not fulfil customer handback.

#### A31 / AW-12.02 — Per-bin wash details

- **Purpose:** Inspect one original's cleaning and custody.
- **Required information:** Same original ID, collection outcome, intake/condition, wash events, readiness, return appointment and optional replacement.
- **Main actions:** Record valid intake/wash stage; arrange return; open source booking/bin. **Related screens:** A30,A29,A03,A32,A33.
- **Dialogs/drawers:** Depot receive; readiness/condition review.
- **Required states:** R+E; wrong location/ID, incomplete intake, partial wash and update conflict.
- **Permissions:** SA; CUSTODY.washing.
- **Business-rule dependencies:** Same original returns; no media retention extension; O5/O8.
- **Specific acceptance criterion:** DMP-M02 received at depot still owes washing/return; a pickup-complete state does not imply washed or returned.

#### A32 / AW-12.03 — Return and retrieval planner

- **Purpose:** Arrange owed bin work independently of new sales.
- **Required information:** Ready originals, return dates/access, optional temporary retrieval/rubbish, multiple-bin partials and existing routes.
- **Main actions:** Filter/group; schedule permitted return; add to internal route; open task. **Related screens:** A33,A04,A05,A29,A31,A19.
- **Dialogs/drawers:** Appointment and route chooser; partial/failed-return review.
- **Required states:** L+E; no future subscription, failed access, no temporary and timing unresolved.
- **Permissions:** SA; CUSTODY.plan; OPS.dispatch separately.
- **Business-rule dependencies:** Temporary fee includes rubbish; O1/O2/O5.
- **Specific acceptance criterion:** Paygo or expired subscription retains a return path without compulsory new paid collection or implicit entitlement debit.

#### A33 / AW-12.04 — Return task details

- **Purpose:** Review independently fulfilled handovers.
- **Required information:** Task/customer/address/window, original IDs and readiness, temporary IDs, physical original return, retrieval, included rubbish and exception history.
- **Main actions:** Inspect actual outcomes; arrange recovery; review attributed correction. **Related screens:** A32,A29,A03,A05,A67.
- **Dialogs/drawers:** Per-bin handover detail; failed/partial outcome and recovery review.
- **Required states:** R+E; wrong bin, original-only, multiple originals, partial/failed and pending/accepted sync.
- **Permissions:** SA; CUSTODY; authorised correction separately scoped.
- **Business-rule dependencies:** Same original; independent temporary/rubbish outcomes; O1/O3/O5/O8.
- **Specific acceptance criterion:** Ama RET-FEB-02 completes only after applicable handovers succeed; no second rubbish charge or new paid order is created.

### B07 — Payments, refunds and reconciliation

#### A34 / AW-13.01 — Customer payments

- **Purpose:** Find customer money and unresolved attempts.
- **Required information:** Payment reference/purpose, payer, amount GH₵, status/channel/date, booking/period, gross/fee/refund/settlement links.
- **Main actions:** Search/filter; open verified or uncertain attempt; open refund/reconciliation. **Related screens:** A35,A36,A38,A03,A19.
- **Dialogs/drawers:** Filters; purpose/unmatched detail.
- **Required states:** L; pending/failed/verified, late-paid/service-resolution and duplicate event.
- **Permissions:** SA; FIN.payments.read; controlled correction separately.
- **Business-rule dependencies:** Paystack selected, redirect not proof; O6/O7.
- **Specific acceptance criterion:** Duplicate attempt/webhook fixture cannot appear as a second commercial receipt or a second booked service.

#### A35 / AW-13.02 — Payment details and receipt

- **Purpose:** Trace one payment to what it funded.
- **Required information:** Attempt/reference, amount/currency, verification, itemised purpose, fees/refunds, receipt and settlement events.
- **Main actions:** Open source booking/period; preview receipt; initiate eligible refund review. **Related screens:** A34,A03,A19,A37,A39.
- **Dialogs/drawers:** Receipt preview; refund review; discrepancy detail.
- **Required states:** R+E; unverified/pending, amount mismatch, partial refund and unavailable receipt.
- **Permissions:** SA; FIN.payments; refund action FIN.refunds separately.
- **Business-rule dependencies:** Immutable transaction history; O3/O6/O7.
- **Specific acceptance criterion:** Customer return success alone is not verified payment; receipt and later refund/settlement remain separate.

#### A36 / AW-13.03 — Refunds

- **Purpose:** Track requests separately from returned money.
- **Required information:** Source payment/service lines, requested/refunded/remaining amounts, reason, processing and failure state.
- **Main actions:** Filter/open; review eligible request; inspect failed retry. **Related screens:** A37,A35,A38,A66.
- **Dialogs/drawers:** Refund review and confirmation.
- **Required states:** L+E; requested, processing, succeeded, partial and failed/retrying.
- **Permissions:** SA; FIN.refunds; no policy-invented auto refund.
- **Business-rule dependencies:** O3/O6; remaining-refundable amount and idempotency.
- **Specific acceptance criterion:** Requested is not paid back; repeated requests do not exceed the remaining refundable amount.

#### A37 / AW-13.04 — Refund details

- **Purpose:** Review an attributable line-level refund outcome.
- **Required information:** Original payment, affected fulfilled/unfulfilled lines, decision/reason, amount, provider status and retry history.
- **Main actions:** Review/confirm allowed proposal; inspect status; retry only appropriate mock failure. **Related screens:** A36,A35,A03,A66.
- **Dialogs/drawers:** Consequence confirmation; failed retry and source-line chooser.
- **Required states:** R+E; ineligible, partial, pending and failed/duplicate.
- **Permissions:** SA; FIN.refunds.write.
- **Business-rule dependencies:** O3/O6; no erased payment or completed-service fact.
- **Specific acceptance criterion:** A completed collection and its payment remain traceable while an approved unfulfilled service refund is recorded once.

#### A38 / AW-14.01 — Payment reconciliation

- **Purpose:** Resolve differences across provider and business accounts.
- **Required information:** Provider/bank/MoMo/cash statement rows, internal payments, fees, settlements, matches, split allocations and differences.
- **Main actions:** Select mock import; compare/match; review split/correction; open source. **Related screens:** A34,A35,A39,A49,A62,A73.
- **Dialogs/drawers:** Match/split allocation; discrepancy and correction review.
- **Required states:** L+E; unmatched/duplicate/missing rows, partial match, stale and import failure.
- **Permissions:** SA; FIN.reconcile.
- **Business-rule dependencies:** Transfers are not sales; O6/O7.
- **Specific acceptance criterion:** A Paystack settlement is not counted as new revenue; unmatched money remains visible and source-linked.

#### A39 / AW-14.02 — Settlement details

- **Purpose:** Explain a provider payout and its differences.
- **Required information:** Settlement reference/date/account, included payments, gross/fees/refunds/net and matched statement transfer.
- **Main actions:** Open transactions; review match/discrepancy; return to reconciliation. **Related screens:** A38,A35,A37,A49.
- **Dialogs/drawers:** Match or fee discrepancy detail.
- **Required states:** R+E; unsettled/partial/failed match and unavailable statement.
- **Permissions:** SA; FIN.reconcile.read/write.
- **Business-rule dependencies:** Paystack and source totals; O6/O7.
- **Specific acceptance criterion:** Net settlement can be traced to its components without recording the transfer as another sale.

### B08 — Expenses, suppliers and purchasing

#### A40 / AW-15.01 — Expenses

- **Purpose:** Find incurred costs and outstanding amounts.
- **Required information:** Category/payee, incurred date, amount, source classification, receipt, vehicle/route and paid/unpaid balance.
- **Main actions:** Search/open; create expense draft; open actual outgoing payment. **Related screens:** A41,A43,A45,A49.
- **Dialogs/drawers:** Filters; payment allocation/source chooser.
- **Required states:** L+E; missing receipt, unpaid/part-paid, disputed and corrected.
- **Permissions:** SA; FIN.expenses.
- **Business-rule dependencies:** Expense versus payment/stock/asset; O7.
- **Specific acceptance criterion:** Recording a payment settles the same obligation and does not create another expense.

#### A41 / AW-15.02 — Expense details

- **Purpose:** Review a cost and its settlement evidence.
- **Required information:** Amount/category/basis, payee, source receipt, operational links, due/paid balance and correction history.
- **Main actions:** Edit draft; preview retained receipt; allocate payment; review reasoned correction. **Related screens:** A40,A43,A45,A49,A62.
- **Dialogs/drawers:** Receipt preview; payment allocation; correction review.
- **Required states:** R+E; invalid amount, missing source, partial payment and posted/read-only history.
- **Permissions:** SA; FIN.expenses.write; FIN.payments for settlement.
- **Business-rule dependencies:** O7; exact currency and source linkage.
- **Specific acceptance criterion:** A posted correction preserves the earlier record; an asset purchase is not silently treated as consumption expense.

#### A42 / AW-15.03 — Suppliers

- **Purpose:** Find vendors and source-linked obligations.
- **Required information:** Supplier identity/contact, purchase/expense references and outstanding payable summary.
- **Main actions:** Search/add/open; edit contact. **Related screens:** A43,A40,A44,A57.
- **Dialogs/drawers:** Supplier create/contact editor.
- **Required states:** L+E; duplicate contact, no purchases and access restriction.
- **Permissions:** SA; PROCUREMENT.suppliers; payable figures FIN.read.
- **Business-rule dependencies:** O7; purchasing versus receipt/payment.
- **Specific acceptance criterion:** Supplier payment history links to actual cashbook records rather than inventing a second expense.

#### A43 / AW-15.04 — Supplier details and payables

- **Purpose:** Trace one supplier's orders, receipts and payments.
- **Required information:** Contact, purchase/partial receipt history, bills/expenses, due balance and payment/credit sources.
- **Main actions:** Edit contact; open order/expense; review allocated outgoing payment. **Related screens:** A42,A45,A41,A49,A57.
- **Dialogs/drawers:** Contact; payable allocation and retained document preview.
- **Required states:** R+E; part-paid, disputed, missing source and corrected balance.
- **Permissions:** SA; PROCUREMENT.read; FIN.write for payment allocations.
- **Business-rule dependencies:** O7; no unapproved payment terms/rates.
- **Specific acceptance criterion:** Outstanding balance reconciles to source obligations minus actual linked payments/credits, not inferred bank transfers.

#### A44 / AW-15.05 — Purchases and orders

- **Purpose:** Track ordered goods separately from receipt.
- **Required information:** Order/reference, supplier, stock/asset/fuel classification, quantities/costs, ordered/received and paid state.
- **Main actions:** Create/open draft; review order; open goods receipt or payment source. **Related screens:** A45,A43,A50,A54,A57,A49.
- **Dialogs/drawers:** Order approval/consequence review.
- **Required states:** L+E; draft/ordered, partial delivery, cancelled and supplier unavailable.
- **Permissions:** SA; PROCUREMENT; stock/finance actions separately scoped.
- **Business-rule dependencies:** Ordered is not received; O7.
- **Specific acceptance criterion:** An order alone increases neither available stock nor recorded fuel received.

#### A45 / AW-15.06 — Purchase details and goods receipt

- **Purpose:** Record actual delivery against an order.
- **Required information:** Line items, ordered/received/rejected quantities, stock/asset destination, receipt/expense/payment references.
- **Main actions:** Edit draft order; record partial/full receipt; inspect discrepancy; allocate payment. **Related screens:** A44,A43,A51,A52,A54,A57,A49.
- **Dialogs/drawers:** Goods receipt/discrepancy; source document; payment allocation.
- **Required states:** R+E; partial/over-receipt, wrong unit, duplicate receipt and correction.
- **Permissions:** SA; PROCUREMENT.receive; INV/FIN boundaries.
- **Business-rule dependencies:** O7; distinct reusable assets and consumables.
- **Specific acceptance criterion:** Partial receipt adds only accepted received quantities once; later payment is not another stock receipt or expense.

### B09 — Salary obligations, advances and money accounts

#### A46 / AW-16.03 — Salary periods

- **Purpose:** Find approved obligations and unpaid balances.
- **Required information:** Period, employee count, owed/approved/paid amounts and approval/payment status.
- **Main actions:** Open/create period draft; filter unpaid/part-paid; open employee pay history. **Related screens:** A47,A25,A48,A49.
- **Dialogs/drawers:** Period creation/consequence review.
- **Required states:** L+E; draft/unapproved, unpaid, partial, paid and corrected.
- **Permissions:** SA; PAYROLL.read/write.
- **Business-rule dependencies:** O7; agreed terms, no invented tax tables.
- **Specific acceptance criterion:** Salary owed and salary actually paid are separate totals; no automatic deduction from a service incident.

#### A47 / AW-16.04 — Salary period review

- **Purpose:** Review employee-level amounts before payment.
- **Required information:** Effective agreed pay, approved allowances/adjustments/advance treatment, obligation, paid and remaining per employee.
- **Main actions:** Review allowed adjustment; approve draft obligation; allocate full/partial payment. **Related screens:** A46,A25,A48,A49,A62.
- **Dialogs/drawers:** Pay adjustment and payment confirmation; source/history drawer.
- **Required states:** R+E; invalid/unapproved adjustment, partial pay, retry and posted correction.
- **Permissions:** SA; PAYROLL.approve/pay; final authority matrix unresolved.
- **Business-rule dependencies:** O7; no statutory rates or extra expense on settlement.
- **Specific acceptance criterion:** Paying an already-recorded salary reduces its balance once; repeated payment cannot duplicate salary cost.

#### A48 / AW-16.05 — Advances and driver floats

- **Purpose:** Keep advances and accountable cash distinct from salary/expense.
- **Required information:** Employee/driver, issued advance/float, approved settlement, supported spend, returned cash and discrepancy.
- **Main actions:** Record authorised draft; allocate supporting spend/return; review outstanding settlement. **Related screens:** A25,A41,A49,A55,A62.
- **Dialogs/drawers:** Advance/float settlement; receipt and reason review.
- **Required states:** L+E; partially supported, overdue/disputed, returned and corrected.
- **Permissions:** SA; PAYROLL for advances; FIN.float for accountable cash.
- **Business-rule dependencies:** O7; no automatic employee loss/deduction rule.
- **Specific acceptance criterion:** Issuing a float is a custody transfer, not an expense; supported spending and returned cash explain settlement without double counting.

#### A49 / AW-19.01 — Business accounts and cashbook

- **Purpose:** Trace bank, MoMo and cash movements.
- **Required information:** Business accounts, recorded balances/basis, incoming/outgoing entries, transfers, source obligations and allocated/unmatched amounts.
- **Main actions:** Filter account/direction; record authorised mock movement/transfer; allocate supplier/salary payments; inspect source. **Related screens:** A35,A38,A39,A41,A43,A47,A48,A60,A62.
- **Dialogs/drawers:** Movement/transfer; payment allocation; account editor and source drawer.
- **Required states:** L+E; opening balance unconfigured, unmatched/partial, failed and duplicate/corrected.
- **Permissions:** SA; FIN.accounts/payments.
- **Business-rule dependencies:** Cash is not revenue; transfers are not sales; O6/O7.
- **Specific acceptance criterion:** Bank/MoMo/cash records and outgoing payments are visible; business cash recording does not approve customer cash checkout.

### B10 — Consumables, equipment and losses

#### A50 / AW-17.01 — Consumable stock

- **Purpose:** Find available supplies and low-stock items.
- **Required information:** Item/unit, store, received/on-hand/reserved/issued, count freshness and low-stock configuration.
- **Main actions:** Search/open; create item draft; open purchase/movement/count. **Related screens:** A51,A44,A52,A53.
- **Dialogs/drawers:** Item/store editor; scoped low-stock configuration.
- **Required states:** L+E; no stock, insufficient stock, unset threshold and stale count.
- **Permissions:** SA; INV.read/write.
- **Business-rule dependencies:** Consumables distinct from assets/fuel; O7.
- **Specific acceptance criterion:** Available quantity derives from received movements, not purchase orders; an unset threshold is not an invented replenishment rule.

#### A51 / AW-17.02 — Stock item details

- **Purpose:** Explain an item's quantity and sources.
- **Required information:** Unit/store, opening basis, receipts/issues/returns/transfers, physical counts and linked purchasing/cost data.
- **Main actions:** Inspect ledger; record eligible issue/return; open purchase/count. **Related screens:** A50,A52,A53,A45,A55.
- **Dialogs/drawers:** Issue/return/transfer; source document drawer.
- **Required states:** R+E; insufficient stock, wrong units, partial receipt and conflict.
- **Permissions:** SA; INV; cost information FIN.read separately.
- **Business-rule dependencies:** O7; quantity and costing separate.
- **Specific acceptance criterion:** A transfer changes locations without becoming a new purchase or consumption; no negative stock is silently accepted.

#### A52 / AW-17.03 — Stock movement ledger

- **Purpose:** Trace each quantity-changing event.
- **Required information:** Item/asset/store/unit, movement type, quantity, actor/time, source and correction history.
- **Main actions:** Filter; inspect source; record/review eligible transfer/adjustment. **Related screens:** A51,A45,A53,A54,A55,A56.
- **Dialogs/drawers:** Movement/source detail; correction reason.
- **Required states:** L+E; missing source, duplicate, unit mismatch and corrected/read-only rows.
- **Permissions:** SA; INV.read; INV.adjust for corrections.
- **Business-rule dependencies:** O7; identity and quantity ledger integrity.
- **Specific acceptance criterion:** Receipt, issue, return, transfer, adjustment and disposal remain distinguishable and reconcile to on-hand quantity.

#### A53 / AW-17.04 — Physical stock count

- **Purpose:** Compare actual measured stock with records.
- **Required information:** Count scope/as-of, expected versus counted quantities, units, discrepancies and reviewer.
- **Main actions:** Start/save draft count; review discrepancies; apply only authorised reasoned adjustment. **Related screens:** A50,A51,A52,A55.
- **Dialogs/drawers:** Count discrepancy/adjustment confirmation.
- **Required states:** E; incomplete count, stale baseline, invalid unit and saved/posted conflict.
- **Permissions:** SA; INV.count/adjust.
- **Business-rule dependencies:** O7; variance is not automatically theft or payroll deduction.
- **Specific acceptance criterion:** A count does not silently overwrite history; accepted differences create attributable adjustments with before/after quantities.

#### A54 / AW-17.05 — Company equipment and assets

- **Purpose:** Track reusable company property beyond consumables.
- **Required information:** Asset ID/type, ownership, condition, location/custodian, bin/vehicle links and repair/loss/disposal events.
- **Main actions:** Register/edit eligible asset; record transfer/condition; open specialised bin/vehicle detail. **Related screens:** A29,A27,A45,A52,A55.
- **Dialogs/drawers:** Equipment detail/editor; transfer/condition/disposal review.
- **Required states:** L+E; missing/damaged/repair, unassigned custodian and historical read-only.
- **Permissions:** SA; INV.assets; financial treatment FIN separately.
- **Business-rule dependencies:** Company ownership; O2/O7.
- **Specific acceptance criterion:** Bins and vehicles link to existing detailed records rather than duplicate their ownership/stock or treat a loan as a sale.

#### A55 / AW-17.06 — Losses and damage

- **Purpose:** Record incidents without invented financial penalties.
- **Required information:** Affected equipment/bin/vehicle/stock, facts, condition, custody, recovery/repair/write-off and linked financial source.
- **Main actions:** Record incident; review recovery or authorised write-off/correction; open asset. **Related screens:** A29,A27,A51,A54,A41,A48,A62.
- **Dialogs/drawers:** Incident detail; repair/loss/write-off and reason review.
- **Required states:** L+E; recovered, unresolved, partial loss, duplicate/corrected and no financial decision.
- **Permissions:** SA; INV.incidents; FIN adjustments separately.
- **Business-rule dependencies:** O2/O3/O7; no automatic employee/customer liability.
- **Specific acceptance criterion:** A loss and replacement are not counted twice; recording damage creates no unapproved charge or salary deduction.

### B11 — Office fuel

#### A56 / AW-18.01 — Office fuel balances

- **Purpose:** See measured fuel stock independently of spending and consumption.
- **Required information:** Store/container, measured litres, receipts/issues/returns/transfers, count freshness and variance.
- **Main actions:** Filter/open movements; record source receipt/issue; start physical count. **Related screens:** A57,A58,A59,A52,A27,A60.
- **Dialogs/drawers:** Container/store detail; transfer/return review.
- **Required states:** L+E; no fuel, stale count, insufficient stock and unconfigured opening balance.
- **Permissions:** SA; FUEL.read/write.
- **Business-rule dependencies:** Measured litres; no fixed tank/gallon assumption; O7.
- **Specific acceptance criterion:** Fuel held in office, issued to a vehicle and actually consumed are different quantities and do not form three expenses.

#### A57 / AW-18.02 — Fuel purchases and receipts

- **Purpose:** Record fuel bought and actual litres received.
- **Required information:** Supplier/order, measured container capacity/litres, receipt date/store, purchase cost and payment source.
- **Main actions:** Record receipt; inspect source purchase/payment; correct with reason. **Related screens:** A56,A43,A45,A49,A59.
- **Dialogs/drawers:** Fuel receipt form; retained purchase document; discrepancy review.
- **Required states:** L+E; partial receipt, invalid unit/capacity, duplicate and unpaid/part-paid.
- **Permissions:** SA; FUEL.receive; FIN settlement separately.
- **Business-rule dependencies:** Actual litres and quantity receipt; O7.
- **Specific acceptance criterion:** Money paid without received fuel does not inflate stock; receipt and its payment remain separately linked.

#### A58 / AW-18.03 — Fuel issues to vehicles

- **Purpose:** Record actual office-issued fuel.
- **Required information:** Litres, source container/store, vehicle/driver, issuing staff/time, optional route/mileage and return linkage.
- **Main actions:** Review/record issue; inspect vehicle history; record eligible fuel return. **Related screens:** A56,A27,A23,A05,A59.
- **Dialogs/drawers:** Issue/return form; insufficient-stock recovery.
- **Required states:** L+E; unavailable vehicle, missing driver, invalid quantity, insufficient stock and repeat attempt.
- **Permissions:** SA; FUEL.issue; assigned resource read.
- **Business-rule dependencies:** Fuel issued is not consumed; O4/O7.
- **Specific acceptance criterion:** The sample20L issue reduces office stock once and appears in vehicle history without invented consumption or efficiency.

#### A59 / AW-18.04 — Fuel count and variances

- **Purpose:** Reconcile physical litres with the fuel ledger.
- **Required information:** Container/store, expected/measured litres, method/as-of, transfer/return context and discrepancy reason.
- **Main actions:** Save count; review variance; inspect or apply authorised adjustment. **Related screens:** A56,A57,A58,A52,A55.
- **Dialogs/drawers:** Measurement/adjustment and transfer detail.
- **Required states:** E; invalid measurement, stale baseline, unexplained difference and posted correction.
- **Permissions:** SA; FUEL.count/adjust; FIN costing separately.
- **Business-rule dependencies:** O7; no assumed gallon conversion/theft deduction.
- **Specific acceptance criterion:** Quantity differences remain attributable; approving a litre adjustment does not automatically choose an expense or employee liability treatment.

### B12 — Financial reporting and adjustments

#### A60 / AW-19.02 — Financial overview

- **Purpose:** Show the owner's financial position with a stated basis.
- **Required information:** Period/basis, money received/paid, earned revenue, costs, receivables/payables, asset context and provisional results.
- **Main actions:** Filter; drill to source; inspect missing-cost/basis warnings. **Related screens:** A34,A38,A40,A46,A49,A61,A63,A64.
- **Dialogs/drawers:** Basis/period filters; source/data detail.
- **Required states:** L; incomplete/unconfigured accounting basis, partial cost data and failed aggregation.
- **Permissions:** SA; FIN.reports.
- **Business-rule dependencies:** Cash versus revenue/cost/assets/profit; O7.
- **Specific acceptance criterion:** A cash receipt is not automatically earned revenue; no invented precise profit is shown when recognition/cost basis is unresolved.

#### A61 / AW-19.03 — Income and earned-revenue ledger

- **Purpose:** Explain recognised income separately from receipts.
- **Required information:** Service line/period, cash source, applicable recognition basis/date, deferred/unrecognised status and correction links.
- **Main actions:** Filter; open source; inspect eligible adjustment. **Related screens:** A60,A35,A03,A19,A62,A63.
- **Dialogs/drawers:** Source/recognition detail; policy-unconfigured state.
- **Required states:** L+R; unrecognised, partial, corrected and unavailable basis.
- **Permissions:** SA; FIN.revenue.
- **Business-rule dependencies:** No second sale for visits or settlements; O1/O6/O7.
- **Specific acceptance criterion:** Package receipt and generated collections do not duplicate revenue; chosen basis and source remain visible.

#### A62 / AW-19.04 — Financial adjustments

- **Purpose:** Review corrections without erasing originals.
- **Required information:** Source records, reason, proposed affected balances/lines, actor, draft/posted state and reversal links.
- **Main actions:** Prepare permitted correction; validate/compare impact; review post/reversal proposal. **Related screens:** A35,A37,A41,A47,A49,A55,A61,A71.
- **Dialogs/drawers:** Reason/consequence confirmation; related-source chooser.
- **Required states:** E+R; missing source, unbalanced/ineligible correction, duplicate and policy-incomplete.
- **Permissions:** SA; FIN.adjust; final approval matrix unresolved.
- **Business-rule dependencies:** O3/O6/O7; no hidden manual quote editor.
- **Specific acceptance criterion:** Corrections preserve original history and create one explained effect; no pricing/fee policy is bypassed through an adjustment.

#### A63 / AW-19.05 — Provisional profit and loss

- **Purpose:** Explain an estimate with missing-cost awareness.
- **Required information:** Period, approved basis or unconfigured state, earned income, recognised costs, salary/stock/fuel allocation, losses and exclusions.
- **Main actions:** Filter; drill into lines; compare periods only on the same basis; preview export. **Related screens:** A60,A61,A40,A47,A55,A64.
- **Dialogs/drawers:** Line/source detail; basis/export preview.
- **Required states:** L+R; missing costs, unconfigured costing, provisional and failed load.
- **Permissions:** SA; FIN.reports.
- **Business-rule dependencies:** O7; no audited/statutory claim.
- **Specific acceptance criterion:** Profit differs visibly from cash movement; fuel purchase/issue/consumption and salary owed/paid are not counted repeatedly as expenses.

#### A64 / AW-19.06 — Reports and analytics

- **Purpose:** Choose operational and financial reports with traceable data.
- **Required information:** Report catalogue, scope/period/units/basis, underlying rows, activity definitions, vehicle/route costs and missing-cost labels.
- **Main actions:** Select report; filter; drill down; preview/export mock data. **Related screens:** A01,A05,A30,A32,A60,A63,A49.
- **Dialogs/drawers:** Report parameters; chart table; export preview.
- **Required states:** L+R; no data versus load error, forbidden report and incomplete allocation.
- **Permissions:** SA; OPS reports or FIN reports according to capability.
- **Business-rule dependencies:** No decorative metrics; O1/O4/O5/O7/O8.
- **Specific acceptance criterion:** Operational charts use valid definitions/denominators; route costs separate actual linked costs from estimates and unrecorded consumption.

### B13 — Support, notifications and deletion coordination

#### A65 / AW-20.01 — Support cases

- **Purpose:** Find customer/staff service issues.
- **Required information:** Case/reference, permitted customer, related booking/bin/payment, category, owner, state and latest response.
- **Main actions:** Filter/open; assign owner; start permitted case. **Related screens:** A66,A67,A21,A03.
- **Dialogs/drawers:** Owner/category/source chooser.
- **Required states:** L+E; empty, overdue, lost source and concurrent ownership.
- **Permissions:** SA; SUPPORT.read/write; sensitive source scope separately.
- **Business-rule dependencies:** No media restoration or invented remedy; O3/O5.
- **Specific acceptance criterion:** Cases link to the actual owning record; a new account does not inherit unrelated seeded service data.

#### A66 / AW-20.02 — Support case details

- **Purpose:** Coordinate a source-linked response and resolution.
- **Required information:** Issue facts/history, customer/contact, source service, requested information, owner and actual next action.
- **Main actions:** Reply draft; request information; arrange recovery; review resolution. **Related screens:** A65,A67,A03,A33,A35,A37,A69.
- **Dialogs/drawers:** Reply/recipient preview; recovery/resolution review.
- **Required states:** R+E; pending delivery, customer information needed, failed send and reopened.
- **Permissions:** SA; SUPPORT; finance/custody actions retain their own capability.
- **Business-rule dependencies:** O3/O5/O6; retained legal/identity questions.
- **Specific acceptance criterion:** Closing the case does not claim an unperformed return, refund or restored media; messages retain functional service context.

#### A67 / AW-20.03 — Service recovery queue

- **Purpose:** Track agreed corrective work across failed service.
- **Required information:** Source exception, responsible team, customer arrangement, date/capacity, custody still owed and remedy decision state.
- **Main actions:** Assign owner; review recovery appointment; open service/refund/route source. **Related screens:** A07,A66,A33,A04,A37,A11.
- **Dialogs/drawers:** Recovery arrangement and affected-work review.
- **Required states:** L+E; policy undecided, failed access, partial recovery and conflicting appointment.
- **Permissions:** SA; SUPPORT.recovery; OPS/FIN actions separately scoped.
- **Business-rule dependencies:** O3/O4/O5/O6/O8.
- **Specific acceptance criterion:** Recovery keeps completed collection and outstanding returns distinct; no unapproved fee, compensation or extra-credit rule is fabricated.

#### A68 / AW-20.04 — Notifications and templates

- **Purpose:** Prepare permitted service communications and inspect delivery.
- **Required information:** Templates, recipients/scope, service reference, channel/configuration, delivery history and failures.
- **Main actions:** Edit draft; preview recipient/message; review mock send/resend; inspect failure. **Related screens:** A66,A03,A19,A33,A72,A74.
- **Dialogs/drawers:** Template editor; recipient and send/resend confirmation.
- **Required states:** L+E; channel unconfigured, suppressed/failed delivery and duplicate resend.
- **Permissions:** SA; SUPPORT.notifications; sensitive recipient scope enforced in later implementation.
- **Business-rule dependencies:** No customer assignment notice; O6 and contact/privacy policy.
- **Specific acceptance criterion:** Templates never expose internal driver allocation, salary or unrelated customer details; prototype send creates no real message.

#### A69 / AW-20.05 — Account deletion requests and service coordination

- **Purpose:** Track requests without false completed deletion or a blanket block.
- **Required information:** Request ID, identity/control status, requested account scope, outstanding services/company bins, permitted retention decision and status history.
- **Main actions:** Inspect request; review identity/service coordination; update mock processing/failure/status. **Related screens:** A21,A66,A33,A74,A71.
- **Dialogs/drawers:** Request detail; identity/retention decision review; service-owner coordination.
- **Required states:** L+E; received, verification needed, action required, processing, failed and completed fixture.
- **Permissions:** SA; SEC.privacy and SUPPORT coordination; final authority unresolved.
- **Business-rule dependencies:** NF-13; legal/retention/dual-role policy; O2/O5.
- **Specific acceptance criterion:** Received is not completed deletion; outstanding bins do not invent an indefinite refusal, cancel debt or erase the company's duty to return originals.

### B14 — Access, audit, configuration and system recovery

#### A70 / AW-21.01 — Roles and permissions

- **Purpose:** Review staff access with explicit boundaries.
- **Required information:** Capability matrix, authorised identities/invitations, existing grants, sensitive scope and affected assignments.
- **Main actions:** Review invite/grant/revoke proposal; inspect access changes and affected work. **Related screens:** A06,A23,A25,A71,A72.
- **Dialogs/drawers:** Invitation; grant/revoke consequence and re-auth review.
- **Required states:** L+E; expired invite, forbidden escalation, revoked staff and stale matrix.
- **Permissions:** Existing SA; SEC.roles; other capability profiles are proposals, not approved grants.
- **Business-rule dependencies:** Server-side authority intent; staff/dual-role scope unresolved.
- **Specific acceptance criterion:** No public role selector grants Admin/Driver; revocation preserves accountable unfinished work and has an audit record.

#### A71 / AW-21.02 — Audit history

- **Purpose:** Attribute sensitive changes without rewriting the log.
- **Required information:** Actor/time, action/reason, before/after reference, assignment/finance/custody/access source and correlation ID.
- **Main actions:** Filter/search; inspect change/source; preview authorised export. **Related screens:** A03,A04,A29,A62,A69,A70,A74.
- **Dialogs/drawers:** Read-only event/change/source detail.
- **Required states:** L+R; unavailable/redacted source, restricted event and failed query.
- **Permissions:** SA; AUDIT.read; sensitive event detail separately scoped.
- **Business-rule dependencies:** Append correction not erasure; O7/O8 and retention policy.
- **Specific acceptance criterion:** Important assignment, money, stock, custody and access changes have attributable reasons; audit is not an editor for original records.

#### A72 / AW-21.03 — Settings and policy configuration

- **Purpose:** Expose controlled business configuration without inventing policy.
- **Required information:** Company/support details, currency/timezone proposals, permitted channels, unresolved O1–O8 fields and configuration history.
- **Main actions:** Edit allowed draft; validate; preview/publish scoped changes; open specialised module. **Related screens:** A09,A11,A14,A16,A68,A70,A73.
- **Dialogs/drawers:** Setting editor; impact/publish review.
- **Required states:** R+E; unset/unapproved policy, invalid field, dirty/conflict and failed save.
- **Permissions:** SA; CONFIG.settings; secrets never displayed.
- **Business-rule dependencies:** O1–O8; Ghana GH₵; proposed Africa/Accra; no integration now.
- **Specific acceptance criterion:** A setting cannot extend completed-pickup media retention or silently decide billing/refund/accounting/offline rules.

#### A73 / AW-21.04 — Imports and opening balances

- **Purpose:** Review data mapping and proposed starting records safely.
- **Required information:** Source/type, field/unit/currency mapping, row preview, duplicates/errors, reconciled totals and opening-balance basis.
- **Main actions:** Choose mock file; map/validate; correct rows; review dry-run/import proposal. **Related screens:** A38,A49,A50,A56,A60,A72.
- **Dialogs/drawers:** Row-error correction; duplicate/source detail; import confirmation.
- **Required states:** E; wrong type/unit, duplicate/partial validation, unset basis and retry.
- **Permissions:** SA; scoped FIN/INV/FUEL import authority; no unrestricted overwrite.
- **Business-rule dependencies:** O7; O6 payment sources; no production imports.
- **Specific acceptance criterion:** Preview identifies duplicates and balance effects before application; import retry cannot duplicate money, stock or opening balances.

#### A74 / AW-21.05 — System recovery and background jobs

- **Purpose:** Inspect recoverable system failures and backup status.
- **Required information:** Job type/source, requested/in-progress/failed/retry/accepted, correlation, attempts, notification/payment/sync work and backup/restore-status mock.
- **Main actions:** Filter/open; review safe retry proposal; inspect linked task/deletion monitor. **Related screens:** A07,A68,A69,A71,A75.
- **Dialogs/drawers:** Read-only job detail; retry consequence/confirmation.
- **Required states:** L+E; failed retry, stale/conflicting job, unavailable backup and recovery pending.
- **Permissions:** SA; SYS.recovery; sensitive task scope retained.
- **Business-rule dependencies:** Idempotent effects; no live restore; O6/O8 and retention policy.
- **Specific acceptance criterion:** Retry does not duplicate payment/service effects; backup status never promises completed-job media can be restored.

#### A75 / AW-21.06 — Pickup-media deletion monitor

- **Purpose:** Verify cleanup status without providing a retained gallery.
- **Required information:** Accepted pickup/event ID, access-revoked state, original/derivative/cache cleanup requests, failed/retrying/completed and late-upload rejection.
- **Main actions:** Filter/open structured task; review safe retry; inspect linked completion/system failure. **Related screens:** A03,A07,A71,A74.
- **Dialogs/drawers:** Structured cleanup detail; retry confirmation.
- **Required states:** L+R; failed/partial cleanup, pending device cache, late upload and retry.
- **Permissions:** SA; SYS.media-cleanup; no media restoration capability.
- **Business-rule dependencies:** Completed-pickup deletion fixed; O8/cache policy.
- **Specific acceptance criterion:** Pickup completion removes access independently of washing/return; failed cleanup is visible and retryable, never labelled deleted until the relevant mock result confirms it.

## Additional reusable forms, drawers and state coverage

These are extra obligations, not counted again as primary pages: scoped global search; filters/date/columns; assignment/reassignment/reorder review; area/calendar impact and publication; short catalogue/contact/availability editors; source record/retained receipt preview; asset identity/handover/condition; exception/incident and attributed correction; payment/refund/settlement allocation; salary adjustment/advance/float settlement; stock receipt/issue/transfer/count; fuel receipt/issue/return/transfer/count; notification template/recipient/send preview; staff invitation/access review; session/sign-out; support reply/identity/service coordination; import row/duplicate corrections; chart table/export preview; and shared unsaved/consequence confirmations. Their host-specific fields/states above must be instantiated; one generic blank modal does not cover them all. Instance totals are deliberately not fixed before detailed batch design. The mobile22-family ledger is unaffected.

Long and narrow-content cases must include long business names, meaningful addresses/access notes, references, large/negative financial values, unpaid/part-paid balances, several bin identities and multiple error rows. Charts use an explicit denominator/basis, readable grey/dash/shape differentiation and data-table alternatives. Drag order has Move up/down or equivalent controls. All action success/failure states remain mock; no operational email, payment, stock or deletion task runs.

## Coherent example data and cross-role checks

- Service hierarchy stays **Community: Spintex; Subarea: Baatsona**. Home22 Baatsona Road and Shop/Mensah Stores8 Market Lane are different authorised location contexts. Do not promote Sector B/C or an image location into service configuration.
- Kofi Owusu **COL-M5-01**,18 Baatsona Road,15Feb2027: DMP-M02 and DMP-M03 are independently identified/emptied. M02 can be with driver or received at assigned depot, with washing/original return still owed; M03 stays. Label the selected timeline snapshot. After accepted pickup, media remains unavailable on every Admin route.
- Ama Mensah **RET-FEB-02**,22 Baatsona Road,15Feb2027: DMP-M01 original return, TMP-M01 physical retrieval and its included rubbish are separate. The complete record follows applicable accepted handovers. No assumed new paid collection or extra plan-credit debit. Earlier12Feb historical records remain separate.
- **DEL-M5-01 / DMP-L01**,Mensah Stores8 Market Lane, is an existing configured company-bin delivery, not approval of O2 issuance/deposit terms. Driver Yaw Owusu/DRV-007 and vehicle GA-2418-24 stay consistent with the accepted Driver fixture. Office issue **FUEL-0215-07,20L** is issued fuel, not consumption;18L earlier issue is a different dated record.
- Use a separately identified paid-but-unassigned booking (for example the established **DEMO-0042,GH₵42** scenario) to prove customer booking confirmation does not wait for dispatch. Do not silently merge its November timeline with the February Driver snapshot. All dates/rates/IDs are sample data; the screenshot's figures are never imported as facts.
- Finance review must trace GH₵ money to source entries, distinguish provider fees/refunds/settlements and actual outgoing payments, and show unconfigured O7 recognition/costing rather than fabricated profit. Fuel/salary/purchase/receipt scenarios must reconcile quantities/obligations once. Business bank/MoMo/cash recording does not establish customer payment-channel availability.
- At the eventual complete Admin gate, demonstrate inventory scenarios F07–F24 applicable to Admin: dispatch/no customer message; per-bin wash/return; media cleanup failure/retry; fuel; salary/expense; purchase/partial receipt/count; reconciliation/loss/provisional report; day-close/calendar impact; deletion coordination; narrower/accessibility and authorised/expired session recovery. Mobile accepted sources remain preserved; Admin fixtures must agree with their chosen timeline.

## Missing/conflicting requirements and outstanding decisions

|Topic|Finding / resolution in this plan|Owner decision still needed|
|---|---|---|
|Acceptance chronology|Old Customer v0.1 BLOCKED and Driver audit READY describe earlier checkpoints. The latest explicit owner brief completes both mobile prototype acceptance stages.|None to begin planning; no native/frontend acceptance is inferred.|
|Admin appearance versus mobile|New dashboard is approved for Admin only. Mobile green success/Poppins/art remain unchanged.|Review proposed Admin tokens/font and first rendered batch after approving the register.|
|Reference limits|No table shown; exact typeface, CSS, interaction or responsive dimensions cannot be recovered. Proposed values are labelled in DESIGN.md.|Confirm table density/readability at first batch review; no pixel-perfect reconstruction claim.|
|Logo|Official supplied asset has green and different lettering from the Admin raster. No approved monochrome derivative is supplied.|Confirm unchanged official-logo accent as a branding exception, or supply/authorise a monochrome Admin asset. Do not redraw/recolour/retype one silently. The slot can be reserved during initial review.|
|75-screen decomposition|All21 AW groups and18 broader PRD modules are mapped; short forms/tabs and report variants are consolidated. Public PW01–04 remain separate.|Approve/correct this register and14-batch sequence before any FigCraft Admin drawing.|
|Roles/approval authority|Super Admin exists; detailed staff capability scope, finance/payroll privacy, publication/correction powers and any approval limits are not final.|Confirm least-privilege matrix and any desired approval process; no monetary thresholds or mandatory second approver invented.|
|Legal/identity/deletion|A69 covers request/status/coordination already required by NF13. Retention and dual-role/staff deactivation remain unresolved.|Final legal/service/privacy copy, retention schedule, proof-of-control, scope and coordination; no blanket indefinite block.|
|Metrics/timezone|Counts have periods/definitions and source drill-down. Reference service percentages cannot establish mutually exclusive categories; cash is not revenue/profit.|Confirm KPI definitions, reporting basis/periods and business timezone (Africa/Accra remains the existing proposal).|
|Opening data/configuration|Approved tariffs, actual bin/vehicle capacities, suppliers, staff terms, opening balances and measured current stock are absent or sample-only.|Supply approved launch configuration during the relevant module review; never infer it from mock values.|
|Skill tooling|All three installed definitions were located/read; versions/applicability are recorded in DESIGN.md. UI UX Pro Max local Python/py aliases could not run.|No task blocker: actual static references were used. No invented search output, reinstall or package change.|

|Policy|Unresolved scope and affected examples|
|---|---|
|O1|Billing anchors/periods, fifth weekdays, mid-period starts, weekly/higher-frequency entitlements, skips/expiry and combined-return attribution; A11,A14,A18–19,A61. Exactly four for the described monthly product remains fixed.|
|O2|Ordinary-bin issue/deposit/delivery/rental/damage/cancellation recovery and customer-owned bins; A12,A28–29,A32–33,A55. Company ownership remains fixed.|
|O3|Additional versus moved visit, failed-access/cancellation/missed-service/partial remedies and refunds; A03,A07,A19,A36–37,A62,A67. No new fee/cutoff.|
|O4|Accepted loads/quantities, compatibility, capacity/holds and service windows; A04–05,A09–17,A26–27. A premium does not create unavailable capacity.|
|O5|Washing turnaround, one-off/failed returns and combined collection/retrieval attribution; A30–33,A67. Same-original return and temporary rubbish inclusion remain fixed.|
|O6|Paystack channels, renewal authority, cash, pending/refund/reconciliation workflow; A18–19,A34–39,A49,A68. Provider selection does not approve every channel or automatic debit.|
|O7|Opening balances, revenue recognition, inventory/fuel costing, allocations, salary/expense timing and reporting; A24–27,A38–64,A73. No statutory payroll or audited profit claim.|
|O8|Offline completion authority, stale/reassigned work, sync conflicts and disconnected media/cache deletion; A04–08,A23,A29–33,A74–75. Locally saved is not accepted completion.|

These gaps do not prevent review of the proposed register. Unresolved behaviour must stay a labelled draft/alternative in prototype review, and must be settled before implementing or publishing the affected business behaviour. This plan approves no commercial commitment, accounting method or operational policy.

## Planning completion and next gate

The original1672×941 reference was inspected. Scope/count/ID/related-link validation covers75 unique rows, all21 groups and14 contiguous batches of4–6. Every primary has purpose, required information, main actions, related screens, overlays, state coverage, permissions, rule dependencies and a specific acceptance criterion in addition to the common gate. See [planning check](../design/automation/admin-planning/planning-check.json) for mechanical coverage and preservation results; those checks are documentation checks, not UI/accessibility/runtime tests.

Approved Customer/Driver native files, existing legacy Admin samples, artwork and references were preserved. No FigCraft document was edited, no new Admin screen/export was made, and no application/frontend/backend or provider integration was started. Existing Impeccable mobile sidecar remains unchanged; the Admin addition is explicitly a proposed section in the existing DESIGN.md, not an observed implementation.

**Stop for owner review of this register.** After actual register approval, begin only batch B01 in the installed attached FigCraft copy, inspect/render/refine its actual results, then return it for visual approval. All prototypes approved → all frontends accepted with mock data → backend integration.
