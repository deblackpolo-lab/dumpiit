import { useRef, useState } from "react";
import { Link } from "react-router";
import {
  assignmentForBooking,
  assignmentBookingIds,
  reassignmentProblems,
  routingLock,
  routeStopOrder,
  routeOrderProblems,
  routeKey,
  type Command,
  type Outcome,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta } from "../data/commands";
import { Button, Card, Dialog } from "./ui";
import { Feedback } from "./operations";

export function ReassignCollection({
  bookingId,
  onAccepted,
}: {
  bookingId: string;
  onAccepted?: (result: Outcome) => void;
}) {
  const m = useWorkspace(),
    s = m.business,
    a = assignmentForBooking(s, bookingId),
    p = s.progress.find((p) => p.bookingId === bookingId);
  const [open, setOpen] = useState(false),
    [driver, setDriver] = useState(""),
    [vehicle, setVehicle] = useState(""),
    [reason, setReason] = useState("");
  const [review, setReview] = useState<Extract<
      Command,
      { type: "reassign" }
    > | null>(null),
    [result, setResult] = useState<Outcome | null>(null);
  if (!a) return null;
  const lock = routingLock(s, bookingId),
    allowed = m.actor.active && m.actor.permissions.includes("dispatch");
  function begin() {
    setDriver(a!.driverId);
    setVehicle(a!.vehicleId);
    setReason("");
    setReview(null);
    setResult(null);
    setOpen(true);
  }
  function propose() {
    const c: Extract<Command, { type: "reassign" }> = {
      ...commandMeta(s.revision, a!.date),
      type: "reassign",
      bookingId,
      previousAssignmentId: a!.id,
      driverId: driver,
      vehicleId: vehicle,
      reason: reason.trim(),
      reviewed: true,
      reviewedActorId: m.actor.id,
    };
    const errors = reassignmentProblems(s, c);
    if (errors.length) {
      setResult(m.execute(c));
      return;
    }
    setResult(null);
    setReview(c);
  }
  return (
    <>
      <Button
        onClick={begin}
        disabled={!allowed || !!lock}
        aria-label={`Reassign ${bookingId}`}
        title={lock ?? undefined}
      >
        Reassign {bookingId}
      </Button>
      {lock && (
        <p className="small secondary">
          {bookingId}: {lock}
        </p>
      )}
      {!open && <Feedback result={result} />}
      {open && (
        <Dialog title="Reassign collection" onClose={() => setOpen(false)}>
          <p>
            {bookingId} ·{" "}
            {
              s.customers.find(
                (c) =>
                  c.id ===
                  s.bookings.find((b) => b.id === bookingId)?.customerId,
              )?.name
            }
          </p>
          <dl className="detail-list">
            <div>
              <dt>Current assignment</dt>
              <dd>{a.id}</dd>
            </div>
            <div>
              <dt>Current Driver / vehicle</dt>
              <dd>
                {s.drivers.find((d) => d.id === a.driverId)?.name} ·{" "}
                {a.vehicleId}
              </dd>
            </div>
            <div>
              <dt>Collection progress</dt>
              <dd>
                {p?.phase} · {a.date} ·{" "}
                {s.bookings.find((b) => b.id === bookingId)?.window}
              </dd>
            </div>
          </dl>
          {review ? (
            <>
              <h3>Review replacement</h3>
              <p>
                {s.drivers.find((d) => d.id === review.driverId)?.name} ·{" "}
                {review.vehicleId}
              </p>
              <p>Reason: {review.reason}</p>
              <p className="small secondary">
                Previous assignment retained. Accepted collection progress,
                payment, pricing and physical custody do not change.
              </p>
              <Feedback result={result} />
              <div className="dialog-actions">
                <Button
                  onClick={() => {
                    setReview(null);
                    setResult(null);
                  }}
                >
                  Back to reassignment
                </Button>
                <Button
                  variant="primary"
                  disabled={!allowed}
                  onClick={() => {
                    const r = m.execute(review);
                    setResult(r);
                    if (r.ok) {
                      onAccepted?.(r);
                      setReview(null);
                      setOpen(false);
                    }
                  }}
                >
                  Confirm reassignment
                </Button>
              </div>
            </>
          ) : (
            <>
              <label className="field">
                Replacement Driver
                <select
                  aria-label="Replacement Driver"
                  value={driver}
                  onChange={(e) => setDriver(e.target.value)}
                >
                  {s.drivers.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} · {d.id}
                      {!d.authorised
                        ? " · Unauthorised"
                        : !d.available
                          ? " · Unavailable"
                          : ""}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                Replacement vehicle
                <select
                  aria-label="Replacement vehicle"
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                >
                  {s.vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.registration} · {v.name}
                      {!v.available ? " · Unavailable" : ""}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                Reassignment reason
                <textarea
                  aria-label="Reassignment reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </label>
              <div aria-label="Replacement eligibility">
                {reassignmentProblems(s, {
                  bookingId,
                  previousAssignmentId: a.id,
                  driverId: driver,
                  vehicleId: vehicle,
                  reason,
                })
                  .filter((e) => !e.startsWith("Record a bounded"))
                  .map((e) => (
                    <p className="small secondary" key={e}>
                      {e}
                    </p>
                  ))}
              </div>
              <Feedback result={result} />
              <div className="dialog-actions">
                <Button onClick={() => setOpen(false)}>
                  Cancel reassignment
                </Button>
                <Button variant="primary" onClick={propose} disabled={!allowed}>
                  Review reassignment
                </Button>
              </div>
            </>
          )}
        </Dialog>
      )}
    </>
  );
}

