> Continuity note —28 November2026: older execution/checkpoint notices below are historical. See [engineering.md](../engineering.md) for verified current status and latest authorised scope, and [canonical documentation](../README.md) for document ownership. Full requirements, decision labels and original evidence are preserved. Coded Admin audit v0.2 recommends READY FOR OWNER FUNCTIONAL ACCEPTANCE; final owner sign-off is pending, historical FigCraft acceptance remains BLOCKED, and O1–O8 remain unresolved. Current work is the repository/documentation baseline only.

# DumpIt screen inventory — v0.1

Owner authorisation (20 November 2026): Shared/Customer01–45 and Driver46–60 have completed prototype design and acceptance. Current task is Super Admin foundation and screen planning only. Approved Admin visual reference: design/references/Dumpiit Waste Services Dashboard.png; Admin uses black/white/greyscale with no green theme. Proposed register: docs/DumpIt-Admin-Screen-Register-v0.1.md (75 primary screens in14 batches), with Admin-specific rules in DESIGN.md. The register and proposed tokens await owner approval before any new FigCraft Admin screen. Preserve all mobile native files/assets and their accepted styling. No Admin drawing/export, public web construction, frontend coding or backend/provider integration is authorised by this planning task. O1–O8, legal/identity/retention, staff capability scope and Admin-logo treatment remain unresolved. All prototypes approved → all frontends accepted with mock data → backend integration.

**Date:** 16 November 2026  
**Status:** Proposed frontend review inventory; no app, backend, live payment or account integration is implemented by this document.  
**Targets:** One Expo React Native app with Customer and authorised Driver experiences on Android and iOS; a separate responsive Super Admin web interface; small public support/privacy/account-deletion surfaces.

## 1. Frontend-first review contract

The latest owner instruction takes precedence over the earlier delivery sequence: **prototype and approve all Customer, Driver and Super Admin screens, then implement and approve all three frontends with sample data, before backend implementation or integration.** Completing customer screens alone does not satisfy that gate. Finance, salaries, inventory and office fuel are included in the admin frontend review.

**Latest execution correction:** work from splash through all Shared/Customer screens first, then all Driver screens, then Admin. The earlier three-role representative sample is withdrawn. Do not start or delegate Admin designs while mobile work is incomplete. `DumpIt-mobile-design-order.md` resolves the full-screen versus sheet choices into a numbered design register and explicit review checkpoints. Its proposed count does not remove any required state or settled business rule below.

This inventory derives from DumpIt-decisions.md and the current PRD, business-rules, logical-database and roadmap drafts. It describes user-facing surfaces, not database tables or executable APIs. Figcraft or another chosen design/prototyping tool may use the inventory; tool suitability and output capabilities must be verified separately. No export is assumed to produce a complete native app.

Every screen arrangement and interaction below is **PROPOSED** until reviewed. A screen can embody a confirmed business requirement without its layout or every action being approved. O1–O8 annotations preserve unresolved policies. Policy annotations belong in the review layer, not as confusing implementation labels in the eventual customer interface.

Use linked mock scenes and synthetic records. Prices, collection dates, time windows, quantities and thresholds in a prototype must be clearly identified to reviewers as samples, not newly approved business terms. Do not use real customer data, payment credentials or uploads.

### Confirmed rules that every design must preserve

- DumpIt operates its company fleet. Admin manually assigns work internally. No public driver signup, collector matching, bidding or customer assignment status.
- A paid/covered confirmed booking shows booking complete and the agreed service details, without awaiting driver assignment.
- Weekly subscriptions, monthly subscriptions and pay-as-you-go are launch scope. The described monthly package includes exactly four collections on the chosen available weekday; neither 28-day renewal nor a fifth included/charged visit is approved.
- All prices are automatic. Bin size/count, contents, compatible vehicle, area/date, washing and optional temporary-bin choices drive the itemised result.
- Paystack is selected; channels, renewal authority, cash and refund details remain O6.
- DumpIt-supplied bins remain company-owned. Issuance/deposit/damage/cancellation-return terms remain O2.
- Ordinary waste is emptied onsite. Washing takes the original bin offsite; return of that same original remains a separate obligation.
- A temporary replacement is optional and paid. Its fee includes **ANY new rubbish inside it when retrieved**, without another rubbish charge. Washing without a temporary bin still includes original-bin return.
- The initial pickup can complete while washing/return remains open. Optional customer pickup photos/videos become unavailable and enter deletion on pickup completion.
- Office fuel is received into company stock/containers and issued in measured quantities. Issue is not automatically equivalent to route consumption.
- Approved visual baseline: black canvas, white text, charcoal panels, fine grey outlines, rounded corners and illustrations; restrained green verification check.

**Current progression (20 November2026):** The owner accepted complete Shared/Customer01–45 under acceptance audit v0.2. Driver M5 exactly46–51 is active in design/DumpIt-mobile-M5-46-51-v0.2.figcraft and awaits visual review. Required states and relevant DR-05/DR-07/shared contextual actions are included;52–60 and later roles/implementation remain held. See DumpIt-Driver-M5-brief.md and DumpIt-Customer-Owner-Acceptance.md. Counts60 mains/22 sheet families remain unchanged; O1–O8 and documented minor vehicle issue stay open.

## 2. Inventory notation and reuse

| Mark | Meaning |
|---|---|
| S | A full navigable screen or web page. |
| Sh | A sheet, drawer, dialog or focused overlay, usually opened from an S. |
| St | A state/variant of a screen, not a separate navigation destination. |
| E | A handoff to a system/provider surface; prototype its entry, return and failure boundaries. |
| P | Proposed scope, layout or interaction; review does not automatically approve the underlying open policy. |
| O1–O8 | See the policy register at the end. |

A row containing S + St represents one reusable screen with multiple important states. Reuse forms, lists, details, confirmations and status components instead of creating a unique layout for every record type. Nevertheless, instantiate each module with its real field labels and mock content before approval: an approved generic table does not substitute for reviewing the salary or fuel workflow.

