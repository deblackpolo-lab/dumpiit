# M5 v0.2 independent layout assessment

Assessment date: 20 November 2026. Scope: existing Driver frames 46–51 only. This is the isolated rendered/source layout pass requested by Impeccable 4.10.0 `reference/layout.md`; it does not incorporate the separate mechanical detector pass. No FigCraft edits were made by this assessor.

## Evidence inspected

- Owner correction request: `C:/Users/Nana Kwadwo/.codex/attachments/e77a4c3d-05ad-4b44-9126-0b4c72216d21/Pasted text.txt`.
- Layout guidance: `C:/Users/Nana Kwadwo/.agents/skills/impeccable/reference/layout.md`.
- Actual existing exports: `design/exports/mobile-M5-46-51-v0.1/46-primary.png`, `47-primary.png`, `48-primary.png`, `50-primary.png`, `51-primary.png`, `focused/49-job-details-full.png`, `focused/51-partial-full.png`, `focused/M5-compact-enlarged-overview.png`.
- Existing playback captures in `design/automation/mobile-m5-46-51/playback/`: 23 no assigned work, 24 offline/stale Today, 26 map failure, 30 camera denied/manual fallback, and 34 compact/enlarged scrolled checklist/footer clearance.
- Read-only native source `design/automation/mobile-m5-46-51/native-current.json` and resolved model `model-resolved.json`.

The screenshots are FigCraft renders and recorded FigCraft playback. They cannot establish native-device safe-area behavior, real dynamic type, screen-reader order, camera, GPS, network delivery or backend behavior.

## Answers to all layout assessment questions

### Reading order

The squint test reveals the screen purpose first and the white fixed primary action second on 48–51. The common black background, white Poppins hierarchy and charcoal rounded regions remain coherent. On 46, the large five-stop summary and View assigned jobs correctly dominate; Needs attention and vehicle follow.

On 47, the Map/Filter control pair consumes a full row before the first stop and the first 330-unit stop card dominates almost the entire useful region. Name/number are strong, but status and time are no more prominent than repeated locality lines. In the 375×667 enlarged overview, only part of stop one appears. The driver cannot quickly compare the next two stops.

On 48, the map is the strongest information region, but its selected-stop card starts below it and is clipped at the initial scroll boundary. The fixed Navigate action is clear while its target needs scrolling. In the compact/enlarged overview the selected customer is completely below the initial viewport.

On 49, the full export confirms the actual work exists below the location card. In the initial compact view, customer, reference, service and window take separate lines; the location panel then occupies the rest. The requirements are difficult to discover before arriving. On 51, two generic counters plus customer/reference and Assigned summary delay the first actionable bin. Replace their hierarchy with explicit identification and emptying progress, followed by independent bin tasks.

### Grouping

The existing 49 Location group appropriately keeps address, area, landmark, access, Navigate and Contact customer together. The Assigned work group already has `2 medium bins · General waste`, DMP-M02, DMP-M03, washing only for M02, and temporary replacement not selected. Job notes and photo are present. These should be regrouped, not copied into extra panels.

The existing weakness is proximity within groups: each bin ID is a freestanding line while the washing consequence sits below both, requiring interpretation. Give each bin its own short requirement row: M02 / Medium / empty onsite / take for washing later; M03 / Medium / empty onsite / remains onsite. Place the no-temporary-bin requirement next to those tasks. Preserve the existing accepted notes and media.

On 47, one container per assigned stop is meaningful, but a large internal Open stop control creates a second visual object for the same destination. Make the complete entry the target and remove that repeated button. On 51, a per-bin container is meaningful because outcomes are independent; retain it, but group each identification state directly beside its permitted next action. Put washing follow-up with M02 and keep any job-level summary separate from collection progress.

### Rhythm

The source shows consistent 20-unit outer body gaps, 12-unit internal card gaps and 20-unit card padding in normal layouts. This consistency helps alignment, but top-level 24-unit text lines with 20-unit gaps make unrelated metadata and true section transitions look equally important. The four initial metadata/counter lines on 51 occupy 176 units before the Assigned heading, and its first bin does not begin until body y226.

Use the established four-unit scale: approximately 4–8 between associated metadata, 8–12 between related task controls, 16 between stop entries and 20–24 between distinct sections. Retain existing 20/24 outer margins. Tighten association rather than shrinking typography or touch targets. For 49, reduce the free-standing metadata cadence and use deliberate larger intervals before Location, Collection requirements and media. For 51, combine identity context and the two explicit counters into compact groups so actionable work begins sooner.

### Structure

This is Operate + Read: predictable linear structures are appropriate. Keep one column on all phone variants; no new gallery, ornamental panels or additional dashboard cards are justified.

The source records all five 47 stop cards as the same 342×330 topology, even though services and statuses differ. That equivalence currently enforces unnecessary height. A content-hugging stop entry with number/name first, service, location/window, status and relevant bin summary can preserve the assigned sequence without forcing each field onto a widely spaced line. Do not force long service labels or customer names into a fixed two-line height.

The numbered route schematic is suitable for a prototype. Retain the selected-marker double ring and 48-unit marker targets. Pair the selected stop with Navigate visually and keep list switching near the map controls. Reduce the map's vertical claim on compact variants enough to expose at least the selected stop name/address; allow the rest to scroll.

The 51 structure must express identify → record outcome independently for M02 and M03. An unverified bin must not present an active equivalent record action. Completed identification should visibly become a status with a contextual re-identify action, not remain an unchanged twin of the initial control. Save progress remains a separate fixed job-level action; it must not become collection completion.

