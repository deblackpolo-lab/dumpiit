# Admin B01 — observed system evidence

21 November 2026. This is an ordinary-extension evidence comparison for A01–A06 and their batch-local components, states and overlays. It records the finished static FigCraft artifact against the incumbent **Super Admin web foundation — owner reference, proposed tokens** appendix in `DESIGN.md`. It does not replace the visual world, approve the batch, create new system policy or refresh global tokens.

The B01 brief records the limited authorisation to build these six screens. The older planning-only status text in `PRODUCT.md` and `DESIGN.md` was read and preserved. Owner visual approval of B01 remains pending. No A07 onward design, frontend or provider work is established by this pass.

## Sources and review method

- Incumbent context: root `DESIGN.md` Admin appendix, `PRODUCT.md`, and `design/briefs/Admin-B01.md`.
- Editable artifact: `design/DumpIt-Admin-B01-A01-06-v0.1.figcraft`.
- Native snapshot inspected directly: `design/automation/admin-b01/saved.json`. Node numbers below identify this snapshot, rather than inferred CSS or measurements from the PNGs.
- Approved appearance reference opened: `design/references/Dumpiit Waste Services Dashboard.png`.
- Export directory inventoried: `design/exports/admin-B01-v0.1/`, containing **19 PNGs**: six main screens, two narrower-layout examples, ten essential state/overlay examples, and one numbered overview.
- Actual exports opened for visual comparison: `A01-dashboard.png`, `A02-bookings.png`, `A03-booking-details.png`, `A04-dispatch-assignment.png`, `A05-routes-monitoring.png`, `A06-admin-access.png`, `A01-1366.png`, `A02-1024-focus.png`, `A04-assignment-failure-review.png`, `A06-invalid-code.png`, and `B01-A01-06-overview.png`. The other eight exports were inventoried, not visually certified by this documenter pass.

The six main snapshot frames are nodes **161, 163, 165, 167, 169 and 171**, each **1440×900**, labelled A01–A06 with `dumpit.primary=true`. The snapshot has separate Components, Desktop, Required states, 1366 and 1024 layouts, Dialogs and drawers, and Review and overview pages. The overview explicitly says **Pending owner visual approval · Synthetic data**.

These are native document/source and rendered-image checks. No browser/computed-style, application runtime, device, keyboard, screen-reader, authentication, provider, map-service or backend test was run. This pass did not run FigCraft playback; it does not adopt another pass's playback result as its own.

## Comparison with the incumbent Admin foundation

| Area | Native B01 evidence | Comparison / limit |
|---|---|---|
| Visual language | Black content background, charcoal sidebar/panels, grey active navigation, white primary actions; monochrome outline icons. All scanned node fill/stroke RGB values are neutral. | Preserves the reference's monochrome operating-console character and the owner's no-green direction. The reference's shading is not reproduced as a theme. |
| Canvas and surfaces | Main-frame fill `#080808`; sidebar `#141414`; panels `#121212`; raised areas `#1C1C1C`; active navigation `#3D3D3D`. | Matches the corresponding proposed Admin values. These are observed batch-local literals, not a new global token file. |
| Text and boundaries | Recurring text/paint values include `#F5F5F5`, `#B8B8B8`, `#969696`; dividers `#303030`; operable boundaries `#737373`. | Matches the proposed neutral roles. Border and text readings are static evidence, not a complete contrast/accessibility certification. |
| Chart tones | Collection comparison uses `#F5F5F5`, `#B8B8B8` and `#8F8F8F`, with visible status names and numeric counts. | Matches the proposed comparison palette. The chart shows a selected-day comparison, not invented history or overlapping washing/return categories in a doughnut. |
| Type family and weight | All inspected snapshot text styles use **Segoe UI**, **Regular** or **Semibold**. | Matches the one-family Admin direction; mobile Poppins remains outside this artifact. The raster reference's original font remains unidentified. |
| Core type ramp | Page/KPI **28/36**, section **20/28**, dense data/control **14/20**, metadata **12/18**. Examples: node524 `Dashboard` 28/36 Semibold; node147 KPI `5` 28/36 Semibold; nodes257/262 overlay headings 20/28 Semibold; node130 button14/20 Semibold; node144 status12/18 Semibold. | Confirms the requested core ramp from actual native styles. It does not imply every text node belongs to only these four roles; local additions are recorded below. |
| Shell | Component335 sidebar **240px**; component403 rail **72px**; component436 top navigation **64px** high. Main A01 instance447 points to component335. | Matches the proposed desktop and 1024 rail dimensions. The opened1366 export retains the expanded sidebar; the1024 export uses the labelled rail. |
| Gutters and section rhythm | A01 content viewport node521 begins at **x272,y96**: 240px sidebar+32px left gutter and64px header+32px upper clearance. Width1136 leaves32px at right. Page-content node522 has **24px** vertical gap. Header436 has32px horizontal padding. | Confirms32px page gutters and24px section spacing. This is a deliberate fixed prototype layout, not verified CSS responsiveness. |
| Controls | Primary/secondary/quiet/disabled/focus/loading button masters129–139 and field141 are **40px** high. Button padding10px vertical/16px horizontal; field padding10px vertical/12px horizontal. | Matches the standard desktop proposal. No claim that every40px control satisfies a44px tablet hit-area intent. |
| Table geometry | Header master148 is **44px** high; cell master150 is **88px** high with12px padding and4px internal gap. The actual A02 header3554 is44px; rows3573/3601/3629/3657/3685/3713 are all **88px**. | The proposal allowed48px minimum rows to grow for wrapped information. B01's88px rows accommodate service/status/reference lines;88px is a local density choice, not a mandated minimum for future tables. |
| Corners | KPI master145 has **12px** radii; button129 and field141 have **8px** radii. Panels in the opened main screens use the same restrained rounded language. | Matches the proposed12px panels/8px controls. No oversized pill/card motif was introduced. |
| Depth | Direct node paints are solid or image fills; no native node effects were present in the inspected snapshot. Six image fills are used for the overview's screen images. | Flat tonal separation and borders carry the interface; no node gradient/glow/decorative-shadow treatment was found. Raster images were compared visually, rather than treated as token sources. |
| Numeric presentation | Sampled text nodes carry `features.tnum=true`; native amounts use **GH₵** and two decimals, including20.00,15.00,7.00 and42.00. | The Adjoa accepted-price snapshot is visibly itemised20+15+7=42. Right-aligned financial columns from the foundation are not established by these key/value rows: sampled amount nodes3815/3818/3821/3825 have no explicit `align_h` override and share a value-column start. Do not claim universal right alignment. |

