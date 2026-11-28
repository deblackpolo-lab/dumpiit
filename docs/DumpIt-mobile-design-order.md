> Continuity note —28 November2026: older execution/checkpoint notices below are historical. See [engineering.md](../engineering.md) for verified current status and latest authorised scope, and [canonical documentation](../README.md) for document ownership. Full requirements, decision labels and original evidence are preserved. Coded Admin audit v0.2 recommends READY FOR OWNER FUNCTIONAL ACCEPTANCE; final owner sign-off is pending, historical FigCraft acceptance remains BLOCKED, and O1–O8 remain unresolved. Current work is the repository/documentation baseline only.

# DumpIt — mobile design order and quality brief

Owner authorisation (24 November 2026; attachment f25aa4f1-0308-434a-b7fe-2e248242f04d): B13 A65–A69 v0.1 is owner approved for design progression based on reported completion and verification; this records the owner decision, not an independent visual audit. Active FigCraft design is exactly final batch B14 A70–A75: Roles and permissions; Audit history; Settings and policy configuration; Imports and opening balances; System recovery and background jobs; Pickup-media deletion monitor. B14 requires owner visual review. Preserve prior prototypes, masters, documents and assets. Return B14 before the separate complete Super Admin acceptance audit; do not start another batch, public construction, frontends, backend, migrations, providers or live operations. O1–O8, staff/dual-role/approval authority, accounting/opening basis, legal/identity/retention and final Admin-logo policies remain unresolved. All prototypes approved → all frontends accepted with mock data → backend integration.

## Current owner approval and Admin B14 authorisation

B13 is owner approved for design progression. Execute exactly B14 A70–A75, then return for owner review. The complete Admin acceptance audit is a later milestone. Earlier batch gates below are historical.

## Historical Admin B01 review

Owner review correction (21 November 2026; attachment `83b0b887-7118-4337-a462-653e1535e196/Pasted text.txt`): B01 v0.1 structure/workflows are an acceptable foundation, but its visual quality was not approved. v0.2 refines the same A01–A06 in monochrome and awaits owner review. Updated previews are in `design/exports/admin-B01-v0.2/`; see `design/DumpIt-Admin-B01-review.md` for the exact changes and actual checks. A07/B02 and all later construction remain held.


## Historical owner approval —31–36 v0.2; authorised37–42

The owner approved Customer31–36 v0.2 prototype visuals on18 November2026. Active authorisation is exactly37/AC-01 Account,38/AC-03 Preferences,39/AC-04 Help,40/AC-05 Report an issue,41/AC-06 My issues and42/AC-06 Issue details, with essential states/sheets and compatible links. Work in design/DumpIt-mobile-M4-37-42-v0.1.figcraft. This batch awaits owner visual review. Frame43 onward, Driver, Admin, coded frontends and backend remain held. Preserve all previous revisions/assets. Counts remain60 main screens/22 additional sheet-dialog families. No native-device, accessibility, provider or backend acceptance is implied.

Earlier gate statements below are historical; this explicit owner approval controls. O1–O8 and support-channel/retention configuration remain unresolved.


## Owner correction — Customer31–36 v0.2, final approval pending

The owner accepts the overall visual direction of Customer31–36 v0.1 and requests focused corrections before final approval. The active revision is design/DumpIt-mobile-M3-31-36-v0.2.figcraft: exactly31/PL-04,32/PL-06,33/BN-01,34/BN-02,35/BN-03,36/CU-02, their affected states/sheets, the shared26 washing sample and compatible links. Final owner visual approval remains pending. Frame37 onward, Driver, Admin, coded frontends and backend remain held; the ledgers remain60 main screens and22 sheet/dialog families. Preserve v0.1 and all earlier designs/assets.

Use the shared15February2027 sample: DMP-M01 ready for return, waste collection/taking/washing completed, original return pending on15February09:00–12:00, TMP-M01 at customer premises with retrieval outstanding. Frame26 now shares this record; washing-in-progress remains a separately labelled scenario. No customer action completes either handover.

Renewal with unconfirmed dates cannot enter simulated payment. A separate ready fixture shows four manually configured proposed March Fridays and the illustrative GH₵80 total; explicit date/total review precedes payment. These fixture dates establish no O1 renewal anchor, fifth-weekday or automatic-debit rule. Keep O1–O8 open. Notifications default to two unread messages with matching indicators; settings/mark-all are utilities.


## 18 November 2026 — Owner approves 25–30 v0.2; authorises 31–36

