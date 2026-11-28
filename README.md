# Dumpiit

Company-operated waste collection, initially around Spintex, Ghana. One planned mobile app serves Customers and authorised Drivers; a separate React/TypeScript Admin frontend currently operates entirely on synthetic browser-local records.

Start with [AGENTS.md](AGENTS.md), then [engineering.md](engineering.md). The latter is the live continuation checkpoint. [Product](docs/PRODUCT.md), [architecture](docs/ARCHITECTURE.md), [rules](docs/BUSINESS_RULES.md), [decisions](docs/DECISIONS.md), [roadmap](docs/ROADMAP.md), [open policies](docs/OPEN_QUESTIONS.md), [testing](docs/TESTING.md) and [workflow](docs/WORKFLOW.md) own their respective detail. Detailed original specifications and historical audits remain preserved and linked from these documents.

## Develop the existing Admin

Requires Node >=22.12, npm and Git LFS for editable design files. This checkpoint was checked on Windows with Node24.16.0/npm11.13.0.

```powershell
npm ci
npm run dev
```

Open http://127.0.0.1: 5173/. No provider credentials or environment file is required. Mock access is not production authentication. See [testing](docs/TESTING.md) before running tests: the current browser configuration writes into historical evidence paths unless explicitly overridden.

## Native design files

All 80 saved `.figcraft` files are tracked through Git LFS, including historical checkpoints. Originals and approved artwork are preserved. Unsaved editor contents are outside Git.

An ordinary clone with LFS downloads roughly 2.355 GiB of native files. To avoid downloading them all, use `GIT_LFS_SKIP_SMUDGE=1` for the clone and then fetch only the design needed with `git lfs pull --include="design/<exact-file>.figcraft"`. Set that variable for the clone command only; do not change global Git settings. [Repository baseline policy](docs/engineering/2026-11-28-repository-baseline.md) explains included evidence, local generated archives, size limits and the owner-confirmed $0 LFS budget.

## Current gate

All 75 Admin primaries are implemented; the latest coded audit recommends **READY FOR OWNER FUNCTIONAL ACCEPTANCE**, with final owner sign-off pending. Historical full FigCraft acceptance remains **BLOCKED**. Mobile coding, public pages, broad polish, backend/providers, production operations and deployment are held. A roadmap item is not authorisation to begin it.
