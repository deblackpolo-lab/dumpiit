# B14 prototype evidence

Authorised scope: A70–A75 only, owner attachment f25aa4f1-0308-434a-b7fe-2e248242f04d. This folder contains native FigCraft authoring and inspection evidence, not product frontend/backend implementation.

Open `../../DumpIt-Admin-B14-A70-75-v0.1.figcraft` in the installed FigCraft copy. The saved landing is A70, baseline authorised test identity, with sample values. Review scenarios selects bounded fixtures for six workflows and failure/read-only/stale/denied states. The main native pages contain editable desktop frames, responsive studies, dialogs, review controls and the inherited component library.

`model.json` holds native document/layer/variable IDs. Document handles can change on reopen; native layer IDs remain. Do not replay one-shot authoring scripts against the existing document.

|Evidence|What it establishes|
|---|---|
|delivery-manifest.json|Native file and all38PNG dimensions/hashes,25 public and13 internal; save/reopen and preservation results|
|review-captures.json|Absolute final capture paths for independent review|
|native-playback.json|Six actually observed native presenter journeys; explicit final-addition and runtime limits|
|bounded-trees.json / bounded-readback.json|Actual saved native layer structure and557 handler nodes across41 trees|
|native-vars.json|Actual native prototype variable definitions|
|checks.json / additional-checks.json / coverage-checks.json|79 checks of read-back callback AST, not application/server tests|
|layout-checks.json|288 measured table cells and calculated contrast|
|master-comparison.json|38 inherited masters unchanged; zero new masters|
|preservation-before.json / preservation-after.json|2,957 baseline files unchanged|
|reopen-evidence.json|Native save/reopen clean, zero warnings, identical A70 compressed pixel data|
|provenance-scan.txt|All38 raster exports have origin metadata|

The `prepare`, `open-copy`, `build`, `prepare-build-fixes`, `apply`, `refine`, `refine-source`, `copy-final`, `coverage-final` and overview-creation scripts are **one-shot historical authoring steps**. Replaying them can duplicate or change the prototype. `runner`, `capture` and `reopen` also mutate prototype review state, selection, exports or file tabs; they are not passive checks. Do not run these while the owner is reviewing/typing or while native playback is being driven.

Read-only verification uses `read-state`, `read-bounded`, `checks`, `additional-checks`, `coverage-checks`, `layout-checks`, `master-evidence`, `preserve` and `final-evidence`, with the qualification that evidence files are refreshed. `Sim` interprets actual read-back native AST for bounded fixture assertions. It is not a replacement application or a claim of live permission, import, job, accounting, storage or provider correctness.

Independent finish/system comparisons are under `.impeccable/review/admin-b14/` at the project root. Owner review remains required. No full Admin acceptance audit, public companion construction, frontends, migrations, backend or provider work is authorised by this evidence package.
