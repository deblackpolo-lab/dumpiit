# DumpIt database design and architecture — v0.1

**Status: REVIEW DRAFT — logical design, not executable SQL or an implementation.**  
**Date: 16 November 2026.**  
**Authority:** the owner's decisions recorded in `DumpIt-decisions.md` and subsequent planning instructions. Entity boundaries, fields, constraints, posting rules, and architecture below are proposals for review. Open decisions O1–O8 are release blockers only for the affected behavior; the design does not silently choose those policies.

## 1. Scope and design principles

**Delivery note:** the owner requires all Customer, Driver and Admin prototypes and frontends to be completed and reviewed before backend implementation. This document is a logical planning reference for that frontend work and the later backend. It does not authorise early provider provisioning, live integration or migrations. Use mock adapters and explicit sample states in the frontend phase.

One Expo/React Native/TypeScript app serves customers and approved company drivers. Super Admin uses a separate web dashboard. DumpIt operates its company fleet, manually assigns work, and starts with admin-defined communities/subareas around Spintex. Providers selected are Clerk, Supabase, Cloudflare, Resend, and Paystack, with Supabase Storage chosen initially after the storage comparison. **Workers as the API/scheduling runtime is an architecture proposal.**

The database must distinguish identity, access, payment, collection entitlement, execution, bin custody, and accounting. A paid booking is confirmed without waiting for dispatch. The specified monthly package has exactly four collections on the selected available weekday; its billing period remains unresolved. DumpIt-issued bins remain DumpIt's property. Initial pickup completion is independent of offsite washing, original-bin return, and temporary-bin retrieval. The temporary-bin fee includes its newly accumulated rubbish on retrieval. Optional customer pickup media is deleted at initial pickup completion.

## 2. Proposed architecture and conventions

Clerk authenticates mobile and admin users. Workers validates sessions, resolves trusted permissions, calculates prices, processes payments, and executes business commands. Supabase PostgreSQL holds authoritative operational and financial records. Protected Supabase reads/Realtime can refresh clients under RLS; they do not authorize commands. Storage holds files; Resend handles business email. Push notifications and the approved map/navigation integration remain separate clients of the same business events.

Workers calls narrow database operations for atomic changes. API requests, scheduled recovery, and webhook processing share those operations. PostgreSQL transactions protect database changes; payment-provider calls, emails, and physical object deletion require recorded outcomes and retries outside those transactions. Use one scheduler owner per process, avoiding parallel renewal/deletion implementations in Workers and Supabase Edge Functions.

Unless noted, entities use an internal UUID primary key, UTC creation/update timestamps, and explicit foreign keys. Local service dates and windows retain a configured business timezone. Monetary values use integer currency-minor units with a stored currency; quantities/litres use fixed-precision decimals. Do not use floating-point balances. Historic commercial and posted financial records are immutable; corrections create linked revisions or reversals. Archive referenced catalogue rows instead of deleting them.

## 3. Identity, customers, and operating catalogue

