# A01–A03 incumbent-system comparison

26 November 2026. Independent, comparison-only documentation for the first Admin frontend milestone. **The implementation preserves the approved B01 visual system in substance, with bounded functional and responsive adaptations. It is ready to be compared by the owner; this report does not record owner acceptance.** Only three of the 75 planned Admin primaries are coded.

## Authority and method

Owner Option B approval, attachment `5ac025c1-d40d-494c-ab4e-405eef408219/Pasted text.txt`, authorises React/TypeScript A01 Dashboard, A02 Bookings, A03 Booking Details and their necessary reusable foundation with typed synthetic records. The current override at the top of [PRODUCT.md](../../../PRODUCT.md) and the [surface brief](../../../apps/admin/.impeccable/surfaces/src-app-tsx.md) govern this ordinary extension. It establishes no new visual world.

The comparison uses the approved native [B01 v0.2 document](../../../design/DumpIt-Admin-B01-A01-06-v0.2.figcraft), its three PNGs, existing extraction evidence, actual saved browser captures and the current React/TypeScript/CSS source. The native source summary records SHA-256 `2db69ba8f361432036e63e9a43aaf2887ddd1fe82b9c16a952b2e3bfa9586e1a`. The implementation handoff records native heading nodes 524, 605 and 686 as 32/40 Bold; the actual source value takes precedence over older proposed 28px prose.

The relevant incumbent guidance is the **Admin-specific** section beginning at [DESIGN.md:442](../../../DESIGN.md:442). Earlier mobile Poppins, green success and mobile-size frontmatter are preserved mobile guidance. They are not Admin tokens. Impeccable 4.10.0 at `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md` and its `reference/document.md` informed this comparison. No global DESIGN.md or `.impeccable/design.json` refresh, overwrite or drift repair was performed.

This pass read source and viewed saved images. It did not start a browser/server, retry FigCraft playback, run a detector or rerun tests. The separate finish review and the implementation's recorded test evidence remain separate from this document.

## Source-to-code comparison

| Area | Incumbent reference and coded result |
|---|---|
| Neutral palette | [styles.css](../../../apps/admin/src/styles.css) uses canvas `#080808`, sidebar `#141414`, surface `#111111`, raised `#202020`, white `#F5F5F5`, secondary `#B8B8B8`, muted `#969696`, panel borders `#424242` and field borders `#737373`. These preserve the actual B01 flat black/charcoal/white/grey appearance. The older planning proposals `#121212`/`#1C1C1C` are not used to recolour the approved source. No green Admin theme appears in the inspected code or captures. |
| Typography | One `Segoe UI, system-ui, sans-serif` family; desktop page heading 32/40, weight 700; section 20/28, weight 600; body/navigation/table 14px with 20px table text; supporting text 12/18. KPI values use 40/48 Bold as seen in the source composition. Currency and table values use tabular numerals where supported. The images show ordinary browser/native rasterisation differences; exact pixel identity is not claimed. |
| Shell and rhythm | Desktop 240px fixed sidebar, 64px topbar and 32px main gutters reproduce the B01 alignment. Controls have 40px minimum height and 8px corners; panels/dialogs have 12px corners with restrained outlines. Card interiors use 20px. The six-metric strip, broad left Dashboard column, narrower right column and aligned detail panels remain recognisable. |
| A01 | [Dashboard.tsx](../../../apps/admin/src/pages/Dashboard.tsx) preserves six metrics, Collection progress, Bin obligations, Ready to assign and Financial snapshot. The source scenario remains 5 scheduled, 2 complete, 2 unassigned, 1 in progress, 2 original returns and 1 exception. The sample cash/expense display remains GH₵82.00/GH₵12.00 with accounting basis explicitly unconfigured. |
| A02 | [Bookings.tsx](../../../apps/admin/src/pages/Bookings.tsx) retains the search/filter/eligible-work/sort toolbar, nine-column table, alternating neutral rows, six sample records and separate Booking, Payment, Collection and Assignment columns. Header height is at least 44px; record rows grow when text wraps instead of clipping references to a fixed source height. |
| A03 | [BookingDetails.tsx](../../../apps/admin/src/pages/BookingDetails.tsx) retains identity/status, Service/Payment/History, Service and fulfilment, Customer and location, Changes and Accepted price. Adjoa's sample snapshot remains 20 + 15 + 7 = GH₵42.00, with DMP-M04 requested/not taken, temporary replacement not selected and the original return shown independently. |
| Copy and states | Purpose headings, labels, statuses, prices, dates and recovery actions carry the interface. No promotional introductions, decorative artwork or generic subtitles were added. Existing date/area/update metadata is operational context. Explicit “Unavailable”, “sample” and “mock” labels explain real milestone boundaries. |
| Shared records | [domain contracts](../../../packages/domain/src/index.ts), [fixtures](../../../apps/admin/src/data/fixtures.ts) and selectors support one coherent booking source. Integer pesewas format as GH₵ with two decimals; area formatting remains Spintex / Baatsona. Payment received does not imply confirmed collection or assignment eligibility. Collection completion leaves washing/return independent; completed-job media text is explicitly a mock deletion state. |

## Deliberate adaptations and visible differences

These are observations of the coded milestone, not additional owner-approved policies.