### Density

47 is substantially too sparse for repeated use: its source content is 1,942 units tall for five stops, with a 616-unit normal scroll viewport. Each stop alone is 330 units, including a 56-unit Open stop button. Removing that button plus its 12-unit interval saves 68 units per stop before any grouping changes; tightening associated metadata can save more while preserving readable type. Aim to show more than one complete stop on the standard preview, without demanding every detail fit in one viewport.

49 contains useful task complexity and must remain scrollable. Its full export proves that missing-information complaints should be resolved through stronger requirements grouping/discoverability, not arbitrary extra detail. The current 358-unit Location card and 318-unit Assigned work card can become less card-heavy while retaining address, access, actions and both bins.

51 uses 286-unit cards for each bin in normal source. Those cards have a large image/header, a status and two full-width actions even after recording. Preserve the real bin asset but reduce its visual claim, keep the ID prominent and make the next action state-specific. This improves working density without reducing the 56-unit normal action heights or the 64-unit enlarged actions.

### Adaptation

Source variants include 375×667 compact, 390×844 normal, 412×915 Android, enlarged and compact/enlarged; content columns are 335, 342 and 364 units respectively. The actual compact/enlarged overview demonstrates line wrapping in date/area, route subtitle, long time/address and washing labels. The topology stays one column, with content growing vertically and actions/tabs remaining fixed.

The initial compact/enlarged previews show the practical cost: 47's first card, 48's map and 51's first bin each consume nearly all the content viewport. Improve structural grouping for these variants and let titles/long names wrap; avoid squeezing controls or truncating IDs, addresses or outcome labels.

51 compact/enlarged source: scroll region y164, height363, bottom527; fixed action y543, height64. The 16-unit separation is deliberate. Normal 48/49/51 scroll bottom716 and fixed action top732 also leave16 units. Body bottom padding48 supports final-item clearance. Preserve this separation after revisions.

There is no inspected tablet/wide layout, continuous viewport resizing, long localization fixture or real OS text scaling. Those are not certified here. DOM and runtime focus order do not apply to the static FigCraft artifact. The visual/source child order is linear; native assistive-technology order must be tested when the actual mobile frontend exists.

### Extremes

The partly visible second card in 51-primary is normal initial scroll clipping, not evidence of a fixed-footer overlap: the source regions do not overlap, and playback34 shows the second bin's Identify/Record controls and Record a difference fully above Save progress. Retest the revised artifact at the fully scrolled position rather than shrinking controls to fit the first screenshot.

Playback23's no-work state has readable status and a clear Refresh assignments action. Playback24 inserts the offline saved-time warning above the work summary and pushes vehicle details down; the lower content must remain reachable by scrolling. Playback26's Map unavailable region retains retry/list/navigation paths but the large blank failure region buries selected-stop details; compacting it is justified. Playback30 retains an Enter bin ID path in the camera-denied state. Preserve these recovery paths and do not turn their prototype appearance into claims about real permissions or connectivity.

Back and route-marker targets inspected in source are48×48; primary normal actions are56 high and enlarged fixed actions64 high. Compactness should come from grouping, card height and removal of duplicate destinations. Long customer names, long access instructions, maximum exception copy and keyboard-open manual entry still require explicit revised renders/playback. No screen-reader, native OS inset or localization result is inferred from their absence.

## Spatial thesis for the revision

The task path is Today → ordered assigned stops → selected stop requirements/location → route/navigation → arrival → identify each assigned bin → record each outcome → save progress. Customer/reference and service/window belong together; each bin's identity, required work and result belong together. Navigation/contact support location, and washing handover remains a distinct obligation. The next actionable assigned stop or per-bin action should lead; metadata supports it.

Keep the existing dark Poppins/rounded identity. Use compact repeated stop entries, content-hugging requirement groups, explicit per-bin stages and one stable fixed primary action. Keep generous section separation and tighter internal association. Compact and enlarged variants preserve touch sizes, grow vertically, scroll above fixed actions and give selected-stop context priority over empty map area.

## Prioritised small corrections within 46–51

1. **47:** replace 330-unit repeated cards with whole-entry interactive, content-hugging stops; remove each Open stop button; retain order, all priority fields, readable statuses and bin/washing summary. Retain Map/Filter access in a tighter control group.
2. **51:** rename progress to actual identified/emptied counts, group job context, make both bin stages independent and state-specific, attach M02 washing follow-up to M02, retain per-bin exception paths and Save progress semantics. Export both bins at full scroll and check compact/enlarged clearance again.
3. **49:** preserve existing full-screen details, promote collection requirements through grouping, explicitly show M02 washing/M03 remaining onsite and no purchased temporary bin, tighten metadata and oversized panels, retain media/access/contact/navigation. Arrival must precede start-work state.
4. **48:** retain the schematic/selection ring; put selected stop and external Navigate target within immediate reading reach; compact map/failure region on short phones; retain View list and enough final-item clearance.
5. **50:** keep one clear scanner-state action and accessible manual fallback; render each state distinctly; identity confirmation must not claim emptying. Preserve48-unit or larger interaction targets.
6. **46:** retain dashboard composition; make outstanding return actionable and consistent with the actual assigned fixture rather than the visible legacy `RET-FEB-02` label; verify five/three/two and service movement counts against linked assignments. Keep vehicle details scroll-accessible above tabs.

No recommendation authorises frame52+, Admin, public website, coded frontends or backend integration. Owner approval of the revised Driver batch remains outstanding.
