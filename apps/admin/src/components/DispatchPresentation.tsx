import { useId, type ComponentProps, type ReactNode } from "react";
import { Link } from "react-router";
import {
  currentAssignments,
  assignmentBookingIds,
  routingLock,
  routeKey,
  serviceDate,
  type Outcome,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { ReassignCollection } from "./Routing";
import { Card, Icon } from "./ui";
export function DispatchPanel({
  title,
  icon,
  className = "",
  children,
}: {
  title: string;
  icon: ComponentProps<typeof Icon>["name"];
  className?: string;
  children: ReactNode;
}) {
  return (
    <Card title={title} className={"dispatch-panel " + className}>
      <Icon name={icon} />
      {children}
    </Card>
  );
}
export function DispatchAssignedWork({
  onAccepted,
}: {
  onAccepted: (result: Outcome) => void;
}) {
  const { business, records } = useWorkspace(),
    assignments = currentAssignments(business);
  return (
    <DispatchPanel
      title="Assigned work"
      icon="calendar"
      className="dispatch-assigned"
    >
      <p className="dispatch-panel-summary">
        {assignments.length} current assignment groups
      </p>
      {assignments.length ? (
        <div className="dispatch-assigned-list">
          {assignments.map((a) => {
            const locks = [
              ...new Set(
                a.bookingIds
                  .map((id) => routingLock(business, id))
                  .filter(Boolean),
              ),
            ];
            const shared =
              locks.length === 1 &&
              a.bookingIds.every(
                (id) => routingLock(business, id) === locks[0],
              );
            return (
              <div
                className={
                  "record-row dispatch-assigned-row" +
                  (shared ? " has-shared-lock" : "")
                }
                key={a.id}
              >
                <div className="dispatch-assignment-identity">
                  <span className="dispatch-item-icon">
                    <Icon name="layers" />
                  </span>
                  <div>
                    <strong>
                      <Link
                        to={"/routes?assignment=" + a.id}
                        aria-label={"Inspect assignment " + a.id}
                      >
                        {a.id}
                      </Link>
                    </strong>
                    <span>
                      {business.drivers.find((d) => d.id === a.driverId)?.name}{" "}
                      · {a.vehicleId}
                    </span>
                  </div>
                </div>
                <div className="dispatch-assignment-members">
                  <div className="dispatch-member-links">
                    <Icon name="layers" />
                    {a.bookingIds.map((id) => (
                      <Link key={id} to={"/bookings/" + id}>
                        {id}
                      </Link>
                    ))}
                  </div>
                  <span>
                    {a.bookingIds
                      .map(
                        (id) =>
                          records.find((b) => b.id === id)?.customer ?? id,
                      )
                      .join(", ")}
                  </span>
                </div>
                <div className="dispatch-assignment-locks">
                  <Icon name={locks.length ? "info" : "check"} />
                  <div>
                    {locks.length ? (
                      locks.map((lock) => <p key={lock}>{lock}</p>)
                    ) : (
                      <p>
                        Planned · eligible work can be reviewed for reassignment
                      </p>
                    )}
                  </div>
                </div>
                <div
                  className={
                    "dispatch-reassignment-actions" +
                    (a.bookingIds.length > 1 ? " has-multiple" : "")
                  }
                >
                  {a.bookingIds.map((id) => (
                    <div key={id} className="dispatch-reassignment">
                      <ReassignCollection
                        bookingId={id}
                        onAccepted={onAccepted}
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="dispatch-empty-note">No current assignment groups.</p>
      )}
    </DispatchPanel>
  );
}
export function DispatchAssignmentAttempts() {
  const { business } = useWorkspace(),
    label = useId();
  const groups: {
    key: string;
    attempts: (typeof business.attempts)[number][];
  }[] = [];
  for (const attempt of [...business.attempts].reverse()) {
    const key = JSON.stringify([
      attempt.outcome,
      attempt.message,
      attempt.bookingIds,
      attempt.driverId,
      attempt.vehicleId,
    ]);
    const group = groups.find((candidate) => candidate.key === key);
    if (group) group.attempts.push(attempt);
    else groups.push({ key, attempts: [attempt] });
  }
  return (
    <DispatchPanel
      title="Assignment attempts"
      icon="info"
      className="dispatch-attempts"
    >
      <p className="dispatch-panel-summary" id={label}>
        {business.attempts.length} recorded attempts
      </p>
      {groups.length ? (
        <ol className="dispatch-attempt-list" aria-describedby={label}>
          {groups.map(({ key, attempts }) => {
            const a = attempts[0];
            return (
              <li
                key={key}
                className={
                  "record-row " +
                  (a.outcome === "Accepted"
                    ? "is-accepted"
                    : a.outcome === "Rejected"
                      ? "is-rejected"
                      : "is-unresolved")
                }
              >
                <span className="dispatch-attempt-marker">
                  <Icon name={a.outcome === "Accepted" ? "check" : "close"} />
                </span>
                <div>
                  <div className="dispatch-attempt-heading">
                    <strong>
                      {a.outcome}
                      {attempts.length > 1
                        ? " · " + attempts.length + " attempts"
                        : ""}
                    </strong>
                    <span>{a.time || "Time not recorded"}</span>
                  </div>
                  <p>{a.message}</p>
                  <span className="dispatch-attempt-reference">
                    {a.bookingIds.join(", ") || "No collection selected"}
                  </span>
                  <details>
                    <summary>Attempt evidence</summary>
                    {attempts.map((record) => (
                      <p key={record.id}>
                        {record.id} · {record.time || "Time not recorded"} ·
                        Driver: {record.driverId || "Not selected"} · Vehicle:{" "}
                        {record.vehicleId || "Not selected"}
                      </p>
                    ))}
                  </details>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <div className="dispatch-attempt-empty">
          <span className="dispatch-empty-icon">
            <Icon name="check" />
          </span>
          <div>
            <strong>No attempts recorded</strong>
            <p>Assignment review outcomes will appear here.</p>
          </div>
        </div>
      )}
    </DispatchPanel>
  );
}
export function DispatchAssignmentHistory({
  bookingId,
}: {
  bookingId?: string;
}) {
  const { business: s } = useWorkspace(),
    rows = s.assignments
      .filter((a) => !bookingId || a.bookingIds.includes(bookingId))
      .slice()
      .reverse();
  const commonMissing =
    rows.length > 0 &&
    rows.every(
      (a) =>
        !a.previousAssignmentId &&
        !s.activity.some((event) => event.id === a.id),
    );
  return (
    <DispatchPanel
      title="Assignment history"
      icon="repeat"
      className="dispatch-history"
    >
      <p className="dispatch-panel-summary">{rows.length} records</p>
      {rows.length ? (
        <ol className="dispatch-history-list">
          {rows.map((a) => {
            const current = assignmentBookingIds(s, a),
              original = s.activity.find((e) => e.id === a.id);
            return (
              <li className="record-row dispatch-history-row" key={a.id}>
                <span className="dispatch-history-marker">
                  <Icon name="check" />
                </span>
                <div className="dispatch-history-content">
                  <div className="dispatch-history-summary">
                    <div className="dispatch-history-identity">
                      <strong>{a.id}</strong>
                      <span>
                        {s.drivers.find((d) => d.id === a.driverId)?.name} ·{" "}
                        {a.vehicleId}
                      </span>
                    </div>
                    <span className="dispatch-history-date">
                      <Icon name="calendar" />
                      {serviceDate(a.date)}
                    </span>
                    <div className="dispatch-history-members">
                      {a.bookingIds.map((id) => (
                        <Link key={id} to={"/bookings/" + id}>
                          {id}
                        </Link>
                      ))}
                    </div>
                    {current.length > 0 && (
                      <Link
                        className="dispatch-history-open"
                        to={"/routes?route=" + encodeURIComponent(routeKey(a))}
                        aria-label={"Open current route " + a.id}
                      >
                        <Icon name="arrow" />
                      </Link>
                    )}
                  </div>
                  {!commonMissing && (
                    <p className="dispatch-history-source">
                      {a.previousAssignmentId
                        ? "Reassigned from " +
                          a.previousAssignmentId +
                          " · Accepted · " +
                          a.time +
                          " · " +
                          a.actor +
                          " · " +
                          a.reason
                        : original
                          ? "Original accepted · " +
                            original.time +
                            " · " +
                            original.actor
                          : "Original accepted source; actor/time not recorded in this retained assignment."}
                    </p>
                  )}
                  {(a.previousAssignmentId ||
                    current.length !== a.bookingIds.length ||
                    current.some((id) => !a.bookingIds.includes(id))) && (
                    <p className="dispatch-history-source">
                      {current.length
                        ? "Current membership: " + current.join(", ")
                        : "Historical assignment"}
                    </p>
                  )}
                  {a.auditId && (
                    <Link
                      className="dispatch-history-audit"
                      to={"/audit?event=" + a.auditId}
                    >
                      Audit {a.auditId}
                    </Link>
                  )}
                  {!a.auditId &&
                    s.auditSnapshots.some((e) => e.id === a.id) && (
                      <Link
                        className="dispatch-history-audit"
                        to={"/audit?event=" + a.id}
                      >
                        Original assignment audit {a.id}
                      </Link>
                    )}
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="dispatch-empty-note">
          No assignment history for this record.
        </p>
      )}
      {commonMissing && (
        <p className="dispatch-history-source dispatch-history-common">
          Original accepted sources; actor/time not recorded in these retained
          assignments.
        </p>
      )}
    </DispatchPanel>
  );
}
