# Dumpiit — verified Admin V3 local checkpoint

Completed 3 December 2026 UTC. Owner authorised a clean local checkpoint after accepting the combined integration screenshot for this progression. **No main merge or GitHub push is authorised or performed.** This is a source checkpoint, not whole-Admin visual/functional acceptance or permission for backend/mobile work.

## Branch, baseline and scope

Branch `integration/admin-v3-header-dispatch`, in the existing `admin-v3-integration` worktree. Parent is **6244ececd5a29c5d4fdb849015a12375ae17b1c7**, also the inspected local main/origin-main value. Remote state was not refreshed. This parent predates accepted uncommitted local V3 work; the commit includes the verified current local foundation, rather than treating old main as the complete application.

The checkpoint preserves the global responsive sidebar, self-hosted Inter, shared controls/interaction styling, accepted Dashboard V3, Bookings/Booking Details V3, authoritative Header and approved integrated Dispatch V3. All current original-workspace runtime changes are represented. Domain/store/records/prices/permissions/migrations/persistence and A05 source are unchanged. There is no UI or general visual redesign in this task.

The retained Catalogue grid/list/preview is an inherited functional baseline from the earlier pilot, unchanged by integration/checkpoint work. It has **not gained visual approval**. Removing it here would change the verified combined application; its disposition is an explicit gate before main integration. This commit must not be represented as approving that pilot or all 75 screens.

## Exact commit boundary

[The 77-file allowlist](checkpoints/admin-v3-2026-12-02/allowlist.json) is exhaustive. It contains reviewed runtime/styles/shared components, necessary browser/unit changes, Inter assets and licence, the approved A04 reference, reproducible test support, scoped continuity, five compact review images and small verification/source records. No blanket add was used. [Git source objects](checkpoints/admin-v3-2026-12-02/staged-source.json) identify the 155 exact indexed source/config/asset inputs used by the exported candidate.

Header source is the authoritative 13-file handoff already present in the verified working baseline. Dispatch is the approved five-file source/test handoff. The A04 original-to-approved comparison established a matching imported baseline and unchanged command owners; no newer shared file was overwritten. Historical detailed handoffs remain locally at `docs/DumpIt-Admin-Global-Header-Handoff-v0.2.md` in the original workspace, `docs/DumpIt-Admin-A04-Dispatch-V3-Integration-v0.1.md` in the A04 worktree, and `docs/DumpIt-Admin-V3-Header-Dispatch-Integration-v0.1.md` in this worktree. They and their raw evidence were not silently rewritten or copied wholesale.

Partial staging is deliberate: canonical document payloads retain historical decisions/text but convert references to excluded local-only artifacts into readable paths, so the committed snapshot has no dangling active-document links. Full working-document hyperlinks remain preserved and may appear as uncommitted differences. The unrelated three-line Impeccable exception in working .gitignore is not staged; only new generated-test/candidate exclusions are included. Root DESIGN's older pilot notes, unused Manrope assets, old local integration wrappers/reports, generated browser copies, dependency/build caches, profiles, credentials and raw history dumps are excluded. No native FigCraft/LFS revision is added.

The original workspace still has these additional frontend-adjacent local files outside this source checkpoint; they are metadata, unused fonts or historical capture tools, not missing active application code:

- `apps/admin/.impeccable/design.json`
- `apps/admin/public/fonts/OFL-Manrope.txt`
- `apps/admin/public/fonts/manrope-latin-ext.woff2`
- `apps/admin/public/fonts/manrope-latin.woff2`
- `apps/admin/scripts/dashboard-nonpilot-check.mjs`
- `apps/admin/scripts/dashboard-reference-capture.mjs`
- `apps/admin/scripts/dashboard-reference-compare.ps1`
- `apps/admin/scripts/pilot-contact-sheets.ps1`
- `apps/admin/scripts/pilot-evidence-routing.mjs`
- `apps/admin/scripts/pilot-preservation.mjs`
- `apps/admin/scripts/pilot-run-snapshot.mjs`

## Verification of the exact staged candidate

A raw Git-index export was created in ignored `.checkpoint-candidate`, with all selected files read from indexed blobs, not copied from dirty working files. Its workspace aliases resolve into that export. Existing installed dependencies are reused; no installation, package or lockfile change was needed. Its own Vite server uses5188, leaving5173/5184/5186 untouched.

