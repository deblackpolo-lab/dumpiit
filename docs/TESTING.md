# Dumpiit — testing and evidence

Verified 28 November 2026. Tests establish bounded implementation behaviour, not owner acceptance or production readiness. [Engineering](../engineering.md) owns the current recommendation; [architecture](ARCHITECTURE.md) owns source/schema details.

## Frameworks and commands

Vitest5.1.2 with jsdom and Testing Library exercises domain/store/component behaviour in `apps/admin/src/test/`. Playwright1.65.1 exercises actual installed Chrome against the React app in `apps/admin/e2e/`. Configured viewport1440×900, with focused responsive/keyboard studies at other sizes. Domain pure functions are imported from `packages/domain/src/`.

From the repository root, after `npm ci`:

```powershell
npm run typecheck
npm run lint
npm test
npm run build
node node_modules/typescript/bin/tsc --project apps/admin/tsconfig.audit.json --pretty false
```

For a focused unit file:

```powershell
npm run test --workspace @dumpiit/admin -- src/test/routing.test.ts
```

Browser testing requires the existing dev server (`npm run dev` in another terminal). Current [Playwright config](../apps/admin/playwright.config.ts) uses `C:/Program Files/Google/Chrome/Application/chrome.exe`, not an installed Playwright browser bundle, and does not start the server automatically. This Windows-specific path is an actual reproducibility limitation on another machine, not a cross-platform test result. Review an explicitly authorised local config/override there.

**Preserve old evidence:** default Playwright JSON/output paths target `admin-frontend-acceptance-v02`. E2E screenshots also use retained evidence locations. Use a fresh evidence tag and override runner outputs for a new regression; representative screenshot calls may still overwrite their fixed historical paths unless safely handled first. Do not run the default suite blindly when preserving an accepted audit. Example for assertions with fresh JSON/artifact paths (review fixed capture calls before use):

```powershell
$env:PLAYWRIGHT_JSON_OUTPUT_FILE='C:/absolute/new-evidence/browser-results.json'
npm run test:browser --workspace @dumpiit/admin -- --reporter=list,json --output=C:/absolute/new-evidence/test-artifacts
Remove-Item Env:PLAYWRIGHT_JSON_OUTPUT_FILE
```

Use `--grep`/a named spec for focused reruns. [e2e/evidence.ts](../apps/admin/e2e/evidence.ts) makes routine preview capture opt-in with `DUMPIIT_CAPTURE_PREVIEWS=1`, while explicitly representative captures still run. A new complete run must be reported separately from focused/failed/diagnostic runs; never add their counts together.

## Current evidence baseline

| Evidence | Actual result / scope |
|---|---|
|[v0.2 final full Chrome summary](evidence/admin-frontend-acceptance-v02/verification-summary.json)|28Nov2026, 04: 22: 42 UTC start; 317 expected/pass, 0failed/skipped/flaky, 503.178s; 17 spec files.206 earlier cases +95 consolidated +16 remediation cases.|
|[Full browser results](evidence/admin-frontend-acceptance-v02/browser-results.json)|One fresh final complete Chrome run; earlier failed and focused runs retained separately in the report.|
|[Unit results](evidence/admin-frontend-acceptance-v02/unit-results.json)|352/352 unit/component cases, 17 files.|
|[Final source check](evidence/admin-frontend-acceptance-v02/full-source-check.json)|113 frozen application/test/config files, 0changes during final full run.|
|[Preservation](evidence/admin-frontend-acceptance-v02/preservation.json)|2,731 design/asset/export files and2,857 prior evidence/report files unchanged in that remediation audit.|
|[Final preview inspection](evidence/admin-frontend-acceptance-v02/preview-inspection.json)|Three final review/order/combined images opened and compared with retained hashes. Static inspection is separate from browser assertions.|
|Repository/documentation baseline checks|[New summary](evidence/repository-baseline-2026-11-28/verification-summary.json):352/352 newly rerun unit/component cases, both TypeScript checks, lint/build pass;125 source and 2761 design/asset/reference/export hashes unchanged;12 active docs/149path links valid; secret patterns and staged size/pointers reviewed. No new full Chrome run is claimed for documentation-only changes.|

The recorded source baseline remains meaningful only while its files match; verify hashes rather than repeating an old count after code changes. Production build has a large-bundle advisory (about 1.10MB uncompressed at this checkpoint); successful build does not settle performance optimisation or authorise broad polish.

## Synthetic fixtures, persistence and reset

Fixtures/seeds in `src/data/` and scenario-specific test helpers are synthetic, with test recipients such as `example.test` and `TEST-PUSH:`. Sample money, salary, vehicle capacity/fuel compatibility and dates are not real rates/records/policies. Browser tests isolate contexts/storage; do not run destructive experiments against the owner's normal browser dataset.