Proposed navigation:

- **Customer:** Home, Bookings, Plans and Account; assigned bins and returns are prominent from Home and booking details.
- **Driver:** Today, Tasks and Account; list/map toggle within work, with scans and exceptions opened in context.
- **Admin:** Overview; Operations; Customers; Fleet and Bins; Catalogue; Finance; Stock and Fuel; People; Reports; Settings/Recovery. Exact grouping is reviewable.
- Show a workspace switch only to an account explicitly authorised for both mobile experiences. The switch cannot grant a role.

## 3. Shared mobile, access and authentication

| ID | Type | Screen/component and content | Required variants and boundaries |
|---|---|---|---|
| SH-01 | S + St | Launch/session restoration: brand, brief loading and correct authorised destination. | Fresh install, returning session, expired session, unavailable connection, retry. No fabricated signed-in data. |
| SH-02 | S | Welcome with Customer and Driver entry choices, registration and existing-account paths. | Customer entry and authorised staff sign-in/invitation entry; no public “become a driver” registration. Choosing Driver does not grant driver access. |
| SH-03 | S + St | Registration/sign-in form using the chosen identity flow. | Required-field, malformed email, existing account, submit/loading and recoverable failure. Password/social variants only if separately chosen. |
| SH-04 | S + St | Email-code verification: address, code entry, correction and resend. | Wrong/expired code, resend availability, connection failure, already verified and interrupted attempt. Exact resend timing is sample configuration. |
| SH-05 | S + St | Approved verification success: illustrated man throws rubbish into a bin; green check on landing; dashboard follows. | Normal animation, reduced motion/static result, asset failure. Success only after simulated verification/session success; no subscription created. |
| SH-06 | S + Sh | Session recovery or re-verification appropriate to the chosen identity method. | Expired session mid-booking, interrupted authentication and preserved non-sensitive draft. No unsupported reset method is promised. |
| SH-07 | Sh + St | Authorised workspace switch and access unavailable state. | Customer-only, Driver-only, both authorised, revoked role. Show an explanation/contact route, not a self-service privilege grant. |
| SH-08 | Sh + E + St | In-context permission explanation and system permission boundary. | Location, camera, selected photos, notifications, and microphone only if audio recording is chosen; denied/limited/disabled states. |
| SH-09 | Sh + St | Sign-out and unsaved-action confirmation. | Ordinary sign-out; unfinished draft; pending driver actions under O8. Do not silently claim queued work was completed. |
| SH-10 | St | Shared connection/loading/error/maintenance/access states. | Slow load, retryable failure, empty result, stale content, offline read, forbidden view and unavailable record. Include useful next action. |

## 4. Customer home, locations and business context

| ID | Type | Screen/component and content | Required variants and boundaries |
|---|---|---|---|
| CU-01 | S + St | Customer Home: primary booking action, next collection, plan balance and active bin-return obligation. | New verified account with no plan/booking, paygo customer, active four-collection plan, no upcoming pickup, washing pending, return due and payment issue. |
| CU-02 | S + Sh | Notifications inbox and message detail. | Unread/read, empty, failed opening, deep link to booking/return/receipt. Never show internal assignment notifications. |
| CU-03 | S + Sh | Service locations list and location chooser. | No location, one/multiple locations, location used by a current booking. Multi-location arrangement remains proposed. |
| CU-04 | S + E + St | Add/edit location using map pin, manual address, community/subarea and coverage result. | GPS allowed/denied, manual pin adjustment, outside coverage, ambiguous area and map unavailable. No location permission requirement merely to enter an address. |
| CU-05 | S or Sh | Location contact, landmark and access instructions, including unattended access. | Missing contact, edited instructions, long landmark text. Editing a saved location does not silently change an accepted booking snapshot. |
| CU-06 | Sh + St | Business/site context switch where an account has authorised business locations. | One account/site, multiple authorised sites, removed access. Do not invent a new enterprise approval product. |
| CU-07 | S or Sh | Initial profile completion: customer name, contact phone, household/business context and business/contact details where relevant. | Empty/part-complete profile, validation and edit; prompt from the welcoming dashboard or first booking. Exact required fields remain a design proposal; no identity-document upload or separate business approval is assumed. |

First use should reach the welcoming dashboard after the approved verification animation. Location setup can be prompted from that dashboard or the first booking; do not replace the approved destination with an unapproved mandatory onboarding tour.

## 5. Customer booking, automatic price and payment

