# Customer37–42 v0.1 — owner visual review

The owner approved31–36 v0.2 prototype visuals and authorised exactly37–42. This new batch is **pending owner visual approval**. Frame43–45, Driver, Super Admin, coded frontends and backend remain held. The delivery agreement remains all prototypes approved → all frontends accepted with mock data → backend integration. Complete Customer acceptance is still outstanding.

[Editable native document](DumpIt-mobile-M4-37-42-v0.1.figcraft) · [clean six-screen overview](exports/mobile-M4-37-42-v0.1/M4-37-42-six-screen-overview.png) · [96-file manifest](automation/mobile-m4-37-42/export-manifest.json) · [preservation/layout audit](automation/mobile-m4-37-42/final-audit.json)

|Screen / canonical ID|Primary preview|Full content|
|---|---|---|
|37 / AC-01 — Account|[Phone](exports/mobile-M4-37-42-v0.1/37-primary.png)|[Full scroll](exports/mobile-M4-37-42-v0.1/focused/37-main-full.png)|
|38 / AC-03 — Preferences|[Phone](exports/mobile-M4-37-42-v0.1/38-primary.png)|[Full scroll](exports/mobile-M4-37-42-v0.1/focused/38-main-full.png)|
|39 / AC-04 — Help & support|[Phone](exports/mobile-M4-37-42-v0.1/39-primary.png)|[Full scroll](exports/mobile-M4-37-42-v0.1/focused/39-main-full.png)|
|40 / AC-05 — Report an issue|[Phone](exports/mobile-M4-37-42-v0.1/40-primary.png)|[Full scroll](exports/mobile-M4-37-42-v0.1/focused/40-main-full.png)|
|41 / AC-06 — My issues|[Phone](exports/mobile-M4-37-42-v0.1/41-primary.png)|[Full scroll](exports/mobile-M4-37-42-v0.1/focused/41-main-full.png)|
|42 / AC-06 — Issue details|[Phone](exports/mobile-M4-37-42-v0.1/42-primary.png)|[Full scroll](exports/mobile-M4-37-42-v0.1/focused/42-main-full.png)|

The native includes six interactive primaries,36 frozen state studies,12 compact/enlarged studies,18 full-content studies, six overview copies and an IME geometry study. Sheets and review boundaries reuse existing families; no main-screen or global sheet-family count was added. The ledgers remain60 mains and22 additional sheet/dialog families. Full-content images are supplementary evidence, not initial phone viewports. Exports came from the saved/reopened native; early duplicate layout renders were moved to automation/first-review-round rather than left as conflicting current previews.

## Scope and content

**37 Account.** Name, entered email/phone, Household or Business context, contact edit, locations, subscriptions, bins, payment/receipt history, preferences, help, privacy/service information, deletion and sign out. Related navigation uses plain56-point rows, subtle separators and deliberate group spacing. There is no profile illustration or oversized identity card. [Business](exports/mobile-M4-37-42-v0.1/state/37-business.png) and [dual-authorised](exports/mobile-M4-37-42-v0.1/state/37-dual-authorised.png) are explicit sample variants. Household omits business/site fields. The live business fixture exposes only its already-authorised Shop context. Driver switching is an authorisation boundary and grants no permissions or Driver design. Privacy/deletion destinations are clearly marked43–45 boundaries. Contact editing includes invalid phone, recoverable save failure, unsaved-change confirmation and email-change verification/wrong/expired/resend paths. The existing verified email remains until the simulated confirmation.

**38 Preferences.** Collection reminders, service updates, payment/receipt and renewal notifications use compact switches. Device permission has a separate status and external settings-return boundary. Toggling an app preference never grants OS permission. [Denied](exports/mobile-M4-37-42-v0.1/state/38-denied.png), allowed, changed-in-settings, saved/failed update and reduced-motion variants are present. Booking/account links contain no notification-permission gate. Text size follows the device; no competing app font-size control was invented.

**39 Help.** Eight useful topics cover booking, payment/subscriptions, missed/delayed collection, washing, temporary bins, original return, damaged/missing bins and account help. Topic sheets link to reporting. Report an issue and View my issues are clear actions. Contact support opens an honest unconfigured-channel boundary, with the reporting route still available. No telephone number, address, operating hours or response-time guarantee was invented.

**40 Report.** Concern, category, linked record and description use labelled controls. Booking, assigned-bin, payment, subscription and general-service examples are separate. All seven requested category examples are selectable. The default DMP-M01 return report retains COL-FEB-02, the12February collection and15February09:00–12:00 appointment. Validation, submitting, retained failure and receipt confirmation are designed. There is no evidence-upload control or recreation of deleted pickup media. Submitting creates no refund, compensation, new charge or booking change.

**41–42 Issues.** Own-report list/filter and matching details show reference, category, related record, submitted date, status, original description, customer-visible updates and next action. Open, review, awaiting information, recovery scheduled and resolved scenarios remain distinct. Empty/loading/retrieval failure/unavailable states are included. [Empty list](exports/mobile-M4-37-42-v0.1/state/41-empty.png) · [open detail](exports/mobile-M4-37-42-v0.1/state/42-open.png) · [resolved detail](exports/mobile-M4-37-42-v0.1/state/42-resolved.png). Information requests and saved responses are issue-specific. ISS-014 asks which bin had waste remaining; the DMP-M01 return case asks for access instructions. Responses persist through Back/reopen. Internal dispatch and staff notes remain hidden.

The shared current service snapshot remains15February2027, with washed DMP-M01 ready but its physical return outstanding, and optional TMP-M01 separately awaiting retrieval. The16February recovery/resolved fixtures are explicitly separate later examples. Washing completion or assignment never resolves the return complaint. Resolved requires physical original handback; temporary retrieval is recorded separately. No new paid collection is required for the original return. All names/contact values, IDs, money, appointments and timing are synthetic. O1–O8 remain open.

