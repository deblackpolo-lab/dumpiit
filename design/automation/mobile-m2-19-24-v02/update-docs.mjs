import fs from 'node:fs';
const root='C:/Users/Nana Kwadwo/Documents/DumpiiT/',dir=root+'design/automation/mobile-m2-19-24-v02/',read=p=>fs.readFileSync(root+p,'utf8'),write=(p,t)=>fs.writeFileSync(root+p,t);
for(const p of ['AGENTS.md','PRODUCT.md','DESIGN.md','design/README.md','design/Open-DumpIt-FigCraft.ps1'])write(p,read(p).replaceAll('DumpIt-mobile-M2-19-24-v0.1.figcraft','DumpIt-mobile-M2-19-24-v0.2.figcraft'));
const decision=`### Customer19–24 targeted owner refinement — 17 November2026\n\nThe owner accepts v0.1's design language as the foundation but has not approved the batch. Active revision is design/DumpIt-mobile-M2-19-24-v0.2.figcraft; v0.1 and all approved earlier designs/assets remain preserved. Refine exactly19–24 and affected variants/links.25 onward, Driver, Admin and implementation remain held.\n\nUse existing spacing tokens and measure component grouping. Media has compact thumbnails, one empty-state Skip action and relevant-only progress. Review groups location, date/service, load/contents, washing/temporary, original return and itemised charges. Keep the sample20+15+7=42 and no temporary replacement; return30Nov09:00–12:00 is illustrative. Payment and confirmation use normal purpose/status copy; simulation disclosures belong outside customer frames. Confirmation→Details→My bookings must retain DEMO-0042 and its selected values. Keep empty-account history separate. Details separates collection, washing, return and payment; receipt remains accessible and Report an issue is secondary. Preserve partial/failed return outcomes and all unresolved O1–O8.\n\n`;
const dp='docs/DumpIt-decisions.md';let decisions=read(dp);if(!decisions.includes('Customer19–24 targeted owner refinement')){const i=decisions.indexOf('### ');decisions=decisions.slice(0,i)+decision+decisions.slice(i);}write(dp,decisions);
write('design/briefs/M2-19-24.md',read('design/briefs/M2-19-24.md')+`\n\nOwner refinement v0.2: v0.1 foundation accepted, batch approval still pending. Use compact media with a single empty-state Skip, grouped Review, inline Payment actions, normal customer payment copy and external simulation labels. Main22–24 represent the same just-confirmed DEMO-0042; later completed/washing/return variants are explicitly separate. Group Details and demote support. Existing4/8/12/16/24/32-point tokens govern the change. Preserve prior revisions and do not advance25.\n`);
write('DESIGN.md',read('DESIGN.md')+`\n\nCurrent19–24 refinement v0.2 preserves the palette, Poppins and existing component primitives. Local grouping uses4/8 within related content,16 in media/actions,24 between Review sections,32 between Details stages and32 final scroll padding. Media uses96-point thumbnails,136-point normal cards and176-point enlarged cards; empty media has one inline Skip action. Payment actions sit with the amount/provider. Full-scroll studies are review audits, not initial phone viewports. Receipt is secondary; Report an issue is tertiary. Prototype-only disclosures stay outside phone content. Native/runtime and complete Customer acceptance remain unestablished.\n`);
write('design/README.md',read('design/README.md').replaceAll('mobile-M2-19-24-v0.1/','mobile-M2-19-24-v0.2/').replace('automation/mobile-m2-19-24/.','automation/mobile-m2-19-24-v02/.'));
let csv=read('design/mobile-design-register.csv');csv=csv.split(/\r?\n/).map(l=>{const m=l.match(/^"(\d+)"/);return m&&Number(m[1])>=19&&Number(m[1])<=24?l.replace('19–24 v0.1','19–24 v0.2'):l;}).join('\n');write('design/mobile-design-register.csv',csv);
const current=`# Customer19–24 v0.2 — owner visual approval pending

17 November2026. The owner accepts the v0.1 visual language as the foundation and requests targeted refinement; this is not approval of19–24. Frame25 onward, Driver, Admin, frontend coding and backend/provider integration remain held. Earlier batches remain approved only within their recorded scope.

[Editable v0.2 document](DumpIt-mobile-M2-19-24-v0.2.figcraft) · [clean six-screen overview](exports/mobile-M2-19-24-v0.2/M2-19-24-six-screen-overview.png) · [full Review scroll](exports/mobile-M2-19-24-v0.2/focused/20-full-scroll-overview.png).

|Screen|Updated primary preview|Concrete correction|
|---|---|---|
|19 / BK-09|[Photos & videos](exports/mobile-M2-19-24-v0.2/19-bk-09.png)|Compact empty state and one inline Skip action; side-by-side Add controls;96-point thumbnails; relevant-only progress and recovery. Selected media retains preview/remove/Continue/Skip.|
|20 / BK-10|[Review booking](exports/mobile-M2-19-24-v0.2/20-bk-10.png)|Six content groups; washing facts above the standard fixed payment area; one section-level bins/contents Change path; itemised20+15+7=42. Same-original return appointment retained.|
|21 / BK-12|[Payment](exports/mobile-M2-19-24-v0.2/21-bk-12.png)|Amount, provider and inline actions; Ready to pay and repeated explanation removed. Pending/failure/cancellation/check/retry states preserved. Simulation labels outside phone content.|
|22 / BK-13|[Booking confirmed](exports/mobile-M2-19-24-v0.2/22-bk-13.png)|Success check, reference/date/location/services and both actions retained; normal payment copy has no simulated label.|
|23 / HI-01|[My bookings](exports/mobile-M2-19-24-v0.2/23-hi-01.png)|Confirmed DEMO-0042 fixture is populated; collection, washing and return statuses are explicit. Empty account remains a separate variant; connected success uses the accepted record snapshot.|
|24 / HI-02|[Booking details](exports/mobile-M2-19-24-v0.2/24-hi-02.png)|Reference and location lead; grouped collection/washing/return/payment; repeated pin/address removed while useful landmark/access remains. Receipt is secondary and Report an issue tertiary.|

## Measured spacing and components

The incumbent system remains Poppins with Canvas070707, Surface191919, TextF6F6F6, SupportingB9B9B9, quiet borders and restrained success green. No palette, logo or font replacement. Existing spacing tokens are reused:4/8 within a group,12 between media choices,16 in media/action stacks,24 between Review sections,32 between Details stages and32 at the end of scroll content. Gutters remain24 normal and20 compact. Change targets remain104×48.

The established B Review body measured926 points before refinement and792 afterwards. Its standard viewport is514 points; compact337 and enlarged502. The washing selection and No temporary bin fit the standard first viewport; long content remains scrollable. Full Review audits show the entire return appointment and20/15/7 rows with GH₵42. They are deliberately taller review diagrams, not claims that all content fits an initial phone viewport. The scroll area ends above the fixed contained total/action, with a reserved gap and bottom padding.

Normal media cards changed from264 to136 points high; enlarged cards from304 to176. The empty state has a single inline Skip action rather than separated Continue/Skip footer actions. The saved media PNG and native media subtree contain no bright green outline. The green boundary reported by the owner is absent from exported artwork; it is consistent with an editor selection indicator, rather than an authored media border.

## Supporting previews

- [Compact full Review](exports/mobile-M2-19-24-v0.2/focused/20-full-scroll-compact.png) and [enlarged full Review](exports/mobile-M2-19-24-v0.2/focused/20-full-scroll-large.png).
- [Selected media](exports/mobile-M2-19-24-v0.2/states/19-bk-09-selected.png), [media failure](exports/mobile-M2-19-24-v0.2/states/19-bk-09-upload-failed.png) and [payment failure](exports/mobile-M2-19-24-v0.2/states/21-bk-12-failed.png).
- [Collection completed/washing pending](exports/mobile-M2-19-24-v0.2/focused/24-full-scroll-collection-complete-washing-pending.png) and [unsuccessful original return](exports/mobile-M2-19-24-v0.2/focused/24-full-scroll-unsuccessful-original-return.png).
- [Covered Review](exports/mobile-M2-19-24-v0.2/states/20-bk-10-covered.png), [empty account](exports/mobile-M2-19-24-v0.2/states/23-hi-01-empty.png), [partial-bin return](exports/mobile-M2-19-24-v0.2/states/24-hi-02-partial-bin-return.png) and [payment external annotation](exports/mobile-M2-19-24-v0.2/focused/21-payment-external-annotation.png).

## Skills applied

- **ui-ux-pro-max** — C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md; no version declared. Applied native/mobile pro-rules to proximity, clear actions/feedback,48-point targets, scroll/fixed-area coexistence and compact/enlarged studies.
- **design-taste-frontend** — C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md; no version declared. Its native/multistep exclusion is respected. Only applicable preserve-mode brand, typography, spacing and alignment guidance was used; no website defaults or new visual identity.
- **impeccable4.0.4** — C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md; polish, operate, craft-floor and Android references. Used for whole-path hierarchy, measured grouping, concise copy, bounded rendered inspection/correction and source review. The prior v0.1 reviewer verdict is historical and does not approve this revision.

## Observed issues corrected

The first rendered pass showed tight washing-to-return separation in one Details fixture and clipped text in a duplicated unsuccessful-return scene. Details uses the existing32-point group token; the affected return text layers were rebuilt and re-rendered. Enlarged text-button labels were corrected to centered20/28 type. A redundant history service line was removed because explicit washing/return statuses already provide it. The overview caption now distinguishes just-confirmed22–24 from later service-state variants.

Actual edit-path playback found that the new bins→contents path cleared its edit flag before reaching contents, then continued to date selection. The flag is now retained through bins and cleared by the contents-to-Review return. Mock rates and dependent-choice calculations remain inherited. Singular washing quantity copy is now1 bin rather than1 bin(s).

## Verification and limits

Native file checkpoint: design/checkpoints/2026-11-17-before-19-24-v02/. Existing attached Windows FigCraft0.18.1/7979 installation reused. No reinstall, relaunch, Codex-settings replacement or later-role work. Native drawing, component regrouping, rendering and PNG exports were performed through FigCraft MCP.

Static inspection covered all six primary frames, Review full-scroll/compact/enlarged upper/lower studies, selected media, payment errors and distinct service-state variants. Actual connected playback, final save/reopen and preservation outcomes are recorded below when complete. Phone-edge clipping in a scroll viewport is distinct from content hidden beneath a fixed action; lower-scroll audits and playback are used to verify reachability.

No native Android/iOS runtime, OS keyboard, OS picker/camera, platform Dynamic Type, TalkBack/VoiceOver, real video/storage/deletion, Paystack/provider transaction or backend tests are claimed. All records/prices/dates are synthetic. Included collection is not charged again. Temporary replacement fees still include new rubbish at retrieval. O1–O8, upload limits/formats/duration and quote-hold timing remain unresolved/proposed. Original-bin return remains owed after failed access or initial collection completion; no new fee, guarantee, refund or entitlement policy was introduced.

The batch remains pending owner visual approval. All prototypes approved → all frontends accepted with mock data → backend integration.

---

## Preserved v0.1 review — historical, superseded by v0.2 above

`;
const old=read('design/M2-19-24-review.md');if(!old.startsWith('# Customer19–24 v0.2'))write('design/M2-19-24-review.md',current+old);
const config=JSON.parse(read('design/automation/mobile-m2-19-24/mock-config.json'));config.refinement='v0.2 changes layout, copy and prototype links only; all commercial rates and O1–O8 unchanged.';fs.writeFileSync(dir+'mock-config.json',JSON.stringify(config,null,2));
console.log('Updated current scope, design record, review and synthetic configuration; preserved historical review.');
