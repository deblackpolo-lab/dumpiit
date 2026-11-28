# Dumpiit — Admin B01 A01–A06 review

21 November 2026 · **v0.2 visual direction OWNER APPROVED.**

Owner acceptance source: `acfba6d0-f2a3-4c77-934f-67e344e82866/Pasted text.txt`. The owner authorises B02 A07–A11 only. Earlier pending-review language below records the historical submission and does not override this acceptance. Approval is prototype visual direction, not browser/runtime or backend acceptance.

The owner accepted v0.1's structure and workflows as a foundation and requested visual refinement in attachment `83b0b887-7118-4337-a462-653e1535e196/Pasted text.txt`. That review did not approve B01 visually. This revision modifies the existing six editable screens, shared B01 components and affected states; it preserves the approved mobile work and the 75-primary / 14-batch Admin plan. Public companion construction, frontend coding and backend integration remain held.

## Current revision and exports

[Editable v0.2 native document](DumpIt-Admin-B01-A01-06-v0.2.figcraft) · [Numbered six-screen overview](exports/admin-B01-v0.2/B01-A01-A06-overview.png).

| ID | Register screen | Updated primary preview |
|---|---|---|
| A01 / AW-02.01 | Dashboard | [A01](exports/admin-B01-v0.2/A01-dashboard.png) |
| A02 / AW-03.01 | Bookings | [A02](exports/admin-B01-v0.2/A02-bookings.png) |
| A03 / AW-03.02 | Booking details | [A03](exports/admin-B01-v0.2/A03-booking-details.png) |
| A04 / AW-04.01 | Dispatch and assignment | [A04](exports/admin-B01-v0.2/A04-dispatch-assignment.png) |
| A05 / AW-04.02 | Routes and collection monitoring | [A05](exports/admin-B01-v0.2/A05-routes-monitoring.png) |
| A06 / AW-01.01 | Admin access and session recovery | [A06](exports/admin-B01-v0.2/A06-admin-access.png) |

Exactly **11 shipping PNGs** are in `design/exports/admin-B01-v0.2/`: six 1440×900 primaries, the 4480×2032 overview, [Dashboard at 2880×1800](exports/admin-B01-v0.2/A01-dashboard-full-resolution.png), [complete Bookings table at 2272×956](exports/admin-B01-v0.2/A02-bookings-table-full-resolution.png), [Dispatch at 2880×1800](exports/admin-B01-v0.2/A04-dispatch-full-resolution.png), and [representative Dashboard at 1024×900](exports/admin-B01-v0.2/A01-dashboard-1024.png). State duplicates were not exported. All six native 1366 and 1024 studies and the existing states/dialogs remain editable in the document. The overview uses the actual primary PNGs; it does not replace their editable source frames.

## Observed differences and focused changes

Opened the original 1672×941 [approved reference](references/Dumpiit%20Waste%20Services%20Dashboard.png) and the six full-size v0.1 screens. The reference's sidebar boundary appears around 278px, header around 74px and content gutter around 32px. These are visual estimates, not exact source measurements. Its sidebar-to-canvas ratio is already close to B01's 240/1440 ratio, so the shell did not need rebuilding. The material differences were weaker numeric hierarchy, inconsistent alignment of secondary sidebar labels, looser data rows and a fragmented assigned-stop treatment.

The following B01 values are measured from the native source, rather than estimated from the reference:

| Area | v0.1 observation | v0.2 correction |
|---|---|---|
| KPI hierarchy | 28/36 Semibold values, 116px master height, five metrics | 40/48 Bold values, 128px height, six operational metrics; consistent 16px card padding and gaps |
| Purpose headings | 28/36 Semibold | 32/40 Bold; 72px heading/date region |
| Page rhythm | 24px between sections | 20px; the existing 32px content gutters remain |
| Navigation/search | Secondary module labels centred; smaller search copy | Left-aligned labels under consistent groups; 16/24 search copy in a 560px field |
| Data density | 88px rows; payment labels mixed with amounts | 72px rows, separate status/amount lines, 44px header; readable 14/20 primary and 12/18 metadata |
| A03 grouping | Looser service/price groups | 20px panel padding and 12px internal gaps; right-aligned charges and prominent 22/28 Bold total |
| A04 selection | Checkbox alone carried most selection feedback | Subtle charcoal selected surface plus grey outline; selection and resource review panels align |
| A05 assignment | Added collection used a separate tall detail card | One 72px row inside the same rounded, horizontally scrollable route table; existing Open/Up/Down actions retained |

