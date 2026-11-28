# Consolidated coded Admin audit — working record

Owner authority: attachment 3873adb7-10f6-4fa3-b53b-f55c966c194d, 28 November 2026 UTC. Audit only; historical FigCraft BLOCKED unchanged. No later development, providers, live operations or polish authorised.

Read: current AGENTS/PRODUCT, owner attachment, register and its machine source, all15 frontend reports, confirmed decisions/open O1–O8, historical FigCraft acceptance findings; current routes, domain, persistence and browser tests inspected. Additional source inspection continues where an individual workflow requires it.

Preservation checkpoints:2731 original design/assets/export files;2658 prior evidence/report files. Both baseline manifests are in this directory. Existing app uses schema13 and installed Chrome. No dependencies or FigCraft installation changed.

Audit-specific coverage:75 direct-load/reload/read-only hydration checks, emitted navigation graph, connected Dashboard→completion→handover, separately labelled earlier Ama lifecycle study, Back/Forward/session recovery, required Dispatch/Routes gaps, nine representative functional captures at1440/1366/1024. Existing206 assertions will execute afresh. Routine screenshot calls are now opt-in via DUMPIIT_CAPTURE_PREVIEWS=1; no old screenshot is deleted or replaced. All regression evidence is redirected here.

Initial observed issue: A06 /access has a sign-in h1/form but no main landmark; direct-load test expecting main fails. This is a small accessibility-semantic correction candidate, not evidence of missing sign-in functionality.

Potential Major gaps being reproduced: A04 general reassignment and A05 saved manual stop ordering are absent from the bounded implementation, though required in the authoritative register. Booking amendment/cancellation is explicitly unavailable while O3 remains unresolved; do not invent its effects to force acceptance.

The statements above record the initial baseline. Final outcome: BLOCKED on confirmed MAJ-A01/MAJ-A02. MIN-A01 was corrected by changing only the sign-in wrapper to a main landmark; MIN-A02 stale sidebar milestone copy remains nonblocking. The initial83-case run stopped at75 pass/5 fail/3 not run; dependent DOM-file and harness assumptions were corrected without weakening guards. Focused21/21 and final linked/keyboard4/4 pass. Final fresh complete Chrome301/301 (206 existing +95 distinct audit cases),574.1s,2 workers,0 failed/skipped/flaky. Unit/component334/334 across16 files, production TypeScript/build, ESLint and strict audit-test TypeScript pass. The301 include a successful reproduction of missing controls, not their acceptance. All108 frozen application/domain/browser-test/tooling files unchanged during final run. All10 inspected captures match saved final bytes. See the acceptance report and verification-summary.json for complete evidence. No next-stage work started.
