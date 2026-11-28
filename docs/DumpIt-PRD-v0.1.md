> Continuity note —28 November2026: older execution/checkpoint notices below are historical. See [engineering.md](../engineering.md) for verified current status and latest authorised scope, and [canonical documentation](../README.md) for document ownership. Full requirements, decision labels and original evidence are preserved. Coded Admin audit v0.2 recommends READY FOR OWNER FUNCTIONAL ACCEPTANCE; final owner sign-off is pending, historical FigCraft acceptance remains BLOCKED, and O1–O8 remain unresolved. Current work is the repository/documentation baseline only.

# DumpIt — Product Requirements Document

Current prototype checkpoint — B09: Customer/Driver acceptance and B01–B08 visual direction preserved; B08 overview/v0.2 evidence check passed. Exactly Admin A46–A49 authorised in design/DumpIt-Admin-B09-A46-49-v0.1.figcraft, pending owner visual approval. A50 onward and frontend/backend/provider work held. Owner source940d85ff-aeec-4f39-9e86-d1bd9fc45f8a. Earlier checkpoints below are historical.

Owner authorisation (20 November 2026): Shared/Customer01–45 and Driver46–60 have completed prototype design and acceptance. Current task is Super Admin foundation and screen planning only. Approved Admin visual reference: design/references/Dumpiit Waste Services Dashboard.png; Admin uses black/white/greyscale with no green theme. Proposed register: docs/DumpIt-Admin-Screen-Register-v0.1.md (75 primary screens in14 batches), with Admin-specific rules in DESIGN.md. The register and proposed tokens await owner approval before any new FigCraft Admin screen. Preserve all mobile native files/assets and their accepted styling. No Admin drawing/export, public web construction, frontend coding or backend/provider integration is authorised by this planning task. O1–O8, legal/identity/retention, staff capability scope and Admin-logo treatment remain unresolved. All prototypes approved → all frontends accepted with mock data → backend integration.

Historical draft statuses below are superseded by this current owner authorisation; business requirements and unresolved policies remain.

Version: 0.1 · Review draft · 16 November 2026

## 1. Purpose and status

DumpIt is a company-operated waste collection service beginning in a small service area around Spintex, Ghana. Customers request and pay for collection through one mobile app. Authorised drivers use a different workspace inside that same app. Office staff manage the operation through a separate web dashboard.

The first product must make the whole service reliable: offer a service DumpIt can fulfil, calculate its price, record payment, organise collections, track bins sent for washing, return those bins, and show the owner where money and stock went.

This document is ready for product review. It records confirmed direction, proposed implementation behaviour, and unresolved policies. It is not evidence that an app, database, payment integration or animation has been built.

**Confirmed delivery order:** prototype and review all Customer, Driver and Super Admin screens, implement all frontends with sample data, obtain frontend acceptance, then implement and integrate the backend. The earlier backend-first technical connection stage is superseded. The mobile frontend covers Android and iOS; all backend requirements in this PRD describe later integrated behaviour.

**Latest prototype order:** shared mobile screens from splash and the complete Customer experience first; the complete Driver experience next; Super Admin afterwards. Do not design the later roles in parallel or use an early Admin sample for a connection check. `DumpIt-mobile-design-order.md` supplies the numbered mobile register, review checkpoints and named-skill workflow; its screen decomposition is a design proposal, not a new business policy.

### Decision labels

**Current prototype execution gate:** Shared entry and all Customer screens/states to Customer acceptance → Driver screens/states to Driver acceptance → Admin/public companion prototypes. The six-frame M1 batch needs visual approval before its styling is extended. Preserve earlier role samples on hold. Use `DumpIt-mobile-design-order.md` for the 60 main-screen/22-sheet register.

- **C — Confirmed:** the owner has explicitly chosen the behaviour in this conversation.
- **P — Proposed:** an engineering or product recommendation in this draft; it may be changed during review.
- **OPEN O1–O8:** a material policy still requiring an owner decision. The detailed register is below.

Read this document alongside `DumpIt-business-rules-v0.1.md`, `DumpIt-database-design-v0.1.md`, and `DumpIt-roadmap-v0.1.md`. `DumpIt-decisions.md` records the owner's confirmed choices. Later explicit owner corrections take precedence over a draft recommendation.