The new checkpoint config invokes a small guarded generator. It reproduces28 ignored browser files using exactly19 literal port substitutions and refuses to overwrite unexpected content. No assertions are weakened. The old local-only wrapper, which depended on pre-generated uncommitted files, is excluded.

| Check against the index export | Actual result |
|---|---|
| Application TypeScript | exit0 |
| Browser TypeScript using `apps/admin/tsconfig.checkpoint.json` | exit0 |
| Lint | exit0 |
| Unit/component | **352/352**,17 files; exit0 |
| Production build | exit0; inherited bundle-size advisory |
| Project `node tools/repository-check.mjs links-index` | exit0 |
| Header/Dispatch/routing/operations/interactions focused Chrome | **58/58**, exit0 |
| Fresh complete Chrome | **395/395**, exit0; 0 skipped/flaky/unexpected/runner errors |
| Frozen candidate inputs | **183 unchanged** before/after |
| Staged secret/private-path scan | 0 findings; no values printed |

The fresh full run began **2026-12-03T00:11:22.559Z** and completed **2026-12-03T00:40:01.050Z**. Focused and full results are separate. [Compact verification](checkpoints/admin-v3-2026-12-02/verification.json) includes the raw full-results digest. Full logs/JSON/traces remain locally under `docs/evidence/admin-v3-checkpoint-v01/`; they are intentionally not committed as a dump. The prior395/395 integration result is historical provenance, not substituted for this new full run.

The extra all-spec strict audit again exited2 with exactly8 existing diagnostics: six TS18047 nullability errors in admin-v2-pilot.spec.ts/admin.spec.ts and two TS7053 indexed-access errors in bins.spec.ts/finance.spec.ts. Those test files are unchanged. The application and applicable scoped browser audit pass; an all-spec strict pass is **not** claimed. Git's default whitespace check also retains the single original OFL-Inter licence trailing space; that upstream file is preserved verbatim and every other staged file passes whitespace checking. Standard Git LFS hooks were inspected and remain enabled; no pre-push hook is invoked by this local commit.

## Visual continuity

Fresh captures of desktop empty/populated and390px populated Dispatch from5188 are **byte-identical** to the reviewed integration images. Both populated captures retain the64px Header and no document overflow; there are0 page errors. Actual images were inspected. No spacing, type, palette, arrangement or business content changed.

[Desktop selected work/review/history](checkpoints/admin-v3-2026-12-02/dispatch-desktop.png), [390px](checkpoints/admin-v3-2026-12-02/dispatch-phone.png), [empty](checkpoints/admin-v3-2026-12-02/dispatch-empty.png), [Dashboard Header](checkpoints/admin-v3-2026-12-02/header-dashboard.png), [Dispatch Header](checkpoints/admin-v3-2026-12-02/header-dispatch.png).

## Reproduction and commit identity

From a checkout with the existing project dependencies, serve the app on5188 with `node node_modules/vite/bin/vite.js apps/admin --host 127.0.0.1 --port 5188 --strictPort`. In another terminal, set `DUMPIIT_EVIDENCE_DIR` to a fresh local output directory and run `node node_modules/@playwright/test/cli.js test --config apps/admin/playwright.checkpoint.config.ts`. The config generates its ignored copies; no generated suite is required in Git. Optional `DUMPIIT_TEST_PORT` must agree with the server port.

The report and engineering record are included with the checkpoint. A file cannot embed the SHA of its own commit: resolve it with `git log -1 --format=%H` on this branch. The actual created SHA, committed filenames, final preservation and remaining working changes are additionally recorded locally in `docs/evidence/admin-v3-checkpoint-v01/commit-result.json` and the owner delivery. No amend loop is used.

## Main integration gate and limits

Follow the [read-only reconciliation plan](DumpIt-Admin-V3-Main-Integration-Plan-v0.1.md). Preserve all worktrees and evidence, refresh remote state only during a later authorised integration, reconcile the whole accepted foundation and inspect newer original changes. Catalogue visual disposition, excluded historical metadata/reference material and independent source conflicts remain explicit review items. Do not cherry-pick only Header/A04 into the old ancestor and lose the rest of V3.

No Critical/Major regression was observed in this coverage. Owner review/main publication, O1–O8, final Admin logo policy and historical full FigCraft BLOCKED remain separate. Chrome tests do not certify screen-reader speech, native OS keyboards, comprehensive accessibility, zoom/localisation, performance/security or production operation. No backend, mobile or live provider work follows automatically.
