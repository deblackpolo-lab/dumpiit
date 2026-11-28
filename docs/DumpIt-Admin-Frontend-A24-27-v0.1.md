# Admin frontend A24–A27

Subsequent owner decision · 27 November 2026: attachment `5812464c-a0dc-438e-afca-ec6197dc5286` approves A24–A27 for continued frontend development and authorises A28–A33. The milestone record below is preserved as reported; current work is documented in [A28–A33](DumpIt-Admin-Frontend-A28-33-v0.1.md).

27 November 2026 · **Pending owner functional review.** Owner attachment `380ddfc3-4146-4496-b565-78c6c1cf40b4/Pasted text.txt` approves A18–A23 for continued frontend development and authorises these four additional primaries. Reused the existing React/TypeScript application and components; no dependencies, app, backend or real operations added. Historical full FigCraft acceptance remains **BLOCKED**.

[Open local Admin](http://127.0.0.1:5173/) → Employees or Vehicles. If stopped, run `npm run dev` from the workspace root. [Run/reset instructions](../apps/admin/README.md).

| Screen | Route | Working functions and actual Chrome preview |
|---|---|---|
| A24 Employees | `/employees` | Search name/ID/job/team, employment filter, linked Driver/access and permission-aware pay-source availability, new employee and profile links. [Preview](evidence/admin-frontend-m6/A24-1024.png) |
| A25 Employee profile/pay history | `/employees/:id` | Contact, job/team/location/start/status editor; reviewed change and employment/access impact; linked Driver/vehicle/work, source pay references and history. [Preview](evidence/admin-frontend-m6/A25-1024.png) |
| A26 Vehicles | `/vehicles` | Registration/identifier/category/driver search, readiness filter, assigned work, draft creation, duplicate registration prevention and detail links. [Preview](evidence/admin-frontend-m6/A26-1024.png) |
| A27 Vehicle detail/maintenance/fuel | `/vehicles/:id` | Profile/odometer editor; issue, plan, restriction, completion and recovery reviews; retained assignments, Driver/customer links, fuel sources and activity. [Preview](evidence/admin-frontend-m6/A27-1024.png) |

`new` reuses each profile editor. Existing dark styling is retained; no broad design polish or Doctor was run. B05 main exports, pay-history and 20L source exports were inspected before implementation. No FigCraft file or connection was modified.

## Canonical data and eligibility

`packages/domain/src/workforce.ts` extends the existing typed state and command reducer. There is one Employee/Person/Driver identity and one company-vehicle register; screens do not maintain competing copies. EMP-007 ↔ PERSON-007 ↔ DRV-007 remains Yaw, and EMP-008/DRV-008 remains Kwame. Five labelled B05 non-driver employee examples and two B05 unassigned vehicle examples supplement the existing identities. New employees receive no Driver account or application grant. Editing a job title cannot grant a capability.

Employee name/email changes update the canonical person and linked Driver; phone reads use the same employee record. Operational references remain stable. Employment status is separate from Driver authorisation: inactive/left employment blocks new dispatch, retains the explicit access flag for review, and exposes an Attention issue. It does not cancel/reassign bookings, erase duties, or change pay sources. The mock full profile has separately named personnel-read/write, pay-read, fleet and fuel-read capabilities. Read-only operational sessions cannot see personnel/pay source details or fuel source details. This is frontend simulation, not server security.

Vehicle changes preserve ID and assignment history. Registration comparison ignores case, spaces and hyphens; assigned registrations are protected from direct editing. New vehicles stay drafts without verified compatibility. Odometer readings are optional, whole and nonnegative; accepted readings cannot move backwards. Category text does not create carrying capacity or compatibility. GA-3260-24 retains its previous unavailable/review state and unknown category.

General physical carrying capacity remains unconfigured under O4. The existing approved A01–A23 **specific B01 medium-bin booking/vehicle compatibility fixtures** continue to permit their bounded mock journeys. They do not establish general vehicle limits. New/unknown combinations are rejected. This preserves the owner's required successful assignment journey without promoting unconfigured vehicles into service.

## Maintenance and retained work

Record issue → review linked vehicle/work → accept global or dated restriction → record completed maintenance → separately review recovery. Restrictions block conflicting new assignments. Known active collections and Driver-linked original/temporary/delivery follow-ups remain visible; no accepted assignment, customer date, payment, collection, custody outcome or salary source is silently changed. Attention links back to the affected vehicle. Routes, Booking Details, Employee/Driver profiles and Vehicle Details resolve the same assignment IDs and vehicle references.

Completion requires an open issue, valid date and evidence. It neither ends the restriction nor completes customer bookings. Recovery requires all open maintenance issues for the vehicle to be complete, with a reason; it restores only the recorded previous readiness. A previously unconfigured/unavailable vehicle does not become available through recovery. Dated restrictions constrain their recorded window, while global restrictions cover all dates until reviewed recovery. Switching scopes ignores hidden blank date/time inputs safely. Review/detail windows use readable clock times.

Evidence: [restriction](evidence/admin-frontend-m6/A27-maintenance-restriction.png), [completed/recovered](evidence/admin-frontend-m6/A27-maintenance-recovered.png), [dated restriction](evidence/admin-frontend-m6/A27-dated-restriction.png), [same accepted assignment](evidence/admin-frontend-m6/A27-connected-assignment.png), [unconfigured vehicle blocked](evidence/admin-frontend-m6/A26-unconfigured-dispatch-blocked.png), [employment/access review](evidence/admin-frontend-m6/A25-employment-access-review.png).

## Pay and fuel boundaries

B05 supplies Yaw read-only Paid/Part-paid/Unpaid source states with **amounts not loaded**. These references neither calculate salary/balance nor create payments, advances, deductions, adjustments or new financial obligations. Unconfigured employees show pay not loaded; personnel edits leave all pay references unchanged. Payroll A46–A48 remains held. [New employee/no pay](evidence/admin-frontend-m6/A25-new-employee-no-pay.png), [updated linked identity](evidence/admin-frontend-m6/A25-Yaw-updated.png).

FUEL-ISS-007 is the B05 **20L office-issued** synthetic source to GA-2418-24/Yaw. Consumption, cost, stock balance, tank balance and efficiency remain unrecorded. Purchased, received, issued and consumed fuel are not conflated; no expense or telemetry is fabricated. Both real vehicle fuel types stay **unresolved/unverified**. Earlier Diesel compatibility stays a FigCraft-only fixture and is not migrated into vehicle configuration. Unverified fuel cannot be eligible for a confirmed real issue. Office Fuel A56–A59 remains held. [20L source](evidence/admin-frontend-m6/A27-fuel-source-20L.png).

## Browser-local migration and reset

Same key `dumpiit.admin.synthetic.v1`, envelope **schema4**. Valid schema3 data gains deterministic employment/fleet metadata and labelled B05 read-only sources without overwriting customer profiles, subscription terms/entitlements, accepted prices, pricing drafts, dates, payments, assignments, progress, custody events, revisions or idempotency history. Existing employee/person/vehicle IDs are retained. Version1/2 migrations remain supported. Hydration does not write; a later accepted action atomically saves schema4. Corrupt relationships, duplicate registrations or incompatible data are retained for recovery rather than silently replaced.

Actual Chrome schema3 migration preserved Ama's accepted original return, temporary obligation, subscriptions and pricing records through reload, then wrote schema4 after a reviewed employee edit. Unit migration tests additionally preserve saved contact/pricing changes and revision11 without hydration writes. Confirmed Reset Demo Data restores all A01–A27 seed relationships; no Driver/pay grant is added by new employee creation.

Accepted changes survive refresh. Unsaved employee, vehicle, maintenance and restriction forms are local to their mounted editor; they are not promised across navigation/reload. Mock session/profile controls reset on full page reload as in the earlier milestones. Browser tests use isolated contexts, not the owner's browser profile.

## Verification and preservation

**PASS:** TypeScript, ESLint, production build, **108/108 unit/component tests**, **62/62 installed-Chrome tests**, with no skipped/flaky browser results. [Unit results](evidence/admin-frontend-m6/unit-results.json), [Chrome results](evidence/admin-frontend-m6/browser-results.json), [verification summary](evidence/admin-frontend-m6/verification-summary.json). Five frontend artwork copies also match the preserved sources byte-for-byte: [hash comparison](evidence/admin-frontend-m6/artwork-copy-hashes.json).

Chrome journeys cover all owner A–H scenarios plus separate employment/access, sensitivity/failure/session, schema3 migration, dated/all-date scope and four-screen1024px checks. Unit cases cover identity, no automatic grants, duplicates, immutable pay/history, registration/odometer, global/dated availability, maintenance completion/recovery, other unresolved issues, failure/idempotency, fuel semantics, corrupt data, migration and reset. Existing A01–A23 regressions remain part of the full suite. New Chrome cases assert no external page requests.

Actual four-screen1024px captures were opened for controls, labels, table wrapping, clipping and page overflow. Maintenance/retained-work captures were also inspected. Local refinements removed duplicate capacity text, formatted restriction windows as clock times and corrected hidden time-field handling when switching to all dates. A new permission assertion was corrected to use in-app navigation because a full reload intentionally starts a new mock session. The initial sandbox dev server was inaccessible to external Chrome; the same app was restarted outside that sandbox, then the browser suite was rerun. An unused test type import and synthetic registration validation edge were corrected before final checks.

[Preservation](evidence/admin-frontend-m6/preservation.json): **2,721 original native documents/assets/references/exports, zero changes.** Earlier milestone evidence remains preserved. No prototype acceptance status changed. Coded Chrome interaction and screenshot inspection are separate from FigCraft playback, native mobile/runtime, OS-keyboard and screen-reader tests; those were not run. No real payroll, accounting, telemetry, provider or server-side security verification is claimed.

## Remaining boundaries

Owner functional review is pending. O1–O8, final employment/contracts/disciplinary/access authority, payroll adjustments, legal/retention, capacity/compatibility, actual fuel configuration and final Admin-logo policies remain unresolved. There are no maintenance invoices, supplier payments, measured consumption or new salary transactions. The production build reports a non-blocking warning for its approximately537kB minified main bundle; route splitting/performance profiling remains future work.

**Stopped at A27. A28 onward, full payroll/Office Fuel, Customer/Driver/public frontend, backend/database/providers, production infrastructure and live operations remain held.**
