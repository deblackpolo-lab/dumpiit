# Dumpiit — product and business

Current product entry point, reconciled28 November 2026. Detailed requirements remain in the [full PRD](DumpIt-PRD-v0.1.md), [detailed business rules](DumpIt-business-rules-v0.1.md), [mobile screen inventory](DumpIt-screen-inventory-v0.1.md), [numbered mobile register](DumpIt-mobile-design-order.md) and [75-screen Admin register](DumpIt-Admin-Screen-Register-v0.1.md). Their older execution notices are historical; [engineering](../engineering.md) and latest owner authority determine the active gate. This document connects those full specifications rather than replacing them with a short summary.

## Service, customers and operating model

Dumpiit organises paid waste collection and the related bin lifecycle for households and businesses. The initial service context is **Community: Spintex; Subarea: Baatsona**, displayed `Spintex / Baatsona`. Address/landmark details are distinct from configured service areas. Sector B/C were unsupported prototype subareas and must not silently become configuration.

The business operates its own drivers and vehicles. Staff group work by community/subarea and allocate authorised resources internally. There is no launch marketplace, independent collector bidding, public Driver registration or customer-selected assignment. Customers need a dependable service and price, understandable progress, receipts and help; Drivers need accurate assigned stops and safe, retained work; office staff need coherent service, asset and financial records.

One planned Android/iOS application contains separate Customer and authorised Driver workspaces, with shared entry counted once. A separate web Admin supports office operations. Staff capability boundaries and any dual-role identity require explicit authorisation; selecting a role does not grant it. A new employee record does not grant Driver or Admin access. Final role/approval policy remains open.

## Customer experience

### Entry, account and locations

Registration/email-code verification includes errors, expiry, resend/recovery and a reduced-motion success alternative. Successful verification leads to the appropriate Home; it creates no booking, paid plan or entitlement. Returning sign-in restores eligible interrupted context without replaying new-registration celebration. Clerk is selected for later authentication; current Admin access and prototype codes are synthetic demonstrations.

Customers keep useful account details and authorised Home/Shop locations, using map assistance or a manual address with access instructions. Switching map/manual mode or recovering a draft must retain the intended location and service/coverage context. Only serviceable configured areas/days are offered. Coverage, unavailable addresses and recovery states are meaningful information; useful entered email/address values are not decorative text to remove.

### Configure a collection

The Customer selects an eligible service, location and available date/window. Weekly, monthly and pay-as-you-go are in launch scope. Where only pay-as-you-go is eligible, it is a service summary rather than a one-option radio group. Genuine multiple eligible choices keep a selection control. The confirmed monthly package has **exactly four included collections on the selected available weekday**. Billing anchors, renewal dates, fifth weekdays, skips, expiry, other frequencies and entitlement timing remain O1.

Pictured bin sizes and quantities, waste categories and appropriate vehicle options inform the service configuration. Prototype Small/Medium/Large labels, coloured bins/vehicles, capacities and rates are sample design/configuration records; exact real units, accepted materials, mixed-load treatment, fill/weight limits and compatible vehicle capabilities still require O4 configuration. Bin quantity controls remain associated with their price; a fixed subtotal/action area must not obscure scrollable options. The separate loose-load branch is retained rather than being forced into bin quantities.

Prices are calculated automatically from configured rules, not routinely negotiated or manually quoted. Service/date, area, bin quantities, waste, vehicle upgrade, washing, temporary replacement and coverage are separate priced/eligible inputs. Show itemised accepted terms and an immutable price snapshot. Sample rates, eligibility fixtures and any synthetic approvals never establish approved business prices or general rules. Review must retain the previously selected service/payment arrangement, location, optional services and total before commitment.

Customer photos/videos of waste are optional. Picker/permission/denied/upload/error states are part of the experience. Later storage and upload processing must enforce completion cleanup; the current frontend/prototypes do not upload real files to a provider.

### Pay, confirm and follow progress

Paystack is the selected future provider. Valid payment or accepted subscription coverage is required for an accepted booking. Provider return, pending state, accepted payment and failed/unknown outcomes are distinct. A future client redirect alone cannot prove payment. Capacity must be checked coherently; late successful payment without service availability becomes a resolution case, not fabricated capacity. Payment channels, cash, renewals, refunds and confirmation authority remain O6/O3.

A confirmed paid booking is acknowledged without asking the Customer to wait for Driver assignment. Confirmation is distinct from completed collection. The Customer can see service history, receipts, location, accepted configuration and separate pickup/washing/bin-handover progress; internal dispatch controls stay private. Amendments preserve original terms and require explicit review rather than silently rewriting accepted prices/dates.

## Waste collection and company bins

Waste is emptied onsite. Dumpiit-supplied bins remain company property with stable physical identities and traceable custody; they do not become Customer property when delivered. Ordinary issuance, deposits, rental/delivery/damage charges, cancellation recovery and support for existing Customer-owned bins remain O2.

Washing is optional, paid and unselected by default. Washing quantities, preset state, charges and subtotal must agree: zero selects No washing; every eligible bin selects All bins; a partial selection highlights neither preset. A bin selected for washing can be taken away after its rubbish is emptied onsite. Identity scanning is separate from physical handover and accepted emptying. Per-bin partial outcomes cannot be collapsed into one all-complete flag.

A temporary replacement is optional and costs extra. Its fee includes the new rubbish inside it when it is retrieved; do not charge a second rubbish collection for that same retrieval. Record original return, temporary retrieval and included rubbish independently. An original can return while a temporary bin remains owed, or a temporary retrieval can fail while the original has returned.