| Logical entity | Key fields and relationships | Integrity and meaning |
|---|---|---|
| `app_users` | `id` PK; `clerk_subject` text; status; display/contact fields | Clerk subject is unique and non-null, mapped to an internal UUID. Never cast it to UUID or assume an `auth.users` counterpart. No passwords stored. |
| `customer_accounts` | id; kind individual/business; display/billing details; status | Owns sites, purchases, subscriptions, and customer-facing records. A business can have multiple locations. |
| `account_memberships` | account FK; user FK; customer role; active dates | Unique active account/user pair. Owner, billing, and site-contact scopes are proposed; authority is server-maintained. |
| `site_memberships` | membership FK; site FK; permitted customer actions | Site must belong to the membership's account. Allows a business contact to see only selected locations. |
| `employees`, `driver_profiles` | employee id; optional unique user FK; employment status; driver profile employee FK | Employment does not grant app access. A driver profile requires an active employee; user linkage is required before mobile driver access. |
| `staff_role_grants`, `staff_invitations` | user/employee FK; role; granting admin; validity; invite status/external reference | Only trusted admin commands create grants. Invite acceptance links the authenticated identity; it cannot select its own privilege. |
| `communities`, `subareas` | community id; subarea community FK; name; active status | Unique normalized name within parent. Published coverage definitions determine service eligibility; labels alone do not. Deactivation preserves existing obligations. |
| `coverage_versions`, `subarea_coverage_definitions` | unique version; draft/published/retired; effective dates; subarea FK; immutable definition and content fingerprint | Unique version/subarea definition. Publication validates classification consistency. Geometry, address rules, or another representation remain an engineering choice. |
| `site_coverage_classifications` | site/coverage-version FKs; location fingerprint; validated service-subarea FK; result; validation time | Server-authoritative classification uses the referenced published definition. Changed location invalidates the old classification for new checkout; unresolved/uncovered results cannot establish eligibility. |
| `customer_sites` | account FK; customer-selected subarea FK; current classification FK; address/coordinates; instructions/contact | Customer selection is input, distinct from validated service subarea. Validate coordinate bounds; snapshot accepted location and classification on booking. |
| `bin_models`, `waste_categories` | model capacity/size label; catalogue image FK; waste label; active flags | Pictured choices map to stable model IDs. Capacity is descriptive unless an approved pricing/capacity rule uses it. |
| `vehicle_classes`, `vehicles`, `compatibility_rules` | vehicle registration; class FK; service status; allowed bin/waste/class combinations | Vehicle registration unique. Assigned vehicle must satisfy the booked service's eligibility. Quantity limits remain O4. |
| `vehicle_service_records`, `vehicle_unavailability` | vehicle FK; service/due dates; odometer; repair reason; linked expense; unavailable interval | Maintenance costs link to expense records once. Dispatch checks active unavailability; no automated routing or telemetry is assumed. |

Permissions for operating areas can be represented by `driver_area_grants(driver, subarea, valid_from, valid_to)`. These are eligibility restrictions for manual assignment, not automatic dispatch instructions. Saved app mode belongs to user preferences and has no authorization effect.

Pricing, available days, and resource reservations use the validated service subarea. Quotes reference the classification and coverage version; confirmed orders retain that accepted version, validated subarea, and location snapshot. Publishing new boundaries does not silently reclassify or relocate confirmed bookings. Any resulting service conflict is handled explicitly under the affected existing policies.

## 4. Schedules, plans, and four-collection entitlement

| Entity | Key fields | Constraints and policy boundaries |
|---|---|---|
| `schedule_versions`, `subarea_service_days` | version/status/effective dates; subarea; weekday; available window | Publish validated schedules. Unique subarea/weekday/window within a version; start before end. Changes do not silently move paid bookings. |
| `service_slots` | service kind; subarea/operating location; date/window; schedule version; standard/special classification | Distinguish collection/vehicle slots, washing slots, and return/retrieval slots. Only published availability can be promised. Special-date price comes from pricing rules. |
| `capacity_buckets` | resource kind; slot/time interval; vehicle class or bin model where applicable; configured unit/limit | Covers vehicle/service capacity, wash capacity, return slots, and temporary-bin availability by model/time interval. Units, quantities, and durations remain O4/O5. |
| `reservation_sets`, `capacity_reservations` | quote/order FKs; set state/expiry; resource FK; obligation line FK; related task FK when available; interval/quantity; optional bin-asset FK | Each reservation names its purchased obligation. Unique set/obligation/resource allocation; active commitments are checked together against availability under concurrency control. |
| `plan_versions` | plan identity/version; weekly/monthly label; price-policy version; included collection units; effective dates | The owner-specified monthly version has `included_collection_units = 4`. Weekly/higher-frequency definitions require O1 before publication. |
| `subscriptions` | account/site/plan-version FKs; selected weekday; lifecycle state; renewal method reference | Weekday must be available for the site's subarea. Plan label, collection frequency, and billing interval are separate concepts. |
| `subscription_periods` | subscription FK; start/end; purchased plan snapshot; purchase FK; paid/expired/cancelled state | Explicit boundaries, start before end; overlapping active periods require an approved policy. Four credits do not imply 28-day billing. |
| `collection_credits` | period FK; ordinal; eligibility snapshot; available/reserved/consumed/void | Unique period/ordinal. The specified monthly period creates exactly four units, ordinals 1–4, on verified purchase. |
| `credit_allocations` | credit FK; pickup-task FK; reserved/consumed/released; timestamps/reason | At most one active allocation per credit and per covered collection. Preserve allocation history; never rewrite consumed usage invisibly. |

