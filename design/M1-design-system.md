# M1 — first-use visual decisions

Status: proposed for owner visual review. Scope: 01–06, their state variants and layout studies only.

## Approved official logo and copy cleanup — v0.4

The full mobile wordmark appears only on Splash. Use the supplied official `dumpiit` image: upright white letters and a green bin forming the “u.” Preserve `assets/dumpiit-official-logo-source.png` exactly, including its 3:1 aspect ratio and colours. The native master is `M1/Brand/Official dumpiit logo` (1489); its Splash instances use 342 × 114 and compact 335 × 111.67 bounds. Every later mobile screen uses a purpose heading and unbranded artwork. This governs future Customer and Driver screens and supersedes repeated branding in older references. Logo direction is approved; `DumpIt-mobile-M1-v0.4.figcraft` still awaits M1 visual approval. Screen 07 onward, Driver and Admin remain held.

Permanent copy rule: use concise purpose headings and essential content across Shared/Customer, Driver, Admin and website designs. Do not automatically add subtitles, promotion, introductory paragraphs or redundant helper copy. Retain useful labels, input requirements, actions, navigation, prices, dates, service statuses, errors, recovery, consent/privacy and accessibility information. Do not judge necessity by text colour or replace removed copy with filler. The owner rule takes priority over generic skill defaults.

Welcome has the single heading “Welcome,” illustration and existing actions. Registration keeps “Create your account,” the labelled email field and its actions/errors. Verification uses “Verify your email,” labelled code cells and entry/paste/change/resend/verify actions, without a standalone sample email or paste explanation. Success keeps “Email verified,” illustration/check and the Home transition/static alternative. Empty Home contains “Home,” notifications, “No pickups yet,” “Book your first pickup” and existing tabs. Compact and enlarged-text layouts reflow the same hierarchy. Necessary loading and failure feedback remains.

Use `assets/dumpit-verification-character-unbranded-v1.png` through the existing illustration component and foreground bin slices. Preserve `assets/dumpit-verification-character-v2.png` and previous native revisions. The derivative removes printed lettering without a covering patch or a palette change.

## Reference and skill application

The approved references supply the black canvas, quiet charcoal surfaces, white rounded sans lettering, fine outlines, generous grouping and shaded monochrome character. The rejected sample is preserved as evidence, not copied as the new baseline.

Use `ui-ux-pro-max` for native structure, visible form labels, inline errors, code paste, 48-point minimum targets and safe-area/keyboard boundaries. Its generated website hero/palette suggestions were rejected after a narrower retry still returned marketing patterns. Relevant native and authentication results, plus the local priority references, control instead.

Use applicable `design-taste-frontend` principles for reference-first judgement, one palette/radius grammar, typography hierarchy, alignment, and whitespace instead of unnecessary cards. This installed package explicitly excludes native mobile and multi-step forms; its web layouts, defaults, hover rules and website checklist do not apply.

Use Impeccable 4.0.4 in Operate mode: one type family, task-first hierarchy, purposeful empty state, clear recovery copy, limited decoration and one meaningful authored motion moment. The detailed existing owner brief supplies confirmed product context. No additional aesthetic interview or alternate-world exploration is needed for this specified reference-led batch.

## Tokens

- Typography: Poppins; 30/40 page title, 28/36 heading, 22/30 section, 16/24 body/action, 14/20 supporting/field labels, 12/18 tab labels. The official logo is artwork, not a Poppins text replacement. Medium/SemiBold/Bold establish hierarchy. Compact studies preserve readable sizes; enlarged-text studies explicitly reflow.
- Spacing: 4, 8, 12, 16, 24, 32, 40 and 48. Standard gutters 24; compact gutters 20. Related field content stays close; separate tasks receive larger gaps.
- Colour roles: canvas `#070707`; surface `#191919`; raised `#242424`; primary text `#F6F6F6`; supporting `#B9B9B9`; placeholder `#A3A3A3`; control outline `#6F6F6F`; decorative divider `#424242`; success `#67D578`. Errors use explicit text and an alert icon with a high-contrast outline, preserving the monochrome palette.
- Shapes: fields 14 radius; buttons 16; meaningful grouped surfaces 24. No panel around every paragraph. Focus uses a 2-point light outline. Pressed and loading/disabled appearances remain stable in size.
- Controls: primary 56 high; standalone icon/text actions at least 48 high; at least 8 between targets. Email and code controls retain visible labels. The visually segmented code field represents one paste/autofill-capable native input at implementation time.
- Icons: official Tabler outline source SVGs, 24-point grid, consistent 2-point stroke. Small icons have larger hit areas. These shared prototype assets map to appropriate native affordances during implementation.
- Illustration: non-destructive shaded monochrome sibling asset derived from the approved verification concept. Bag and green check are separate editable native layers, not baked into the image.

## Journey and platform intent

01 → 02 → 03 → 04 → 05 → 06. Registration starts with email only; later profile completion is not a forced onboarding detour. Error scenes retain the entered email/code. A simulated accepted verification is required before celebration. Home is empty, with no plan or booking.

The normal verification storyboard releases a bag, drops it into the open bin, reveals the green check, then opens Home. The static reduced-motion result skips the drop and offers an explicit Home action. Timing is a proposed prototype treatment, not a service policy.

Driver entry explains company-authorised sign-in and is annotated to shared screen 07, which is outside M1. It never opens an existing Driver/Admin sample or grants access. Customer sign-in, booking and other Home destinations are likewise annotated to their numbered later Customer frames.

Standard layouts reserve top and bottom safe areas. Compact and enlarged-text frames are static layout evidence. At implementation time use native text styles/scaling, platform Back, insets and keyboard avoidance; these runtime behaviours are not certified by this prototype.