## 2. Confirmed product decisions

| ID | Decision |
|---|---|
| C01 | One mobile app contains Customer and authorised Driver experiences. Super Admin uses a separate web dashboard. |
| C02 | Launch with DumpIt's own drivers and vehicles. Manual admin dispatch; independent-collector matching is a future version. |
| C03 | Model communities and subareas, beginning around Spintex. Admin controls available collection days for each subarea. |
| C04 | Customers receive confirmation after their request and payment succeed. Driver assignment remains internal. |
| C05 | Launch planning includes weekly subscriptions, monthly subscriptions and pay-as-you-go. |
| C06 | The monthly package most recently described includes exactly four collections on the chosen available weekday. This is not permission to assume 28-day billing or five included visits. |
| C07 | Prices are calculated automatically using admin-defined rules; routine bookings do not require a manual quote. |
| C08 | Inputs include pictured bin sizes, quantities, waste types, service dates, and compatible pictured vehicle options for relevant special collections. |
| C09 | Customers may attach waste photos or videos. Those job files are deleted automatically when the pickup is completed. |
| C10 | Waste is emptied onsite. Washing is a separate paid service; the usual bin is then taken away when washing is selected. |
| C11 | A temporary replacement bin is optional and costs extra. Its fee includes any new rubbish inside it when retrieved. |
| C12 | Initial collection can be completed before washing and return are finished. The customer can see collection complete, washing pending and 'Bin taken' as applicable. |
| C13 | Bins supplied by DumpIt remain DumpIt's property. |
| C14 | Include maps/location assistance for customers, drivers and admin dispatch. |
| C15 | Admin needs income, losses, expenses, salaries, inventory and financial reporting. Fuel is bought at the office and issued from office stock to vehicles. |
| C16 | Use Clerk for authentication, Supabase for the database and initially file storage, Resend for business email, and Cloudflare in the hosting/backend stack. Paystack is the selected payment provider. |
| C17 | Approved visual direction: black background, white text, charcoal panels, restrained grey outlines, rounded corners and illustrations, following the supplied reference and first DumpIt preview. |
| C18 | After successful email-code verification, animate a man throwing rubbish into a bin; when it lands, a green check appears, then the dashboard opens. |
| C19 | Complete prototypes and all Customer, Driver and Admin frontends before backend development. Use sample data and explicit mock provider states during frontend review. |
| C20 | The mobile app must support Android and iOS; account for platform layouts, navigation, permissions and release requirements in the designs. |
| C21 | Use FigCraft as the requested prototype tool and Codex for implementation, subject to verifying the local design/save/export workflow. This does not assert that FigCraft is installed or produces a complete Expo app. |
| C22 | Complete shared entry and Customer designs, then Driver designs, before beginning Super Admin. The owner has rejected prematurely moving into Admin. |
| C23 | Use the owner's locally installed Taste, UI UX Pro Max and Impeccable skills for design decisions, after reading their actual definitions. Preserve approved references, business rules and the prototype stage. |

Exact plan prices, physical bin capacities, vehicle models, service windows, fees, brand colour values and notification timing are not fixed by this document.

## 3. Users and access

| User | Main need | Access boundary |
|---|---|---|
| Household customer | Arrange collection and understand price and service progress | Own account, permitted locations, orders, subscriptions and files |
| Business customer | Arrange collection for a business location and obtain records | Same customer service; multi-location membership is a proposed model |
| Driver | See assigned work, navigate, record collection and bin handovers | Explicitly assigned jobs and necessary customer/access details |
| Dispatcher | Group work by area, allocate drivers and vehicles, resolve exceptions | Operational records; finance access depends on staff role |
| Washing/inventory staff | Identify bins, record washing, return readiness and stock movements | Assigned operational functions |
| Finance staff | Enter expenses, salary obligations, payments and reconciliation | Authorised financial records and supporting receipts |
| Super Admin/owner | Configure and control the whole business | All authorised operational and financial functions; actions audited |

