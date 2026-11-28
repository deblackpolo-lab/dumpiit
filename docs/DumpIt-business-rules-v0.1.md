> Continuity note —28 November2026: older execution/checkpoint notices below are historical. See [engineering.md](../engineering.md) for verified current status and latest authorised scope, and [canonical documentation](../README.md) for document ownership. Full requirements, decision labels and original evidence are preserved. Coded Admin audit v0.2 recommends READY FOR OWNER FUNCTIONAL ACCEPTANCE; final owner sign-off is pending, historical FigCraft acceptance remains BLOCKED, and O1–O8 remain unresolved. Current work is the repository/documentation baseline only.

# DumpIt business rules — v0.1

**Date:** 16 November 2026  
**Status:** Reviewable planning draft; not an approved operating policy or production specification.  
**Authority:** Owner decisions in the conversation and DumpIt-decisions.md, updated 16 November 2026. Later owner decisions supersede earlier assistant recommendations.

## 1. Reading this document

**CONFIRMED** identifies owner decisions. **PROPOSED** identifies recommended behaviour requiring review. **OPEN O1–O8** identifies material policies that remain undecided. State names, transaction boundaries and controls below are proposals implementing confirmed requirements; they are not additional owner approvals.

Unresolved values must remain unset or explicitly marked draft. Do not invent prices, quotas for other packages, deposit amounts, cancellation cutoffs, vehicle limits or payment-method capabilities. Affected products cannot become saleable merely because a placeholder exists.

Three separate outcomes must remain distinguishable: a paid booking is confirmed; its initial pickup is completed; any washing, original-bin return and temporary-bin retrieval obligations are subsequently fulfilled. One outcome does not imply the others.

## 2. Access, service areas and visibility

**CONFIRMED**

- One mobile app has Customer and authorised Driver experiences; Super Admin uses a separate web dashboard.
- DumpIt operates its own drivers and fleet. Admin manually assigns individual jobs or groups by community/subarea.
- Customers select available days in their subarea. A supported special date carries an automatically calculated charge.
- After successful payment/request confirmation, customers receive a thank-you/booking-complete confirmation. Assignment is internal, without customer-facing “awaiting driver” or “driver assigned” states or notifications.
- Locations use saved pickup pins and landmarks; drivers can open external Google Maps navigation.

**PROPOSED**

Accounts receive explicit permissions. Switching app mode cannot grant driver authority. Drivers access their authorised work and necessary customer details; salary and financial access are separately controlled. Assignment changes retain actor, timestamp and reason.

A service location identifies its customer, subarea, pin and access instructions. An admin area change must preview affected paid visits, entitlements and returns before application. Existing bookings do not silently change price.

## 3. Automatic pricing and confirmed snapshots

**CONFIRMED**

All prices are calculated automatically. Inputs include selected visual bin sizes, quantities, waste contents, compatible vehicle selection, service area/date, subscription benefits, selected-bin washing and optional temporary replacement bins. Admin configures rules rather than producing individual manual quotes.

Washing is priced by bin size/count. A temporary replacement is an optional additional charge. Its fee includes **ANY new rubbish inside that temporary bin when retrieved**. No temporary bin selected means no temporary-bin charge; washing and return still apply.

**PROPOSED**

Each calculation preserves its rule version, selected inputs, individual service lines, currency, discounts/entitlement applications and total. Confirmation preserves that accepted snapshot. Later price changes apply only to eligible new calculations.

Define which transport is included in collection. An optional vehicle change replaces the relevant allowance or charges an explicit difference; it cannot silently duplicate included transport. Mixed contents require a published deterministic rule, not multiple full-bin charges for the same volume.

A changed configuration produces a newly calculated amendment for customer acceptance. Admin cannot hide a negotiated quote inside an adjustment field. Refunds and financial corrections are separately recorded, with reasons and permissions.

**OPEN O4:** Exact supported materials, mixed-load treatment, volume/weight constraints, vehicle compatibility and service windows. **OPEN O1/O3:** Subscription benefits and additional-versus-moved visits.

## 4. Capacity, holds and booking confirmation

**PROPOSED — subject to O4**

A selectable date must have capacity for the required vehicle class, estimated load and service time. Washing, return visits and optional temporary-bin stock impose additional resource requirements. Driver assignment can occur later.

