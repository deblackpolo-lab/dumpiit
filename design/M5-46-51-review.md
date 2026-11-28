# Driver M5 — 46–51 · current v0.2 review

20 November2026. **The owner approved Driver46–51 v0.2 visual direction** and authorised exactly52–57 plus DR-09/10/15 handover sheets. This is FigCraft prototype approval, not native-device or backend acceptance. The new batch is [52–57 v0.1](DumpIt-mobile-M5-52-57-v0.1.figcraft), pending owner visual approval; stop57.58–60, Admin, public web, coded frontends and backend remain held. Shared/Customer01–45 stays accepted;60 main mobile screens and22 sheet families remain unchanged. Prior correction records below are historical. See [owner acceptance](../docs/DumpIt-Driver-M5-46-51-Owner-Acceptance.md) and [new batch review](M5-52-57-review.md).

## Current editable file and previews

[DumpIt-mobile-M5-46-51-v0.2.figcraft](DumpIt-mobile-M5-46-51-v0.2.figcraft) · [numbered six-screen overview](exports/mobile-M5-46-51-v0.2/M5-46-51-six-screen-overview.png).

|Screen ID|Purpose|Editable primary root|Updated preview|
|---|---|---:|---|
|46 / DR-01|Today|45963|[46](exports/mobile-M5-46-51-v0.2/46-primary.png)|
|47 / DR-02|Assigned jobs|45975|[47](exports/mobile-M5-46-51-v0.2/47-primary.png)|
|48 / DR-03|Assigned route|45987|[48](exports/mobile-M5-46-51-v0.2/48-primary.png)|
|49 / DR-04|Job details|46005|[49](exports/mobile-M5-46-51-v0.2/49-primary.png)|
|50 / DR-06|Identify bin|46023|[50](exports/mobile-M5-46-51-v0.2/50-primary.png)|
|51 / DR-08|Collection checklist|46041|[51](exports/mobile-M5-46-51-v0.2/51-primary.png)|

**100 native FigCraft PNG exports:** six mains,46 state previews,24 size studies,15 contextual sheets, four overview boards and five full-content previews. [Export index with dimensions, roots and hashes](automation/mobile-m5-46-51-v02/export-index.json). New scanning/manual-confirmation variants and bin-exception sheets are supporting states/actions, not new main screens or an expansion of the22-family register.

Requested focused evidence:

- [Compact Assigned Jobs list, all five stops](exports/mobile-M5-46-51-v0.2/focused/47-compact-list-full.png).
- [Complete Job Details](exports/mobile-M5-46-51-v0.2/focused/49-job-details-full.png).
- [Correct QR identity](exports/mobile-M5-46-51-v0.2/state/50-matched.png), [manual confirmation](exports/mobile-M5-46-51-v0.2/state/50-manual-confirmed.png), [incorrect bin](exports/mobile-M5-46-51-v0.2/state/50-wrong-bin.png), [simulated scanning](exports/mobile-M5-46-51-v0.2/state/50-scanning.png).
- [Complete checklist content with both bins and controls](exports/mobile-M5-46-51-v0.2/focused/51-checklist-both-bins-full.png), [both bins emptied, handover still pending](exports/mobile-M5-46-51-v0.2/focused/51-all-recorded-full.png), [partial collection](exports/mobile-M5-46-51-v0.2/focused/51-partial-full.png).
- [Compact/enlarged overview](exports/mobile-M5-46-51-v0.2/focused/M5-compact-enlarged-overview.png), [enlarged overview](exports/mobile-M5-46-51-v0.2/focused/M5-enlarged-overview.png), [Android study](exports/mobile-M5-46-51-v0.2/focused/M5-android-overview.png).

Full-content previews expand the canvas to expose every scroll item; they are not the initial phone viewport. [Actual compact/enlarged scrolled playback](automation/mobile-m5-46-51-v02/playback/41-compact-enlarged-second-bin-footer-clear.jpg) shows the entire M03 card and its controls above Save Progress.

## Exact corrections and observed refinements

**46:** Kept the dashboard structure and five assigned/three remaining/two completed fixture. The remaining work is one collection, one delivery, one original return and one temporary retrieval; return and retrieval share Ama's assigned stop. Needs Attention now names Ama and opens RET-FEB-02 at22 Baatsona Road. Vehicle information remains accessible. Removed the redundant second no-work sentence. Saving collection progress does not change these authoritative stop counts.

