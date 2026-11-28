import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
import {d,walk} from './simulate.mjs';
const base='C:/Users/Nana Kwadwo/Documents/DumpiiT/',dir='design/automation/mobile-m4-43-45-v02/',mains=JSON.parse(fs.readFileSync(dir+'primary-register.json')),scenes=JSON.parse(fs.readFileSync(dir+'scene-register.json')),links=JSON.parse(fs.readFileSync(dir+'link-audit.json')),tests=JSON.parse(fs.readFileSync(dir+'static-journey-results.json'));
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const preserved=JSON.parse(fs.readFileSync(dir+'preserved-files.json')).map(f=>({...f,unchanged:fs.existsSync(f.path)&&hash(f.path)===f.sha256}));
function files(p){return fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(p,e.name)):[path.join(p,e.name).replaceAll('\\','/')]);}
const exports=files('design/exports/mobile-M4-43-45-v0.2').concat(files('design/exports/customer-acceptance-v0.1')).filter(f=>f.endsWith('.png')).map(file=>{const b=fs.readFileSync(file);return{file,bytes:b.length,width:b.readUInt32BE(16),height:b.readUInt32BE(20),valid:b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))};});
const summary={date:'2026-11-19',status:'BLOCKED',native:'design/DumpIt-mobile-M4-43-45-v0.2.figcraft',nativeBytes:fs.statSync('design/DumpIt-mobile-M4-43-45-v0.2.figcraft').size,nativeSha256:hash('design/DumpIt-mobile-M4-43-45-v0.2.figcraft'),primary:45,missingPrimary:mains.filter(s=>!s.present).length,registeredSceneRoots:scenes.length,registeredSceneMeaning:'Includes state studies, sheets, boundaries and review copies; not a count of required phone variants.',danglingLinks:links.dangling.length,reachableBoundaries:links.boundaries,variables:Object.keys(d.variables.variables).length,preserved,previews:exports,staticEvaluation:{cases:tests.results.length,passed:tests.results.filter(t=>t.result.startsWith('PASS')).length,method:tests.method},reopen:'file.open reload:true returned reloaded:true after final save; final visible three-screen overview captured.'};
fs.writeFileSync(dir+'final-audit.json',JSON.stringify(summary,null,2));fs.writeFileSync(dir+'export-manifest.json',JSON.stringify(exports,null,2));
const coverage=[
'Restoration/unavailable session; compact.', 'Customer/staff entry; compact; enlarged study missing (M2).', 'Required/invalid email, entered/sending/retry; compact/enlarged.', 'Entered/wrong/expired/resend/network code; compact; enlarged missing (M2).', 'Release/drop/check; reduced-motion and artwork fallback; compact; enlarged missing (M2).', 'Empty plus confirmed-booking Home12587; other required Home states missing (M1).',
'Empty/filled/invalid/sign-in code; compact/enlarged/keyboard plan.', 'Expired/recovery/network/draft context; compact/enlarged.', 'Partial/complete household/business profile, validation/discard; compact/enlarged.', 'Empty/multiple/Home/Shop/selection; compact/enlarged.', 'Map/manual, pin/location denial, coverage/error/access; compact/enlarged.', 'Home/Shop, sole paygo summary, plan/additional/recovery contexts; compact/enlarged.',
'Small/Medium/Large, zero/max/stock/loose load; compact/enlarged and lower-scroll studies.', 'Waste choices, notes, unsupported/invalid content; compact/enlarged.', 'Included/upgrade/incompatible/no compatible vehicle; compact/enlarged.', 'Available/custom/unavailable/no-date; compact/enlarged.', 'Default none, zero/partial/all washing and quantities; compact/enlarged.', 'Return appointment/none available/no future booking; compact/enlarged.',
'Skip/add/remove/photo/video, permission/picker/failure; compact/enlarged.', 'Itemised20+15+7=42, covered/extras/temporary/return and change guards; compact/enlarged.', 'Initial/pending/checked/failed/cancelled/interrupted/late payment; compact/enlarged.', 'Confirmed/covered booking, reference and next actions; compact/enlarged.', 'Empty/upcoming/completed/cancelled/pending, filters/full entry; compact/enlarged.', 'Matching record, separate collection/wash/return/payment/media states; compact/enlarged.',
'Payment/receipt/refund/coverage/failure contexts; compact/enlarged.', 'Per-original wash stages, partial/return outcomes, media unavailable; compact/enlarged.', 'Accepted/declined/ineligible/decrease/policy review and adjustment; compact/enlarged.', 'Paygo/weekly unpublished/monthly/unavailable catalogue; compact/enlarged.', 'Quantity/waste/weekday/wash/location/eligibility configuration; compact/enlarged.', 'Four explicit dates/itemised quote, O1 alternatives and payment guards; compact/enlarged.',
'New/active/used/inactive/no-plan/paused and remaining allowance; compact/enlarged.', 'Unconfirmed dates blocked; separate four-reviewed-date/payment/retry fixtures; compact/enlarged.', 'Original/temporary/none/multiple/delivery/damaged/missing; compact/enlarged.', 'Original/temporary IDs, custody/history, identification; compact/enlarged.', 'Original return and temporary retrieval independently pending/partial/failed/done; compact/enlarged.', 'Unread/read/empty/denied/filter/deep links; compact/enlarged.',
'Household/business/site/dual-role, contact edits and sign-out; compact/enlarged.', 'Allowed/denied push, toggles/save error/motion/settings; compact/enlarged.', 'Eight topics and in-app issue routes; support channel remains unconfigured; compact/enlarged.', 'Required description/category, pending/failure/report receipt; fixture selector limitation (M3); compact/enlarged.', 'Empty/loading/failure/status filters and long list; compact/enlarged.', 'Open/review/information/recovery/resolved, response and long updates; compact/enlarged.',
'Eight purpose-led entries/seven readers, no draft badge; compact/enlarged.', 'Outstanding/none/subscription/assigned/return/dual fixtures, clear company responsibilities; compact/enlarged.', 'Received/identity/processing/action/completed/failure/duplicate and scenario-specific receipts; compact/enlarged.'
];
const inventory=mains.map((s,i)=>`|${String(s.number).padStart(2,'0')} / ${s.id}|${s.root}|[Preview](../design/exports/customer-acceptance-v0.1/${String(s.number).padStart(2,'0')}-primary.png)|${coverage[i]}|`).join('\n');
const policy=`|O1|Billing boundaries, mid-period/fifth-weekday/weekly counts, skips/expiry and renewal/combined-return credits. Exactly four monthly collections is fixed.|
|O2|Ordinary-bin issuance/delivery/deposit/damage/recovery/customer-owned-bin terms. Company ownership is fixed.|
|O3|Extra versus moved visits, cancellation/access/missed-service cutoffs and refund/credit remedies.|
|O4|Accepted loads, quantities/vehicle compatibility, capacities/holds and service windows.|
|O5|Washing turnaround, one-off/failed return coordination and combined collection/retrieval attribution.|
|O6|Paystack methods, renewal authority/cash/pending/refund handling. Paystack selection is fixed.|
|O7|Accounting, balances, inventory/fuel costing/allocations, salaries and record retention.|
|O8|Offline authority, media/cache cleanup and sync/stale conflicts.|
|Additional|Final legal/privacy/service copy, retention periods, dual-role identity scope, deletion/service coordination, real support contact/hours and public deletion route. No legal policy is approved by this audit.|`;
let report=`# Dumpiit — Customer prototype acceptance audit v0.1

19 November 2026 · **BLOCKED — not ready for complete Customer acceptance.**

All45 Shared/Customer primary frames exist. The six critical integration findings below were corrected in the new editable revision. Required Home states and some enlarged-text/fixture-eligibility coverage remain incomplete. The owner accepted43–45 v0.1 visual direction subject to the requested corrections and AC-09 checks; this does not accept the complete Customer experience. No later role or implementation is authorised.

Dumpiit is a company-operated collection service around Spintex, Ghana. Customer and authorised Driver workspaces share one Android/iOS app; internal assignment belongs to the separate Admin web dashboard. Delivery remains **all prototypes approved → all frontends accepted with mock data → backend/provider integration**. React Native, Expo and TypeScript remain the mobile stack; React and TypeScript remain the Admin stack. No coded frontend or backend was created.

## Revision, connection and evidence limits

- [Editable v0.2](../design/DumpIt-mobile-M4-43-45-v0.2.figcraft), ${summary.nativeBytes} bytes, saved and actually reloaded from disk. The final FigCraft window shows the43–45 overview. v0.1 and all earlier documents/assets remain preserved; ${preserved.length}/${preserved.length} baseline native/asset hashes match.
- Native Windows; reused installed FigCraft0.18.1 at C:/Users/Nana Kwadwo/AppData/Local/Programs/ArtCraft/FigCraft/figcraft.exe and figcraft-cli.exe. Visible attached mode7979; CLI MCP mcp --attach7979. The direct FigCraft connector also became available and successfully inspected/edited/saved/reloaded this same document. No reinstall, Codex configuration replacement or restart was needed in this audit.
- [Three-screen overview](../design/exports/mobile-M4-43-45-v0.2/M4-43-45-three-screen-overview.png). The revision contains88 PNGs including three primaries, AC-09, states/readers and layout/full-content studies. The acceptance folder contains45 primary PNGs and15 three-screen boards. All148 PNG signatures and dimensions were checked; this is file verification, not a claim that every image was individually inspected.
- [Native inventory/action graph](../design/automation/mobile-m4-43-45-v02/primary-register.json), [scene register](../design/automation/mobile-m4-43-45-v02/scene-register.json), [link audit](../design/automation/mobile-m4-43-45-v02/link-audit.json), [export manifest](../design/automation/mobile-m4-43-45-v02/export-manifest.json), [final audit data](../design/automation/mobile-m4-43-45-v02/final-audit.json).
- There are682 registered scene roots, including frozen states, sheets, boundaries and review copies. They are **not682 required phone variants or extra primary screens**. The new audit board copies are deliberately static; use original frames for playback. The register stays60 mobile mains and22 sheet families overall.

Static inspection means saved layers, text/bindings, actions and exported images. The local evaluator executes saved action ASTs read-only and checks available controls/destinations, selected values and guards; its ${tests.results.length} cases pass, but it is **not the FigCraft engine**. FigCraft playback below means real pointer actions observed in the visible installed presenter. Historical playback is explicitly distinguished from fresh checks.

## Part A — final43–45 corrections

|Frame|Correction and result|Fresh evidence|
|---|---|---|
|43 / AC-07 ·37503|Removed customer-facing draft labels, including reader/study copies. Kept purpose-led entries, spacing and navigation. All policy caveats remain external here and in the individual review.|[Primary](../design/exports/mobile-M4-43-45-v0.2/43-primary.png); fresh overview/static reader inspection.|
|44 / AC-08 ·37578|Replaced Return still owed with Return & retrieval. Explicitly says Dumpiit must return DMP-M01 and retrieve TMP-M01. Retained two remaining collections, location/window and initiation despite obligations.|[Full compact content](../design/exports/mobile-M4-43-45-v0.2/full/44-compact-screen.png); playback03 shows wording and available request action.|
|45 / AC-10 ·37626|Request received remains; body is exactly Account deletion is not yet complete. Reference/date/services/support retained. Check status opens the meaningful simulated Service action needed state for the same request.|[Primary](../design/exports/mobile-M4-43-45-v0.2/45-primary.png); playback09–10.|

AC-09: actual Cancel leaves44 without submitting. A tapped synthetic code confirms identity before final Submit; pending shows a single disabled action; normal submission reaches Request received rather than completed deletion. A separate isolated already-verified fixture with simulated submission failure reaches the actual failure sheet, and Try again reaches pending then Request received. No account, subscription, provider or bin records were really deleted or cancelled. Requests and subscription cancellation remain separate.

[Confirmation](../design/exports/mobile-M4-43-45-v0.2/AC-09/normal-confirm.png) · [verified final wording](../design/exports/mobile-M4-43-45-v0.2/AC-09/normal-verified.png) · [pending](../design/exports/mobile-M4-43-45-v0.2/AC-09/normal-pending.png) · [failure](../design/exports/mobile-M4-43-45-v0.2/AC-09/normal-failure.png). Wrong/expired/identity-failure normal, compact and enlarged exports also exist; those alternatives were not all clicked again end-to-end.

## All45 primary screens

Each canonical main is present and freshly exported. Coverage descriptions identify authored scenes, not exhaustive playback passes. The graph has **zero missing destination IDs**. A destination existing does not establish that its meaning is correct; the cross-batch findings below came from checking that separately.

|Number / inventory ID|Native root|Fresh export|Important authored coverage / gap|
|---|---:|---|---|
${inventory}

## Required Customer sheet and state families

The17 Customer-applicable families are01–12 and18–22. Driver-only13–17 remain held. Existence below is not blanket acceptance of every variant.

|Family / ID|Native evidence|Coverage / limitation|
|---|---|---|
|01 / SH-07|Customer/staff entry and authorised-workspace boundary33710|Customer entry/dual-authorised condition exists; workspace transition ends at the held Driver boundary. No role is granted. A full later-role destination is deliberately not built.|
|02 / SH-08|3727 location;12498 camera; denied/manual states|Explanation, denial/recovery and OS-return boundaries; real OS prompts are external and untested.|
|03 / SH-09|3740/3752 discard;33674 dirty contact;33704 sign-out|Cancel/keep/discard/sign-out; no Driver offline policy decision.|
|04 / CU-05|3804/3839/3876/3913;4398 Shop|Contact/access notes, entered values, lower content and validation.|
|05 / CU-06|3790 chooser;34492 authorised site|Business/site context and revoked/unauthorised variants; no invented membership grant.|
|06 / BK-07|7413, compact/enlarged siblings|Optional quantities/decline/availability; adds its sample fee once and includes rubbish at retrieval.|
|07 / BK-11|12481 and expiry/reconfirmation variants|Hold/recheck/payment interruption guards; duration/capacity rules remain O4.|
|08 / BK-15|19694;27 amendment15114? see root15059|Date/amendment/consequence review; policy-dependent cancellation/decrease branches stop for O3/O6 instead of inventing refunds.|
|09 / PL-05|26223/26237|Management/proposed affected-date review; completion remains isolated under O1/O3/O6.|
|10 / BN-04|26245 and34 identification/history|Identity/ownership context exists; final ordinary-bin issuance/retrieval terms and request outcome remain O2. Do not call that settled.|
|11 / AC-02|33655/33680/33692|Contact/email changes, verification, dirty/error/retry patterns; actual keyboards/providers untested.|
|12 / AC-09|38835/38848/38865/38879/38891 plus wrong/expired/failed verification|Authored normal/compact/enlarged; confirmation, identity, Cancel, Submit, pending/failure/retry freshly checked as described above.|
|18 / CU-02|26255 detail;26264 filter;38 preferences|Related-record navigation, unread/read and permission settings; all13 deep-link branches evaluated statically.|
|19 / CU-03|3790/12490/19678|Existing location selection across booking/plan contexts; Spintex / Baatsona and Home/Shop retained.|
|20 / HI-01|12535/13533;23 filter controls|Location/status/history filters and meaningful empty results.|
|21 / BK-09|12464 and OS-picker boundary12543|Optional source/capture/media entry, cancellation/permission boundaries.|
|22 / BK-09|12474 preview, remove and completed-pickup unavailable states|Media removal/preview; collection completion hides pickup media independently of washing/return.|

State-only SH-10 appears through loading/offline/retry/empty/denied/unavailable scenes on the hosts. The required Home and enlarged-text gaps below prevent a full coverage sign-off. Policy-bound alternatives are intentionally labelled externally; frozen layout studies are not fully linked alternative journeys.

## Journey checks

[Saved action-evaluation results and traces](../design/automation/mobile-m4-43-45-v02/static-journey-results.json) cover all13 requested groups and additional regressions. All pass their bounded assertions after corrections. They do not certify every possible combination of synthetic fixtures.

|Journey|Static/action result|Actual FigCraft evidence|
|---|---|---|
|J01 Splash → first use → Home|Pass; no paid plan/bin/booking created by verification.|Fresh14–19: timed splash reaches Welcome; registration/code/success lead to empty Home; Account shows no active plan/no bins.|
|J02 Returning sign-in and recovery|Both passes; eligible draft context retained, no registration celebration.|Historical07–12 v0.2 playback remains applicable; not freshly replayed in this audit.|
|J03 Location → bins → waste → date|Shop selection and8 Market Lane retained; pass.|Historical07–12 map/manual/Shop/Home playback; fresh33 verifies Shop8 Market Lane in20. Full path not clicked again from the location editor.|
|J04 Loose load → optional vehicle|Pass with required description and compatible transport; incompatible selection remains guarded.|Historical13–18 v0.4 playback/static card evidence; not freshly replayed.|
|J05 Washing/temp/return|Zero/partial/all assertions; custom35 → wash42 → optional temp50; return remains separate.|Historical13–18 v0.4 controls/scroll/charges. Fresh25–26 checks current-record washing and exits; not all washing quantities re-clicked.|
|J06 Media → review → payment → confirmation|Pass; verified check precedes one confirmation; GH₵42 retained.|Historical19–24 v0.3 connected payment/confirmation proof. Fresh19 skip →20 Shop review. No live charge.|
|J07 Confirmation/history/details|Pass with same reference; washing/report/Back keep selected record.|Fresh25–30 current detail → washing → same detail → owned-record report → Back; old held boundary reproduced before repair in01.|
|J08 Catalogue/config/four dates/payment|Pass; edited configuration/dates/price retained; no unrelated bin events.|Fresh20–23 monthly four-date/mock-return/check sequence. Isolated post-fix31–32 confirms paid plan remains separate from no-bin state.|
|J09 Active plan/remaining/renewal|Two of four remain; unavailable-date guard passes.|Fresh24 shows unchanged allowance and unavailable-date gate. Historical31–36 v0.2 covers ready four-date review/payment variants.|
|J10 Bin/washing/original return/temp retrieval|Pass; DMP-M01 and TMP-M01 stay separate; no customer handover completion.|Historical31–36 v0.2 physical-outcome fixtures; fresh25–26 verifies booking-origin wash record. Later physical outcomes were not all re-clicked.|
|J11 Notifications/owned records|All13 destination branches pass; support reference repaired.|Fresh34–35 notificationISS-021 opensISS-021, same date/context. Other deep links use historical evidence plus current stored actions.|
|J12 Account/preferences/help/issues|Pass; existing topic/report/submit/detail paths resolve.|Historical37–42 v0.2 preference/topic/report/detail playback; fresh27–30 current booking-origin report/validation/Back. Every preference/topic not re-clicked.|
|J13 Information/deletion/status|Pass; Cancel/identity/submission/request status and entitlement snapshot assertions.|Fresh02–13 and36–39: full normal confirmation/identity/Submit/pending/received/status; submission-failure recovery and actual AC-09 failure-sheet retry.|

Fresh captures are in [playback](../design/automation/mobile-m4-43-45-v02/playback/). Captures18–19 establish empty service state; the empty-bin footer wording was corrected afterwards and checked in native actions, so that earlier footer is not final visual evidence. Captures31–32 use an explicitly preconfigured verified-payment/no-bin fixture, not a second real authentication/payment transaction. Captures36–39 start from an explicitly already-verified AC-09 fixture to isolate failure/retry. Earlier native documents remain historical snapshots, not the integrated final revision.

## Findings and corrections

Severity follows the owner: critical affects booking/payment or important record truth/essential journeys; major covers missing required coverage, inaccessible/unusable states or inconsistent selections; minor covers non-blocking presentation.

|Finding|Severity / exact references|Result|
|---|---|---|
|C1 Shop became Home's address in downstream macros|Critical;12–24; bkLocation/m3LocationText; Shop literal22 Baatsona Road|Corrected to Mensah Stores ·8 Market Lane while Home remains22 Baatsona Road. Fresh33 and static full Shop trace pass.|
|C2 Essential later-Customer links still reached a held placeholder|Critical;24 Report13699/9016,20 change guards,21 state6 help branch|Reconnected to existing40/24/39. Booking-origin report keeps reference/address/date, requires a chosen category and does not claim an unrelated return. Fresh27–30 passes.|
|C3 Washing exits lost their booking origin|Critical;24 washing9035;26 Back15001/footer15009|Existing entry hydration was already correct. Corrected Back/footer to the same selected booking; bin-service entry still leads to35. Fresh25–26 passes.|
|C4 First-use account inherited paid/physical review fixtures|Critical;02 Get started471;06/37/31/33/36/44|Scoped first-use resets to no subscription/bins/notices; linked Home Plans; no-bin action goes to Plans; fresh Help has no preselected unassigned bin. Deletion distinguishes no services from a subsequently purchased four-collection plan and freezes its submitted count. Fresh17–19 plus saved-action regressions pass.|
|C5 Paid-plan handoff reset unrelated bin progress and discarded reviewed configuration|Critical;30 result19809 →31|Activation now copies plan-only fields, selected location/bins/waste/four dates/quoted amount; it does not create physical washing or temporary handovers. Proposed sample renewal amount retains the reviewed configuration; date/payment review remains mandatory and no business rate/renewal rule is approved. Fresh31–32 and changed-quantity static assertions pass.|
|C6 Support notification and issue disagreed|Critical;36 row21886/modal26255 →42|Replaced SUP-DEMO-01 withISS-021 and matching15Feb12:20 update. Corrected row order in current copies. Fresh34–35 opens the matching issue; final36 export shows the chronological position.|
|M1 Required Home state coverage missing|**Major — acceptance blocker.**06/CU-01, roots572/12587; compare design-order required variants.|Empty and confirmed-booking Home exist. Active four-collection-plan, no-next-pickup for an existing customer, washing pending, return due and payment-issue Home presentations are not authored as dedicated current states. Recommend add these within the accepted system and link the matching records; do not redesign Home broadly.|
|M2 Enlarged entry studies missing|**Major — acceptance blocker.**02/SH-02,04/SH-04,05/SH-05.|Compact roots1236/1289/1331 exist; explicit enlarged-text studies for these three are absent. Recommend create them with readable wrapping, safe-area/control clearance and static success recovery, including verification error states.03 and06 enlarged studies do not prove these screens.|
|M3 Eligible-record picker isolation incomplete|**Major — acceptance blocker.**40/AC-05; concern33754 and related-record33786.|Fresh default report is now generic/no linked record. Explicit picker options still expose seeded February bin/booking/payment records without filtering against the new-account fixture. Recommend filter by that fixture's actual eligible records and provide the concise empty/recovery state. This is prototype fixture isolation, not tested server authorisation. No broad form redesign performed.|
|N1 Validation can begin below the fold|Minor;40 error30166 after category/description validation.|Fresh28–29 required scrolling to reveal existing feedback; feedback is readable/reachable above Submit. Recommend scroll/focus the error or field when displayed, preserving retained values. Native focus/announcement requires later runtime testing.|
|N2 Vehicle selected-card deselection|Minor;15/BK-04 transport-card stored actions.|Static inspection allows deselecting a selected transport, then Continue shows a compatibility prompt. Recommend preserve a selected radio choice when it is tapped again. No pricing/capability or approved card layout was changed.|

No uncorrected critical defect was identified in the bounded checks above. This is not proof against all combinations. M1–M3 remain open; previously approved layouts were not broadly redesigned. The broader sign-off must wait for those coverage/fixture corrections and review. Shared authorisation, O2 issuance and other policy-bound completions also remain explicitly limited as listed above.

## Shared example and business-rule audit

- Ama Mensah/ama@example.com remain synthetic. Entered email values and functional addresses were retained. Home is22 Baatsona Road; Shop/Mensah Stores is8 Market Lane; both use **Spintex / Baatsona**. Sector B/C were not introduced as service subareas.
- November DEMO-0042 scheduled paygo booking and February COL-FEB-02 completed monthly visit are different scenarios. Corrected links preserve the chosen record; one is not used as the other's progress. February monthly dates remain5/12/19/26; two completed/two remaining is the review fixture. A newly purchased package has zero completed/four remaining and its reviewed dates/configuration.
- Quotes use existing synthetic rates: ordinary Medium20; custom date15; optional washing7 gives42; optional temporary8 gives50. Package4×20=80 is illustrative. This audit approves no business tariff, deposit, refund or new vehicle capability.
- Payment return and app-owned verification remain distinct; pending/failed/unverified paths do not confirm a booking or grant a package. Covered-booking and paid-extra variants remain. Admin assignment stays internal; customer confirmation has no wait-for-driver-assignment state. Staff entry never grants a role.
- DMP-M01 is the same company-owned original; TMP-M01 is temporary. Onsite emptying, taking/washing, original return and temporary retrieval are independent. Optional temporary fee includes any rubbish at retrieval; no second waste charge was added. Return remains owed without another paid collection.
- Completed pickup media is unavailable independently of washing/return. This is a mock presentation of the required lifecycle, not proof of device/cache/provider deletion.

## Visual system, skills and inspection

Both approved reference images were opened. All15 acceptance boards were visually inspected; changed31/36 individual exports were opened singly, as were selected compact/enlarged/full-content43–45 and AC-09 exports. Current44 scroll playback confirms all service responsibility text and the request action can be reached. Historical13–18 v0.4 evidence covers the complete Large card, quantity controls, footer clearance and compact/enlarged scroll studies; it was not a fresh native-device test here.

The established black/charcoal surfaces, white Poppins hierarchy, grey borders, rounded controls, monochrome character art, coloured bin/vehicle illustrations and restrained green success accent were preserved. Decorative official logo stays Splash-only; no promotional subtitles/repeated branding were added. New31 address text grows within its existing auto layout. Final exports inspected show no newly introduced clipping in those changed areas. Full-content previews expand the inspection canvas; they do not show that everything fits an initial phone viewport.

|Actual installed skill|Version / definition|Concrete use|
|---|---|---|
|design-taste-frontend|No version declared; C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md|Brief-first/reference-led restraint, incumbent typography/alignment and local changes. Its stated website/multi-step-product exclusion was respected; no marketing layout/default palette was imported.|
|ui-ux-pro-max|No version declared; C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md; references/pro-rules.md and quick-reference.md|Mobile retained state, optional versus selected services, feedback/recovery, scroll/fixed-action clearance, meaningful empty states and touch-target/safe-area planning. This informed the actual record-preservation and first-use fixes.|
|impeccable|4.0.4; C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md; reference/polish.md and audit.native.md|Narrow cause-level refinement and actual rendered/path inspection; separated design evidence from technical certification. audit.native is code-level guidance: no native-source score, browser detector or performance/accessibility certification was fabricated for a FigCraft artifact.|

## Unresolved policies

|Policy|Unresolved scope|
|---|---|
${policy}

Unapproved legal text remains externally identified in this report and the individual M4 review. Removing the customer-facing draft label is not legal approval. Statuses are synthetic scenarios, not operational promises. Weekly launch scope remains; unpublished/configuration-pending examples do not remove that requirement.

## Untested areas and later implementation risks

Not run: React Native/Expo or browser frontend runtime; physical Android/iOS devices; actual font scaling/Dynamic Type, safe-area APIs, OS keyboard/IME/paste/autofill; TalkBack/VoiceOver traversal/focus/live announcements; Android system/predictive Back or iOS edge swipe; actual camera/location/push permission settings; provider authentication/email/payment; real capacity, storage, support, deletion or media cleanup. No screen-reader/native-runtime/provider acceptance is implied.

Not every frozen state, maximum text case, keyboard study, denied/revoked role or error branch was individually opened or replayed. Compact/enlarged states on most frames are layout studies; many are not whole linked alternative journeys. Historical evidence is carried forward only for unchanged features and retains its stated limits. Cross-batch data/authorisation must be implemented using typed fixtures and isolated mock interfaces later, then verified on target platforms after prototype approval.

**Handoff: BLOCKED for complete Customer acceptance by M1–M3.** Part A is delivered for review in v0.2; the audit is complete within the stated evidence limits. Stop at45. Driver46–60, Admin, public web construction, coded frontends and backend remain held. Owner review of this report does not silently accept missing coverage or resolve O1–O8.
`;
const readable=t=>t.replace(/\b(All|all|contains|has|exactly|through|after|before|Stop|stop|frames|frame|screens|screen|root|FigCraft|mode|the|The|with|on|On)(?=\d)/g,'$1 ').replace(/\b(\d+)(?= PNG|PNGs|scene|screen|primaries|cases|collections|variables|main|sheet)/g,'$1 ').replaceAll('mcp --attach7979','mcp --attach 7979').replace(/ +/g,' ');
report=readable(report.replace('19694;27 amendment15114? see root15059','19694;27 amendment15059'));
fs.writeFileSync('docs/DumpIt-Customer-Prototype-Acceptance-v0.1.md',report);
const review=`# Customer43–45 v0.2 · final correction and audit delivery

19 November2026. The owner accepted43–45 v0.1 visual direction subject to these corrections and AC-09 verification. The corrections are saved in [editable v0.2](DumpIt-mobile-M4-43-45-v0.2.figcraft); v0.1 and all earlier native files/assets remain preserved. Complete Customer acceptance is **BLOCKED**, as documented in the [consolidated audit](../docs/DumpIt-Customer-Prototype-Acceptance-v0.1.md), by missing Home variants, missing enlarged02/04/05 studies and incomplete eligibility isolation in40's record pickers. No later stage is authorised.

|Screen|Exact correction|Preview|
|---|---|---|
|43 / AC-07|Removed customer-facing draft information labels; navigation and spacing retained. Legal/privacy/service/retention copy remains unapproved in external review documentation.|[43](exports/mobile-M4-43-45-v0.2/43-primary.png)|
|44 / AC-08|Return & retrieval explicitly assigns return of DMP-M01 and retrieval of TMP-M01 to Dumpiit. Two remaining collections and initiation despite outstanding services remain.|[44](exports/mobile-M4-43-45-v0.2/44-primary.png)|
|45 / AC-10|Request received remains; exact explanation Account deletion is not yet complete. Same reference/date/services/support; Check status opens the meaningful simulated service-action state.|[45](exports/mobile-M4-43-45-v0.2/45-primary.png)|

[Fresh three-screen overview](exports/mobile-M4-43-45-v0.2/M4-43-45-three-screen-overview.png) · [AC-09 verified wording](exports/mobile-M4-43-45-v0.2/AC-09/normal-verified.png) · [pending](exports/mobile-M4-43-45-v0.2/AC-09/normal-pending.png) · [failure](exports/mobile-M4-43-45-v0.2/AC-09/normal-failure.png) · [manifest](automation/mobile-m4-43-45-v02/export-manifest.json).

Actual visible FigCraft playback checked Cancel without submission; synthetic code verification; final Submit; one disabled pending control; Request received; meaningful Check status; failure and retry. The actual AC-09 failure sheet was also exercised from an isolated already-verified synthetic fixture and recovered to Request received. No account/services were really deleted or cancelled. Wrong/expired/failed verification states are authored/exported; every alternative was not replayed. Subscription cancellation remains separate.

The acceptance audit also corrected six critical cross-batch integration findings in v0.2: Shop address retention; stale held destinations; washing Back/footer record retention; first-use paid/bin fixture leakage; paid-plan configuration/physical-state separation; and support notification/issue identity. Fresh playback and read-only action assertions are distinguished in the consolidated report. Sample prices remain unapproved rates.

All88 revision PNGs and60 acceptance PNGs were exported through FigCraft. All45 main views were visually reviewed in boards; selected changed individual/compact/enlarged/full-content/sheet exports were inspected, not every image individually. The native revision was saved and actually reloaded from disk. ${preserved.length}/${preserved.length} preserved native/asset baseline hashes match.

Actual installed skills used: design-taste-frontend and ui-ux-pro-max at C:/Users/Nana Kwadwo/.codex/skills/{skill}/SKILL.md (no versions declared); impeccable4.0.4 at C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md. Exact paths, relevant references and concrete decisions are in the consolidated audit. Black/charcoal/Poppins/white action direction is preserved; no broad approved-screen redesign.

O1–O8, final legal wording, retention, dual-role identity scope, service coordination and support configuration remain unresolved. No native-runtime, OS-keyboard, screen-reader, provider, real deletion or backend tests ran. The full delivery order remains prototypes approved → all frontends accepted with mock data → backend integration. Stop45.

---

## Historical v0.1 review — preserved

`;
const prior=fs.readFileSync('design/checkpoints/2026-11-19-before-customer-acceptance/design__M4-43-45-review.md','utf8');fs.writeFileSync('design/M4-43-45-review.md',readable(review)+prior);
const active='On19 November2026 the owner accepted43–45 v0.1 visual direction subject to final copy corrections and AC-09 verification. Those corrections and the Customer acceptance audit are delivered in design/DumpIt-mobile-M4-43-45-v0.2.figcraft and docs/DumpIt-Customer-Prototype-Acceptance-v0.1.md. Complete Customer acceptance is BLOCKED by missing Home state coverage, missing enlarged02/04/05 studies and incomplete eligibility filtering in40\'s fixture pickers. The six identified critical cross-batch defects were corrected; no broad approved-screen redesign was undertaken. Stop after45 and the audit. Driver46–60, Admin, public web construction, coded frontends and backend remain held. Preserve earlier documents/assets; counts remain60 main screens and22 sheet families. O1–O8, legal copy, retention, dual-role identity handling, service coordination and support configuration remain unresolved. No native-runtime, accessibility or provider acceptance is implied.';
for(const f of['AGENTS.md','PRODUCT.md','docs/DumpIt-decisions.md','docs/DumpIt-mobile-design-order.md']){let t=fs.readFileSync(f,'utf8');const re=/On18 November2026 the owner accepted37–42 v0\.2 visual direction for progression[^\r\n]*/;if(!re.test(t))throw Error('Expected current stage missing in '+f);t=t.replace(re,active).replace('## Current owner progression —43–45','## Current Customer acceptance audit —43–45 v0.2');if(f.endsWith('design-order.md'))t=t.replace(/\*\*Status:\*\*37–42 v0\.2 visual direction[^\r\n]*/,'**Status:**43–45 v0.2 corrections and Customer acceptance audit delivered. Complete Customer acceptance BLOCKED by the exact major gaps in the consolidated audit. Stop45; all later stages held.');fs.writeFileSync(f,t);}
let inv=fs.readFileSync('docs/DumpIt-screen-inventory-v0.1.md','utf8');inv=inv.replace(/\*\*Current numbered batch \(18 November2026\):\*\*[^\r\n]*/,'**Current Customer audit (19 November2026):**45 primaries exist in design/DumpIt-mobile-M4-43-45-v0.2.figcraft. Final43–45 corrections and AC-09 checks are delivered. Complete acceptance BLOCKED by required Home variants, enlarged02/04/05 studies and40 fixture eligibility. See docs/DumpIt-Customer-Prototype-Acceptance-v0.1.md for exact findings/evidence. Counts60 mobile mains/22 sheet families remain unchanged. Stop45; later roles/implementation held.');fs.writeFileSync('docs/DumpIt-screen-inventory-v0.1.md',inv);
fs.writeFileSync(dir+'playback-observations.json',JSON.stringify({method:'Actual Windows FigCraft presenter pointer actions observed through CUA; fixture setups explicitly separated.',captures:files(dir+'playback').filter(f=>f.endsWith('.png')),freshJourneys:['J01 first use/no paid services','J07 booking/washing/report/back','J08 plan purchase and isolated post-fix activation/no-bin state','J09 unavailable renewal-date view','J11 matching support notification','J13 Cancel/identity/Submit/pending/received/Check status/AC09 failure/retry'],notClaimed:['Every branch replayed','Android/iOS runtime','OS keyboard','screen reader','live providers','real deletion'],notes:['Earlier no-bin footer capture is state proof only; footer label corrected later.','Paid-plan handoff and AC09 failure used explicitly preconfigured isolated mock fixtures.']},null,2));
console.log(JSON.stringify({report:'docs/DumpIt-Customer-Prototype-Acceptance-v0.1.md',status:summary.status,preserved:preserved.filter(p=>p.unchanged).length,totalPreserved:preserved.length,pngs:exports.length,invalidPngs:exports.filter(p=>!p.valid).length,staticPassed:summary.staticEvaluation.passed,totalStatic:summary.staticEvaluation.cases}));