Before payment, place a time-limited hold on the selected resources and any proposed entitlement. Show its expiry. The hold duration remains configurable and unapproved. On verified payment, convert the hold to a reservation; on abandonment or expiry, release it. Concurrent customers cannot reserve the same final capacity.

A paid custom date is a reserved service opportunity, not a promise that any requested day can be supplied. Admin may group or reorder work while respecting the booked configuration and agreed window.

A successful payment arriving after its hold expired requires capacity revalidation. Record the money once and route an unavailable booking to payment/service resolution; do not promise unavailable service or discard the payment. Recovery and refund choices depend on O3/O6.

## 5. Commercial booking and Paystack payments

**CONFIRMED:** Paystack is the selected provider. Selection does not establish support for every method, automatic renewal or cash acceptance.

**PROPOSED payment controls**

Use an authenticated provider webhook and server verification before applying payment success. Check the transaction reference, intended account/booking, amount and currency. Store the verified result durably and apply its effects idempotently: duplicate or out-of-order messages cannot duplicate income, entitlements, jobs or receipts. A browser/app success screen alone is insufficient.

| Record | Proposed states | Meaning |
|---|---|---|
| Booking | Draft → Payment pending → Confirmed | Confirmation follows the verified commercial outcome and valid capacity. |
| Booking exception | Payment/service resolution | Money exists but fulfilment needs an explicit resolution. |
| Booking cancellation | Cancelled | Ends applicable future work; does not erase money or custody history. |
| Payment attempt | Pending → Verified successful / Failed | Preserve each attempt; never overwrite one attempt with a second payment. |
| Refund | Requested → Processing → Succeeded / Failed | A request is not proof that money was returned. |

Retried refund requests need a stable internal identity, permission checks and a remaining-refundable-amount check. Track partial refunds against service lines. Preserve the original payment and append refund records; do not delete revenue history.

**OPEN O6:** Payment methods, authorisations, renewal experience, cash, pending-payment behaviour and reconciliation details. Do not promise unattended renewal for an unverified payment method.

## 6. Subscriptions and collection entitlements

**CONFIRMED**

Weekly subscriptions, monthly subscriptions and pay-as-you-go are launch scope. The described monthly package includes **exactly four collections on the customer's selected available weekday**. It does not establish a 28-day billing cycle, every matching weekday in a calendar month, or an approved fifth-collection charge.

**OPEN O1**

Determine billing boundaries, activation date, mid-period starts, which four dates belong to a package, fifth weekdays, expiry/rollover, pauses/skips, renewals and entitlements for weekly or higher-frequency packages. Do not infer their counts from the four-collection package.

**PROPOSED**

Separate the commercial subscription, paid package/period, individual entitlements and scheduled visits. Each visit explicitly identifies its funding: an entitlement, a separate payment, or another approved basis. Never treat a generated visit as a second sale of an already-paid package.

Entitlements move through available, reserved, consumed, released and expired states, with history. Reserve against a booking; consume on accepted completed collection unless the approved policy requires another rule. A failed visit does not silently consume an entitlement. Cancellation/recovery treatment requires O3.

A special-date purchase must explicitly be an additional visit or an amendment moving an included visit. Until O3 is decided, do not assume that one automatically cancels or consumes the other.

A coinciding temporary-bin retrieval and scheduled subscription visit needs separate service lines and explicit entitlement attribution. The temporary fee covers its new rubbish. Whether that combined visit uses a subscription entitlement remains **OPEN O1/O5**; no automatic extra charge or hidden credit deduction is approved.

Subscription expiry or cancellation cannot erase outstanding washing, original-bin return or company-bin recovery obligations.

## 7. Internal dispatch and initial pickup

**CONFIRMED**

The normal collection empties waste onsite and leaves the ordinary bin at the premises. Driver allocation is manual and internal. Initial pickup completion does not wait for offsite washing or return.

**PROPOSED states**

| Dimension | States/events | Rule |
|---|---|---|
| Internal allocation | Unassigned; assigned; reassignment events | Does not change the customer booking confirmation. |
| Pickup work | Planned → In progress → Completed | Completion is recorded once, against the actual visit. |
| Pickup exception | Exception → Rescheduled / Resumed / Cancelled | A failed attempt is not successful completion. |
| Visit progress | En route; arrived; waste emptied | Progress events do not independently close all services. |

