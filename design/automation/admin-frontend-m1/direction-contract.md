# Admin frontend milestone A01–A03

Mode: Operate. Platform: web. Owner Option B approval, 26 November 2026, attachment 5ac025c1-d40d-494c-ab4e-405eef408219.

THESIS: An office operator can inspect a booking from the approved Dashboard and Bookings views, then return without losing its context.

OWN-WORLD: Inherit approved B01 v0.2 and repaired A01/A02 previews. Black/charcoal, white/grey, Segoe UI, contained panels, restrained borders and dense professional tables. No new palette or logo policy. Mobile system remains unchanged.

STORY: Dashboard → Bookings → selected actual synthetic booking → Details → Back with filters, sort, selection and table position. Search and filters expose meaningful empty states. Mock loading, refresh error, render failure, expired session and denied permission are recoverable without mutating accepted fixture records. Service, payment, collection and internal assignment stay distinct. No assignment, change or cancellation workflow in this milestone.

FIRST VIEWPORT: Fixed 240px sidebar, 64px topbar, 32px gutters at approved 1440px; rail at 1024px. Purpose heading leads. Preserve source six-metric strip, two-column Dashboard and Service/Payment/History details. Contain table overflow. Inspect 1440, 1366 and 1024 widths plus narrow fallback. Main action: open a selected booking.

FORM: seed: none (pinned). Code-led translation from existing editable FigCraft layouts and measured design system, not a newly generated aesthetic comp. Installed inspect.code React export is retained as evidence but has no semantic buttons, links or handlers; implement semantic components, routing and typed fixtures. No raster artwork required, no image generation used.

FINISH: Actual browser screenshots and connected interactions, TypeScript/build/lint and meaningful tests. Fresh independent finish review and comparison-only documentation. Preserve DESIGN.md and sidecar; no durable design-system change. Stop at three coded primaries pending owner review. Historical full FigCraft acceptance remains BLOCKED; O1–O8 and other owner policies remain unresolved. No backend or live services.