Checkout holds every required resource as one reservation set, including washing, return transport, and a temporary bin when purchased. Confirmation commits the entire set atomically; failed/expired checkout releases its holds atomically. Later cancellation/change uses the same all-or-nothing resource adjustment under O3. No service is promised because only its initial collection slot is available.

Temporary-bin reservations bind compatible assets from the selected model's time-interval availability before issuance. Prevent overlapping active checkout holds, committed reservations, and loans for the same asset, so two checkouts cannot promise the last loaner. Issuance atomically converts the commitment into loan/custody occupancy without briefly freeing availability. Reallocation reserves the replacement before releasing the original. Planned return time alone does not free an unreturned asset. Reservation quantities and durations remain O4/O5 decisions.

A covered collection can be confirmed from a valid paid credit without another Paystack charge. Reserve the credit when booking; consume it on the qualifying completion event. Missed/cancelled visits and extra-versus-moved visits depend on O3. Fifth weekdays, mid-period starts, and other frequencies depend on O1; neither a free fifth collection nor an extra charge is assumed. Combining a scheduled visit with loaner retrieval requires explicit entitlement attribution under O1/O5; included loaner rubbish must not create a second charge or silently consume a subscription credit.

## 5. Automatic pricing, purchases, and payment purpose

| Entity | Key fields | Required integrity |
|---|---|---|
| `price_policy_versions`, `price_rules` | version/status/effective dates; service dimensions; rate/formula parameters; priority; eligibility | Immutable once published. Rule matching is deterministic; publishing rejects unresolved overlaps/gaps. No manual quotation amount field. |
| `price_quotes` | account/site; coverage classification/version; expiry; policy/plan versions; input snapshot; currency/totals; calculation fingerprint | Stores validated service area, bin sizes/counts, waste, eligible vehicle option, dates, washing and temporary-bin choices. Snapshots survive later catalogue/coverage changes. |
| `quote_lines` | quote FK; service/fee kind; quantity/unit; unit amount; total; matched rule IDs; coverage reason | Positive quantities; nonnegative line amounts; header equals line totals. Included services are explicitly marked, including rubbish within temporary-bin retrieval. |
| `service_orders`, `service_order_lines` | account/site; accepted coverage-version/validated-subarea FKs; quote/purchase references; location/service snapshot; commercial state; line coverage | One accepted configuration per revision. Lines distinguish collection, washing, and temporary-bin service. Unsupported fees remain disabled. |
| `purchases`, `purchase_allocations` | accepted quote FK; purpose; account; expected amount/currency; targets and allocated amounts | Quote accepted at most once. Purpose is booking, subscription-start, subscription-renewal, or approved adjustment. Allocations sum exactly to purchase total. |
| `payment_attempts` | purchase FK; provider; unique merchant reference; expected amount/currency; pending/success/failed/cancelled | Multiple attempts may exist, but successful fulfilment happens once per purchase. Client-reported success cannot set paid state. |
| `provider_transactions` | provider transaction ID/reference; attempt FK; verified amount/currency; provider status; verification timestamps | Unique provider/transaction ID and merchant reference mappings. An unexpected second successful payment is reconciliation work, not duplicate fulfilment. |
| `payment_allocations` | verified transaction FK; purchase/allocation target; applied amount | Applied amount cannot exceed verified available funds. Each allocation is traceable to the purchased service or subscription period. |

A purchase's target must agree with its purpose: booking references an order, renewal references the intended subscription period, and adjustment references an existing order plus approved revision. Use mutually exclusive target checks or typed target relations, avoiding an unconstrained arbitrary `target_id`. New bin deposits, rentals, damage fees, and similar O2 charges cannot be activated merely because a generic fee field exists.

Quotes distinguish service value, subscription-covered value, and money due now. A collection covered by a paid credit needs no zero-value provider charge. If washing or a temporary bin adds a payable amount, confirmation requires both the valid credit reservation and verified payment for those additional lines.