The 240px sidebar, 72px narrow rail, 64px header, 12px panel radii, 8px control radii and 40px control height remain. Segoe UI and the existing 29 native B01 component masters are reused. No new design-system generation, decorative charts, coloured logo, gradient or green theme was introduced. Native vector paints were checked and remain grayscale.

**A01:** Scheduled/completed/unassigned/in-progress/original-return/exception values are 5/2/2/1/2/1. The bars still represent the five confirmed collection records, rather than unrelated decorative data. Bin work separates originals ready, originals being washed and temporary retrievals. Driver availability moved into the ready-to-assign group. A compact financial snapshot distinguishes **GH₵82.00 customer payments received** from **GH₵12.00 recorded expenses**. The source dialog lists exactly three matched sample receipts: Adjoa 42 (`PAY-B01-03`), Kwesi 20 (`PAY-B01-04`) and Kojo 20 (`PAY-B01-06`). The expense is synthetic office cleaning supplies, `EXP-B01-01`. Kofi's unspecified historical receipt was not silently totalled. These are selected synthetic records, not actual results, earned revenue, profit or an approved accounting basis. The separate finance-read fixture still gates this panel.

**A02:** The service column now separates Collection from bin/washing detail. Customer/reference and location keep their own columns. Booking confirmation, payment, collection progress and internal assignment remain separate. The nine columns total 1136px; at narrower sizes their text is retained and the existing viewport scrolls horizontally. Search, filters, Clear, Review eligible work and Sort remain aligned. All row actions are retained.

**A03:** The two-column structure is preserved. Service/fulfilment, location/access, accepted price and changes are tighter and clearer. Adjoa's 20 + 15 + 7 = 42 accepted snapshot and version remain. Assign work remains the primary action. Assignment does not create customer confirmation or complete collection, washing or bin return.

**A04:** Selected jobs receive a restrained visible state. Driver and vehicle labels and availability drawers remain distinct; unavailable resources are visibly unavailable. Review and final confirmation retain their resource/authorisation guards and sample capacity check. This remains internal dispatch.

**A05:** Saved stop order and distinct outcomes remain. After assignment all six rows fit the initial 1440/1366/1024-height study viewport. Kofi's Collection completed retains Washing/return outstanding. Ama's return/retrieval and Esi's recorded return remain separate. Adjoa is Not started / Washing booked. The table and dynamic rows share one horizontal scroll region at narrower widths. The map remains a schematic; no live GPS or optimisation was added.

**A06:** The existing 480px restrained form remains centred horizontally, with 14/20 labels and 40px controls. The invalid-code, expired-session, unavailable-access and revoked-access layouts remain clear, with recovery actions. No public Admin registration or coloured branding was added.

## Skills used for this revision

| Exact installed skill | Definition and version | Concrete use |
|---|---|---|
| design-taste-frontend | `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no declared version | Reference-based typography, spacing and alignment only. Its dashboard exclusion was respected; no marketing layout or package defaults were applied. |
| ui-ux-pro-max | `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no declared version | Relevant installed accessibility, table, form, navigation and layout guidance: retain readable columns through scrolling, separate statuses, label resources and preserve recovery/selection feedback. |
| impeccable | `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md`; **4.10.0** | Read layout, polish and craft-floor guidance; compare actual full-size renders, simplify density and grouping, correct observed problems, inspect final exports. No doctor repairs or new-work pipeline was run. |

DESIGN.md and `.impeccable/design.json` remain byte-for-byte unchanged. These measurements describe this focused B01 revision; they do not silently approve new global tokens or resolve existing setup drift.

## Actual checks and corrections in v0.2

**Static inspection:** rendered and inspected all six screens at **1440, 1366 and 1024px**, then opened all 11 actual exported PNGs, including the complete high-resolution table and individual primaries. Checked heading/label hierarchy, column alignment, card balance, spacing, selected states, contrast intent, actions and clipping. Also inspected unavailable/revoked access and partial-data recovery layouts. Narrow tables intentionally show a scroll viewport rather than compressing every column.

The inspection found and corrected these regressions before delivery:

- Paid amounts were hidden after splitting payment status and amount into separate lines. Restored the amount line in all affected table copies.
- The 48px Stop column wrapped the header. Increased it to 56px and rebalanced the outcome column.
- The added route stop sat outside the table's rounded viewport. Reparented the existing dynamic rows into that viewport without replacing their IDs or actions.
- Component synchronisation restored cramped completion/request timestamps. Corrected the instance properties and consistent date/separator spacing in the existing fixture actions.
- The authored search-focus outline was 4px above the moved toolbar. Realigned it around the search control.
- The selected-job surface produced doubled corner edges. Inset it to the existing card boundary and inspected the revised primary and high-resolution Dispatch exports.

