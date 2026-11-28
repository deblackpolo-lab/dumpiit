# Dumpiit — engineering continuation checkpoint

Updated 28 November 2026 UTC. This is the primary live checkpoint, maintained by the task protocol in [AGENTS.md](AGENTS.md). It is not an automatic background service.

## Identity and sources

Dumpiit is a company-operated waste collection service beginning at Spintex / Baatsona, Ghana. Official repository: [deblackpolo-lab/dumpiit](https://github.com/deblackpolo-lab/dumpiit). Original Windows workspace: `C:\Users\Nana Kwadwo\Documents\DumpiiT`.

Read [product](docs/PRODUCT.md), [architecture](docs/ARCHITECTURE.md), [business rules](docs/BUSINESS_RULES.md), [decisions](docs/DECISIONS.md), [roadmap](docs/ROADMAP.md), [O1–O8](docs/OPEN_QUESTIONS.md), [testing](docs/TESTING.md) and [workflow](docs/WORKFLOW.md) as relevant. [DESIGN.md](DESIGN.md) owns visual primitives. Original full specs and old milestone records remain evidence, with their historical gates preserved.

## Verified application checkpoint

| Area | Current fact / gate |
|---|---|
| Mobile prototypes |60 unique main screens: 7 Shared +38 Customer +15 Driver; Shared counted once. Customer and Driver prototype acceptance recorded by the owner. Sheets/variants are additional.|
| Admin designs |75 primaries across 14 batches; batch visual direction approved. Historical complete FigCraft assembly acceptance remains **BLOCKED**. Do not retry assembly playback.|
| Coded Admin |All 75 primaries implemented in React/TypeScript/Vite, synthetic browser-local data only. Current schema 14, key `dumpiit.admin.synthetic.v1`; validated migrations support1–13.|
| Coded acceptance |[v0.2 audit](docs/DumpIt-Admin-Frontend-Acceptance-v0.2.md): **READY FOR OWNER FUNCTIONAL ACCEPTANCE**, recommendation only. Final owner acceptance has not been given.|
| Recorded full regression |317/317 Chrome; 352/352 unit/component cases across 17 files; TypeScript, strict audit TypeScript, lint and build pass. Exact run boundaries and limits: [testing](docs/TESTING.md).|
| Remaining |MIN-A02 stale “Other modules unavailable” footer is nonblocking. O1–O8 plus staff/approval/publication, privacy/identity/retention, real vehicle fuel eligibility and final Admin-logo policies remain unresolved.|
| Not started / held |Customer/Driver native frontend, public companion construction, broad polish, backend/provider integration, production database/operations and deployment. No production-readiness claim.|

## Latest activity

Owner request `c757b193-bbff-4371-a9aa-c9be08db00e9`: establish the saved-project GitHub baseline and durable engineering memory only. Remote was inspected before initialisation and had no refs; local folder had no Git history. `main` was created without replacing history. Existing credentials and global settings were preserved. Owner confirmed a $0 LFS budget and enough free storage for all 80 native originals. No application feature or business logic is changed by this milestone.

Work: repository ignore/LFS rules, README, eight canonical documentation entry points, this checkpoint, dated [engineering log](docs/engineering/2026-11-28-repository-baseline.md), AGENTS continuity protocol and a repository validation tool. Source/design preservation, staged security/size review, links and local source checks are recorded in [baseline evidence](docs/evidence/repository-baseline-2026-11-28/). Generated dumps/caches remain locally; irreplaceable native sources are included.

Repository checks pass: 352/352 newly rerun unit/component cases, production and strict audit TypeScript, lint and build;125 application/config/test files and 2761 design/asset/reference/export files unchanged. Active-document path checks pass for 12 documents /149 links. Secret-pattern scans report no findings, including decoded native text; no real Customer/payroll records were identified in the reviewed synthetic-source provenance. All 80 staged LFS pointers match saved native hashes/sizes; full LFS fsck follows the initial commit. See [new verification summary](docs/evidence/repository-baseline-2026-11-28/verification-summary.json). The existing build-size advisory and historical evidence/path limits remain documented. Exact Git delivery is being completed; no push success is implied until verified below.

## Git checkpoint

- Branch: `main`; remote: `https://github.com/deblackpolo-lab/dumpiit.git`.
- Verified baseline commit: pending initial reviewed commit.
- Remote sync: pending upload and remote-SHA verification.
- Saved working changes for this milestone: documentation/tooling/Git configuration above; use `git status --short` for actual outstanding changes. Ignored machine files, generated archives and unsaved FigCraft/editor state are not committed.
- A commit cannot contain its own hash. A subsequent documentation checkpoint records the verified baseline/parent SHA here; resolve the current documentation HEAD with `git rev-parse HEAD` and compare `git ls-remote origin refs/heads/main`. Do not treat a recorded baseline SHA as necessarily the newest documentation commit.

## Next authorised action and holds

Finish this repository/documentation validation, commit, push and verification; then stop for owner review. The next development stage is **not authorised**. Owner functional review of the coded Admin remains pending. No visual polish, mobile/public implementation, backend, provider, database or deployment work follows automatically.

## New-chat recovery

1. Read root [AGENTS.md](AGENTS.md), then this file.
2. Follow the relevant canonical documents above and task-specific full specs/reports. Use [workflow](docs/WORKFLOW.md) to resolve authority and documentation ownership.
3. Inspect `git status --short`, branch, recent log and remotes; fetch only when authorised/needed. Check actual source, schema, dependencies and test evidence against this checkpoint.
4. Summarise implemented, accepted, pending and blocked work, uncommitted changes and unresolved policies before significant changes. Code/tests establish implementation facts; explicit owner decisions establish policy and acceptance.
5. Obtain the owner's next-stage instruction. A proposed task, roadmap, passing test or READY recommendation is not approval. Keep existing originals, unrelated work and historical failed evidence intact.
6. After every task, including analysis-only, partial or blocked work, update this checkpoint and affected canonical docs. Archive older detail under [docs/engineering](docs/engineering/) instead of accumulating a transcript here.