| ID | Type | Screen/component and content | Required variants and boundaries |
|---|---|---|---|
| BK-01 | S or Sh | Start pickup: selected location and paygo, included plan visit or additional-service context. | No plan, available/reserved entitlement, no eligible entitlement, weekly/monthly entry. Additional versus moved visit is O3. |
| BK-02 | S + Sh | Visual bin chooser: small/medium/large, configured capacity labels and quantity steppers. | Multiple sizes, no selection, invalid quantity and unconfigured capacity. Selecting collection capacity is not buying a bin. |
| BK-03 | S + St | Waste contents selection, description/special-load notes and mixed-load explanation. | Supported configuration, incompatible combination, missing contents and unsupported option. Limits/materials remain O4; no manual quote route. |
| BK-04 | S or Sh | Compatible vehicle selection with image, capacity description and price treatment. | Recommended/included option, optional upgrade, no compatible option. Do not charge both included transport and the same transport again. |
| BK-05 | S + St | Collection-date calendar for the chosen subarea: regular days and available paid custom dates. | Full date, unavailable date, changed capacity, no dates and proposed service window. Custom premium cannot override capacity. O4. |
| BK-06 | S or Sh | Washing options by selected bin and count. | None, all, subset and multiple sizes; itemised extra price. Recurring washing-date controls require O1/O5 policy annotation. |
| BK-07 | Sh + St | Optional temporary replacement per eligible washed bin. | Declined, selected, unavailable and partial requested quantity. Explicit copy: fee includes any new rubbish inside on retrieval. Never preselect a paid option. |
| BK-08 | S or Sh | Original-bin return appointment review/selection. | Agreed return date; paygo with no future order; no eligible return capacity; unavailable temporary stock. Exact turnaround/date selection is O5. |
| BK-09 | S + Sh + E | Optional customer media: system picker/capture, thumbnail/video preview and removal. | Skipped, selected, loading, failed/retry, cancelled, unsupported file and permission denied. Size/duration limits are unapproved configuration, not invented fixed values. Explain pickup-completion deletion. |
| BK-10 | S + Sh | Review booking: location, dates, selected services, covered value, amount due now and accepted price breakdown. | Paygo total; included collection with no money due; included collection plus paid washing/temporary bin; changed configuration; expired calculation. Fields are not editable manual prices. |
| BK-11 | St + Sh | Capacity/price reconfirmation and checkout hold. | Holding, time nearly expired, expired, changed availability and return to date selection. Hold duration remains O4. |
| BK-12 | S + E + St | Paystack handoff and return boundary. | Demonstration payment start, external/provider transition, interruption, pending, confirmed failure and retry. Do not copy unverified channel promises or collect real credentials. O6. |
| BK-13 | S + St | Payment/booking result. | “Thank you — booking complete” with date/reference; payment still pending; verified paid but capacity needs resolution; failed/cancelled attempt. No customer driver-assignment state. |
| BK-14 | S + Sh | Automatic amendment review showing original/new configuration, difference and acceptance. | Accepted, declined, changed availability, payment needed or approved credit/refund path. Preserve original snapshot until the applicable change is accepted. O3/O6. |
| BK-15 | S or Sh + St | Change/reschedule/cancel request and outcome review. | Eligible/ineligible under reviewed policy; unused visit; partially fulfilled services; customer reason; pending remedy. Show policy alternatives to reviewers without inventing fees, cutoffs or immediate refunds. O3. |

The fully covered-booking route must reach confirmation without a pretend zero-value Paystack transaction. For a covered collection with paid extras, the review makes the included collection and payable extras distinct.

## 6. Plans, service history and bins

| ID | Type | Screen/component and content | Required variants and boundaries |
|---|---|---|---|
| PL-01 | S + St | Available plans: weekly and monthly, with paygo alternative. | Eligible location, no published configuration, active plan. Monthly described package states exactly four collections; other counts remain unset until O1. |
| PL-02 | S or Sh | Plan configuration: location, available weekday, bin configuration and eligible services. | Supported choice, unavailable weekday, incompatible service. Reuse booking selectors. |
| PL-03 | S + St | Plan schedule/checkout review: four included collection dates and separate billing information. | Mid-period start and a calendar with a fifth matching weekday shown as annotated policy variants. Never infer day-28 renewal or a fifth fee. O1. |
| PL-04 | S + St | Active subscription detail: included/reserved/completed/remaining visits, payment period and next scheduled visits. | New paid period, partially used, fully used, paused, renewal pending/failed and expired. Only approved policy determines transitions. |
| PL-05 | Sh + St | Plan controls: proposed pause, skip, move, cancel and plan-change review. | Confirm/resume, affected-date preview, existing returns and disputed fee. O1/O3; do not silently restore/consume credits or cancel returns. |
| PL-06 | S or Sh + St | Renewal review/payment settings. | User-initiated renewal; authorised automatic renewal only as a reviewed O6 variant; failed/uncertain renewal and permitted method removal. No claim that all methods support automatic debit. |
| HI-01 | S + Sh | Pickups/history list with service, date and location filters. | Upcoming, completed collection with washing open, fully fulfilled, cancelled, failed, empty/no results. |
| HI-02 | S + St | Booking detail with collection outcome and separate service sections. | Confirmed but internally unassigned, in progress if public updates are chosen, completed, partial fulfilment and recovery. No hidden assignment terms leak into copy. |
| HI-03 | S + Sh + E | Receipt/payment detail with itemised service coverage, payment reference and share/download boundary. | Included plan visit, paid extras, pending refund, partial refund and failed receipt load. Receipt media is not customer pickup media. |
| HI-04 | S + St | Per-bin washing/return progress, linked from booking and bin views. | “Collection complete · Washing pending”; “Bin taken”; washing; ready; agreed return; original returned; failed or partial return. |
| BN-01 | S + St | Assigned bins list showing identity, size, company ownership and current custody. | Regular bins, optional temporary bin, originals away, no bins and overdue return. No “purchased/owned by you” claim. |
| BN-02 | S + Sh | Bin detail: identifier/QR, description, custody/service history and issue action. | Assigned original, temporary replacement, damaged/missing and unavailable identity. Deposit/rental/damage charges remain O2. |
| BN-03 | S + St | Return appointment and swap detail. | Return-only paygo visit; original without temporary; original plus temporary retrieval; multi-bin partial outcome; retry after failed access. |
| BN-04 | Sh + St | Bin issuance/retrieval information and request where supported by approved policy. | Company bin issued, pending delivery or cancellation-return arrangement. O2; no invented purchase/deposit checkout. |

At a return, the UI must distinguish rubbish handling included in the temporary-bin fee from a separate scheduled subscription collection. A combined-visit mock must retain the O1/O5 entitlement annotation; do not show an automatic credit deduction as approved behaviour.

## 7. Customer support, account and deletion