The owner approved the visual design direction of Customer 25–30 v0.2 on 18 November 2026 and authorised exactly 31/PL-04 active subscription, 32/PL-06 manual renewal, 33/BN-01 assigned bins, 34/BN-02 identification, 35/BN-03 original return / temporary retrieval and 36/CU-02 notifications, associated states/sheets and compatible links. The active document is design/DumpIt-mobile-M3-31-36-v0.1.figcraft. This new batch awaits owner visual review. Preserve all earlier files/assets. Frame 37 onward, Driver, Admin, coded frontends and backend remain held. Counts remain 60 main screens and 22 additional sheet/dialog families. This prototype-only decision does not accept the complete Customer experience or establish native-runtime, accessibility or provider test results.

Keep the approved dark/Poppins/white-action system. Manual renewal confirms money separately from unconfirmed next-package scheduling (O1). Returns remain owed independently of further paid collection. Rates/dates are illustrative; O1–O8 remain open.


**Date:** 16 November 2026  
**Purpose:** A numbered mobile design order correcting premature work on Super Admin and establishing a concrete design-review process.  
**Authority:** Latest owner correction, DumpIt-decisions.md, DumpIt-screen-inventory-v0.1.md and the existing business rules. The role order and use of named skills follow the owner. The exact full-screen/sheet decomposition and review checkpoints are the proposed execution plan; they do not invent business policies.  
**Status:** Mobile01–60 is owner accepted at prototype level. Admin planning is authorised; its register awaits approval before drawing. The numbered mobile sequence and earlier gates below remain historical coverage records.

## 1. Immediate instruction and honest counts

**Historical mobile execution order:** Shared entry/Customer, then Driver. Both are now owner accepted. The current Admin planning boundary above supersedes the old hold.

The canonical inventory currently contains 102 entries: 77 mobile IDs, 21 Admin groups and four public web pages. Those entries are not 102 full screens.

For a concrete mobile handoff, this draft resolves the existing “screen or sheet” choices into:

| Deliverable | Exact count in this proposed decomposition |
|---|---:|
| Shared primary full-screen designs | 7 |
| Customer primary full-screen designs | 38 |
| Driver primary full-screen designs | 15 |
| **Primary mobile full-screen designs, counted once** | **60** |
| Custom overlay/sheet families | 22 |
| Inventory IDs represented solely as state families | 2: SH-10 and DR-12 |
| Existing mobile inventory IDs covered | 77 of 77 |

The 60 are base full-screen designs, not the grand total of exported mockup images. Error, loading, empty, successful and role-specific variants need additional review frames or interactive states. Each sheet family can also have several states. Do not describe 60 as the number of every possible visual state, or count an Android/iOS rendering as a second product screen.

There are 58 distinct inventory IDs with primary full screens. SH-03 deliberately produces separate Registration and Sign-in frames; AC-06 produces separate Issue list and Issue detail frames. These two splits give 60. Another 17 IDs are overlay-first, and two are state-only: 58 + 17 + 2 = 77. Five contextual overlays attached to primary screens bring the overlay register to 22 families.

Screen/frame labels retain the canonical ID. Use descriptive suffixes for the two splits, such as “03 · SH-03 · Registration,” rather than inventing new business requirements or replacing canonical IDs.

## 2. First batch: six frames, one coherent first-use journey

**Build and review primary frames 01–06 first:**

Splash → Welcome → Customer registration → Email-code verification → Verification celebration → Empty Customer Home.

The Welcome frame includes Customer and Driver entry choices, but Driver is an authorised staff sign-in path, not public driver registration. It must never navigate to Super Admin. The Sign-in and recovery screens are the next batch; their entry points can be annotated until linked, rather than sending the user to an unrelated screen.

Required first-batch variants:

- Registration validation and recoverable submit failure.
- Wrong/expired email code, resend and connection failure.
- Successful verification animation and its reduced-motion/static alternative.
- Empty newly verified Home with “Book your first pickup,” not a fabricated subscription.
- Authorisation/context annotations for the Driver entry; no Driver workspace design yet.

No onboarding carousel or forced post-verification questionnaire is added. The approved animation opens Home. Profile/location completion is prompted from Home or the first booking in the subsequent Customer batch.

Use the approved black/white/charcoal illustration direction. The green check belongs to the approved verification concept. A component foundation is necessary, but it is not permission to build an Admin shell.

## 3. Ordered primary full-screen register

