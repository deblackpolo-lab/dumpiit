# B02 — A07–A11 owner visual review

21 November 2026 · **OWNER APPROVED — visual direction, v0.1**

Owner source: `8d43963a-42f0-42ae-9948-589a1ec648ff/Pasted text.txt` approves this batch and authorises B03 A12–A17. Inspection evidence below remains the original delivery record; earlier pending/hold statements are historical.

Owner source: attachment `acfba6d0-f2a3-4c77-934f-67e344e82866/Pasted text.txt`. B01 v0.2 visual direction is accepted. This batch builds exactly the next five registered Admin screens. A12 onward, public companion construction, frontend implementation and backend/provider integration remain held.

Dumpiit is a company-operated waste collection service around Spintex. This separate Super Admin workspace manages internal operations and service configuration; it does not expose driver assignment to customers.

## Saved design and previews

Native: [DumpIt-Admin-B02-A07-11-v0.1.figcraft](DumpIt-Admin-B02-A07-11-v0.1.figcraft). The approved B01 document remains separate and unchanged; its linked screens/components are also retained as context inside B02.

| Screen | Registered purpose | Main preview |
|---|---|---|
| A07 / AW-02.02 | Attention and exceptions | [PNG](exports/admin-B02-v0.1/A07-attention-exceptions.png) |
| A08 / AW-02.03 | Daily close and handover | [PNG](exports/admin-B02-v0.1/A08-daily-handover.png) |
| A09 / AW-05.01 | Communities and subareas | [PNG](exports/admin-B02-v0.1/A09-communities-subareas.png) |
| A10 / AW-05.02 | Area detail and coverage | [PNG](exports/admin-B02-v0.1/A10-area-coverage.png) |
| A11 / AW-05.03 | Service calendar and capacity | [PNG](exports/admin-B02-v0.1/A11-service-calendar.png) |

[Numbered five-screen overview](exports/admin-B02-v0.1/B02-A07-11-overview.png). The delivery folder contains **22 PNGs**: five main screens, the overview, exception/form/recovery/configuration/impact examples and a representative 1024px calendar. Ten additional breakpoint inspection captures are under `.impeccable/review/admin-b02/`. These are five primary screens, ten size studies and contextual states/dialogs; evidence copies showing complete scroll content are not additional primary screens.

Useful focused previews:

- [Payment investigation source](exports/admin-B02-v0.1/A07-payment-source.png), [follow-up validation](exports/admin-B02-v0.1/A07-followup-validation.png), [alternate access failure](exports/admin-B02-v0.1/A07-recorded-problem-1.png), [alternate failed handover](exports/admin-B02-v0.1/A07-recorded-problem-8.png).
- [Handover with pending sync](exports/admin-B02-v0.1/A08-recorded-handover-pending-sync.png), [outstanding obligations and unresolved payment exception](exports/admin-B02-v0.1/A08-outstanding-obligations-with-exception.png).
- [Unpublished hierarchy drafts](exports/admin-B02-v0.1/A09-unpublished-community-subarea.png), [map/classification recovery](exports/admin-B02-v0.1/A10-classification-map-recovery.png).
- [Regular-pattern editor](exports/admin-B02-v0.1/A11-regular-configuration-draft.png), [regular-pattern review](exports/admin-B02-v0.1/A11-regular-change-review.png), [closure review](exports/admin-B02-v0.1/A11-closure-review.png), [unavailable date](exports/admin-B02-v0.1/A11-unavailable-date.png), [capacity below accepted reservations](exports/admin-B02-v0.1/A11-capacity-conflict.png), [affected accepted bookings](exports/admin-B02-v0.1/A11-affected-bookings-review.png), [published sample preserving work](exports/admin-B02-v0.1/A11-published-preserved-work.png).

## Design decisions and corrections

The batch reuses B01's native shell, navigation/rail, button variants, fields, status/KPI/cell/header components and icons. The local addition is a labelled neutral Calendar day component. Segoe UI, black/charcoal surfaces, white/grey text, 240px sidebar/72px rail, 64px top navigation and 32px content gutters remain consistent with the accepted built B01. No green theme, decorative illustrations, gradients or global-system regeneration was introduced. The temporary monochrome text identifier remains; final Admin-logo treatment is unresolved.

Actual renders exposed crowded wrapped cells, unused table width, clipped calendar captions at1366px, fixed-date selection feedback and transient result feedback leaking between tasks. Related fixes shortened functional cell labels, restored table widths, used bounded horizontal scrolling, made selection follow the chosen date, and scoped result feedback to its task. Narrow coverage/calendar panels stack and scroll rather than compress their text.

The independent finish review found two scope gaps. A08 now explicitly carries `EXC-B01-06 / PAY-B01-06` through its review/confirmation/source path. A11 now provides editable weekday, window, availability/closure and separate collection/washing/return-limit drafts, followed by impact review and protected confirmation. Regular-pattern demonstration is explicitly bounded to the unreserved **23/26 February 2027 sample**, not an approved operating schedule. Current-day reservation counters are hidden in that separate future-pattern editor. Specific validation identifies the minimum five accepted collection reservations, two reserved washing bins or one reserved return visit where applicable.

