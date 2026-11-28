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

Owner request `c757b193-bbff-4371-a9aa-c9be08db00e9`: repository and documentation baseline only. Completed source baseline `a0920d1bc55ccdb6ae02071af6c6c8fac14d1720` is published and independently verified on `main`: 9,362 files, including all 80 saved native FigCraft files. GitHub accepted all 68 unique LFS objects (2.4GB transferred). Native Git credentials/global settings, original assets and unsaved editor work were preserved; no paid service or application feature was introduced.

Added README, eight canonical guides, this live checkpoint, the dated [repository log](docs/engineering/2026-11-28-repository-baseline.md), AGENTS continuity protocol, Git ignore/LFS rules and repository verification tooling. Full original specs and historical evidence remain preserved. Reconciled stale stage notices without changing business policies.

New checks: 352/352 unit/component cases, both TypeScript checks, lint/build pass; 125 application/config/test and 2,761 design/asset/reference/export hashes unchanged. All 149 active local paths and six heading anchors pass, including case-sensitive names. Credential-pattern scans, native ZIP text scan, staged size/pointers and full LFS integrity checks pass. Prior 317/317 Chrome evidence is reused for unchanged code; no new browser/native/screen-reader/provider claim. [Verification summary](docs/evidence/repository-baseline-2026-11-28/verification-summary.json) records exact scope and limits; full outputs remain in [baseline evidence](docs/evidence/repository-baseline-2026-11-28/).

Concurrent local UI/UX evaluation work appeared during upload: 42 new reports/evidence files and a separate working engineering section. That work is preserved, uncommitted and excluded from this reviewed publication; its proposals are not approved here. The repository checkpoint is staged independently without overwriting the working analysis text.

## Git checkpoint

- Branch/default branch: `main`; remote: `https://github.com/deblackpolo-lab/dumpiit.git`.
- Verified source baseline: `a0920d1bc55ccdb6ae02071af6c6c8fac14d1720`. Direct remote SHA and fresh fetched `origin/main` matched on 28 November 2026; all 22 required source/config/doc/evidence paths and all 80 native paths were present in the 9,362-file tree.
- This metadata-only documentation checkpoint records the verified parent. A file cannot contain its own commit hash: resolve the current HEAD with `git rev-parse HEAD` and compare `git ls-remote origin refs/heads/main`; final delivery reports that actual SHA after verification.
- Separate local UI/UX evaluation files/engineering notes remain intentionally outside the published baseline. Use `git status --short` for actual outstanding changes; do not infer a clean working tree. Ignored machine/cache files and unsaved editor state are not committed.

## Next authorised action and holds

Stop after the repository completion checkpoint and final remote verification. No next development stage is authorised. Owner functional review of coded Admin remains pending. Separate local evaluation proposals require their own owner review; no redesign/pilot or skill selection is approved by this publication. Broad polish, mobile/public implementation, backend/providers/databases/live operations and deployment remain held.

## New-chat recovery

1. Read root [AGENTS.md](AGENTS.md), then this file.
2. Follow the relevant canonical documents above and task-specific full specs/reports. Use [workflow](docs/WORKFLOW.md) to resolve authority and documentation ownership.
3. Inspect `git status --short`, branch, recent log and remotes; fetch only when authorised/needed. Check actual source, schema, dependencies and test evidence against this checkpoint.
4. Summarise implemented, accepted, pending and blocked work, uncommitted changes and unresolved policies before significant changes. Code/tests establish implementation facts; explicit owner decisions establish policy and acceptance.
5. Obtain the owner's next-stage instruction. A proposed task, roadmap, passing test or READY recommendation is not approval. Keep existing originals, unrelated work and historical failed evidence intact.
6. After every task, including analysis-only, partial or blocked work, update this checkpoint and affected canonical docs. Archive older detail under [docs/engineering](docs/engineering/) instead of accumulating a transcript here.