This is the design/review order, not a compulsory linear customer journey. Each row is one base full-screen frame. Conditional booking steps remain conditional in the prototype. Every canonical required variant still applies.

### Batch M1 — First-use foundation: 01–06

| Order | Existing ID | Primary full-screen frame | Required outcome |
|---|---|---|---|
| 01 | SH-01 | Splash / session restoration | Brand/loading; restore an authorised session or continue to Welcome. |
| 02 | SH-02 | Welcome / Customer or Driver entry | Customer registration/sign-in and authorised Driver entry; no Admin destination. |
| 03 | SH-03 | Customer registration | Create-account form; shared identity components; no public staff registration. |
| 04 | SH-04 | Email-code verification | Code, correction/resend and wrong/expired/network states. |
| 05 | SH-05 | Verification celebration | Man throws rubbish into bin → green check → Home; reduced-motion equivalent. |
| 06 | CU-01 | Customer Home | First frame is empty/new-user Home; active plan, paygo and return-due variants follow. |

### Batch M2 — Returning access and complete booking: 07–22

| Order | Existing ID | Primary full-screen frame | Required outcome |
|---|---|---|---|
| 07 | SH-03 | Sign in | Shared Customer/authorised Driver form with appropriate context; no role grant from selection. |
| 08 | SH-06 | Session recovery / re-verification | Recover interrupted/expired access through the chosen method; preserve eligible draft context. |
| 09 | CU-07 | Initial profile completion | Name/contact and household/business context; prompt after Home, not a new mandatory tour. |
| 10 | CU-03 | Saved service locations | Empty/one/multiple authorised locations; add/edit and contextual chooser. |
| 11 | CU-04 | Add/edit pickup location | Pin/manual address, community/subarea and coverage; access fields open CU-05. |
| 12 | BK-01 | Start pickup / service context | Location and paygo, included-plan or additional-service context. |
| 13 | BK-02 | Visual bin selection | Small/medium/large configuration and counts; capacity labels await O4. |
| 14 | BK-03 | Waste contents and description | Contents, mixed-load explanation and special-load notes; no manual quote. |
| 15 | BK-04 | Compatible vehicle selection | Applicable pictured options with included/upgrade price treatment; hide when irrelevant. |
| 16 | BK-05 | Collection date selection | Available subarea days and capacity-controlled paid custom dates. |
| 17 | BK-06 | Per-bin washing selection | None/all/subset; washing price; optional temporary choice opens BK-07. |
| 18 | BK-08 | Original-bin return appointment | Conditional washing step; return-only paygo path exists; timing remains O5. |
| 19 | BK-09 | Optional photos/videos | Select, preview/remove or skip; explain deletion at initial pickup completion. |
| 20 | BK-10 | Booking and automatic-price review | Itemised accepted configuration, plan coverage and money due now. |
| 21 | BK-12 | Paystack handoff boundary | App-owned handoff/return screen; simulated provider transition only. |
| 22 | BK-13 | Payment/booking result | Booking complete; pending/failed/late-paid resolution variants; no assignment status. |

The fully covered booking routes from review to confirmation without a pretend zero-value payment. Provider-hosted payment UI is an external surface, not an extra custom DumpIt full screen.

### Batch M3 — Complete bookings, plans and bin management: 23–36

| Order | Existing ID | Primary full-screen frame | Required outcome |
|---|---|---|---|
| 23 | HI-01 | Bookings/history | Upcoming/completed/exception filters; collection and washing states remain separate. |
| 24 | HI-02 | Booking detail | Accepted service, date, price and separate outcomes; actions open amendments/cancellation sheets. |
| 25 | HI-03 | Receipt/payment detail | Itemised covered/paid services, payment reference and refund states. |
| 26 | HI-04 | Per-bin washing progress | Collection complete/washing pending; Bin taken; washing/ready/returned/partial states. |
| 27 | BK-14 | Automatic amendment review | Original versus changed configuration, automatic difference and acceptance; O3/O6. |
| 28 | PL-01 | Plans catalogue | Weekly and monthly launch options, with paygo alternative; no invented other quotas. |
| 29 | PL-02 | Plan configuration | Location, available weekday and bin/service choices; reuse selectors. |
| 30 | PL-03 | Four-date plan schedule / checkout review | Exactly four monthly collections; separate billing information and O1 date-policy alternatives. |
| 31 | PL-04 | Subscription detail | Included/reserved/completed/remaining collections and paid-period context. |
| 32 | PL-06 | Renewal review / payment settings | User-initiated renewal and explicitly unapproved O6 alternatives; no universal automatic debit. |
| 33 | BN-01 | Assigned company bins | Originals/optional temporary bins, size, identity, custody and returns. |
| 34 | BN-02 | Bin detail / identity | QR/ID, condition and history; ownership remains DumpIt's. |
| 35 | BN-03 | Return appointment / swap detail | Original return, optional temporary retrieval, failed/partial swap and return-only visit. |
| 36 | CU-02 | Notifications inbox | Public service messages; notification-detail overlay; no assignment notice. |