**47:** Replaced each nested Open stop action with one whole-entry interactive target. Standard stop entries are194 logical units high, previously330; the normal viewport shows two complete stops and part of the third. Retained order, customer, service, address, time/status and bin/washing requirements. Kept the shared Spintex / Baatsona context. The first render exposed an awkward trailing Assigned line; address and time/status now occupy deliberate separate lines, and completed rows avoid repeating Completed. Targets and text were not shrunk to achieve density.

**48:** Retained the numbered illustrative route and selected-marker ring. Shortened the map from280 to240 units, placed View list beside the area context, tightened selected-stop spacing and placed the selected address above the fixed Navigate action. The fixed action remains separated from the scroll region. Route/list/Job Details Back paths retain the intended stop. Google Maps and browser alternatives use its assigned address; there is no live GPS, tracking, matching or optimisation.

**49:** Inspected the complete v0.1 export before editing. Its waste category, quantity, IDs, special/access instructions, media and vehicle details already existed. Moved collection requirements before the location group and replaced the oversized requirements panel with tighter plain grouping. DMP-M02 explicitly says Medium / Empty onsite / Take for washing later; DMP-M03 says Medium / Empty onsite / Leave at premises. Temporary replacement remains Not selected. Preserved address, landmark, access, contact and optional photo. Route/Navigate share a row; contact remains reachable. Removed collection notes only where they repeated the requirements already shown; distinct return/delivery/completed notes remain. Arrival leads to Arrived / Start collection, then Continue collection after work starts.

**50:** Added a separate650ms simulated Scanning state and a distinct Manual ID confirmed result. Ready, correct, incorrect, unknown, duplicate, camera-denied, unavailable and manual states remain different. Confirming a matching scan/manual result identifies that assigned bin only. Emptying requires a later explicit action. The chosen bin's checklist action targets that bin's ID, including identifying M03 before M02. Wrong/unknown/duplicate paths cannot substitute an unrelated bin or add quantity. One Scan bin action and a separate manual fallback avoid duplicate scanning controls. Input taps load deterministic synthetic values; no OS keyboard or real scanner is claimed.

**51:** Replaced ambiguous serviced/recorded counters with **bins identified** and **bins emptied**. Each bin has its own status, custody requirement,48-unit More-actions target and one next-step action: Identify bin, then Confirm emptied onsite. A confirmed emptied bin shows its status without repeating the same action. M02 retains Washing handover pending; M03 retains Leave at premises. Recording M02 does not alter M03.

Per-bin exceptions support missing, incorrect, partial collection, quantity mismatch, unsafe/unsupported contents, inability to access, and changed contents. The sheet names the selected assigned ID; a separate confirmation records that bin's exception. The authorised-driver and arrival/start guards apply. The exception path does not grant identity, confirm full emptying, invent a charge or complete work. This is prototype interaction, not an approved production exception-authority or reconciliation policy.

The first exception-sheet render was too tall for compact phones. Its choices now scroll independently while the assigned ID and Cancel remain accessible; actual compact playback reached the lower options. Confirmation copy distinguishes a partial observation from full emptying. Save Progress remains a draft, including a local/unsubmitted offline state. Completion review stays at the existing held52 authoring boundary; washing, bin-taking and temporary handovers are not completed or bypassed.

The v0.1 checklist cut-off was an initial scroll position, not a demonstrated footer-overlap defect. Source geometry and actual scrolled playback establish clearance. v0.2 preserves a clipped vertical scroll region ending16 units above the fixed action. Both bin cards/controls remain reachable at compact375×667, enlarged and compact/enlarged sizes. No controls were reduced to fit one screenshot.

## Skills actually applied in this revision

|Exact skill and installed definition|Version|Concrete use|
|---|---|---|
|`design-taste-frontend` — `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`|No version declared|Used applicable brief/reference, typography, grouping and alignment guidance. Honoured its explicit multi-step-product scope exclusion: no marketing composition, replacement font, web stack or alternate palette was imported.|
|`ui-ux-pro-max` — `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`|No version declared|Applied installed mobile `references/pro-rules.md` and relevant high-priority UX guidance: whole-entry targets,48-unit controls, explicit disabled/selected/outcome states, preserved context, safe-area intent and scroll/fixed-action coexistence. Targeted Python search could not run through the installed Windows Python aliases; no verified database-search result is claimed.|
|`impeccable` — `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md`|**4.10.0**|Ran its installed context launcher once, read `reference/layout.md`, `harden.md`, `polish.md`, `craft-floor.md` and loaded native-platform guidance. Used an independent layout assessment, a bounded rendered correction pass and final verification. Kept the accepted visual world.|