export function AssignmentHistory({
  bookingId,
  driverId,
  vehicleId,
}: {
  bookingId?: string;
  driverId?: string;
  vehicleId?: string;
}) {
  const { business: s } = useWorkspace(),
    rows = s.assignments.filter(
      (a) =>
        (!bookingId || a.bookingIds.includes(bookingId)) &&
        (!driverId || a.driverId === driverId) &&
        (!vehicleId || a.vehicleId === vehicleId),
    );
  return (
    <Card title="Assignment history" className="section-gap">
      {rows.length ? (
        rows
          .slice()
          .reverse()
          .map((a) => (
            <div className="record-row" key={a.id}>
              <strong>
                {a.id} ·{" "}
                {assignmentBookingIds(s, a).length
                  ? "Current membership: " +
                    assignmentBookingIds(s, a).join(", ")
                  : "Historical assignment"}
              </strong>
              <span>
                {s.drivers.find((d) => d.id === a.driverId)?.name} ·{" "}
                {a.vehicleId} · {a.date}
              </span>
              <span>{a.bookingIds.join(", ")}</span>
              <span>
                {a.previousAssignmentId
                  ? `Reassigned from ${a.previousAssignmentId} · Accepted · ${a.time} · ${a.actor} · ${a.reason}`
                  : s.activity.find((e) => e.id === a.id)
                    ? `Original accepted · ${s.activity.find((e) => e.id === a.id)!.time} · ${s.activity.find((e) => e.id === a.id)!.actor}`
                    : "Original accepted source; actor/time not recorded in this retained assignment."}
              </span>
              {a.auditId && (
                <Link to={`/audit?event=${a.auditId}`}>Audit {a.auditId}</Link>
              )}
              {!a.auditId && s.auditSnapshots.some((e) => e.id === a.id) && (
                <Link to={"/audit?event=" + a.id}>
                  Original assignment audit {a.id}
                </Link>
              )}
              {assignmentBookingIds(s, a).length > 0 && (
                <Link to={"/routes?route=" + encodeURIComponent(routeKey(a))}>
                  Open current route {a.id}
                </Link>
              )}
            </div>
          ))
      ) : (
        <p>No assignment history for this record.</p>
      )}
    </Card>
  );
}

