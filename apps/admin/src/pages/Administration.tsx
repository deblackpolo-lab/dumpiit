import { useState, type ReactNode } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import {
  staffDirectory,
  staffGrant,
  permissionPresets,
  driverWorkspaceAccess,
  administrationProblems,
  administrationPermission,
  administrationSource,
  currentSettings,
  settingProposals,
  settingsImpact,
  settingFingerprint,
  importCategories,
  importFields,
  parseSyntheticCsv,
  importPreview,
  importFingerprint,
  sampleImport,
  backgroundJobs,
  jobFingerprint,
  mediaTasks,
  mediaCleanupSummary,
  ackTargets,
  administrationHref,
  auditSourceHref,
  auditScopeAllowed,
  adminClock,
  money,
  type AdministrationChange,
  type SettingKey,
  type SettingProposal,
  type ImportInput,
  type ImportCategory,
  type ImportRow,
  type BackgroundJob,
  type MediaTask,
  type AuditSnapshot,
  type Permission,
  type Outcome,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { PageHeading } from "../components/Layout";
import { Button, Card, Dialog } from "../components/ui";
import { Feedback } from "../components/operations";

const destinations = [
  ["Access", "/roles"],
  ["Audit", "/audit"],
  ["Settings", "/settings"],
  ["Imports", "/imports"],
  ["Recovery", "/system-recovery"],
  ["Media cleanup", "/media-cleanup"],
] as const;
const meta = (revision: number, actor: string) => ({
  id: crypto.randomUUID(),
  expectedRevision: revision,
  time: new Date(Date.parse(adminClock) + revision * 1000).toISOString(),
  reviewedActorId: actor,
});
function useQuery() {
  const [q, set] = useSearchParams();
  return {
    q,
    update: (patch: Record<string, string>) => {
      const next = new URLSearchParams(window.location.search);
      for (const [k, v] of Object.entries(patch))
        if (v) next.set(k, v);
        else next.delete(k);
      set(next);
    },
  };
}
function Field({
  label,
  value,
  onChange,
  multiline = false,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  type?: string;
}) {
  return (
    <label className="field">
      {label}
      {multiline ? (
        <textarea
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          aria-label={label}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}
function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly (readonly [string, string])[];
}) {
  return (
    <label className="field">
      {label}
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map(([v, t]) => (
          <option key={v} value={v}>
            {t}
          </option>
        ))}
      </select>
    </label>
  );
}
function Table({
  name,
  headers,
  children,
}: {
  name: string;
  headers: string[];
  children: ReactNode;
}) {
  return (
    <>
      <p className="table-context">Scroll horizontally for more columns.</p>
      <div
        className="table-scroll"
        role="region"
        aria-label={name}
        tabIndex={0}
      >
        <table className="inventory-data-table">
          <thead>
            <tr>
              {headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </>
  );
}
function Facts({ rows }: { rows: readonly (readonly [string, ReactNode])[] }) {
  return (
    <dl className="detail-list">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
function Shell({
  title,
  permission,
  children,
}: {
  title: string;
  permission: Permission;
  children: ReactNode;
}) {
  const m = useWorkspace();
  return (
    <section className="inventory-workspace">
      <PageHeading title={title} date="2027-02-19" />
      <nav className="change-actions" aria-label="Administration navigation">
        {destinations.map(([name, to]) => (
          <Link key={to} to={to} className="button secondary">
            {name}
          </Link>
        ))}
      </nav>
      <p className="table-context">
        Synthetic administration fixtures · 19 February 2027. Client mock
        controls; server enforcement remains later work.
      </p>
      {m.actor.active && m.actor.permissions.includes(permission) ? (
        children
      ) : (
        <p role="alert">
          Restricted administration view for this mock session.
        </p>
      )}
    </section>
  );
}
function SourceLink({ to, children }: { to: string; children: ReactNode }) {
  const l = useLocation();
  return (
    <Link to={to} state={{ adminReturn: l.pathname + l.search }}>
      {children}
    </Link>
  );
}
type ReviewRequest = {
  change: AdministrationChange;
  revision: number;
  actor: string;
  saved?: () => void;
};
function Review({
  request,
  onClose,
}: {
  request: ReviewRequest;
  onClose: () => void;
}) {
  const m = useWorkspace(),
    [command] = useState(() => meta(request.revision, request.actor)),
    [ack, setAck] = useState(false),
    [ownerCode, setOwnerCode] = useState(""),
    [result, setResult] = useState<Outcome | null>(null),
    c = request.change;
  const errors = administrationProblems(m.business, c, m.actor),
    sessionChanged = request.actor !== m.actor.id,
    stale = request.revision !== m.business.revision;
  const needsReauth = c.kind.startsWith("staff-");
  return (
    <Dialog title="Review administration action" onClose={onClose}>
      <h3>{administrationSource(c)}</h3>
      <p>{c.kind}</p>
      {c.kind === "staff-grant" && (
        <Facts
          rows={[
            ["Capabilities", c.capabilities.join(", ")],
            ["Scope", c.scope],
            [
              "Boundary",
              "No payroll, approval, Driver or account-deletion execution authority added.",
            ],
          ]}
        />
      )}
      {c.kind === "staff-revoke" && (
        <p>
          Revoke this Admin capability assignment only. Employment, Driver
          access and all historical obligations remain.
        </p>
      )}
      {c.kind === "setting-propose" && (
        <>
          <Facts
            rows={[
              ["Setting", c.record.key],
              ["Proposed value", c.record.value],
              ["Publication", "Proposed only; not active"],
            ]}
          />
          <p>{settingsImpact(m.business, c.record).description}</p>
        </>
      )}
      {c.kind.startsWith("setting-") && (
        <p>
          Accepted dates, prices, monthly slots, access, custody and financial
          history remain unchanged.
        </p>
      )}
      {c.kind === "import-accept" && (
        <>
          <Facts
            rows={[
              ["Category", c.input.category],
              ["Source", c.input.filename],
              [
                "Mapping",
                Object.entries(c.input.mapping)
                  .map(([k, v]) => k + " ← " + v)
                  .join("; "),
              ],
            ]}
          />
          <p>
            Only validated new rows use the existing canonical source actions.
            Duplicate and invalid rows are skipped/rejected. Opening worksheets
            remain unposted.
          </p>
        </>
      )}
      {c.kind.startsWith("job-") && (
        <p>
          Same source/correlation, separate attempt. Only synthetic metadata is
          checked here. Unknown outcomes cannot be blindly repeated; no business
          operation is completed by this retry.
        </p>
      )}
      {c.kind.startsWith("media-") && (
        <p>
          Source completion and independent bin obligations remain. No photo,
          thumbnail, download, restoration or actual file deletion is performed.
          All required mock acknowledgements are necessary for derived
          completion.
        </p>
      )}
      <p>{c.note}</p>
      {(errors.length > 0 || sessionChanged || stale) && (
        <div role="alert">
          <ul>
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
            {sessionChanged && (
              <li>The acting session changed. Open a fresh review.</li>
            )}
            {stale && (
              <li>
                Records changed after review. Return and review current sources.
              </li>
            )}
          </ul>
        </div>
      )}
      <Feedback result={result} />
      {needsReauth && (
        <>
          <Field
            label="Mock owner re-authentication code"
            value={ownerCode}
            onChange={setOwnerCode}
          />
          <p>
            Mock code:246810. The code is checked locally and never saved in
            business or audit records.
          </p>
        </>
      )}
      <label className="check-row">
        <input
          type="checkbox"
          checked={ack}
          onChange={(e) => setAck(e.target.checked)}
        />
        I reviewed the source, scope and synthetic consequences
      </label>
      <div className="dialog-actions">
        <Button onClick={onClose}>Back to administration draft</Button>
        <Button
          variant="primary"
          disabled={
            !ack ||
            (needsReauth && ownerCode !== "246810") ||
            !!errors.length ||
            sessionChanged ||
            stale ||
            !m.actor.permissions.includes(administrationPermission(c))
          }
          onClick={() => {
            const r = m.execute({
              ...command,
              type: "administration",
              change: c,
              reviewed: true,
              reauthenticated: !needsReauth || ownerCode === "246810",
            });
            setResult(r);
            if (r.ok) {
              request.saved?.();
              onClose();
            }
          }}
        >
          Accept administration action
        </Button>
      </div>
    </Dialog>
  );
}
function History({ source }: { source: string }) {
  const m = useWorkspace();
  const events = m.business.administrationEvents.filter(
    (e) => administrationSource(e.change) === source,
  );
  return (
    <Card title="Administration history">
      {events.length ? (
        events.map((e) => (
          <div className="record-row" key={e.id}>
            <strong>{e.change.kind}</strong>
            <span>
              {e.time} · {e.actor}
            </span>
            <span>{e.change.note}</span>
            <Link to={"/audit?event=" + e.id}>Audit {e.id}</Link>
          </div>
        ))
      ) : (
        <p>No accepted administration changes for this source.</p>
      )}
    </Card>
  );
}

export function RolesPermissions() {
  const m = useWorkspace(),
    s = m.business,
    { q, update } = useQuery(),
    staff = staffDirectory(s),
    staffRole = (id: string) => {
      const p = staff.find((p) => p.id === id)!,
        g = staffGrant(s, id);
      return !p.employeeId
        ? p.preset
        : g.active
          ? (Object.entries(permissionPresets).find(
              ([, caps]) =>
                caps.length === g.permissions.length &&
                caps.every((c) => g.permissions.includes(c)),
            )?.[0] ?? "Reviewed capability assignment")
          : "No active Admin grant";
    },
    filtered = staff.filter(
      (p) =>
        (p.name + " " + p.id + " " + (p.employeeId ?? ""))
          .toLowerCase()
          .includes((q.get("q") ?? "").toLowerCase()) &&
        (!q.get("status") ||
          (staffGrant(s, p.id).active ? "Active" : "No active Admin grant") ===
            q.get("status")) &&
        (!q.get("role") || staffRole(p.id) === q.get("role")),
    ),
    selected =
      staff.find((p) => p.id === q.get("staff")) ??
      staff.find((p) => p.employeeId === "EMP-007") ??
      staff[0];
  const [grant, setGrant] = useState(false),
    [inviting, setInviting] = useState(false),
    [review, setReview] = useState<ReviewRequest | null>(null),
    [revokeDriver, setRevokeDriver] = useState(false),
    [reason, setReason] = useState(""),
    [driverResult, setDriverResult] = useState<Outcome | null>(null),
    [driverMeta, setDriverMeta] = useState<ReturnType<typeof meta> | null>(
      null,
    ),
    [driverAck, setDriverAck] = useState(false),
    [driverCode, setDriverCode] = useState("");
  const g = staffGrant(s, selected.id),
    driver = s.drivers.find((d) => d.id === selected.driverId),
    employee = s.employees.find((e) => e.id === selected.employeeId);
  return (
    <Shell title="Roles and permissions" permission="admin-read">
      <div className="booking-toolbar">
        <Field
          label="Find staff or employee"
          value={q.get("q") ?? ""}
          onChange={(v) => update({ q: v })}
        />
        <Select
          label="Access status filter"
          value={q.get("status") ?? ""}
          onChange={(v) => update({ status: v })}
          options={["", "Active", "No active Admin grant"].map((x) => [
            x,
            x || "All access states",
          ])}
        />
        <Select
          label="Mock preset filter"
          value={q.get("role") ?? ""}
          onChange={(v) => update({ role: v })}
          options={["", ...new Set(staff.map((p) => staffRole(p.id)))].map(
            (x) => [x, x || "All retained presets"],
          )}
        />
        <Button onClick={() => update({ q: "", status: "", role: "" })}>
          Clear access filters
        </Button>
      </div>
      <Table
        name="Staff access table"
        headers={[
          "Staff / canonical links",
          "Admin capabilities",
          "Driver / employment",
          "Action",
        ]}
      >
        {filtered.map((p) => (
          <tr key={p.id}>
            <td>
              {p.name}
              <p>{p.id}</p>
              {p.employeeId && (
                <SourceLink to={"/employees/" + p.employeeId}>
                  {p.employeeId}
                </SourceLink>
              )}
            </td>
            <td>
              {staffGrant(s, p.id).active ? "Active" : "No active Admin grant"}
              <p>{staffRole(p.id)}</p>
              <small>
                {staffGrant(s, p.id).permissions.length} capabilities · inspect
                details for scope
              </small>
            </td>
            <td>
              {p.driverId ? (
                <>
                  <SourceLink to={"/drivers/" + p.driverId}>
                    {p.driverId}
                  </SourceLink>
                  <p>
                    {driverWorkspaceAccess(s, p.driverId)
                      ? "Driver workspace authorised"
                      : "Driver workspace unavailable"}
                  </p>
                </>
              ) : (
                "No Driver link"
              )}
              <p>
                {s.employees.find((e) => e.id === p.employeeId)?.status ??
                  "Retained test identity; no employee invented"}
              </p>
            </td>
            <td>
              <Button onClick={() => update({ staff: p.id })}>
                Open access {p.employeeId ?? p.id}
              </Button>
            </td>
          </tr>
        ))}
      </Table>
      {!filtered.length && <p>No matching staff identities.</p>}
      <Card title={"Access details · " + selected.name}>
        <Facts
          rows={[
            ["Identity", selected.id],
            [
              "Employee",
              selected.employeeId ? (
                <SourceLink to={"/employees/" + selected.employeeId}>
                  {selected.employeeId}
                </SourceLink>
              ) : (
                "Not employee-linked"
              ),
            ],
            ["Person", selected.personId ?? "No person record invented"],
            ["Employment", employee?.status ?? "Retained mock identity"],
            [
              "Admin scope",
              g.active
                ? "Synthetic workspace · " + g.source
                : "No active Admin assignment",
            ],
            ["Capabilities", g.permissions.join(", ") || "None"],
            [
              "Driver access",
              driver
                ? driverWorkspaceAccess(s, driver.id)
                  ? "Authorised assigned Driver work only; no Super Admin permissions"
                  : "Driver workspace unavailable"
                : "No Driver grant",
            ],
          ]}
        />
        <div className="dialog-actions">
          <Button
            disabled={
              !selected.employeeId ||
              !m.actor.permissions.includes("access-manage")
            }
            onClick={() => setInviting(true)}
          >
            Prepare invitation draft
          </Button>
          <Button
            disabled={
              !selected.employeeId ||
              g.active ||
              !m.actor.permissions.includes("access-manage")
            }
            onClick={() => setGrant(true)}
          >
            Propose capability assignment
          </Button>
          <Button
            disabled={
              !selected.employeeId ||
              !g.active ||
              !m.actor.permissions.includes("access-manage")
            }
            onClick={() => {
              setReason("");
              setReview({
                change: {
                  kind: "staff-revoke",
                  staffId: selected.id,
                  authority: "TEST-ACCESS-M15",
                  note: "Revoke the current synthetic Admin assignment; retain canonical obligations.",
                },
                revision: s.revision,
                actor: m.actor.id,
              });
            }}
          >
            Review Admin revocation
          </Button>
          {driver && (
            <Button
              disabled={
                !driver.authorised ||
                !m.actor.permissions.includes("driver-access")
              }
              onClick={() => {
                setReason("");
                setDriverAck(false);
                setDriverCode("");
                setDriverResult(null);
                setDriverMeta(meta(s.revision, m.actor.id));
                setRevokeDriver(true);
              }}
            >
              Review Driver revocation
            </Button>
          )}
          <Link
            to={
              "/audit?q=" +
              encodeURIComponent(selected.employeeId ?? selected.id)
            }
          >
            Inspect access audit
          </Link>
        </div>
      </Card>
      {driver && (
        <Card title="Existing Driver work retained">
          <p>
            {driverWorkspaceAccess(s, driver.id)
              ? "Driver workspace authorised"
              : "Driver workspace unavailable"}{" "}
            · {driver.id} / {driver.employeeId} remain one person.
          </p>
          <p>
            {s.assignments.filter((a) => a.driverId === driver.id).length}{" "}
            existing assignment records. Employment, completed jobs, salary
            terms, floats, customer bookings and company-bin obligations remain
            in their owning modules.
          </p>
          <div className="change-actions">
            <SourceLink to={"/drivers/" + driver.id}>
              Open Driver source
            </SourceLink>
            {employee && (
              <SourceLink to={"/employees/" + employee.id}>
                Open employee and permitted pay history
              </SourceLink>
            )}
          </div>
        </Card>
      )}
      <Card title="Capability boundaries">
        <p>
          Expense entry does not grant financial adjustment approval or payroll
          access. Support coordination does not grant account-deletion
          execution. Customer/Driver workspace selection grants no
          administrative capabilities.
        </p>
        <p>
          These are existing frontend capability fixtures; permanent
          staff/dual-role/approval policies remain unresolved. Every accepted
          action rechecks current authority.
        </p>
      </Card>
      <History source={selected.id} />
      <Card title="Invitation drafts">
        {s.administrationEvents
          .filter(
            (e) =>
              e.change.kind === "invite-draft" &&
              e.change.staffId === selected.id,
          )
          .map(
            (e) =>
              e.change.kind === "invite-draft" && (
                <p key={e.id}>
                  {e.change.invitationId} ·{" "}
                  {e.change.expired
                    ? "Expired synthetic invitation; no active grant"
                    : "Draft only; no invitation sent or access granted"}{" "}
                  · {e.time}
                </p>
              ),
          )}
        <p>
          Invitation preparation creates no person, permission or email. No
          final expiry period or staff policy is configured.
        </p>
      </Card>
      {inviting && (
        <InviteEditor
          staffId={selected.id}
          onClose={() => setInviting(false)}
          onReview={(r) => setReview({ ...r, saved: () => setInviting(false) })}
        />
      )}
      {grant && (
        <GrantEditor
          staffId={selected.id}
          onClose={() => setGrant(false)}
          onReview={(r) => setReview({ ...r, saved: () => setGrant(false) })}
        />
      )}
      {revokeDriver && driver && driverMeta && (
        <Dialog
          title="Review Driver access revocation"
          onClose={() => setRevokeDriver(false)}
        >
          <h3>
            {driver.name} · {driver.id} / {driver.employeeId}
          </h3>
          <p>
            Driver workspace and new dispatch eligibility will be revoked.
            Existing work, employment, salary, floats and custody remain
            recorded. No booking is cancelled or reassigned.
          </p>
          <Field
            label="Driver revocation reason"
            value={reason}
            onChange={setReason}
            multiline
          />
          <Field
            label="Mock owner re-authentication code"
            value={driverCode}
            onChange={setDriverCode}
          />
          <p>Mock code:246810 · never persisted.</p>
          <label className="check-row">
            <input
              type="checkbox"
              checked={driverAck}
              onChange={(e) => setDriverAck(e.target.checked)}
            />
            I reviewed access and retained obligations
          </label>
          <Feedback result={driverResult} />
          <Button
            disabled={
              !driverAck ||
              driverCode !== "246810" ||
              !reason.trim() ||
              !m.actor.permissions.includes("driver-access")
            }
            onClick={() => {
              const r = m.execute({
                ...driverMeta,
                type: "people",
                reviewed: true,
                change: {
                  kind: "driver-access",
                  driverId: driver.id,
                  authorised: false,
                  reason,
                },
              });
              setDriverResult(r);
              if (r.ok) setRevokeDriver(false);
            }}
          >
            Confirm Driver revocation
          </Button>
        </Dialog>
      )}
      {review && <Review request={review} onClose={() => setReview(null)} />}
    </Shell>
  );
}
function GrantEditor({
  staffId,
  onClose,
  onReview,
}: {
  staffId: string;
  onClose: () => void;
  onReview: (r: ReviewRequest) => void;
}) {
  const m = useWorkspace(),
    [revision] = useState(m.business.revision),
    [actor] = useState(m.actor.id),
    [preset, setPreset] = useState<keyof typeof permissionPresets>(
      "Expense entry fixture",
    ),
    [reason, setReason] = useState(""),
    [authority, setAuthority] = useState("TEST-ACCESS-M15");
  return (
    <Dialog title="Capability assignment draft" onClose={onClose}>
      <p>{staffId} · existing employee/person identity</p>
      <Select
        label="Existing capability preset"
        value={preset}
        onChange={(v) => setPreset(v as keyof typeof permissionPresets)}
        options={Object.keys(permissionPresets).map((p) => [p, p])}
      />
      <p>
        Capabilities: {permissionPresets[preset].join(", ")}. Scope: synthetic
        workspace only.
      </p>
      <Field
        label="Access fixture authority"
        value={authority}
        onChange={setAuthority}
      />
      <Field
        label="Capability assignment reason"
        value={reason}
        onChange={setReason}
        multiline
      />
      <Button
        onClick={() =>
          onReview({
            change: {
              kind: "staff-grant",
              staffId,
              capabilities: permissionPresets[preset],
              scope: "Synthetic workspace",
              authority,
              note: reason,
            },
            revision,
            actor,
          })
        }
      >
        Review capability assignment
      </Button>
    </Dialog>
  );
}

export function AuditHistory() {
  const m = useWorkspace(),
    s = m.business,
    { q, update } = useQuery();
  const accepted = s.activity.map((a) => ({
    ...a,
    outcome: "Accepted",
    action:
      s.auditSnapshots.find((x) => x.id === a.id)?.action ??
      "Retained source activity",
    family: s.auditSnapshots.find((x) => x.id === a.id)?.family ?? "",
    reason:
      s.auditSnapshots.find((x) => x.id === a.id)?.reason ??
      "Original accepted source activity; historical field snapshots were not collected.",
  }));
  const rows = [
    ...accepted,
    ...m.auditObservations.map((a) => ({
      ...a,
      event: "Session-local attempt",
      bookingIds: [] as readonly string[],
      family: "attempt",
    })),
  ].filter(
    (a) =>
      (
        a.actor +
        " " +
        a.action +
        " " +
        (auditScopeAllowed(s, a, m.actor) ? a.sourceId : "Restricted source")
      )
        .toLowerCase()
        .includes((q.get("q") ?? "").toLowerCase()) &&
      (!q.get("outcome") || a.outcome === q.get("outcome")) &&
      (!q.get("date") || a.time.startsWith(q.get("date")!)) &&
      (!q.get("type") || a.action.startsWith(q.get("type")!)),
  );
  const selected = rows.find((a) => a.id === q.get("event")),
    snapshot = s.auditSnapshots.find((a) => a.id === selected?.id);
  function download() {
    const quote = (v: string) =>
      '"' + (/^[=+\-@]/.test(v) ? "'" : "") + v.replace(/"/g, '""') + '"';
    const text = [
      "Event,Time,Actor,Action,Source,Outcome",
      ...rows
        .filter((a) => auditScopeAllowed(s, a, m.actor))
        .map((a) =>
          [a.id, a.time, a.actor, a.action, a.sourceId, a.outcome]
            .map(quote)
            .join(","),
        ),
    ].join("\r\n");
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/csv;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "synthetic-scoped-audit.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <Shell title="Audit history" permission="audit-read">
      <div className="booking-toolbar">
        <Field
          label="Find actor, action or source"
          value={q.get("q") ?? ""}
          onChange={(v) => update({ q: v })}
        />
        <Field
          label="Audit date"
          type="date"
          value={q.get("date") ?? ""}
          onChange={(v) => update({ date: v })}
        />
        <Select
          label="Audit outcome filter"
          value={q.get("outcome") ?? ""}
          onChange={(v) => update({ outcome: v })}
          options={["", "Accepted", "Failed", "Rejected"].map((v) => [
            v,
            v || "All outcomes",
          ])}
        />
        <Select
          label="Audit event type filter"
          value={q.get("type") ?? ""}
          onChange={(v) => update({ type: v })}
          options={[
            "",
            "administration",
            "people",
            "assign",
            "progress",
            "bin",
            "finance",
            "reporting",
            "treasury",
            "purchasing",
            "inventory",
            "fuel",
            "support",
          ].map((v) => [v, v || "All event types"])}
        />
        <Button
          onClick={() => update({ q: "", date: "", outcome: "", type: "" })}
        >
          Clear audit filters
        </Button>
        <Button onClick={download}>Download scoped audit CSV</Button>
      </div>
      <p>
        Accepted source history is durable and read-only. Failed/rejected
        attempt observations are redacted, session-local diagnostics; they are
        not accepted business events or a production audit log.
      </p>
      <Table
        name="Audit events table"
        headers={[
          "Event / time",
          "Actor / action",
          "Source / outcome",
          "Inspect",
        ]}
      >
        {rows.map((a) => (
          <tr key={a.id}>
            <td>
              {a.id}
              <p>{a.time}</p>
            </td>
            <td>
              {a.actor}
              <p>{a.action}</p>
            </td>
            <td>
              {auditScopeAllowed(s, a, m.actor)
                ? a.sourceId
                : "Restricted source"}
              <p>{a.outcome}</p>
            </td>
            <td>
              <Button onClick={() => update({ event: a.id })}>
                Inspect audit {a.id}
              </Button>
            </td>
          </tr>
        ))}
      </Table>
      {!rows.length && <p>No matching audit events.</p>}
      {selected && (
        <Card title="Read-only audit event">
          {auditScopeAllowed(s, selected, m.actor) ? (
            <>
              <Facts
                rows={[
                  ["Event", selected.id],
                  ["Actor", selected.actor],
                  ["Time", selected.time],
                  ["Action", selected.action],
                  ["Source", selected.sourceId],
                  ["Outcome", selected.outcome],
                  ["Reason", selected.reason],
                ]}
              />
              {snapshot ? (
                <AuditFacts snapshot={snapshot} />
              ) : (
                <p>
                  Prior/resulting field snapshots were not captured for this
                  historical or session-local event. No reconstructed history is
                  presented as an original snapshot.
                </p>
              )}
              {auditSourceHref(s, selected.sourceId) && (
                <SourceLink to={auditSourceHref(s, selected.sourceId)!}>
                  Open owning source
                </SourceLink>
              )}
            </>
          ) : (
            <p role="alert">
              Restricted source evidence. The corresponding finance, payroll or
              sensitive source capability is required.
            </p>
          )}
        </Card>
      )}
      {q.get("event") && !selected && (
        <p>Event unavailable in the current filtered scope.</p>
      )}
    </Shell>
  );
}
function InviteEditor({
  staffId,
  onClose,
  onReview,
}: {
  staffId: string;
  onClose: () => void;
  onReview: (r: ReviewRequest) => void;
}) {
  const m = useWorkspace(),
    [revision] = useState(m.business.revision),
    [actor] = useState(m.actor.id),
    [id, setId] = useState("INVITE-" + crypto.randomUUID()),
    [expired, setExpired] = useState(false),
    [note, setNote] = useState("");
  return (
    <Dialog title="Synthetic invitation draft" onClose={onClose}>
      <p>
        {staffId} · existing employee identity. No new person, access grant or
        message.
      </p>
      <Field label="Invitation draft reference" value={id} onChange={setId} />
      <label className="check-row">
        <input
          type="checkbox"
          checked={expired}
          onChange={(e) => setExpired(e.target.checked)}
        />
        Expired invitation test state
      </label>
      <Field
        label="Invitation draft reason"
        value={note}
        onChange={setNote}
        multiline
      />
      <Button
        onClick={() =>
          onReview({
            change: {
              kind: "invite-draft",
              invitationId: id,
              staffId,
              expired,
              note,
            },
            revision,
            actor,
          })
        }
      >
        Review invitation draft
      </Button>
    </Dialog>
  );
}
function AuditFacts({ snapshot }: { snapshot: AuditSnapshot }) {
  const labels: Record<string, string> = {
    sourceId: "Owning source",
    adjustmentId: "Adjustment reference",
    proposedCategory: "Proposed report category",
    state: "Recorded state",
    sourceCategory: "Original source category",
    reportingCategory: "Report classification",
    sourceCurrentPesewas: "Current source amount",
    sourceOriginalPesewas: "Original source amount",
    salaryLineId: "Salary line",
    periodId: "Salary period",
    paymentState: "Payment state",
    salaryTotalPesewas: "Salary obligation",
    confirmedPaidPesewas: "Confirmed salary payments",
    outstandingPesewas: "Outstanding salary",
    reportingEvents: "Recorded adjustment events",
  };
  const display = (
    key: string,
    value: string | number | boolean | null | undefined,
  ) =>
    value === null || value === undefined
      ? "Not recorded"
      : key.endsWith("Pesewas") && typeof value === "number"
        ? `${money(value)} · ${value} pesewas`
        : typeof value === "boolean"
          ? value
            ? "Yes"
            : "No"
          : String(value);
  const keys = [
    ...new Set([
      ...Object.keys(snapshot.before),
      ...Object.keys(snapshot.after),
    ]),
  ];
  return (
    <Table
      name="Immutable audit snapshots table"
      headers={["Field", "Prior accepted state", "Resulting state"]}
    >
      {keys.map((k) => (
        <tr key={k}>
          <td>{labels[k] ?? k.replace(/([a-z])([A-Z])/g, "$1 $2")}</td>
          <td>{display(k, snapshot.before[k])}</td>
          <td>{display(k, snapshot.after[k])}</td>
        </tr>
      ))}
    </Table>
  );
}

export function SettingsPolicy() {
  const m = useWorkspace(),
    s = m.business,
    current = currentSettings(s),
    [editor, setEditor] = useState(false),
    [review, setReview] = useState<ReviewRequest | null>(null),
    proposals = settingProposals(s);
  return (
    <Shell title="Settings and policy configuration" permission="settings-read">
      <Card title="Business configuration">
        <Facts
          rows={[
            ["Business", current.company],
            ["Support email", current.supportEmail],
            ["Revision", String(current.version)],
            ["Currency", "Ghana cedi · GHS · unchanged"],
            ["Timezone", current.timezone],
            [
              "Service hierarchy",
              "Spintex / Baatsona · existing canonical area",
            ],
            [
              "Notification preferences",
              <SourceLink to="/notifications?tab=templates">
                Open existing templates and communication controls
              </SourceLink>,
            ],
          ]}
        />
        <Button
          variant="primary"
          disabled={!m.actor.permissions.includes("settings-write")}
          onClick={() => setEditor(true)}
        >
          Propose configuration change
        </Button>
      </Card>
      <div className="change-actions">
        <SourceLink to="/areas">Service areas</SourceLink>
        <SourceLink to="/calendar">Working calendars</SourceLink>
        <SourceLink to="/catalogue">Automatic pricing and packages</SourceLink>
        <Link to="/roles">Staff access</Link>
      </div>
      <Card title="Confirmed boundaries">
        <p>
          GHS; four monthly collections; internally assigned Drivers;
          company-owned bins; independent collection, washing, original return
          and temporary retrieval; included temporary-bin rubbish;
          completion-triggered pickup-media cleanup.
        </p>
        <p>
          Existing paid prices, dates, entitlements, salaries, financial history
          and physical custody cannot be changed here. Area/calendar/pricing
          settings stay in their owning modules.
        </p>
      </Card>
      <Card title="Unresolved policies">
        <Facts
          rows={[
            "O1 Billing and entitlement attribution",
            "O2 Bin/deposit/damage terms",
            "O3 Recovery/cancellation/refund remedies",
            "O4 Materials, vehicles, capacity/windows",
            "O5 Washing and separate returns",
            "O6 Payments/renewal authority",
            "O7 Openings, recognition, costing/allocation",
            "O8 Offline authority and cache finalisation",
          ].map((p) => [
            p,
            "Unresolved; proposals are not active company rules",
          ])}
        />
      </Card>
      <Card title="Configuration revision history">
        <p>v1 · support@example.test · retained synthetic baseline</p>
        {proposals.map((p) => (
          <div className="record-row" key={p.id}>
            <strong>
              {p.id} · {p.key} · {p.state}
            </strong>
            <span>
              {p.value} · {p.time} · {p.actor}
            </span>
            <p>{settingsImpact(s, p).description}</p>
            <div className="dialog-actions">
              <Button
                disabled={
                  !m.actor.permissions.includes("settings-write") ||
                  !p.state.startsWith("Proposed")
                }
                onClick={() =>
                  setReview({
                    change: {
                      kind: "setting-accept",
                      proposalId: p.id,
                      authority: "TEST-CONTACT-M15",
                      note: "Accept the bounded synthetic contact-display revision only.",
                    },
                    revision: s.revision,
                    actor: m.actor.id,
                  })
                }
              >
                Review acceptance {p.id}
              </Button>
              <Button
                disabled={
                  !m.actor.permissions.includes("settings-write") ||
                  !p.state.startsWith("Proposed")
                }
                onClick={() =>
                  setReview({
                    change: {
                      kind: "setting-reject",
                      proposalId: p.id,
                      authority: "TEST-CONTACT-M15",
                      note: "Reject the proposal and retain original configuration and obligations.",
                    },
                    revision: s.revision,
                    actor: m.actor.id,
                  })
                }
              >
                Review rejection {p.id}
              </Button>
              <Link to={"/audit?event=" + p.eventId}>
                Original proposal audit
              </Link>
            </div>
          </div>
        ))}
      </Card>
      {editor && (
        <SettingEditor
          onClose={() => setEditor(false)}
          onReview={(r) => setReview({ ...r, saved: () => setEditor(false) })}
        />
      )}
      {review && <Review request={review} onClose={() => setReview(null)} />}
    </Shell>
  );
}
function SettingEditor({
  onClose,
  onReview,
}: {
  onClose: () => void;
  onReview: (r: ReviewRequest) => void;
}) {
  const m = useWorkspace(),
    s = m.business,
    [revision] = useState(s.revision),
    [actor] = useState(m.actor.id),
    [fingerprint] = useState(settingFingerprint(s)),
    [id, setId] = useState("CFG-" + crypto.randomUUID()),
    [key, setKey] = useState<SettingKey>("Support email"),
    [value, setValue] = useState("office.support@example.test"),
    [policy, setPolicy] = useState("O3"),
    [note, setNote] = useState("");
  const p: SettingProposal = { id, key, value, policy, fingerprint, note },
    impact = settingsImpact(s, p);
  return (
    <Dialog title="Configuration proposal and impact" onClose={onClose}>
      <Field
        label="Configuration proposal reference"
        value={id}
        onChange={setId}
      />
      <Select
        label="Setting to propose"
        value={key}
        onChange={(v) => {
          setKey(v as SettingKey);
          setValue(
            v === "Support email"
              ? "office.support@example.test"
              : v === "Operational timezone"
                ? "Africa/Accra"
                : "Owner review required; no automatic change to accepted work",
          );
        }}
        options={[
          "Support email",
          "Operational timezone",
          "Policy proposal",
        ].map((v) => [v, v])}
      />
      {key === "Policy proposal" && (
        <Select
          label="Unresolved policy"
          value={policy}
          onChange={setPolicy}
          options={["O1", "O2", "O3", "O4", "O5", "O6", "O7", "O8"].map((v) => [
            v,
            v,
          ])}
        />
      )}
      <Field
        label="Proposed configuration value"
        value={value}
        onChange={setValue}
      />
      <Field
        label="Configuration proposal reason"
        value={note}
        onChange={setNote}
        multiline
      />
      <p>{impact.description}</p>
      <p>
        {impact.bookings.length} retained bookings · {impact.monthlySlots}{" "}
        retained entitlement slots. No accepted record is repriced or
        rescheduled.
      </p>
      <Table
        name="Configuration impact table"
        headers={[
          "Existing booking",
          "Accepted service date",
          "Preserved amount (pesewas)",
        ]}
      >
        {impact.bookings.slice(0, 6).map((b) => (
          <tr key={b.id}>
            <td>{b.id}</td>
            <td>{b.date}</td>
            <td>
              {b.pricePesewas || "Covered/unknown source; no amount invented"}
            </td>
          </tr>
        ))}
      </Table>
      <Button
        onClick={() =>
          onReview({
            change: { kind: "setting-propose", record: p, note },
            revision,
            actor,
          })
        }
      >
        Review configuration proposal
      </Button>
    </Dialog>
  );
}

export function ImportsOpenings() {
  const m = useWorkspace(),
    s = m.business,
    { q, update } = useQuery(),
    [category, setCategory] = useState<ImportCategory>("Company bins"),
    [filename, setFilename] = useState(""),
    [content, setContent] = useState(""),
    [batchId, setBatchId] = useState("IMP-" + crypto.randomUUID()),
    [mapping, setMapping] = useState<Record<string, string>>({}),
    [fileError, setFileError] = useState(""),
    [busy, setBusy] = useState(false),
    [validated, setValidated] = useState<{
      rows: ImportRow[];
      errors: string[];
      fingerprint: string;
      revision: number;
    } | null>(null),
    [ack, setAck] = useState(false),
    [note, setNote] = useState(""),
    [review, setReview] = useState<ReviewRequest | null>(null);
  const batches = s.administrationEvents.filter(
      (e) => e.change.kind === "import-accept",
    ),
    batch = batches.find(
      (e) =>
        e.change.kind === "import-accept" &&
        e.change.input.batchId === q.get("batch"),
    );
  let headers: string[] = [];
  try {
    headers = parseSyntheticCsv(content).headers;
  } catch {
    /*The explicit validation action reports syntax errors.*/
  }
  function load(text: string, name: string) {
    setContent(text);
    setFilename(name);
    setValidated(null);
    setAck(false);
    setFileError("");
    try {
      const h = parseSyntheticCsv(text).headers;
      setMapping(
        Object.fromEntries(
          importFields[category].map((k) => [k, h.includes(k) ? k : ""]),
        ),
      );
    } catch (e) {
      setMapping({});
      setFileError((e as Error).message);
    }
  }
  function validate() {
    const input: ImportInput = {
      batchId,
      category,
      filename,
      content,
      mapping,
      acknowledged: ack,
      note,
      fingerprint: importFingerprint(s, category),
    };
    const p = importPreview(s, input, m.actor);
    setValidated({
      rows: p.rows,
      errors: p.errors,
      fingerprint: input.fingerprint,
      revision: s.revision,
    });
  }
  return (
    <Shell title="Imports and opening balances" permission="import-read">
      <Card title="Synthetic local CSV source">
        <Select
          label="Import category"
          value={category}
          onChange={(v) => {
            setCategory(v as ImportCategory);
            setContent("");
            setFilename("");
            setMapping({});
            setValidated(null);
            setAck(false);
            setFileError("");
          }}
          options={importCategories.map((v) => [v, v])}
        />
        <Field
          label="Import batch reference"
          value={batchId}
          onChange={(v) => {
            setBatchId(v);
            setValidated(null);
          }}
        />
        <label className="field">
          Choose synthetic CSV file
          <input
            aria-label="Choose synthetic CSV file"
            type="file"
            accept=".csv,text/csv"
            disabled={busy || !m.actor.permissions.includes("import-write")}
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              if (file.size > 65536) {
                setFileError(
                  "File exceeds64KiB; nothing was parsed or imported.",
                );
                setValidated(null);
                return;
              }
              setBusy(true);
              try {
                load(await file.text(), file.name);
              } catch {
                setFileError(
                  "Local file could not be read; accepted records unchanged.",
                );
              } finally {
                setBusy(false);
              }
            }}
          />
        </label>
        <p>
          UTF-8 CSV · at most 64 KiB, 100 rows, 24 columns. Browser-local
          parsing only. No file is uploaded. Fuel/gallon conversion and live
          imports are unavailable.
        </p>
        <Button
          onClick={() =>
            load(
              sampleImport(category),
              "synthetic-" + category.toLowerCase().replace(/ /g, "-") + ".csv",
            )
          }
        >
          Load synthetic CSV sample
        </Button>
        <Field
          label="CSV source text"
          value={content}
          onChange={(v) => {
            setContent(v);
            setValidated(null);
            setAck(false);
            setFileError("");
          }}
          multiline
        />
        <Field
          label="CSV source filename"
          value={filename}
          onChange={(v) => {
            setFilename(v);
            setValidated(null);
          }}
        />
        {fileError && <p role="alert">{fileError}</p>}
        {busy && <p role="status">Reading the local synthetic file…</p>}
      </Card>
      <Card title="Required field mapping">
        <div className="form-pair">
          {importFields[category].map((k) => (
            <Select
              key={k}
              label={"Map " + k}
              value={mapping[k] ?? ""}
              onChange={(v) => {
                setMapping({ ...mapping, [k]: v });
                setValidated(null);
              }}
              options={["", ...headers].map((v) => [
                v,
                v || "Choose source header",
              ])}
            />
          ))}
        </div>
        <Button
          disabled={
            !content || busy || !m.actor.permissions.includes("import-write")
          }
          onClick={validate}
        >
          Validate CSV dry run
        </Button>
      </Card>
      {validated && (
        <Card title="Parsed row review">
          {validated.errors.map((e) => (
            <p role="alert" key={e}>
              {e}
            </p>
          ))}
          <p>
            {validated.rows.length} parsed source rows ·{" "}
            {
              validated.rows.filter((r) => r.status === "Accepted candidate")
                .length
            }{" "}
            new eligible ·{" "}
            {
              validated.rows.filter((r) => r.status === "Duplicate skipped")
                .length
            }{" "}
            duplicate skipped ·{" "}
            {
              validated.rows.filter((r) => r.status === "Invalid rejected")
                .length
            }{" "}
            invalid rejected ·{" "}
            {
              validated.rows.filter((r) => r.status === "Review required")
                .length
            }{" "}
            unposted/review required.
          </p>
          <ImportRows rows={validated.rows} />
          <label className="check-row">
            <input
              type="checkbox"
              checked={ack}
              onChange={(e) => setAck(e.target.checked)}
            />
            I reviewed accepted, skipped, rejected and unposted rows
          </label>
          <Field
            label="Import review reason"
            value={note}
            onChange={setNote}
            multiline
          />
          <Button
            disabled={!m.actor.permissions.includes("import-write")}
            onClick={() =>
              setReview({
                change: {
                  kind: "import-accept",
                  input: {
                    batchId,
                    category,
                    filename,
                    content,
                    mapping,
                    acknowledged: ack,
                    note,
                    fingerprint: validated.fingerprint,
                  },
                  note,
                },
                revision: validated.revision,
                actor: m.actor.id,
                saved: () => {
                  update({ batch: batchId });
                  setValidated(null);
                },
              })
            }
          >
            Review canonical import
          </Button>
        </Card>
      )}
      <Card title="Import history">
        {batches.length ? (
          batches.map(
            (e) =>
              e.change.kind === "import-accept" && (
                <div className="record-row" key={e.id}>
                  <strong>
                    {e.change.input.batchId} · {e.change.input.category}
                  </strong>
                  <span>
                    {e.time} · {e.actor} · source retained locally
                  </span>
                  <Button
                    onClick={() =>
                      update({
                        batch:
                          e.change.kind === "import-accept"
                            ? e.change.input.batchId
                            : "",
                      })
                    }
                  >
                    Open import {e.change.input.batchId}
                  </Button>
                </div>
              ),
          )
        ) : (
          <p>No accepted local imports.</p>
        )}
      </Card>
      {batch && batch.change.kind === "import-accept" && (
        <Card title={"Import result · " + batch.change.input.batchId}>
          <p>
            {batch.change.input.filename} · {batch.change.input.category} ·
            atomic local result. No source overwrite.
          </p>
          <ImportRows rows={batch.importRows ?? []} accepted />
          <details>
            <summary>Retained original source and mapping</summary>
            <pre>{batch.change.input.content}</pre>
            <p>
              {Object.entries(batch.change.input.mapping)
                .map(([k, v]) => k + " ← " + v)
                .join("; ")}
            </p>
          </details>
          <Link to={"/audit?event=" + batch.id}>Open import audit</Link>
        </Card>
      )}
      <Card title="Opening-balance boundary">
        <p>
          Opening worksheets are unposted source observations, distinct from
          sales, expenses, invoices or goods receipts. Real opening amounts, O7
          basis and posting authority remain unresolved. Existing account
          balances, payables, stock and provisional profit are preserved.
        </p>
        <div className="change-actions">
          <SourceLink to="/money-accounts">
            Inspect canonical accounts
          </SourceLink>
          <SourceLink to="/financial-overview">
            Inspect reporting sources
          </SourceLink>
        </div>
      </Card>
      {review && <Review request={review} onClose={() => setReview(null)} />}
    </Shell>
  );
}
function ImportRows({
  rows,
  accepted = false,
}: {
  rows: ImportRow[];
  accepted?: boolean;
}) {
  return (
    <Table
      name={
        accepted ? "Accepted import rows table" : "Import preview rows table"
      }
      headers={["Row / source ID", "Mapped values", "Result", "Consequence"]}
    >
      {rows.map((r) => (
        <tr key={r.index}>
          <td>
            {r.index} · {r.id || "Missing ID"}
          </td>
          <td>
            {Object.entries(r.fields).map(([k, v]) => (
              <p key={k}>
                {k}: {v || "Missing"}
              </p>
            ))}
          </td>
          <td>
            {accepted && r.status === "Accepted candidate"
              ? "Accepted in canonical source"
              : r.status}
          </td>
          <td>{r.message}</td>
        </tr>
      ))}
    </Table>
  );
}

export function SystemRecovery() {
  const m = useWorkspace(),
    s = m.business,
    { q, update } = useQuery(),
    jobs = backgroundJobs(s),
    list = jobs.filter(
      (j) =>
        (j.id + " " + j.sourceId + " " + j.category)
          .toLowerCase()
          .includes((q.get("q") ?? "").toLowerCase()) &&
        (!q.get("status") || j.state === q.get("status")) &&
        (!q.get("category") || j.category === q.get("category")),
    ),
    selected = jobs.find((j) => j.id === q.get("job")) ?? jobs[0];
  return (
    <Shell
      title="System recovery and background jobs"
      permission="recovery-read"
    >
      <div className="booking-toolbar">
        <Field
          label="Find job or source"
          value={q.get("q") ?? ""}
          onChange={(v) => update({ q: v })}
        />
        <Select
          label="Job state filter"
          value={q.get("status") ?? ""}
          onChange={(v) => update({ status: v })}
          options={[
            "",
            "Queued",
            "Processing",
            "Completed with evidence",
            "Failed",
            "Unknown outcome",
            "Retry pending",
            "Conflict requiring review",
            "Cancelled",
          ].map((v) => [v, v || "All job states"])}
        />
        <Select
          label="Job category filter"
          value={q.get("category") ?? ""}
          onChange={(v) => update({ category: v })}
          options={["", ...new Set(jobs.map((j) => j.category))].map((v) => [
            v,
            v || "All job categories",
          ])}
        />
        <Button onClick={() => update({ q: "", status: "", category: "" })}>
          Clear recovery filters
        </Button>
      </div>
      <Table
        name="Background jobs table"
        headers={[
          "Job / source",
          "Category / impact",
          "State / correlation",
          "Action",
        ]}
      >
        {list.map((j) => (
          <tr key={j.id}>
            <td>
              {j.id}
              <p>{j.sourceId}</p>
            </td>
            <td>
              {j.category}
              <p>{j.description}</p>
            </td>
            <td>
              {j.state}
              <p>{j.correlation}</p>
            </td>
            <td>
              <Button onClick={() => update({ job: j.id })}>
                Open job {j.id}
              </Button>
            </td>
          </tr>
        ))}
      </Table>
      {!list.length && <p>No matching background jobs.</p>}
      {selected && <JobDetails key={selected.id} job={selected} />}
      <BackupEvidence />
    </Shell>
  );
}
function JobDetails({ job }: { job: BackgroundJob }) {
  const m = useWorkspace(),
    s = m.business,
    [attempt, setAttempt] = useState("ATT-" + crypto.randomUUID()),
    [note, setNote] = useState(""),
    [evidence, setEvidence] = useState(""),
    [review, setReview] = useState<ReviewRequest | null>(null),
    latest = job.attempts.at(-1)!;
  const request = (change: AdministrationChange) =>
    setReview({ change, revision: s.revision, actor: m.actor.id });
  return (
    <>
      <Card title={"Job details · " + job.id}>
        <Facts
          rows={[
            ["Category", job.category],
            ["State", job.state],
            ["Source", job.sourceId],
            ["Correlation", job.correlation],
            ["Boundary", job.description],
          ]}
        />
        <SourceLink to={administrationHref(job.sourceType, job.sourceId)}>
          Open recovery source
        </SourceLink>
        <Table
          name="Job attempts table"
          headers={["Attempt / prior", "State", "Time / evidence", "Reason"]}
        >
          {job.attempts.map((a) => (
            <tr key={a.id}>
              <td>
                {a.id}
                <p>{a.previousId || "Original attempt"}</p>
              </td>
              <td>{a.state}</td>
              <td>
                {a.time}
                <p>{a.evidence || "No outcome evidence"}</p>
              </td>
              <td>{a.note}</td>
            </tr>
          ))}
        </Table>
        <Field
          label="Recovery attempt reference"
          value={attempt}
          onChange={setAttempt}
        />
        <Field
          label="Recovery attempt reason"
          value={note}
          onChange={setNote}
          multiline
        />
        <Field
          label="Synthetic job evidence"
          value={evidence}
          onChange={setEvidence}
        />
        <div className="dialog-actions">
          <Button
            disabled={!m.actor.permissions.includes("recovery-write")}
            onClick={() =>
              request({
                kind: "job-retry",
                jobId: job.id,
                attemptId: attempt,
                fingerprint: jobFingerprint(s, job.id),
                note,
              })
            }
          >
            {job.state === "Failed" && job.retryable
              ? "Review correlated retry"
              : "Review retry eligibility"}
          </Button>
          {(job.state === "Retry pending"
            ? ["Processing", "Cancelled"]
            : job.state === "Processing"
              ? ["Completed with evidence", "Failed", "Unknown outcome"]
              : []
          ).map((state) => (
            <Button
              key={state}
              disabled={!m.actor.permissions.includes("recovery-write")}
              onClick={() =>
                request({
                  kind: "job-result",
                  jobId: job.id,
                  attemptId: latest.id,
                  state: state as
                    | "Processing"
                    | "Completed with evidence"
                    | "Failed"
                    | "Unknown outcome"
                    | "Cancelled",
                  evidence,
                  fingerprint: jobFingerprint(s, job.id),
                  note,
                })
              }
            >
              Review job {state}
            </Button>
          ))}
        </div>
        <Link to={"/audit?q=" + encodeURIComponent(job.id)}>
          Inspect recovery audit
        </Link>
      </Card>
      <History source={job.id} />
      {review && <Review request={review} onClose={() => setReview(null)} />}
    </>
  );
}
function BackupEvidence() {
  const m = useWorkspace(),
    [evidence, setEvidence] = useState(""),
    [restore, setRestore] = useState(""),
    [note, setNote] = useState(""),
    [review, setReview] = useState<ReviewRequest | null>(null),
    last = [...m.business.administrationEvents]
      .reverse()
      .find((e) => e.change.kind === "backup-evidence");
  return (
    <Card title="Backup and restore-test metadata">
      <p>
        Schedule: synthetic metadata only. A schedule is not a valid backup.
        Backup verification and restore-test verification are separate.
      </p>
      <Facts
        rows={[
          [
            "Backup metadata",
            last?.change.kind === "backup-evidence"
              ? last.change.evidence
              : "Not verified",
          ],
          [
            "Restore-test evidence",
            last?.change.kind === "backup-evidence" &&
            last.change.restoreEvidence
              ? last.change.restoreEvidence
              : "Not performed / unavailable",
          ],
          [
            "Production restore",
            "Unavailable; no external data or media is restored",
          ],
        ]}
      />
      <Field
        label="Synthetic backup metadata evidence"
        value={evidence}
        onChange={setEvidence}
      />
      <Field
        label="Separate synthetic restore-test evidence"
        value={restore}
        onChange={setRestore}
      />
      <Field
        label="Backup metadata reason"
        value={note}
        onChange={setNote}
        multiline
      />
      <Button
        disabled={!m.actor.permissions.includes("recovery-write")}
        onClick={() =>
          setReview({
            change: {
              kind: "backup-evidence",
              evidence,
              restoreEvidence: restore,
              note,
            },
            revision: m.business.revision,
            actor: m.actor.id,
          })
        }
      >
        Review metadata evidence
      </Button>
      {review && <Review request={review} onClose={() => setReview(null)} />}
    </Card>
  );
}

export function MediaDeletionMonitor() {
  const m = useWorkspace(),
    s = m.business,
    { q, update } = useQuery(),
    tasks = mediaTasks(s),
    list = tasks.filter(
      (t) =>
        (t.bookingId + " " + t.id)
          .toLowerCase()
          .includes((q.get("q") ?? "").toLowerCase()) &&
        (!q.get("status") || t.state === q.get("status")),
    ),
    selected =
      tasks.find((t) => t.id === q.get("task")) ??
      tasks.find((t) => t.bookingId === "COL-M5-01") ??
      tasks[0];
  return (
    <Shell title="Pickup-media deletion monitor" permission="media-read">
      <div className="booking-toolbar">
        <Field
          label="Find cleanup task or booking"
          value={q.get("q") ?? ""}
          onChange={(v) => update({ q: v })}
        />
        <Select
          label="Cleanup state filter"
          value={q.get("status") ?? ""}
          onChange={(v) => update({ status: v })}
          options={[
            "",
            "Queued",
            "Processing",
            "Completed with evidence",
            "Failed",
            "Retry pending",
            "Conflict requiring review",
          ].map((v) => [v, v || "All cleanup states"])}
        />
        <Button onClick={() => update({ q: "", status: "" })}>
          Clear cleanup filters
        </Button>
      </div>
      <p>
        Accepted initial collection completion triggers cleanup independently of
        washing and bin return. Only reference metadata is shown; no gallery or
        usable media URL exists.
      </p>
      <Table
        name="Pickup cleanup table"
        headers={[
          "Booking / completion",
          "Storage acknowledgements",
          "Device / late upload",
          "Derived cleanup state",
          "Action",
        ]}
      >
        {list.map((t) => (
          <tr key={t.id}>
            <td>
              {t.bookingId}
              <p>{t.completionId}</p>
              <small>
                {t.study
                  ? "Isolated all-acknowledgements study"
                  : "Canonical completed-pickup source"}
              </small>
            </td>
            <td>
              Original: {t.ack["Original storage"]}
              <p>Derivative: {t.ack["Derivative copies"]}</p>
            </td>
            <td>
              Cache: {t.ack["Device cache"]}
              <p>
                {
                  t.late.filter(
                    (l) => l.outcome === "Quarantined" && !l.acknowledged,
                  ).length
                }{" "}
                unresolved quarantines
              </p>
            </td>
            <td>
              {t.state}
              <p>
                {t.state === "Completed with evidence"
                  ? "All required synthetic acknowledgements; no real deletion claimed"
                  : "Incomplete; requested is not deleted"}
              </p>
            </td>
            <td>
              <Button onClick={() => update({ task: t.id })}>
                Inspect cleanup {t.id}
              </Button>
            </td>
          </tr>
        ))}
      </Table>
      {!list.length && <p>No matching accepted-pickup media tasks.</p>}
      {selected && (
        <CleanupDetails
          key={selected.id}
          task={selected}
          onSelect={(id) => update({ task: id })}
        />
      )}
    </Shell>
  );
}
function CleanupDetails({
  task: t,
  onSelect,
}: {
  task: MediaTask;
  onSelect: (id: string) => void;
}) {
  const m = useWorkspace(),
    s = m.business,
    [attempt, setAttempt] = useState("CLEAN-ATT-" + crypto.randomUUID()),
    [note, setNote] = useState(""),
    [evidence, setEvidence] = useState(""),
    [target, setTarget] = useState<string>(ackTargets[0]),
    [lateRef, setLateRef] = useState("LATE-" + crypto.randomUUID()),
    [lateOutcome, setLateOutcome] = useState("Rejected"),
    [review, setReview] = useState<ReviewRequest | null>(null),
    b = s.bookings.find((b) => b.id === t.bookingId),
    bin = s.bins.find((x) => x.bookingId === t.bookingId);
  const request = (change: AdministrationChange, saved?: () => void) =>
    setReview({ change, revision: s.revision, actor: m.actor.id, saved });
  return (
    <>
      <Card title={"Cleanup details · " + t.id}>
        <Facts
          rows={[
            [
              "Booking",
              <SourceLink to={"/bookings/" + t.bookingId}>
                {t.bookingId}
              </SourceLink>,
            ],
            ["Completion event", t.completionId],
            ["Completion time", t.completionTime],
            ["Reference only", t.assetReference],
            [
              "Customer media access",
              "Revoked after accepted collection completion; no media preview or restore",
            ],
            [
              "Required test targets",
              "Original storage, derivative copies, device cache. Actual device applicability/O8 remain unresolved.",
            ],
            ["Derived state", t.state],
            [
              "Study",
              t.study
                ? "Isolated TEST-ALL-ACKS fixture; does not alter the main cleanup task"
                : "Main source cleanup record",
            ],
          ]}
        />
        <p>
          {t.study
            ? "Synthetic acknowledgements are isolated from the main task."
            : mediaCleanupSummary(s, t.bookingId)}
        </p>
        <p>
          Collection remains completed.{" "}
          {bin
            ? `${bin.binId}: washing/return remains ${bin.originalReturned ? "fulfilled" : "independently owed"}. Temporary retrieval is separate.`
            : "No new bin obligation created."}{" "}
          {b?.customerId && (
            <SourceLink to={"/customers/" + b.customerId}>
              Open customer source
            </SourceLink>
          )}
        </p>
        <Field
          label="Cleanup attempt reference"
          value={attempt}
          onChange={setAttempt}
        />
        <Field
          label="Cleanup action reason"
          value={note}
          onChange={setNote}
          multiline
        />
        <Field
          label="Cleanup acknowledgement evidence"
          value={evidence}
          onChange={setEvidence}
        />
        <Select
          label="Cleanup acknowledgement target"
          value={target}
          onChange={setTarget}
          options={ackTargets.map((v) => [v, v + " · " + t.ack[v]])}
        />
        <div className="dialog-actions">
          <Button
            disabled={!m.actor.permissions.includes("media-write")}
            onClick={() =>
              request({
                kind: "media-start",
                taskId: t.id,
                attemptId: t.state === "Retry pending" ? t.attemptId : attempt,
                note,
              })
            }
          >
            Review start cleanup
          </Button>
          <Button
            disabled={!m.actor.permissions.includes("media-write")}
            onClick={() =>
              request({
                kind: "media-retry",
                taskId: t.id,
                attemptId: attempt,
                note,
              })
            }
          >
            Review cleanup retry
          </Button>
          {(["Acknowledged", "Failed"] as const).map((outcome) => (
            <Button
              key={outcome}
              disabled={!m.actor.permissions.includes("media-ack")}
              onClick={() =>
                request({
                  kind: "media-ack",
                  taskId: t.id,
                  attemptId: t.attemptId,
                  target: target as (typeof ackTargets)[number],
                  outcome,
                  evidence,
                  note,
                })
              }
            >
              Review {outcome} acknowledgement
            </Button>
          ))}
        </div>
        {!t.study && (
          <Button
            disabled={
              !m.actor.permissions.includes("media-write") ||
              mediaTasks(s).some((x) => x.id === "TEST-ALL-ACKS:" + t.bookingId)
            }
            onClick={() =>
              request(
                {
                  kind: "media-study",
                  bookingId: t.bookingId,
                  note:
                    note ||
                    "Load the isolated all-acknowledgements fixture; main task and accepted service retained.",
                },
                () => onSelect("TEST-ALL-ACKS:" + t.bookingId),
              )
            }
          >
            Load isolated all-acknowledgements study
          </Button>
        )}
      </Card>
      <Card title="Late upload and reappearance control">
        <Field
          label="Late media reference only"
          value={lateRef}
          onChange={setLateRef}
        />
        <Select
          label="Late upload disposition"
          value={lateOutcome}
          onChange={setLateOutcome}
          options={["Rejected", "Quarantined"].map((v) => [v, v])}
        />
        <Button
          disabled={!m.actor.permissions.includes("media-write")}
          onClick={() =>
            request({
              kind: "media-late",
              taskId: t.id,
              reference: lateRef,
              outcome: lateOutcome as "Rejected" | "Quarantined",
              note,
            })
          }
        >
          Review synthetic late upload
        </Button>
        <p>
          Rejected uploads create no asset. Quarantined references keep cleanup
          incomplete until separate synthetic disposition evidence; they never
          expose a preview.
        </p>
        {t.late.map((l) => (
          <div className="record-row" key={l.reference}>
            <strong>
              {l.reference} · {l.outcome} ·{" "}
              {l.acknowledged
                ? "Separate cleanup acknowledged"
                : "No new visible media"}
            </strong>
            {l.outcome === "Quarantined" && !l.acknowledged && (
              <Button
                disabled={!m.actor.permissions.includes("media-ack")}
                onClick={() =>
                  request({
                    kind: "media-quarantine-ack",
                    taskId: t.id,
                    reference: l.reference,
                    evidence,
                    note,
                  })
                }
              >
                Review quarantine cleanup {l.reference}
              </Button>
            )}
          </div>
        ))}
      </Card>
      <History source={t.id} />
      {review && <Review request={review} onClose={() => setReview(null)} />}
    </>
  );
}
