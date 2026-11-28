import { useState } from "react";
import {ReassignCollection,AssignmentHistory} from '../components/Routing';
import {currentAssignments} from '@dumpiit/domain';
import { Link, useLocation, useSearchParams } from "react-router";
import {
  activeAssignment,
  assignmentProblems,
  eligibleForAssignment,
  driverAvailableAt,
  bookedWindow,
  employeeEligible,
  vehicleAvailableAt,
  area,
  type Outcome,
} from "@dumpiit/domain";
import { PageHeading, WorkspaceContext } from "../components/Layout";
import { Button, Card, Dialog } from "../components/ui";
import { Feedback } from "../components/operations";
import { commandMeta } from "../data/commands";
import { useWorkspace } from "../data/MockWorkspace";
import { workspace } from "../data/fixtures";
export default function Dispatch() {
  const mock = useWorkspace();
  const { business, records, draft } = mock;
  const location = useLocation();
  const [params] = useSearchParams();
  const source = params.get("booking");
  const serviceDate =
    params.get("date") ??
    records.find((b) => b.id === source)?.date ??
    workspace.date;
  const visible = records.filter((b) => b.date === serviceDate);
  const selected =
    source && draft.source !== source
      ? records.find((b) => b.id === source)?.assignment
        ? []
        : [source]
      : draft.bookingIds;
  const [review, setReview] = useState<ReturnType<typeof commandMeta> | null>(
    null,
  );
  const selectedWindow = bookedWindow(
    records.find((b) => b.id === selected[0])?.window ?? "",
  );
  const [result, setResult] = useState<Outcome | null>(null);
  const proposal = {
    bookingIds: selected,
    driverId: draft.driverId,
    vehicleId: draft.vehicleId,
  };
  const update = (patch: Partial<typeof draft>) =>
    mock.setDraft({
      ...draft,
      bookingIds: selected,
      source: source ?? draft.source,
      ...patch,
    });
  function openReview() {
    mock.setDraft({
      ...draft,
      bookingIds: selected,
      source: source ?? draft.source,
    });
    const problems = assignmentProblems(business, proposal);
    if (problems.length) {
      setResult(
        mock.execute({
          ...commandMeta(business.revision),
          type: "assign",
          ...proposal,
        }),
      );
      return;
    }
    setResult(null);
    setReview(commandMeta(business.revision));
  }
  function confirm() {
    if (!review) return;
    const outcome = mock.execute({ ...review, type: "assign", ...proposal });
    setResult(outcome);
    if (outcome.ok) {
      setReview(null);
      mock.setDraft({ ...draft, source: undefined, bookingIds: [] });
    }
  }
  return (
    <>
      <PageHeading title="Dispatch and assignment" date={serviceDate}>
        <WorkspaceContext date={serviceDate} />
      </PageHeading>
      {params.get('return')&&<p><Link to={`/returns/${params.get('return')}`}>Review return/retrieval assignment {params.get('return')}</Link></p>}
      <div className="booking-toolbar">
        <strong>
          {visible.filter(eligibleForAssignment).length} eligible unassigned
          collections
        </strong>
        <Link className="button secondary" to="/routes">
          View assigned route
        </Link>
      </div>
      <div className="details-grid">
        <Card title="Collections">
          {visible
            .filter((b) => !b.assignment && b.collection !== "Completed")
            .map((b) => (
              <div
                className={`choice-row ${selected.includes(b.id) ? "selected-row" : ""}`}
                key={b.id}
              >
                <label>
                  <input
                    type="checkbox"
                    checked={selected.includes(b.id)}
                    onChange={(e) =>
                      update({
                        bookingIds: e.target.checked
                          ? [...selected, b.id]
                          : selected.filter((id) => id !== b.id),
                      })
                    }
                  />{" "}
                  {b.customer}
                </label>
                <p className="small secondary">
                  {b.id} · {b.window} · {area(b.location)}
                </p>
                <p>
                  {b.configuration} · {b.payment} · {b.booking}
                </p>
                {!eligibleForAssignment(b) && (
                  <p className="small">
                    Needs eligibility review; no confirmed assignment permitted.
                  </p>
                )}
                <Link
                  to={`/bookings/${b.id}`}
                  state={{
                    from: location.pathname + location.search,
                    fromList: true,
                    returnLabel: "Back to dispatch",
                  }}
                >
                  Inspect booking
                </Link>
              </div>
            ))}
          {!visible.some(
            (b) => !b.assignment && b.collection !== "Completed",
          ) && <p>No unassigned collections.</p>}
          <div className="dialog-actions">
            <Button
              onClick={() =>
                update({
                  bookingIds: visible
                    .filter(eligibleForAssignment)
                    .map((b) => b.id),
                })
              }
            >
              Select eligible group
            </Button>
            <Button onClick={() => update({ bookingIds: [] })}>
              Clear selection
            </Button>
          </div>
        </Card>
        <Card title="Assignment review">
          <p>{selected.length} selected</p>
          <div className="field">
            <label htmlFor="dispatch-driver">Company driver</label>
            <select
              id="dispatch-driver"
              value={draft.driverId}
              onChange={(e) => update({ driverId: e.target.value })}
            >
              <option value="">Select company driver</option>
              {business.drivers.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} · {d.id}
                  {!d.authorised
                    ? " · Revoked"
                    : !employeeEligible(business, d.id)
                      ? " · Employment not active"
                      : !d.available ||
                          (selectedWindow &&
                            !driverAvailableAt(
                              business,
                              d.id,
                              serviceDate,
                              selectedWindow.start,
                              selectedWindow.end,
                            ))
                        ? " · Unavailable"
                        : business.assignments.some(
                              (a) =>
                                a.driverId === d.id &&
                                a.date === serviceDate &&
                                (!selectedWindow ||
                                  (a.start < selectedWindow.end &&
                                    a.end > selectedWindow.start)) &&
                                activeAssignment(business, a),
                            )
                          ? " · Busy"
                          : d.authorised && d.available
                            ? " · Available"
                            : " · Unavailable"}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="dispatch-vehicle">Company vehicle</label>
            <select
              id="dispatch-vehicle"
              value={draft.vehicleId}
              onChange={(e) => update({ vehicleId: e.target.value })}
            >
              <option value="">Select company vehicle</option>
              {business.vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.registration} · {v.name}
                  {!v.available ||
                  v.status !== "Available" ||
                  (selectedWindow &&
                    !vehicleAvailableAt(
                      business,
                      v.id,
                      serviceDate,
                      selectedWindow.start,
                      selectedWindow.end,
                    ))
                    ? " · Unavailable / restricted"
                    : ""}
                  {business.assignments.some(
                    (a) =>
                      a.vehicleId === v.id && activeAssignment(business, a),
                  )
                    ? " · Conflict"
                    : ""}
                </option>
              ))}
            </select>
          </div>
          <p className="small secondary">
            Test-only compatibility: one medium bin per selected eligible B01
            job. No general vehicle-capacity policy is configured.
          </p>
          {mock.profile !== "full" && (
            <p role="status">
              Restricted action: this mock profile cannot confirm assignments.
            </p>
          )}
          <div className="dialog-actions">
            <Button variant="primary" onClick={openReview}>
              Review assignment
            </Button>
            <Button
              onClick={() => {
                setResult(null);
                setReview(null);
                mock.refresh();
              }}
            >
              Refresh availability
            </Button>
          </div>
          {!review && <Feedback result={result} />}
          {result?.ok && (
            <div className="dialog-actions">
              <Link
                className="button secondary"
                to={`/routes?assignment=${result.id}`}
              >
                Monitor assigned work
              </Link>
              {business.assignments
                .find((a) => a.id === result.id)
                ?.bookingIds.map((id) => (
                  <Link
                    key={id}
                    className="button quiet"
                    to={`/bookings/${id}`}
                  >
                    Open {records.find((b) => b.id === id)?.customer}
                  </Link>
                ))}
            </div>
          )}
        </Card>
      </div>
      <Card title="Assigned work" className="section-gap">
        {currentAssignments(business).map((a) => (
          <div className="record-row" key={a.id}>
            <span>
              {a.id} · {business.drivers.find((d) => d.id === a.driverId)?.name}{" "}
              · {a.vehicleId}
            </span>
            <span>
              {a.bookingIds
                .map((id) => records.find((b) => b.id === id)?.customer)
                .join(", ")}
            </span>
            <Link to={`/routes?assignment=${a.id}`}>Inspect assignment</Link>
            {a.bookingIds.map(id=><ReassignCollection key={id} bookingId={id} onAccepted={setResult}/>)}
          </div>
        ))}
      </Card>
      <Card title="Assignment attempts" className="section-gap">
        {business.attempts.length ? (
          business.attempts
            .slice()
            .reverse()
            .map((a) => (
              <div className="record-row" key={a.id}>
                <strong>{a.outcome}</strong>
                <span>{a.bookingIds.join(", ")}</span>
                <span>{a.message}</span>
              </div>
            ))
        ) : (
          <p>No attempts recorded in this local session.</p>
        )}
      </Card>
      <AssignmentHistory bookingId={source??undefined}/>
      {review && (
        <Dialog
          title="Confirm internal assignment"
          onClose={() => setReview(null)}
        >
          <ul>
            {selected.map((id) => (
              <li key={id}>
                {records.find((b) => b.id === id)?.customer} · {id}
              </li>
            ))}
          </ul>
          <p>
            {business.drivers.find((d) => d.id === draft.driverId)?.name} ·{" "}
            {draft.vehicleId}
          </p>
          <p className="secondary">
            15 Feb · 09:00–12:00. Booking confirmation and accepted prices
            remain unchanged. Collection, washing and return are not completed.
          </p>
          <Feedback result={result} />
          <div className="dialog-actions">
            <Button onClick={() => setReview(commandMeta(business.revision))}>
              Refresh review
            </Button>
            <Button
              variant="primary"
              disabled={mock.profile !== "full"}
              onClick={confirm}
            >
              Confirm assignment
            </Button>
          </div>
        </Dialog>
      )}
    </>
  );
}
