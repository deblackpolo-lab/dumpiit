# Dumpiit — technical architecture

Verified 28 November 2026 against package manifests/lockfile, application routes, domain modules and persistence code. [Engineering](../engineering.md) owns current task/sync status; [testing](TESTING.md) owns exact verification results. The logical [database design](DumpIt-database-design-v0.1.md) is planning context, not an implemented database or authorised migration.

## Existing repository

| Path | Responsibility |
|---|---|
|`apps/admin/src/main.tsx`, `App.tsx`|React StrictMode entry, BrowserRouter, page routes, session/capability/error boundaries.|
|`apps/admin/src/pages/`|75 registered primary experiences, including list/details/editor views.|
|`apps/admin/src/components/`|Layout/sidebar/session, accessible UI primitives and domain-specific review/forms.|
|`apps/admin/src/data/`|Typed fixtures/seed, shared workspace/store, selectors/commands, persistence and local drafts.|
|`packages/domain/src/`|Framework-independent domain types, canonical sources, reducers/guards, pricing and reporting.|
|`apps/admin/src/test/`, `apps/admin/e2e/`|Vitest/jsdom component/domain tests and actual Chrome Playwright journeys.|
|`apps/admin/scripts/`|Acceptance coverage and original-design preservation tooling.|
|`apps/admin/public/`, `src/styles.css`|Saved app assets and present Admin styles.|
|`DESIGN.md`, `.impeccable/design.json`|Design primitive source and historical native metadata sidecar; sidecar does not override primitives.|
|`design/`|80 native `.figcraft` sources/checkpoints in LFS, original assets/references, review exports and authoring/evidence scripts.|
|`docs/`|Canonical guides, full original specifications, milestone/audit reports and preserved evidence.|
|`tools/repository-check.mjs`|Repository snapshot, size/inventory, staged secret-pattern scan, active-doc links and preservation checks.|

Root npm workspaces are `apps/*` and `packages/*`. Only Admin and the shared domain package currently exist as implemented product workspaces. No mobile app or business server is scaffolded.

## Actual versions and commands

Admin/domain package versions are0.1.0 (private). Lockfile-resolved versions at baseline: React/ReactDOM19.3.1, react-router8.5.3, TypeScript6.0.3, Vite8.4.0, Vitest5.1.2, Playwright1.65.1. Manifest ranges and exact transitives remain in [package-lock.json](../package-lock.json). Node engine is >=22.12.0; baseline environment Node24.16.0/npm11.13.0. These are observed local versions, not recommendations to fetch future unpinned versions.

```powershell
npm ci
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
node node_modules/typescript/bin/tsc --project apps/admin/tsconfig.audit.json --pretty false
```

Root scripts delegate to `@dumpiit/admin`; build runs `tsc -b && vite build`. Dev binds127.0.0.1: 5173 with `--strictPort`. Browser checks are a separate workspace script, documented in [TESTING](TESTING.md). The baseline includes the lockfile, configs and tests, not `node_modules`, `dist` or machine settings. No `.env` or provider credential is required. Future `.env.example` files must contain placeholders only.

## Routes and components

[App.tsx](../apps/admin/src/App.tsx) owns actual route patterns; [acceptance-register.ts](../apps/admin/e2e/acceptance-register.ts) supplies75 canonical fixture routes and the21groups; [coverage75](evidence/admin-frontend-acceptance-v02/coverage-75.json) maps each ID to source/actions/links/evidence. Some primary definitions are separate list/editor/detail experiences using parameterised patterns; URL-pattern count is not screen coverage count.

| Screens | Actual route families |
|---|---|
|A01–A08|`/`, `/bookings`, `/bookings/:id`, `/dispatch`, `/routes`, `/access`, `/attention`, `/handover`|
|A09–A17|`/areas`, `/areas/:id`, `/calendar`, `/catalogue`, `/plans`, `/plans/:id`, `/pricing`, `/pricing/:id`, `/price-preview`|
|A18–A27|`/subscriptions`, `/subscriptions/:id`, `/customers`, `/customers/:id`, `/drivers`, `/drivers/:id`, `/employees`, `/employees/:id`, `/vehicles`, `/vehicles/:id`|
|A28–A33|`/bins`, `/bins/:id`, `/washing`, `/washing/:id`, `/returns`, `/returns/:id`|
|A34–A39|`/payments`, `/payments/:id`, `/refunds`, `/refunds/:id`, `/reconciliation`, `/settlements/:id`|
|A40–A49|`/expenses`, `/expenses/:id`, `/suppliers`, `/suppliers/:id`, `/purchases`, `/purchases/:id`, `/salary-periods`, `/salary-periods/:id`, `/staff-funds`, `/money-accounts`|
|A50–A59|`/stock`, `/stock/:id`, `/stock-movements`, `/stock-counts`, `/assets`, `/incidents`, `/fuel`, `/fuel-purchases`, `/fuel-issues`, `/fuel-counts`|
|A60–A69|`/financial-overview`, `/income-ledger`, `/financial-adjustments`, `/profit-loss`, `/reports`, `/support`, `/support/:id`, `/service-recovery`, `/notifications`, `/deletion-requests`|
|A70–A75|`/roles`, `/audit`, `/settings`, `/imports`, `/system-recovery`, `/media-cleanup`|