**P:** Staff functions are permissions, not separate apps. One person can hold multiple staff permissions. A public role selector never creates driver or admin authority. Drivers are invited or activated by authorised staff. Whether a staff member can also use a personal customer workspace is configurable and can be resolved before the identity screens are finalised.

## 4. First-release scope and boundaries

The first release includes the complete managed-service loop and the admin foundation needed to operate it. Development follows the confirmed frontend-first order. Finance, washing, returns and stock are included in the prototype and frontend acceptance milestone as well as in the eventual integrated release.

The future marketplace, independent collector registration, commissions and nearby-driver bidding are outside the launch version. Continuous customer-facing driver tracking and an in-app turn-by-turn navigation system are not required for launch. Automated statutory payroll filing, a public customer wallet and full route optimisation are not assumed requirements.

### Approaches already considered

| Choice | Direction for this draft | Reason |
|---|---|---|
| Separate customer/driver apps or one role-aware app | One app, owner-selected | Shared installation and identity; separate authorised workspaces |
| Company dispatch or open collector marketplace | Company dispatch, owner-selected | Matches the initial fleet and area-based operation |
| Supabase Storage or Cloudflare R2 initially | Supabase Storage first | Agreed starting direction after the free-development comparison |
| Light or dark visual language | Approved dark reference and preview | Latest owner selection replaces the earlier light proposal |
| Backend execution | Cloudflare Workers proposed | Central trusted pricing, payment and operational actions; exact runtime integration remains an engineering choice for review |
| Delivery order | All prototypes and frontends before backend, owner-selected | Review the whole customer, driver and admin experience before provider integration |

## 5. Customer experience requirements

### CU-01 — Registration, verification and welcome

Allow email registration and code verification through Clerk. Show actionable wrong-code, expired-code, resend and connection states. Start the approved celebration only after verification and session activation succeed. Enter the authorised dashboard automatically afterward.

**P:** Use a brief one-time animation, no sound by default, and a static confirmation for reduced motion or an asset-load failure. A new customer sees a welcoming empty state and 'Book your first pickup'. Verification creates no paid subscription or booking. The approved preview's active subscription data is illustrative.

### CU-02 — Collection locations

Capture a map pin, address description, community/subarea, contact details, landmark and access instructions. Offer manual pin adjustment if device location is unavailable. Check service coverage before charging. Staff may correct area classification with an audit record; the app must not trust a customer-selected subarea if the location contradicts it.

**P:** Support more than one service location per customer account. A booking records the location and instructions accepted at checkout, so later profile edits do not silently change an existing route.

### CU-03 — Service configuration and automatic prices

Offer pay-as-you-go, available subscription products and eligible special-date collections. Let the customer select bin size/count, accepted waste type(s), compatible vehicle class when relevant, collection date, washing and an optional temporary bin.

Show illustrations/images that help distinguish bin and vehicle choices, with actual capacity labels once configured. The backend returns an itemised price and validates compatibility and availability. Optional photos/video help preparation; they do not replace the explicit service selections that determine the price.

Show collection, washing, temporary-bin and special-date amounts as identifiable components. Fee amounts, mixed-waste rules and quantity limits are configured before their products become bookable. A customer using an included subscription collection sees that coverage rather than paying the collection charge again.

### CU-04 — Checkout and payment

Show the accepted configuration, total, collection date(s), service window once configured, and return date where washing requires one. For the confirmed monthly package, display four collection dates and the four-collection entitlement.

Use Paystack with server-created payment references. A client redirect is not sufficient payment evidence. Display pending payment while confirmation is unresolved. Successful payment and capacity confirmation produce 'Thank you — your booking is confirmed'. Customer confirmation does not depend on assigning a driver.

**P:** Hold bookable capacity during checkout. If payment succeeds after a hold expires and the service can no longer be supplied, record the paid exception and offer the defined remedy; do not invent capacity or display a false confirmation. See O3/O4 for the remedy rules.

### CU-05 — Plans and scheduled visits

Separate a plan's billing period from its included number of collections. A paid four-collection period grants four entitlements. Scheduled jobs are generated once and appear in admin work queues without requiring four separate customer requests.

