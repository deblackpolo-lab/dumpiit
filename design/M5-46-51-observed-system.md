# Driver M5 46–51 — observed native design system

Current refinement: v0.2 keeps these accepted visual primitives while updating stop density, per-bin grouping/status/actions, scanning/manual confirmation and scoped exception sheets. See the current [M5 review](M5-46-51-review.md), [v0.2 artifact](DumpIt-mobile-M5-46-51-v0.2.figcraft) and [bounded final verification](automation/mobile-m5-46-51-v02/finish-verdict.md). The observations below record the preserved v0.1 checkpoint; v0.2 is pending owner approval and does not authorise52–60.

20 November 2026 · v0.1 · scoped record from the saved editable artifact.

## Overview

This is an **Operate** extension of the accepted Shared/Customer visual world, not a new identity or an implementation theme. It records the six authorised Driver screens and their supporting states in [DumpIt-mobile-M5-46-51-v0.1.figcraft](DumpIt-mobile-M5-46-51-v0.1.figcraft). The current read-only extraction has 62 pages; the seven M5 pages contain mains, states, size studies, contextual actions, review boundaries, indices and exports. These are different counts. The primary roots are 45963 / Today, 45975 / Assigned jobs, 45987 / Assigned route, 46005 / Job details, 46023 / Identify bin and 46041 / Collection checklist.

The source hierarchy is the saved [native extraction](automation/mobile-m5-46-51/native-current.json), then the [resolved registry](automation/mobile-m5-46-51/model-resolved.json), with [common builder](automation/mobile-m5-46-51/common.mjs) explaining intended reuse. Rendered evidence was opened directly: the [six-screen overview](exports/mobile-M5-46-51-v0.1/M5-46-51-six-screen-overview.png), [compact/enlarged overview](exports/mobile-M5-46-51-v0.1/focused/M5-compact-enlarged-overview.png), [full partial checklist](exports/mobile-M5-46-51-v0.1/focused/51-partial-full.png), [wrong-bin result](exports/mobile-M5-46-51-v0.1/state/50-wrong-bin.png) and [offline saved progress](exports/mobile-M5-46-51-v0.1/state/51-offline-saved.png). The [export index](automation/mobile-m5-46-51/export-index.json) identifies the complete set; this documenter did not independently inspect every export or replay the prototype.

The [M5 direction brief](../docs/DumpIt-Driver-M5-brief.md) remains the task contract. The [batch review](M5-46-51-review.md) records actual checks and fixes; the independent [finish review](automation/mobile-m5-46-51/finish-review.md) has disposition **ship**, permitting presentation for owner review. Driver46–51 still awaits owner visual approval. Shared/Customer01–45 remains accepted. Stop51;52–60, Admin, public web construction, coded frontends and backend remain held.

This record was produced with the installed **impeccable 4.0.4** skill, `C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md`, its shipped `agents/impeccable_documenter.toml` role and `reference/document.md`. It preserves [DESIGN.md](../DESIGN.md) primitives and Customer guidance. No global sidecar refresh, new palette, qualitative-world interview or concept roll applies to this precisely specified extension.

## Colors

The accepted canvas, surface, raised, text, supporting, control-outline, divider and success roles remain authoritative in the root [DESIGN.md](../DESIGN.md). The six primary native trees use the same near-black canvas, charcoal task groups, white reading/action surfaces and readable grey subordinate text. Routine operational statuses and errors are expressed in words; green is not added to decorate scanning, assignment or a saved draft. The relevant coloured Medium-bin raster artwork remains useful identification imagery.

Local material literals are observed without promoting them to global tokens: the Driver navigation fill is #141414, the scanner interior is #151515, the authoring backdrop is #303030, and overlay metadata uses a translucent black scrim. Map roads, route lines and marker rings are functional neutral geometry. None introduces another brand accent or grants a state meaning through colour alone.

**The Readable State Rule.** Assigned, identity checked, emptied onsite, missing, partial, saved locally and not submitted remain readable text distinctions. A neutral panel or light action does not itself mean a collection is complete.

## Typography

Poppins is the observed family throughout the six primary trees. Portable sizes below are FigCraft logical units, not a native `sp`/Dynamic Type implementation. Font fallback and platform text styles remain implementation work.