Layout and `SessionBoundary` wrap protected content; `/access` is the mock session entry. `routeRequirement` provides capability checks. Mock profiles/identity are not Clerk or a security boundary against an adversarial browser user. Error/loading/empty/recovery states are actual frontend paths. Shared primitives in `components/ui.tsx` support labels, actions, feedback and error boundaries; domain-specific components present draft/review/confirm flows without making independent copies of accepted totals/custody.

## Data flow and domain ownership

`MockWorkspace` provides one shared store. Commands operate on canonical business state with actor/capability checks, revision/source validation, eligibility, repeat-safe IDs and explicit mock outcome. Rejected, failed or pending actions do not create accepted effects. Selectors derive page projections rather than maintaining independently mutable report totals. Persisted accepted changes preserve original events/snapshots; session observations and edit drafts are distinct.

| Domain source | Owns |
|---|---|
|`business.ts`, `areas.ts`, `routing.ts`, `access.ts`, `people.ts`, `workforce.ts`|Booking/assignment/calendar/resource relationships, current assignment history, route orders, stable people/employees/vehicles and capability eligibility.|
|`pricing.ts`|One typed integer-pesewa quote engine, definitions/versions, eligibility and accepted quote snapshots.|
|`bins.ts`|Stable physical-bin identities, movements, washing, original return and independent temporary retrieval/included rubbish.|
|`finance.ts`, `purchasing.ts`, `treasury.ts`|Payments/refunds/matches/settlements, orders/receipts/invoices/payables, salary/advance/recovery and balanced account transfer legs.|
|`inventory.ts`, `fuel.ts`, `fuelSources.ts`|Event-backed exact quantities, location/custody conservation, receipt-linked stock/fuel, compatibility and stale count guards.|
|`reporting.ts`|Canonical source reporting, distinct receipt/recognition/payment/unit states, provisional omissions and safe filtered CSV.|
|`support.ts`|Append-only support/notification journals, immutable recipient/template snapshots, recovery proposals/deletion coordination.|
|`administration.ts`, `adminImports.ts`, `adminUtil.ts`|Scoped access/audit, policy proposals, bounded local imports/opening worksheets, correlated recovery and synthetic cleanup acknowledgements.|

Money is integer pesewas; physical units use declared exact scales rather than arbitrary floating totals. Synthetic rates, salaries, compatibility, dates and approval evidence are identified fixtures. Real GA vehicle fuel type is unresolved; unknown compatibility blocks operational confirmation. Reporting keeps missing costs/recognition/openings explicit.

## Browser persistence and migration

[persistence.ts](../apps/admin/src/data/persistence.ts) encodes `{version: 14,dataset:"dumpiit-synthetic-demo",business}` under **`dumpiit.admin.synthetic.v1`**. The key suffix is stable and is not the current schema number. It validates shape and linked domain history, accepts supported versions1–14, rejects incompatible/corrupt/excessive (>8, 000, 000-character) snapshots and preserves originals. Hydration migrates in memory; it does not silently write or replace historical browser storage. A later accepted durable action writes the current envelope. Schema13→14 supplies missing empty `routeOrders`, while unexpected legacy route/assignment revisions are rejected.

The store guards current storage against stale writes and simulated save failure. Reset Demo Data is an explicit confirmed destructive reset of the current browser's synthetic dataset, not an automatic migration recovery. Session/profile/scenario state and unaccepted drafts must not be mistaken for durable business acceptance. See migration/refresh/two-tab/reset tests and the per-milestone reports before altering the schema. No SQL migration exists or is authorised by these browser migrations.

## Intended mobile and providers — not implemented

One **React Native + Expo + TypeScript** Android/iOS app is selected for Customer and authorised Driver workspaces. Its shared entry/components reuse approved assets and native specifications; FigCraft's web React export is not a React Native implementation. Separate React/TypeScript Admin is selected and implemented as above. Mobile navigation, permissions, OS keyboard, accessibility and physical-device verification remain future work.

| Service | Decision and boundary |
|---|---|
|Clerk|Selected for future identity/authentication; no real auth/role synchronisation integrated.|
|Supabase|Selected database and initial file-storage direction; no project/schema/RLS/provider client or production database implemented.|
|Resend|Selected future business email; current notification delivery is explicitly synthetic.|
|Paystack|Selected future payment provider; channels, renewals, confirmations/refunds and financial authority remain unresolved. No live keys/charges/webhooks.|
|Cloudflare|Selected hosting/backend stack direction; Workers is a proposed trusted runtime, not a deployed architecture. Exact hosting/routes/queues remain to be reviewed.|
|R2 / other delivery services|Not the initial selected storage; Supabase Storage first. Any later R2/CDN/media processing choice needs explicit review; no Stream/Images service is assumed.|

Future integration must validate authoritative pricing, access, payment, custody, concurrency/idempotency, durable audit and storage/device deletion evidence server-side. That design and its integration/security testing follow complete mock-frontend acceptance and owner authorisation; this document does not start that stage.