**Actual attached FigCraft playback on Windows:** Dashboard → Bookings → Adjoa `COL-B01-03` → Dispatch with her selection retained → Yaw `DRV-007` → vehicle `GA-2418-24` → Review → Confirm → route SPF-01. Observed **6 stops / 3 recorded / 3 remaining**. Up moves Adjoa to stop 5 and Esi to 6 without changing recorded outcomes. The 1024 Bookings fixture displays its authored focus outline; horizontal scrolling reaches payment, collection, assignment and Open actions. Wrong-code recovery remains readable and requesting a new code clears old invalid feedback. The session-expiry fixture opens verification and returns to Dashboard after the sample code. These are prototype fixture clicks, not real authentication or live dispatch.

**Saved-action checks:** [17 retained workflow checks](automation/admin-b01-v02/model-checks.json) and [4 focused new-behaviour checks](automation/admin-b01-v02/new-behaviour-checks.json) pass after saving/reopening. They cover incomplete/unavailable/revoked-resource guards, failed-save recovery, partial assignment, filter/query recovery, route-context recovery, original price/custody/media truth, link destinations, readonly financial sources, finance-read gating, Abena-only/both-job stop numbers and the refined assigned-row Open action. This is simulation/inspection of the saved FigCraft graph. Not every v0.1 playback scenario was replayed in the application during this revision.

**Not run:** implemented browser or native-runtime testing, real tab order/text entry, OS-keyboard, screen-reader or OS-permission tests; real staff authentication, payment/database/provider integration, live maps or financial reconciliation. Authored focus and static contrast intent do not certify those behaviours.

## Preservation and remaining review gate

Reused the installed FigCraft 0.18.1 app attached on port 7979. No reinstall or Codex configuration reset was needed. Saved the new v0.2 native file, reloaded it successfully and confirmed its clean state. [Final evidence](automation/admin-b01-v02/final-evidence.json) records the native and preview hashes, 21 graph results, playback observations and limits. **All 86 preservation comparisons pass:** 64 mobile/reference/asset baseline files, Admin v0.1, its 19 shipping previews, DESIGN.md and its sidecar. All 11 new PNGs carry origin metadata; scan 11 / 0 missing.

**Remaining:** owner visual approval of B01 v0.2. O1–O8, legal/retention/dual-role identity, staff capability/approval scope, configured resource eligibility, accounting basis and final Admin-logo treatment remain unresolved. Sample amounts/dates/return arrangements remain illustrative. A07 onward and public companion construction remain held. No known material clipping or alignment issue remains in the inspected batch; frontend/runtime and assistive-technology behaviour remain untested.

All prototypes approved → all frontends accepted with mock data → backend integration.

## Historical v0.1 review record

The following is the preserved v0.1 build/review evidence. Its measurements, preview count and independent review apply to v0.1, not a new acceptance of v0.2.

21 November2026 · **PENDING OWNER VISUAL APPROVAL. Stop before A07.**

The owner approved the75-primary-screen /14-batch working plan and authorised B01 only in attachment `6a6550ec-4e06-4712-a283-4b391d237f4d/Pasted text.txt`. Customer and Driver acceptance is preserved. This batch is prototype design; it does not approve B01, later Admin batches, public companion construction, coded frontends or integrations.

## Saved batch and previews

[Editable native document](DumpIt-Admin-B01-A01-06-v0.1.figcraft) · [Numbered six-screen overview](exports/admin-B01-v0.1/B01-A01-06-overview.png). The native file was saved and reloaded successfully, with the attached FigCraft connection working. Its primary screens contain native editable text, vectors, frames and component instances. The overview places the six actual exported previews on a FigCraft board with editable headings; it is a review montage, not six replacement raster screens.

| ID | Authoritative register screen | Primary preview |
|---|---|---|
|A01 / AW-02.01|Dashboard|[A01](exports/admin-B01-v0.1/A01-dashboard.png)|
|A02 / AW-03.01|Bookings|[A02](exports/admin-B01-v0.1/A02-bookings.png)|
|A03 / AW-03.02|Booking details|[A03](exports/admin-B01-v0.1/A03-booking-details.png)|
|A04 / AW-04.01|Dispatch and assignment|[A04](exports/admin-B01-v0.1/A04-dispatch-assignment.png)|
|A05 / AW-04.02|Routes and collection monitoring|[A05](exports/admin-B01-v0.1/A05-routes-monitoring.png)|
|A06 / AW-01.01|Admin access and session recovery|[A06](exports/admin-B01-v0.1/A06-admin-access.png)|