- **Future modules are visibly unavailable.** [Layout.tsx](../../../apps/admin/src/components/Layout.tsx) keeps the planned grouped sidebar, including Inventory & fuel, while only Dashboard and Bookings are navigable. Other modules and dispatch/change/cancellation actions are disabled and labelled. This necessarily differs from the static source's apparently enabled actions. The sidebar scrolls independently above the account footer; the 1440px image does not show every lower group simultaneously.
- **Search is scoped to bookings.** The topbar says “Search bookings…” and submits to A02 rather than promising unimplemented customer/driver search. A local “Mock workspace” label and account preview controls make the synthetic session/permission demonstrations explicit. No real staff authority is created.
- **A03 has a real Back control.** The added Back row moves the source heading/panels downward. List-origin navigation uses actual history Back; the recorded source query preserves filters, sort, selection and horizontal table position, with a list fallback for direct-entry details. This is a functional extension rather than an attempt to preserve a nonfunctional source coordinate.
- **Narrow layouts reflow.** At 1366px the six-metric strip is retained with tighter gaps. At 1024px the sidebar becomes a 72px labelled-accessible icon rail and metrics become two rows of three. Below 900px content columns stack; below 768px navigation becomes a 240px drawer and page gutters reduce to 16px. The 390px fallback has two metric columns, stacked detail label/value groups and wrapped toolbars. Page headings reduce to 26px there. These are web fallback adaptations, not mobile-app implementation.
- **Tables retain comparison structure.** The table has a 1040px minimum width inside its own scroll region. Below 1280px its Open action column is pinned. The final scoped correction adds an attached one-pixel neutral divider on that column, using a pseudo-element to remain visible with collapsed sticky table borders, and a visible “Scroll horizontally for more columns” cue. The refreshed default 1024/390 captures still show only part of the remaining columns; the divider clarifies the pinned boundary rather than making every column fit. The additional horizontally scrolled captures show complete Collection statuses, including “Completed” and “Not confirmed”, alongside Assignment and Open. Horizontal scrolling remains necessary to inspect the whole record. Wrapped rows make A02 longer at 1366px. The table has not been replaced by decorative cards.
- **Browser states use the same materials.** [ui.tsx](../../../apps/admin/src/components/ui.tsx) supplies semantic buttons, a native HTML dialog, explicit loading status and contained error recovery. Static skeletons, outlined state panels and restrained banners extend the existing system. The small drawer-only separation shadow is an overlay treatment; desktop panels remain flat. White focus rings and a short 120ms control transition exist in code, with reduced-motion overrides.
- **Branding remains provisional.** The plain existing sidebar workspace label is retained, with D/SA compact labels in the rail. No new logo asset, recoloured official artwork, reconstructed decorative wordmark or final Admin-logo policy is established.

## Visible evidence reviewed

The approved comparisons are [A01](../../../design/exports/admin-b01-v0.2/A01-dashboard.png), [A02](../../../design/exports/admin-b01-v0.2/A02-bookings.png) and [A03](../../../design/exports/admin-b01-v0.2/A03-booking-details.png). All twelve saved coded primary captures below were opened for this pass.

| Screen | Desktop 1440 | Desktop 1366 | Tablet 1024 | Fallback 390 |
|---|---|---|---|---|
| A01 | [PNG](A01-1440.png) | [PNG](A01-1366.png) | [PNG](A01-1024.png) | [PNG](A01-390.png) |
| A02 | [PNG](A02-1440.png) | [PNG](A02-1366.png) | [PNG](A02-1024.png) | [PNG](A02-390.png) |
| A03 | [PNG](A03-1440.png) | [PNG](A03-1366.png) | [PNG](A03-1024.png) | [PNG](A03-390.png) |

Also viewed: [drawer](navigation-drawer-390.png), [loading](A02-loading.png), [empty search](A02-empty.png), [refresh failure retaining rows](A02-refresh-error.png), [session expiry](session-expired.png), [permission denial](permission-denied.png), [render failure](render-error.png) and [Payment tab](A03-payment.png). These images establish the visible composition of recorded states; source establishes their intended handlers. This comparison does not independently certify runtime behaviour, screen-reader operation, accessibility compliance, security or provider effects.

Final comparison refresh re-read the current narrow-table CSS and reopened the corrected [default 1024](A02-1024.png), [default 390](A02-390.png), [scrolled statuses 1024](A02-statuses-1024.png) and [scrolled statuses 390](A02-statuses-390.png) evidence. The saved captures begin at the document top; the latter two show horizontal table movement, not a different record set. They visibly substantiate the neutral separation/cue correction and the availability of full Collection status text after scrolling. Initial partial-column visibility remains an intentional limitation of the bounded table viewport.

The implementation handoff reports complete browser **12/12**, final focused checks **4/4** and unit/component **11/11** passing. Those are the parent implementation's verification results, not reruns by this comparison documenter. No browser, test, source or design-system changes were made during this final refresh; only this report was updated.

## Disposition and preserved limits

**Comparison verdict: consistent extension of the approved Admin system, suitable for owner review with the adaptations above disclosed.** No palette, font-family or decorative redesign was found in the inspected A01–A03 source/captures. Native design originals, exports, assets and the global design records were not edited by this pass.

The full Admin FigCraft assembly remains **BLOCKED/unaccepted**, including its historical unresolved integration findings. This three-screen comparison does not relabel that audit, resolve cross-batch journeys, assert acceptance of all 75 designs or authorise A04 onward. Unsaved B08 work remains outside this pass.

Owner acceptance of the coded milestone is pending. O1–O8, staff/dual-role/approval authority, accounting/opening basis, legal/identity/retention and final Admin-logo policies remain unresolved. Backend, real auth/payments, database/migrations, providers, deployment, paid infrastructure, mobile/public frontend and later Admin implementation remain held. Stop after this milestone for owner review.