| ID | Type | Screen/component and content | Required variants and boundaries |
|---|---|---|---|
| AC-01 | S + Sh | Account/profile with contact details and authorised workspace link. | Customer account, staff/customer dual access and profile update failure. |
| AC-02 | S or Sh + St | Edit contact/email and verification if required by the chosen identity flow. | Changed email, correction, unverified change, session recovery. Do not imply successful identity change before the simulated confirmation. |
| AC-03 | S + E | Notification, accessibility and device-permission preferences. | System notifications disabled, optional channels, reduced motion and open-settings boundary. No notification permission needed to book. |
| AC-04 | S | Help/support overview with practical topics and contact route. | Contact details/hours are configured placeholders; no invented 24-hour promise. |
| AC-05 | S or Sh | Report an issue linked to booking, bin, payment or access. | Missed pickup, wrong amount, washing/return problem, damaged/missing bin and general help. Use structured/text reporting; do not recreate deleted pickup media. |
| AC-06 | S + St | Issue list/detail with resolution and next step. | Open, awaiting information, recovery scheduled, resolved and no issues. No fabricated service guarantee or unapproved compensation. |
| AC-07 | S + E | Privacy information, service rules, app information and public support links. | Long text, external link unavailable, version information. Final policy copy requires review. |
| AC-08 | S | Account-deletion information and initiation, distinct from cancelling a plan. | Describe account impact; display outstanding booked services, company bins and return obligations without inventing a permanent deletion block. |
| AC-09 | Sh or S + St | Deletion confirmation/re-authentication and submission. | Cancel, confirmed request, failed identity check, network failure and duplicate request. Identity proof flow is proposed. |
| AC-10 | S + St | Deletion request/status and signed-out completion. | Request received, action needed under reviewed policy, completed or failed. Do not promise erasure of all finance/employment records or abandon owed bin returns. |

Account-deletion surfaces are included for platform/release readiness. The exact retention, request-processing timing, dual-role identity implications and outstanding-service coordination remain policy work linked to O2/O3/O6/O7. These screens must be reviewed now without inventing the final policy.

## 8. Driver workspace and assigned work

| ID | Type | Screen/component and content | Required variants and boundaries |
|---|---|---|---|
| DR-01 | S + St | Driver Today: assigned route/group, task counts and attention items. | Work assigned, no work, unavailable vehicle, stale/offline data and revoked access. No public job marketplace or earnings marketplace. |
| DR-02 | S + Sh | Assigned task/stop list with date, area, service type and filters. | Collection, initial company-bin delivery/recovery, original transport, original return, temporary retrieval and combined stops; planned/in progress/completed/exception. Ordinary-bin issuance/recovery terms remain O2. |
| DR-03 | S + St | Route/stop map with manually assigned stop order and list toggle. | Multiple stops, current destination, map failure and no location permission. No automatic nearest-driver assignment or in-app turn-by-turn requirement. |
| DR-04 | S + Sh | Task detail: customer contact, pin/landmark, access instructions, accepted waste/bin configuration and required handovers. | Unattended access, washing/no washing, temporary selected/not selected, media available/unavailable. Do not expose unrelated customers or salary data. |
| DR-05 | Sh + E + St | Navigate/contact actions. | Open external Google Maps; browser fallback/unavailable handoff; return to task; call permission/system interruption where relevant. |
| DR-06 | Sh or S + E | Reusable QR/bin-ID identification and manual fallback. | Correct match, wrong bin, unreadable code, camera denied, unknown ID and duplicate scan. Scanning does not itself prove collection. |
| DR-07 | Sh + St | Arrival and start-work action within task detail. | Arrived, inaccessible, wrong location, paused task and duplicate tap. No new fees from choosing a reason. |
| DR-08 | S + St | Collection checklist per bin/item: empty onsite and record actual outcome. | All serviced, partial quantity, contents mismatch, unsafe load, unbooked extra work. Driver cannot type a manual customer price. |
| DR-09 | S or Sh + St | Washing pickup handover: identify original and record “Bin taken.” | One/multiple originals, mismatch, partial collection and no washing purchased. |
| DR-10 | S or Sh + St | Optional temporary-bin delivery handover. | Identify issued company bin; correct/mismatched asset, paid option unavailable, partial handover. No temporary selected means no required temporary task. |
| DR-11 | S + Sh + St | Initial pickup completion review, recording serviced items and required first-visit handovers. | Ready, incomplete checklist, partial outcome, submission failure, duplicate tap and pending sync. No mandatory customer confirmation. O8 controls finalisation. |
| DR-12 | St | Accepted completion and next-stop state. | Collection completed with wash/return outstanding; media unavailable; record retained. Do not label the entire washing cycle fulfilled. |
| DR-13 | S + St | Return/swap task detail with original IDs, readiness, appointment and optional temporary IDs. | Paygo return-only, active/expired subscription, no replacement, several originals and combined collection. |
| DR-14 | S + Sh + St | Original handback and optional temporary retrieval checklist. | Same original returned; new temporary-bin rubbish handled under existing fee; temporary reclaimed; wrong ID; partial swap; failed access. No second rubbish payment or assumed plan-credit debit. |
| DR-15 | S or Sh | Assigned depot/washing-location handover record. | Originals delivered/received, quantity discrepancy, correct location and custody transfer. Do not extend initial pickup completion until depot processing. |
| DR-16 | S or Sh + St | Exception report with affected task/bin, reason and concise notes. | Access failure, breakdown, changed/unsafe load, missing bin, failed return and reassigned work. Recovery/fees follow reviewed O3/O4/O5. |
| DR-17 | S + St | Sync/action status review. | Offline recorded action, waiting to sync, accepted, failed/retry, stale assignment and conflicting update. O8 alternatives remain explicitly annotated. |
| DR-18 | S + St | Route/day review with completed and unfinished obligations. | Open exceptions, undelivered originals, pending sync and day closed. Ending the day cannot bulk-complete those tasks. |
| DR-19 | S + Sh | Own authorised activity history and task receipt detail. | Completed/exception outcomes, filtered dates and media no longer available. No access to arbitrary area-wide customer history. |
| DR-20 | S + Sh | Driver account/help and authorised workspace switching. | Own contact details, assigned vehicle information, support, sign-out and unavailable/revoked role. Reuse shared account/permission components. |
| DR-21 | S or Sh | Assigned vehicle information, today's fuel issue record and vehicle-problem action. | No assigned vehicle, issued litres, optional proposed acknowledgement, breakdown report and history limited to authorised work. Driver does not edit office fuel balances or treat issued fuel as measured consumption. |