There are19 shipping PNGs: six primary screens, one overview, two representative narrower studies and ten essential booking/dispatch/route/access previews. They are under `design/exports/admin-B01-v0.1/`. The native document also contains all six layouts at1366 and1024,29 initial contextual state frames plus two historical/alternate booking states,18 dialog/drawer contexts and a clearly separate synthetic-review launcher. These are additional states/sizes, not new primary screens.

| Supporting evidence | Preview |
|---|---|
|1366 Dashboard;1024 Bookings with authored focus|[1366](exports/admin-B01-v0.1/A01-1366.png), [1024](exports/admin-B01-v0.1/A02-1024-focus.png)|
|Completed pickup with owed bin work; paid service requiring resolution|[Completed](exports/admin-B01-v0.1/A03-completed-bin-work.png), [Resolution](exports/admin-B01-v0.1/A03-paid-service-resolution.png)|
|Incomplete assignment; unavailable vehicle; failed save retaining choices|[Incomplete](exports/admin-B01-v0.1/A04-incomplete.png), [Unavailable](exports/admin-B01-v0.1/A04-vehicle-unavailable.png), [Failure review](exports/admin-B01-v0.1/A04-assignment-failure-review.png)|
|Historical cancellation; alternate partial collection|[Cancelled](exports/admin-B01-v0.1/A02-cancelled.png), [Partial](exports/admin-B01-v0.1/A02-partial.png)|
|Selected-route schematic; full assigned/reordered stop list|[Map](exports/admin-B01-v0.1/A05-map.png), [All stops](exports/admin-B01-v0.1/A05-assigned-stop-list.png)|
|Wrong verification code|[Code error](exports/admin-B01-v0.1/A06-invalid-code.png)|

## Reference and reusable system

Opened the actual1672×941 [approved Admin reference](references/Dumpiit%20Waste%20Services%20Dashboard.png). Its black/charcoal shell, white/grey type, thin borders, modest radii and separated navigation/content informed the result. The reference's invented figures, marketing greeting and decorative dashboard data were not adopted. Admin uses the explicitly authorised temporary monochrome text identifier; no coloured logo or green accent is introduced. Approved mobile assets and styling remain intact.

Observed B01 values:240px sidebar,72px collapsed rail at1024,64px header,32px content gutters,24px section spacing,40px controls,44px table header and88px data rows. Panels use12px radii and controls8px. Segoe UI Regular/Semibold uses28/36 page headings,20/28 sections,14/20 table content and12/18 metadata. The local16px supporting copy uses20px leading; this difference from the earlier16/24 proposal is recorded, not silently made a new global token.

There are29 reusable native components: existing vector icons, primary/secondary/quiet/disabled/loading/focus buttons, field, status, KPI, table header/cell, separator, navigation item, sidebar, rail and top navigation. Loading, empty, error, forms, dialogs and drawers use consistent shared patterns. Filters, alternative bin-work columns and customer sorting keep tables useful. Longer content scrolls within the content region while the shell stays clear. The full route list remains reachable after manual reordering.

## Installed skills actually applied

| Actual installed skill | Location / version | Concrete contribution |
|---|---|---|
|design-taste-frontend|`C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no version declared in that definition|Its applicable reference-based type, spacing and alignment principles supported a consistent neutral hierarchy. Its dashboard exclusion was respected; no website scaffold, decorative hero or package default was imported.|
|ui-ux-pro-max|`C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no version declared in that definition|Desktop information hierarchy, labelled table/form controls, distinguishable payment/booking/work states, readable type at narrower widths, selection feedback, recovery and focus intent. Relevant installed accessibility/table/form/navigation guidance was read.|
|impeccable|`C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md`;4.10.0|Operate/craft-floor restraint; actual render critique and focused corrections; independent finish reviewer and ordinary-extension documenter. Existing DESIGN.md and its sidecar were preserved rather than repaired.|

[Observed system evidence](automation/admin-b01/system-evidence.md) records source measurements and local differences. It does not canonise proposed tokens or repair pre-existing setup drift.

## Fixtures and business truth