The driver records serviced bins and the collection outcome. A normal visit completes after the agreed waste is emptied. For washing, record the original bin taken and any purchased temporary-bin handover before finalising that initial visit. Customer acknowledgement is not mandatory; unattended collection remains supported.

After emptying, the customer may see “Collection complete · Washing pending,” then “Bin taken” when recorded. The authoritative pickup-completed event is distinct from an intermediate display label.

**PROPOSED completion authority:** An authorised driver submits the checklist; accepted finalisation creates the completion event. Admin can correct recorded mistakes with an audit trail, without fabricating a completed visit or restoring deleted media. Offline finalisation remains **OPEN O8**.

## 8. Bin ownership, washing and return

**CONFIRMED**

All bins supplied by DumpIt belong to DumpIt. Issuance does not transfer ownership. Washing is offsite after onsite emptying. The same original bin must be returned. Customers may decline a temporary replacement and still purchase washing/return.

Each selected original bin requires its own washing and custody record. A multi-bin booking can have different outcomes per bin without treating every bin as returned.

**PROPOSED custody and fulfilment model**

| Record | Progress | Completion requirement |
|---|---|---|
| Original-bin custody | At customer → With driver → At washing location → Return transit → Back with customer | Record the same bin ID at handback. |
| Per-bin washing | Requested → Bin taken → Received → Washing → Washed | “Washed” means cleaning finished, not returned. |
| Original return | Planned → In transit → Returned; or exception | Actual handback closes that original return. |
| Optional temporary bin | Reserved → Issued → Retrieval due → Retrieved; or exception | Record rubbish handling and asset recovery. |

Each custody event records bin ID, actor, time, location/customer and condition. A scan identifies the bin; it is not, alone, proof that work occurred.

On the agreed scheduled return visit, return the same washed original. If a temporary bin was supplied, handle its new rubbish and reclaim it under the previously paid fee. Do not generate a second rubbish charge, contents surcharge or mandatory new paid order for that included handling.

A return can occur without a future paid collection, including for pay-as-you-go customers. An ordinary-bin return, temporary-bin retrieval and any separate scheduled collection can share a physical visit but retain distinct outcomes and funding references.

Partial swaps remain explicit: original returned does not prove temporary retrieved. Failed access leaves the unfulfilled obligation open. Damage/loss requires a documented resolution; do not silently substitute another bin ID or impose an unapproved fee.

**OPEN O2:** Ordinary-bin issuance, deposits, charges, damage responsibility, cancellation recovery and whether customer-owned bins are supported. **OPEN O5:** Precise one-off return-date selection, lead time and failed-return arrangements.

## 9. Completion-triggered media deletion

**CONFIRMED**

Customer-uploaded pickup photos/videos are optional and automatically deleted when the pickup completes. Washing, return, payment reporting and disputes cannot be used to extend that retention. Structured service and bin records remain.

**PROPOSED immediate cleanup workflow**

The accepted pickup-completed event creates a durable deletion task immediately and removes further media access. Remove originals, thumbnails and other derived stored copies; invalidate access and initiate authorised device/cache cleanup. Do not defer this to washing completion or a periodic business close.

Track deletion requested, in progress, completed or failed/retrying. A storage failure must create an alert and retry, not silently retain usable media or claim deletion succeeded. Prevent a delayed upload from recreating attachments after completion.

Store customer job media separately from retained expense receipts and catalogue assets. Keep the structured completion time, bin IDs and service outcomes without keeping a visual substitute for deleted customer uploads.

**OPEN O8:** Offline finalisation and downloaded copies. Immediate deletion across disconnected devices cannot be promised without a compatible finalisation/cache policy. Proposed default: offline drivers can record progress, but authoritative completion requires connectivity sufficient to trigger cleanup. This is a review proposal, not an approved restriction.

Cancelled/uncompleted-job media retention also needs an explicit policy; completed-job deletion is already mandatory.

## 10. Exceptions, cancellations and amendments

All rules in this section are **PROPOSED**, with financial thresholds and cutoffs **OPEN O3**.

