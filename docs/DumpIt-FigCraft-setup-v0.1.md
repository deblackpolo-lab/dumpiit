# DumpIt — FigCraft setup and frontend-first workflow

Version: 0.1 · Updated for the owner's installed Windows copy · 16 November 2026

## 1. Confirmed approach

The owner wants all Customer, Driver and Super Admin prototypes reviewed first, then every frontend implemented with sample data, and backend work afterwards. The mobile product remains one Expo/React Native/TypeScript app with Customer and authorised Driver workspaces for Android and iOS; Admin is a separate web application.

Latest correction: start at shared splash/entry and finish the entire Customer experience, then finish Driver, then begin Admin. The old instruction to create samples from all three roles is withdrawn. Use `DumpIt-mobile-design-order.md` for the numbered mobile register and the installed Taste/UI UX Pro Max/Impeccable workflow. Preserve the working connection and current design files; this guide is reference for connection issues, not an instruction to restart setup that already works.

FigCraft is the requested design/prototype tool. Codex can be involved while creating the designs as well as later when implementing the approved frontends. The current PRD and business rules remain the product reference. The screen inventory defines coverage; it is not a claim that those screens have been drawn or built.

## 2. Repository findings

Inspected repository: [storytold/figcraft](https://github.com/storytold/figcraft).
Pinned release: [v0.18.1](https://github.com/storytold/figcraft/releases/tag/v0.18.1), published 12 November 2026, commit 4acc293c2ec941ac1400837ee7e3ab51780399f8.

| Finding | Consequence for DumpIt |
|---|---|
| The repository describes a free, open-source editor with an MIT/Apache-2.0 licence choice and calls the product alpha. | Suitable to evaluate as a prototype workspace; verify the required workflow before producing the full design set. |
| Native design documents, components, variables, layouts and prototype interactions are available. | Build editable screens and a shared visual system from the approved dark reference. |
| The Windows release lists x64 MSI and portable ZIP packages. Tagged packaging builds the GUI and CLI together. | The owner has now installed FigCraft. Reuse that copy and locate both executables; a Rust source build is unnecessary for the prebuilt route. |
| MCP offers attached and headless operation. | Prefer attached operation so the owner can see changes on the desktop canvas. |
| The inspected code-export enum includes web React, CSS/HTML and other targets, but no React Native target. React output uses web elements and CSS. | Use exports as implementation references. Codex must implement the mobile designs using React Native; exported web React is most relevant to Admin. |

Primary evidence: [tagged README](https://github.com/storytold/figcraft/blob/v0.18.1/README.md), [Windows packaging](https://github.com/storytold/figcraft/blob/v0.18.1/packaging/windows/package.ps1), [MCP documentation](https://github.com/storytold/figcraft/blob/v0.18.1/docs/mcp.md), [code-export targets](https://github.com/storytold/figcraft/blob/v0.18.1/crates/engine/src/dev/codegen.rs), [React generator](https://github.com/storytold/figcraft/blob/v0.18.1/crates/engine/src/dev/codegen/html.rs).

The owner has reported a successful Windows installation. The research in this guide is a read-only inspection of documentation, release metadata and source; the assistant has not inspected or tested that installed copy. Version, paths and the live editing connection must be checked by local Codex. Source inspection does not establish runtime reliability.

## 3. Recommended Windows setup

Use the Windows FigCraft app and Windows CLI with native Windows Codex for the simplest local attachment. FigCraft's control channel binds to loopback. WSL networking can differ: default NAT and mirrored mode do not have identical localhost behaviour. If the current Codex session runs in WSL, identify that before choosing paths and connection settings. [Microsoft WSL networking](https://learn.microsoft.com/windows/wsl/networking); [OpenAI Windows guidance](https://developers.openai.com/codex/windows).

### Step 1 — Locate the installed copy

Installation is already reported complete; do not reinstall simply to follow this guide. The inspected v0.18.1 MSI records its folder as `InstallDir` under `HKCU\Software\FigCraft` for a user installation or `HKLM\Software\FigCraft` for a machine installation. Default folders differ by installation scope, and the installer also permits an existing/custom folder.

Both `figcraft.exe` and `figcraft-cli.exe` should be located before configuring Codex. In native Windows PowerShell, this read-only command lists the remembered folders:

```powershell
Get-ItemProperty -Path 'HKCU:\Software\FigCraft','HKLM:\Software\FigCraft' -Name InstallDir -ErrorAction SilentlyContinue |
  Select-Object PSPath, InstallDir
```

The default per-user folder is `%LOCALAPPDATA%\Programs\ArtCraft\FigCraft`; the x64 machine default is under `%ProgramW6432%\ArtCraft\FigCraft`. Inspect the actual registry result and executable files. If multiple copies exist, identify the one the owner installed rather than arbitrarily choosing one. If no registry entry exists, inspect the Start menu shortcut's target or the running process path before assuming a portable installation.

Primary evidence: [installer policy](https://github.com/storytold/figcraft/blob/v0.18.1/packaging/windows/install-policy.wxi), [installer payload and registration](https://github.com/storytold/figcraft/blob/v0.18.1/packaging/windows/figcraft.wxs).

Keep the application installed in its chosen location. The project contains the product documents and designs; it does not need a copy of FigCraft's source repository or binaries.

### Step 2 — Keep the designs in the DumpIt workspace

Proposed project folder: D:\Documents\DumpIt

Proposed design folders: design\references, design\exports and design\assets. Put the approved reference images in design\references and the product documents in docs. Keep FigCraft's application files in their installed folder.

### Step 3 — Check the CLI and launch the editor

First set `$dumpitFigcraftDir` to the actual folder verified in Step 1. The angle-bracket text below is a placeholder, not a literal installation path. Check both files, then inspect the installed CLI version/help:

```powershell
$dumpitFigcraftDir = '<verified installation folder>'
Test-Path (Join-Path $dumpitFigcraftDir 'figcraft.exe')
Test-Path (Join-Path $dumpitFigcraftDir 'figcraft-cli.exe')
& (Join-Path $dumpitFigcraftDir 'figcraft-cli.exe') --version
& (Join-Path $dumpitFigcraftDir 'figcraft-cli.exe') mcp --help
```

Proceed only when both file checks are true and the installed CLI supports the documented flags. Save any open design work and close the normally launched editor before reopening it with the control channel. Do not force-close a window with unsaved work. Use a free local port if 7979 is already occupied and keep the chosen port consistent in the MCP settings.

```powershell
Start-Process -FilePath (Join-Path $dumpitFigcraftDir 'figcraft.exe') -ArgumentList '--control','7979'
```

Keep that editor instance open while Codex works on the designs. An ordinary Start menu launch may omit the control flag; reuse this launch command when working with attached Codex.

### Step 4 — Connect Codex

MCP is the connection that lets Codex use FigCraft as a tool. FigCraft is installed on the computer; Codex starts its CLI to control the editor.

Prefer a DumpIt project-scoped .codex/config.toml entry, preserving any existing settings:

```toml
[mcp_servers.figcraft]
command = '<verified absolute path to figcraft-cli.exe>'
args = ["mcp", "--attach", "7979"]
```

Replace the placeholder with the actual Windows path, using a TOML literal string as shown. Use this only in the trusted DumpIt workspace. The standard CLI alternative adds a server to Codex's normal configuration, so use it instead of the project entry only if that scope is wanted:

```powershell
codex mcp add figcraft -- (Join-Path $dumpitFigcraftDir 'figcraft-cli.exe') mcp --attach 7979
codex mcp list
```

Choose one configuration route and check for an existing server entry first. Codex also offers a settings interface for adding a STDIO server: the command is the verified CLI path and its arguments are `mcp`, `--attach`, `7979`. Reload the Codex IDE extension/session after changes; use its MCP view or /mcp to inspect connection status. A registered entry is not proof of a successful tool call. If the current session cannot load new MCP tools until a restart, report that boundary and resume the editing check in a new session. Codex CLI help in the research environment was inspected, and the supported command shape agrees with [official OpenAI MCP documentation](https://learn.chatgpt.com/docs/extend/mcp?surface=cli). This was not a test of the owner's Codex installation or the FigCraft Windows binary.

The port is FigCraft's control channel, not an HTTP MCP address. The configured connection uses the CLI over stdio. FigCraft's [MCP documentation](https://github.com/storytold/figcraft/blob/v0.18.1/docs/mcp.md) explains both modes.

Optional folder confinement is supported. For attached mode, configure automation read/write roots on the GUI launch command, not on CLI --attach. Create the allowed folders first. This can keep design writes within the DumpIt design workspace; it is not needed to explain the basic setup.

### Step 5 — Verify through the active Shared/Customer flow

If these checks have already passed locally, keep their evidence and continue design. Otherwise verify with the active Shared/Customer entry flow and Customer Home. Do not create early Driver/Admin samples. Preserve existing design work while checking:

1. The connected editor shows the changes.
2. Text, spacing and assets render correctly.
3. The document saves as a native .figcraft file.
4. Closing/reopening preserves the work.
5. PNG export opens correctly.
6. One prototype connection works as expected.

A configured MCP entry alone is not a completed connection test. Preserve any error exactly; inspect the current design before repeating an edit whose outcome is uncertain.

## 4. How we will generate the complete prototype

Proposed document organisation:

| Page/group | Contents |
|---|---|
| Foundations | Colour/type/spacing tokens, illustration direction and common components |
| Shared | Welcome, authentication, verification, role entry and permission explanations |
| Customer | Onboarding, booking, plans, payments, bins, washing/returns, history and account |
| Driver | Daily assignments, routes, jobs, handovers, returns, exceptions and sync states |
| Admin operations | Overview, bookings, dispatch, service areas, fleet, bins and washing |
| Admin finance | Payments, expenses, salaries, stock, office fuel, losses and reports |
| Public/support | Privacy, support and external account-deletion request |
| States and flows | Error/empty/pending/denied states and linked prototype journeys |

These groups describe eventual coverage, not permission to draw them in parallel. Generate Shared/Customer first, Driver next, then Admin after mobile acceptance. The full numbered sequence and review checkpoints are in `DumpIt-mobile-design-order.md`. Use the owner's installed design skills after reading their actual definitions. Keep the same components and sample records, review the rendered batch, and fix observed issues before extending it. The approved dark references remain the visual baseline; the preview's customer, dates and balance are illustrative.

Each screen needs a purpose, clear primary action, back path, validation, relevant empty/error states, and links to applicable business rules. Return obligations and temporary-bin rubbish coverage must be visible where relevant. Customer screens must not expose internal driver-assignment waiting states.

Use sample pricing labelled as such until actual rates are configured. Prototype states cannot decide open billing, missed-pickup, refund or bin-return policies.

## 5. Handoff to frontend code

The handoff should include the native .figcraft document, exported reference images, approved illustrations/assets, named components/tokens, interaction notes, screen IDs, and sample scenarios.

Codex then implements:

- One Android/iOS Expo app with customer and authorised-driver routes.
- A separate responsive Admin web frontend.
- Public support, privacy and account-deletion request/status frontends.
- Mock data/services for every feature, with loading, failure and pending variants.
- A development-only way to reproduce review scenarios.

Authentication, pricing responses, payment verification, assignment updates, persistent stock/finance records, notifications and automatic media deletion remain simulated until the later backend phase. Clicking a mock completion button is evidence of UI behaviour only.

Acceptance covers all Customer, Driver and Admin screens before backend implementation. The detailed backend contracts can be refined while reviewing the frontends without creating provider projects or live integrations.

## 6. Android and iOS design requirements

These affect existing screens as well as a few additional flows:

| Requirement | DumpIt design decision |
|---|---|
| Safe areas and keyboard | Keep forms, bottom buttons and navigation clear of notches, status bars, keyboards and home indicators. |
| Adaptive layout | Test small and large phones and enlarged text; let content grow or scroll. Admin also needs desktop/tablet layouts. |
| Accessibility | Meaningful labels, focus order, contrast and status text alongside colour. Proposed touch targets: at least 44 pt on iOS and 48 dp on Android. |
| Native navigation | Respect Android system back and appropriate iOS back gestures; protect entered data when leaving a form. |
| Permission timing | Ask for foreground location when Use my location is tapped, camera when capture is selected, microphone only if recording audio, and notifications when their purpose is clear. |
| Permission refusal | Keep manual address/landmark/pin entry, picker cancellation and settings recovery states usable. No blanket all-permissions onboarding requirement. |
| Media selection | Prefer the system photo/video picker. Exact permissions vary by OS and capture/export choice; do not assume every video path is permission-free. |
| Account deletion | Include in-app initiation, confirmation and outcome states, plus a public web request route for Google Play. Explain legitimately retained data without inventing a policy. |
| Service payments | Waste collection/washing are physical services. Apply external-service checkout using the chosen Paystack integration; recurring collection does not itself make this a digital in-app subscription. |
| Review access | Prepare customer and authorised-driver demo accounts and sample jobs when release work begins. Reviewer access must not become public driver self-approval. |
| Release assets | Design app icon, launch screen, screenshots, privacy/support links and permission explanations. Verify current SDK/store requirements when selecting the release configuration. |
| Real device checks | Test keyboard, camera/media selection, navigation, gestures, text scaling and later notification/payment return behaviour on actual Android/iOS devices. |

Official references: [Expo safe areas](https://docs.expo.dev/develop/user-interface/safe-areas/), [Apple accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Android accessibility](https://developer.android.com/guide/topics/ui/accessibility/apps), [Android permission flow](https://developer.android.com/training/permissions/requesting), [Android photo picker](https://developer.android.com/training/data-storage/shared/photo-picker), [Expo ImagePicker](https://docs.expo.dev/versions/latest/sdk/imagepicker/).

Account deletion references: [Apple](https://developer.apple.com/support/offering-account-deletion-in-your-app/), [Google Play](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en). Account deletion, subscription cancellation, outstanding bin recovery and pickup-media deletion remain distinct processes.

Payment-category references: [Apple 3.1.3(e)](https://developer.apple.com/app-store/review/guidelines/), [Google Payments policy](https://support.google.com/googleplay/android-developer/answer/9858738?hl=en). Applying these categories to DumpIt is an inference from the service description, not a store approval.

Review references: [Apple review information](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review/), [Google sign-in requirements](https://support.google.com/googleplay/android-developer/answer/15748846?hl=en).

### Development on the owner's Windows laptop

Windows supports the design and frontend-development stages. Expo documents cloud builds and a hosted iOS Simulator controllable from Windows/Linux; a local iOS Simulator runs on macOS. Use physical-device checks as well. Evaluate current service availability and allowances before selecting hosted builds/simulators. [Expo development builds](https://docs.expo.dev/develop/development-builds/introduction/); [Expo simulator without a Mac](https://docs.expo.dev/eas/simulators/how-to/work-without-a-mac/).

FigCraft's open-source availability does not establish unlimited Codex usage, cloud builds or free app-store publication. This guide activates no paid service.

## 7. Connection task, only when setup remains unverified

For the current design correction, use the task in `DumpIt-mobile-design-order.md`. The following is a narrower connection task only if local evidence shows setup remains incomplete; it is not a claim that it has been executed:

```text
Set up FigCraft for the DumpIt design workspace on this Windows computer.

Read the DumpIt decision record, PRD, business rules, frontend-first roadmap,
screen inventory, and FigCraft setup guide in the selected workspace.
Confirm whether this session is native Windows or WSL and identify the actual
workspace before choosing paths.

The owner has already installed FigCraft. Reuse that installation and verify
its version/help and actual GUI/CLI paths. Do not reinstall the portable copy
or assume an example C: or D: path is real. Preserve unsaved design work before
relaunching the GUI with the control flag. Keep tool files outside the project.
Configure a project-scoped FigCraft MCP entry without replacing unrelated
Codex settings. Launch the editor's control channel and attach through
figcraft-cli, preserving applicable permissions.

Verify connection, edit, render, save, reopen and PNG export using the active
Shared/Customer flow and synthetic data. Do not create Driver/Admin samples.
Record the actual paths and results. Reuse any already proven setup.
Follow the approved black/white/charcoal illustration direction.
Treat FigCraft web React output as web code, not React Native.

This task covers unresolved prototype-tool setup and its Shared/Customer check.
Do not scaffold the product or create backend services in this setup task.
The product sequence is all prototypes approved, all frontends with mock
data accepted, then backend implementation.
```

## Current status

Local inspection and the Shared/Customer M1 correction were completed using the existing installed FigCraft 0.18.1 copy and attached port 7979. The original document, assets, exports and working configuration are preserved. [M1 frames 01–06](../design/M1-review.md) are saved as `design/DumpIt-mobile-M1-v0.2.figcraft` and await owner visual approval. The rejected three-role sample is historical connection evidence only. Do not repeat successful setup or create early role samples. Complete Customer acceptance precedes Driver; Driver acceptance precedes Admin. All frontend and backend implementation remains later work.
