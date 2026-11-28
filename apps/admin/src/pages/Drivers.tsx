import { RelatedTreasury } from "./Treasury";
import {AssignmentHistory} from '../components/Routing';
import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import {
  driverWork,
  activeAssignment,
  custodyProjection,
  employeeEligible,
  binView,
  type PeopleChange,
  type DriverPeriod,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { PeopleNavigation, PeopleReview } from "../components/People";
import { PageHeading } from "../components/Layout";
import { Button, Card } from "../components/ui";
import { workspace } from "../data/fixtures";
export function Drivers() {
  const mock = useWorkspace(),
    s = mock.business,
    [params, setParams] = useSearchParams();
  const list = s.drivers.filter(
    (d) =>
      (!params.get("access") ||
        String(d.authorised) === params.get("access")) &&
      (!params.get("available") ||
        String(d.available) === params.get("available")) &&
      `${d.id} ${d.name} ${d.employeeId}`
        .toLowerCase()
        .includes((params.get("q") ?? "").toLowerCase()),
  );
  const filter = (key: string, value: string) => {
    const p = new URLSearchParams(params);
    if (value) p.set(key, value);
    else p.delete(key);
    setParams(p, { replace: true });
  };
  return (
    <>
      <PageHeading title="Drivers" />
      <PeopleNavigation />
      <div className="booking-toolbar">
        <label className="search-field">
          Search driver or employee
          <input
            value={params.get("q") ?? ""}
            onChange={(e) => filter("q", e.target.value)}
          />
        </label>
        <label>
          Operational access
          <select
            aria-label="Driver access filter"
            value={params.get("access") ?? ""}
            onChange={(e) => filter("access", e.target.value)}
          >
            <option value="">All access</option>
            <option value="true">Authorised</option>
            <option value="false">Revoked</option>
          </select>
        </label>
        <label>
          Base availability
          <select
            aria-label="Driver availability filter"
            value={params.get("available") ?? ""}
            onChange={(e) => filter("available", e.target.value)}
          >
            <option value="">All availability</option>
            <option value="true">Available fixture</option>
            <option value="false">Unavailable fixture</option>
          </select>
        </label>
        <Button onClick={() => setParams({})}>Clear</Button>
      </div>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Company driver / identity",
                "Access / base availability",
                "Assignments / handovers",
                "Action",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((d) => {
              const w = driverWork(s, d.id);
              return (
                <tr key={d.id}>
                  <td>
                    {s.persons.find((p) => p.id === d.personId)?.name}
                    <small>
                      {d.id} · {d.employeeId} · {d.personId}
                    </small>
                  </td>
                  <td>
                    {d.authorised ? "Authorised" : "Revoked"}
                    <small>
                      Employment:{" "}
                      {s.employees.find((e) => e.id === d.employeeId)?.status} ·{" "}
                      {employeeEligible(s, d.id)
                        ? "Employment eligible"
                        : "New dispatch blocked"}
                    </small>
                    <small>
                      {d.available
                        ? "Available fixture"
                        : "Unavailable fixture"}{" "}
                      ·{" "}
                      {
                        s.driverPeriods.filter(
                          (p) => p.driverId === d.id && !p.available,
                        ).length
                      }{" "}
                      dated restrictions
                    </small>
                  </td>
                  <td>
                    {w.assignments.filter((a) => activeAssignment(s, a)).length}{" "}
                    active collection assignments
                    <small>
                      {w.bins.length + w.tasks.length} outstanding physical
                      tasks
                    </small>
                  </td>
                  <td>
                    <Link to={`/drivers/${d.id}`}>Open {d.name}</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!list.length && (
          <p className="state-panel">No company drivers match.</p>
        )}
      </div>
    </>
  );
}
export function DriverDetails() {
  const { id } = useParams(),
    mock = useWorkspace(),
    s = mock.business,
    d = s.drivers.find((d) => d.id === id),
    [access, setAccess] = useState(false),
    [availability, setAvailability] = useState(false),
    [period, setPeriod] = useState<DriverPeriod | undefined>(),
    [reason, setReason] = useState(""),
    [review, setReview] = useState<PeopleChange | null>(null),
    [available, setAvailable] = useState(false),
    [date, setDate] = useState<string>(workspace.date),
    [scope, setScope] = useState<"dated" | "base">("dated"),
    [start, setStart] = useState("09:00"),
    [end, setEnd] = useState("12:00");
  if (!d)
    return (
      <>
        <PageHeading title="Driver unavailable" />
        <Link to="/drivers">Back to drivers</Link>
      </>
    );
  const person = s.persons.find((p) => p.id === d.personId),
    employee = s.employees.find((e) => e.id === d.employeeId),
    work = driverWork(s, d.id),
    physical = custodyProjection(s).filter((b) =>
      work.bins.some((x) => x.id === b.id),
    );
  const minutes = (v: string) =>
    Number(v.slice(0, 2)) * 60 + Number(v.slice(3));
  return (
    <>
      <PageHeading title="Driver profile, access and availability" />
      <RelatedTreasury employeeId={d.employeeId} driverId={d.id} />
      <AssignmentHistory driverId={d.id}/>
      <PeopleNavigation />
      <div className="booking-toolbar">
        <Link className="button secondary" to="/drivers">
          Back to drivers
        </Link>
        <Button
          onClick={() => {
            setAccess(!access);
            setAvailability(false);
            setReason("");
          }}
        >
          Review driver access
        </Button>
        <Button
          variant="primary"
          onClick={() => {
            setAvailability(!availability);
            setAccess(false);
            setPeriod(undefined);
            setReason("");
          }}
        >
          Edit driver availability
        </Button>
        <Link className="button secondary" to={`/routes?driver=${d.id}`}>
          Inspect assigned routes
        </Link>
      </div>
      <div className="details-grid">
        <Card title="Company identity">
          <p>
            <Link to={`/employees/${d.employeeId}`}>
              Open linked Employee {d.employeeId}
            </Link>
          </p>
          <h3>{person?.name}</h3>
          <p>
            {d.id} · {d.personId} · Linked employee {employee?.id}
          </p>
          <p>{person?.email}</p>
          {employee?.phone && <p>{employee.phone}</p>}
          <p>
            Employment: {employee?.status} ·{" "}
            {employeeEligible(s, d.id)
              ? "Eligible for new dispatch"
              : "New dispatch blocked; access review required"}
          </p>
          <p>
            Operational access:{" "}
            <strong>{d.authorised ? "Authorised" : "Revoked"}</strong>
          </p>
          <p>
            Base availability:{" "}
            {d.available ? "Available fixture" : "Unavailable fixture"}
          </p>
          <p>{d.notes}</p>
          <p className="small secondary">
            One person with linked Driver and Employee identities. Employee and
            payroll are separate; no salary obligation is changed here.
          </p>
        </Card>
        <Card title="Availability records">
          {s.driverPeriods
            .filter((p) => p.driverId === d.id)
            .map((p) => (
              <div className="record-row" key={p.id}>
                <strong>
                  {p.date} · {p.available ? "Available" : "Unavailable"} ·{" "}
                  {String(Math.floor(p.start / 60)).padStart(2, "0")}:
                  {String(p.start % 60).padStart(2, "0")}–
                  {String(Math.floor(p.end / 60)).padStart(2, "0")}:
                  {String(p.end % 60).padStart(2, "0")}
                </strong>
                <span>{p.reason}</span>
                <Button
                  onClick={() => {
                    setPeriod(p);
                    setAvailable(p.available);
                    setDate(p.date);
                    setStart(
                      `${String(Math.floor(p.start / 60)).padStart(2, "0")}:${String(p.start % 60).padStart(2, "0")}`,
                    );
                    setEnd(
                      `${String(Math.floor(p.end / 60)).padStart(2, "0")}:${String(p.end % 60).padStart(2, "0")}`,
                    );
                    setScope("dated");
                    setAvailability(true);
                    setAccess(false);
                  }}
                >
                  Edit availability record {p.id}
                </Button>
              </div>
            ))}
          <p className="small secondary">
            No permanent shift/working hours are inferred. Dated fixtures
            constrain new dispatch; availability cannot grant staff
            authorisation.
          </p>
        </Card>
      </div>
      {access && (
        <Card title="Access change review">
          <p>
            Proposed operational access: {d.authorised ? "Revoke" : "Authorise"}
            . Existing assignments and handovers remain for review.
          </p>
          <label className="field">
            Driver access reason
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </label>
          <Button
            onClick={() =>
              setReview({
                kind: "driver-access",
                driverId: d.id,
                authorised: !d.authorised,
                reason,
              })
            }
          >
            Review access change
          </Button>
        </Card>
      )}
      {availability && (
        <Card title="Availability editor">
          <label className="field">
            Availability scope
            <select
              aria-label="Availability scope"
              value={scope}
              onChange={(e) => setScope(e.target.value as typeof scope)}
            >
              <option value="dated">Dated synthetic window</option>
              <option value="base">Base fixture availability</option>
            </select>
          </label>
          <label className="check-line">
            <input
              type="checkbox"
              checked={available}
              onChange={(e) => setAvailable(e.target.checked)}
            />
            Available for this scope
          </label>
          {scope === "dated" && (
            <div className="form-pair">
              <label className="field">
                Availability date
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>
              <label className="field">
                Availability start
                <input
                  type="time"
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                />
              </label>
              <label className="field">
                Availability end
                <input
                  type="time"
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                />
              </label>
            </div>
          )}
          <label className="field">
            Availability change reason
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </label>
          <Button
            onClick={() =>
              setReview({
                kind: "driver-availability",
                driverId: d.id,
                available,
                date: scope === "base" ? null : date,
                start: minutes(start),
                end: minutes(end),
                periodId: period?.id ?? crypto.randomUUID(),
                reason,
              })
            }
          >
            Review availability change
          </Button>
        </Card>
      )}
      <Card title="Assigned collections and completed history">
        {work.assignments.map((a) => (
          <div className="record-row" key={a.id}>
            <strong>
              {a.id} · {a.date} ·{" "}
              <Link to={`/vehicles/${a.vehicleId}`}>
                {s.vehicles.find((v) => v.id === a.vehicleId)?.registration}
              </Link>
            </strong>
            {a.bookingIds.map((id) => (
              <span key={id}>
                <Link to={`/bookings/${id}`}>{id}</Link> ·{" "}
                {s.progress.find((p) => p.bookingId === id)?.state}
              </span>
            ))}
            <Link to={`/routes?assignment=${a.id}`}>
              Open assignment {a.id}
            </Link>
          </div>
        ))}
      </Card>
      <Card title="Outstanding physical work">
        {physical.map((b) => (
          <div className="record-row" key={b.id}>
            <strong>
              {b.binId} · {b.originalLocation}
            </strong>
            {b.temporaryId && (
              <span>
                {b.temporaryId} · {b.temporaryLocation}
              </span>
            )}
            <Link to={`/customers/${b.customerId}?tab=Bins`}>
              Open customer custody {b.binId}
            </Link>
          </div>
        ))}
        {work.tasks.map((t) => (
          <p key={t.id}>
            {t.id} · {t.type} · {t.binId} · {t.date} · {t.state}
          </p>
        ))}
        {!physical.length && !work.tasks.length && (
          <p>No outstanding physical work assigned.</p>
        )}
      </Card>
      <Card title="Company bins in physical custody">
        {s.physicalBins
          .map((a) => binView(s, a.id)!)
          .filter((a) => a.place === "Driver" && a.holderId === d.id)
          .map((a) => (
            <p key={a.id}>
              <Link to={`/bins/${a.id}`}>{a.id}</Link> · {a.stage} · {a.custody}
            </p>
          ))}
      </Card>
      <Card title="Operational and access history">
        {s.activity
          .filter(
            (a) =>
              a.sourceId === d.id ||
              a.bookingIds.some((id) =>
                work.assignments.some((x) => x.bookingIds.includes(id)),
              ),
          )
          .map((a) => (
            <p key={a.id}>
              {a.time} · {a.event}
            </p>
          ))}
        {s.tasks
          .filter((t) => t.owner === d.name && t.state === "Completed")
          .map((t) => (
            <p key={t.id}>
              {t.id} · {t.type} recorded · {t.date}
            </p>
          ))}
      </Card>
      {review && (
        <PeopleReview
          change={review}
          onClose={() => setReview(null)}
          onSaved={() => {
            setReview(null);
            setAvailability(false);
            setAccess(false);
          }}
        />
      )}
    </>
  );
}