```mermaid
erDiagram
    direction TB
    CUSTOMER_ACCOUNT ||--o{ CUSTOMER_SITE : owns
    CUSTOMER_SITE ||--o{ SERVICE_ORDER : receives
    SERVICE_ORDER ||--|{ SERVICE_TASK : requires
    SERVICE_ORDER o|--o{ PURCHASE_ALLOCATION : order_target
    PURCHASE ||--|{ PURCHASE_ALLOCATION : allocates
    PRICE_QUOTE ||--o| PURCHASE : accepted_as
    PURCHASE ||--o{ PAYMENT_ATTEMPT : attempts
```

## 6. Execution, dispatch, and bin custody

| Entity | Key fields | Required integrity |
|---|---|---|
| `service_tasks` | order FK; kind; scheduled slot; execution state; completion/failure details; version | Kinds include initial pickup, wash transport, washing, original return, and temporary retrieval. Exactly one initial pickup per collection order. |
| `dispatch_groups`, `task_assignments` | date; driver/vehicle; assigning admin; task/group FKs; active dates | At most one active assignment per task. Reassignment preserves history; grouped tasks inherit compatible resources. Assignment never changes payment confirmation. |
| `route_stops`, `stop_tasks`, `operational_locations` | dispatch group; manual stop ordinal; customer site or depot/wash location; task links | Unique group/ordinal; each stop has one location. Multiple obligations can share a stop. Admin controls ordering; linking tasks does not merge their completion, fees, or credit attribution. |
| `task_bin_items` | task FK; optional bin asset FK; model/waste; planned/actual quantities; item outcome | One known bin per task item; positive planned quantity. Record partial outcomes per bin instead of falsely completing every bin. Aggregate completion and charging follow O3/O4. |
| `task_events`, `service_exceptions` | task; event type; actor; server/device time; reason; measured counts; command ID | Append-only operational evidence. Only allowed state transitions; an event cannot complete an unconfirmed service. |
| `bin_assets`, `bin_identifiers` | unique asset/QR code; model; owner; status; acquisition reference | Every DumpIt-issued/temporary bin is company-owned. Customer-owned-bin support is a proposal requiring approval, not a launch assumption. |
| `bin_placements` | bin/site/customer FKs; start/end; issuance reason | One active placement per bin. Placement describes allocation, not transfer of ownership. O2 governs fees and return obligations. |
| `bin_custody_movements` | bin; from/to holder/location; related task; actor; event time | Append-only movements; one authoritative current custody position. Transfer validates the preceding holder and prevents simultaneous allocation. |
| `wash_cycles` | original bin FK; initial pickup FK; wash/return task links; service-line FK; state | Connects the original bin through onsite emptying, offsite washing, and return. Pickup completion does not close this cycle. |
| `temporary_bin_loans` | wash cycle FK; loaner bin; issue/retrieval tasks; paid fee-line FK; opened/closed dates | One active loan per loaner; loaner differs from original. Retrieval includes its new rubbish under the already purchased fee. |
| `support_cases` | account/site/order/task references; category; status; responsible admin; resolution | Covers missed collection, billing, access, and bin issues without retaining deleted customer media as evidence. |

Driver outcomes record structured quantities, times, exceptions, and custody changes. They do not alter quoted prices. Mismatched waste, excess quantities, inaccessible premises, or unsafe vehicle access require approved O3/O4 outcomes and any automatic reprice/customer acceptance flow.

```mermaid
erDiagram
    direction TB
    BIN_ASSET ||--o{ WASH_CYCLE : original_bin
    WASH_CYCLE ||--o| TEMPORARY_BIN_LOAN : optional_loan
    BIN_ASSET ||--o{ TEMPORARY_BIN_LOAN : loaner_bin
    SERVICE_TASK ||--o{ WASH_CYCLE : initial_pickup
    SERVICE_TASK ||--o{ BIN_CUSTODY_MOVEMENT : records
    BIN_ASSET ||--o{ BIN_CUSTODY_MOVEMENT : moves
```

## 7. Media, notifications, and recovery records

`file_objects` stores object key, bucket, purpose, owner/account, size/type, upload state, and deletion outcome. Purpose distinguishes **pickup media**, **retained expense/payment documents**, and **public catalogue assets**. `pickup_media_links` requires the exact initial-pickup task FK; receipt/catalogue links cannot enter pickup cleanup. Use separate buckets or equivalent isolation to prevent conflicting access/retention policies.