|Observed recurring role|Normal|Enlarged study|
|---|---|---|
|Purpose heading|Bold 30 / 40|Bold 32 / 44|
|Section/group heading|SemiBold 22 / 30|SemiBold 22 / 30 in the common content helper|
|Body and operational context|Regular 16 / 24|Regular 20 / 30|
|Primary/secondary action|SemiBold 16 / 24|SemiBold 20 / 28 inherited control|

The main trees also contain 18-point semibold customer/bin labels and 14-point supporting/tab text. These retain their local component purposes; they do not replace the accepted global hierarchy. Do not infer a complete type ramp from one map marker, system-time label or review annotation. In particular, enlarged content expands height and wraps; it is not made to fit by shrinking the accepted controls or the body text.

## Layout

The static shell studies are normal390×844, compact375×667, enlarged390×844, compact/enlarged375×667 and Android412×915. Horizontal gutters are24, or20 in compact studies. Thus normal content is342 wide, compact335 and Android364. The root phone silhouette, system-time drawing and gesture bar are presentation geometry, not exported OS chrome or native inset calculations.

Today and Assigned jobs are top-level task destinations: heading at y56, scroll at y112 normal/compact/Android or y116 enlarged. Their bottom navigation is84 high with a32-unit region below it in these studies; the clipped scroll region ends at navigation top. The content column hugs its children, uses20-unit inter-group gaps normal or24 enlarged, and has48-unit end padding.

Route, Job details, Identify bin and Collection checklist use a separate48×48 Back target at y48, a purpose heading at y104, and scroll content beginning y160 normal or y164 enlarged. The final heading height is read before the scroll start is positioned. Fixed primary action regions are outside the clipped vertical scroll. In the saved normal390×844 mains, scroll ends y716 and the56-high action begins y732, leaving16 clear units. In enlarged390×844 studies, scroll ends y704 and the64-high action begins y720; compact/enlarged uses scroll end y527 and action y543. These are observed M5 coordinates, not a new universal safe-area rule overriding Customer layouts.

The fixed action keeps its position while content grows. Full-content previews deliberately expand the document to expose all groups; they are not initial phone viewports. The compact/enlarged overview visibly keeps the primary action separate from long content; the batch playback provides the scroll-to-second-bin evidence. Android/iOS implementation must derive actual status/navigation/IME insets and verify them on devices.

**The Scroll Range Rule.** Additional instructions, bins and enlarged text increase the content height and scroll range; they do not push the fixed action into the gesture region.

## Elevation & Depth

The sampled Driver system is flat. Charcoal fill and restrained grey outlines group operational material; there are no decorative shadows, bevels, glow or glass panels in the six primary views. Raised neutral feedback strips distinguish concise state information from task cards. Contextual sheets dim the originating content with a black scrim and use the existing rounded charcoal material. This describes observed FigCraft layers, not platform modal/focus behaviour.

## Shapes

Task panels recur with20-unit corners, one-unit Divider strokes,20-unit internal padding and12-unit related-content gaps. This is a scoped Driver panel pattern; it does not change the root24-unit sheet/panel primitive. Raised feedback groups use16-unit corners and16-unit padding. Existing primary/secondary controls keep16-unit corners; the Back component keeps14-unit corners and its48×48 target. Contextual sheets keep24-unit corners and24-unit horizontal padding. Scanner brackets and selected map rings are editable functional geometry, not pictographic glyphs or new decorative motifs.

## Components

### Actions and recovery

M5 reuses native `M1/Button/Primary`394 and `M1/Button/Secondary`402 (56 high), `M1/Button/Text`404 (48 high) and `M1/Button/Back`406 (48×48). Enlarged actions reuse `Checkout/Button/Primary enlarged`8697 and `Checkout/Button/Secondary enlarged`8699 (64 high); large text actions reuse4245. Primary uses the established white fill/near-black text; secondary uses charcoal, white text and the actionable grey outline. Text actions remain quiet. These are real editable instances, not a new web component implementation.

The fixed primary follows the current task: Navigate, arrival/start/continue, Scan bin or Save progress. A draft/recovery state does not silently rename itself collection complete. Empty manual ID has a disabled submission state; selected filters have a visible selection marker. Recovery is specific: Retry, manual ID, settings boundary or assigned-address navigation. There is no custom imitation OS permission prompt.

