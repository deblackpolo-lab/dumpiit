import { useState } from "react";
import { Link } from "react-router";
import {
  peopleProblems,
  driverWork,
  type PeopleChange,
  type Outcome,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta } from "../data/commands";
import { Button, Dialog } from "./ui";
import { Feedback } from "./operations";
export function PeopleNavigation() {
  return (
    <div className="tabs" aria-label="People and subscriptions">
      {[
        ["Subscriptions", "/subscriptions"],
        ["Customers", "/customers"],
        ["Drivers", "/drivers"],
      ].map(([name, url]) => (
        <Link className="button secondary" to={url} key={url}>
          {name}
        </Link>
      ))}
    </div>
  );
}
export function PeopleReview({
  change,
  onClose,
  onSaved,
}: {
  change: PeopleChange;
  onClose: () => void;
  onSaved: () => void;
}) {
  const mock = useWorkspace(),
    [meta] = useState(() => commandMeta(mock.business.revision)),
    [result, setResult] = useState<Outcome | null>(null),
    errors = peopleProblems(mock.business, change);
  const driver =
      change.kind === "driver-access" || change.kind === "driver-availability"
        ? mock.business.drivers.find((d) => d.id === change.driverId)
        : null,
    work = driver ? driverWork(mock.business, driver.id) : null;
  return (
    <Dialog title="Review synthetic change" onClose={onClose}>
      <p>{change.kind} · Synthetic records only</p>
      {change.kind === "driver-access" && (
        <p>
          Proposed access:{" "}
          <strong>{change.authorised ? "Authorised" : "Revoked"}</strong>.
          Reason: {change.reason}
        </p>
      )}
      {change.kind === "driver-availability" && (
        <p>
          Proposed availability:{" "}
          <strong>{change.available ? "Available" : "Unavailable"}</strong> ·{" "}
          {change.date ?? "Base fixture"}
          {change.date
            ? ` · ${String(Math.floor(change.start / 60)).padStart(2, "0")}:${String(change.start % 60).padStart(2, "0")}–${String(Math.floor(change.end / 60)).padStart(2, "0")}:${String(change.end % 60).padStart(2, "0")}`
            : ""}
          . Reason: {change.reason}
        </p>
      )}
      {driver && (
        <>
          <h3>{driver.name}</h3>
          <p>
            Authorisation and availability are separate. No booking is cancelled
            or silently reassigned; employment/payroll references remain intact.
          </p>
          {work?.assignments.map((a) => (
            <p key={a.id}>
              <Link to={`/routes?assignment=${a.id}`}>{a.id}</Link> ·{" "}
              {a.bookingIds.length} retained collection records
            </p>
          ))}
          {work?.bins.map((b) => (
            <p key={b.id}>
              {b.binId} / {b.temporaryId ?? "No temporary"} · physical work
              retained
            </p>
          ))}
          {work?.tasks.map((t) => (
            <p key={t.id}>
              {t.id} · {t.type} retained
            </p>
          ))}
        </>
      )}
      {change.kind === "customer" && (
        <>
          <h3>{change.record.name}</h3>
          <p>
            {change.record.type} · {change.record.status} ·{" "}
            {change.record.email} ·{" "}
            {change.record.phone || "Phone not supplied"}
          </p>
          {change.addresses.map((a) => (
            <p key={a.id}>
              {a.label}: {a.location.address}
              {a.id === change.record.primaryAddressId ? " · Primary" : ""}
            </p>
          ))}
          <p>Reason: {change.reason}</p>
          <p>
            {change.record.id} · {change.addresses.length} service addresses.
            Existing bookings and bin obligations keep their accepted location
            snapshots.
          </p>
        </>
      )}
      {change.kind === "subscription" && (
        <p>
          Draft for{" "}
          {
            mock.business.customers.find(
              (c) => c.id === change.record.customerId,
            )?.name
          }
          . {change.record.terms.collections ?? "Unresolved"} proposed included
          collections. No paid period, payment or entitlement is created.
        </p>
      )}
      {change.kind === "subscription-proposal" && (
        <p>
          {change.subscriptionId} ·{" "}
          {change.requestedCollections ?? "Unresolved"} proposed included
          collections · {change.note}. Management proposal only. Accepted terms,
          service dates, entitlements and payments are unchanged.
        </p>
      )}
      {change.kind === "custody" && (
        <p>
          {change.stage}:{" "}
          {mock.business.bins.find((b) => b.id === change.obligationId)?.binId}.
          Temporary retrieval and its included rubbish remain independent; no
          collection charge or entitlement debit is created.
        </p>
      )}
      {errors.length > 0 && (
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
            const outcome = mock.execute({
              ...meta,
              type: "people",
              change,
              reviewed: true,
            });
            setResult(outcome);
            if (outcome.ok) onSaved();
          }}
        >
          Confirm synthetic change
        </Button>
      </div>
    </Dialog>
  );
}