A return visit can contain multiple separately checked actions. The driver must not use one “Done” button to falsely return every bin, consume a subscription visit or close another customer's task.

## 9. Super Admin web inventory

Each group below requires its listed views and focused forms to be instantiated with mock records. Shared list/detail/editor patterns reduce design work; they do not remove the requirement to review each module.

| ID | Proposed group and full views (S) | Reusable sheets/drawers and critical states (Sh/St) |
|---|---|---|
| AW-01 | Admin sign-in/session; authorised workspace shell; access-unavailable page. | Session expiry, role-limited navigation, re-authentication where chosen, sign-out. Reuse identity patterns without making admin a public role. |
| AW-02 | Operations overview; attention queue; daily close/handover review. | Drill into unassigned work, late returns, failed payments and deletion failures; owner/next-action drawer; closing day leaves unfinished work open. |
| AW-03 | Bookings list; booking detail with collection/washing/return/payment tabs; amendment history. | Filters, accepted-price snapshot, change/cancellation review, partial service, late paid exception and refund linkage. No manual quote editor. |
| AW-04 | Dispatch board; area map; route/group detail and ordered stops. | Manual assign/reassign, group/ungroup, driver/vehicle selection, stop reorder, capacity conflict and unavailable vehicle. Assignment remains internal. |
| AW-05 | Communities/subareas list/detail; coverage editor; regular/custom-date calendar. | Add/edit area, allowed days, closure/exception, capacities/windows, affected-bookings preview and publish review. O4 values remain draft until approved. |
| AW-06 | Customer/business accounts list/detail; service locations; authorised contacts. | Contact/location edit, membership review where used, booking/plan/bin timeline and lost-access state. |
| AW-07 | Drivers/staff list; profile, permissions and availability. | Invite/activate/deactivate, authorised role changes, invitation states and unavailable staff. No open collector onboarding. |
| AW-08 | Vehicles list/detail; maintenance/availability history; vehicle fuel history. | Add/edit class/capacity, restriction or breakdown, maintenance record and reassignment entry. Display issued fuel separately from measured consumption. |
| AW-09 | Bin/waste/vehicle catalogue; plan definitions; pricing versions; price preview. | Images and capacity labels, compatibility rules, washing/temporary fees, special-date rules, publish/effective-date review and policy-incomplete state. Auto-price preview only. |
| AW-10 | Subscriptions list/detail; paid periods; entitlement/scheduled-visit ledger; renewal issues. | Four-collection monthly review, proposed pause/move/cancel, extra-versus-moved visit, re-generation preview and combined-return attribution. O1/O3/O5/O6. |
| AW-11 | Company bin/asset register; bin detail/custody timeline; placement and return obligations. | QR label/ID, issue/reclaim, condition, asset transfer, damage/missing record and pending issuance policy. Ownership never becomes a customer sale by default. |
| AW-12 | Washing queue; per-bin wash detail; intake/ready-for-return views; return planner. | Receive/mark washed, partial multi-bin outcomes, agreed return dates, optional temporary reservations, failed return and unreturned loaner. No pickup-media restoration. |
| AW-13 | Payment transactions/detail; receipts; refunds; payment exceptions. | Payment-purpose links, pending/failed/verified states, refund review and partial/refund-failed states. Channel/renewal options remain O6. |
| AW-14 | Provider/bank reconciliation; settlements and fee detail; unmatched transactions. | Mock statement import/match, discrepancy, split allocation and correction review. A settlement transfer is not another sale. |
| AW-15 | Expenses; supplier directory/detail; purchasing/receipt records; outgoing payments. | Expense/stock/asset classification, receipt preview, paid/unpaid/partial, purchase request/order, partial delivery, approval and source-linked correction. O7. |
| AW-16 | Employees/pay agreements; salary-period review; employee pay history; advances. | Add/edit effective terms, approved adjustments, obligation approval, full/partial payment, unpaid balance and correction. No invented statutory rates or filing screens. |
| AW-17 | Consumable stock; reusable asset views; movement ledger; physical counts; losses/damage. | Goods received, issue/return/transfer, count adjustment, low stock, partial receipt and write-off review. Company-bin loans remain custody, not sales/expenses. |
| AW-18 | Office fuel overview; container/store balances; receipts; issues; vehicle-linked history. | Actual measured litres and purchase cost, issue to vehicle/driver, optional mileage/route, return/transfer, physical count/variance and insufficient-stock state. No assumed fixed tank or gallon capacity. |
| AW-19 | Financial overview; income/expenses; cash movement; provisional profit/loss; source-level reports. | Basis/period filters, outstanding amounts, route/vehicle allocation, missing-cost labels, loss recovery, driver float settlement, opening balances and export preview. O7. |
| AW-20 | Support cases/detail; service recovery queue; notification history/templates. | Issue owner/reply/resolution, recovery arrangement, message preview/delivery failure and permitted resend. Customer assignment notices are excluded. |
| AW-21 | Settings/policy configuration; permissions/audit; imports/opening-balance review; system recovery/deletion monitor. | Import mapping/duplicates/errors, currency/timezone proposal, unapproved policy controls, cleanup retry states and backup/recovery-status mock. No setting can extend completed-pickup media retention. |

Admin-wide states: loading, empty, no results, invalid input, permission denied, read-only historical record, unsaved changes, successful save, failed/retry, concurrent-edit conflict and unavailable related record. Financial tables additionally show pending versus paid/posted, corrected versus erased, and actual versus allocated/estimated values.

A narrow admin viewport needs a usable table/card or horizontal-scroll treatment and explicit column priorities. Dense finance and salary forms require keyboard review, not only a polished desktop screenshot.