Initial waste collection may complete while washing or original return remains outstanding. A return remains owed after subscription expiry or without a new paid collection. Washing readiness, depot custody, return appointment, same-original identity and physical handback are separate stages. A same-day scheduled visit and return retain their commercial identities; combined-visit entitlement attribution, turnaround/appointment rules and failed access remain O1/O5. A proposed remedy or support message cannot perform those physical actions.

## Authorised Driver experience

Drivers see assigned daily work, jobs, route/list/map context and selected destination/contact assistance. They identify the correct bins, record arrival and onsite emptying/checklist evidence, optional washing taking and temporary delivery, then submit completion with failure/pending/duplicate/conflict handling. They cannot set Customer prices, grant access or fabricate completed work by choosing a role.

Driver return work records same-original handback, optional temporary retrieval and included rubbish separately, with wrong-ID, partial, failed-access and depot discrepancies. Problem reporting preserves the assignment/bin involved without automatically charging a Customer, deducting salary or moving custody. History shows own accepted work and unavailable completed media. Vehicle/fuel views show assigned records; office fuel issued is not measured route consumption.

Offline/local progress, queued submission, accepted completion, failed retry and changed assignment are distinct. O8 defines final offline authority and synchronisation. The coded Admin only reassigns eligible Planned/Not started work; started/uncertain/offline or physical conflicts remain investigation cases. Current manual route order is planning state, not proof of travel or route optimisation.

## Super Admin responsibilities

The [Admin register](DumpIt-Admin-Screen-Register-v0.1.md) covers75 primaries in21 feature groups:

- Dashboard/bookings/details, internal dispatch, routes, mock access, attention/investigation and daily handover.
- Communities/subareas, coverage, calendar/capacity, service catalogue, plan definitions and versioned automatic pricing/preview.
- Subscriptions/entitlements, Customer/business accounts, Driver permissions/availability, employees and vehicles/maintenance.
- Company-bin identity/custody, washing queue/per-bin work and return/retrieval planning/handovers.
- Customer payments, receipts, refunds, reconciliation and settlement.
- Expenses, suppliers/payables, purchases, inspected partial goods receipts, salary obligations/payments, advances/floats and accounts/cashbook.
- Consumables, exact-unit movements/counts, equipment/assets, loss/damage incidents and office fuel balances/purchases/issues/counts.
- Canonical-source financial overview, income/earned revenue, adjustments, provisional profit/loss and safe filtered reports.
- Support cases, service recovery, versioned notification templates and account-deletion coordination.
- Roles, audit history, policy proposals, imports/openings, system recovery/jobs and pickup-media deletion monitoring.

These functions exist as a synthetic coded Admin frontend. Money, custody, stock, employee status, fuel, support messages and cleanup use guarded canonical records; they are not live transactions or production accounting. Missing recognition/costing/opening evidence remains unknown, not verified zero. See [rules](BUSINESS_RULES.md) and [architecture](ARCHITECTURE.md).

## Communications, deletion and public information

Customers need actionable booking/payment/service information, reminders, issues and recovery. Notifications retain recipient/content/template snapshots, correlation, queued/attempted/failed/retry/delivered distinctions and explicit synthetic delivery evidence. Internal notes remain separate from recipient messages. Publication, actual channels and staff authority require review; Resend is selected for later email, with no live messaging connected.

Account-deletion requests require identity/privacy/retention decisions and coordination of owed services, bins and financial records. Recording a request, internal review or recovery proposal cannot delete an account, settle a balance, complete a service or erase custody/audit evidence. Owed original returns and temporary retrievals remain independently visible.

Customer pickup-media cleanup follows **accepted initial collection completion**, independently of washing/return. No manual gallery or restore promise should contradict automatic deletion. Actual originals, derivatives and downloaded device copies need verified provider/device acknowledgements and offline/retention policy. Current synthetic cleanup evidence is not a claim that real files were deleted.

Four public companion pages remain separately planned: PW-01 support/contact, PW-02 privacy/service information, PW-03 external account-deletion request and PW-04 deletion-request confirmation/status. Their full requirements are in the [inventory](DumpIt-screen-inventory-v0.1.md). Construction, legal copy and final public acceptance remain outstanding. Statutory payroll, public wallets, marketplace bidding, continuous Customer Driver tracking and a new in-app turn-by-turn navigation engine are not assumed launch features.

## Major journeys and approval boundary

1. New account → verification → empty Home → location/service → bins/waste/optional vehicle → washing/replacement/media/date → itemised review → payment/coverage → confirmed booking.
2. Returning Customer → eligible saved draft or Home → history/detail/plan/receipt → issue or reviewed amendment/recovery.
3. Internal dispatch → authorised assigned Driver → navigation/identity/onsite collection → accepted completion → cleanup scheduling, while washing/return obligations remain.
4. Washing/depot → return planning → same-original handback plus independent optional temporary retrieval/included rubbish → retained service/custody history.
5. Payment/receipt/refund/reconciliation/settlement → distinct money and recognition sources; purchase/receipt/payable/payment and salary/advance/recovery stay separate.
6. Support/deletion request → scoped investigation, communications and service coordination → owning-module action only when eligible/authorised; no automatic remedy or erasure.

Customer/Driver prototypes are owner accepted; 75 Admin primaries are designed and coded. Whole coded Admin acceptance remains pending; historical full FigCraft acceptance remains BLOCKED under the later Option B decision. Overall agreement remains approved prototypes → all mock frontends accepted → backend integration, with Option B explicitly allowing coded Admin verification despite the preserved FigCraft blocker. [Roadmap](ROADMAP.md) tracks status; [open questions](OPEN_QUESTIONS.md) keeps every unsettled policy open.