Complete the management variants here: additional versus moved visits, cancellation recovery, plan controls, company-bin issuance/recovery and return after subscription expiry. The exact policies remain O1–O6; design reviewer alternatives rather than quietly choosing a policy.

### Batch M4 — Finish Customer account, support and deletion: 37–45

| Order | Existing ID | Primary full-screen frame | Required outcome |
|---|---|---|---|
| 37 | AC-01 | Customer Account | Contact/profile, preferences, help and authorised workspace link. |
| 38 | AC-03 | Preferences and permissions | Notification/accessibility settings and system-settings handoff. |
| 39 | AC-04 | Help/support centre | Configured topics/contact route; no invented operating hours. |
| 40 | AC-05 | Report an issue | Structured/text issue tied to booking/bin/payment; no recreation of deleted pickup media. |
| 41 | AC-06 | Issue list | Open/resolved cases and no-issue state. |
| 42 | AC-06 | Issue detail | Next action, history and reviewed recovery; no invented compensation. |
| 43 | AC-07 | Privacy / service information / About | One information centre/viewer; document variants and external public links. |
| 44 | AC-08 | Account deletion information / initiation | Distinct from plan cancellation; explain proposed impact and outstanding obligations. |
| 45 | AC-10 | Account deletion request/status | Received/action-needed/completed/failure; confirmation opens AC-09. |

**Customer gate:** Do not start the Driver batch until all Shared/Customer primary screens and their required sheets/states have been reviewed and accepted by the owner as a complete flow. Do not leave settings, support or deletion as dead-end placeholders merely because booking works.

### Batch M5 — Complete authorised Driver experience: 46–60

| Order | Existing ID | Primary full-screen frame | Required outcome |
|---|---|---|---|
| 46 | DR-01 | Driver Today | Assigned work, no work, stale/offline and unavailable/revoked access states. |
| 47 | DR-02 | Assigned tasks/stops | Manually grouped collections, deliveries, returns, temporary retrieval and depot handovers. |
| 48 | DR-03 | Route/stop map | Existing manual order, destination and list toggle; external navigation actions. |
| 49 | DR-04 | Assigned task detail | Necessary customer/location/access/media information and required actions. |
| 50 | DR-06 | QR/bin-ID scanner | Camera scan, manual fallback, matched/wrong/unknown/duplicate code states. |
| 51 | DR-08 | Collection checklist | Empty onsite per bin; actual/partial outcomes; no manual customer-price field. |
| 52 | DR-11 | Initial pickup completion review | Required first-visit handovers; accepted/pending/failure states; no mandatory customer confirmation. |
| 53 | DR-13 | Return/swap task detail | Same original, agreed appointment and optional temporary bin; no next-paid-order requirement. |
| 54 | DR-14 | Bin handback/retrieval checklist | Original return and included-rubbish temporary retrieval; partial and wrong-ID states. |
| 55 | DR-16 | Driver exception report | Task/bin-specific access, breakdown, unsafe/changed load or return issue; no automatic new fee. |
| 56 | DR-17 | Sync/action queue | Waiting/accepted/failed/conflicting actions; O8 alternatives remain annotated. |
| 57 | DR-18 | Route/day review | Completed work, open exceptions/custody and pending sync; no bulk false completion. |
| 58 | DR-19 | Own work history | Authorised prior outcomes; read-only task detail reuses DR-04. |
| 59 | DR-21 | Assigned vehicle and fuel issue | Vehicle detail, actual issued litres and problem action; not office stock editing or measured consumption. |
| 60 | DR-20 | Driver Account | Own profile/help, shared preferences/deletion links, authorised mode switch and sign-out. |

Use the DR-14 handover/checklist pattern for the already-inventoried ordinary company-bin delivery/recovery task variant under O2. Label its purpose correctly; it must not falsely create a washing cycle or fee. Assigned depot/washing handover uses DR-15 below.

## 4. Exact custom overlay register

