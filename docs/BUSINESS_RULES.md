# Dumpiit — confirmed rules and bounded implementation

Reconciled 28 November 2026. [Full original rules](DumpIt-business-rules-v0.1.md) retain detailed acceptance examples and CONFIRMED/PROPOSED/OPEN labels. [PRD](DumpIt-PRD-v0.1.md) retains full requirements. The following distinguishes owner invariants from implemented synthetic guard behaviour. Engineering controls and test fixtures do not settle [O1–O8](OPEN_QUESTIONS.md).

## Confirmed product invariants

1. Company staff assign authorised Drivers and vehicles internally. Paid Customer confirmation does not wait for Driver allocation. Role selection and employee creation grant no Driver/Admin permission.
2. An accepted booking needs valid payment or subscription coverage and serviceable configured terms. Payment/booking confirmation is distinct from performed collection.
3. Automatic configured pricing governs routine service. Accepted price/terms snapshots and original dates are retained; reviewed amendments create history. Sample amounts/rates are not approved business rates.
4. Weekly, monthly and pay-as-you-go remain in launch scope. The confirmed monthly package includes **four collections** on the selected available weekday. No28-day billing cycle, fifth free visit or fifth-visit fee is approved.
5. Dumpiit-supplied bins remain company property. Every tracked company bin has a stable identity and traceable custody; identity confirmation alone is not physical movement or onsite emptying.
6. Waste is emptied onsite. Optional paid washing, initial collection, original return, temporary provision/retrieval and included rubbish remain separate activities with per-bin partial outcomes.
7. Temporary replacement is optional and costs extra; its fee includes the rubbish inside it when retrieved. Do not add a second collection charge for the same rubbish or silently debit another entitlement.
8. Initial pickup may complete while washing/return remains outstanding. Original return remains owed without another paid pickup and after plan expiry; a temporary retrieval can remain outstanding after original handback.
9. Customer pickup-media cleanup follows accepted initial pickup completion independently of washing/return. Current mock cleanup is not real deletion; offline caches/retention remain unresolved.
10. Payment, refund, settlement, salary, supplier, stock and fuel sources stay auditable and distinct. Transfers/borrowings/owner funding are not sales. Missing accounting evidence is not verified zero.
11. Permanent copy uses purpose headings and essential labels/values/statuses/errors/recovery. Full decorative mobile wordmark appears only on Splash, using the supplied asset proportionally; post-Splash illustrations remain unbranded.
12. `Spintex / Baatsona` is the configured example hierarchy. Address/landmark fields do not create new service subareas.

## Current mock implementation contracts

