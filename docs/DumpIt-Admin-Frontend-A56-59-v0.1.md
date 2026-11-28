# Admin frontend A56–A59

**Later owner progression decision — 27 November 2026:** attachment `2cefa384-9e78-4f6c-b456-d4e3ca7bf406` approves A56–A59 for continued frontend development and authorises A60–A64. This records the owner's decision; the original report and evidence below remain historical. It does not settle unresolved policies or change the full FigCraft BLOCKED result.

27 November 2026 · **Pending owner functional review.** Owner attachment `c5e67b1d-1664-4d20-86c5-c3de9ff85553` approves A50–A55 for continued development and authorises these four screens. The existing React/TypeScript app, typed mock domain, dark interface and installed Chrome are reused. Historical full FigCraft acceptance remains **BLOCKED**. No new application, dependencies, providers or real operations.

[Open Office fuel](http://127.0.0.1:5173/fuel) · [Run/reset instructions](../apps/admin/README.md).

| Screen | Working route and scope | Browser previews |
|---|---|---|
| A56 / AW-18.01 Office fuel balances | `/fuel`: product, location, container and identity filters; measured capacity, recorded/available/pending litres; receipt/issue/count navigation; conserved container transfers; accepted source ledger. | [1024px](evidence/admin-frontend-m12/A56-1024.png), [390px](evidence/admin-frontend-m12/A56-390.png) |
| A57 / AW-18.02 Fuel purchases and receipts | `/fuel-purchases`: original order/unit, measured delivery/rejection, undelivered quantities, supplier/invoice/payment/cashbook source links, partial delivery, pending outcomes and existing A45 receipt association. | [1024px](evidence/admin-frontend-m12/A57-1024.png), [390px](evidence/admin-frontend-m12/A57-390.png) |
| A58 / AW-18.03 Fuel issues to vehicles | `/fuel-issues`: exact measured issue, source container, canonical employee/Driver/vehicle, explicit test compatibility, outcomes/history, usable return, transfer and vehicle history. | [1024px](evidence/admin-frontend-m12/A58-1024.png), [390px](evidence/admin-frontend-m12/A58-390.png) |
| A59 / AW-18.04 Fuel count and variances | `/fuel-counts`: captured ledger fingerprint, physical litres, method/employee/evidence, variance investigation, draft/submission/rejection and specific correction with retained history. | [1024px](evidence/admin-frontend-m12/A59-1024.png), [390px](evidence/admin-frontend-m12/A59-390.png) |

The authoritative register rows56–59, B11 review/four original previews, existing implementation, business decisions and O4/O7/O8 were read. Designs, masters, assets and FigCraft installation/connection were not changed. Broad visual polishing and automatic Impeccable workflows were not run.

## Quantity model and scope of the example

`packages/domain/src/fuel.ts` contains the single fuel configuration and append-only fuel journal. Products, storage identity, receipts/issues/returns/transfers, count snapshots and activity share stable IDs. Internal quantities are **safe integer millilitres**, displayed/entered in litres with precision **0.001 L**. More precision is rejected, never rounded. The A45 fuel-quantity projection also sums scaled integers before formatting, avoiding decimal accumulation errors. No gallon-to-litre or container conversion is inferred.

The empty initial app does not import an office opening or the B11 scenario automatically. **Load B11 fuel study** explicitly loads the isolated historical source set and two test resources. Its containers FC-DEMO-01/02 reuse the approved measured60 L/20 L prototype capacities and opening0 only for this study. They are not actual company containers, verified physical measurements or universal opening balances. The separate unconfigured office container retains unknown opening/product/capacity and cannot supply available fuel. Thresholds remain unconfigured; none is silently assumed. Pending litres are shown separately and are **not reservations or accepted deductions**. Confirmation rechecks the source.

The successful study uses dedicated **FUEL-TEST-A / FUEL-TEST-B**, as expressly permitted by the owner, with existing **DRV-007 / EMP-007** and **DRV-008 / EMP-008**. The form's test-only Diesel checkbox starts **unchecked**. It allows only the isolated known compatibility scenario and never overrides unavailable/invalid resources. GA-2418-24 and GA-3260-24 retain their original fuelType=null / fuelVerified=false, readiness and work. Their unknown real eligibility blocks confirmation without the specific test scenario; GA-3260-24's retained unavailable/review state still blocks issue even with test compatibility. No universal Diesel default or new employee identity is introduced. B05's separate20 L history remains unchanged.

## Shared purchasing and financial sources

One opt-in B11 source set is projected consistently through A43, A45 and A49 by `fuelSources.ts`:

- PO-FUEL-B11-DEMO-01:60 L, sample15.00 per litre, separate from the older PO-FUEL-DEMO-01,40 L/600.
- INV-FUEL-B11-DEMO-01:900.00 invoice.
- PAY-FUEL-B11-DEMO-01:300.00 retained confirmed synthetic payment, linked once to BANK-DEMO-A. Outstanding600.00 remains on that same invoice.

Loading these labelled financial fixtures creates **no physical receipt**. Later physical receipt/issue/count actions create no additional expense, supplier payment, salary effect, customer charge, accounting loss or profit figure. The source records remain visible through the incumbent purchasing, payable and cashbook screens; there is no second independent fuel payable or payment total.

A new A57 confirmed receipt appears in A45 under the **same physical receipt identity**. An already accepted A45 fuel receipt can instead be associated to its exact line/type/container once; no second goods receipt is created. A45 receipts without an accepted product/container association are visible as source records without being silently treated as available office fuel. Rejected and undelivered quantities stay distinct. New receipt acceptance requires the correct active supplier, order, fuel line, measured quantity, destination and evidence. Ordered or paid fuel alone increases no available stock.

The mandatory journey is60 received, independently12 issued and8 issued, leaving40 recorded. Pending/failure/rejection/uncertainty changes no accepted balance. Stable request/source identities and separate confirmation prevent duplicate effects. Stale source fingerprints block old reviews; uncertain results require investigation rather than blind retry. Source/destination transfer legs derive from one event and conserve total quantity. Usable returns reference the original confirmed issue, vehicle, employee, Driver, product/container and remaining issued quantity, with separate measured-condition evidence. Issuing20 L establishes **no actual consumption, efficiency, tank balance or route-cost allocation**.

## Counts and cross-module safeguards

The40-recorded/38-measured count initially creates only an attributed−2 L discrepancy. Save, submit, reject and failed corrections do not alter the40 L ledger. Only **APP-FUEL-40-38 / FUEL-COUNT-40-38-EVIDENCE** authorises the one explicit submitted B11 quantity correction. Its single movement retains the original snapshot, method, evidence, actor/time and before/after quantity. It does not choose an O7 expense or loss treatment. Other correction authority remains unresolved.

Fingerprints include accepted movement identities, so a later issue invalidates an old count even if a subsequent return restores the same numeric balance. A stale40/38 proposal cannot overwrite the later39 L balance. Duplicate/rejected corrections remain blocked. Counts exceeding the explicitly measured study-container capacity are invalid.

Vehicle Details shows accepted issue/return sources and clearly says consumption is not measured. Dashboard, Attention and Handover expose pending/uncertain fuel actions and unresolved counts separately. A recorded daily handover does not resolve a fuel discrepancy. The existing restricted profile retains its original lack of fuel-read permission; full mock actions require active scoped capabilities, review acknowledgement, current revision, validation and durable browser-local save. Consumable inventory retains its separate accepted sources and unchanged physical quantities. No bin custody or customer price/entitlement changes are introduced.

## Persistence and preservation

Browser key remains `dumpiit.admin.synthetic.v1`, now **schema10**. Valid schema9 data retains every prior key/array, accepted purchase/receipt/payment, inventory movement/count, payroll/float, cashbook, employee/vehicle, bin custody, subscription, price and activity source. Migration adds only the deterministic fuel configuration and **empty** fuel journal. It writes nothing during hydration and does not start the study, import its300 payment, add test vehicles or replay any receipt. Versions1–8 retain their validated upgrade sequence. Accepted later actions save10 atomically. Corrupt/incompatible data stays untouched for explicit recovery. Confirmed Reset Demo Data restores A01–A59 with the fuel study unloaded; cancelling reset keeps work.

Accepted records persist across refresh. Unsaved fuel editors remain local to the mounted page. Tests use isolated Chrome contexts and do not reset owner browser data. This is a mock snapshot migration, not a production database migration.

[Preservation evidence](evidence/admin-frontend-m12/preservation.json): **2,731 original native designs, assets, references and exports checked; zero changes.** [Artwork-copy evidence](evidence/admin-frontend-m12/artwork-copy-hashes.json) confirms the five existing catalogue images remain identical. Earlier reports, screenshots and failure traces are retained. The A50–A55 report has a separate owner progression note; its historical body remains intact.

## Functional evidence

| Journey | Actual saved evidence |
|---|---|
| A Receipt | [Accepted60, same A45 source](evidence/admin-frontend-m12/A57-accepted60-one-source.png), [existing A45 association once](evidence/admin-frontend-m12/A57-associated-A45-same60.png), [duplicate receipt blocked](evidence/admin-frontend-m12/A57-duplicate-receipt-blocked.png), [fractional partial receipt](evidence/admin-frontend-m12/A57-partial30-125-rejected0-125.png). |
| B / C Independent issues | [First vehicle12 L history](evidence/admin-frontend-m12/A58-first-vehicle-history12.png), [independent12/8](evidence/admin-frontend-m12/A58-independent12-and8.png), [office40 / consumption unmeasured](evidence/admin-frontend-m12/A56-office40-consumption-unmeasured.png). |
| D / E Guards | [Unknown real eligibility blocked](evidence/admin-frontend-m12/A58-unknown-real-eligibility-blocked.png), [41 requested /40 available](evidence/admin-frontend-m12/A58-insufficient41-available40.png), [duplicate issue](evidence/admin-frontend-m12/A58-duplicate-issue-blocked.png), [pending12 keeps60](evidence/admin-frontend-m12/A58-pending12-keeps60.png), [uncertain / no blind resend](evidence/admin-frontend-m12/A58-uncertain-no-blind-retry.png). |
| F / G Counts | [40/38 variance, ledger40](evidence/admin-frontend-m12/A59-count40-measured38-ledger40.png), [specific accepted correction38](evidence/admin-frontend-m12/A59-authorised-correction38.png), [duplicate rejected](evidence/admin-frontend-m12/A59-duplicate-correction-rejected.png), [stale count keeps39](evidence/admin-frontend-m12/A59-stale-count-keeps39.png), [handover retains open difference](evidence/admin-frontend-m12/A59-handover-retains-open-variance.png). |
| H / I Financial and consumption | [Paid300 with no receipt](evidence/admin-frontend-m12/A57-paid300-no-physical-receipt.png), [same300 cashbook source](evidence/admin-frontend-m12/A57-linked-existing300-cashbook.png). Tests compare payable/cashbook/expenses before and after physical actions; no duplicate cost, payment or measured consumption. |
| Transfers / returns | [34.875+5.125=40](evidence/admin-frontend-m12/A56-transfer34-875-plus5-125.png), [usable2 L return](evidence/admin-frontend-m12/A58-usable-return2.png). Excess return rejected against original remaining quantity. |
| J Save / access / reset | [Failed save keeps60](evidence/admin-frontend-m12/A58-failed-save-keeps60.png), [restricted fuel view](evidence/admin-frontend-m12/A58-read-only-confirm-denied.png). Schema9 hydration, save10, refresh, cancelled reset and confirmed reset exercised. |
| K Regression | Earlier A01–A55 purchasing/receipts, payables, cashbook/payroll/advances, workforce/fuel restrictions, inventory conservation/counts, bin custody, prices, persistence, navigation and recovery checked in the installed Chrome suite. |

The initial fuel run passed13/15: the two failures were test-harness interactions with an open dialog and obsolete settings/reset labels, subsequently corrected. The first full run passed146/147 and exposed a real permission regression: adding fuel-read to the incumbent read-only profile made previously restricted vehicle fuel history visible. The original profile was restored, and the new fuel test now verifies its restricted view. Initial reports and traces remain in this milestone's evidence directory.

Static inspection also found excessively tall completed request rows with inapplicable outcome buttons. Rows now show the outcomes relevant to their status while retaining a guarded duplicate-confirmation check. Filters/forms reuse the existing toolbar/pair layout; readable status labels replace internal transition names. These are local usability corrections, with broad visual polishing deferred.

The final screenshot review caught the generic ledger destination fallback labelling a count correction as going to Vehicle. Corrections now show their explicit quantity-correction context and signed litres (−2 L); usable returns identify Vehicle as their source. The corrected count/return previews were reopened and inspected after recapture. This last presentation change does not alter domain records or transitions.

**TypeScript, ESLint and production build pass. All232/232 unit/component cases pass**, including20 new fuel cases and212 prior cases. The clean full installed-Chrome run passed **148/148**, comprising132 prior cases and16 fuel cases, with no skipped/flaky results. The focused fuel/workforce run passed27/27, including the restored restriction. After the final ledger display correction, **3/3 affected count, return/transfer and compact-capture cases passed**, and TypeScript/lint/build passed again. These focused runs repeat full-suite cases; they are not extra distinct tests. The complete suite was not repeated after that final presentation-only correction.

[Verification summary](evidence/admin-frontend-m12/verification-summary.json), [unit results](evidence/admin-frontend-m12/unit-results.json), [full Chrome results](evidence/admin-frontend-m12/browser-final-full-results.json), [fuel/workforce checks](evidence/admin-frontend-m12/browser-final-fuel-workforce-results.json) and [final ledger/capture checks](evidence/admin-frontend-m12/browser-final-ledger-label-results.json) retain the actual results. The production JavaScript is864.80kB /225.29kB gzip, with20.18kB CSS. Vite's existing500kB chunk advisory remains; broad optimisation/profiling was outside this milestone.

Saved **35 A56–A59 PNGs**: eight main1024/390 views, four compact scrolled tables and23 state proofs. **21 selected previews were opened and inspected** across the final refinement: eight main views, four scrolled views and nine source/error/count/return states. [Preview inspection index](evidence/admin-frontend-m12/preview-inspection.json) records exact files, dimensions, hashes and inspection timing. Repeated runs may replace generated fixture IDs; the final corrected count/return source labels were explicitly reopened. The remaining14 images have browser assertions but were not independently visually inspected. Long forms/tables intentionally scroll; selected previews show no page overflow or displaced controls. Actual browser ArrowRight scrolling and last-column bounds were checked; no OS-keyboard test is claimed.

## Limits and stop

O1–O8 remain unresolved, particularly O4 real vehicle/resource eligibility, O7 openings, measurement/costing/consumption/valuation/recognition/loss allocation, and O8 offline finalisation/synchronisation. Actual fuel types, container measurements, thresholds and general staff/correction authority require company configuration. No verified operating profit, automatic liability, supplier terms or depreciation method is invented. Unconfigured openings and unknown compatibility remain blocked.

These are coded React/installed-Chrome tests and static screenshot inspection using synthetic records. No real vehicle refuelling, hardware-meter measurement, supplier payment processing, telemetry, accounting compliance, payroll enforcement or backend-authorisation test is claimed. Native mobile/runtime, OS-keyboard, screen-reader and FigCraft playback tests were not run.

**Stopped at A59 for owner functional review. A60 onward, broad visual polish, Customer/Driver/public implementation, backend/database/providers, real inventory/financial operations and production remain held.**