- Distinguish customer access failure, customer cancellation, unsupported/changed load, vehicle failure, missed service and failed bin return.
- A DumpIt-caused missed collection offers recovery or an appropriate refund/credit for unfulfilled service, using the approved policy.
- Customer-caused failures use published rules and recorded facts. A driver reason alone cannot create an arbitrary charge.
- Amendments recalculate automatically, show the difference and require customer acceptance before additional paid work.
- Preserve completed service lines when cancelling later washing or return-related work. Cancellation cannot erase outstanding custody.
- Do not treat reopening a support issue as reopening media retention. Deleted uploads remain deleted.
- Group/route closure cannot bulk-complete unserved pickups, close outstanding returns or trigger their media deletion.
- Unsupported or unsafe waste creates an operational exception. Handling rules must not quietly narrow the confirmed inclusion of new rubbish in temporary-bin fees.

Exact fees, unused-subscription refunds, weather/access treatment, cancellation timing and entitlement restoration require approval.

## 11. Finance, salaries, inventory and office fuel

**CONFIRMED scope:** Admin records money received, expenses, salaries, inventory/assets, losses and office fuel purchases/issues.

**PROPOSED bookkeeping principles**

Separate cash movement, earned service revenue, receivables/payables, refundable amounts, operating expenses, assets and losses. Payment success is not automatically the revenue-recognition rule. Reports must identify their basis and distinguish recorded actual costs from allocations.

Link revenue and expense records to the relevant customer, service, route, vehicle, employee or overhead category. Preserve source documents and correction history. Transfers, owner funding and borrowings are not sales. Deposits, if introduced under O2, are not automatically income.

### Expenses and employee pay

Record date, supplier/payee, category, amount/currency, payment account, paid/unpaid state, receipt and optional operational links. Record refunds, recoveries and payment fees separately.

Maintain pay period, agreed salary/wages, approved allowances/deductions, advances, amount due and payments. Paying an already-recorded salary liability must not create a second salary expense. Recovering an advance is not another expense. Statutory payroll calculations are outside confirmed v0.1 rules.

A driver float moves cash into accountable custody. Supported spending records the expense or asset purchase; unused cash returns and discrepancies remain separately visible.

### Inventory and company assets

Distinguish consumables from reusable bins, vehicles and equipment. Record purchase/receipt, issue, return, transfer, adjustment and disposal/write-off. Ordered goods are not received stock. Partial deliveries and discrepancies remain visible.

Company-bin issuance changes custody, not ownership or revenue. Reclaiming a temporary bin restores availability. Record damage, repairs, replacement and loss as distinct events. Do not count the same loss twice through a write-off and an incorrectly expensed replacement asset.

### Office fuel inventory

Record fuel received into the office fuel store/container, measured quantity, purchase cost and supplier/payment reference. The owner described buying fuel in containers; this does not assume a fixed tank installation. Owner-confirmed recording unit (20 November2026): litres, using the actual measured container capacity rather than an assumed meaning of 'gallon'. Drivers receive office-issued fuel before leaving for assigned routes. This confirmation does not approve fuel consumption or costing policy. Each issue records quantity, source, date, vehicle and driver, issuing staff member, and optional route/mileage. Maintain a quantity ledger and reconciled physical measurements.

Purchase increases stock under the proposed inventory approach. An issue reduces office stock and records fuel delivered to a vehicle; it does not prove that all of it was consumed on that route. Track vehicle-held fuel where practical, or label fuel-cost allocations as estimates. The O7 policy determines expense recognition and costing; do not count purchase, issue and later consumption as three separate fuel expenses. A cash report can separately show the purchase payment without presenting it as measured route consumption.

Transfers between stores or containers are not new purchases or consumption. Variances require reasoned adjustments; a measurement discrepancy is not automatically theft or an employee deduction.

**OPEN O7:** Opening balances, costing method, units, asset treatment, accrual/cash reporting, consumption valuation and shared-cost allocation. Until approved, label profitability as provisional rather than audited or complete statutory accounting.

## 12. Open-policy register

