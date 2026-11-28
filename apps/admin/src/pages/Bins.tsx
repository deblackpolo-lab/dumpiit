import { RelatedInventory } from "./Inventory";
import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import {
  binView,
  binPosition,
  washLabel,
  returnOutcome,
  activeReturnPlan,
  returnPlanProblems,
  binNeedsReview,
  clock,
  type PhysicalBin,
  type BinCondition,
  type BinChange,
  type ReturnPlan,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { PageHeading } from "../components/Layout";
import { Button, Card } from "../components/ui";
import {
  BinNavigation,
  BinReview,
  PhysicalActionForm,
  type PhysicalAction,
} from "../components/BinOperations";
import { workspace } from "../data/fixtures";
function Links({ binId }: { binId: string }) {
  const s = useWorkspace().business,
    p = binPosition(s, binId),
    b = s.bins.find((b) => b.id === p?.obligationId);
  return (
    <div className="dialog-actions">
      <Link to={`/bins/${binId}`}>Open bin {binId}</Link>
      {!b && p?.customerId && (
        <Link to={`/customers/${p.customerId}?tab=Bins`}>
          Open allocated customer
        </Link>
      )}
      {b && (
        <>
          <Link to={`/customers/${b.customerId}?tab=Bins`}>
            Open customer custody
          </Link>
          <Link to={`/washing/${b.binId}`}>Open wash {b.binId}</Link>
          <Link to={`/returns/${b.id}`}>Open return {b.id}</Link>
          {b.temporaryId && (
            <Link to={`/bins/${binId === b.binId ? b.temporaryId : b.binId}`}>
              Open paired bin {binId === b.binId ? b.temporaryId : b.binId}
            </Link>
          )}
          {b.bookingId ? (
            <Link to={`/bookings/${b.bookingId}`}>
              Open source booking {b.bookingId}
            </Link>
          ) : (
            <span>Source pickup reference not loaded</span>
          )}
        </>
      )}
    </div>
  );
}
function Timeline({ binId }: { binId: string }) {
  const s = useWorkspace().business;
  return (
    <Card title="Accepted physical history">
      {s.binMovements
        .filter((e) => e.binId === binId)
        .map((e) => (
          <div className="record-row" key={e.id}>
            <strong>{e.kind}</strong>
            <span>
              {e.time} · {e.actor}
            </span>
            <span>{e.note}</span>
            <span>
              {e.after.place} · {e.after.stage} · {e.after.condition}
            </span>
          </div>
        ))}
      {s.custodyEvents
        .filter(
          (e) =>
            e.binId === binId && !s.binMovements.some((m) => m.id === e.id),
        )
        .map((e) => (
          <p key={e.id}>
            Preserved earlier event: {e.time} · {e.stage} · {e.actor} · {e.note}
          </p>
        ))}
    </Card>
  );
}
export function CompanyBins() {
  const mock = useWorkspace(),
    s = mock.business,
    [params, setParams] = useSearchParams();
  function filter(k: string, v: string) {
    const p = new URLSearchParams(params);
    if (v) p.set(k, v);
    else p.delete(k);
    setParams(p, { replace: true });
  }
  const list = s.physicalBins
    .map((a) => binView(s, a.id)!)
    .filter(
      (a) =>
        `${a.id} ${s.customers.find((c) => c.id === a.customerId)?.name ?? ""}`
          .toLowerCase()
          .includes((params.get("q") ?? "").toLowerCase()) &&
        (!params.get("size") || a.size === params.get("size")) &&
        (!params.get("condition") || a.condition === params.get("condition")) &&
        (!params.get("place") || a.place === params.get("place")) &&
        (!params.get("allocation") ||
          (params.get("allocation") === "Available"
            ? a.available
            : params.get("allocation") === "Allocated"
              ? !!a.customerId
              : !a.customerId)),
    );
  return (
    <>
      <PageHeading title="Company bin register" />
      <BinNavigation />
      <div className="booking-toolbar">
        <label className="search-field">
          Search bin ID or customer
          <input
            value={params.get("q") ?? ""}
            onChange={(e) => filter("q", e.target.value)}
          />
        </label>
        {[
          ["size", "Size", ["Small", "Medium", "Large"]],
          [
            "condition",
            "Condition",
            ["Serviceable", "Damaged", "Quarantined", "Unknown"],
          ],
          [
            "place",
            "Physical location",
            ["Depot", "Customer", "Driver", "Unknown"],
          ],
          [
            "allocation",
            "Allocation",
            ["Available", "Allocated", "Unallocated"],
          ],
        ].map(([key, label, choices]) => (
          <label key={key as string}>
            {label as string}
            <select
              aria-label={`Bin ${key} filter`}
              value={params.get(key as string) ?? ""}
              onChange={(e) => filter(key as string, e.target.value)}
            >
              <option value="">All</option>
              {(choices as string[]).map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        ))}
        <Button onClick={() => setParams({})}>Clear</Button>
        {mock.actor.permissions.includes("bin-register") && (
          <Link className="button primary" to="/bins/new">
            Register synthetic bin
          </Link>
        )}
      </div>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Physical bin / company property",
                "Allocation",
                "Custody / condition",
                "Availability / work",
                "Action",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((a) => (
              <tr key={a.id}>
                <td>
                  <Link to={`/bins/${a.id}`}>{a.id}</Link>
                  <small>
                    {a.size} · {a.purpose} · Company-owned
                  </small>
                </td>
                <td>
                  {s.customers.find((c) => c.id === a.customerId)?.name ??
                    "Unallocated"}
                  <small>{a.obligationId ?? "No washing obligation"}</small>
                </td>
                <td>
                  {a.custody}
                  <small>{a.condition}</small>
                </td>
                <td>
                  {a.available
                    ? "Available at depot"
                    : "Unavailable for new allocation"}
                  <small>{a.stage}</small>
                </td>
                <td>
                  <Link to={`/bins/${a.id}`}>Open {a.id}</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!list.length && <p className="state-panel">No physical bins match.</p>}
      </div>
    </>
  );
}
export function BinDetails() {
  const { id } = useParams(),
    mock = useWorkspace(),
    s = mock.business,
    a = id ? binView(s, id) : undefined,
    [edit, setEdit] = useState(false),
    [movement, setMovement] = useState<PhysicalAction | null>(null);
  if (id === "new") return <BinEditor onClose={() => setEdit(false)} />;
  if (!a)
    return (
      <>
        <PageHeading title="Physical bin unavailable" />
        <Link to="/bins">Back to bins</Link>
      </>
    );
  return (
    <>
      <PageHeading title="Bin identity and custody timeline" />
      <RelatedInventory target="Bin" id={a.id}/>
      <BinNavigation />
      <div className="booking-toolbar">
        <Link className="button secondary" to="/bins">
          Back to bins
        </Link>
        <Button onClick={() => setEdit(!edit)}>Edit descriptive details</Button>
        <Button onClick={() => setMovement("Condition observed")}>
          Record condition
        </Button>
        <Button onClick={() => setMovement("Reserved")}>
          Review customer reservation
        </Button>
      </div>
      <h2>
        {a.id} · {a.size} · Company-owned
      </h2>
      <div className="details-grid">
        <Card title="Current physical record">
          <p>{a.custody}</p>
          <p>
            {a.condition} · {a.stage}
          </p>
          <p>
            {a.purpose} · {a.category}
          </p>
          <p>
            {a.available
              ? "Available for a reviewed allocation"
              : "Not available for another allocation"}
          </p>
          {a.carrierVehicleId && (
            <Link to={`/vehicles/${a.carrierVehicleId}`}>
              Recorded carrier vehicle {a.carrierVehicleId}
            </Link>
          )}
          {a.notes && <p>{a.notes}</p>}
        </Card>
        <Card title="Allocation and service">
          <p>
            {s.customers.find((c) => c.id === a.customerId)?.name ??
              "Unallocated"}
          </p>
          <p>{a.obligationId ?? "No linked washing/return obligation"}</p>
          <Links binId={a.id} />
        </Card>
      </div>
      {edit && (
        <BinEditor
          key={a.id}
          asset={s.physicalBins.find((x) => x.id === a.id)!}
          onClose={() => setEdit(false)}
        />
      )}
      {movement && (
        <PhysicalActionForm
          key={a.id + movement}
          binId={a.id}
          movement={movement}
          onClose={() => setMovement(null)}
          onSaved={() => {}}
        />
      )}
      <Timeline binId={a.id} />
      <Attempts binId={a.id} />
    </>
  );
}
function BinEditor({
  asset,
  onClose,
}: {
  asset?: PhysicalBin;
  onClose: () => void;
}) {
  const navigate = useNavigate(),
    [r, setR] = useState<PhysicalBin>(
      () =>
        asset ?? {
          id: "",
          size: "Medium",
          purpose: "Original",
          companyOwned: true,
          category: "Company bin",
          notes: "",
        },
    ),
    [condition, setCondition] = useState<BinCondition>("Unknown"),
    [reason, setReason] = useState(""),
    [review, setReview] = useState(false);
  return (
    <>
      {!asset && (
        <>
          <PageHeading title="Bin identity and custody timeline" />
          <BinNavigation />
        </>
      )}
      <Card
        title={
          asset ? "Bin descriptive editor" : "Register synthetic company bin"
        }
      >
        <div className="form-pair">
          <label className="field">
            Unique physical bin ID
            <input
              value={r.id}
              disabled={!!asset}
              onChange={(e) => setR({ ...r, id: e.target.value.toUpperCase() })}
            />
          </label>
          <label className="field">
            Bin size
            <select
              aria-label="Bin size"
              value={r.size}
              disabled={!!asset}
              onChange={(e) =>
                setR({ ...r, size: e.target.value as PhysicalBin["size"] })
              }
            >
              {["Small", "Medium", "Large"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Bin purpose
            <select
              aria-label="Bin purpose"
              value={r.purpose}
              disabled={!!asset}
              onChange={(e) =>
                setR({
                  ...r,
                  purpose: e.target.value as PhysicalBin["purpose"],
                })
              }
            >
              <option>Original</option>
              <option>Temporary</option>
            </select>
          </label>
          <label className="field">
            Bin category
            <input
              value={r.category}
              onChange={(e) => setR({ ...r, category: e.target.value })}
            />
          </label>
          {!asset && (
            <label className="field">
              Initial observed condition
              <select
                aria-label="Initial observed condition"
                value={condition}
                onChange={(e) => setCondition(e.target.value as BinCondition)}
              >
                {["Unknown", "Serviceable", "Damaged", "Quarantined"].map(
                  (x) => (
                    <option key={x}>{x}</option>
                  ),
                )}
              </select>
            </label>
          )}
        </div>
        <label className="field">
          Bin notes
          <textarea
            value={r.notes}
            onChange={(e) => setR({ ...r, notes: e.target.value })}
          />
        </label>
        <label className="field">
          Bin profile reason
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </label>
        <Button onClick={() => (asset ? onClose() : navigate("/bins"))}>
          Cancel bin edit
        </Button>
        <Button variant="primary" onClick={() => setReview(true)}>
          Review bin registration or edit
        </Button>
      </Card>
      {review && (
        <BinReview
          change={{
            kind: "bin-profile",
            record: r,
            condition,
            reason,
            creating: !asset,
          }}
          onClose={() => setReview(false)}
          onSaved={() => {
            onClose();
            navigate(`/bins/${r.id}`);
          }}
        />
      )}
    </>
  );
}
export function WashingQueue() {
  const s = useWorkspace().business,
    [params, setParams] = useSearchParams();
  const list = s.bins.filter((b) => {
    const p = binPosition(s, b.binId),
      stage = washLabel(p);
    return (
      (!params.get("stage") ||
        (params.get("stage") === "Blocked / investigation"
          ? binNeedsReview(s, b.binId)
          : stage === params.get("stage"))) &&
      `${b.binId} ${s.customers.find((c) => c.id === b.customerId)?.name}`
        .toLowerCase()
        .includes((params.get("q") ?? "").toLowerCase())
    );
  });
  return (
    <>
      <PageHeading title="Washing queue" />
      <BinNavigation />
      <div className="booking-toolbar">
        <label className="search-field">
          Search washing bin or customer
          <input
            value={params.get("q") ?? ""}
            onChange={(e) =>
              setParams(
                (p) => {
                  p.set("q", e.target.value);
                  return p;
                },
                { replace: true },
              )
            }
          />
        </label>
        <label>
          Washing stage
          <select
            aria-label="Washing stage filter"
            value={params.get("stage") ?? ""}
            onChange={(e) =>
              setParams(
                (p) => {
                  p.set("stage", e.target.value);
                  return p;
                },
                { replace: true },
              )
            }
          >
            <option value="">All stages</option>
            {[
              "Awaiting collection",
              "Awaiting depot intake",
              "Awaiting washing",
              "Washing in progress",
              "Washing completed",
              "Ready for return",
              "Released · handover owed",
              "Original return fulfilled",
              "Blocked / investigation",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <Button onClick={() => setParams({})}>Clear</Button>
      </div>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Original / customer",
                "Pickup / custody",
                "Washing stage",
                "Return / replacement",
                "Action",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((b) => (
              <tr key={b.id}>
                <td>
                  <Link to={`/washing/${b.binId}`}>{b.binId}</Link>
                  <small>
                    {s.customers.find((c) => c.id === b.customerId)?.name}
                  </small>
                </td>
                <td>
                  {b.bookingId ?? "Source pickup not loaded"}
                  <small>{binView(s, b.binId)?.custody}</small>
                </td>
                <td>
                  {washLabel(binPosition(s, b.binId))}
                  <small>
                    {(
                      {
                        "With customer": "Await actual collection",
                        Taken: "Record depot intake",
                        "Awaiting wash": "Start washing",
                        Washing: "Complete washing",
                        Washed: "Inspect condition",
                        Ready: "Plan depot release",
                        Released: "Confirm customer handover",
                        Returned: "Original return fulfilled",
                        Blocked: "Investigate condition",
                      } as Record<string, string>
                    )[binPosition(s, b.binId)?.stage ?? ""] ??
                      "Investigate physical record"}
                  </small>
                  <small>
                    {binNeedsReview(s, b.binId) ? "Investigation required" : ""}
                  </small>
                </td>
                <td>
                  {b.originalReturned
                    ? "Original return fulfilled"
                    : "Original still owed"}
                  <small>{b.temporaryId ?? "No temporary selected"}</small>
                </td>
                <td>
                  <Link to={`/washing/${b.binId}`}>Open wash {b.binId}</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!list.length && <p className="state-panel">No washing jobs match.</p>}
      </div>
    </>
  );
}
export function WashDetails() {
  const { id } = useParams(),
    s = useWorkspace().business,
    b = s.bins.find((b) => b.binId === id),
    [movement, setMovement] = useState<PhysicalAction | null>(null);
  if (!b)
    return (
      <>
        <PageHeading title="Wash unavailable" />
        <Link to="/washing">Back to washing</Link>
      </>
    );
  const a = binView(s, b.binId)!;
  return (
    <>
      <PageHeading title="Per-bin wash details" />
      <BinNavigation />
      <Link className="button secondary" to="/washing">
        Back to washing
      </Link>
      <h2>
        {b.binId} · {washLabel(a)}
      </h2>
      <div className="details-grid">
        <Card title="Collection and intake">
          <p>{a.custody}</p>
          <p>Condition: {a.condition}</p>
          <p>
            {b.bookingId
              ? `${b.bookingId} · ${s.progress.find((p) => p.bookingId === b.bookingId)?.state}`
              : "Source pickup not loaded"}
          </p>
          <p>Washing does not complete customer handback.</p>
        </Card>
        <Card title="Return and replacement">
          <p>
            {b.originalReturned
              ? "Original returned"
              : "Same original still owed"}
          </p>
          <p>{b.temporaryId ?? "No temporary selected"}</p>
          <Links binId={b.binId} />
        </Card>
      </div>
      <div className="dialog-actions">
        {(
          [
            "Depot intake",
            "Washing started",
            "Washing completed",
            "Inspection accepted",
          ] as PhysicalAction[]
        ).map((op) => (
          <Button key={op} onClick={() => setMovement(op)}>
            Record {op.toLowerCase()}
          </Button>
        ))}
      </div>
      {movement && (
        <PhysicalActionForm
          key={b.binId + movement}
          binId={b.binId}
          movement={movement}
          onClose={() => setMovement(null)}
          onSaved={() => {}}
        />
      )}
      <Attempts binId={b.binId} />
      <Timeline binId={b.binId} />
    </>
  );
}
export function ReturnPlanner() {
  const s = useWorkspace().business,
    [params, setParams] = useSearchParams();
  const list = s.bins.filter((b) => {
    const outcome = returnOutcome(s, b);
    return (
      (!params.get("status") ||
        (params.get("status") === "Needs review"
          ? binNeedsReview(s, b.binId) ||
            (!!b.temporaryId && binNeedsReview(s, b.temporaryId))
          : outcome.status === params.get("status"))) &&
      `${b.id} ${b.binId} ${b.temporaryId ?? ""} ${s.customers.find((c) => c.id === b.customerId)?.name}`
        .toLowerCase()
        .includes((params.get("q") ?? "").toLowerCase())
    );
  });
  return (
    <>
      <PageHeading title="Return and retrieval planner" />
      <BinNavigation />
      <div className="booking-toolbar">
        <label className="search-field">
          Search task, bin or customer
          <input
            value={params.get("q") ?? ""}
            onChange={(e) =>
              setParams(
                (p) => {
                  p.set("q", e.target.value);
                  return p;
                },
                { replace: true },
              )
            }
          />
        </label>
        <label>
          Task outcome
          <select
            aria-label="Return outcome filter"
            value={params.get("status") ?? ""}
            onChange={(e) =>
              setParams(
                (p) => {
                  p.set("status", e.target.value);
                  return p;
                },
                { replace: true },
              )
            }
          >
            <option value="">All obligations</option>
            {[
              "Outstanding",
              "Partial · work remains",
              "Customer handovers complete",
              "Needs review",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <Button onClick={() => setParams({})}>Clear</Button>
      </div>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Task / customer / location",
                "Original",
                "Temporary / rubbish",
                "Appointment / resources",
                "Action",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((b) => {
              const o = returnOutcome(s, b),
                p = activeReturnPlan(s, b.id);
              return (
                <tr key={b.id}>
                  <td>
                    <Link to={`/returns/${b.id}`}>{b.id}</Link>
                    <small>
                      {s.customers.find((c) => c.id === b.customerId)?.name} ·{" "}
                      {b.locationSnapshot?.address}
                    </small>
                  </td>
                  <td>
                    {b.binId} ·{" "}
                    {o.returned ? "Returned" : washLabel(o.original)}
                    <small>
                      {o.status} ·{" "}
                      {binNeedsReview(s, b.binId) ||
                      (!!b.temporaryId && binNeedsReview(s, b.temporaryId))
                        ? "Investigation required"
                        : ""}
                    </small>
                  </td>
                  <td>
                    {b.temporaryId ?? "Not selected"}
                    <small>
                      {b.temporaryId
                        ? `${o.retrieved ? "Retrieved" : "Retrieval owed"} · ${o.rubbish ? "Included rubbish handled" : "Included rubbish owed"}`
                        : ""}
                    </small>
                  </td>
                  <td>
                    {p
                      ? `${p.date} · ${clock(p.start)}–${clock(p.end)}`
                      : "Appointment unresolved"}
                    <small>
                      {p?.driverId ?? "Driver unresolved"} ·{" "}
                      {p?.vehicleId ?? "Vehicle unresolved"}
                    </small>
                  </td>
                  <td>
                    <Link to={`/returns/${b.id}`}>Open task {b.id}</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!list.length && <p className="state-panel">No return tasks match.</p>}
      </div>
    </>
  );
}
export function ReturnTaskDetails() {
  const { id } = useParams(),
    s = useWorkspace().business,
    b = s.bins.find((b) => b.id === id),
    [movement, setMovement] = useState<{
      binId: string;
      op: PhysicalAction;
    } | null>(null),
    [planning, setPlanning] = useState(false),
    [review, setReview] = useState<BinChange | null>(null);
  if (!b)
    return (
      <>
        <PageHeading title="Return task unavailable" />
        <Link to="/returns">Back to planner</Link>
      </>
    );
  const o = returnOutcome(s, b),
    p = activeReturnPlan(s, b.id),
    proposals = s.returnPlans.filter(
      (p) => p.obligationId === b.id && p.status === "Proposal",
    );
  return (
    <>
      <PageHeading title="Return task details" />
      <BinNavigation />
      <div className="booking-toolbar">
        <Link className="button secondary" to="/returns">
          Back to planner
        </Link>
        <Button onClick={() => setPlanning(!planning)}>
          Propose appointment / resources
        </Button>
        <Link
          className="button secondary"
          to={`/customers/${b.customerId}?tab=Bins`}
        >
          Open customer custody
        </Link>
        <Link to={`/dispatch?return=${b.id}`}>Inspect Dispatch context</Link>
      </div>
      <h2>
        {b.id} · {s.customers.find((c) => c.id === b.customerId)?.name}
      </h2>
      <Card title="Planned handover">
        <p>
          {b.locationSnapshot?.address} · {b.locationSnapshot?.community} /{" "}
          {b.locationSnapshot?.subarea}
        </p>
        <p>
          {p
            ? `${p.date} · ${clock(p.start)}–${clock(p.end)} · ${p.status}`
            : "Appointment unresolved; no guaranteed turnaround"}
        </p>
        <p>{o.status}</p>
        <div className="dialog-actions">
          {p?.driverId ? (
            <Link to={`/drivers/${p.driverId}`}>Driver {p.driverId}</Link>
          ) : (
            <span>Driver unresolved</span>
          )}
          {p?.vehicleId ? (
            <Link to={`/vehicles/${p.vehicleId}`}>Vehicle {p.vehicleId}</Link>
          ) : (
            <span>Vehicle / compatibility unresolved</span>
          )}
        </div>
      </Card>
      <div className="details-grid">
        <Card title={`${b.binId} — Original`}>
          <p>{binView(s, b.binId)?.custody}</p>
          <p>
            {o.returned ? "Original return fulfilled" : washLabel(o.original)}
          </p>
          <div className="dialog-actions">
            <Link to={`/bins/${b.binId}`}>Open original bin</Link>
            <Button
              onClick={() =>
                setMovement({ binId: b.binId, op: "Depot released" })
              }
            >
              Prepare depot release
            </Button>
            <Button
              variant="primary"
              onClick={() =>
                setMovement({ binId: b.binId, op: "Original handed back" })
              }
            >
              Confirm original handover
            </Button>
          </div>
        </Card>
        {b.temporaryId && (
          <Card title={`${b.temporaryId} — Temporary`}>
            <p>{binView(s, b.temporaryId)?.custody}</p>
            <p>
              {o.retrieved ? "Retrieval fulfilled" : "Retrieval owed"} ·{" "}
              {o.rubbish ? "Included rubbish handled" : "Included rubbish owed"}
            </p>
            <div className="dialog-actions">
              <Link to={`/bins/${b.temporaryId}`}>Open temporary bin</Link>
              <Button
                onClick={() =>
                  setMovement({
                    binId: b.temporaryId!,
                    op: "Temporary collected",
                  })
                }
              >
                Confirm temporary retrieval
              </Button>
              <Button
                onClick={() =>
                  setMovement({
                    binId: b.temporaryId!,
                    op: "Included rubbish handled",
                  })
                }
              >
                Record included rubbish
              </Button>
              <Button
                onClick={() =>
                  setMovement({
                    binId: b.temporaryId!,
                    op: "Temporary depot intake",
                  })
                }
              >
                Receive temporary at depot
              </Button>
            </div>
          </Card>
        )}
      </div>
      {movement && (
        <PhysicalActionForm
          key={movement.binId + movement.op}
          binId={movement.binId}
          movement={movement.op}
          onClose={() => setMovement(null)}
          onSaved={() => {}}
        />
      )}
      {planning && (
        <AppointmentEditor
          obligationId={b.id}
          onClose={() => setPlanning(false)}
          onReview={setReview}
        />
      )}
      <Card title="Appointment proposals">
        {proposals.map((proposal) => (
          <div className="record-row" key={proposal.id}>
            <strong>
              {proposal.date} · {clock(proposal.start)}–{clock(proposal.end)}
            </strong>
            <span>
              {proposal.driverId ?? "Driver unresolved"} ·{" "}
              {proposal.vehicleId ?? "Vehicle unresolved"} · {proposal.reason}
            </span>
            {returnPlanProblems(s, proposal).map((e) => (
              <span key={e}>{e}</span>
            ))}
            <Button
              onClick={() =>
                setReview({ kind: "return-confirm", planId: proposal.id })
              }
            >
              Review appointment {proposal.id}
            </Button>
          </div>
        ))}
        {!proposals.length && <p>No unconfirmed proposals.</p>}
      </Card>
      <Attempts binId={b.binId} />
      {b.temporaryId && <Attempts binId={b.temporaryId} />}
      <Timeline binId={b.binId} />
      {b.temporaryId && <Timeline binId={b.temporaryId} />}{" "}
      {review && (
        <BinReview
          change={review}
          onClose={() => setReview(null)}
          onSaved={() => {
            setReview(null);
            setPlanning(false);
          }}
        />
      )}
    </>
  );
}
function AppointmentEditor({
  obligationId,
  onClose,
  onReview,
}: {
  obligationId: string;
  onClose: () => void;
  onReview: (c: BinChange) => void;
}) {
  const s = useWorkspace().business,
    p = activeReturnPlan(s, obligationId),
    [id] = useState(() => `RETURN-PLAN-${crypto.randomUUID()}`),
    [date, setDate] = useState<string>(p?.date ?? workspace.date),
    [start, setStart] = useState(p ? clock(p.start) : "09:00"),
    [end, setEnd] = useState(p ? clock(p.end) : "12:00"),
    [driverId, setDriverId] = useState(p?.driverId ?? ""),
    [vehicleId, setVehicleId] = useState(p?.vehicleId ?? ""),
    [reason, setReason] = useState("");
  const minutes = (v: string) =>
    /^\d{2}:\d{2}$/.test(v)
      ? Number(v.slice(0, 2)) * 60 + Number(v.slice(3))
      : Number.NaN;
  return (
    <Card title="Appointment proposal">
      <div className="form-pair">
        <label className="field">
          Return date
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label className="field">
          Return window start
          <input
            type="time"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />
        </label>
        <label className="field">
          Return window end
          <input
            type="time"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
          />
        </label>
        <label className="field">
          Proposed driver
          <select
            aria-label="Proposed driver"
            value={driverId}
            onChange={(e) => setDriverId(e.target.value)}
          >
            <option value="">Unresolved</option>
            {s.drivers.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} · {d.authorised ? "Authorised" : "Revoked"}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Proposed vehicle
          <select
            aria-label="Proposed vehicle"
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}
          >
            <option value="">Unresolved</option>
            {s.vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.registration} · {v.status}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="field">
        Appointment reason
        <textarea value={reason} onChange={(e) => setReason(e.target.value)} />
      </label>
      <Button onClick={onClose}>Cancel appointment proposal</Button>
      <Button
        onClick={() => {
          const record: ReturnPlan = {
            id,
            obligationId,
            date,
            start: minutes(start),
            end: minutes(end),
            driverId: driverId || null,
            vehicleId: vehicleId || null,
            status: "Proposal",
            reason,
          };
          onReview({ kind: "return-proposal", record });
        }}
      >
        Review appointment proposal
      </Button>
    </Card>
  );
}
function Attempts({ binId }: { binId: string }) {
  const s = useWorkspace().business,
    [note, setNote] = useState(""),
    [outcome, setOutcome] = useState<"Failed" | "Pending">("Failed"),
    [review, setReview] = useState<BinChange | null>(null);
  const list = s.binAttempts.filter((a) => a.binId === binId);
  return (
    <Card title={`Observations and recovery — ${binId}`}>
      {list.map((a) => (
        <div className="record-row" key={a.id}>
          <strong>
            {a.outcome} · {a.resolved ? "Reviewed" : "Open"}
          </strong>
          <span>
            {a.time} · {a.actor} · {a.note}
          </span>
          {a.resolution && <span>{a.resolution}</span>}
          {!a.resolved && (
            <Button
              onClick={() =>
                setReview({ kind: "bin-recover", attemptId: a.id, note })
              }
            >
              Review observation {a.id}
            </Button>
          )}
        </div>
      ))}
      <label className="field">
        Observation outcome
        <select
          aria-label={`Observation outcome ${binId}`}
          value={outcome}
          onChange={(e) => setOutcome(e.target.value as typeof outcome)}
        >
          <option>Failed</option>
          <option>Pending</option>
        </select>
      </label>
      <label className="field">
        Observation or recovery note
        <textarea
          aria-label={`Observation note ${binId}`}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </label>
      <Button
        onClick={() => setReview({ kind: "bin-attempt", binId, outcome, note })}
      >
        Record observation {binId}
      </Button>
      {review && (
        <BinReview
          change={review}
          onClose={() => setReview(null)}
          onSaved={() => {
            setReview(null);
            setNote("");
          }}
        />
      )}
    </Card>
  );
}
