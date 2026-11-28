# B02 design evidence

This folder records FigCraft authoring and verification for **A07–A11 only**. The native document and owner-facing PNGs are under `design/` and `design/exports/admin-B02-v0.1/`.

- `flow-checks.json`: 23 baseline compiled interaction-graph checks; `finish-correction-checks.json` adds10 focused checks. These are separate from live playback.
- `playback-checks.json`: the observed Windows FigCraft presentation checks and their limits.
- `reopen-check.json`: save/reopen/clean-document verification.
- `preservation-before.json` and `preservation-after.json`: 98 pre-existing files retained byte for byte.
- `export-manifest.json`: source frame and fixture values for each capture; the numbered overview is additional.
- `delivery-manifest.json`: final native/PNG sizes, dimensions and hashes.
- `finish-review.md` and `system-preservation.md`: the independent Impeccable finish handoffs.

The `.mjs` files are prototype authoring/evidence helpers, not product frontend or backend code. Native edits were made through the installed FigCraft CLI MCP attached on port7979. Do not replay build/refinement scripts into an existing finished document: they are one-time authoring steps with document-specific IDs. The final reopened document ID was7; future sessions must inspect the app for its current ID.

Large transient JSON command payloads and raw extracted native JSON are omitted after verification. `refresh.ps1` regenerates a read-only `saved.json` snapshot from the native archive when a graph check needs it; `check-flows.mjs` reads that snapshot and never changes FigCraft. The native archive, source helpers, fixture/model maps, results and concise evidence reports are retained.

All dates, rates, staff records and resource limits are synthetic examples. B02 awaits owner visual approval. A12 onward, public companion construction, frontend implementation and integrations remain held.
