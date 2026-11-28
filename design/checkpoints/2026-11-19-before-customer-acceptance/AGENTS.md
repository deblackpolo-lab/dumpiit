# DumpIt — instructions for Codex

## Project and current stage

DumpIt is a company-operated waste collection service starting around Spintex, Ghana. Customers and authorised company drivers use different workspaces in **one Android/iOS mobile app**. Super Admin uses a separate web dashboard and assigns work internally by communities/subareas.

The owner prefers **frontend first**. Work in this order:

1. Reuse the installed FigCraft app and working connection. Resolve only checks that remain unverified.
2. Start at splash and finish all Shared/Customer prototypes, required sheets and variants. Review the initial coherent entry flow first, then present the complete Customer experience for acceptance.
3. After Customer acceptance, complete and review all Driver prototypes, reusing shared entry and components.
4. Begin Super Admin only after both mobile experiences are complete and accepted. Finish Admin and the public companion pages, then review the complete prototype set.
5. After all prototypes are approved, implement all frontends with mock data and review them on their target platforms.
6. Begin business-backend implementation and provider integration after the owner accepts the complete frontends.

The owner rejected the earlier representative visual quality and Codex's early move into Admin. The Shared/Customer sequence and the latest batch authorisation below now govern the work. The earlier one-Customer/one-Driver/one-Admin sample instruction is explicitly withdrawn. Hold existing Driver/Admin work; preserve it without further design changes until its stage. Do not assign later-role design to a parallel agent. Routine fixes within the active stage are authorised; do not claim owner acceptance without an actual owner decision.

Use `docs/DumpIt-mobile-design-order.md` as the numbered execution register. Full screens, overlays, variants and reused frames are different counts. This remains prototype work, not permission to scaffold the product or connect backend services.

The owner accepted Customer 19–24 v0.3 visual direction on 18 November 2026 after both requested export checks passed: no green customer outline/unintended placeholder on 19; itemised 20 + 15 + 7 = 42 and original-bin return accessible before payment on 20.

On18 November2026 the owner accepted37–42 v0.2 visual direction for progression and authorised exactly43/AC-07 Privacy & Service Information,44/AC-08 Account Deletion,45/AC-10 Deletion Request Status and the associated AC-09 confirmation/identity-verification sheet and variants. Active document: design/DumpIt-mobile-M4-43-45-v0.1.figcraft. This new batch awaits owner visual review; the complete Customer experience is not yet accepted. Stop after45. Driver, Admin, public web construction, coded frontends and backend remain held. Preserve all earlier designs/assets;60 main screens and22 additional sheet families remain unchanged. Legal copy, retention, dual-role identity handling, service coordination and O1–O8 remain unresolved. No native-runtime, accessibility or provider acceptance is implied.

## Read first

Read these existing documents in order for the initial handoff:

1. `docs/DumpIt-decisions.md` — confirmed owner decisions and visual direction.
2. `docs/DumpIt-mobile-design-order.md` — mandatory role order, proposed numbered mobile screens, quality checkpoints and the current correction task.
3. `docs/DumpIt-PRD-v0.1.md` — scope, roles and requirements.
4. `docs/DumpIt-business-rules-v0.1.md` — booking, service, payment, inventory and finance behaviour.
5. `docs/DumpIt-screen-inventory-v0.1.md` — complete coverage, screen IDs, variants and review scenarios.
6. `docs/DumpIt-roadmap-v0.1.md` — delivery sequence and acceptance.
7. `docs/DumpIt-FigCraft-setup-v0.1.md` — installed-copy connection guide; use for an actual connection issue, not to repeat successful setup.

`docs/DumpIt-database-design-v0.1.md` is a logical planning reference. Read relevant sections when needed; its presence does not authorise creating schemas, migrations or provider projects now.

Keep confirmed decisions separate from proposals and open policies O1–O8. Latest explicit owner instructions control. Do not turn sample prices, renewal dates, deposits, refunds or bin-return arrangements into approved policies.

## Required design skills and evidence

The owner says Taste, UI UX Pro Max and Impeccable are installed locally. Locate and read the actual `SKILL.md` files and the relevant references; report the exact skill names, locations and versions when available. Do not infer the Taste package from its nickname. If a required skill cannot be found after checking its installed locations/aliases, report that specifically; do not claim to have used it. Preserve existing installations rather than reinstalling them blindly.

Use UI UX Pro Max for mobile structure, interaction, forms, navigation and accessible controls; applicable Taste principles for concrete visual character, typography, spacing and alignment; and Impeccable for task-focused composition, critique and refinement. Read the installed skill before choosing its commands. User references, current business rules and the active prototype stage take precedence over generic or website-specific defaults. Native-app and web-admin guidance are applied at their respective stages.

Perform actual drawing through FigCraft MCP. A browser/DOM/native-runtime checker cannot certify a static prototype; mark such checks as not run until a corresponding frontend exists. Do not scaffold a website just to satisfy a code-oriented skill. Record the few design decisions the skills informed, the visible evidence reviewed, and the corrections made.

## Visual references

Open these actual local images before designing:

- `design/references/workouts-style-reference.jpg` — the owner's chosen style reference.
- `design/references/approved-dumpit-concept.png` — the approved two-screen visual concept.

Use black backgrounds, white text, charcoal panels, restrained grey outlines, rounded corners and mostly monochrome illustrations. Green is a restrained success accent. Establish consistent typography, spacing, controls and components before expanding the screen set. Use the references for visual language; the concept's example records are illustrative data.