## 10. Public companion pages

These are separate from private Super Admin pages and do not add another mobile app.

| ID | Type | Surface | Required variants |
|---|---|---|---|
| PW-01 | S | Public support/contact page suitable for sharing from the app. | Clear contact route, unavailable submission and confirmation if a form is used; no invented hours. |
| PW-02 | S | Public privacy information and service-rule links. | Mobile/desktop reading, long content and version/date; final policy content pending. |
| PW-03 | S + Sh | External account-deletion request page. | Identify the relevant account, explain scope, proposed proof-of-control step, submission and failure; avoid exposing whether another person's account exists. |
| PW-04 | S + St | Deletion-request confirmation/status landing page. | Request received, identity step needed, already requested, completed or recoverable failure. Retention and outstanding services remain policy decisions. |

Include both the in-app initiation and external web request in the release-readiness design. Do not claim that deleting the account cancels outstanding charges or eliminates the duty to return company bins, and do not invent a blanket block that prevents a deletion request.

## 11. Shared component and state library

Design these once and demonstrate them in the inventory contexts:

- Mobile/app shell, web sidebar, top bar, tabs, back behaviour and role-context indication.
- Primary/secondary/destructive buttons; loading and disabled states; labelled icon actions.
- Forms, inline errors, quantity stepper, date/day picker, filters and search.
- Bin/vehicle illustration cards, selection state and visible capacity/price treatment.
- Price breakdown, covered-service line, amount due, original/amended comparison and receipt.
- Service status badges with text/icons; separate pickup, washing, return and temporary-custody timelines.
- Bin identity/QR block; scan result/manual-entry fallback; per-bin checklist and partial completion.
- Location summary, map pin, landmark, access note and external navigation action.
- Media picker/preview/progress and completed-pickup media-unavailable state.
- Four-entitlement progress, paid-period summary and policy-review annotation.
- Data table, list/card, detail drawer, pagination, bulk-selection review and empty/no-result states.
- Confirmation, sheet/dialog, toast, persistent issue banner, loading skeleton and retry.
- Currency/quantity formatting, financial source link, paid/unpaid indicator and provisional-report label.
- Illustration/motion treatment, focus ring, screen-reader labels and reduced-motion alternatives.

Colour alone must not communicate payment, service or safety-critical state. Preserve readable contrast in muted labels and thin outlines; avoid copying the reference's smallest, faintest controls literally.

## 12. Android, iOS and responsive-web review

These are proposed design targets and platform-readiness coverage, not a claim that a static prototype satisfies store review.

| Area | Review requirements |
|---|---|
| Device layout | Android/iOS safe areas, notches, status/navigation bars, keyboard avoidance, smaller screens and large text. Keep primary actions reachable without clipping fields. |
| Navigation | Android system Back and iOS back/swipe expectations; sheet dismissal; unsaved-data confirmation; resumed external navigation/payment. Back must not unintentionally resubmit payment or completion. |
| Touch targets | Target at least 44 pt for iOS and 48 dp for Android in design review; these are chosen design targets, not a claim of one universal App Store minimum. |
| Permissions | Ask in context. Use system photo picking; support limited selection. Manual location input remains available. Camera permission is needed only for camera actions; microphone only for a chosen audio-recording path. |
| Optional media | Declining photos/video must not block a supported booking. The UI must not imply permission to keep files after pickup completion. |
| Notifications | Explain optional notification value; denied permission leaves bookings and history usable. Show settings recovery without repeatedly blocking the customer. |
| External flows | Prototype Paystack and Google Maps handoff/return, app backgrounding, missing map app/browser fallback and interrupted payment. Device-specific integration is later work. |
| Accessibility | Screen-reader order/labels, text scaling, keyboard/focus on web, labelled icon actions and meaningful reduced motion. Verification celebration has an equivalent static success state. |
| Web layout | Review desktop and narrower widths, sidebar collapse, table filters, detail drawers and long finance forms; public pages work on mobile. |
| Cross-role privacy | Public/customer UI excludes internal assignments, costs, salaries and unrelated records. A mocked forbidden state demonstrates the intended UX, not actual enforced security. |

The operating system provides the actual permission dialogs and media picker. Design DumpIt's explanation, entry and result states around them; do not ship a custom screen that impersonates an operating-system permission prompt. Native permission requirements depend on the final capture/picker APIs.

## 13. Frontend-only mock-state review plan

Use one coherent synthetic scenario set across Customer, Driver and Admin scenes. Every mock should have an entry state, user action, visible next state and recovery route. A reviewer must be able to reach the states through links or a clearly labelled scenario selector, not only inspect isolated pictures.

No real auth, database, payment, email, file deletion or stock movement is required or claimed in this phase. Simulate responses locally/in the prototype. Distinguish “frontend behaviour reviewed” from evidence of backend security, idempotency, accounting correctness or native integration.