Show included, reserved, completed and remaining collections clearly. A rescheduled visit retains its commercial identity. An additional collection is separately priced under the final policy. The exact service-date generation, period boundaries, fifth-weekday treatment, pauses, skips and higher-frequency entitlements remain O1/O3 decisions.

### CU-06 — Service and bin progress

Present customer-understandable progress for each booked service. Collection and washing/return are separate. After onsite waste emptying, collection can be complete while the usual bin is away. Driver recording of 'Bin taken' updates the customer's visible state.

If the customer paid for a temporary bin, show the assigned temporary bin and its return/retrieval arrangement. Without that option, show no temporary-bin fee or delivery task. The customer receives their washed usual bin back even if there is no later paid subscription period.

### CU-07 — History, receipts and support

Provide bookings, service details, payment records and receipts, subscription periods, notifications and a simple issue-reporting route. Changes after payment preserve the original price and create an explicit amendment rather than silently changing the order. Customer cancellation and failed-service remedies follow O3.

## 6. Driver experience requirements

### DR-01 — Authorised daily work

Show a list and map of assigned stops, grouped by the route/area chosen by admin. Display collection location, access notes, waste configuration, relevant media, required bin actions and service instructions. Provide navigation to the destination using the selected maps integration.

### DR-02 — Perform and record collection

Allow the driver to record arrival, relevant exceptions, waste collection and each required handover. Admin assignment remains internal. Waste is emptied onsite; taking the usual bin away is associated with washing or another explicitly configured task.

The driver can complete the collection stage when its booked collection work and required handovers are recorded. Multiple-bin jobs must identify the actual quantities/assets processed; completing one of several units cannot silently complete the rest.

### DR-03 — Washing and return handovers

For washing: identify the usual bin, record it taken, and identify the optional temporary bin delivered. On a later return visit: record the washed usual bin returned and the correct temporary bin retrieved. Its new rubbish is covered by the temporary-bin fee. No second charge is generated for that rubbish.

Per-bin records preserve outstanding obligations when only part of a multi-bin return succeeds. A failed return remains visible for admin recovery.

### DR-04 — Connection and exception handling

**P:** Cache necessary assigned-stop details and retain a unique local action ID for safe retry. An offline action is visibly 'Waiting to sync' until the server accepts it. Driver reassignment, duplicate taps and late sync require conflict handling. O8 determines how much offline completion is allowed; customer-facing completion and automatic deletion follow accepted server state.

## 7. Super Admin requirements

| ID | Module | Required outcome |
|---|---|---|
| AD-01 | Today's work | See confirmed work, unassigned jobs, unfinished collections, pending washes/returns, payment exceptions and failed system tasks. Counts open their underlying records. |
| AD-02 | Communities and subareas | Configure hierarchy, coverage, service days, exceptions, booking limits and service windows. |
| AD-03 | Booking management | Search/filter by customer, location, date, service, payment and fulfilment state; inspect exact accepted price and changes. |
| AD-04 | Dispatch and map | Select individual or grouped jobs, assign company drivers/vehicles, order stops, reassign unfinished work, and see coverage/capacity conflicts. |
| AD-05 | Customers and staff | Manage customer locations, authorised business contacts, driver invitations, staff permissions and availability. |
| AD-06 | Vehicles | Track vehicle class/capacity, availability, maintenance restrictions and fuel history. |
| AD-07 | Catalogue and pricing | Configure bin/vehicle images, waste categories, compatible combinations, plans, fees and effective dates; preview a price before publishing it. |
| AD-08 | Subscriptions | Inspect periods, payments, four-collection entitlements, generated visits, remaining balances and renewal exceptions. |
| AD-09 | Bin assets | Track uniquely identified company bins, condition, location, customer custody, wash status, temporary assignments and return obligations. |
| AD-10 | Washing and return queues | See bins taken, pending washing, ready for return, return dates and uncollected temporary bins; group return work into routes. |
| AD-11 | Payments and reconciliation | See gross receipts, gateway fees, refunds, unsettled/settled amounts and differences; link each payment to its business purpose. |
| AD-12 | Expenses and suppliers | Enter category, amount, date, supplier, receipt, paid/unpaid state and optional vehicle/route links; record actual payments separately. |
| AD-13 | Employees and salaries | Maintain employee pay arrangements, period obligations, approved adjustments/advances and paid/part-paid/unpaid balances. |
| AD-14 | Consumable inventory | Purchases, receipts, issues, returns, adjustments, physical counts and low-stock indicators. Keep company assets distinct from consumable stock. |
| AD-15 | Office fuel | Record fuel purchases in measured litres and their cost; issue actual litres to a vehicle/driver before departure; track stock balance and count differences. |
| AD-16 | Financial reports | Show money received, money paid, outstanding amounts, earned revenue under the selected policy, recognised costs and estimated profit/loss with drill-down. |
| AD-17 | Support and notifications | Resolve service issues, view message delivery/history, and send permitted service updates without customer-facing driver-assignment notices. |
| AD-18 | Audit and system recovery | Attribute important changes to staff, track failed background work, inspect deletion retries, and monitor backups/restore procedures. |