Both approved reference images were opened. Palette, Poppins, black/charcoal surfaces, white/secondary text, rounded corners, restrained borders, relevant coloured bin artwork and Splash-only branding are preserved. Native-specific guidance informs the layout intent; static FigCraft does not demonstrate native control implementation. The code-oriented HTML/CSS detector does not analyse this native binary document; mechanical evidence here is inspection of saved native layout/action properties, not a fabricated web-detector pass.

## Checks performed — separate evidence types

**Saved native/static checks:** [24/24 PASS](automation/mobile-m5-46-51-v02/static-checks.json), rerun after reopening the final native file. Includes assigned-entry/order/filter counts, actionable attention, per-bin requirements, route/address/Back context, arrival/start guards, simulated scanning versus identity/service, M03-first identification, both-bin recording, retained progress, manual confirmation, wrong/unknown/duplicate protection, seven confirmed exception reasons, partial outcomes, offline draft, save retry, permission recovery, all checklist footer geometries, held52 boundary, role guard and valid destination IDs. This is read-only action-AST/layout evaluation, not UI playback or a native test suite.

**Actual FigCraft playback:** [44 JPEG captures](automation/mobile-m5-46-51-v02/playback/). Verified Today → assigned jobs → whole Kofi entry → requirements/location → assigned route → navigation handoff for18 Baatsona Road → arrival confirmation → Start collection → M02 identification → explicit emptying → M03 identification → explicit emptying → Save Progress → Back/reopen with both outcomes retained. The result says Job not completed and retains M02 washing handover pending. The external Maps notice was inspected and cancelled; no real Maps application was opened.

Also played no-work, offline/stale work and retained list context, map-failure Retry, camera-denied manual fallback/disabled empty field/manual confirmation, wrong-bin warning, partial/missing-bin fixture, bin-specific partial exception confirmation/save, compact enlarged-text scrolling, lower exception options and Cancel recovery. Tapping the manual field supplies mock ID data; it is not a real keyboard test. Precheck/transient captures06,28 and34 are excluded from final-state pass evidence.

**Independent final visual verification:** [bounded verdict](automation/mobile-m5-46-51-v02/finish-verdict.md) reports the prior findings resolved in the evidence inspected and no remaining blocker from that pass. [Initial assessment](automation/mobile-m5-46-51-v02/layout-assessment.md). This is readiness for owner review, not owner approval.

**Saved/reopened and preservation:** [reopen check](automation/mobile-m5-46-51-v02/reopen-check.json) returned the actual v0.2 path and dirty=false. The file is45,267,407 bytes, SHA-256 `9d710b6d5633bcbd554880fda8a20a3d70f34695858981a47ff50ac52decdf3d`,63 pages,14 embedded images and816 variables. [Audit](automation/mobile-m5-46-51-v02/final-audit.json) confirms all30 prior native/asset/evidence hashes, every pre-M5 node and all45 Customer primary subtrees unchanged from v0.1; all791 pre-existing variable definitions/defaults, original styles/images and legacy held samples66/97 are unchanged. v0.1 and accepted Customer files were not overwritten. The working installed attached connection on7979 was reused.

**Not run:** Android/iOS device/emulator runtime, actual system safe areas or dynamic-type settings, OS keyboard/IME or system Back, screen-reader traversal, real camera/QR/GPS, sunlight/hardware usability, real Maps/call execution, live authorisation/network sync, backend persistence, provider integration, pricing acceptance or media deletion. Target sizes, labels and safe-area studies are design evidence, not accessibility or platform certification.

## Remaining issues and gate

Owner visual/workflow approval of46–51 remains outstanding. O1–O8, real membership/dual-role and exception/sync authority, legal/retention, office/support configuration, delivery/deposit terms and the inherited minor Customer vehicle-selection issue remain unresolved. Sample assignments/dates are not operating-policy approval. There is no blocker to reviewing this prototype batch identified by the bounded final check.

Do not begin52–60 or later-role work. Delivery remains **all prototypes approved → all frontends accepted with mock data → backend integration**.

---

# Historical Driver M5 — 46–51 · v0.1 review