These describe what the coded Admin tests exercise, not production authority or new policies. Source owners are mapped in [architecture](ARCHITECTURE.md); detailed behaviours/evidence remain in the [milestone reports](TESTING.md#evidence-and-acceptance-journeys).

| Area | Guard / accepted effect |
|---|---|
|Common command handling|Actor scope, canonical identities/revision and eligible sources checked before acceptance. Pending/rejected/failed actions do not change accepted records. Repeated accepted command IDs cannot duplicate effects. Save failure and stale-browser conflicts retain accepted state.|
|Areas/calendar/pricing|Impact-reviewed configuration preserves existing accepted prices, dates, bookings, reservations and obligations. Draft rules do not rewrite historical quotes. A sole eligible service is a summary; multiple eligible options retain selection.|
|Subscriptions|Four monthly slots and canonical coverage are retained. Fulfilment is recorded once without inventing final consumption/release/renewal policy. Extra versus moved visit and combined-return attribution remain open.|
|Dispatch/reassignment|Only eligible Planned/Not started collections can be reassigned after current date/window/resource/capability/coverage checks. Original assignment groups remain immutable; later linked revisions determine current membership. Completed, started, uncertain, offline and physical conflicts remain locked for investigation.|
|Route order|Persisted manual order uses current members and accepted booked-window segments. Completed/progress/uncertain boundaries stay fixed; foreign/missing/duplicate/stale members cannot be accepted. Keyboard Move up/down, review/save/cancel and restore-unsaved-original preserve history. No GPS or optimisation claim.|
|People/workforce|Customer/person/employee/Driver IDs are stable. Employment status and Driver authorisation are separate. Revocation/unavailability blocks new dispatch while retaining accepted work, pay/custody/history.|
|Bins/washing/returns|One event-backed physical source drives Customer, inventory, washing, planner, Routes and Handover. Exact IDs, current custody, stage order and per-bin handovers are validated. Original return, temporary retrieval and included rubbish cannot complete each other implicitly.|
|Customer finance|Integer-pesewa receipt/refund/match/settlement events share source identities and preserve accepted prices. Request/processing is not confirmed money movement. Settlement/reconciliation does not create new sales or an accounting close. Synthetic authority/evidence is bounded to its fixture.|
|Purchasing|Order, inspected receipt, invoice/payable, confirmed payment and provisional cost remain distinct. Repeat-safe partial receipts/payments share accepted identities. An expense must not duplicate supplier payment or the same source cost.|
|Salary/treasury|Salary obligations, confirmed salary payments, corrections, advances, staff cash custody and recoveries remain separate. Account transfer legs are atomic/traceable and do not create revenue/cost twice. Revocation/termination does not erase obligations. No invented automatic deduction, tax or labour rule.|
|Inventory/assets|Exact declared quantities and location conservation derive from accepted movements and A45 receipts. Counts use current snapshots. Incidents/variance cannot automatically charge a Customer, deduct pay, post financial loss/refund or substitute a bin movement.|
|Fuel|Purchased/received fuel, office stock, vehicle issue, vehicle-held fuel and measured consumption are distinct. Exact scaled litres, receipt/payable/cashbook identities and stale-count guards prevent repeat effects. An issue is not proof of route consumption; unknown real compatibility blocks confirmation.|
|Reporting|Integer-pesewa amounts and exact quantities derive from canonical sources; synthetic cohorts stay isolated. Receipt/recognition/payment/quantity dates and missing evidence remain visible. Profit/loss is provisional; O7 costing/openings/allocation/recognition unresolved. Filtered CSV is real local output with safe cells and scoped mock access.|
|Support/recovery|Internal notes and recipient snapshots are separate. Replies/retry/recovery proposals cannot complete services, move money, consume entitlement or perform a physical handover. Existing calendar/resource/bin/refund guards still apply through owning modules.|
|Notifications|Immutable template versions and queued/attempted/failed/retry/delivered records retain correlation. Explicit synthetic delivery evidence is required. A draft or publication proposal does not send a message.|
|Deletion coordination|Account-deletion request/review coordinates outstanding services/bins/finance; it does not delete an account or erase retained evidence. Legal/identity/retention and final authority remain open.|
|Administration/imports|Scoped mock capabilities and retained audit snapshots are checked. Local CSV is bounded/previewed before atomic eligible application. Opening money/stock worksheets remain unposted while O7 is unresolved; no implied revenue, cashbook or stock posting.|
|Recovery/media|Unknown outcomes cannot be blindly retried. Correlated explicit synthetic acknowledgements are distinct from live effects. Cleanup needs applicable original/derivative/device acknowledgements; an isolated study cannot complete the main task. No real media restore/gallery/deletion occurs.|

## Policy boundaries and examples

- The test-only Diesel fixtures authorised during B11 FigCraft simulation for GA-2418-24/GA-3260-24 do not configure the real vehicles or create Diesel as a default. Actual eligibility remains unresolved. Later coded tests use explicit bounded compatibility fixtures as documented, without silently converting them into owner fleet facts.
- A configured temporary retrieval and a scheduled subscription visit may coincide, but their service lines remain separate; whether a subscription credit is used remains O1/O5.
- A paid booking becoming unserviceable is a retained resolution case. Recovery proposal, refund approval, confirmed refund and accepted replacement service are different steps. Final O3/O6 remedy/authority is not inferred.
- Financial corrections preserve originals and require explicit synthetic evidence in current tests. Cost allocations/openings/recognition and operational approval thresholds remain O7/general authority questions.
- Browser-local “accepted” means accepted by the bounded mock reducer and durable save, not authoritative server/physical/provider proof. Client consistency seals detect accidental corruption, not malicious tampering.

Keep every unresolved question in [OPEN_QUESTIONS](OPEN_QUESTIONS.md). Preserve proposed controls in the detailed original specs with their original labels; do not upgrade them to approved policy because a screen or test models them.