### Finance boundaries and reporting proposals

The owner must be able to trace a report total to its source records. Report cash movement separately from profit. Provider settlement transfers, salary payments and inventory issues must not duplicate earlier entries for the same economic event.

**P:** Use a controlled journal behind simple admin forms. Purchases, stock issues, salary obligations and payments create linked records under the selected accounting policy. Posted corrections use reversals/adjustments rather than erasing history. A damage or loss incident links to its actual financial effect and is not automatically added again as another expense.

**P:** Fuel issued to a vehicle is not automatically labelled fuel consumed by today's route; some can remain in the tank. Route profitability must distinguish actual linked costs, allocations and missing costs. No invented precision where mileage, disposal or other costs have not been recorded. Costing, opening balances, allocations and detailed reporting treatment remain O7.

## 8. Shared non-functional requirements

| ID | Requirement |
|---|---|
| NF-01 | Server-side authorisation for every sensitive action. Customers cannot access other customer records; drivers cannot browse an entire subarea's customer data merely because of a role selection. |
| NF-02 | Payment, entitlement, stock and task processing are idempotent. Repeated callbacks, taps and retries must not multiply value or obligations. |
| NF-03 | Prices and financial amounts use exact minor units and an explicit currency. Proposed initial display currency is GHS. |
| NF-04 | Store instants consistently; schedule service days in the named business timezone, proposed Africa/Accra. Preserve accepted local service dates. |
| NF-05 | Persist background tasks and retry failures. Payment confirmation, file deletion and customer notifications can be recovered after a worker crash. |
| NF-06 | Keep job media private. Revoke new access on completion, delete actual objects/derivatives through Storage, handle late uploads and retry failures. Retain receipts and catalogue assets according to separate rules. |
| NF-07 | Customer confirmation must not wait for email delivery, a background file task, or internal driver assignment. |
| NF-08 | Design readable text, labelled actions, adequate touch areas and reduced-motion alternatives. Review the approved dark style on real devices. |
| NF-09 | Use bounded uploads and practical retry behaviour; exact photo/video limits remain a proposed configuration. |
| NF-10 | Maintain development/test and live configuration boundaries. Start with free development services and payment test mode; verify available quotas before provisioning. |
| NF-11 | Demonstrate restore and recovery for operational data. Define file backup/retention separately so job-media backups do not defeat the agreed deletion requirement. |
| NF-12 | Store no payment secret or privileged database/storage credential in the mobile app or browser bundle. |
| NF-13 | Include account-deletion initiation, confirmation and outcome states in the mobile app and a public web request route for release readiness. Explain any permitted retained records and keep outstanding service/bin obligations traceable; do not invent an indefinite deletion block. Final retention and coordination policies require review. |

Account-deletion requirements are based on [Apple's account-creation/deletion guidance](https://developer.apple.com/support/offering-account-deletion-in-your-app/) and [Google Play's in-app and web deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en). The screen inventory includes these platform surfaces alongside permissions, accessibility and navigation states.

## 9. Visual direction and screen inventory

The owner approved the first dark DumpIt concept. Treat its black canvas, white type, charcoal panels, fine outlines and monochrome character illustrations as the visual baseline. The small green verification check is part of the approved concept. Exact pixel measurements and component tokens will be refined through the design system.

