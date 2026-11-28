import { RelatedTreasury } from "./Treasury";
import { RelatedPurchasing } from "./Purchasing";
import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import {
  defaultEmployment,
  employeeEligible,
  driverWork,
  type EmployeeReference,
  type Person,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { PageHeading } from "../components/Layout";
import { Button, Card, Dialog } from "../components/ui";
import { ResourceNavigation, WorkforceReview } from "../components/Workforce";
export function Employees() {
  const mock = useWorkspace(),
    s = mock.business,
    [params, setParams] = useSearchParams(),
    pay = mock.actor.permissions.includes("pay-read"),
    write = mock.actor.permissions.includes("personnel-write");
  const list = s.employees.filter((e) => {
    const p = s.persons.find((p) => p.id === e.personId);
    return (
      (!params.get("status") || e.status === params.get("status")) &&
      `${e.id} ${p?.name} ${e.jobTitle} ${e.department}`
        .toLowerCase()
        .includes((params.get("q") ?? "").toLowerCase())
    );
  });
  function filter(k: string, v: string) {
    const p = new URLSearchParams(params);
    if (v) p.set(k, v);
    else p.delete(k);
    setParams(p, { replace: true });
  }
  return (
    <>
      <PageHeading title="Employees" />
      <ResourceNavigation />
      <div className="booking-toolbar">
        <label className="search-field">
          Search employee, job or department
          <input
            value={params.get("q") ?? ""}
            onChange={(e) => filter("q", e.target.value)}
          />
        </label>
        <label>
          Employment status
          <select
            aria-label="Employment status filter"
            value={params.get("status") ?? ""}
            onChange={(e) => filter("status", e.target.value)}
          >
            <option value="">All employees</option>
            {["Active sample", "Inactive sample", "Left sample"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <Button onClick={() => setParams({})}>Clear</Button>
        {write && (
          <Link className="button primary" to="/employees/new">
            Create synthetic employee
          </Link>
        )}
      </div>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Employee / identity",
                "Job / team / pay records",
                "Work location",
                "Employment / Driver access",
                "Action",
              ].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((e) => {
              const p = s.persons.find((p) => p.id === e.personId),
                d = s.drivers.find((d) => d.employeeId === e.id);
              return (
                <tr key={e.id}>
                  <td>
                    <Link to={`/employees/${e.id}`}>{p?.name}</Link>
                    <small>
                      {e.id} · {p?.id}
                    </small>
                  </td>
                  <td>
                    {e.jobTitle}
                    <small>
                      {e.department} ·{" "}
                      {pay
                        ? s.payReferences.some((p) => p.employeeId === e.id)
                          ? "Pay source on file"
                          : "Pay not loaded"
                        : "Pay restricted"}
                    </small>
                  </td>
                  <td>{e.workLocation}</td>
                  <td>
                    {e.status}
                    <small>
                      {d
                        ? `${d.id} · ${d.authorised ? "Authorised" : "Revoked"} · ${employeeEligible(s, d.id) ? "Employment eligible" : "New dispatch blocked"}`
                        : "No Driver account or application grant"}
                    </small>
                  </td>
                  <td>
                    <Link to={`/employees/${e.id}`}>Open {e.id}</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!list.length && <p className="state-panel">No employees match.</p>}
      </div>
    </>
  );
}
export function EmployeeDetails() {
  const { id } = useParams(),
    mock = useWorkspace(),
    s = mock.business,
    record = s.employees.find((e) => e.id === id),
    [editing, setEditing] = useState(false),
    [params, setParams] = useSearchParams(),
    [paySource, setPaySource] = useState<string | null>(null);
  const read = mock.actor.permissions.includes("personnel-read"),
    pay = mock.actor.permissions.includes("pay-read");
  if (!read)
    return (
      <>
        <PageHeading title="Employee profile and pay history" />
        <ResourceNavigation />
        <p role="alert">Personnel details restricted by this mock session.</p>
      </>
    );
  if (id === "new") return <EmployeeEditor onClose={() => setEditing(false)} />;
  if (!record)
    return (
      <>
        <PageHeading title="Employee unavailable" />
        <Link to="/employees">Back to employees</Link>
      </>
    );
  const person = s.persons.find((p) => p.id === record.personId)!,
    d = s.drivers.find((d) => d.employeeId === record.id),
    w = d ? driverWork(s, d.id) : null,
    tab = params.get("tab") ?? "Employment",
    refs = s.payReferences.filter((p) => p.employeeId === record.id),
    source = refs.find((p) => p.id === paySource);
  return (
    <>
      <PageHeading title="Employee profile and pay history" />
      <ResourceNavigation />
      <div className="booking-toolbar">
        <Link className="button secondary" to="/employees">
          Back to employees
        </Link>
        {mock.actor.permissions.includes("personnel-write") && (
          <Button variant="primary" onClick={() => setEditing(!editing)}>
            Edit employee / status
          </Button>
        )}
        {d && (
          <Link className="button secondary" to={`/drivers/${d.id}`}>
            Open linked Driver {d.id}
          </Link>
        )}
      </div>
      <h2>
        {person.name} · {record.id}
      </h2>
      <p>
        {record.status} · {person.id}
      </p>
      <div className="tabs">
        {["Employment", "Pay history", "History"].map((t) => (
          <Button
            key={t}
            aria-pressed={tab === t}
            onClick={() => setParams({ tab: t })}
          >
            {t}
          </Button>
        ))}
      </div>
      {tab === "Employment" && (
        <>
          <div className="details-grid">
            <Card title="Employee information">
              <p>{person.email}</p>
              <p>{record.phone || "Phone not configured"}</p>
              <p>
                {record.jobTitle} · {record.department}
              </p>
              <p>Start date: {record.startDate ?? "Not configured"}</p>
              <p>{record.notes}</p>
            </Card>
            <Card title="Work and application access">
              <p>{record.workLocation}</p>
              <p>
                {d
                  ? `${d.id} · ${d.authorised ? "Authorised" : "Revoked"}`
                  : "No Driver account or application grant"}
              </p>
              <p>
                {d && !employeeEligible(s, d.id)
                  ? "Employment not active: new dispatch blocked. Explicit access requires review."
                  : "Employment does not create application permissions."}
              </p>
              {d && <Link to={`/drivers/${d.id}`}>Review Driver access</Link>}
            </Card>
          </div>
          {w && (
            <Card title="Related operational work">
              {w.assignments.map((a) => (
                <div className="record-row" key={a.id}>
                  <Link to={`/routes?assignment=${a.id}`}>
                    {a.id} · {a.date}
                  </Link>
                  <Link to={`/vehicles/${a.vehicleId}`}>
                    Vehicle{" "}
                    {s.vehicles.find((v) => v.id === a.vehicleId)?.registration}
                  </Link>
                  <span>{a.bookingIds.join(", ")}</span>
                </div>
              ))}
              {w.bins.map((b) => (
                <p key={b.id}>
                  {b.binId} · original/temporary obligations retained
                </p>
              ))}
              {w.tasks.map((t) => (
                <p key={t.id}>
                  {t.id} · {t.state}
                </p>
              ))}
            </Card>
          )}
        </>
      )}
      {tab === "Pay history" &&
        (pay ? (
          <Card title="Read-only pay source references">
            {refs.length ? (
              refs.map((p) => (
                <div className="record-row" key={p.id}>
                  <strong>
                    {p.period} · {p.status}
                  </strong>
                  <span>
                    Amount not loaded · No balance or new payment inferred
                  </span>
                  <Button onClick={() => setPaySource(p.id)}>
                    View pay source {p.id}
                  </Button>
                </div>
              ))
            ) : (
              <p>Pay records not configured for this employee.</p>
            )}
            <p>
              Payroll reference: {record.payrollReference ?? "Not configured"}.
              Advances/balances not loaded. Payroll calculations, payments and
              adjustments remain A46–A48.
            </p>
          </Card>
        ) : (
          <div role="alert">
            Pay details restricted. Operational access does not grant payroll
            access.
          </div>
        ))}
      <RelatedPurchasing employeeId={record.id} />
      <RelatedTreasury employeeId={record.id} />
      {tab === "History" && (
        <Card title="Employment and activity history">
          {s.activity
            .filter(
              (a) =>
                a.sourceId === record.id ||
                (d && a.sourceId === d.id) ||
                a.bookingIds.some((id) =>
                  w?.assignments.some((a) => a.bookingIds.includes(id)),
                ),
            )
            .map((a) => (
              <p key={a.id}>
                {a.time} · {a.actor} · {a.event}
              </p>
            ))}
          <p>
            {record.startDate
              ? `${record.startDate} · B05 synthetic start-date reference`
              : "Earlier employment history not loaded."}
          </p>
        </Card>
      )}
      {editing && (
        <EmployeeEditor
          key={record.id}
          employee={record}
          onClose={() => setEditing(false)}
        />
      )}
      {source && pay && (
        <Dialog title="Pay source reference" onClose={() => setPaySource(null)}>
          <p>
            {source.id} · {source.period} · {source.status}
          </p>
          <p>{source.source}</p>
          <p>
            Amount and paid allocation not loaded. This read-only fixture does
            not record salary payment or deduction.
          </p>
        </Dialog>
      )}
    </>
  );
}
function EmployeeEditor({
  employee,
  onClose,
}: {
  employee?: EmployeeReference;
  onClose: () => void;
}) {
  const mock = useWorkspace(),
    navigate = useNavigate(),
    [person, setPerson] = useState<Person>(() =>
      employee
        ? mock.business.persons.find((p) => p.id === employee.personId)!
        : { id: `PERSON-DEMO-${crypto.randomUUID()}`, name: "", email: "" },
    ),
    [record, setRecord] = useState<EmployeeReference>(
      () =>
        employee ?? {
          ...defaultEmployment(""),
          id: `EMP-DEMO-${crypto.randomUUID()}`,
          personId: person.id,
          status: "Active sample",
          payrollReference: null,
        },
    ),
    [reason, setReason] = useState(""),
    [review, setReview] = useState(false);
  const patch = (v: Partial<EmployeeReference>) =>
    setRecord({ ...record, ...v });
  return (
    <>
      {!employee && (
        <>
          <PageHeading title="Employee profile and pay history" />
          <ResourceNavigation />
        </>
      )}
      <Card title={employee ? "Employee editor" : "Create synthetic employee"}>
        <div className="form-pair">
          <label className="field">
            Employee name
            <input
              value={person.name}
              onChange={(e) => setPerson({ ...person, name: e.target.value })}
            />
          </label>
          <label className="field">
            Employee email
            <input
              type="email"
              value={person.email}
              onChange={(e) => setPerson({ ...person, email: e.target.value })}
            />
          </label>
          <label className="field">
            Employee phone
            <input
              value={record.phone}
              onChange={(e) => patch({ phone: e.target.value })}
            />
          </label>
          <label className="field">
            Job title
            <input
              value={record.jobTitle}
              onChange={(e) => patch({ jobTitle: e.target.value })}
            />
          </label>
          <label className="field">
            Department
            <input
              value={record.department}
              onChange={(e) => patch({ department: e.target.value })}
            />
          </label>
          <label className="field">
            Work location
            <input
              value={record.workLocation}
              onChange={(e) => patch({ workLocation: e.target.value })}
            />
          </label>
          <label className="field">
            Employment start date
            <input
              type="date"
              value={record.startDate ?? ""}
              onChange={(e) => patch({ startDate: e.target.value || null })}
            />
          </label>
          <label className="field">
            Employee status
            <select
              aria-label="Employee status"
              value={record.status}
              onChange={(e) =>
                patch({ status: e.target.value as EmployeeReference["status"] })
              }
            >
              {["Active sample", "Inactive sample", "Left sample"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="field">
          Employee notes
          <textarea
            value={record.notes}
            onChange={(e) => patch({ notes: e.target.value })}
          />
        </label>
        <label className="field">
          Employee change reason
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </label>
        <div className="dialog-actions">
          <Button
            onClick={() => (employee ? onClose() : navigate("/employees"))}
          >
            Cancel employee edit
          </Button>
          <Button variant="primary" onClick={() => setReview(true)}>
            Review employee change
          </Button>
        </div>
      </Card>
      {review && (
        <WorkforceReview
          change={{ kind: "employee", record, person, reason }}
          onClose={() => setReview(false)}
          onSaved={() => {
            onClose();
            navigate(`/employees/${record.id}`);
          }}
        />
      )}
    </>
  );
}
