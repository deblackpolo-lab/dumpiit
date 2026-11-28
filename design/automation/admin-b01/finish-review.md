disposition: fix

## Capture validity

Reviewed the actual approved `design/references/Dumpiit Waste Services Dashboard.png` and all 19 PNGs in `design/exports/admin-B01-v0.1/`: six mains, the numbered overview, the 1366 Dashboard, the 1024 Bookings focus study, and every supplied booking, assignment, map, access and full-stop-list variant. They show the named content and plausible viewport or component bounds; no required supplied capture is missing, blank or malformed. The black regions are the intentional application ground. The main 900px-high exports are viewport captures, with further content available below; the full stop-list export and playback15 establish the previously obscured route content.

Also opened playback02–05,08–12,14–16. These support scoped FigCraft interaction observations, including retained booking truth after assignment, restored route after session verification, revoked access, horizontal table movement, bin-work columns, manual reorder and the correct map-stop drawer. Playback15 and16 supersede the earlier scroll/map evidence. This review performed no UI operations and made no design changes.

Used installed Impeccable **4.10.0**, `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md`, and the actual shipped `agents/impeccable_finish_reviewer.toml`; no degraded fallback was needed. Read its `reference/craft-floor.md` and `reference/operate.md`. Context loading succeeded. This is a desktop FigCraft prototype review; mobile/device captures, comp-generation/reproduction gates, browser detectors, screen-reader certification and real authentication/map/backend behavior do not apply to this evidence packet.

## Direction/brief assessment

The owner's authorisation and the B01 register govern exact A01–A06 scope. The brief's pinned Operate world is supported by the rendered result. PRODUCT.md and DESIGN.md exist, although their historical planning-only authority text predates the supplied21 November owner authorisation; that newer attachment explicitly authorises this batch.

| Contract / reference element | Assessment | Visible evidence |
|---|---|---|
| THESIS: distinguish accepted booking, allocation and physical work | Match | A02 shows confirmed/unassigned rows independently from payment and pickup; A03 completed Kofi retains washing/return obligations; A05 distinguishes recorded and unfinished stops. |
| OWN-WORLD / GROUND | Match | Neutral black canvas, charcoal shell/panels, white and grey content, restrained thin boundaries; no green, coloured accent, gradients or glow. |
| TYPE | Acceptable adaptation | Consistent neutral sans hierarchy, compact navigation/table labels and readable headings. Segoe UI is the approved proposed Admin family in DESIGN.md; this is a task console, not reproduction of unidentified reference lettering. |
| MATERIAL | Match | Flat editable geometry/text suit the reference's enterprise-console visual language. No fabricated physical material or decorative raster obligation. |
| Reference topology, density and navigation | Acceptable adaptation | Sidebar/header/search remain recognisable. Operational tables and distinct obligation lists replace invented revenue/trend content as expressly required by the owner and actual business rules. The monochrome text identifier is expressly authorised in the owner request. |
| STORY | Match with recovery defects below | Dashboard → bookings → Adjoa details → assignment → six-stop route is represented. Assignment leaves booking confirmed and collection not started. Incomplete/unavailable/failure recovery is visually clear, but saved-graph recovery controls have three material defects. |
| FIRST VIEWPORT | Match | Five small-operation counters, source bookings, actionable unassigned records and separate bin obligations; no inflated launch metrics. At1024 the rail collapses, table type stays readable and actual playback supports horizontal scrolling. |
| FORM | Match | `seed: none (pinned)` is justified by the owner's explicit black/charcoal, structured-table, white/grey-chart and first-batch operational sequence instructions. No new visual world or comp-generation round was required. |

The accepted Adjoa sample is visibly itemised20+15+7=GH₵42.00. Kofi has no accessible completed-pickup gallery and distinct per-bin custody. Paid service resolution remains unconfirmed/ineligible. Map copy explicitly describes a schematic rather than live tracking. The overview labels synthetic data and pending owner approval. Reassignment deliberately has no different eligible resource; retaining the current assignment is a valid blocked-state outcome and does not warrant inventing a driver or vehicle.

## Material findings

1. **Inert required dispatch recovery.** In the saved native graph, instance **6183, “Return to dispatch”**, has no interaction. A recovery button presented after a dispatch problem must take the operator back to the eligible selection while retaining valid choices. This is a required-flow omission, independent of styling.
2. **Booking-load retry silently clears the operator's search/filter.** In A02 failure frame211, **5470, “Try again”**, writes `adQuery=false` and `adFilter=0` before returning to Bookings. A retry should repeat the failed view. A seeded unassigned/search view instead returns to all records, losing its task context. The parent simulation corroborated this branch; direct graph inspection confirmed both writes.
3. **No-results recovery can show stale search/filter labels.** **5460, “Clear filters”**, resets `adQuery` and `adFilter`, but does not reset `adSearchLabel` or `adFilterLabel`. The standard Clear3547 and normal empty Clear3749 do reset those labels. After this recovery the visible query/filter description can disagree with the restored rows. Clear the values and their displayed labels together.

No additional material visual/fidelity defect was found in the supplied renders. These findings concern the authored prototype graph, not claims about implemented software. No application runtime or provider tests were run.

## Optional refinements

None required for this review. Preserve the grayscale density, concise copy, consistent shell, readable1024 table type and separation of financial, assignment, collection and bin-custody states while fixing recovery.

## Disposition/fix list

**fix**. Wire6183 to a permission-checked return to dispatch with valid selection retained; make5470 preserve the failed query/filter; make5460 clear both filter/search state and labels. Apply one focused graph correction, save, and provide evidence of those three repaired branches for a scoring-only verdict. Recapture a visible state only where the correction changes its presentation.

This disposition does not grant owner visual approval. Keep A07 onward, frontends and real integrations held.