20 November 2026. **Pending owner visual approval.** The owner accepted Shared/Customer01–45; that decision is recorded in [Customer owner acceptance](../docs/DumpIt-Customer-Owner-Acceptance.md). It does not accept this Driver batch or authorise52–60, Admin, public web construction, frontends or backend. The register remains60 main mobile screens plus22 additional sheet families.

## Files and scope

Editable native document: [DumpIt-mobile-M5-46-51-v0.1.figcraft](DumpIt-mobile-M5-46-51-v0.1.figcraft). This preserves the accepted Customer baseline and adds precisely the six Driver primary frames below. [Numbered overview](exports/mobile-M5-46-51-v0.1/M5-46-51-six-screen-overview.png).

|Number / screen ID|Purpose|Native root|Preview|
|---|---|---:|---|
|46 / DR-01|Today|45963|[46](exports/mobile-M5-46-51-v0.1/46-primary.png)|
|47 / DR-02|Assigned jobs|45975|[47](exports/mobile-M5-46-51-v0.1/47-primary.png)|
|48 / DR-03|Assigned route|45987|[48](exports/mobile-M5-46-51-v0.1/48-primary.png)|
|49 / DR-04|Job details|46005|[49](exports/mobile-M5-46-51-v0.1/49-primary.png)|
|50 / DR-06|Identify bin|46023|[50](exports/mobile-M5-46-51-v0.1/50-primary.png)|
|51 / DR-08|Collection checklist|46041|[51](exports/mobile-M5-46-51-v0.1/51-primary.png)|

There are98 FigCraft PNG exports: six mains,44 state previews,24 phone-size studies,13 contextual sheets, four Customer handoff proof renders, four overview boards and three full-content focused previews. [Machine-readable export index](automation/mobile-m5-46-51/export-index.json) records every path, dimensions, native root and hash. The native review indices make all44 state fixtures and24 size studies reachable. Authoring launchers and wide held-stage boundaries are review material, not additional primary screens.

Useful focused previews: [compact + enlarged](exports/mobile-M5-46-51-v0.1/focused/M5-compact-enlarged-overview.png), [enlarged](exports/mobile-M5-46-51-v0.1/focused/M5-enlarged-overview.png), [Android layout](exports/mobile-M5-46-51-v0.1/focused/M5-android-overview.png), [full Job details](exports/mobile-M5-46-51-v0.1/focused/49-job-details-full.png), [all recorded](exports/mobile-M5-46-51-v0.1/focused/51-all-recorded-full.png), [partial outcomes](exports/mobile-M5-46-51-v0.1/focused/51-partial-full.png). Full-content exports expose the scroll content for inspection; their tall canvas is not the phone viewport.

## Assigned sample context and business boundaries

Synthetic DRV-007/Yaw Owusu, Monday15 February2027, open-bed truck GA-2418-24. Five assigned stops: three remaining, two completed. All use the established Spintex / Baatsona hierarchy; no arbitrary customer browsing. Collection COL-M5-01 belongs to Kofi Owusu at18 Baatsona Road, DMP-M02/M03, two medium bins; DMP-M02 alone has purchased washing, with no temporary replacement. RET-FEB-02 preserves Ama's accepted Customer context at22 Baatsona Road: original DMP-M01 return and TMP-M01 retrieval remain separate obligations. Delivery DEL-M5-01 is Mensah Stores at8 Market Lane. These are mock assignments, not new business policies or paid entitlements.

The map is an editable schematic of internal stop order. Google Maps and browser fallback receive the selected assigned address. No GPS, live tracking or route optimisation is implemented. Driver role choice does not grant authorisation. The explicit review-only authorised fixture passes the existing staff gate; revoked access denies work. Real membership and identity permissions are later implementation obligations.

Bin identification is distinct from recording service. Manual/camera results must match the assigned task. Wrong, unknown and duplicate results cannot add service quantity. A partial example shows **two outcomes recorded, one bin serviced**, with the other assigned bin missing. Save progress is a draft, not collection completion. Offline save explicitly means local/unsubmitted. Drivers cannot set prices. Changed contents, quantity, unsafe load and access issues preserve the automatic-pricing/customer-acceptance requirement. Washing pickup, bin-taking, temporary handover, original return and retrieval remain separate. The next-step action stops at the held52 boundary; return/delivery actions stop at held53/54 boundaries.

## Coverage beyond the six mains