`dumpiit.admin.synthetic.v1` currently stores schema 14. Unit/browser tests cover supported legacy versions, hydration without writes, original retention on invalid/incompatible data, accepted migration save, failed writes, refresh, stale two-tab conflicts and deterministic confirmed Reset Demo Data. Schema13 migration adds empty route-order history in memory; malformed/forged legacy route revisions are rejected. See `persistence.ts`, `business.test.ts`, `routing.test.ts`, `routing-workflows.spec.ts`, `administration.spec.ts` and earlier milestone suites for exact assertions.

Use the application's explicit **Reset Demo Data** confirmation only when authorised to discard the current browser's synthetic records. Do not delete arbitrary localStorage or normal profiles to make tests pass. Pending/failed actions must not count as accepted effects; test exact canonical identities, accepted events and retained originals in addition to UI labels.

## Evidence and acceptance journeys

The final [v0.2 acceptance report](DumpIt-Admin-Frontend-Acceptance-v0.2.md), [75-screen coverage](evidence/admin-frontend-acceptance-v02/coverage-75.json), [21-group coverage](evidence/admin-frontend-acceptance-v02/coverage-21.json), [case index](evidence/admin-frontend-acceptance-v02/case-index.json) and [defect disposition](evidence/admin-frontend-acceptance-v02/defects.json) own detailed test-to-source mapping.

Important journeys include:

- Booking/payment/coverage → internal assignment → route/handover/current custody; eligible retained-history reassignment, manual route order, stale/failure/repeat/keyboard/refresh behaviour.
- Area/calendar/service/pricing changes → impact review → retained accepted dates/price snapshots/coverage.
- Plan/customer/Driver/employee/fleet relationships → revocation/maintenance blocks new work while retaining obligations/history.
- Washing/depot/original return → independent temporary retrieval/included rubbish, with wrong-ID/partial/failed handover and shared projections.
- Payment/refund/reconciliation/settlement → supplier order/receipt/payable/payment → salary/float/recovery/account transfer, with integer money and no duplicate financial effects.
- Stock/fuel receipts/issues/counts/incidents → exact units/current snapshots/canonical reporting, with missing costing/consumption explicit.
- Support/internal notes/recipient snapshots/template retry → recovery/deletion coordination without physical/financial/entitlement effects.
- Capabilities/audit → local imports/openings → correlated recovery → explicit synthetic media cleanup acknowledgements without real deletion.

Original reports remain the detailed record for each implementation boundary: [A01–03](DumpIt-Admin-Frontend-A01-03-v0.1.md), [A04–08](DumpIt-Admin-Frontend-A04-08-v0.1.md), [A09–11](DumpIt-Admin-Frontend-A09-11-v0.1.md), [A12–17](DumpIt-Admin-Frontend-A12-17-v0.1.md), [A18–23](DumpIt-Admin-Frontend-A18-23-v0.1.md), [A24–27](DumpIt-Admin-Frontend-A24-27-v0.1.md), [A28–33](DumpIt-Admin-Frontend-A28-33-v0.1.md), [A34–39](DumpIt-Admin-Frontend-A34-39-v0.1.md), [A40–45](DumpIt-Admin-Frontend-A40-45-v0.1.md), [A46–49](DumpIt-Admin-Frontend-A46-49-v0.1.md), [A50–55](DumpIt-Admin-Frontend-A50-55-v0.1.md), [A56–59](DumpIt-Admin-Frontend-A56-59-v0.1.md), [A60–64](DumpIt-Admin-Frontend-A60-64-v0.1.md), [A65–69](DumpIt-Admin-Frontend-A65-69-v0.1.md), [A70–75](DumpIt-Admin-Frontend-A70-75-v0.1.md).

## Limits and interpretation

Static FigCraft review, visible native presenter playback, coded browser tests and native/assistive technology tests are different evidence. Historical full FigCraft acceptance stays **BLOCKED**; Option B coded audit does not retroactively pass it. Coded v0.1 BLOCKED evidence is retained; reproduced missing functions were not positive acceptance. v0.2 resolves those Major findings within its explicit eligible scope, with MIN-A02 nonblocking.

Not run/accepted: React Native/Expo runtime, Android/iOS physical devices, OS keyboard behaviour, screen reader, production authentication/authorisation/security, actual provider payment/refund/email/push, real media deletion/restore, backend/database migration, live financial/physical operations or deployment. Browser keyboard/viewport checks are bounded evidence, not complete accessibility certification. Final owner functional acceptance and O1–O8 remain pending.