`upload_sessions` records issuer, permitted object key/purpose, job, expiry, and finalization state. Workers checks current authorization and pickup state when issuing and finalizing uploads. Completion blocks new pickup-media access/uploads; late or in-flight objects are reconciled and deleted. A successful upload response alone does not establish a valid attachment.

`media_deletion_tasks` records unique object/completion-event pairs, due time, attempts, next retry, last error, and confirmed deletion time. On server-accepted pickup completion, enqueue deletion durably and attempt physical Storage API deletion immediately. Do not wait for washing/return. Failures remain visibly overdue and automatically retried; do not label a file deleted merely because its database link disappeared. Database and file deletion cannot share one atomic transaction. Local/offline completion policy is O8; no retention extension is introduced.

`event_outbox` records committed business events and pending external work. `notification_templates` and `notification_deliveries` track version, recipient/channel, event, provider ID, and delivery outcome; unique event/recipient/channel/template keys suppress accidental duplicates. `device_installations` holds user/device push registration and revocation state. Customer notifications use public service states, never assignment activity.

`idempotency_commands`, `audit_events`, `import_batches`, and `scheduled_runs` provide command results, sensitive-change history, reviewed imports, and scheduled-work outcomes. Audit records exclude tokens, signed media URLs, and file contents. Recovery must preserve completed-pickup deletion decisions.

## 8. Finance, expenses, stock, fuel, and salaries

**Proposal:** a modest double-entry ledger under the operational module. This makes cash, provider clearing, obligations, revenue, stock, and assets reconcilable without building a full ERP. Recognition, valuation, opening balances, and period policies need O7 approval.

| Entity | Key fields and relationships | Integrity |
|---|---|---|
| `financial_accounts`, `financial_periods` | unique account code/type; period start/end; open/locked | Posting uses approved accounts; locked periods reject ordinary edits/backdating. |
| `journal_entries`, `journal_lines` | business-event key; date/currency; source links; reversal FK; account/debit/credit | Unique posting event; each line has one positive debit or credit. Posted entry balances by currency and has at least two lines; enforce at transaction boundary. |
| `sales_documents`, `sales_document_lines` | account/purchase/service lines; totals; issued/corrected state | Commercial receipts/invoices reference accepted prices. Document issuance does not automatically mean earned revenue. Tax behavior is not assumed. |
| `provider_settlements`, `settlement_items` | provider batch reference; currency; gross, fees, refunds, adjustments, net; transaction links | Unique provider/batch; reconciled item totals equal batch net. Settlement is movement of existing money, not another customer sale. |
| `refund_requests`, `provider_refunds` | original transaction/purchase allocations; requested/verified amount; reason; provider refund ID | Unique provider/refund ID; cumulative refunds cannot exceed eligible collected funds. Request and completed refund are distinct. |
| `cash_bank_accounts`, `statement_lines`, `reconciliations` | account; external reference/import batch; signed amount/date; matched posting | Deduplicate imported statement rows; preserve unmatched differences. Provider fees and deposits are separately traceable. |
| `suppliers`, `expense_documents`, `expense_lines` | supplier; category; incurred date; amount/currency; receipt FK; approval/payment state | Each line chooses expense, stock acquisition, asset acquisition, or approved prepayment treatment. No duplicate automatic expense for an inventory purchase. |
| `disbursements`, `disbursement_allocations` | payment account/reference; amount; expense/salary/loan target | One actual outgoing payment can settle several obligations; allocation total equals payment. Recorded/approved is distinct from paid. |
| `inventory_items`, `stock_locations`, `stock_movements` | item/base unit; receipt/issue/transfer/count adjustment; signed quantity; source event | Unique source-event/item/location movement; transfers balance quantities. On-hand derives from movements; corrections require reasons. |
| `fuel_receipts`, `fuel_issues`, `fuel_consumption_reports` | actual litres; supplier/cost document; office container/location; receiving vehicle; movement-group reference; optional route/period consumption | Positive measured/entered litres, never spend-derived. Office containers/gallons do not require a fixed tank; unit conversions are explicit. Issue transfers fuel to a vehicle; actual reported/measured consumption is separate, with its evidence recorded. |
| `salary_agreements`, `salary_period_entries` | employee; effective salary terms; pay period; approved adjustments; amount owed | One active applicable agreement; unique employee/period/revision. Salary obligation and disbursement remain separate. |
| `employee_advances`, `financing_agreements`, `financing_events` | employee or lender; principal; funding/repayment allocation; journal links | Advances, borrowing, principal repayment, and interest have separate treatment. No payroll/tax automation assumed. |
| `asset_acquisitions`, `loss_incidents`, `opening_balance_batches` | purchase/source references; affected asset/stock/account; reviewed value; journal link | Bins/vehicles are not automatically expensed twice. Loss categories identify actual adjustment; opening balances are not current sales. |