## Existing common components

The snapshot contains **29 native reusable components**, including **13 outline icon masters**. The inspected masters are present as editable components; this is not an assertion that a coded component library exists.

| Native components | Evidence / visible use |
|---|---|
| `B01/Button/primary`, `/secondary`, `/quiet`, `/disabled`, `/focus`, `/loading` | Nodes129–139. White/dark primary, outlined charcoal secondary and quiet action vocabulary recur in A02–A06 and the assignment-review export. Labels are exposed as native text properties. |
| `B01/field`, `B01/status` | Nodes141/143. Field40px with8px corners; status126×28. A04 has visible Company driver/Company vehicle labels, A06 Staff email address/Verification code labels. |
| `B01/KPI`, `B01/Table header`, `B01/Table cell`, `B01/Separator` | Nodes145/148/150/153. KPI214×116,20px padding and8px internal gap; table primitives establish the multiline row pattern. |
| `B01/Nav item`, `B01/Sidebar`, `B01/Navigation rail`, `B01/Top navigation` | Nodes154/335/403/436. Nav item208×40; expanded shell, narrow labelled rail and shared header are native components rather than six independent shell redraws. |
| `B01/Icon/*` | Home, calendar, stack, user, bell, back, forward, shield, check, alert, close, pin and chevron. Native paths retain a consistent outline character. Exact local icon differences are listed below. |

No global native style or document-colour library was populated (`styles` and `document_colors` are empty). The recurring values above are therefore described as observed component/source values; this file does not invent a named token binding that is absent from the snapshot.

## Visible task and state evidence

The reference supplied appearance, not operational truth. Its greeting, large business statistics, revenue/profit totals and historic graphs were not copied. The opened A01 uses the purpose heading **Dashboard**, five selected-day collection counts and separate bin obligations. It displays5 confirmed collections,2 completed,2 unassigned and1 in progress; original returns owed2 remain a separate count. A source-bookings action accompanies the comparison.

A02 keeps booking, payment, collection and internal assignment in distinct columns. Its paid service-resolution row says Needs resolution / Not confirmed / Not eligible, rather than increasing the confirmed-collection count. A03 keeps Confirmed, Not started and Unassigned distinct; its accepted sample price remains42.00, with washing, original return and pickup-media status separately visible. A04 reviews one selected job with a company driver and vehicle; its assignment-failure overlay says the selection is retained. These visible records support the B01 brief's operational distinction; they do not prove backend enforcement.

A05 shows the route after assignment as6 stops /3 recorded /3 remaining and retains **Collection completed · Washing/return outstanding** for Kofi. The lower stop content extends beyond the first900px viewport. This is represented by the native vertical scroll region, not a claim that every stop is visible in the PNG. A06 uses a small centred task form rather than the authenticated sidebar shell. Its invalid-code export preserves the entered code and offers another code/email path with explicit failure copy; it does not establish real staff authorisation.

At1024, A02 table viewport4848 is **888px** wide with `overflow=horizontal`; the table's full column set extends inside that bounded region. The opened PNG clips the right-hand columns at the viewport edge. Native overflow metadata supports the intended table viewport, but the PNG alone does not demonstrate scrollbar discoverability, keyboard access or preserved horizontal position. The authored search focus frame7106 is364×44 with a2px inside stroke around a40px field. Main content viewport521 has `overflow=vertical` and `clip=true`.

## Installed guidance and decisions