## Installed skills and concrete use

| Exact installed name | Location/version | Applied evidence |
|---|---|---|
| `design-taste-frontend` | `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no declared version | Read the brief/reference and preservation guidance. This package explicitly excludes dashboards/data tables; its website defaults did not govern Admin. |
| `ui-ux-pro-max` | `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no declared version | Used applicable desktop guidance for aligned tables, visible form labels, independent resource units, feedback/recovery, restrained action hierarchy and readable scrolling layouts. |
| `impeccable` | `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md`; **4.10.0** | Applied Operate/new-work/craft-floor guidance, inspected actual renders and handed the finished extension to an independent reviewer/documenter. The reviewer scored the two material fixes and validation regression **resolved**, with `ship` limited to those scored fixes and readiness for owner prototype review. |

The [finish review](automation/admin-b02/finish-review.md), [scoped verdict](automation/admin-b02/finish-verdict.md) and [system-preservation report](automation/admin-b02/system-preservation.md) retain the evidence and limits. DESIGN.md and its sidecar remain byte-identical; pre-existing setup/documentation drift was reported without doctor repairs.

## Verification performed

- **Static/native inspection:** actual FigCraft renders and exported PNGs at1440,1366 and1024px. All32 review captures were opened; affected captures were checked again after corrections. Labels, hierarchy, alignment, spacing, status words, controls and viewport clipping were inspected. Full-scroll editor/impact previews expose content beyond the interactive dialog viewport.
- **Compiled interaction graph:** **33 checks passed**—23 baseline plus10 focused correction checks. Coverage includes exact dashboard/source links, follow-up validation/retained failure, permission boundaries, handover idempotence/retained work, hierarchy drafts, classification blocking, calendar selection, separate resource minima, custom-date prerequisites, impact/cancel/publish, conflict/failure recovery and save-time access checks. These are native graph inspections, not product-runtime tests.
- **Manual FigCraft playback:** dashboard payment exception → exact source → handover required-note/recording → Spintex community → Baatsona coverage → calendar capacity/reason/impact → drawer scroll → cancel/discard. The schedule stayed5/5. At1024px, calendar vertical scrolling and table horizontal scrolling reached the relevant controls. This earlier playback subset is recorded separately; the subsequently added configuration controls were statically and graph checked, with no additional manual-playback claim.
- **Persistence/connection:** reused the installed Windows FigCraft0.18.1 and attached MCP on7979. Actual drawing, PNG export, native save and final reload succeeded. Final reopened document7 was clean, with10 pages,356 variables and19 image assets. No application reinstall, connection-setting replacement or restart was required.
- **Preservation:** all98 baseline native documents, previews, references/assets and design-system files checked remain hash-identical. No accepted mobile screen or original B01 file was changed. The system report records a hidden retry control's20px transient-extraction/saved-archive coordinate discrepancy; it was not a visible review finding or a repaired global-system rule.

Evidence files: [graph checks](automation/admin-b02/flow-checks.json), [focused checks](automation/admin-b02/finish-correction-checks.json), [playback scope](automation/admin-b02/playback-checks.json), [reopen check](automation/admin-b02/reopen-check.json), [delivery manifest](automation/admin-b02/delivery-manifest.json).

## Business consistency and remaining limits

The primary snapshot retains five confirmed collections, two completed, one in progress and two unassigned. Kojo's payment investigation is separate and remains unconfirmed; alternate failure scenarios do not alter those primary counts. Recording review or assigning follow-up does not charge/refund, deduct salaries, allocate drivers, complete physical work or trigger media deletion.

Collection completion, washing, same-original return and temporary-bin/rubbish retrieval remain separate. Handover retains three unfinished pickups, two original returns, one temporary retrieval and pending sync where depicted. Geography stays Community **Spintex / COM-SP01** → Subarea **Baatsona / SUB-BA01**; added hierarchy records are explicitly unpublished synthetic drafts. Accepted locations, prices, entitlements and return obligations are retained before/after configuration changes. A fee alone cannot enable an unavailable date. The monthly package still has exactly four included collections.

All rates, dates, capacity limits, staff records and schedules are illustrative fixtures. **O1–O8, legal/identity/retention decisions, final staff capabilities and final Admin-logo treatment remain unresolved.** Unknown-date workload is not represented as verified operational availability.

Fields use clickable sample values. Some FigCraft operations/transitions take time to settle. No browser DOM/frontend, native-device runtime, OS-keyboard, screen-reader, backend, scheduling engine or provider test was performed. No real payment, dispatch, physical custody, media deletion or integration action occurred.

Return this batch for owner visual approval. **A12 onward remains held. All prototypes approved → all frontends accepted with mock data → backend integration.**