### Assigned work and navigation

Today groups assigned/remaining/completed counts and bin movements before View assigned jobs, followed by attention and vehicle information. Assigned jobs uses ordered stop cards with identity, job type, Spintex / Baatsona, address/window, relevant requirements, status and Open stop. Map and Filter are explicit actions; filters retain the source assignment records. Today/Tasks/Account use line icons with text and a light selected marker; Account remains a scoped contextual boundary rather than a later primary screen.

Assigned route uses a neutral editable street schematic, numbered stop markers, a clear selected ring, a selected-stop card and fixed Navigate action. List/map access and selected assignment remain linked. Its geometry records internal order and assigned addresses; it is not live GPS, optimisation or marketplace discovery. Permission-denied/unavailable location retains assigned-stop access.

### Job responsibilities

Job details separates customer/reference/type/window from its location/access panel, assigned-bin/washing requirements, notes, vehicle, media and progress context. Navigate and Contact customer sit with useful location information. Arrival/collection is distinct from bin identification. Original return, temporary retrieval, delivery and combined-stop fixtures carry their own handover requirements. Pickup-media unavailable is a meaningful state; media is not recreated after the completion/deletion boundary.

### Identification

The scanner is an operational viewfinder with symmetric corners and the assigned bin list nearby. Manual entry preserves an explicit ID field/state. Matched, wrong, unknown and duplicate results use concise feedback and recovery. A matched bin remains identified only: the match does not record an onsite outcome, change quantity, create a charge, empty waste or complete a handover. Camera-denied recovery retains manual identification.

### Per-bin collection outcomes

Each assigned-bin panel pairs actual product artwork with native-text identity/size/quantity, outcome, identity state and explicit identification/service controls. Recorded-outcome count and serviced-bin count are separate. The reviewed partial fixture has two outcomes recorded but only one bin emptied onsite; the other is missing. Washing applies only to its assigned purchased bin and remains an outstanding activity after initial waste recording. Record a difference retains automatic recalculation/customer acceptance; no manual price input is present.

**The Independent Outcome Rule.** Bin identity, outcome recorded, waste emptied onsite, local draft saved, submission, washing/bin-taking and original/temporary handovers remain distinct states and actions.

### Contextual sheets and state visibility

DR-05/DR-07 sheets cover navigation/fallback, customer contact, arrival, access problem, differences, manual ID, camera recovery, pickup media, save recovery, assignment changes, filtering and office-contact availability. They preserve the relevant assigned job and return context. The office-contact configuration remains a truthful unavailable boundary, not an invented phone number. Error, empty, stale/offline and revoked-access fixtures expose the task limitation and next valid action. Offline status persists across assigned-work views; saved-offline copy explicitly says **Saved on this device · Not submitted**. Reopening the same collection retains valid prototype outcomes.

## Do's and Don'ts

### Do:

- **Do** inherit the accepted palette, Poppins, concise copy and existing native component instances.
- **Do** preserve job/bin identity, selected stop, still-valid outcomes and explicit offline visibility across recovery and Back paths.
- **Do** distinguish an identified bin, a recorded outcome and a serviced bin in visible text.
- **Do** keep original return and temporary retrieval independent, including the already-included temporary-bin rubbish.
- **Do** treat enlarged, compact and Android frames as editable layout studies and use actual device insets when implementation is authorised.

### Don't:

- **Don't** promote the schematic map, sample assignments, dates, counts, contact fixtures or any inherited sample prices into live capabilities or policy.
- **Don't** canonize phone silhouettes, full-content export heights, authoring boundaries, review labels or local scanner/navigation literals as global application tokens.
- **Don't** interpret Save progress or a successful scan as authoritative collection, washing, bin-taking, return or retrieval completion.
- **Don't** infer real driver permission, camera/QR/GPS operation, local persistence/sync, Maps/call execution, accessibility, outdoor readability, native keyboard/Back or provider behaviour from the static output.
- **Don't** extend this observed addendum into52–60 or use internal **ship** as owner acceptance.

Not canonized: no craft-floor violation was identified by the supplied finish review; local authoring geometry and one-off neutral literals are intentionally excluded from the durable global system. Native runtime, assistive technology, outdoor-device and integration checks remain unrun; O1–O8 and the previously recorded policy/configuration gaps remain open.