These are 22 reusable custom families, not 22 additional full screens. Numbering here is local to this draft; existing canonical IDs remain the source of truth.

### Seventeen overlay-first inventory IDs

| Overlay | Existing ID | Host primary screen(s) | Content retained |
|---|---|---|---|
| 01 | SH-07 | Welcome; Customer/Driver Account | Authorised workspace choice and access-unavailable explanation. |
| 02 | SH-08 | Location; media; scanner; preferences | Contextual permission explanation and denied/limited recovery; OS dialog is external. |
| 03 | SH-09 | Account; dirty forms; pending Driver actions | Sign-out/unsaved-work confirmation; O8 pending-action handling. |
| 04 | CU-05 | Location editor | Contact, landmark, unattended-access notes and validation. |
| 05 | CU-06 | Home; locations; relevant selectors | Authorised business/site context switch. |
| 06 | BK-07 | Washing selection | Optional temporary-bin quantity/choice, availability and included-rubbish fee explanation. |
| 07 | BK-11 | Booking review; payment boundary | Capacity hold/reconfirmation/expired-price review; O4 timing undecided. |
| 08 | BK-15 | Booking detail | Change/reschedule/cancel reason and consequence preview; reuse date/amendment screens. |
| 09 | PL-05 | Subscription detail | Pause/skip/move/cancel/change review and affected dates; O1/O3. |
| 10 | BN-04 | Bin detail; assigned bins | Issuance/retrieval information/request under O2. |
| 11 | AC-02 | Customer/Driver Account | Contact/email edit; verification reuses SH-04/SH-06 as appropriate. |
| 12 | AC-09 | Deletion information/status | Deletion confirmation and proposed re-authentication, cancellation and submission. |
| 13 | DR-05 | Route map; task detail | Navigate/contact actions and return/fallback state. |
| 14 | DR-07 | Assigned task detail | Arrival/start-work or access exception; no fee decision. |
| 15 | DR-09 | Collection checklist | Identify and record each original Bin taken for washing. |
| 16 | DR-10 | Washing handover; collection checklist | Identify optional paid temporary-bin delivery; no selection means no required handover. |
| 17 | DR-15 | Assigned task detail | Depot/washing-location custody handover and quantity discrepancy. |

### Five contextual families attached to full-screen IDs

| Overlay | Existing ID(s) | Host | Content retained |
|---|---|---|---|
| 18 | CU-02 | Notifications inbox | Notification detail and relevant deep link. |
| 19 | CU-03 | Booking/plan entry and location list | Choose an existing authorised service location. |
| 20 | HI-01; DR-02; DR-19 | Booking/task/history lists | Reusable date/service/location filters with role-appropriate fields. |
| 21 | BK-09 | Optional-media screen | Choose existing media or permitted capture; no compulsory upload. |
| 22 | BK-09; DR-04 | Media screen/task detail | Image/video preview and applicable remove action; unavailable after pickup completion. |

Other content need not invent further overlays: bin-capacity explanations can be inline; price breakdown is on its review screen; receipt sharing and OS photo picking are external surfaces; completion review is already a full screen. Reusable confirmation primitives may appear within the named families without being counted as new product screens.

## 5. State-only IDs, important variants and external surfaces

### Inventory IDs that are not new screens

- **SH-10:** Shared loading, connection, empty/no-result, stale, access-denied and unavailable-record states across their hosts.
- **DR-12:** Accepted pickup completion/next-stop state on DR-11 or DR-04. It does not close washing or restore deleted media.

### Required variant coverage

These are state families on the numbered screens. They remain mandatory; “not a separate screen” does not mean “skip the design.”

