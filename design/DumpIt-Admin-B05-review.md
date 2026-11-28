# Dumpiit — Admin B05 review

**OWNER APPROVED — visual direction · v0.1 · 22 November 2026.**

Owner source2a058bcc-a507-4333-8a77-ee9583cac2d7 approves B05 and authorises B06 only. Earlier pending/held statements below are preserved history.

Owner source `d8cf8f7f-b866-41ed-8c6e-a3803d31815e/Pasted text.txt` approves B04 A18–A23 v0.1 and authorises exactly B05 A24–A27. Accepted Customer/Driver prototypes and earlier Admin revisions remain preserved. A28 onward, public companion construction, frontend coding, backend and provider integration remain held.

Open [native editable document](DumpIt-Admin-B05-A24-27-v0.1.figcraft) or [numbered four-screen overview](exports/admin-B05-v0.1/B05-A24-27-overview.png). The final native copy reopened cleanly with22pages and889variables; its A24 image data matches the delivered preview. The native copy contains the inherited pages and four new B05 pages: primary screens, size studies, editors/impact review, and review scenarios. There are exactly four new primary screens; size studies, dialogs and state variants are additional coverage.

| Screen | Exact authoritative register responsibility | Main preview |
|---|---|---|
| A24 / AW-16.01 | Employees | [A24](exports/admin-B05-v0.1/A24.png) |
| A25 / AW-16.02 | Employee profile and pay history | [A25](exports/admin-B05-v0.1/A25.png) |
| A26 / AW-08.01 | Vehicles | [A26](exports/admin-B05-v0.1/A26.png) |
| A27 / AW-08.02 | Vehicle details, maintenance and fuel history | [A27](exports/admin-B05-v0.1/A27.png) |

## Coverage and boundaries

**Employees:** directory now exposes safe pay-record availability under Role / team / pay records: Pay on file, Pay not loaded, or Pay restricted. No amount, balance or obligation is exposed. Names are underlined links while full-row targets remain. Directory includes two linked company Drivers, a washing employee, collection assistant, dispatcher, office employee and inactive other staff. Identity/contact, job/team, work location, start date, employment status and app-access context are separate fields. Add/edit drafts, required/invalid/duplicate contact feedback, reasoned status review, invitation review, dirty-discard, conflict/failure/retry, search/filter, loading/empty/no-results/stale/denied states are authored. Fixture input controls apply predefined sample edits; they are not a text-entry implementation.

**Profile/pay:** EMP-007 and DRV-007 identify one Yaw Owusu; EMP-008/DRV-008 identify Kwame Adu. Linked contacts and selected-record navigation preserve that association. Employment status does not silently grant/revoke Driver permissions or erase duties, paid history or salary source records. [Non-driver with no app account](exports/admin-B05-v0.1/A25-non-driver-no-app.png), [long-name narrow profile](exports/admin-B05-v0.1/A25-long-name-narrow-1024.png), [restricted employee action](exports/admin-B05-v0.1/A25-employee-action-restricted.png).

Pay is separately restricted from operational employee access. [Unauthorised pay tab](exports/admin-B05-v0.1/A25-pay-restricted.png) exposes no pay records. The [authorised source summary](exports/admin-B05-v0.1/A25-pay-history.png) shows Paid, Part-paid and Unpaid fixture states with amounts explicitly not loaded; no balance or new obligation is inferred. [Future-terms proposal](exports/admin-B05-v0.1/A25-future-terms-proposal.png) records a date/reason without rewriting paid history. Salary calculation, advances, payment allocation, adjustments and Finance editing remain later modules. No statutory, deduction, overtime, disciplinary or employment policy was invented.

**Fleet:** actual registrations are distinct from catalogue categories. GA-2418-24 is the established Open-bed truck; GA-3260-24 retains its existing registration/Driver but its category is not loaded. Additional GA-DEMO-10/11 records are explicitly synthetic unassigned and maintenance examples. Physical carrying capacity is **Not configured / O4**; no weights, capabilities or service availability were fabricated. New dispatch is blocked until approved physical capacity and current readiness exist, including the inherited assignment confirm/retry paths in this B05 copy. [Dispatch guard](exports/admin-B05-v0.1/A26-new-dispatch-blocked.png), [unassigned maintenance vehicle](exports/admin-B05-v0.1/A27-maintenance-unassigned-vehicle.png).

**Vehicle detail:** overview, maintenance timeline, assignments and fuel-issued tabs; authorised edit/proposal actions and impact review. [Maintenance proposal](exports/admin-B05-v0.1/A27-maintenance-proposal.png), [exact affected assignments](exports/admin-B05-v0.1/A27-affected-two-handovers.png), [failure/retry](exports/admin-B05-v0.1/A27-restriction-failed.png), [restriction recorded](exports/admin-B05-v0.1/A27-restriction-recorded.png), [work retained after restriction](exports/admin-B05-v0.1/A27-restricted-work-retained.png). Restriction affects only the selected vehicle readiness. It never automatically reassigns, cancels or completes a booking, changes a price, records a handover or deducts pay.

