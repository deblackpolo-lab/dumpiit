# DumpIt — local FigCraft verification

16 November 2026 (UTC). Representative tool check completed; full prototypes are not yet designed or approved.

**Historical connection evidence only.** The owner subsequently rejected the representative visual direction and withdrew the early three-role sample instruction. Preserve these files, but hold Driver/Admin design. The current Shared/Customer checkpoint is [M1-review.md](../design/M1-review.md), awaiting visual approval. Resume through the numbered mobile register, not the old sample task below.

## Product and delivery boundaries

DumpIt operates waste collection around Spintex using company drivers and vehicles. Customer and authorised Driver workspaces belong in one Android/iOS app. Super Admin uses a separate web dashboard and assigns work internally. Paid booking confirmation does not wait for assignment, and neither confirmation nor assignment means collection is complete.

The approved references were both opened: `design/references/workouts-style-reference.jpg` and `design/references/approved-dumpit-concept.png`. The representative follows their black canvas, white type, charcoal panels, grey outlines, rounded corners and monochrome illustration direction, with restrained green success badges.

Delivery remains: approve all Customer, Driver, Admin and public companion prototypes; implement and accept all frontends with mocks; then implement the backend and real integrations. Mobile remains React Native + Expo + TypeScript; Admin remains React + TypeScript. No product scaffold, schema or provider project was created.

O1–O8 remain unresolved: billing boundaries/fifth weekdays and other plan counts; ordinary-bin issuance and charges; amendments/cancellations/refunds; accepted materials/capacity/windows; washing and return timing/combined-visit attribution; payment channels/renewals/cash; accounting/costing; and offline finalisation/media handling. Exactly four collections in the described monthly package is confirmed. No example date, amount or return arrangement in this check settles an open policy.

## Observed installation and connection