The customer home prioritises the next collection, booking action, remaining plan collections and assigned bin. Screens for a new account, pay-as-you-go customer and active subscriber must contain appropriate real state; the preview is not a rule that every user starts with an active plan.

Customer screens: welcome/sign-in, registration, code verification, success animation, first-use home, active home, locations, service configuration, bin/waste/vehicle selection, media upload, dates, washing/temporary-bin options, price review, Paystack handoff and return, confirmation, booking detail, plan detail, history/receipts, support and profile.

Driver screens: authorised home, daily stops, map, job details, collection actions, bin handover/scan, return task, exception reporting and sync state.

Admin screens: today's work, bookings, dispatch/map, service areas/calendar, customers, drivers/staff, vehicles, pricing/catalogue, subscriptions, bin inventory, washing/returns, payments/refunds/reconciliation, expenses/suppliers, salaries, consumables/fuel, reports, support and permissions/audit/settings. Group these into a manageable navigation structure rather than one flat menu.

## 10. Material policy register

| ID | Decision still open | Draft proposal or modelling consequence |
|---|---|---|
| O1 | Billing-period start/end, renewal date, mid-period starts, fifth weekday, unused collections and other frequency packages | Keep billing dates and collection count separate. Confirmed monthly count is four. Show exact dates before payment; no automatic 28-day conversion, fifth visit or extra charge. |
| O2 | Ordinary-bin delivery/issuance, deposit/rental/damage charges, end-of-service retrieval and treatment of existing customer bins | Record company ownership and custody now. No invented fee or ownership transfer. Track delivery/retrieval as tasks once policy is set. |
| O3 | Extra vs moved visit, cancellation cutoff, customer no-access, DumpIt failure, partial refunds and late-payment exceptions | Separate service lines and original/amended bookings. Propose fair recovery for DumpIt-caused failure; publish charges before customers accept them. |
| O4 | Accepted materials/mixed loads, weight/fill limits, vehicle compatibility, area capacity and promised windows | Publish only configured, serviceable combinations. A premium does not override unavailable capacity. |
| O5 | Washing turnaround, one-off return schedule, failed returns and subscription-credit treatment when temporary-bin retrieval shares a scheduled visit | Return remains owed. Temporary fee covers all rubbish inside it at retrieval. Avoid a second rubbish charge or an assumed extra credit debit. |
| O6 | Enabled Paystack channels, renewal authorisations, cash acceptance and refund workflow | Provider is fixed; method behaviour is verified before implementation. Propose prepayment and renewal reminders unless supported automatic renewal is authorised. |
| O7 | Opening balances, stock/fuel costing, salary/expense timing, shared-cost allocations and detailed reporting/tax configuration | Keep auditable source records and label estimates. Have the final policy reflected consistently in reports; no invented rates. |
| O8 | Which driver actions work offline and when completion is final | Propose queued actions with visible sync state; server acceptance controls customer updates and file deletion. |

These do not prevent draft documentation or screen design. Resolve the relevant policies before coding their charging/scheduling behaviour and before publishing live products.

## 11. Product acceptance and success measures

The release is accepted when a representative customer can register, select an actually available service, receive an automatic price, pay, receive confirmation, and see the service completed without being asked to wait for driver assignment. Admin must dispatch the job, the driver must record it, and any washing/temporary-bin cycle must remain traceable through return.

The confirmed monthly package must produce exactly four included collections without duplicate entitlements. All four remain traceable to the paid period. Refunds, stock movements, fuel issues, salary payments and provider settlements must reconcile to their source records without double counting.

Suggested measures, with numeric targets set after a pilot: booking completion, payment confirmation delay, collections completed within the promised window, missed-collection rate, overdue bin returns, deletion backlog, unresolved financial differences and time to assign the day's work. These are product measures, not claims of current performance.

## 12. Immediate next step

Review the complete screen inventory and prepare the requested FigCraft prototypes for Customer, Driver and Super Admin. Resolve the policy register alongside design, beginning with O1 because it determines subscription dates and checkout wording. Mock scenarios must identify unresolved rules and example amounts. The accompanying roadmap now requires all frontends to be accepted before backend implementation; it is not an instruction to deploy a draft schema.