The [20L office issue](exports/admin-B05-v0.1/A27-office-fuel-issue-20L.png) is a read-only synthetic source record from office containers to GA-2418-24/Yaw. Consumption is not recorded, tank balance not measured, efficiency not calculated and cost not loaded. B11 owns fuel purchases, inventory, stock movements and editing. No issued/consumed equivalence or duplicate fuel expense is created.

## Operational continuity and unresolved fixture limits

Baseline remains **15 February 2027, 10:40 · Spintex / Baatsona**. Yaw's SPF-01 has **5 stops / 3 recorded / 2 unfinished handovers**:

- RET-FEB-02: Ama,22 Baatsona Road; DMP-M01 washed/ready at depot and still owed; TMP-M01 with Ama, retrieval and its included rubbish still owed. Driver assignment does not imply custody of the original at depot.
- DEL-M5-01: Mensah Stores,8 Market Lane; DMP-L01 planned delivery, not handed over.

Kwame's own GA-3260-24/COL-B01-04 remains in progress and independent of Yaw's two tasks. Restrictions and cancellation retain these records and all accepted booking/price/custody context. Existing collection completion, original-bin return and temporary retrieval remain separate activities.

The [multi-area study](exports/admin-B05-v0.1/A25-multi-area-driver-draft.png) reuses B02's **SUB-DEMO-01 unpublished second-area draft**. No second configured operational area has been supplied, so this is an explicit planning state, not completed multi-area operations or a silently published Sector B/C.

## Design system and installed skill decisions

The actual installed definitions and relevant references were read. Approved dashboard reference and B04 exports control this desktop batch; mobile references were also opened without importing their illustrations or green accent into Admin.

| Installed skill | Exact definition / version | Applied decision |
|---|---|---|
| design-taste-frontend — Anti-Slop Frontend Skill | `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no version declared | Reference/brief fidelity, type hierarchy, spacing and alignment only. This skill excludes dashboards/tables/multistep product UI; website layouts, font/dial defaults were not imposed. |
| ui-ux-pro-max | `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no version declared | Applicable desktop/form/accessibility guidance and `references/quick-reference.md`: labelled40px controls, textual statuses, scoped actions, reason validation, retained drafts and contained table overflow. |
| impeccable | `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md`; **4.10.0** | `reference/new-work.md` ordinary extension, `operate.md`, `craft-floor.md`: inherited monochrome task composition, short-state dialogs, structural1024 layouts, actual capture critique and fresh scoped finish review/documentation. |

Reused Segoe UI28/40 purpose headings,20/28 section headings,14/20 body,12/18 secondary labels;40px controls,8px buttons,12px panels,32px content gutters and48px bottom inset. Black/charcoal surfaces, white/grey typography, thin grey borders; no green, decorative art or gradients. B05 directory rows use the inherited72px two-line cell master, allowing seven employees in the initial desktop viewport without shrinking text. B04's80px local rows are preserved in its sources.

All **30 inherited component masters have identical authored visual/component properties** to B04. One additive derived `B05/Sidebar/People and fleet` master adds discoverable Employees and Vehicles destinations and selected states; original masters are unchanged. Narrow layouts reuse the existing72px rail and menu. The module tabs keep employee/vehicle/linked Driver navigation close to the task. DESIGN.md and `.impeccable/design.json` remain untouched. No doctor repairs, new visual world, concept tournament, reinstall or configuration rewrite ran.

## Actual checks and corrections

**Static inspection:** four main1440×900 exports and all eight1366/1024 studies reviewed for typography, contrast, headings, alignment, column spacing, long names, forms, controls, modal fit and bounded scrolling. Details stack at1024; A26 retains readable table columns with contained horizontal overflow and explicit First columns/Show actions controls. Separate vertical content regions and bottom inset preserve lower content. [Narrow directory](exports/admin-B05-v0.1/A24-narrow-1024.png), [narrow vehicle](exports/admin-B05-v0.1/A27-narrow-1024.png). Full-content pay, multi-area and retained-work exports intentionally expose the complete scrolling region; viewport previews show the initial position.

**Compiled native graph:** **29/29 focused checks passed** in [check-results.json](automation/admin-b05/check-results.json). The checks evaluate actual queried FigCraft nodes, actions and variables: selected employee/vehicle identity; both Driver links; non-driver/no-app; filters/Back; required/duplicate drafts/discard; separate operational/pay/access capabilities; future terms/paid-source preservation; linked contacts; employment/access separation; exact maintenance impacts; selected-vehicle failure/retry persistence; jobs/custody unchanged;20L issue semantics; unpublished second-area context; state variants; one click handler per control; legacy assignment confirmation/retry guard. These are graph checks, not manual playback or product-runtime tests.

