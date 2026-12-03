import { useState } from "react";
import { currentAssignments } from "@dumpiit/domain";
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
  serviceDate as formatServiceDate,
  type Outcome,
} from "@dumpiit/domain";
import { PageHeading, WorkspaceContext } from "../components/Layout";
import { Button, Dialog, Icon } from "../components/ui";
import {
  DispatchPanel,
  DispatchAssignedWork,
  DispatchAssignmentAttempts,
  DispatchAssignmentHistory,
} from "../components/DispatchPresentation";
import "../dispatch-v3.css";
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
    <div className="pilot-dispatch dispatch-v3">
      <PageHeading title="Dispatch and assignment" date={serviceDate}>
        <WorkspaceContext date={serviceDate} />
      </PageHeading>
      {params.get("return") && (
        <p>
          <Link to={`/returns/${params.get("return")}`}>
            Review return/retrieval assignment {params.get("return")}
          </Link>
        </p>
      )}
      <div className="dispatch-overview">
        <span className="dispatch-stat dispatch-stat-eligible">
          <Icon name="layers" />
          <strong>{visible.filter(eligibleForAssignment).length}</strong>{" "}
          eligible unassigned collections
        </span>
        <span className="dispatch-stat" aria-live="polite" aria-atomic="true">
          <Icon name="check" />
          <strong>{selected.length}</strong> selected
        </span>
        <span className="dispatch-stat">
          <Icon name="calendar" />
          <strong>{currentAssignments(business).length}</strong> assignment
          records
        </span>
        <Link className="button secondary" to="/routes">
          View assigned route
        </Link>
      </div>
      <div className="dispatch-grid">
        <DispatchPanel
          title="Collections"
          icon="layers"
          className="dispatch-collections"
        >
          <p className="dispatch-panel-summary">
            {visible.filter(eligibleForAssignment).length} eligible collections
            for assignment
          </p>
          <div className="dispatch-choice-list">
            {visible
              .filter((b) => !b.assignment && b.collection !== "Completed")
              .map((b) => (
                <div
                  className={`choice-row ${selected.includes(b.id) ? "selected-row" : ""} ${eligibleForAssignment(b) ? "is-eligible" : "is-blocked"}`}
                  key={b.id}
                >
                  <div className="dispatch-choice-title">
                    <label>
                      <input
                        type="checkbox"
                        aria-label={b.customer}
                        checked={selected.includes(b.id)}
                        onChange={(e) =>
                          update({
                            bookingIds: e.target.checked
                              ? [...selected, b.id]
                              : selected.filter((id) => id !== b.id),
                          })
                        }
                      />
                      <span>{b.customer}</span>
                    </label>
                    <Link
                      className="dispatch-inspect"
                      to={"/bookings/" + b.id}
                      state={{
                        from: location.pathname + location.search,
                        fromList: true,
                        returnLabel: "Back to dispatch",
                      }}
                    >
                      Inspect booking
                    </Link>
                    <span
                      className={
                        "status-pill " +
                        (b.payment === "Covered" || b.payment === "Paid"
                          ? "status-success"
                          : "status-neutral")
                      }
                    >
                      {b.payment}
                    </span>
                  </div>
                  <p className="small secondary">
                    {b.id} · {formatServiceDate(b.date, false)} · {b.window} ·{" "}
                    {area(b.location)}
                  </p>
                  <div className="dispatch-choice-facts">
                    <span>
                      <Icon name="bin" />
                      {b.configuration}
                    </span>
                    {selected.includes(b.id) && (
                      <span className="dispatch-selected-label">
                        <Icon name="check" />
                        Selected
                      </span>
                    )}
                    <span
                      className={
                        "status-pill " +
                        (eligibleForAssignment(b)
                          ? "status-neutral"
                          : "status-warning")
                      }
                    >
                      {b.booking}
                    </span>
                  </div>
                  {!eligibleForAssignment(b) && (
                    <p className="dispatch-eligibility-note">
                      Needs eligibility review; no confirmed assignment
                      permitted.
                    </p>
                  )}
                </div>
              ))}
            {!visible.some(
              (b) => !b.assignment && b.collection !== "Completed",
            ) && <p>No unassigned collections.</p>}
          </div>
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
              <Icon name="layers" />
              Select eligible group
            </Button>
            <Button onClick={() => update({ bookingIds: [] })}>
              <Icon name="close" />
              Clear selection
            </Button>
          </div>
        </DispatchPanel>
        <DispatchPanel
          title="Selected work"
          icon="layers"
          className="dispatch-selection"
        >
          <div className="selection-count">
            <Icon name="layers" />
            <strong>{selected.length}</strong>
            <span>collections selected</span>
          </div>
          {selected.length ? (
            <ol className="selected-collection-list">
              {selected.map((id) => {
                const booking = records.find((b) => b.id === id);
                return booking ? (
                  <li key={id}>
                    <div className="dispatch-selected-identity">
                      <strong>{booking.customer}</strong>
                      <small>{booking.id}</small>
                    </div>
                    <span className="dispatch-selected-address">
                      <Icon name="pin" />
                      {booking.location.address}
                    </span>
                    <div className="dispatch-selected-window">
                      <small>{area(booking.location)}</small>
                      <small>{booking.window}</small>
                    </div>
                    <div className="dispatch-selected-service">
                      <span>
                        {booking.configuration} · {booking.payment}
                      </span>
                      <span
                        className={
                          "status-pill " +
                          (eligibleForAssignment(booking)
                            ? "status-success"
                            : "status-warning")
                        }
                      >
                        {eligibleForAssignment(booking)
                          ? "Eligible for review"
                          : "Eligibility unresolved"}
                      </span>
                    </div>
                  </li>
                ) : null;
              })}
            </ol>
          ) : (
            <div className="selection-empty">
              <div className="dispatch-location-overview">
                <Icon name="pin" />
                <div>
                  <strong>No collections selected</strong>
                  <p>
                    Select collections to review their location and service
                    window.
                  </p>
                </div>
              </div>
              <small className="dispatch-location-note">
                Address overview · not a geographic route
              </small>
            </div>
          )}
          <dl className="selection-resources">
            <div>
              <dt>
                <Icon name="users" />
                Driver
              </dt>
              <dd>
                {business.drivers.find((d) => d.id === draft.driverId)?.name ??
                  "Not selected"}
              </dd>
            </div>
            <div>
              <dt>
                <Icon name="truck" />
                Vehicle
              </dt>
              <dd>
                {business.vehicles.find((v) => v.id === draft.vehicleId)
                  ?.registration ?? "Not selected"}
              </dd>
            </div>
          </dl>
        </DispatchPanel>
        <DispatchPanel
          title="Assignment review"
          icon="calendar"
          className="dispatch-resources"
        >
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
          <div className="dispatch-compatibility">
            <Icon name="info" />
            <p className="small secondary">
              Test-only compatibility: 1 medium bin per eligible B01 job.
              General vehicle capacity is unresolved.
            </p>
          </div>
          {(draft.driverId || draft.vehicleId) && (
            <div className="dispatch-resource-feedback">
              {assignmentProblems(business, proposal).length ? (
                <>
                  <strong>Review required</strong>
                  <ul>
                    {assignmentProblems(business, proposal).map((problem) => (
                      <li key={problem}>{problem}</li>
                    ))}
                  </ul>
                </>
              ) : (
                "Selected resources pass current availability and compatibility checks. Review before confirming."
              )}
            </div>
          )}
          {mock.profile !== "full" && (
            <p role="status">
              Restricted action: this mock profile cannot confirm assignments.
            </p>
          )}
          <div className="dialog-actions">
            <Button variant="primary" onClick={openReview}>
              <Icon name="check" />
              Review assignment
            </Button>
            <Button
              onClick={() => {
                setResult(null);
                setReview(null);
                mock.refresh();
              }}
            >
              <Icon name="repeat" />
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
        </DispatchPanel>
      </div>
      <DispatchAssignedWork onAccepted={setResult} />
      <div className="dispatch-evidence-grid">
        <DispatchAssignmentAttempts />
        <DispatchAssignmentHistory bookingId={source ?? undefined} />
      </div>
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
            {formatServiceDate(serviceDate, false)} ·{" "}
            {records.find((booking) => booking.id === selected[0])?.window}.
            Booking confirmation and accepted prices remain unchanged.
            Collection, washing and return are not completed.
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
    </div>
  );
}