| Hosts | Required states/variants to show |
|---|---|
| SH-01–SH-06 | New/returning/expired session; registration/sign-in context; validation; wrong/expired/resend code; interrupted verification; reduced-motion and animation fallback. |
| SH-07–SH-10 | Customer-only/Driver-only/dual-authorised/revoked; contextual permissions; sign-out with pending work; loading/empty/offline/retry/access states. |
| CU-01 | New empty Home, paygo, active four-collection plan, no next pickup, washing pending, return due and payment issue. |
| CU-03–CU-07 | Empty/multiple locations; permission denied/manual pin; outside/ambiguous coverage; partial profile; business/site access removed; accepted booking address remains unchanged. |
| BK-01–BK-10 | Plan-covered/paygo/additional contexts; invalid contents/capacity; optional vehicle; no date; no washing; washing with/without temporary bin; subset of bins; no future paid visit; media skipped/failed; covered collection with payable extras. |
| BK-11–BK-13 | Hold/price expiry; pending/failed/interrupted payment; late paid/unavailable service; confirmed booking without driver status. |
| BK-14–BK-15 | Amendment accepted/declined; eligibility/consequences awaiting O3; partial fulfilment and recovery; no invented refund or penalty. |
| PL-01–PL-06 | Weekly configuration pending O1; monthly exactly four dates; fifth-weekday/mid-period alternatives; reserved/completed/remaining; pause/expiry/renewal states with O1/O3/O6 annotations. |
| HI-01–HI-04 | Empty/upcoming/completed/failed/cancelled; collection completed while washing remains; media unavailable; receipt/refund states; per-bin partial return. |
| BN-01–BN-04 | Original/temporary/no bin; company ownership; damaged/missing; return-only visit; original returned but temporary not reclaimed; unapproved issuance charges absent. |
| AC-01–AC-10 | Contact re-verification; denied push; empty/open/resolved issue; deletion requested/cancelled/failed/completed; retained-record and outstanding-bin policy unresolved. |
| DR-01–DR-08 | No assignment/offline/revoked; task types and stops; navigation failure; media unavailable; wrong/unreadable bin; no access; partial/changed load; no manual quote. |
| DR-09–DR-15 | Washing absent/present; temporary declined/selected/unavailable; incomplete handover; accepted initial pickup; wrong original; no future order; included new rubbish; partial swap and depot handover. |
| DR-16–DR-21 | Exception/recovery; stale reassignment; queued/retried/conflicting sync; open day-end obligations; own-only history; no vehicle/fuel issue; issued litres distinguished from consumption. |

**External surfaces are not custom mobile screen counts:** OS permissions, camera/photo picker, OS share sheet, system settings, external Google Maps/browser, and provider-hosted Paystack pages. Prototype their entry, return, cancellation and denial boundaries. Do not draw a fake system prompt and count it as a new DumpIt screen.

A driver uses the same authentication, preferences, help, issue/account-information and account-deletion patterns already counted under SH/AC, with authorised role-specific content. Do not duplicate those base frames as “Driver login,” “Driver help,” “Driver privacy,” etc. Driver Account (DR-20) remains a separately counted role-specific primary design because its dashboard/actions differ from Customer Account.

## 6. Coverage reconciliation and layout choices

The source has 77 mobile IDs:

| Source prefix | Existing IDs | Primary IDs | Overlay-first IDs | State-only IDs |
|---|---:|---:|---:|---:|
| SH | 10 | 6 | 3 | 1 |
| CU | 7 | 5 | 2 | 0 |
| BK | 15 | 12 | 3 | 0 |
| PL | 6 | 5 | 1 | 0 |
| HI | 4 | 4 | 0 | 0 |
| BN | 4 | 3 | 1 | 0 |
| AC | 10 | 8 | 2 | 0 |
| DR | 21 | 15 | 5 | 1 |
| **Total** | **77** | **58** | **17** | **2** |

The two primary splits, SH-03 and AC-06, are explicit rather than hidden inside a “list/detail” or “login/register” label. Thus there are seven shared primary designs, 38 Customer designs and 15 Driver designs. Reuse components without misrepresenting those distinct base frames.

Ambiguous S-or-Sh items are now fixed for this review proposal: profile completion, pickup start, vehicle selection, washing selection, return appointment, plan configuration/renewal, issue report, scanner, Driver exception and vehicle information use full screens. Location access, cancellation, plan controls, bin issuance information, contact edit, deletion confirmation and the named handovers use sheets. Changing a placement later is a design revision, not a business-policy decision.

## 7. Mobile acceptance and sequencing rules

For each numbered full screen, deliver:

1. A labelled base frame with existing ID and order number.
2. Its relevant mandatory state variants and linked overlays.
3. Entry/back/continue paths, including Android Back and iOS back/dismiss treatment.
4. Reviewer-only O1–O8 annotations where an outcome is not approved.
5. A synthetic-record reference so Customer and Driver scenes describe the same booking/bins.
6. A status of Not started, Designed, Linked, Reviewed or Approved; actual existing approval must be checked rather than assumed.

Mobile review must include the current inventory's applicable F01–F16 and F22–F24 scenarios. Simulate assignment through fixtures for now; do not build the Admin interface merely to demonstrate a Driver assignment. F17–F21 admin/finance cases remain required for the later Admin phase.

Before releasing the Admin hold, verify:

