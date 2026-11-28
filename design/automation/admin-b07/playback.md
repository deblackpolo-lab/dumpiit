# B07 actual FigCraft playback — 23 November2026

Installed FigCraft0.18.1, native Windows, attached port7979. The same installed application and CLI were reused. No reinstall, Codex configuration change or live provider operation. A fresh Untitled window was left untouched when the controlled process closed during overview assembly. The saved B07 native file was reopened cleanly with30pages/1224variables/no reported warning. Bringing window0 forward with the documented FigCraft window.focus command restored CUA access. Large prototype transitions intermittently showed Not Responding and sometimes took tens of seconds; a focus request once timed out before application. These are observed editor/presenter limits, not successful production-performance tests.

The following observations are from visible CUA screenshots and native mouse/scroll actions, separate from the36 deterministic compiled graph checks.

## A — Verified payment, charges and matched payout

Observed A35 PAY-B01-03 / COL-B01-03, Adjoa, verified42. Opened Receipt preview:42received,0refund,PS-DEMO-03. Scrolled the actual detail viewport to accepted charges20collection+15specialdate+7washing, all visible. Open settlement led to A39 SET-DEMO-01:142gross,3samplefees,0refunddeducted,139expected; BANK-DEMO-01 / bankA••2048 /139matched. Review statement match → Accept reviewed match retained the existing match, with explicit no second transfer/sale feedback. Payments navigation returned to A34. Initial A34→A35 selection was already visible after recovery; after journeys C/D explicitly clicked the actual PAY-B01-03 table row from A34 and observed A35 retaining original42/providerPS-DEMO-03 and separately confirmed7refund. The list-to-detail action was therefore checked later in the same session rather than presumed from the initial screen.

## B — Missing-reference payment investigation

From actual A34 clicked Review uncertain payment. A35 showed PAY-PEND-07, pending verification, DRAFT-PEND-07unconfirmed, amount received Not verified and missing provider reference. Scrolled to Investigate payment. Click-to-fill required reason inserted Reference or amount evidence requires provider review. Record investigation outcome returned to the payment showing Pending · Investigation open, still Not verified and unconfirmed, with no receipt/booking confirmation created. Scrolled up to see Investigation recorded · Payment and service confirmation remain separate.

## C — Explicit authorised synthetic partial refund

Opened Review scenarios → Partial refund · Authorised study. A37 showed RF-DEMO-01, original42,previous0,balance42,requested7 and APR-DEMO-07syntheticcase. Scrolled actual content through completed20collection/fulfilled15specialdate/unfulfilled7washing, original return still owed, no temporary replacement selected, then7amount/reasonand Review confirmation with lower clearance. Explicitly confirmed reviewed amount/consequences and submitted. Observed Processing · Not returned yet with previous0/balance42 unchanged. Returned to status, scrolled to Refund processing → Refresh refund status. Observed Refund confirmed, then scrolled to Completed · Confirmed,previous7,balance35,original42/PAY-B01-03 retained. Original return remained owed in the same actual flow. Repeated refund prevention is covered by compiled graph tests, not claimed as a second manual submission here.

## D — Settlement discrepancy

From A37 used Reconciliation to A38. Opened the actual MOMO-DEMO-02A row: A39 SET-DEMO-02 showed20gross,0.50samplefee,19.50expected,18.50statement,Received · Unmatched. Review statement match → Accept reviewed match without justified evidence showed Match not accepted and preserved18.50/unmatched. Selected alternate MOMO-DEMO-02B, showing19.50 with the same provider reference and destination; click-to-filled a required reason and explicitly confirmed source evidence/allocation. Accept showed Match confirmation pending while the original18.50 remained unchanged. Refreshed confirmation to observe the accepted alternative19.50 and retained original discrepancy evidence. This is a synthetic justified match, not a source-amount correction or live import.

## Bounds

After these four visible journeys, the fresh finish review requested three presentation corrections. Confirmed partial-refund rows now say Returned GH₵ / Confirmed refund; full pre-service success copy no longer implies collection or custody; submitted/pending controls use disabled status instances. This final batch did not change business guards. It was checked with final actual exports and39compiled checks, including stale native-action replay after the button becomes unavailable, but was not manually replayed in the presenter. The final native save/reload has30pages/1231variables and no reported warning.

These are native FigCraft prototype actions with click-to-fill fixture fields, not free-form production inputs. Separate static captures cover1440/1366/1024 and essential variants. Not every graph branch was manually played. No real browser-product/native-product runtime, OS-keyboard, screen-reader, Paystack/webhook, bank/MoMo/cash import, database or accounting-system tests ran. No money was moved, refunded or posted.