### Proposed posting boundaries

Payment receipt moves verified funds into provider clearing against customer prepaid value or a receivable according to approved O7 policy. Delivery releases the relevant prepaid service value to revenue. Allocation across four collections, washing, and temporary-bin services needs an approved recognition rule; do not silently divide the whole package price by four.

Provider settlement moves clearing into bank, recording fees/adjustments separately. Refund completion reverses the appropriate unearned value or revenue and payment balance; it is not automatically a second standalone loss. Expense recognition creates a payable; paying it settles that payable. Salary recognition creates salary payable; disbursement settles it. Advances have their own balance.

Stock/fuel purchases add stock and a payable or cash movement. Fuel issued from office containers to a vehicle is not proof of fuel burned on a route. Record actual consumption separately when known; never invent it from issued quantities. Cost recognition and stock valuation follow O7 once, avoiding duplicate expense at purchase, issue, and consumption. Actual litres remain independent of monetary valuation. Company bins/vehicles use asset records; loaner placement is custody, not a sale. Borrowing increases financing liability; principal repayment reduces it. Period profit is a report result, never an extra loss transaction.

## 9. State ownership and atomic commands

| State | Authoritative owner | Important boundary |
|---|---|---|
| Identity/session | Clerk | Verification does not create payment, entitlement, or driver access. |
| Purchase paid/booking confirmed | Verified payment command or paid-credit allocation | Independent of assignment. Awaiting provider confirmation remains a payment state. |
| Driver assignment | Super Admin dispatch command | Internal; omitted from customer projections and notifications. |
| Task/custody completion | Validated staff command | Checks permission, active assignment, expected version, and allowed transition. |
| Collection credit | Entitlement transaction | One allocation/consumption per qualifying collection. |
| Physical media deletion | Storage operation plus deletion record | Only successful deletion is recorded as deleted. |
| Financial position | Posted journals and reconciliations | Screens cannot directly overwrite balances. |

**Payment intake:** verify Paystack's configured current signing scheme against raw request bytes. Persist `payment_event_inbox` with provider, event type, transaction reference, optional provider event ID, deduplication key, necessary verified payload, raw-payload digest, receipt time, and processing state before acknowledging durable receipt. Use a stable event identifier when supplied; otherwise derive a documented event-type/transaction identity key. Timestamp/signature rotation must not defeat deduplication. Re-verify transaction status, expected reference, account/purchase, amount, currency, and live/test environment before fulfilment. Provider-selected method behavior and renewal authority remain O6.

**Payment fulfilment transaction:** lock purchase/attempt and its required reservation set; record verified payment and allocations; mark purchase paid; atomically commit all applicable resources and confirm booking, or create the explicitly dated subscription period and four applicable credits; commit accounting/event-outbox references. A repeated event returns the existing result. Schedule/credit creation has unique business keys. Payment received after any required hold expires becomes an explicit exception under O3/O4/O5, never a silent date substitution or partial service promise.

**Other atomic commands:** accepting a quote reserves its complete resource set; covered booking reserves one credit and commits required resources; loaner issuance converts reservation into custody atomically; pickup completion records outcome, consumes the eligible credit, updates relevant custody, and records media deletion/outbox work; inventory issue validates stock and writes movement/posting; salary approval creates its obligation once; disbursement settles allocations once. External actions follow committed intent with reconciliation for uncertain outcomes.

Every mutation carries an actor-scoped idempotency key and request digest. Reuse with different input fails; reuse with identical input returns the prior result. Offline commands include a device operation ID and expected record version. Resolve conflicts explicitly rather than using last-write-wins for money, stock, credits, or completed service states.

## 10. Access, indexing, and admin coverage