## Actual checks and refinements

**Static inspection.** Opened both approved local reference images, the approved31–36 overview/36 export and the actual new main previews. Inspected normal, selected compact/enlarged, full Account, full compact report, full enlarged detail, denied-permission, resolved, overview and IME-study renders. Not every one of96PNGs received individual visual inspection. File validity, dimensions and hashes were checked for all96. Native geometry confirms independent clipped vertical content, safe-area intent,48-point minimum control targets,24/20 gutters and80/96 scroll end insets. The fixed report/list actions remain56 normal/64 enlarged with bottom clearance. Compact/enlarged studies demonstrate authored reflow, not OS text scaling.

Initial rendering exposed selector icons entering the auto-layout text flow, pointing upward and expanding controls. They now occupy an absolute trailing position with downward orientation; the rotated bounds were accounted for so enlarged text retains a clear gap. Other refinements kept contact/settings actions quiet, retained plain rows rather than decorative cards and supplied full-scroll evidence for lower controls.

**Visible FigCraft playback.**21 fresh JPG captures are under [playback](automation/mobile-m4-37-42/playback/). The final case-context captures were opened by the independent reviewer. Input fixtures choose synthetic text because this FigCraft prototype has no native keyboard/text-entry engine. Those boundaries are explicitly reviewer-only, not proposed shipped UI.

|Observed path|Result|
|---|---|
|Account → Edit contact → corrected sample phone|Edited value visible; Cancel opened unsaved-change confirmation; Keep editing retained it; Save updated Account with feedback.|
|Account → Preferences → reminder switch|Switch and saved feedback agreed; no device-permission grant.|
|Settings boundary → denied permission|Permission became denied while the reminder preference remained independently off. Real OS settings were not opened.|
|Help → Report DMP-M01 → Submit → My issues → Details|Matching original-return report/reference/context, with original return still outstanding.|
|Issue details scroll → Back|Complete lower update/next action readable; report remained in My issues.|
|ISS-014 → Respond → synthetic affected-bin reply → send → Back → reopen|Correct affected-bin prompt and acknowledgment, Being reviewed status and saved reply; no original-return copy leaked into this complaint.|
|Payment / Incorrect charge → Submit → My issues → reopen|Payment reference and description retained; no bin-return section or automatic remedy.|
|Compact and enlarged40 scroll|Full description reachable above fixed Submit, with readable selectors and trailing icons.|
|Approved36 final-row regression|Scrolled to final Payment confirmed record, PLAN-DEMO-01,GH₵80 and28Jan10:24; all fully above Mark all as read. Existing36 layout was preserved.|

Account save/preference/submission failure, email verification errors, all topic/category options, filters and later issue lifecycle fixtures are designed and source/native-inspected; their entire interaction paths were not all exercised during this pass. Denied permission leaving booking available was checked as an ungated linked-flow design, not as a native booking run under real denied permissions.

**Not run:** Android/iOS runtime, OS keyboard/IME avoidance, system Back/edge swipe, actual system insets/Dynamic Type, screen-reader traversal, real permission/settings changes, identity/email, notification transmission, support submission, payment/provider or backend tests. The [IME study](exports/mobile-M4-37-42-v0.1/compact/40-ime-avoidance-study.png) is a labelled geometry proposal. No real customer/support/account/custody/payment/media effect occurred.

## Installed skills and finish review

|Actual skill|Definition/version|Concrete decisions used|
|---|---|---|
|ui-ux-pro-max|C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md; no declared version|Native pro-rules/quick-reference:48-point targets, separate device permission/app preference, visible field labels, inline recovery, retained Back state and content/fixed-action clearance. Python/py aliases were inaccessible; no search result is claimed. Installed references were read directly.|
|design-taste-frontend|C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md; no declared version|Applicable brief/reference preservation, typography, grouping/alignment and removal of unnecessary containers. Its stated marketing scope/exclusion of multi-step product UI was respected; no website grammar/default palette was imported.|
|impeccable|C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md;4.0.4|Established-world extension, Operate/craft-floor/mobile guidance, bounded actual-render refinement and independent finish/documenter handoffs. Poppins/dark/white-action system and Splash-only logo preserved.|

The detector ran once on changed authoring sources; its two advisories were the editor backdrop#303030 and neutral overlay scrim#00000099. No new product palette was introduced. Both finish roles ran fresh independent contexts using installed4.0.4 degraded role references because their shipped agent roles were not loaded; this fallback is disclosed rather than represented as injected-role execution.

Final independent disposition: **ship**. [Verdict record](automation/mobile-m4-37-42/finish-review.md): all four material findings resolved—selector layout, non-return reopening, issue-specific response context and current design records. The response fix also retains saved replies/status. This internal review does not grant owner approval.

## Saved files and remaining boundaries

The existing attached FigCraft0.18.1 installation/control port7979 was reused on native Windows. The new native was saved and reopened cleanly. All169 checked earlier native documents/assets/references/approved31–36 exports match their checkpoint hashes; no previous node geometry or variable defaults changed in this new copy. Compatible interactions were added for Account, Preferences, support and Back context. The prior native files themselves remain unchanged. [Checkpoint](checkpoints/2026-11-18-before-37-42/) and preservation list are retained.

Remaining configuration gap: the real customer-support channel is not supplied. Support-evidence retention is unapproved and therefore omitted. Privacy/deletion43–45 is intentionally held; no deletion/retention policy is invented. O1–O8 remain unresolved. Your visual approval of37–42 is required before the next batch. No further screen, Driver/Admin design or implementation has begun.