| Exact installed skill | Version / applicable scope | Decisions supported by the observed B01 artifact and this evidence pass |
|---|---|---|
| `design-taste-frontend` — `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md` | **No declared version.** The definition explicitly excludes dashboards, data tables and multi-step product UI. Only its general brief/reference-first, preservation, typography, alignment and consistent-shape guidance is applicable here. | Preserve the supplied monochrome visual authority and existing assets; compare the actual result rather than impose landing-page defaults. No package, hero, marketing typography, animation/density preset or new visual world was imported from it. |
| `ui-ux-pro-max` — `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md` | **No declared version.** Read the actual skill and relevant static `references/quick-reference.md` guidance for accessibility/focus, layout, labelled/recoverable forms, navigation and charts/data. | Check readable hierarchy, labelled fields, explicit recovery copy, distinct semantic statuses and direct chart labels. Preserve a bounded operational table on a narrower canvas rather than shrink its type. These are guidance comparisons, not a fabricated database-search match or runtime accessibility pass. Owner rules control over generic coloured danger/success or mobile-only defaults. |
| `impeccable` — `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md` | **v4.10.0.** Read shipped `agents/impeccable_documenter.toml`, full `reference/document.md` and `reference/operate.md`. The shipped documenter definition was available; no degraded-role substitution was needed. | Operate-mode precision supports one sans family, familiar shell/tables, restrained neutral layering and task states. Document actual native values and visual output. Its ordinary-extension rule preserves the incumbent system and reports drift without repairing it. |

Impeccable context was loaded once for the B01 brief. Existing global setup drift was left intact. No doctor, new-world roll, global document refresh, frontend detector or HTML/browser substitute was used by this pass.

## Local differences and remaining review limits

These are observations for B01 review, not global replacements or values added to make a finding disappear.

- **Type additions:** the core ramp matches, but the snapshot also contains16/20 Regular text,16/24 text, a24/32 Semibold text identifier,24/28 variants and14/18 variants. For example node3748 empty-state copy and node3925 route summary use16/20. The incumbent body proposal is16/24. These tighter/local roles were not promoted into `DESIGN.md`.
- **Icons:** icon components are24×24, while the foundation proposed a20px visual size. Inherited vector strokes use near-white `#F6F6F6` (examples11/14/17), rather than the proposed `#F5F5F5` text token. This remains neutral inherited artwork, not a second accent or newly approved token.
- **Focus:** master137 has a white2px **inside** stroke. Authored field-focus geometry supplies a larger outer frame in the1024 example, but the full proposed2px ring plus2px offset is not uniformly established. Live focus order, visibility, containment and return remain frontend checks.
- **Presentation-only greys:** `#252525` belongs to overview frame8951; `#262626` occurs on review-scenarios frame7107. They are authoring/review surfaces, not evidence for another operational panel token. Page backgrounds are also authoring surfaces.
- **Responsive coverage:** opened evidence covers1440,1366 and1024. No768/390 render or200% browser-zoom result was reviewed. The native table overflow declaration does not certify touch/keyboard scrolling or a discoverable scroll cue.
- **Semantics and behaviour:** the component library demonstrates static default/focus/loading/disabled vocabulary and the exports demonstrate selected error alternatives. It does not prove hover/active behaviour, native HTML field semantics, real focus/error announcements, screen-reader tables, enforceable permissions, repeat-safe saving or retained state after a real network failure.
- **Branding:** the opened shell uses a plain monochrome **Dumpiit** text identifier. The B01 brief expressly records this provisional treatment. It is not the official mobile logo, a redrawn facsimile, or a final resolution of the wider Admin-logo question.
- **Acceptance and policy:** owner approval is still owed for B01. O1–O8, staff-capability scope and legal/identity/retention questions remain unresolved. No monetary, renewal, return or accounting policy was inferred from synthetic records.

## Preservation record

Only this evidence file was written by this pass. Root `DESIGN.md`, `.impeccable/design.json`, `PRODUCT.md`, the native artifact and mobile/assets were not edited. The existing mobile frontmatter and sidecar drift were preserved without repair.

Source fingerprints at inspection:

| File | SHA-256 |
|---|---|
| `DESIGN.md` | `5d29a88d99ab601bec02a8c66ab29303cee656d7ff4b5446febfdbc6ef9fa08f` |
| `.impeccable/design.json` | `394cec5e580123a142af7bb74b4d9414278a117b83717b80c73f32ca93f69fd4` |
| `design/DumpIt-Admin-B01-A01-06-v0.1.figcraft` | `9854746378a191a6b74a5ea21807deac86749802fd29cdb91cfedb47e0af243f` |
| `design/automation/admin-b01/saved.json` | `66d4f7b23f9b5ee1d5af10bb3b917c5c43a1b9339086868877b8fd5b7b6d9bd0` |

The first two fingerprints were checked again after the evidence write and remained unchanged. During this pass, the batch finisher corrected three graph-recovery defects and completed the final save/reopen; no visual/system values changed. The artifact/snapshot fingerprints above were independently reread after that final save. The core type/component/layout claims were rechecked in the settled snapshot. Save/reopen and playback execution belong to the batch's separate evidence; this documenter pass does not claim to have performed them.
