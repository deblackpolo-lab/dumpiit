import { SupportCustomerLinks } from "./Support";
import { useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
  useLocation,
} from "react-router";
import {
  areaLabel,
  money,
  custodyProjection,
  binView,
  paymentView,
  type Customer,
  type ServiceAddress,
  type PeopleChange,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { Button, Card } from "../components/ui";
import { PageHeading } from "../components/Layout";
import { PeopleNavigation, PeopleReview } from "../components/People";

export function Customers() {
  const { business, records } = useWorkspace(),
    [params, setParams] = useSearchParams();
  const list = business.customers.filter(
    (c) =>
      (!params.get("type") || c.type === params.get("type")) &&
      (!params.get("status") || c.status === params.get("status")) &&
      `${c.name} ${c.id} ${c.email}`
        .toLowerCase()
        .includes((params.get("q") ?? "").toLowerCase()),
  );
  function filter(k: string, v: string) {
    const p = new URLSearchParams(params);
    if (v) p.set(k, v);
    else p.delete(k);
    setParams(p, { replace: true });
  }
  return (
    <>
      <PageHeading title="Customer and business accounts" />
      <PeopleNavigation />
      <div className="booking-toolbar">
        <label className="search-field">
          Search accounts
          <input
            value={params.get("q") ?? ""}
            onChange={(e) => filter("q", e.target.value)}
          />
        </label>
        <label>
          Account type
          <select
            aria-label="Account type filter"
            value={params.get("type") ?? ""}
            onChange={(e) => filter("type", e.target.value)}
          >
            <option value="">All types</option>
            <option>Household</option>
            <option>Business</option>
          </select>
        </label>
        <label>
          Status
          <select
            aria-label="Account status filter"
            value={params.get("status") ?? ""}
            onChange={(e) => filter("status", e.target.value)}
          >
            <option value="">All statuses</option>
            <option>Active sample</option>
            <option>Inactive sample</option>
          </select>
        </label>
        <Button onClick={() => setParams({})}>Clear</Button>
        <Link className="button primary" to="/customers/new">
          Create synthetic account
        </Link>
      </div>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Account / identity",
                "Contact",
                "Locations / status",
                "Linked work",
                "Action",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((c) => (
              <tr key={c.id}>
                <td>
                  {c.name}
                  <small>
                    {c.id} · {c.type}
                  </small>
                </td>
                <td>
                  {c.email}
                  <small>{c.phone || "Phone not recorded"}</small>
                </td>
                <td>
                  {
                    business.addresses.filter((a) => a.customerId === c.id)
                      .length
                  }{" "}
                  locations<small>{c.status}</small>
                </td>
                <td>
                  {
                    records.filter(
                      (b) =>
                        business.bookings.find((r) => r.id === b.id)
                          ?.customerId === c.id,
                    ).length
                  }{" "}
                  bookings
                  <small>
                    {
                      business.physicalBins
                        .map((a) => binView(business, a.id)!)
                        .filter((a) => a.customerId === c.id).length
                    }{" "}
                    company bin allocations
                  </small>
                  <small>
                    {
                      business.subscriptions.filter(
                        (s) => s.customerId === c.id,
                      ).length
                    }{" "}
                    subscription records
                  </small>
                </td>
                <td>
                  <Link to={`/customers/${c.id}`}>Open {c.name}</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!list.length && <p className="state-panel">No accounts match.</p>}
      </div>
    </>
  );
}
export function CustomerDetails() {
  const { id } = useParams(),
    mock = useWorkspace(),
    c = mock.business.customers.find((c) => c.id === id),
    [params, setParams] = useSearchParams(),
    [editing, setEditing] = useState(id === "new");
  const location = useLocation();
  if (id === "new")
    return <CustomerEditor key="new" onClose={() => setEditing(false)} />;
  if (!c)
    return (
      <>
        <PageHeading title="Customer unavailable" />
        <Link to="/customers">Back to accounts</Link>
      </>
    );
  const tab = params.get("tab") ?? "Overview",
    bookings = mock.records.filter(
      (b) =>
        mock.business.bookings.find((r) => r.id === b.id)?.customerId === c.id,
    ),
    subs = mock.business.subscriptions.filter((s) => s.customerId === c.id),
    bins = custodyProjection(mock.business, c.id),
    payments = mock.business.financialPayments
      .filter((p) => p.customerId === c.id)
      .map((p) => paymentView(mock.business, p.id)!);
  return (
    <>
      <PageHeading title="Customer account details" />
      <PeopleNavigation />
      <div className="booking-toolbar">
        <Link className="button secondary" to="/customers">
          Back to accounts
        </Link>
        <Button variant="primary" onClick={() => setEditing(true)}>
          Edit account / addresses
        </Button>
        <Link
          className="button secondary"
          to={`/attention?q=${encodeURIComponent(c.name)}`}
        >
          Review related issues
        </Link>
      </div>
      <h2>
        {c.name} · {c.type}
      </h2>
      <p>
        {c.id} · {c.status} · Verification simulated
      </p>
      <div className="tabs">
        {[
          "Overview",
          "Locations",
          "Bookings",
          "Plans",
          "Bins",
          "Payments",
          "History",
        ].map((t) => (
          <Button
            key={t}
            aria-pressed={tab === t}
            onClick={() => setParams({ tab: t })}
          >
            {t}
          </Button>
        ))}
      </div>
      {tab === "Overview" && <SupportCustomerLinks customerId={c.id} />}
      {(tab === "Overview" || tab === "Locations") && (
        <div className="details-grid">
          <Card title="Account and contact">
            <p>{c.email}</p>
            <p>{c.phone || "Phone not recorded"}</p>
            <p>{c.notes}</p>
            <p>No staff privileges are granted by this account.</p>
          </Card>
          <Card title="Service addresses">
            {mock.business.addresses
              .filter((a) => a.customerId === c.id)
              .map((a) => (
                <div className="record-row" key={a.id}>
                  <strong>
                    {a.label}
                    {a.id === c.primaryAddressId ? " · Primary" : ""}
                  </strong>
                  <span>
                    {a.location.address} · {areaLabel(mock.business, a.areaId)}
                  </span>
                  <span>{a.location.instructions}</span>
                </div>
              ))}
            <p className="small secondary">
              Accepted booking and handover addresses retain their snapshots.
            </p>
          </Card>
        </div>
      )}
      {tab === "Bookings" && (
        <Card title="Booking history">
          {bookings.length ? (
            bookings.map((b) => (
              <div className="record-row" key={b.id}>
                <Link
                  to={`/bookings/${b.id}`}
                  state={{
                    from: location.pathname + location.search,
                    fromList: true,
                    returnLabel: "Back to customer",
                  }}
                >
                  {b.id} · {b.customer}
                </Link>
                <span>
                  {b.date} · {b.collection} · {b.arrangement}
                </span>
                <span>
                  {b.location.address} ·{" "}
                  {b.charges.length
                    ? money(b.charges.reduce((n, x) => n + x.pesewas, 0))
                    : b.payment === "Covered"
                      ? "Included · no new charge"
                      : "Amount not recorded"}
                </span>
              </div>
            ))
          ) : (
            <p>No bookings.</p>
          )}
        </Card>
      )}
      {(tab === "Overview" || tab === "Plans") && (
        <Card title="Subscriptions">
          {subs.length ? (
            subs.map((s) => (
              <p key={s.id}>
                <Link to={`/subscriptions/${s.id}`}>{s.id}</Link> · {s.status} ·{" "}
                {s.terms.collections ?? "Unresolved"} included collections
              </p>
            ))
          ) : (
            <p>
              No subscription. Existing pay-as-you-go work and bin obligations
              remain.
            </p>
          )}
        </Card>
      )}
      {(tab === "Overview" || tab === "Bins") && (
        <Card title="Company-owned bin custody">
          {bins.length ? (
            bins.map((b) => (
              <div className="record-row" key={b.id}>
                <strong>
                  {b.binId} · {b.originalLocation}
                </strong>
                <span>
                  Washing: {b.washing} · Original return{" "}
                  {b.originalReturned ? "fulfilled" : "owed"} · {b.due}
                </span>
                {b.temporaryId && (
                  <span>
                    {b.temporaryId} · {b.temporaryLocation}
                  </span>
                )}
                <span>
                  Accepted location:{" "}
                  {b.locationSnapshot?.address ?? c.location.address}
                </span>
                <Link className="button secondary" to={`/returns/${b.id}`}>
                  Open physical return workflow
                </Link>
                <Link to="/routes?view=bins">
                  Inspect shared operational bin records
                </Link>
              </div>
            ))
          ) : (
            <p>No bin obligations.</p>
          )}
          <p className="small secondary">
            Physical handovers use the shared bin workflow. The same original,
            replacement and included rubbish are tracked separately.
          </p>
        </Card>
      )}
      {(tab === "Overview" || tab === "Bins") &&
        mock.business.physicalBins
          .map((a) => binView(mock.business, a.id)!)
          .some(
            (a) =>
              a.customerId === c.id &&
              !bins.some((b) => b.binId === a.id || b.temporaryId === a.id),
          ) && (
          <Card title="Other company bin allocations">
            {mock.business.physicalBins
              .map((a) => binView(mock.business, a.id)!)
              .filter(
                (a) =>
                  a.customerId === c.id &&
                  !bins.some((b) => b.binId === a.id || b.temporaryId === a.id),
              )
              .map((a) => (
                <div className="record-row" key={a.id}>
                  <Link to={`/bins/${a.id}`}>{a.id}</Link>
                  <span>
                    {a.custody} · {a.stage} · Company-owned
                  </span>
                </div>
              ))}
          </Card>
        )}
      {tab === "Payments" && (
        <Card title="Payment records">
          {payments.length ? (
            payments.map((p) => (
              <p key={p.id}>
                <Link to={"/payments/" + p.id}>{p.id}</Link> · {p.state} ·{" "}
                {money(p.snapshot.amountPesewas)} · Confirmed refunds{" "}
                {money(p.refunded)} · Retained {money(p.retained)} · {p.scope}
                {p.periodId
                  ? " · Upfront coverage; earned-service accounting unresolved"
                  : ""}
              </p>
            ))
          ) : (
            <p>No payment record loaded.</p>
          )}
        </Card>
      )}
      {tab === "History" && (
        <Card title="Account and service history">
          {mock.business.activity
            .filter(
              (a) =>
                a.sourceId === c.id ||
                a.bookingIds.some((id) => bookings.some((b) => b.id === id)),
            )
            .map((a) => (
              <p key={a.id}>
                {a.time} · {a.event}
              </p>
            ))}
          {mock.business.custodyEvents
            .filter((e) => bins.some((b) => b.id === e.obligationId))
            .map((e) => (
              <p key={e.id}>
                {e.time} · {e.binId} · {e.stage} · {e.note}
              </p>
            ))}
        </Card>
      )}
      {editing && (
        <CustomerEditor
          key={c.id}
          customer={c}
          onClose={() => setEditing(false)}
        />
      )}{" "}
    </>
  );
}
function CustomerEditor({
  customer,
  onClose,
}: {
  customer?: Customer;
  onClose: () => void;
}) {
  const mock = useWorkspace(),
    navigate = useNavigate();
  const [record, setRecord] = useState<Customer>(
    () =>
      customer ?? {
        id: `CUS-DEMO-${crypto.randomUUID()}`,
        name: "",
        type: "Household",
        email: "",
        phone: "",
        status: "Active sample",
        primaryAddressId: "",
        notes: "Synthetic account only",
        areaId: "SUB-BA01",
        location: { address: "", community: "Spintex", subarea: "Baatsona" },
      },
  );
  const [addresses, setAddresses] = useState<ServiceAddress[]>(() =>
    customer
      ? mock.business.addresses.filter((a) => a.customerId === customer.id)
      : [
          {
            id: `ADDR-DEMO-${crypto.randomUUID()}`,
            customerId: record.id,
            label: "Primary service location",
            areaId: "SUB-BA01",
            location: {
              address: "",
              community: "Spintex",
              subarea: "Baatsona",
            },
          },
        ],
  );
  const [reason, setReason] = useState(""),
    [review, setReview] = useState(false),
    r = {
      ...record,
      primaryAddressId: record.primaryAddressId || addresses[0]?.id,
    };
  const patch = (v: Partial<Customer>) => setRecord({ ...record, ...v });
  const change: PeopleChange = {
    kind: "customer",
    record: r,
    addresses,
    reason,
  };
  const editor = (
    <>
      <h2>
        {customer ? "Edit account and addresses" : "Create synthetic account"}
      </h2>
      <label className="field">
        Customer name
        <input
          value={record.name}
          maxLength={120}
          onChange={(e) => patch({ name: e.target.value })}
        />
      </label>
      <label className="field">
        Customer email
        <input
          type="email"
          value={record.email}
          onChange={(e) => patch({ email: e.target.value })}
        />
      </label>
      <label className="field">
        Customer phone
        <input
          value={record.phone}
          onChange={(e) => patch({ phone: e.target.value })}
        />
      </label>
      <label className="field">
        Customer account type
        <select
          aria-label="Customer account type"
          value={record.type}
          onChange={(e) => patch({ type: e.target.value as Customer["type"] })}
        >
          <option>Household</option>
          <option>Business</option>
        </select>
      </label>
      <label className="field">
        Customer account status
        <select
          aria-label="Customer account status"
          value={record.status}
          onChange={(e) =>
            patch({ status: e.target.value as Customer["status"] })
          }
        >
          <option>Active sample</option>
          <option>Inactive sample</option>
        </select>
      </label>
      <h3>Service addresses</h3>
      {addresses.map((a, i) => (
        <fieldset key={a.id}>
          <legend>Address {i + 1}</legend>
          <label className="field">
            {`Address ${i + 1} label`}
            <input
              value={a.label}
              onChange={(e) =>
                setAddresses(
                  addresses.map((x) =>
                    x.id === a.id ? { ...x, label: e.target.value } : x,
                  ),
                )
              }
            />
          </label>
          <label className="field">
            {`Address ${i + 1} text`}
            <input
              value={a.location.address}
              onChange={(e) =>
                setAddresses(
                  addresses.map((x) =>
                    x.id === a.id
                      ? {
                          ...x,
                          location: { ...x.location, address: e.target.value },
                        }
                      : x,
                  ),
                )
              }
            />
          </label>
          <label className="field">
            {`Address ${i + 1} area`}
            <select
              aria-label={`Address ${i + 1} area`}
              value={a.areaId}
              onChange={(e) => {
                const area = mock.business.areas.find(
                  (a) => a.id === e.target.value,
                )!;
                setAddresses(
                  addresses.map((x) =>
                    x.id === a.id
                      ? {
                          ...x,
                          areaId: area.id,
                          location: {
                            ...x.location,
                            community: mock.business.communities.find(
                              (c) => c.id === area.communityId,
                            )!.name,
                            subarea: area.name,
                          },
                        }
                      : x,
                  ),
                );
              }}
            >
              {mock.business.areas.map((a) => (
                <option key={a.id} value={a.id}>
                  {areaLabel(mock.business, a.id)}
                </option>
              ))}
            </select>
          </label>
          <label className="check-line">
            <input
              type="radio"
              name="primary-address"
              checked={r.primaryAddressId === a.id}
              onChange={() => patch({ primaryAddressId: a.id })}
            />
            Primary address {i + 1}
          </label>
        </fieldset>
      ))}
      <Button
        onClick={() =>
          setAddresses([
            ...addresses,
            {
              id: `ADDR-DEMO-${crypto.randomUUID()}`,
              customerId: record.id,
              label: "Additional service location",
              areaId: "SUB-BA01",
              location: {
                address: "",
                community: "Spintex",
                subarea: "Baatsona",
              },
            },
          ])
        }
      >
        Add service address
      </Button>
      <label className="field">
        Profile change reason
        <textarea value={reason} onChange={(e) => setReason(e.target.value)} />
      </label>
      <div className="dialog-actions">
        <Button onClick={() => (customer ? onClose() : navigate("/customers"))}>
          Cancel account edit
        </Button>
        <Button variant="primary" onClick={() => setReview(true)}>
          Review account changes
        </Button>
      </div>
    </>
  );
  return (
    <>
      {!customer && (
        <>
          <PageHeading title="Customer account details" />
          <PeopleNavigation />
        </>
      )}
      <Card title="Synthetic profile editor">{editor}</Card>
      {review && (
        <PeopleReview
          change={change}
          onClose={() => setReview(false)}
          onSaved={() => {
            onClose();
            navigate(`/customers/${record.id}`);
          }}
        />
      )}
    </>
  );
}
