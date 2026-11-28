import { RelatedInventory } from "./Inventory";
import {AssignmentHistory} from '../components/Routing';
import { VehicleFuelHistory } from "./Fuel";
import { RelatedPurchasing } from "./Purchasing";
import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import {
  vehicleWork,
  vehicleReadiness,
  assignmentActive,
  fuelEligible,
  binView,
  type Vehicle,
  type WorkforceChange,
  type Maintenance,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { PageHeading } from "../components/Layout";
import { Button, Card, Dialog } from "../components/ui";
import { ResourceNavigation, WorkforceReview } from "../components/Workforce";
import { workspace } from "../data/fixtures";
const clockLabel = (n: number) =>
  `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
export function Vehicles() {
  const mock = useWorkspace(),
    s = mock.business,
    [params, setParams] = useSearchParams();
  const status = (v: Vehicle) => {
    const w = vehicleWork(s, v.id),
      readiness = vehicleReadiness(s, v);
    return readiness === "Available" &&
      (w.assignments.some((a) => assignmentActive(s, a)) ||
        w.physical.length ||
        w.tasks.length)
      ? "Assigned"
      : readiness;
  };
  const list = s.vehicles.filter(
    (v) =>
      (!params.get("status") || status(v) === params.get("status")) &&
      `${v.id} ${v.registration} ${v.name} ${v.category ?? ""} ${vehicleWork(
        s,
        v.id,
      )
        .assignments.map(
          (a) => s.drivers.find((d) => d.id === a.driverId)?.name,
        )
        .join(" ")}`
        .toLowerCase()
        .includes((params.get("q") ?? "").toLowerCase()),
  );
  function filter(k: string, v: string) {
    const p = new URLSearchParams(params);
    if (v) p.set(k, v);
    else p.delete(k);
    setParams(p, { replace: true });
  }
  return (
    <>
      <PageHeading title="Vehicles" />
      <ResourceNavigation />
      <div className="booking-toolbar">
        <label className="search-field">
          Search registration, vehicle or driver
          <input
            value={params.get("q") ?? ""}
            onChange={(e) => filter("q", e.target.value)}
          />
        </label>
        <label>
          Operational status
          <select
            aria-label="Vehicle status filter"
            value={params.get("status") ?? ""}
            onChange={(e) => filter("status", e.target.value)}
          >
            <option value="">All vehicles</option>
            {[
              "Available",
              "Assigned",
              "Unavailable",
              "Under maintenance",
              "Out of service",
              "Requires review",
              "Dated restriction",
              "Draft",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <Button onClick={() => setParams({})}>Clear</Button>
        {mock.actor.permissions.includes("fleet") && (
          <Link className="button primary" to="/vehicles/new">
            Create vehicle draft
          </Link>
        )}
      </div>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Vehicle / category",
                "Driver / current work",
                "Readiness",
                "Configuration",
                "Action",
              ].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((v) => {
              const w = vehicleWork(s, v.id),
                drivers = [...new Set(w.assignments.map((a) => a.driverId))];
              return (
                <tr key={v.id}>
                  <td>
                    <Link to={`/vehicles/${v.id}`}>{v.registration}</Link>
                    <small>
                      {v.id} · {v.category ?? "Category not loaded"}
                    </small>
                  </td>
                  <td>
                    {drivers.length
                      ? drivers.map((id) => (
                          <span key={id}>
                            <Link to={`/drivers/${id}`}>
                              {s.drivers.find((d) => d.id === id)?.name}
                            </Link>{" "}
                          </span>
                        ))
                      : "Unassigned"}
                    <small>
                      {
                        w.assignments.filter((a) => assignmentActive(s, a))
                          .length
                      }{" "}
                      active collection assignments ·{" "}
                      {w.physical.length + w.tasks.length} physical tasks
                    </small>
                  </td>
                  <td>
                    {status(v)}
                    <small>Recorded work retained</small>
                  </td>
                  <td>
                    Physical capacity not configured / O4
                    <small>Compatibility is fixture-specific</small>
                  </td>
                  <td>
                    <Link to={`/vehicles/${v.id}`}>Open {v.registration}</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!list.length && <p className="state-panel">No vehicles match.</p>}
      </div>
    </>
  );
}
export function VehicleDetails() {
  const { id } = useParams(),
    mock = useWorkspace(),
    s = mock.business,
    v = s.vehicles.find((v) => v.id === id),
    [params, setParams] = useSearchParams(),
    [editing, setEditing] = useState(false),
    [issue, setIssue] = useState(false),
    [restrictionIssue, setRestrictionIssue] = useState<
      string | null | undefined
    >(undefined),
    [completing, setCompleting] = useState<string | null>(null),
    [completionNote, setCompletionNote] = useState(""),
    [completionDate, setCompletionDate] = useState<string>(workspace.date),
    [review, setReview] = useState<WorkforceChange | null>(null),
    [fuel, setFuel] = useState<string | null>(null),
    [recovery, setRecovery] = useState<string | null>(null),
    [recoveryReason, setRecoveryReason] = useState("");
  if (id === "new") return <VehicleEditor onClose={() => setEditing(false)} />;
  if (!v)
    return (
      <>
        <PageHeading title="Vehicle unavailable" />
        <Link to="/vehicles">Back to vehicles</Link>
      </>
    );
  const tab = params.get("tab") ?? "Overview",
    w = vehicleWork(s, v.id),
    can = mock.actor.permissions.includes("fleet"),
    maint = s.maintenance.filter((m) => m.vehicleId === v.id),
    restrictions = s.vehicleRestrictions.filter((r) => r.vehicleId === v.id),
    fuelRefs = s.fuelReferences.filter((f) => f.vehicleId === v.id),
    fuelSource = fuelRefs.find((f) => f.id === fuel);
  return (
    <>
      <PageHeading title="Vehicle details, maintenance and fuel history" />
      <ResourceNavigation />
      <div className="booking-toolbar">
        <Link className="button secondary" to="/vehicles">
          Back to vehicles
        </Link>
        {can && (
          <>
            <Button onClick={() => setEditing(!editing)}>Edit vehicle</Button>
            <Button variant="primary" onClick={() => setIssue(!issue)}>
              Record maintenance issue
            </Button>
            <Button onClick={() => setRestrictionIssue(null)}>
              Propose unavailability
            </Button>
          </>
        )}
      </div>
      <h2>
        {v.registration} · {v.name}
      </h2>
      <p>
        {v.id} · {v.category ?? "Category not loaded"}
      </p>
      <div className="tabs">
        {[
          "Overview",
          "Maintenance",
          "Assignments",
          "Fuel issued",
          "History",
        ].map((t) => (
          <Button
            key={t}
            aria-pressed={tab === t}
            onClick={() => setParams({ tab: t })}
          >
            {t}
          </Button>
        ))}
      </div>
      {tab === "Overview" && (
        <div className="details-grid">
          <Card title="Vehicle readiness">
            <p>Base state: {v.status}</p>
            <p>Readiness: {vehicleReadiness(s, v)}</p>
            <p>
              Odometer:{" "}
              {v.odometerKm === null
                ? "Not configured"
                : `${v.odometerKm} km · recorded reading`}
            </p>
            <p>
              Physical capacity unconfigured / O4. Existing B01 compatibility
              permits only the explicit synthetic booking/vehicle pair.
            </p>
            {v.notes && <p>{v.notes}</p>}
            {restrictions
              .filter((r) => r.active)
              .map((r) => (
                <p key={r.id}>
                  {r.status} · {r.date ?? "All dates"}
                  {r.date
                    ? ` · ${clockLabel(r.start)}–${clockLabel(r.end)}`
                    : ""}{" "}
                  · {r.reason}
                </p>
              ))}
          </Card>
          <Card title="Driver and current work">
            {[...new Set(w.assignments.map((a) => a.driverId))].map((id) => (
              <p key={id}>
                <Link to={`/drivers/${id}`}>
                  {s.drivers.find((d) => d.id === id)?.name} · {id}
                </Link>
              </p>
            ))}
            <p>
              {w.assignments.filter((a) => assignmentActive(s, a)).length}{" "}
              active collection assignments ·{" "}
              {w.physical.length + w.tasks.length} outstanding physical tasks
            </p>
            {w.physical.map((b) => (
              <p key={b.id}>
                <Link to={`/customers/${b.customerId}?tab=Bins`}>
                  {b.id} · {b.binId} / {b.temporaryId ?? "No temporary"}
                </Link>
              </p>
            ))}
            {w.tasks.map((t) => (
              <p key={t.id}>
                {t.id} · {t.state}
              </p>
            ))}
            <Link to={`/routes?vehicle=${v.id}`}>Inspect vehicle routes</Link>
          </Card>
        </div>
      )}
      {tab === "Maintenance" && (
        <>
          <Card title="Maintenance history and plans">
            {maint.length ? (
              maint.map((m) => (
                <div className="record-row" key={m.id}>
                  <strong>
                    {m.id} · {m.status}
                  </strong>
                  <span>
                    {m.date} · {m.description}
                  </span>
                  <span>
                    Planned date: {m.plannedDate ?? "Not configured"} ·
                    Odometer: {m.odometerKm ?? "Not loaded"}
                  </span>
                  {m.status === "Open" && can && (
                    <div className="dialog-actions">
                      <Button onClick={() => setRestrictionIssue(m.id)}>
                        Review restriction for {m.id}
                      </Button>
                      <Button
                        onClick={() => {
                          setCompleting(m.id);
                          setCompletionNote("");
                          setCompletionDate(workspace.date);
                        }}
                      >
                        Complete maintenance {m.id}
                      </Button>
                    </div>
                  )}
                  {m.status === "Completed" && (
                    <span>
                      {m.completionDate} · {m.completionNote}
                    </span>
                  )}
                </div>
              ))
            ) : (
              <p>No maintenance history loaded.</p>
            )}
          </Card>
          <Card title="Availability restrictions">
            {restrictions.map((r) => (
              <div className="record-row" key={r.id}>
                <strong>
                  {r.id} · {r.status} · {r.active ? "Active" : "Ended"}
                </strong>
                <span>
                  {r.date ?? "All dates until recovery"}
                  {r.date
                    ? ` · ${clockLabel(r.start)}–${clockLabel(r.end)}`
                    : ""}{" "}
                  · {r.reason}
                </span>
                <span>
                  Linked issue: {r.maintenanceId ?? "None"} · Previous state{" "}
                  {r.previousStatus}
                </span>
                {r.active && can && (
                  <Button
                    onClick={() => {
                      setRecovery(r.id);
                      setRecoveryReason("");
                    }}
                  >
                    Review recovery {r.id}
                  </Button>
                )}
                {r.endReason && <span>{r.endReason}</span>}
              </div>
            ))}
            {!restrictions.length && <p>No accepted restriction periods.</p>}
          </Card>
        </>
      )}
      {tab === "Assignments" && (
        <Card title="Recorded assignments and retained work">
          {w.assignments.map((a) => (
            <div className="record-row" key={a.id}>
              <Link to={`/routes?assignment=${a.id}`}>
                {a.id} · {a.date}
              </Link>
              <Link to={`/drivers/${a.driverId}`}>
                {s.drivers.find((d) => d.id === a.driverId)?.name} ·{" "}
                {a.driverId}
              </Link>
              {a.bookingIds.map((id) => (
                <span key={id}>
                  <Link to={`/bookings/${id}`}>{id}</Link> ·{" "}
                  {s.progress.find((p) => p.bookingId === id)?.state}
                </span>
              ))}
            </div>
          ))}
          {!w.assignments.length && (
            <p>No recorded collections assigned to this vehicle.</p>
          )}
          {w.physical.map((b) => (
            <p key={b.id}>
              {b.id} · {b.binId} · Original/temporary outcomes remain separate
            </p>
          ))}
          {w.tasks.map((t) => (
            <p key={t.id}>
              {t.id} · {t.state}
            </p>
          ))}
        </Card>
      )}
      {tab === "Fuel issued" && (
        <Card title="Fuel eligibility and issue references">
          <p>
            Real fuel type: {v.fuelType ?? "Unresolved"} ·{" "}
            {fuelEligible(v)
              ? "Verified"
              : "Not verified; no confirmed real issue permitted"}
          </p>
          <p>
            Prior Diesel compatibility was a test-only FigCraft assumption. It
            is not vehicle configuration.
          </p>
          {mock.actor.permissions.includes("fuel-read") ? (
            <>
              {fuelRefs.map((f) => (
                <div className="record-row" key={f.id}>
                  <strong>
                    {f.id} · {f.litresIssued} L issued · synthetic source
                  </strong>
                  <span>{f.date} · Office containers → vehicle</span>
                  <span>
                    Actual consumption not recorded · Cost not loaded ·
                    Stock/tank balance not measured
                  </span>
                  <Button onClick={() => setFuel(f.id)}>
                    View fuel source {f.id}
                  </Button>
                </div>
              ))}
              {!fuelRefs.length && <p>No fuel issue sources loaded.</p>}
              <p>
                Purchases, receipts, vehicle issues, consumption, cost and stock
                are separate records.{" "}
                <Link to="/fuel-issues">Open office fuel issues</Link>.
              </p>
            </>
          ) : (
            <p role="alert">
              Fuel source detail restricted by this mock session.
            </p>
          )}
        </Card>
      )}
      <Card title="Recorded physical bin transport">
        {s.physicalBins
          .map((a) => binView(s, a.id)!)
          .filter((a) => a.place === "Driver" && a.carrierVehicleId === v.id)
          .map((a) => (
            <p key={a.id}>
              <Link to={`/bins/${a.id}`}>{a.id}</Link> · {a.stage}
            </p>
          ))}
      </Card>
      <RelatedPurchasing vehicleId={v.id} />
      <AssignmentHistory vehicleId={v.id}/>
      <VehicleFuelHistory vehicleId={v.id} />
      <RelatedInventory target="Vehicle" id={v.id} />
      {tab === "History" && (
        <Card title="Vehicle activity">
          {s.activity
            .filter(
              (a) =>
                a.sourceId === v.id ||
                a.bookingIds.some((id) =>
                  w.assignments.some((a) => a.bookingIds.includes(id)),
                ),
            )
            .map((a) => (
              <p key={a.id}>
                {a.time} · {a.actor} · {a.event}
              </p>
            ))}
          <p>
            Earlier vehicle records not loaded beyond the displayed source
            fixtures.
          </p>
        </Card>
      )}
      {editing && (
        <VehicleEditor
          key={v.id}
          vehicle={v}
          onClose={() => setEditing(false)}
        />
      )}
      {issue && (
        <MaintenanceEditor
          vehicleId={v.id}
          onClose={() => setIssue(false)}
          onReview={setReview}
        />
      )}{" "}
      {restrictionIssue !== undefined && (
        <RestrictionEditor
          vehicleId={v.id}
          maintenanceId={restrictionIssue}
          onClose={() => setRestrictionIssue(undefined)}
          onReview={setReview}
        />
      )}
      {completing && (
        <Card title="Maintenance completion">
          <label className="field">
            Maintenance completion date
            <input
              type="date"
              value={completionDate}
              onChange={(e) => setCompletionDate(e.target.value)}
            />
          </label>
          <label className="field">
            Completion evidence
            <textarea
              value={completionNote}
              onChange={(e) => setCompletionNote(e.target.value)}
            />
          </label>
          <Button onClick={() => setCompleting(null)}>Cancel completion</Button>
          <Button
            onClick={() =>
              setReview({
                kind: "maintenance-complete",
                maintenanceId: completing,
                date: completionDate,
                note: completionNote,
              })
            }
          >
            Review completed maintenance
          </Button>
          <p>Restrictions remain active until separately reviewed recovery.</p>
        </Card>
      )}
      {recovery && (
        <Card title="Vehicle recovery review">
          <label className="field">
            Vehicle recovery reason
            <textarea
              value={recoveryReason}
              onChange={(e) => setRecoveryReason(e.target.value)}
            />
          </label>
          <Button onClick={() => setRecovery(null)}>Cancel recovery</Button>
          <Button
            onClick={() =>
              setReview({
                kind: "restriction-end",
                restrictionId: recovery,
                reason: recoveryReason,
              })
            }
          >
            Review restored readiness
          </Button>
        </Card>
      )}
      {review && (
        <WorkforceReview
          change={review}
          onClose={() => setReview(null)}
          onSaved={() => {
            setReview(null);
            setIssue(false);
            setRestrictionIssue(undefined);
            setCompleting(null);
            setRecovery(null);
            setParams({ tab: "Maintenance" });
          }}
        />
      )}
      {fuelSource && mock.actor.permissions.includes("fuel-read") && (
        <Dialog title="Fuel source reference" onClose={() => setFuel(null)}>
          <p>
            {fuelSource.id} · {fuelSource.date} · {fuelSource.litresIssued} L
            issued
          </p>
          <p>
            {v.registration} ·{" "}
            {s.drivers.find((d) => d.id === fuelSource.driverId)?.name}
          </p>
          <p>{fuelSource.source}</p>
          <p>
            Consumption not recorded; cost not loaded; stock balance not
            measured. Real vehicle fuel type unresolved.
          </p>
        </Dialog>
      )}
    </>
  );
}
function VehicleEditor({
  vehicle,
  onClose,
}: {
  vehicle?: Vehicle;
  onClose: () => void;
}) {
  const navigate = useNavigate(),
    [r, setR] = useState<Vehicle>(
      () =>
        vehicle ?? {
          id: `VEH-DEMO-${crypto.randomUUID()}`,
          registration: "",
          name: "",
          category: null,
          companyOwned: true,
          available: false,
          status: "Draft",
          odometerKm: null,
          notes:
            "Synthetic vehicle draft; physical capacity/compatibility not configured.",
          fuelType: null,
          fuelVerified: false,
        },
    ),
    [reason, setReason] = useState(""),
    [review, setReview] = useState(false);
  const patch = (p: Partial<Vehicle>) => setR({ ...r, ...p });
  return (
    <>
      {!vehicle && (
        <>
          <PageHeading title="Vehicle details, maintenance and fuel history" />
          <ResourceNavigation />
        </>
      )}
      <Card title="Vehicle profile editor">
        <div className="form-pair">
          <label className="field">
            Vehicle registration
            <input
              value={r.registration}
              onChange={(e) => patch({ registration: e.target.value })}
            />
          </label>
          <label className="field">
            Vehicle name
            <input
              value={r.name}
              onChange={(e) => patch({ name: e.target.value })}
            />
          </label>
          <label className="field">
            Configured vehicle category
            <input
              value={r.category ?? ""}
              onChange={(e) => patch({ category: e.target.value || null })}
            />
          </label>
          <label className="field">
            Recorded odometer (km)
            <input
              type="number"
              min="0"
              step="1"
              value={r.odometerKm ?? ""}
              onChange={(e) =>
                patch({
                  odometerKm:
                    e.target.value === "" ? null : Number(e.target.value),
                })
              }
            />
          </label>
        </div>
        <label className="field">
          Vehicle notes
          <textarea
            value={r.notes}
            onChange={(e) => patch({ notes: e.target.value })}
          />
        </label>
        <label className="field">
          Vehicle change reason
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </label>
        <div className="dialog-actions">
          <Button onClick={() => (vehicle ? onClose() : navigate("/vehicles"))}>
            Cancel vehicle edit
          </Button>
          <Button variant="primary" onClick={() => setReview(true)}>
            Review vehicle changes
          </Button>
        </div>
      </Card>
      {review && (
        <WorkforceReview
          change={{ kind: "vehicle", record: r, reason }}
          onClose={() => setReview(false)}
          onSaved={() => {
            onClose();
            navigate(`/vehicles/${r.id}`);
          }}
        />
      )}
    </>
  );
}
function MaintenanceEditor({
  vehicleId,
  onClose,
  onReview,
}: {
  vehicleId: string;
  onClose: () => void;
  onReview: (c: WorkforceChange) => void;
}) {
  const [r, setR] = useState<Maintenance>(() => ({
      id: `MAINT-${crypto.randomUUID()}`,
      vehicleId,
      description: "",
      date: workspace.date,
      plannedDate: null,
      odometerKm: null,
      status: "Open",
      completionDate: null,
      completionNote: null,
    })),
    [reason, setReason] = useState("");
  return (
    <Card title="Record maintenance issue">
      <label className="field">
        Maintenance issue description
        <textarea
          value={r.description}
          onChange={(e) => setR({ ...r, description: e.target.value })}
        />
      </label>
      <div className="form-pair">
        <label className="field">
          Issue date
          <input
            type="date"
            value={r.date}
            onChange={(e) => setR({ ...r, date: e.target.value })}
          />
        </label>
        <label className="field">
          Planned maintenance date
          <input
            type="date"
            value={r.plannedDate ?? ""}
            onChange={(e) =>
              setR({ ...r, plannedDate: e.target.value || null })
            }
          />
        </label>
        <label className="field">
          Maintenance odometer (km)
          <input
            type="number"
            min="0"
            step="1"
            value={r.odometerKm ?? ""}
            onChange={(e) =>
              setR({
                ...r,
                odometerKm:
                  e.target.value === "" ? null : Number(e.target.value),
              })
            }
          />
        </label>
      </div>
      <label className="field">
        Maintenance review reason
        <textarea value={reason} onChange={(e) => setReason(e.target.value)} />
      </label>
      <Button onClick={onClose}>Cancel maintenance issue</Button>
      <Button
        onClick={() => onReview({ kind: "maintenance", record: r, reason })}
      >
        Review maintenance issue
      </Button>
    </Card>
  );
}
function RestrictionEditor({
  vehicleId,
  maintenanceId,
  onClose,
  onReview,
}: {
  vehicleId: string;
  maintenanceId: string | null;
  onClose: () => void;
  onReview: (c: WorkforceChange) => void;
}) {
  const s = useWorkspace().business,
    [id] = useState(() => `RESTRICT-${crypto.randomUUID()}`),
    [dated, setDated] = useState(false),
    [date, setDate] = useState<string>(workspace.date),
    [start, setStart] = useState("09:00"),
    [end, setEnd] = useState("12:00"),
    [status, setStatus] = useState<
      "Under maintenance" | "Unavailable" | "Out of service"
    >("Under maintenance"),
    [reason, setReason] = useState(""),
    [issue, setIssue] = useState(maintenanceId ?? "");
  const mins = (v: string) => Number(v.slice(0, 2)) * 60 + Number(v.slice(3));
  return (
    <Card title="Vehicle restriction editor">
      <label className="field">
        Restriction status
        <select
          aria-label="Restriction status"
          value={status}
          onChange={(e) => setStatus(e.target.value as typeof status)}
        >
          {["Under maintenance", "Unavailable", "Out of service"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label className="check-line">
        <input
          type="checkbox"
          checked={dated}
          onChange={(e) => setDated(e.target.checked)}
        />
        Specific date and window
      </label>
      {dated && (
        <div className="form-pair">
          <label className="field">
            Restriction date
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label className="field">
            Restriction start
            <input
              type="time"
              value={start}
              onChange={(e) => setStart(e.target.value)}
            />
          </label>
          <label className="field">
            Restriction end
            <input
              type="time"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
            />
          </label>
        </div>
      )}
      <label className="field">
        Linked maintenance issue
        <select
          aria-label="Linked maintenance issue"
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
        >
          <option value="">No maintenance link</option>
          {s.maintenance
            .filter((m) => m.vehicleId === vehicleId && m.status === "Open")
            .map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} · {m.description}
              </option>
            ))}
        </select>
      </label>
      <label className="field">
        Restriction reason
        <textarea value={reason} onChange={(e) => setReason(e.target.value)} />
      </label>
      <Button onClick={onClose}>Cancel restriction</Button>
      <Button
        onClick={() =>
          onReview({
            kind: "restriction",
            record: {
              id,
              vehicleId,
              date: dated ? date : null,
              start: dated ? mins(start) : 0,
              end: dated ? mins(end) : 1440,
              status,
              maintenanceId: issue || null,
              reason,
            },
          })
        }
      >
        Review vehicle restriction
      </Button>
    </Card>
  );
}