| Test | Mock journey and observable result |
|---|---|
| F01 | New registration → wrong/expired code → successful verification → animation/static alternative → empty customer dashboard, without an invented paid plan. |
| F02 | Paygo configuration → automatic itemised price → simulated Paystack success → customer booking complete while admin still sees unassigned work. |
| F03 | Payment pending/failed/interrupted/late-paid variants: no false success, hidden duplicate order or forced second payment during uncertainty. |
| F04 | Last slot unavailable/hold expired: return to valid options or explicit paid-resolution state. No driver assignment is required for customer confirmation. |
| F05 | Monthly plan shows four entitlements and four date rows. Mid-period/fifth-weekday alternatives are annotated O1; no automatic 28-day renewal or fifth fee. |
| F06 | Weekly plan remains a first-release surface, with its undecided quota annotated; included-visit checkout skips unnecessary payment, while payable extras remain clear. |
| F07 | Admin manually assigns/reassigns a group → correct driver task list changes in the mock → customer gets no assignment status/message. |
| F08 | Ordinary onsite emptying → pickup complete → customer/driver/admin job media unavailable; bin remains at the customer. |
| F09 | Washing without temporary replacement → applicable collection charge or subscription coverage, plus washing, with no temporary-bin fee → initial pickup complete → original still tracked for return. |
| F10 | Washing with temporary replacement → original taken and loaner issued → later full loaner retrieved with its rubbish included, without another rubbish charge. |
| F11 | Return-only visit after paygo/no future booking or expired subscription: return remains visible and actionable without a compulsory new purchase. |
| F12 | Multi-bin partial swap/wrong scan/failed access: identify each outstanding original or temporary bin; one completed action does not close everything. |
| F13 | Combined scheduled collection/temporary retrieval: display separate service lines and the O1/O5 review branch without silently deducting another credit. |
| F14 | Change/cancel/refund variants: original price snapshot remains accessible; review proposed consequences without inventing final fees, cutoffs or instant refunds. |
| F15 | Driver offline/reassigned/duplicate-tap variants: recorded/pending/accepted states are distinct; no policy is silently chosen for O8. |
| F16 | Upload still pending when pickup completes: show media unavailable and admin cleanup failure/retry mock; never keep a customer gallery until washing finishes. |
| F17 | Office fuel receipt → issue to vehicle → vehicle history: measured stock movements remain separate from money spent and route consumption. |
| F18 | Expense incurred/part-paid/paid and salary owed/paid: source-linked balances change once in fixtures; payment is not presented as another expense. |
| F19 | Purchase order → partial goods receipt → stock issue/count adjustment; company-bin issue/return/loss changes custody/condition without a customer sale. |
| F20 | Admin reconciliation, losses and provisional reports: drill down from totals; distinguish fees, settlements, cash movement and estimates. |
| F21 | Service-calendar change/day-end close: preview affected work; unfinished pickups, returns and sync exceptions remain open. |
| F22 | In-app/external account deletion: identity verification, request/status/failure scenes; no fabricated retention promise or compulsory indefinite block. |
| F23 | Denied location/camera/photos/push, reduced motion, large text and narrow web: supported core flows remain usable. |
| F24 | Authorised/unauthorised role scenarios and expired sessions: correct visible workspace and recovery; prototype does not imply real access control has been implemented. |

Every list also needs empty/no-result/loading/failure examples; every form needs field-error, submitting, success and retry examples. Reuse those states while checking their actual context and copy.

## 14. Review sequence and completion checklist

Review in batches for feedback speed. The sequence is **all prototypes approved → all coded frontends implemented and accepted → backend**. Customer, Driver, Admin and public companion pages are included in both frontend milestones.

Within the prototype milestone, role order is mandatory. Review the first coherent Shared/Customer flow before repeating its styling across many screens; finish and accept Shared/Customer before Driver, then finish and accept Driver before Admin. Do not create Admin samples during setup or let another agent design Admin in parallel. Hold existing premature designs without deleting them. Use the numbered register in `DumpIt-mobile-design-order.md` and the full variants in this inventory together.

1. Shared design system, identity, verification and Customer empty/active homes.
2. Complete Customer booking, payment, plans, bins/returns, support and account/deletion journeys.
3. Complete authorised Driver collection, handover, return, exception and offline variants.
4. Complete all Super Admin groups, including financial entry/reporting, salaries, stock and fuel.
5. Public pages, cross-role linked scenarios, Android/iOS adaptations and accessibility/responsive review.

Track each inventory ID separately for (a) prototype: Not designed → Designed → Linked → Reviewed → Prototype approved, or Needs changes; and (b) coded frontend: Not implemented → Implemented with mocks → Device/web reviewed → Frontend accepted, or Needs changes. Record owner comments and unresolved policy references. A reused component approval does not automatically approve every screen's service meaning, and approved drawings do not mean the coded frontend is accepted.

Before backend work starts, confirm:

- Every inventory row has a reviewed instance or a documented owner-approved removal.
- All main actions navigate to a meaningful next state; important failure paths have recovery.
- Customer, Driver and Admin scenes describe the same synthetic bookings, bins and money.
- All confirmed business rules above remain intact.
- O1–O8 decisions affecting the final interaction are resolved or explicitly isolated as unapproved alternatives; screen approval does not silently settle them.
- Mobile/web platform surfaces, reduced motion and critical accessibility states are reviewed.
- The owner approves the complete frontend set, not only the dark visual concept.

Preview frontend-only mocks on representative Android/iOS devices and web viewports during frontend review where available. Review layout, interaction, permissions and accessibility without claiming that live payment or backend capabilities have been tested. Backend implementation and live integrations follow the approved frontend set and the separately agreed implementation plan.

## 15. Policy annotations retained for review

| ID | Open policy; do not invent an approved screen outcome |
|---|---|
| O1 | Billing boundaries, mid-period starts, fifth weekdays, weekly/higher-frequency counts, skips/expiry and combined-return credit attribution. Exactly four for the described monthly package is fixed. |
| O2 | Ordinary-bin issuance, delivery/deposit/rental/damage terms, cancellation recovery and customer-owned-bin support. DumpIt-issued ownership is fixed. |
| O3 | Additional versus moved visit, cancellation/missed-service cutoffs, failed access, refunds/credits and partial-service remedies. |
| O4 | Accepted materials, quantities, mixed loads, compatible vehicles, capacity/holds and service windows. |
| O5 | Washing turnaround, one-off return appointment, failed return and combined retrieval/collection attribution. Temporary-bin rubbish inclusion is fixed. |
| O6 | Paystack methods, renewal authority, cash, pending-payment handling and refunds. Provider selection is fixed. |
| O7 | Opening balances, accounts/reporting basis, fuel/stock costing, salary timing, allocations, corrections and record-retention implications. |
| O8 | Offline actions, authoritative finalisation, stale/reassigned tasks and media access/deletion timing across disconnected devices. |