RLS resolves the trusted Clerk subject to `app_users.id`, then checks active account/site membership or staff grants. Customer reads are account/site-scoped. Driver reads are limited to permitted assigned tasks and necessary operational details. Finance, salaries, reconciliation, and staff grants are admin-only. RLS is not column hiding: separate customer projections must exclude assignments, salary fields, costs, internal notes, and storage credentials. Sensitive writes use authorized server commands; privileged database credentials do not remove that requirement.

Indexes should support active membership by user, sites by account/subarea, available slots by subarea/date, subscriptions and periods by due date/status, tasks by date/status, active assignments by driver/group, quote expiry, purchase/reference lookup, unprocessed payment inbox, due outbox/deletion work, active bin placement/loans, stock movements by item/location/date, and journal lines by account/period. Partial unique constraints enforce active-only allocation/assignment/custody rules. Index foreign keys used in authorization and operational joins; defer speculative reporting indexes until measured.

| Admin area | Primary records |
|---|---|
| Customers, business sites, support | accounts, memberships, sites, cases |
| Areas, calendars, capacity, manual dispatch | schedules, slots, reservations, groups, assignments |
| Prices, plans, subscriptions | versioned rules/quotes, periods, credits |
| Fleet, bins, washing, return/loaners | vehicles, tasks, custody, wash cycles, loans |
| Payments, refunds, statements, reports | purchases, verified transactions, settlements, journals |
| Expenses, salaries, inventory, office fuel | expense/disbursement, salary, stock, fuel records |
| Staff, notifications, failures, imports | grants, deliveries, inbox/outbox, audit, import batches |

Reports, plan suggestions, overdue-return lists, and dashboard totals should initially be derived queries. QR identifiers use the bin registry. No invented carbon measurements, marketplace entities, or speculative enterprise subsystem is included.

## 11. Open decisions and next review

- **O1:** billing boundaries, fifth weekdays, mid-start behavior, weekly/other-frequency entitlement, and combined-visit credit treatment. Four monthly collections are fixed.
- **O2:** issuance fees, deposits, damage and return rules; whether pre-existing customer-owned bins are supported. DumpIt-issued-bin ownership is fixed.
- **O3:** cancellation/change cutoffs, missed collection remedies, extra versus moved visits, refunds and credits.
- **O4:** waste eligibility, quantity/capacity units, service windows, overflow and vehicle-access exceptions.
- **O5:** one-off washing/return scheduling and combined loaner retrieval/collection attribution; included loaner rubbish is fixed.
- **O6:** enabled payment methods, renewal authorization, cash acceptance, refund procedures, and uncertain-payment recovery.
- **O7:** revenue allocation, stock/asset costing, accounts, opening balances, period closing, and financial correction policy.
- **O8:** offline driver finalization, server-accepted completion timing, stale commands, and media-upload/completion races.

Before implementation, review one example each for paid paygo, four-credit monthly purchase, covered booking, pickup-plus-washing, loaner retrieval, duplicate payment event, failed deletion, fuel purchase/issue, salary payment, and refund. Validate both the successful case and one failure/retry. No SQL migrations, provider projects, or live accounts are created by this draft.

## 12. Primary references supporting provider facts

These references support integration capabilities; DumpIt's proposed entities and policies are our design decisions.

- [Clerk with Supabase](https://supabase.com/docs/guides/auth/third-party/clerk) and [third-party authentication](https://supabase.com/docs/guides/auth/third-party/overview): external identity tokens can authorize Supabase access; application policies remain necessary.
- [Cloudflare Workers with Supabase](https://developers.cloudflare.com/workers/databases/third-party-integrations/supabase/) and [React + Vite](https://developers.cloudflare.com/workers/framework-guides/web-apps/react/): supported integration paths, not proof of an untested full application.
- [Supabase object deletion](https://supabase.com/docs/guides/storage/management/delete-objects): use the Storage API to remove actual files, not SQL metadata deletion.
- [Paystack webhooks](https://paystack.com/docs/payments/webhooks/) and [payment verification](https://paystack.com/docs/payments/verify-payments/): verify the configured current signature scheme and authoritative transaction outcome. The design deliberately does not hardcode the legacy webhook header as the only method.
- [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html): database changes can commit as one all-or-nothing operation.
