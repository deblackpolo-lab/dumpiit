# DumpIt prototype workspace

Open `DumpIt-representative-v0.1.figcraft` in the installed FigCraft 0.18.1 application. Use `Open-DumpIt-FigCraft.ps1` for visible attached operation on port 7979. It preserves existing open work by refusing to close an uncontrolled editor.

The native file contains Customer, Driver and Admin representative views, two linked review journeys, a sample assignment outcome and foundations. Start with `exports/representative-overview.png`; individual 2× previews are alongside it. The reusable vector illustration is `assets/collection-worker.svg`.

Read [the verification and resume report](../docs/DumpIt-FigCraft-verification-2026-11-16.md) before continuing. All records are synthetic; O1–O8 remain unresolved. The remaining screen inventory is not yet designed or approved.

`automation/` holds the local MCP client, historical authoring requests and observed verification results. Do not replay initial build scripts into the existing file. `automation/export-previews.ps1` regenerates the individual previews from the saved native document.

All prototypes must be approved before frontend implementation. All Customer, Driver, Admin and public companion frontends must then be accepted with mock data before backend implementation or real provider integration.