Owner mobile branding rule: the full decorative wordmark appears only on Splash. Use the supplied official `dumpiit` logo, with upright white lettering and the green dustbin forming the “u,” from `design/assets/dumpiit-official-logo-source.png`. Preserve its aspect ratio and supplied colours; do not retype or redraw it. The native reusable component is `M1/Brand/Official dumpiit logo`. Use this asset for an actual logo placement when that surface is authorised. The logo and visible M1 v0.4 direction are approved; later screen batches still require review. After Splash use purpose headings, with no repeated name in headers, welcome messages or decorative artwork. Keep Welcome, verification success and Home illustrations unbranded. Apply this to future Customer and Driver screens; it supersedes repeated branding in older references and the earlier request to leave Splash unchanged.

## Permanent interface copy rule

Use concise, purpose-led headings and essential content throughout future Shared/Customer, Driver, Admin and website designs. Remove nonessential introductions, promotional copy, decorative text above headings and redundant explanations beneath headings or controls. Do not automatically add subtitles or replace removed copy with equivalent filler. Retain field labels/input requirements, actions/navigation, prices/charges/dates/collection details, meaningful service statuses, validation/recovery feedback and required consent, privacy and accessibility information. Judge text by its purpose, not its secondary colour. This explicit owner rule takes priority over generic skill suggestions. In M1, standalone verification fixture addresses are removed; entered email values inside account/email fields remain.

After successful email verification, the requested animation shows a man dropping rubbish into a bin, followed by a green check and navigation to the appropriate dashboard. Include a reduced-motion alternative. Verification alone creates no paid subscription or booking.

Design native mobile navigation, safe areas, keyboard behaviour, enlarged-text layouts, accessible labels and relevant Android/iOS variants. Admin needs usable desktop/tablet tables, filters and forms. Preserve a readable dark theme for outdoor driver use. Use native OS permission dialogs at implementation time and design explanations/denied states around them.

The established service-area example is **Community: Spintex; Subarea: Baatsona**, displayed as **Spintex / Baatsona** in the combined selector and summaries. Sector B/C are not configured example subareas. Preserve entered email/address values, draft and meaningful coverage states. A sole eligible pay-as-you-go service is a noninteractive summary, without a redundant price sentence; retain selection controls for genuinely multiple eligible services.

## Business rules that must survive every screen

- Admin assignment stays internal. A confirmed paid booking is acknowledged without a customer-facing wait for driver assignment. Booking/payment confirmation is distinct from completed waste collection.
- Driver entry requires company authorisation. Choosing a role does not grant permissions; there is no public collector marketplace at launch.
- Weekly, monthly and pay-as-you-go options are in launch scope. The confirmed monthly package has exactly four collections on a selected available weekday. Do not invent a 28-day billing period or a fifth-weekday policy.
- Pricing is automatic from configured service rules. Prototype rates and quotes use clearly identified sample data.
- DumpIt-supplied bins remain DumpIt property. Waste is emptied onsite. Washing, temporary-bin provision and original-bin return are separately tracked activities.
- Temporary bins during washing are optional and carry an additional fee. That fee includes the rubbish inside the temporary bin when it is retrieved; do not add a second waste collection charge for it.
- Initial waste collection can finish while washing/return remains outstanding. Show bin-taken and handover progress accurately, including per-bin partial outcomes. Returns remain owed even without another paid collection.
- Customer pickup photos/videos are scheduled for automatic deletion on pickup completion, independently of washing/return. During frontend development this is a mock state, not a real deletion claim.
- Include income, expenses, salaries, losses, inventory, bins, suppliers and office fuel in Admin. Fuel bought, fuel issued and fuel actually consumed are distinct; do not double-count them.

## FigCraft connection and verification

The owner reports that FigCraft is installed on Windows. Locate the actual `figcraft.exe` and `figcraft-cli.exe`; inspect their version/help and determine whether Codex runs natively or through WSL. Reuse the installation. Do not assume earlier portable example paths exist.

Use attached mode so the owner can see changes. The researched launch shape is `figcraft.exe --control 7979`; the MCP command is the actual CLI executable with arguments `mcp --attach 7979`. Verify support in the installed copy. Keep the selected port consistent and preserve unsaved design work before relaunching.

Preserve existing Codex settings and use one appropriate MCP entry. Prefer a project-scoped entry when supported in the trusted workspace. If new tools require a session restart, explain that step; do not claim a connection succeeded merely because configuration was written.

If still needed, verify inspect/edit/render/save/reopen/PNG export on the active Shared/Customer flow. Reuse successful local evidence. Never create a Driver or Admin sample ahead of its stage to prove the tool works. After uncertain tool failures inspect the document before replaying edits.

## Later frontend implementation

The mobile stack remains **React Native + Expo + TypeScript** for both Android and iOS. Use a separate **React + TypeScript** web frontend for Admin; select its build tooling when that stage begins. FigCraft's inspected React export is web code, not a React Native app. Implement native mobile components from the approved designs and assets.

Use typed fixtures and mock service interfaces for frontend review. Planned Clerk, Paystack, Supabase, Resend and Cloudflare integrations belong to the later backend stage. Build the actual interaction and failure states during frontend work; connect real services after acceptance.

Keep native design documents under `design/`, exports under `design/exports/`, and reusable artwork under `design/assets/`. Report actual files, results and blockers in plain language. No secrets or live customer data are needed for prototype work.