- Frames 01–45, their sheets/states and complete Customer journeys are approved.
- Frames 46–60 and all Driver handover/exception/offline cases are approved.
- Driver links to shared account/help/preferences/deletion screens work without creating duplicate screens or revealing Customer-only data.
- Monthly exactly-four, internal dispatch, company ownership, all automatic pricing, optional temporary fee including ANY new rubbish, independent initial completion and media-deletion timing remain intact.
- O1–O8 are not silently settled by an attractive mock. Undefined billing/cancellation/offline outcomes remain clearly annotated alternatives.
- No mobile link navigates to a fabricated Admin page.
- No real provider/backend activity has been introduced during prototyping.

### Preserve the agreed programme gates

**All prototypes approved → all coded frontends implemented and approved with mock data → backend.**

Use the confirmed mobile-first prototype order; the same order is recommended for the later coded-frontend phase:

- **Prototype phase:** the 60 mobile base screens and their states first; then Super Admin and public companion pages. Do not start coded mobile implementation before the overall prototype gate merely because the mobile portion is approved.
- **Coded-frontend phase:** shared entry/Customer, then Driver, then Admin/public web, all using mocks. Prototype approval is not coded-frontend acceptance.
- **Backend phase:** only after all coded frontends are accepted. Real Clerk, Paystack, database, storage, email and background processing are not part of this draft task.

All AW-01–AW-21 Admin groups and PW-01–PW-04 public pages remain in scope but are **held outside the immediate mobile design batch**. In-app deletion and information links are designed now; their external public destinations are annotated for the later web batch.

## 8. Required skill workflow and visual quality

### Read the actual installed skills

The owner reports that **Taste**, **UI UX Pro Max** and **Impeccable** are installed in local Codex. Find their installed definitions, read the full applicable `SKILL.md` files and relevant references, and identify the exact skill names, locations and versions when present. A nickname does not establish a particular repository or version. If a named skill cannot be found after checking installed aliases/locations, report that specific gap; do not claim it was applied or silently replace it with an unrelated skill.

Use these complementary responsibilities, adjusted to the actual definitions:

| Skill | Responsibility for this prototype stage | Evidence expected |
|---|---|---|
| UI UX Pro Max | Mobile navigation, task hierarchy, forms, feedback, accessible controls, state coverage and a coherent component system. | The concrete guidance selected and how it affects the active screens. |
| Taste | Applicable reference analysis and visual judgment: typography, alignment, spacing, brand character and purposeful composition. | Specific reference-derived decisions; no generic claim that the result is premium. |
| Impeccable | Task-focused presentation, critique, simplification and refinement of the rendered result. | Observed issues, corrections and a final preview comparison for the active batch. |

The owner brief and approved references control. Some Taste packages focus on marketing websites; their hero/viewport/hover rules are not requirements for native booking forms. Other Taste packages require a website URL and browser evidence. Read the installed version and state what is applicable. UI UX Pro Max supports native-stack guidance; use the already agreed Expo/React Native/TypeScript target. Impeccable's current public guidance distinguishes task interfaces from marketing; follow equivalent applicable guidance in the installed version.

These skills supply design reasoning and review procedures. FigCraft MCP supplies the editing tools. Do not scaffold a website or change the product stack merely to satisfy a code-oriented skill. Checks requiring browser DOM, application code, native runtime, screen readers or actual platform APIs remain unrun during a static-prototype review; do not present screenshot review as those checks passing. Follow applicable installed fallback instructions if a skill's context tool is unavailable.

Public definitions researched on 16 November 2026, for orientation only; the user's installed copies remain authoritative:

- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md).
- [Impeccable](https://github.com/pbakaus/impeccable/blob/main/plugin/skills/impeccable/SKILL.md), including its [task-interface guidance](https://github.com/pbakaus/impeccable/blob/main/plugin/skills/impeccable/reference/operate.md).
- Two distinct public Taste definitions: [Leonxlnx](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md) and [senlindesign](https://github.com/senlindesign/taste-skill/blob/main/SKILL.md). Do not install either merely because it is listed here.

### Establish the shared visual decisions once

Open both local reference images and inspect actual current FigCraft exports before editing. The approved concept remains the visual baseline; the owner's rejected current output is not an approved alternative. Preserve a checkpoint of existing work before revising frames.

Record a concise set of design decisions in the existing design-system note, or create one focused note under `design/` if none exists:

- Typography family, weights, readable sizes and hierarchy, with rationale from the references and skills.
- Page margins, spacing rhythm, alignment, control heights and section separation.
- Black/charcoal surfaces, white/muted text, borders and restrained semantic accents. Preserve readable contrast; do not copy faint reference labels blindly.
- Component treatments for buttons, fields, selections, rows, cards, sheets and status text.
- Consistent icon and illustration style. Use the approved illustration direction; do not substitute unrelated stock graphics.
- Verification animation sequence, meaningful loading/feedback and reduced-motion alternatives.

Select one coherent system and use it across the active role. Avoid a card around every sentence, unrelated decorative charts, excessive pills, invented impact statistics, dense customer dashboards or oversized illustrations that hide the main action. Cards remain appropriate where they group a meaningful task or service. These are design constraints for review, not findings about unseen current screens.

Customer Home should make the next useful action apparent using the account's actual sample state. Driver layouts later should make the next stop, access instructions and completion actions easy to scan. Do not use marketing-page composition for operational forms.

### Review rendered work, then refine

The first six frames are the visual-direction checkpoint. Later Customer work is organised by M2–M4 for coverage; work in smaller groups of roughly four to six primary frames within those groups, retaining a coherent task flow. Continue normal refinement without asking for permission for every component.

For each active batch:

1. Inspect current frames, approved references and relevant rules.
2. Apply the named skills to concrete design decisions, then build editable FigCraft layers/components.
3. Render/export the actual result and inspect the images at a representative iOS and Android phone layout, including a compact layout and enlarged-text treatment.
4. Check hierarchy, alignment, spacing, typography, labels, safe areas, keyboard-aware form layout, reachable actions, clipping and required state coverage.
5. Correct observed problems and recheck the changed areas. Retain the relevant preview evidence.
6. Present the numbered frames and a short record of what changed. Mark them Ready for owner review; only an actual owner decision can mark them Approved.

First-batch approval establishes a direction, not approval of all remaining screens. Complete and accept the entire Customer experience before Driver; complete and accept Driver before Admin. A drawn frame is not automatically a usable or approved flow.

## 9. Copy-ready immediate correction task

```text
Correct the DumpIt prototype workflow in the current project.

This owner instruction supersedes the earlier request for one customer,
one driver and one admin sample. Hold all Admin design work now. Preserve
the existing FigCraft document, assets, local changes and working connection.
Do not delete work, reinstall working tools or start a new application.

Read AGENTS.md, the decision record, DumpIt-mobile-design-order.md,
the complete screen inventory, business rules and both approved images.
Reconcile stale three-role sample instructions in the local planning files
without overwriting unrelated newer owner decisions.

The proposed register has 60 unique primary mobile screens:
7 shared + 38 Customer + 15 Driver. Frames 01–45 cover shared/Customer;
46–60 cover Driver. The 22 sheet families and required state variants are
additional design obligations. Shared screens are counted once.

Mandatory order:
Shared entry from splash and the complete Customer experience;
then the complete Driver experience; then Super Admin.
Do not delegate later-role design in parallel. Use fixtures to demonstrate
assigned driver work when that phase begins; an Admin screen is not required.

Locate and read the installed Taste, UI UX Pro Max and Impeccable skill
definitions and relevant references. Report their exact identities/locations.
Use appropriate guidance from all three to make concrete decisions and
review the result. Preserve the approved dark illustration direction.
Apply native-mobile guidance to the mobile designs; do not import marketing
website defaults or claim code/runtime checks passed on a static prototype.

Inspect actual current exports before judging them. Preserve a checkpoint,
establish the shared typography/spacing/components, then revise or create
only frames 01–06 for this first review:
01 Splash; 02 Welcome; 03 Customer registration;
04 Email-code verification; 05 Verification celebration;
06 Empty Customer Home.

Include the wrong/expired-code, form-error and reduced-motion states.
Link the coherent first-use flow. Verification opens Home and does not
create a paid plan. Driver entry is authorised staff sign-in, never Admin.

Render, inspect, refine and export the six editable frames. Save the native
.figcraft document. Report the screen IDs, previews, actual skill-informed
decisions and remaining issues. Present this concrete batch for my visual
approval before repeating its styling across the rest of Customer.

After approval, continue the numbered Customer register in small groups,
complete all required sheets/states and present Customer for acceptance.
Driver follows Customer acceptance; Admin follows Driver acceptance.

Keep the overall programme: all prototypes approved, then all coded
frontends accepted with mock data, then backend integration. Current work
remains FigCraft design; no real auth, payment, database or email integration.
```