The primary day is15 February2027 in **Community Spintex / Subarea Baatsona**. Five confirmed collections comprise two completed, one in progress and two unassigned/not started. A separately paid GH₵20.00 service-resolution record is not a confirmed collection or assignment candidate. The confirmed-collection counter opens exactly the five collection records; other source queues retain the relevant period/status.

Adjoa's illustrative accepted snapshot is20 collection +15 special date +7 washing = **GH₵42.00**, version `SAMPLE-PRICE-01`. Assignment changes only internal allocation: confirmation and accepted price remain, collection stays not started, washing has not taken the bin. Abena's eligible included monthly collection is separate. These rates, dates, resource eligibility and arrangements are synthetic examples, not approved commercial policies.

Kofi's completed collection still has DMP-M02 at the depot with washing/original return owed; DMP-M03 remains at the customer. Pickup media is unavailable after pickup completion. Ama's original return, temporary retrieval and included rubbish remain separate obligations. Recording one outcome does not complete the others or add a second retrieval collection charge.

The assigned route initially has five stops, three recorded and two unfinished. Adding Adjoa produces six stops, three recorded and three unfinished. Manual alternative controls move Adjoa to5 and Esi to6 without changing outcomes. The map uses saved sample addresses and explicitly says **schematic, not live tracking**. A historical14 February cancellation and an alternate partial snapshot are isolated from the primary day's counts.

## Actual checks and corrections

**Static/FigCraft inspection:** opened the six main renders, the actual exported previews and overview; checked hierarchy, alignment, spacing, label wrapping, contrast intent, clipping and representative1366/1024 layouts. Also inspected narrower booking details and dispatch. Corrected the narrow Open column, an overflowing booking-detail action, timestamps, redundant/orphan labels and selected-tab indicators. Fixed the route container's scroll height so the final reordered stop remains reachable. Kept source price/version, per-record context and distinct obligations consistent.

**Actual FigCraft playback on Windows:** Dashboard unassigned queue → correct Adjoa booking → retained eligible selection → company driver/vehicle chooser → review → confirmation → assigned route. Incomplete assignment and unavailable vehicle block the action; a failed save retains selections and retries. Session expiry returns to the permitted route; revoked access is represented. Ctrl+K opens scoped search. Narrow horizontal scrolling reaches the right-hand columns; sorting and bin-work columns work. Manual reorder and map pin → correct delivery record were observed. [Playback evidence17–19](automation/admin-b01/playback/) verifies the final recovery fixes. Prototype entry fields use explicit fixture clicks rather than real text editing or real authentication.

**Saved-action model:**17/17 checks pass in [model-checks.json](automation/admin-b01/model-checks.json), including permission/resource guards, partial bulk outcomes, original price/custody/media truth, metric/source consistency, recovery context and valid B01 destinations. This is inspection/simulation of the saved FigCraft graph, not frontend unit or runtime testing.

The independent [finish review](automation/admin-b01/finish-review.md) found three material graph defects: inert dispatch recovery, Retry clearing search/filter, and Clear filters retaining stale labels. A single focused correction fixed the affected controls. Actual playback was rechecked and the [verdict](automation/admin-b01/finish-verdict.md) scored **all three resolved, disposition ship at that fix-list scope**. This is not owner approval or an assertion of application-runtime readiness.

**Not performed:** implemented browser testing, true browser tab order/form keyboard, screen reader, native Android/iOS runtime, OS keyboard/permissions, real authentication, database/payment/provider integration, live maps/GPS or financial reconciliation. A white focus state is authored; FigCraft Tab did not establish a real tab-order pass. No frontend/backend scaffold was created.

## Preservation, remaining issues and review gate

Reused the installed FigCraft0.18.1 connection attached on7979; no reinstall or configuration reset. The new native file was saved/reopened clean. All64 baseline mobile native/reference/asset hashes match; DESIGN.md and its existing sidecar are preserved. [Final evidence](automation/admin-b01/final-evidence.json) records the new native/preview hashes. All19 PNGs and19 playback captures carry origin metadata; scan38/0 missing.

Open owner policies **O1–O8**, legal/retention/dual-role identity, non-owner staff capability/approval scope, configured eligibility and final Admin-logo treatment remain unresolved. Reassignment review deliberately has no different eligible resource in its sample window and retains the current assignment. Later module destinations are explicit review boundaries; A07–A75 are not designed here. The scope has no remaining known material finding from the reviewed fixes, and still requires **owner visual approval of B01**.

All prototypes approved → all frontends accepted with mock data → backend integration.