|Frame|State previews|
|---|---|
|46|No work; unavailable; offline/stale; revoked; loading; vehicle unavailable|
|47|Empty; loading; failure; offline/stale; collection filter; bin-movement filter; completed filter|
|48|Loading; failure; location denied; location unavailable; offline/stale|
|49|Washing without temporary bin; no washing; original return; temporary retrieval; delivery; combined stop; completed/media unavailable; assignment removed|
|50|Manual empty; manual entered; matched; wrong; unknown; duplicate; camera denied; scanner failure|
|51|All recorded; partial; incorrect quantity; changed contents; unsafe load; access problem; saved; offline saved; save failure; validation|

DR-05/DR-07 contextual actions cover navigation/fallback, contact, arrival, filter, pickup media, camera/location recovery, wrong/unknown/duplicate identification, recording differences and office-contact availability. No native OS permission prompt is presented as custom app UI. Actual platform prompts remain implementation work.

## Installed skills and resulting decisions

|Exact skill|Installed definition / version|Applied evidence|
|---|---|---|
|design-taste-frontend|`C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no declared version|Read its scope exclusion for multi-step products. Applied only relevant reference-first typography, alignment and spacing; retained accepted Poppins, palette and operational layout. No marketing layout or web stack imported.|
|ui-ux-pro-max|`C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no declared version|Read `references/pro-rules.md`, `quick-reference.md` and mobile guidance. Used large targets, safe-area reserves, purpose-led headings, retained state, explicit feedback and scroll regions above fixed actions. The optional search script could not run through installed Python aliases; no database-search result is claimed.|
|impeccable|`C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md`; **4.0.4** for this task|Read `reference/new-work.md`, `operate.md`, `craft-floor.md`, `harden.md`, `adapt.native.md` and native guidance loaded by context. Preserved the incumbent visual world, simplified task hierarchy, separated outcome meanings, inspected rendered layouts and requested a fresh finish reviewer and documenter.|

The approved local images were opened: `design/references/workouts-style-reference.jpg` and `approved-dumpit-concept.png`. Driver screens inherit black/charcoal, white/legible secondary text, quiet borders, rounded components and meaningful coloured bin imagery. No decorative illustration or repeated wordmark was introduced. Green remains a restrained success accent. Native normal390×844, compact375×667, enlarged and compact/enlarged, and Android412×915 studies reserve system space; enlarged body is20/30, headings32/44, and primary actions64 high. Normal primary actions are56 and icon hit areas at least48.

## Observed issues corrected

- Moved the selected map ring inside its marker to avoid clipping; made scanner corners symmetric.
- Separated “recorded” from “serviced,” including the partial case; made arrival/start/continue/handover labels reflect the current task.
- Preserved the map-selected stop and return destination on Back; retained collection draft outcomes when reopening its assigned job.
- Kept the offline banner across assigned-work views and labelled local saves unsubmitted.
- Disabled empty manual-ID submission, added selected filter checks and removed redundant manual-entry controls in manual states.
- Corrected location recovery to use location-specific copy; office contact no longer points at the customer.
- Kept return-only, retrieval-only and combined-stop requirements distinct, without an invented charge or new paid pickup.
- Recovered simulated save failure through Retry without discarding outcomes.
- Computed header clearance from actual text height; kept long cards in clipped scroll regions above separate action areas. Actual compact/enlarged playback exposed the second bin and its controls above the save footer.
- Moved an authoring launcher away from a held boundary and provided complete state/size review indices.

## Actual verification and limits

**Static/native inspection:** the six mains, compact/enlarged overviews and relevant state/focused exports were inspected for typography, alignment, spacing, contrast, control labels, safe-area intent, clipped content and compact/enlarged layout. The independent reviewer sampled evidence rather than inspecting all98 PNGs. [22/22 read-only native action checks](automation/mobile-m5-46-51/static-checks.json) pass on the saved/reopened document. These evaluate saved action AST and destination existence, not a device runtime. They include44 fixture entries, filters, selected-address retention, arrival/identity/service separation, wrong/unknown/duplicate protection, partial outcome retention, Retry recovery, offline draft semantics, no Customer state/price mutation, held-stage boundaries and automatic Customer handoff.