export function RouteOrderEditor({ route }: { route: string }) {
  const m = useWorkspace(),
    s = m.business,
    accepted = routeStopOrder(s, route),
    [editing, setEditing] = useState(false),
    [draft, setDraft] = useState<string[]>([]),
    [initial, setInitial] = useState<string[]>([]),
    [reason, setReason] = useState(""),
    [notice, setNotice] = useState("");
  const [meta, setMeta] = useState<
      (ReturnType<typeof commandMeta> & { reviewedActorId: string }) | null
    >(null),
    [review, setReview] = useState<Extract<
      Command,
      { type: "route-order" }
    > | null>(null),
    [result, setResult] = useState<Outcome | null>(null);
  const controls = useRef<Record<string, HTMLButtonElement | null>>({});
  const ids = editing ? draft : accepted,
    allowed = m.actor.active && m.actor.permissions.includes("dispatch");
  function canMove(index: number, delta: number) {
    const other = index + delta;
    return (
      allowed &&
      other >= 0 &&
      other < ids.length &&
      !routingLock(s, ids[index]) &&
      !routingLock(s, ids[other]) &&
      s.bookings.find((b) => b.id === ids[index])?.window ===
        s.bookings.find((b) => b.id === ids[other])?.window
    );
  }
  function move(index: number, delta: number) {
    if (!canMove(index, delta)) return;
    const id = ids[index],
      next = [...ids];
    [next[index], next[index + delta]] = [next[index + delta], next[index]];
    setDraft(next);
    setNotice(`${id} moved to position ${index + delta + 1}. Unsaved.`);
    requestAnimationFrame(() => {
      const same = controls.current[id + ":" + delta],
        other = controls.current[id + ":" + -delta];
      if (same && !same.disabled) same.focus();
      else other?.focus();
    });
  }
  function begin() {
    setDraft([...accepted]);
    setInitial([...accepted]);
    setReason("");
    setMeta({ ...commandMeta(s.revision), reviewedActorId: m.actor.id });
    setResult(null);
    setNotice("");
    setEditing(true);
  }
  function propose() {
    if (!meta) return;
    const c: Extract<Command, { type: "route-order" }> = {
      ...meta,
      type: "route-order",
      routeKey: route,
      bookingIds: [...draft],
      reason: reason.trim(),
      reviewed: true,
    };
    const errors = routeOrderProblems(s, route, draft, c.reason);
    if (meta.expectedRevision !== s.revision)
      errors.push(
        "Records changed after editing began; cancel and reopen the current route.",
      );
    if (errors.length) {
      setResult({ ok: false, message: errors.join(" ") });
      return;
    }
    setResult(null);
    setReview(c);
  }
  const context = assignmentForBooking(s, accepted[0]);
  return (
    <Card title="Manual route stop order" className="section-gap">
      <p>
        {context?.routeId} · {context?.date} ·{" "}
        {s.drivers.find((d) => d.id === context?.driverId)?.name} ·{" "}
        {context?.vehicleId}
      </p>
      <p className="small secondary">
        Completed, in-progress and uncertain stops are locked. Only planned
        stops within the same booked window can move. Manual order does not
        confirm the route was physically followed.
      </p>
      <ol aria-label="Route stop sequence">
        {ids.map((id, index) => (
          <li key={id} data-booking={id}>
            <strong>{id}</strong> ·{" "}
            {
              s.customers.find(
                (c) => c.id === s.bookings.find((b) => b.id === id)?.customerId,
              )?.name
            }{" "}
            · {s.bookings.find((b) => b.id === id)?.window}
            <span> · {routingLock(s, id) ?? "Planned — may reorder"}</span>
            {editing && (
              <div className="dialog-actions">
                {[-1, 1].map((delta) => (
                  <Button
                    key={delta}
                    ref={(el) => {
                      controls.current[id + ":" + delta] = el;
                    }}
                    aria-label={`Move booking ${id} ${delta < 0 ? "up" : "down"}`}
                    disabled={!canMove(index, delta)}
                    onClick={() => move(index, delta)}
                  >
                    Move {delta < 0 ? "up" : "down"}
                  </Button>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
      <p role="status">{notice}</p>
      {editing ? (
        <>
          <label className="field">
            Route order reason
            <textarea
              aria-label="Route order reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </label>
          <div className="dialog-actions">
            <Button
              onClick={() => {
                setEditing(false);
                setReview(null);
                setResult(null);
                setNotice(
                  "Unsaved changes cancelled; accepted order retained.",
                );
              }}
            >
              Cancel changes
            </Button>
            <Button
              onClick={() => {
                setDraft([...initial]);
                setNotice("Original unsaved sequence restored.");
              }}
            >
              Restore original unsaved sequence
            </Button>
            <Button variant="primary" disabled={!allowed} onClick={propose}>
              Review stop order
            </Button>
          </div>
        </>
      ) : (
        <Button onClick={begin} disabled={!allowed || accepted.length < 2}>
          Edit stop order
        </Button>
      )}
      {!review && <Feedback result={result} />}
      {review && (
        <Dialog title="Review route stop order" onClose={() => setReview(null)}>
          <ol>
            {review.bookingIds.map((id) => (
              <li key={id}>{id}</li>
            ))}
          </ol>
          <p>Reason: {review.reason}</p>
          <Feedback result={result} />
          <div className="dialog-actions">
            <Button onClick={() => setReview(null)}>Back to stop order</Button>
            <Button
              variant="primary"
              disabled={!allowed}
              onClick={() => {
                const r = m.execute(review);
                setResult(r);
                if (r.ok) {
                  setEditing(false);
                  setReview(null);
                  setNotice("Route stop order saved.");
                }
              }}
            >
              Save order
            </Button>
          </div>
        </Dialog>
      )}
      {(s.routeOrders ?? [])
        .filter((o) => o.routeKey === route)
        .slice()
        .reverse()
        .map((o) => (
          <p key={o.id}>
            Accepted {o.time} · {o.actor} · {o.reason} ·{" "}
            {o.bookingIds.join(" → ")} ·{" "}
            <Link to={"/audit?event=" + o.auditId}>Order audit {o.id}</Link>
          </p>
        ))}
    </Card>
  );
}