| Item | Observed result |
|---|---|
| Execution | Native Windows, `Win32NT`; no WSL variables. Windows build 10.0.26200, PowerShell 7.6.9. |
| Installed folder | `C:\Users\Nana Kwadwo\AppData\Local\Programs\ArtCraft\FigCraft\` |
| Registry | `HKCU\Software\FigCraft\InstallDir` points to that same folder. |
| GUI | `figcraft.exe`, file/product version 0.18.1. |
| CLI | `figcraft-cli.exe --version` reports `figcraft-cli 0.18.1`. |
| Supported options | CLI `mcp --help` confirms `--attach <PORT>`; GUI's usage output confirms `--control PORT`. GUI `--help` itself is unsupported and prints usage. |
| Existing work | Existing window was inspected: Home/Recents only, no open design tab. It was closed normally before relaunch; no forced close or discard. |
| Visible application | Relaunched the installed GUI with `--control 7979`. |
| MCP | Installed CLI launched with `mcp --attach 7979`. Initialization returned FigCraft 0.18.1, protocol 2025-06-18, and an explicit attached backend at `127.0.0.1:7979`. Tool discovery and live editing succeeded. |
| Codex configuration | One project entry in `.codex/config.toml`; `codex mcp get figcraft` resolves the correct executable and arguments. Existing global configuration was not edited. Workspace already has a trusted entry. Installed Codex CLI reports 0.145.0. |

The default shell sandbox blocks loopback sockets (`os error 10013`). The authorised attached client was run outside that socket restriction. This is separate from FigCraft's own connection state.

This chat did not dynamically acquire a native `figcraft` tool namespace after configuration. Verification used the actual installed MCP server through `design/automation/figcraft-mcp.mjs`, a small stdio client, attached to the visible editor. A parsed MCP entry alone was not treated as connection evidence.

Project configuration and stdio command/argument syntax agree with [OpenAI's MCP configuration documentation](https://learn.chatgpt.com/docs/extend/mcp?surface=cli); trusted project scope is described in [Config basics](https://learn.chatgpt.com/docs/config-file/config-basic). FigCraft's mode is described in its [tagged MCP documentation](https://github.com/storytold/figcraft/blob/v0.18.1/docs/mcp.md). Installed help and observed runtime results control the local findings above.

## Native document and verification

Saved file: [DumpIt-representative-v0.1.figcraft](../design/DumpIt-representative-v0.1.figcraft), 69,369 bytes. The installed CLI reads it as 321 nodes, 43 native styles, seven top-level frames and no external raster-image dependencies. The illustration consists of editable vectors.

| Check | Result |
|---|---|
| Customer view | CU-01, 390 × 844. Confirmed sample pickup, clear Book a pickup action, exactly four monthly entitlements, company-owned bin. No customer-facing assignment status. |
| Driver view | DR-04, 390 × 844. Assigned DI-1042 matches the Customer scenario; company route/vehicle, location and onsite-emptying instructions. |
| Admin view | AW-03, 1440 × 960. Readable bookings table, payment/service separation, internal assignment control, and collection-complete/washing-pending example. |
| Supporting frames | Booking entry, internal assignment dialog, assignment-saved table state and visual foundations. |
| Inspect/edit/render | Live native creation, subsequent icon/interaction edits, document-tree inspection, and MCP PNG rendering all succeeded. |
| Save/reopen | Saved; inspected `dirty: false`; closed the clean tab without force; reopened the native file from disk. Reopened document was clean, with all seven frames and styles retained. |
| Customer interaction | In the actual presenter, clicked Book a pickup, observed BK-01, clicked Back to Home, observed CU-01. Passed. |
| Admin interaction | In the actual presenter, clicked Assign, observed the overlay, clicked Assign Kojo, observed the changed row and assignment count changing from one to zero. Passed. Customer confirmation remains Confirmed. |
| Preview review | Opened the exported PNGs and reviewed text, spacing, card/table boundaries, safe-area placement and primary actions. No material clipping observed at the supplied fixed sizes. |

One refinement batch was rejected because 0.18.1 restricts `description` to components. Inspection confirmed the batch rolled back before retry. Handoff notes were then stored using supported node `pluginData` instead. There was no duplicate replay of the partially attempted edits.

An apparent missing Driver status/navigation detail in a preview display prompted an exporter comparison. The attached export and installed CLI export were byte-identical: SHA-256 `2BC161985F21830B51F0FB70B2545533920DDF6908E5C340A30BB931C8A75268`. No exporter defect was established. Delivered per-frame previews were regenerated with the installed CLI from the saved native document; the combined overview was rendered through attached MCP.

## Review files

All paths below are relative to the project root.

| File | Dimensions |
|---|---|
| `design/exports/representative-overview.png` | 2000 × 818 |
| `design/exports/customer-home.png` | 780 × 1688 |
| `design/exports/driver-task.png` | 780 × 1688 |
| `design/exports/admin-bookings.png` | 2880 × 1920 |
| `design/exports/customer-booking-entry.png` | 780 × 1688 |
| `design/exports/admin-assignment.png` | 960 × 1016 |
| `design/exports/admin-assignment-saved.png` | 2880 × 1920 |
| `design/exports/foundations.png` | 1868 × 1320 |

Reusable artwork: `design/assets/collection-worker.svg`.

Local verification evidence, command recipes and tool schemas are under `design/automation/`. Initial build/refinement recipes are historical authoring evidence, not idempotent setup commands; do not replay them into the existing design. Use `export-previews.ps1` there to regenerate the seven per-frame previews from the saved file.

## Restart and resume

No blocker remains for this representative design check. To load the configured FigCraft server as native tools in Codex:

1. Keep the controlled FigCraft window open. Fully quit the Codex desktop application, then reopen it.
2. Open the trusted workspace `C:\Users\Nana Kwadwo\Documents\DumpiiT` and resume this chat. If an existing chat still has the old tool inventory, start a new chat in the same workspace.
3. Send: **“Resume DumpIt FigCraft work. Read docs/DumpIt-FigCraft-verification-2026-11-16.md, verify the native FigCraft MCP tools, and inspect the existing representative document before editing.”**
4. Verify an actual native inspection call. Do not add another MCP entry or rebuild the representative file merely to reconnect.

For later launches, run `design/Open-DumpIt-FigCraft.ps1` in PowerShell. It uses the verified installed executable, port 7979 and native document. It reuses an existing controlled process and refuses to close a normally launched editor with possible unsaved work. To start manually, save and close any existing uncontrolled window normally, then run the installed `figcraft.exe --control 7979`.

Remaining scope limits: this is a representative fixed-size check, not approval of the complete prototypes or a complete interactive app. Other navigation, alternate dropdown choices, Driver maps/actions, Android/iOS variants, text scaling, responsive Admin layouts and the verification animation/reduced-motion success scene belong to the subsequent prototype work. Native Codex tool loading after restart has not yet been observed.
