import {assignmentForBooking,routeKey,routeKeys,routeStopOrder} from '@dumpiit/domain';
import {ReassignCollection,AssignmentHistory,RouteOrderEditor} from '../components/Routing';
import { useState } from "react";
import { Link, useSearchParams, useLocation } from "react-router";
import {
  area,
  serviceDate,
  type Progress,
  type Outcome,
  areaLabel,
  custodyProjection,
} from "@dumpiit/domain";
import { PageHeading, WorkspaceContext } from "../components/Layout";
import { Button, Card, Dialog } from "../components/ui";
import { Feedback } from "../components/operations";
import { commandMeta } from "../data/commands";
import { useWorkspace } from "../data/MockWorkspace";
export default function Routes() {
  const mock = useWorkspace();
  const { business, records } = mock;
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const tab =
    params.get("view") === "bins"
      ? "Bin work"
      : params.get("view") === "map"
        ? "Map"
        : "Stops";
  const setTab = (value: string) => {
    const next = new URLSearchParams(params);
    if (value === "Stops") next.delete("view");
    else next.set("view", value === "Bin work" ? "bins" : "map");
    setParams(next);
  };
  const selected = records.find((b) => b.id === params.get("booking"));
  const progress = business.progress.find((p) => p.bookingId === selected?.id);
  const [result, setResult] = useState<Outcome | null>(null);
  const [completion, setCompletion] = useState<ReturnType<
    typeof commandMeta
  > | null>(null);
  const [emptied, setEmptied] = useState(false);
  const [taken, setTaken] = useState(false);
  const note = selected ? (mock.progressNotes[selected.id] ?? "") : "";
  const setNote = (value: string) => {
    if (selected) mock.setProgressNote(selected.id, value);
  };
  const inspectedAssignment=business.assignments.find(a=>a.id===params.get('assignment'));
  const chosenRoute=params.get('route')??(inspectedAssignment?routeKey(inspectedAssignment):'');
  const assigned = routeKeys(business).flatMap(key=>routeStopOrder(business,key)).map(id=>records.find(b=>b.id===id)!).filter((b) => {
    const a = assignmentForBooking(business,b.id);
    return (
      a &&
      (!chosenRoute||routeKey(a)===chosenRoute)&&
      (!params.get("driver") || a.driverId === params.get("driver")) &&
      (!params.get("vehicle") || a.vehicleId === params.get("vehicle")) &&
      (!params.get("date") || b.date === params.get("date")) &&
      (!params.get("area") || b.areaId === params.get("area")) &&
      (!params.get("assignment") || a.id === params.get("assignment"))
    );
  });
  function filter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key === "booking") next.delete("view");
    if (key === "booking") setResult(null);
    if(key==='route'){for(const k of ['booking','assignment','driver','vehicle','date','area'])next.delete(k);}
    setParams(next);
  }
  const nextPhase: Partial<Record<Progress["phase"], Progress["phase"]>> = {
    Planned: "En route",
    "En route": "Arrived",
    Arrived: "Waste emptied",
    "Waste emptied": "Completed",
  };
  function advance(phase: Progress["phase"]) {
    if (!selected) return;
    if (phase === "Completed") {
      setCompletion(commandMeta(business.revision));
      setEmptied(false);
      setTaken(false);
      return;
    }
    setResult(
      mock.execute({
        ...commandMeta(business.revision),
        type: "progress",
        bookingId: selected.id,
        phase,
        note,
      }),
    );
  }
  function finish() {
    if (!selected || !completion) return;
    const outcome = mock.execute({
      ...completion,
      type: "progress",
      bookingId: selected.id,
      phase: "Completed",
      note,
      wasteEmptied: emptied,
      originalTaken: taken,
    });
    setResult(outcome);
    if (outcome.ok) setCompletion(null);
  }
  const source = location.pathname + location.search;
  return (
    <>
      <PageHeading
        title="Routes & monitoring"
        date={selected?.date ?? params.get("date") ?? undefined}
      >
        <WorkspaceContext
          date={selected?.date ?? params.get("date") ?? undefined}
        />
      </PageHeading>
      <div className="booking-toolbar">
        <label>Route<select aria-label="Route to inspect" value={chosenRoute} onChange={e=>filter('route',e.target.value)}><option value="">All routes</option>{routeKeys(business).map(key=>{const a=assignmentForBooking(business,routeStopOrder(business,key)[0])!;return <option key={key} value={key}>{a.routeId} · {a.date} · {business.drivers.find(d=>d.id===a.driverId)?.name} · {a.vehicleId}</option>;})}</select></label>
        <label>
          Driver
          <select
            aria-label="Filter driver"
            value={params.get("driver") ?? ""}
            onChange={(e) => filter("driver", e.target.value)}
          >
            <option value="">All drivers</option>
            {business.drivers.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Vehicle
          <select
            aria-label="Filter vehicle"
            value={params.get("vehicle") ?? ""}
            onChange={(e) => filter("vehicle", e.target.value)}
          >
            <option value="">All vehicles</option>
            {business.vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.registration}
              </option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input
            type="date"
            aria-label="Filter date"
            value={params.get("date") ?? ""}
            onChange={(e) => filter("date", e.target.value)}
          />
        </label>
        <label>
          Area
          <select
            aria-label="Filter area"
            value={params.get("area") ?? ""}
            onChange={(e) => filter("area", e.target.value)}
          >
            <option value="">All areas</option>
            {business.areas.map((a) => (
              <option key={a.id} value={a.id}>
                {areaLabel(business, a.id)}
              </option>
            ))}
          </select>
        </label>
        <Button onClick={() => setParams({})}>Clear filters</Button>
      </div>
      <div className="tabs" aria-label="Monitoring view">
        {["Stops", "Bin work", "Map"].map((t) => (
          <Button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
            {t}
          </Button>
        ))}
      </div>
      {chosenRoute&&<RouteOrderEditor key={chosenRoute} route={chosenRoute}/>}
      {tab === "Stops" ? (
        <>
          <div className="table-scroll">
            <table className="operations-table">
              <thead>
                <tr>
                  {[
                    "Customer / reference",
                    "Driver / vehicle",
                    "Date / window",
                    "Collection",
                    "Action",
                  ].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {assigned.map((b) => (
                  <tr key={b.id}>
                    <td>
                      {b.customer}
                      <small>{b.id}</small>
                    </td>
                    <td>
                      <Link
                        to={`/drivers/${assignmentForBooking(business,b.id)?.driverId}`}
                      >
                        {b.assignment?.driver}
                      </Link>
                      <small>
                        <Link
                          to={`/vehicles/${assignmentForBooking(business,b.id)?.vehicleId}`}
                        >
                          {b.assignment?.vehicle}
                        </Link>
                      </small>
                    </td>
                    <td>
                      {serviceDate(b.date)}
                      <small>{b.window}</small>
                    </td>
                    <td>
                      {b.collection}
                      <small>
                        {b.washing ? "Washing / return tracked separately" : ""}
                      </small>
                    </td>
                    <td>
                      <Button
                        variant="quiet"
                        onClick={() => filter("booking", b.id)}
                        aria-label={`Monitor ${b.customer}`}
                      >
                        Open
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!assigned.length && (
            <p className="state-panel">
              No assigned collections match these filters.
            </p>
          )}
          {selected?.assignment && (
            <Card
              title={`${selected.customer} · Collection progress`}
              className="section-gap"
            >
              <p>
                {selected.id} · {selected.assignment.driver} ·{" "}
                {selected.assignment.vehicle}
              </p>
              <p>
                Recorded step: <strong>{progress?.phase}</strong> ·{" "}
                {selected.collection}
              </p>
              <Link
                to={`/bookings/${selected.id}`}
                state={{
                  from: source,
                  fromList: true,
                  returnLabel: "Back to routes",
                }}
              >
                Open booking details
              </Link>
              <div className="dialog-actions">
                <ReassignCollection bookingId={selected.id}/>
                {progress && nextPhase[progress.phase] && (
                  <Button
                    variant="primary"
                    disabled={mock.profile !== "full"}
                    onClick={() => advance(nextPhase[progress.phase]!)}
                  >
                    Record {nextPhase[progress.phase]}
                  </Button>
                )}
                <Button
                  onClick={() =>
                    setResult({
                      ok: true,
                      message:
                        assignmentForBooking(business,selected.id)?.id ?? "No assignment",
                    })
                  }
                >
                  Inspect assignment
                </Button>
              </div>
              {selected.collection !== "Completed" && (
                <div className="field">
                  <label htmlFor="progress-note">Progress / issue note</label>
                  <textarea
                    id="progress-note"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                  <Button
                    disabled={mock.profile !== "full"}
                    onClick={() => advance("Needs attention")}
                  >
                    Flag collection issue
                  </Button>
                </div>
              )}
              {mock.profile !== "full" && (
                <p>Restricted action: read-only mock profile.</p>
              )}
              {!completion && <Feedback result={result} />}
              {selected.washing && (
                <p className="small secondary">
                  {selected.washing.binId} · {selected.washing.state} · Original
                  return {selected.washing.originalReturn}. No washing or return
                  outcome is completed by pickup completion.
                </p>
              )}
            </Card>
          )}
        </>
      ) : tab === "Bin work" ? (
        <Card title="Outstanding and recorded physical work">
          {custodyProjection(business).map((bin) => (
            <div className="record-row" key={bin.id}>
              <strong>
                {business.customers.find((c) => c.id === bin.customerId)?.name}{" "}
                · {bin.binId}
              </strong>
              <span>{bin.originalLocation}</span>
              <Link to={`/bins/${bin.binId}`}>Open physical bin {bin.binId}</Link><Link to={`/returns/${bin.id}`}>Open return task {bin.id}</Link>
              <span>
                {bin.washing} ·{" "}
                {bin.originalReturned
                  ? "Original returned"
                  : "Original still owed"}{" "}
                · {bin.due}
              </span>
              {bin.temporaryId && (
                <span>
                  {bin.temporaryId}: retrieval{" "}
                  {bin.temporaryRetrieved ? "complete" : "owed"}; included
                  rubbish {bin.includedRubbishHandled ? "handled" : "owed"} · No
                  second charge
                </span>
              )}
              <span>
                {bin.owner} · {bin.nextAction}
              </span>
              {bin.bookingId && (
                <Link
                  to={`/bookings/${bin.bookingId}`}
                  state={{
                    from: source,
                    fromList: true,
                    returnLabel: "Back to routes",
                  }}
                >
                  Open source booking
                </Link>
              )}
            </div>
          ))}
          {business.tasks.map((task) => (
            <div className="record-row" key={task.id}>
              <strong>
                {task.id} ·{" "}
                {business.customers.find((c) => c.id === task.customerId)?.name}
              </strong>
              <span>
                {task.type} · {task.binId} · {task.state} · {task.window}
              </span>
            </div>
          ))}
          <p className="small secondary">
            Physical follow-ups remain read-only here. Dedicated custody and
            delivery workflows are outside A04–A08.
          </p>
        </Card>
      ) : (
        <Card title="Saved-location schematic">
          <p className="small secondary">
            Synthetic saved addresses in list order · No live GPS or automatic
            route optimisation.
          </p>
          <ol>
            {assigned.map((b) => (
              <li key={b.id}>
                {b.customer} · {b.location.address} · {area(b.location)}{" "}
                <Button
                  variant="quiet"
                  onClick={() => {
                    filter("booking", b.id);
                  }}
                >
                  Open stop
                </Button>
              </li>
            ))}
          </ol>
          {!assigned.length && <p>No locations in this selection.</p>}
        </Card>
      )}
      {completion && selected && (
        <Dialog
          title="Confirm collection completion"
          onClose={() => setCompletion(null)}
        >
          <p>
            {selected.customer} · {selected.id}
          </p>
          <label className="check-line">
            <input
              type="checkbox"
              checked={emptied}
              onChange={(e) => setEmptied(e.target.checked)}
            />{" "}
            Agreed waste was emptied
          </label>
          {selected.washing && (
            <label className="check-line">
              <input
                type="checkbox"
                checked={taken}
                onChange={(e) => setTaken(e.target.checked)}
              />{" "}
              {selected.washing.binId} was taken for washing
            </label>
          )}
          <p className="small secondary">
            Washing, original return and temporary retrieval remain separate.
            Pickup media deletion is a mock scheduled state only.
          </p>
          <Feedback result={result} />
          <Button
            variant="primary"
            disabled={mock.profile !== "full"}
            onClick={finish}
          >
            Accept completed collection
          </Button>
        </Dialog>
      )}
      {(selected||inspectedAssignment)&&<AssignmentHistory bookingId={selected?.id??inspectedAssignment?.bookingIds[0]}/>}
    </>
  );
}
