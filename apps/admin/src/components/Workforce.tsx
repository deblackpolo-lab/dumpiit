import { useState } from "react";
import { Link } from "react-router";
import {
  workforceProblems,
  workforceSource,
  vehicleWork,
  driverWork,
  type WorkforceChange,
  type Outcome,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta } from "../data/commands";
import { Button, Dialog } from "./ui";
import { Feedback } from "./operations";
const clockLabel = (n: number) =>
  `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
export function ResourceNavigation() {
  return (
    <div className="tabs" aria-label="People and fleet">
      {[
        ["Employees", "/employees"],
        ["Vehicles", "/vehicles"],
        ["Drivers", "/drivers"],
      ].map(([n, p]) => (
        <Link key={p} className="button secondary" to={p}>
          {n}
        </Link>
      ))}
    </div>
  );
}
export function WorkforceReview({
  change,
  onClose,
  onSaved,
}: {
  change: WorkforceChange;
  onClose: () => void;
  onSaved: () => void;
}) {
  const mock = useWorkspace(),
    s = mock.business,
    [meta] = useState(() => commandMeta(s.revision)),
    [result, setResult] = useState<Outcome | null>(null),
    errors = workforceProblems(s, change),
    source = workforceSource(s, change),
    v = s.vehicles.find((v) => v.id === source),
    d =
      change.kind === "employee"
        ? s.drivers.find((d) => d.employeeId === source)
        : null,
    w = v ? vehicleWork(s, v.id) : null,
    dw = d ? driverWork(s, d.id) : null;
  return (
    <Dialog title="Review personnel or fleet change" onClose={onClose}>
      <h3>
        {change.kind} · {source}
      </h3>
      {change.kind === "employee" && (
        <>
          <p>
            {change.person.name} · {change.person.email} ·{" "}
            {change.record.phone || "Phone not loaded"}
          </p>
          <p>
            {change.record.jobTitle} · {change.record.department} ·{" "}
            {change.record.workLocation} · {change.record.status}
          </p>
          <p>
            Start: {change.record.startDate ?? "Unconfigured"} · {change.reason}
          </p>
          <p>
            Application grants and pay sources are separate. Inactive/left
            employment blocks new dispatch; Driver authorisation and existing
            work remain for explicit review.
          </p>
        </>
      )}
      {change.kind === "vehicle" && (
        <>
          <p>
            {change.record.registration} · {change.record.name} ·{" "}
            {change.record.category ?? "Category unconfigured"}
          </p>
          <p>
            Odometer: {change.record.odometerKm ?? "Unconfigured"} ·{" "}
            {change.reason}
          </p>
          <p>
            Fuel eligibility, physical capacity and existing assignments are
            unchanged.
          </p>
        </>
      )}
      {change.kind === "maintenance" && (
        <p>
          {change.record.date} · {change.record.description} · Planned:{" "}
          {change.record.plannedDate ?? "Not set"} · Odometer:{" "}
          {change.record.odometerKm ?? "Not loaded"} · {change.reason}
        </p>
      )}
      {change.kind === "restriction" && (
        <p>
          {change.record.status} ·{" "}
          {change.record.date ?? "All dates until reviewed recovery"} ·{" "}
          {change.record.date
            ? `${clockLabel(change.record.start)}–${clockLabel(change.record.end)}`
            : ""}{" "}
          · Issue: {change.record.maintenanceId ?? "Not linked"} ·{" "}
          {change.record.reason}
        </p>
      )}
      {change.kind === "maintenance-complete" && (
        <p>
          {change.maintenanceId} · {change.date} · {change.note}. Customer
          bookings and restrictions are not completed by this event.
        </p>
      )}
      {change.kind === "restriction-end" && (
        <p>
          {change.restrictionId} · {change.reason}. Restore only the recorded
          previous readiness; unconfigured compatibility stays unconfigured.
        </p>
      )}
      {(w || dw) && (
        <>
          <h3>Recorded work retained</h3>
          {(w?.assignments ?? dw?.assignments ?? []).map((a) => (
            <p key={a.id}>
              <Link to={`/routes?assignment=${a.id}`}>{a.id}</Link> · {a.date} ·{" "}
              {clockLabel(a.start)}–{clockLabel(a.end)} ·{" "}
              {a.bookingIds
                .map(
                  (id) =>
                    `${id}: ${s.progress.find((p) => p.bookingId === id)?.state}`,
                )
                .join(", ")}
            </p>
          ))}
          {(w?.physical ?? dw?.bins ?? []).map((b) => (
            <p key={b.id}>
              {b.id} · {b.binId} / {b.temporaryId ?? "No temporary"} ·
              return/retrieval outcomes retained
            </p>
          ))}
          {(w?.tasks ?? dw?.tasks ?? []).map((t) => (
            <p key={t.id}>
              {t.id} · {t.date} · {t.state}
            </p>
          ))}
          <p>
            No cancellation, reassignment, booking completion, payment, fuel
            consumption or payroll deduction is created.
          </p>
        </>
      )}
      {!!errors.length && (
        <div role="alert">
          <ul>
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      )}
      <Feedback result={result} />
      <div className="dialog-actions">
        <Button onClick={onClose}>Back to edit</Button>
        <Button
          variant="primary"
          disabled={!!errors.length}
          onClick={() => {
            const out = mock.execute({
              ...meta,
              type: "workforce",
              change,
              reviewed: true,
            });
            setResult(out);
            if (out.ok) onSaved();
          }}
        >
          Confirm reviewed change
        </Button>
      </div>
    </Dialog>
  );
}