| ID | Decision still required | Affected rules |
|---|---|---|
| O1 | Billing periods; fifth weekdays; mid-period activation; weekly/higher-frequency entitlements; skips/expiry; coincident return credit attribution | Package dates, entitlements, renewal, reports |
| O2 | Ordinary-bin issuance, deposit/delivery terms, damage, cancellation recovery, customer-owned-bin support | Ownership, custody, charges, liabilities |
| O3 | Extra versus moved visits; cancellation/missed-pickup/refund rules and cutoffs | Amendments, recovery, credits, refunds |
| O4 | Accepted materials, quantities, compatible vehicles, resource capacity, holds and windows | Eligibility, pricing, reservations, route feasibility |
| O5 | One-off wash return timing/access; combined return/collection entitlement attribution | Appointments, separate obligations, customer communication |
| O6 | Paystack methods, renewals, authorisations, cash and pending/refund handling | Checkout, verified payments, reconciliation |
| O7 | Opening balances, inventory/fuel costing, allocation and reporting policy | Financial statements, salaries, stock, route margins |
| O8 | Offline completion authority, media access/cache cleanup and sync conflicts | Completion events, immediate deletion, driver UX |

## 13. Acceptance examples

These examples test confirmed invariants and the proposed controls above. They do not approve the open policies.

1. **Four-collection month:** A package advertises four Friday collections. A fifth Friday creates neither a fifth free entitlement nor an automatic extra charge. Publication requires the O1 calendar policy; renewal is not silently set to day 28.

2. **Internal assignment:** A verified paid booking displays booking complete and its service date while internally unassigned. Later manual assignment/reassignment changes authorised driver work without sending an assignment notification.

3. **Price version:** A customer confirms bin sizes, materials, vehicle and date at an accepted total. Admin changes rates afterward. The existing booking preserves its snapshot; an accepted amendment records its own new calculation.

4. **Last available capacity:** Two customers attempt the same final slot. Only one valid reservation can result. The other receives availability/payment resolution, not a confirmed but impossible collection.

5. **Repeated payment event:** The same verified payment arrives repeatedly or after the customer's app closes. Exactly one commercial payment effect, booking confirmation and applicable entitlement grant result.

6. **Late paid transaction:** Payment succeeds after a capacity hold expired. The money is retained in the ledger once. Unavailable service enters resolution rather than generating another charge or an unsupported promise.

7. **Ordinary pickup:** The driver empties the bin onsite and leaves it there. Accepted completion records the serviced bins, completes only that pickup and immediately initiates its media cleanup.

8. **Washing without temporary bin:** Two bins are selected for washing; no replacement is selected. Charge washing only, take and track the originals, complete the pickup and retain two independent original-return obligations.

9. **Washing with temporary bin:** After emptying, take the original and record issuance of the selected company temporary bin. Complete the pickup and delete its customer media while washing/return work remains open.

10. **New rubbish at retrieval:** The temporary bin contains new rubbish. Handle it and reclaim the asset under the existing fee. No second rubbish price is calculated and no future paid order is required for return.

11. **Coinciding subscription visit:** A temporary-bin return occurs on a subscriber's regular day. Preserve separate service lines. Do not infer an additional charge or entitlement debit until the O1/O5 attribution rule is approved.

12. **Failed original return:** Access is unavailable. Record the attempt and custody; keep the original return and any temporary retrieval outstanding. Do not undo the completed pickup or recreate its deleted media.

13. **Subscription ends:** A package expires while an original is being washed. Future unpaid collections follow the renewal policy, but the agreed original return and company-bin recovery remain actionable.

14. **Partial refund:** Collection succeeded but an eligible unfulfilled service is cancelled. Record the approved line-level refund once; a repeated refund request cannot exceed the remaining refundable amount.

15. **Fuel and salary:** Fuel is bought into stock and later issued to a vehicle; consumption is not double-counted. A recorded salary is then paid; the payment settles its payable rather than creating another salary expense.

16. **Offline and deletion failure:** Offline work follows the unresolved O8 policy. Once authoritative completion occurs, deletion is queued durably. A failed storage deletion alerts and retries; a late upload cannot restore the completed job's attachments.

17. **Company-bin loss:** A company bin goes missing. Preserve ownership/custody history and record the incident. No automatic customer sale, deposit deduction or damage fee occurs without the approved O2 policy.

18. **Day-end close:** Admin closes a route/day with failed pickups and outstanding wash returns. Those exceptions retain owners and next actions; day close does not mark them completed or erase their obligations.