**Actual FigCraft playback:** separately clicked Employees → Yaw/EMP-007 → linked Driver/DRV-007 → GA-2418-24 → Overview/Assignments → Maintenance proposal → sample reason → affected-assignment review → Cancel. Visually confirmed both unfinished task IDs, depot/customer custody and pending states. Cancellation visibly reported **Vehicle, jobs and custody unchanged**, retaining both unfinished handovers. [Playback log](automation/admin-b05/playback.md). Other fixture branches have static/graph evidence; no claim that every branch was manually played.

Concrete corrections during authoring/preflight:

- Added employee/vehicle navigation and selected states through a new derived sidebar rather than changing the approved masters.
- Kept Yaw and Kwame identity/contact/vehicle context separate; saved drafts/status/restrictions persist per selected record.
- Corrected a compiled conditional's missing false branch so the Kwame vehicle link resolves to his own record.
- Validated employee identity/contact and duplicate registration as drafts, with dirty-discard and explicit permission boundaries.
- Guarded inherited vehicle selection, assignment confirmation and retry against missing physical capacity or a recorded restriction; the guard leaves existing work and custody untouched.
- Underlined the existing Driver vehicle value to make the supported B05 link discoverable.
- Used content-height short-state dialogs and complete opaque-black content exports for readable failure/success/pay/assignment evidence.

The scoped finish review identified two additional material issues, corrected together: missing A24 pay-record availability and a hidden rightmost Open affordance in the initial1024 viewport. The revised directory adds permission-aware availability to the existing team line and underlines employee names at all three widths; no columns, row height, pay amounts or salary rules were invented. [Restricted directory](exports/admin-B05-v0.1/A24-pay-availability-restricted.png), [restricted narrow directory](exports/admin-B05-v0.1/A24-pay-restricted-narrow-1024.png). These corrections were inspected in actual recaptured exports and two additional graph checks; the earlier live cancellation journey retains its stated scope, rather than claiming a new manual run of every fixture.

**Not run:** frontend/browser responsiveness, Android/iOS product runtime, OS-keyboard behaviour, actual keyboard focus traversal, screen-reader testing, real authentication/permission enforcement, staff invitation delivery, provider calls, backend, financial posting or live fuel inventory. The inherited focus/disabled specimens and designed labels specify treatment; they do not certify accessibility. Sample records, dates and prices do not approve policy.

## Connection, saving and preservation

Reused the installed native Windows **FigCraft0.18.1**, attached MCP at **127.0.0.1:7979**, without relaunching or changing Codex settings. All screen drawing, graph inspection, native saving and PNG export used FigCraft MCP. Saved B05 as a separate native copy, reopened it cleanly, and exported A24 again from the reopened document. Reopen and preservation evidence are in `design/automation/admin-b05/`; the delivery manifest lists the actual files and dimensions. The initial inherited oversized archival-version warning did not affect the current design; the completed native reload reported no repair.

Public delivery: **24 PNGs** in `design/exports/admin-B05-v0.1/` — four main screens, one overview and19 relevant state/detail/narrow previews. Internal evidence: eight size studies plus a duplicate reopen check. New PNGs carry origin metadata; earlier exports and source assets are preserved.

## Finish review and remaining decisions

Fresh Impeccable finish review initially returned **fix** for the two A24 items above. After the correction batch and recaptures, the same reviewer scored **both fixes resolved**, with final disposition **ship at the two-fix scope**. It reported no introduced regression in those recaptures. This is not whole-surface or owner approval. Report: `.impeccable/review/admin-b05/finish-review.md`.

The separate ordinary-extension [system comparison](automation/admin-b05/system-preservation.md) records the inherited components, local B05 additions and pre-existing metadata drift without rewriting DESIGN.md or its sidecar. Final preservation evidence confirms **2,414/2,414 earlier files unchanged**; all **30/30 inherited component masters** retain identical authored visual/component properties. The final saved native copy reopened with22pages/889variables and identical A24 image data. New raster origin scan: **33 files / zero missing**.

O1–O8 remain unresolved, including O4 physical capacity/compatibility and O7 fuel/pay/financial recognition. Staff capabilities, employment/identity/legal/retention rules and final Admin-logo treatment remain unresolved. No second published operational area, salary amounts or physical capacity facts were invented. Final frontend accessibility and runtime behaviour await implementation at the agreed stage.

Return B05 A24–A27 for owner visual approval. **Stop before A28.** All prototypes approved → all frontends accepted with mock data → backend/provider integration.