**Visible FigCraft playback:** exercised authorised staff gate→Today→assigned jobs→route, selected Ama's stop and opened navigation with22 Baatsona Road; dismissed the external-link notice before launching real Maps. Exercised Kofi's arrival confirmation→checklist→identified bin→explicit onsite outcome→partial missing-bin outcome→Save progress→Back/reopen with retained outcomes. Also played no work, offline list, map-failure Retry, location-denied assigned-address navigation, camera-denied manual fallback, and compact/enlarged checklist scrolling. [Playback captures](automation/mobile-m5-46-51/playback/) contain45 JPEGs; `01-interrupted-precheck-map-state.jpg` is an interrupted precheck and is excluded from pass evidence.

**Final Customer handoff:** normal valid-code playback reached illustration/release/drop, green check and empty Home automatically, without tapping Open Home. Home showed no fictional paid plan or booking. A green-check frame was separately recaptured using the player's Previous frame after the normal journey, then again automatically entered Home. Four static/reduced-motion/enlarged alternatives in the M5 copy now also auto-advance while retaining the fallback action. The original accepted Customer file is unchanged.

**Not run:** Android/iOS native runtime or hardware tests; actual dynamic type/safe-area settings; OS keyboard/IME or predictive/system Back; screen-reader traversal; outdoor sunlight testing; live camera/QR or GPS; real Maps launch/phone call; real authorisation, offline persistence/sync, payment, media deletion or any provider/backend integration. Accessible names, focus intent and targets are design properties, not accessibility certification. No product frontend was scaffolded.

## Preservation and remaining decisions

[Preservation audit](automation/mobile-m5-46-51/final-audit.json) checks29 prior native/asset/evidence hashes, all45 Customer primary subtrees,726 original variable definitions/defaults, original styles and14 embedded images. The only changed original nodes in this new M5 copy are the authorised staff workspace link and four static-success timing roots. Accepted Customer v0.3 and all earlier revisions are preserved. The old Driver/Admin sample subtrees66/97 remain unchanged.

O1–O8 remain unresolved. So do legal/retention, real membership and dual-role scope, service coordination, approved office/support contacts, delivery/deposit terms and the inherited minor Customer vehicle-selection issue. Sample assignments, dates, quantities and any inherited sample prices are not approved operating rates or policies. The global Impeccable sidecar was reported stale by context; this design task does not silently repair that project-wide metadata drift.

**Independent finish-review disposition: ship.** [Fresh review](automation/mobile-m5-46-51/finish-review.md) includes persistence, fidelity, ceiling, material fixes and keep sections. No material defects were found in the evidence sampled by the reviewer. The shipped Impeccable4.0.4 reviewer definition was used; no degraded substitution. This is an internal finish verdict, not owner acceptance.

The native document was saved and actually reopened through FigCraft; inspection returned the M5 path, dirty=false,62 pages,14 images and791 variables. [Reopen evidence](automation/mobile-m5-46-51/reopen-check.json). The installed Windows0.18.1 application/CLI are reused in attached mode on7979. Existing windows and Codex settings were preserved; no reinstall or Codex restart was required. The numbered M5 overview is selected in the visible controlled window. The internal inherited document title still reflects the copied Customer source; the actual native file path is M5.

The fresh shipped documenter recorded the [observed M5 system](M5-46-51-observed-system.md) and a scoped link/addendum in [DESIGN.md](../DESIGN.md). It preserved accepted global tokens and Customer guidance, and left the stale global sidecar untouched.

## Approved next-session skill update

The initial `impeccable update` could not manage the legacy `.codex/skills/impeccable` location. The owner authorised updating for next session. The supported global Codex installer was invoked with `--no-hooks`, using the pinned npm4.5.2 launcher; its current release channel supplied **skill4.10.0**, verified in the installed definition at `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md`. The task and both finishing roles had already used4.0.4; no newer skill guidance was applied retroactively.

To retain one active copy, the old4.0.4 folder was moved to `C:/Users/Nana Kwadwo/.codex/skill-backups/impeccable-4.0.4-before-4.10.0-2026-11-20`. All152 backup-file hashes were verified. No old files were deleted and no hook manifests were installed. Codex config last-write time remained19 November, before this update. [Exact update evidence](automation/mobile-m5-46-51/skill-update.json). The active installed version is4.10.0, rather than the4.5.2 mentioned in the earlier availability prompt; the old read locations in the skill-evidence table describe where4.0.4 was read during this task.

Return46–51 for owner visual review. Stop51. Delivery remains **all prototypes approved → all frontends accepted with mock data → backend integration**.