Account deletion and public-policy copy add release-readiness questions about identity and retained records; they do not modify the already confirmed pickup-media deletion rule.


## Customer25–30 evidence —18 November2026

| Number / ID | Current designed coverage; owner review pending |
|---|---|
|25 / HI-03|Itemised42 receipt; pending/paid/failed/refund processing/partial/full refund, coverage, optional replacement, plan and additional-payment records; external save/share boundary.|
|26 / HI-04|Original identity/custody and six stages; multiple bins, partial washing/return, delay/failed access, optional temporary delivery/retrieval, return appointment and pickup-completion media unavailability.|
|27 / BK-14|Immutable42 original, automatic62 revision/+20; eligible/ineligible/decrease/O3/O6 review, changed date, guarded simulated adjustment payment and retained original receipt.|
|28 / PL-01|Paygo/weekly/monthly comparison; weekly unpublished, no fabricated quota; unavailable/active-plan states.|
|29 / PL-02|Separate plan draft, Home/Shop Spintex→Baatsona, configured Friday, reused bin quantities/contents, optional washing/temporary replacement, automatic sample aggregate and invalid/changed-availability states.|
|30 / PL-03|Exactly four dated collections and itemised amount; washing/return extras; O1 fifth-Friday/mid-period alternatives cannot proceed to payment; guarded mock checkout boundary.|

Native layers, six primary renders, additional states/sheets and compact/enlarged scroll studies are in the M3 review/evidence folder. Required cancellation and later subscription-detail families remain incomplete and held; this is not complete Customer acceptance.

### 25–30 v0.2 targeted owner refinement

Overall direction accepted; final approval pending. Updated receipt grouping and collection-only washing header, clearer additional-payment action/verified-success guard, retained amendment draft on Back, independently scrollable configuration with unchanged cards/targets and larger end inset, and February 2027 four-date/washing/return fixtures. Weekly remains in launch scope; unpublished configuration does not remove it. Actual failed/cancelled/pending/success payment and configuration/Back playback is recorded separately from compact/enlarged authored-layout inspection and unperformed native/OS/provider tests in the current batch review. The 60-main/22-family ledgers are unchanged.

## Customer 31–36 prototype evidence — 18 November 2026

Owner approves 25–30 v0.2 visual direction and authorises exactly31/PL-04,32/PL-06,33/BN-01,34/BN-02,35/BN-03,36/CU-02. New editable document: design/DumpIt-mobile-M3-31-36-v0.1.figcraft. Six primaries, 50 state variants,12 compact/enlarged studies and reusable sheets/boundaries; states/studies are additional obligations, not new screen IDs. PL-05 proposed management, BN-04 identification context and CU-02 detail/filter/settings are covered within current scope; O1/O2/O3 policy-dependent completion remains open. Normal, compact and enlarged content scroll above fixed actions. Four February collection dates, guarded manual renewal, original/temporary custody and independently outstanding returns are retained. The new batch awaits owner visual review. 37 onward and all later roles/implementation remain held. See design/M3-31-36-review.md for actual playback, exports, limits and O1–O8.

##31–36 owner correction, v0.2

The owner accepts the overall visual direction of Customer31–36 v0.1 and requests focused corrections before final approval. The active revision is design/DumpIt-mobile-M3-31-36-v0.2.figcraft: exactly31/PL-04,32/PL-06,33/BN-01,34/BN-02,35/BN-03,36/CU-02, their affected states/sheets, the shared26 washing sample and compatible links. Final owner visual approval remains pending. Frame37 onward, Driver, Admin, coded frontends and backend remain held; the ledgers remain60 main screens and22 sheet/dialog families. Preserve v0.1 and all earlier designs/assets.

Awaiting-date and reviewed-ready PL-06 states are separate; pending/failure/success payment states remain. Corrected shared26/33/34/35/36 fulfilment, visible service summary on31, contextual33 action, complete34 history/insets and utility36 controls are in the current review. No additional main IDs or sheet-family counts.


## Customer37–42 evidence —18 November2026

Account contact/business/authorised-access variants, independent app/device preferences, all eight help topics, structured booking/bin/payment/subscription/general issue contexts, own issue list/filter and detail/response lifecycle are editable and linked. Required errors/empty/loading/recovery/resolved and compact/enlarged studies remain additional obligations, not new main IDs. DMP-M01 remains outstanding until physical return. No support evidence upload/retention, dispatch disclosure, refund or compensation was introduced. Real support-channel configuration is unresolved.43–45 privacy/deletion is a marked boundary, not an unrelated destination. See M4-37-42-review.md for actual checks and limits.


### Final Customer batch43–45 · review mapping

|Main / family|Delivered review coverage|Status|
|---|---|---|
|43 / AC-07|Eight practical entries; seven draft document readers; compact/enlarged privacy reading; app/company information and support configuration boundary.|Designed and linked; owner review pending|
|44 / AC-08|Current paid subscription/original return/temporary retrieval; no outstanding services, subscription only, assigned bin, original return, authorised dual access; compact/enlarged.|Designed and linked; owner review pending|
|AC-09 · existing sheet family12|Identity concept, code, wrong/expired/failed verification, confirmation, submitting, recoverable failure; explicit cancellation; normal/compact/enlarged.|Additional sheet/state obligation, not main46|
|45 / AC-10|Received, identity required, processing, service action needed, completed/signed-out destination, status/submission failure, already requested; matching alternate-account receipts.|Designed and linked; owner review pending|
|PW-03/PW-04|Future public initiation/proof-of-control and consistent request status. Account existence must not leak; final copy/retention/role scope require review.|Recorded; web design held|

Final legal/operational policy text remains draft. Request initiation is not automatically blocked by outstanding services. Submission is not completion, plan cancellation, record erasure or bin handover. Static FigCraft inspection is not native OS-keyboard, device-safe-area, screen-reader or provider testing.
