import { useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
  useLocation,
} from "react-router";
import {
  subscriptionLedger,
  areaLabel,
  money,
  paymentView,
  type Subscription,
  type PeopleChange,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { Button, Card } from "../components/ui";
import { PageHeading } from "../components/Layout";
import { PeopleNavigation, PeopleReview } from "../components/People";
export function Subscriptions() {
  const mock = useWorkspace(),
    s = mock.business,
    [params, setParams] = useSearchParams();
  const list = s.subscriptions.filter(
    (r) =>
      (!params.get("status") || r.status === params.get("status")) &&
      (!params.get("plan") || r.planDefinitionId === params.get("plan")) &&
      (!params.get("area") ||
        s.addresses.find((a) => a.id === r.addressId)?.areaId ===
          params.get("area")) &&
      `${r.id} ${s.customers.find((c) => c.id === r.customerId)?.name}`
        .toLowerCase()
        .includes((params.get("q") ?? "").toLowerCase()),
  );
  const filter = (k: string, v: string) => {
    const p = new URLSearchParams(params);
    if (v) p.set(k, v);
    else p.delete(k);
    setParams(p, { replace: true });
  };
  return (
    <>
      <PageHeading title="Subscriptions" />
      <PeopleNavigation />
      <div className="booking-toolbar">
        <label className="search-field">
          Search subscription or customer
          <input
            value={params.get("q") ?? ""}
            onChange={(e) => filter("q", e.target.value)}
          />
        </label>
        <label>
          Subscription status
          <select
            aria-label="Subscription status filter"
            value={params.get("status") ?? ""}
            onChange={(e) => filter("status", e.target.value)}
          >
            <option value="">All statuses</option>
            {[
              "Active sample",
              "Coverage context",
              "Draft",
              "Expired sample",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Plan
          <select
            aria-label="Subscription plan filter"
            value={params.get("plan") ?? ""}
            onChange={(e) => filter("plan", e.target.value)}
          >
            <option value="">All plans</option>
            {s.plans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Area
          <select
            aria-label="Subscription area filter"
            value={params.get("area") ?? ""}
            onChange={(e) => filter("area", e.target.value)}
          >
            <option value="">All areas</option>
            {s.areas.map((a) => (
              <option key={a.id} value={a.id}>
                {areaLabel(s, a.id)}
              </option>
            ))}
          </select>
        </label>
        <Button onClick={() => setParams({})}>Clear</Button>
        <Link className="button primary" to="/subscriptions/new">
          Create subscription draft
        </Link>
      </div>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Customer / subscription",
                "Plan / status",
                "Period / fulfilment",
                "Location",
                "Action",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((r) => {
              const l = subscriptionLedger(s, r.id);
              return (
                <tr key={r.id}>
                  <td>
                    <Link to={`/customers/${r.customerId}`}>
                      {s.customers.find((c) => c.id === r.customerId)?.name}
                    </Link>
                    <small>{r.id}</small>
                  </td>
                  <td>
                    {r.terms.planName}
                    <small>{r.status}</small>
                  </td>
                  <td>
                    {l.periods.length
                      ? `${l.fulfilled} fulfilled · ${l.reserved} reserved · ${l.available} available · ${l.unresolved} unresolved`
                      : "Draft only · no paid period"}
                    <small>
                      {r.terms.collections ?? "Unresolved"} monthly/plan
                      collection quantity
                    </small>
                  </td>
                  <td>
                    {
                      s.addresses.find((a) => a.id === r.addressId)?.location
                        .address
                    }
                  </td>
                  <td>
                    <Link to={`/subscriptions/${r.id}`}>Open {r.id}</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!list.length && <p className="state-panel">No subscriptions match.</p>}
      </div>
    </>
  );
}
export function SubscriptionDetails() {
  const { id } = useParams(),
    mock = useWorkspace(),
    [params, setParams] = useSearchParams(),
    s = mock.business,
    sub = s.subscriptions.find((r) => r.id === id),
    [editing, setEditing] = useState(false),
    [proposal, setProposal] = useState(false),
    [note, setNote] = useState(""),
    [count, setCount] = useState(4),
    [review, setReview] = useState<PeopleChange | null>(null);
  const location = useLocation();
  if (id === "new")
    return <SubscriptionEditor key="new" onClose={() => setEditing(false)} />;
  if (!sub)
    return (
      <>
        <PageHeading title="Subscription unavailable" />
        <Link to="/subscriptions">Back to subscriptions</Link>
      </>
    );
  const ledger = subscriptionLedger(s, sub.id),
    tab = params.get("tab") ?? "Entitlements";
  return (
    <>
      <PageHeading title="Subscription detail and entitlement ledger" />
      <PeopleNavigation />
      <div className="booking-toolbar">
        <Link className="button secondary" to="/subscriptions">
          Back to subscriptions
        </Link>
        <Link className="button secondary" to={`/customers/${sub.customerId}`}>
          Customer profile
        </Link>
        <Link
          className="button secondary"
          to={`/plans/${sub.planDefinitionId}`}
        >
          Original plan version
        </Link>
        {sub.status === "Draft" ? (
          <Button variant="primary" onClick={() => setEditing(true)}>
            Edit subscription draft
          </Button>
        ) : (
          <Button onClick={() => setProposal(!proposal)}>
            Review management proposal
          </Button>
        )}
      </div>
      <Card
        title={s.customers.find((c) => c.id === sub.customerId)?.name ?? sub.id}
      >
        <p>
          {sub.id} · {sub.status} · Agreed{" "}
          {sub.terms.collections ?? "unresolved"} included collections
        </p>
        <p>
          {ledger.fulfilled} fulfilled · {ledger.reserved} reserved ·{" "}
          {ledger.available} available · {ledger.unresolved} unresolved
        </p>
        <p className="small secondary">
          Fulfilled service is distinct from commercial consumption/release
          under O1. Paid coverage is distinct from completed collection and
          earned-service revenue.
        </p>
      </Card>
      <div className="tabs">
        {["Entitlements", "Paid period", "History"].map((t) => (
          <Button
            key={t}
            aria-pressed={tab === t}
            onClick={() => setParams({ tab: t })}
          >
            {t}
          </Button>
        ))}
      </div>
      {tab === "Entitlements" && (
        <>
          {ledger.periods.length ? (
            ledger.periods.map((p) => (
              <Card title={p.id} key={p.id}>
                <p>{p.label}</p>
                <p>
                  {p.terms.planName} · Exactly {p.terms.collections} collections
                  · Accepted package amount {money(p.terms.amountPesewas)} ·
                  Pricing reference {p.terms.pricingReference ?? "not loaded"}
                </p>
                <div className="table-scroll">
                  <table className="operations-table">
                    <thead>
                      <tr>
                        {[
                          "Slot / service date",
                          "Allocation / fulfilment",
                          "Booked collection",
                          "Action",
                        ].map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {ledger.entries
                        .filter((e) => e.periodId === p.id)
                        .map((e) => (
                          <tr key={e.id}>
                            <td>
                              {e.slot} · {e.date ?? "Date unresolved"}
                              <small>{e.id}</small>
                            </td>
                            <td>
                              {e.fulfilled ? "Fulfilled" : e.allocation}
                              <small>
                                Commercial disposition unresolved · O1
                              </small>
                            </td>
                            <td>
                              {e.bookingId ?? "No visit reserved"}
                              <small>
                                {e.collection ?? "No collection promised"}
                              </small>
                            </td>
                            <td>
                              {e.bookingId ? (
                                <Link
                                  to={`/bookings/${e.bookingId}`}
                                  state={{
                                    from: location.pathname + location.search,
                                    fromList: true,
                                    returnLabel: "Back to subscription",
                                  }}
                                >
                                  Open covered booking {e.bookingId}
                                </Link>
                              ) : e.date ? (
                                <Link
                                  to={`/calendar?area=${s.addresses.find((a) => a.id === sub.addressId)?.areaId}&date=${e.date}`}
                                >
                                  Inspect date availability
                                </Link>
                              ) : (
                                "Schedule policy unresolved"
                              )}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            ))
          ) : (
            <Card title="No paid period">
              <p>
                Saving a subscription draft creates no payment, entitlement or
                booking.
              </p>
            </Card>
          )}
          <Link to={`/customers/${sub.customerId}?tab=Bins`}>
            Review independent bin obligations
          </Link>
        </>
      )}
      {tab === "Paid period" && (
        <Card title="Payment and coverage">
          {ledger.periods.map((p) => {
            const payment = p.paymentId
              ? paymentView(s, p.paymentId)
              : undefined;
            return (
              <div className="record-row" key={p.id}>
                <strong>
                  {p.id} · {p.coverage}
                </strong>
                <span>
                  {payment ? (
                    <>
                      <Link to={"/payments/" + payment.id}>{payment.id}</Link> ·{" "}
                      {payment.state} · {money(payment.snapshot.amountPesewas)}
                    </>
                  ) : (
                    "Verified source coverage · receipt/amount not loaded"
                  )}
                </span>
              </div>
            );
          })}
          {s.payments
            .filter((p) => p.subscriptionId === sub.id)
            .map((p) => (
              <p key={p.id}>
                <Link to={"/payments/" + p.id}>{p.id}</Link> ·{" "}
                {paymentView(s, p.id)?.state} ·{" "}
                {money(paymentView(s, p.id)?.snapshot.amountPesewas ?? null)} ·
                No new period or entitlement created
              </p>
            ))}
          <p>
            Upfront payment is separate from earned-service revenue. O7
            recognition and O1 renewal remain unresolved.
          </p>
        </Card>
      )}
      {tab === "History" && (
        <Card title="Subscription history">
          {s.entitlementEvents
            .filter((e) => ledger.entries.some((x) => x.id === e.entitlementId))
            .map((e) => (
              <p key={e.id}>
                {e.time} · {e.entitlementId} · {e.type} · {e.source}
              </p>
            ))}
          {s.subscriptionProposals
            .filter((p) => p.subscriptionId === sub.id)
            .map((p) => (
              <p key={p.id}>
                {p.time} · Proposal only: {p.note}
              </p>
            ))}
          {s.activity
            .filter((a) => a.sourceId === sub.id)
            .map((a) => (
              <p key={a.id}>
                {a.time} · {a.event}
              </p>
            ))}
        </Card>
      )}
      {proposal && (
        <Card title="Management proposal">
          <label className="field">
            Requested included collections
            <input
              type="number"
              step="1"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            />
          </label>
          <label className="field">
            Management review note
            <textarea value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
          <p>
            No move, refund, renewal, expiry, pause or credit adjustment is
            applied by this proposal.
          </p>
          <Button
            onClick={() =>
              setReview({
                kind: "subscription-proposal",
                subscriptionId: sub.id,
                requestedCollections:
                  sub.terms.planType === "Monthly" ? count : null,
                note,
              })
            }
          >
            Review subscription proposal
          </Button>
        </Card>
      )}
      {editing && (
        <SubscriptionEditor
          key={sub.id}
          source={sub}
          onClose={() => setEditing(false)}
        />
      )}{" "}
      {review && (
        <PeopleReview
          change={review}
          onClose={() => setReview(null)}
          onSaved={() => {
            setReview(null);
            setProposal(false);
          }}
        />
      )}
    </>
  );
}
function SubscriptionEditor({
  source,
  onClose,
}: {
  source?: Subscription;
  onClose: () => void;
}) {
  const mock = useWorkspace(),
    s = mock.business,
    navigate = useNavigate(),
    [record, setRecord] = useState<Subscription>(
      () =>
        source ?? {
          id: `SUB-DRAFT-${crypto.randomUUID()}`,
          customerId: s.customers[0].id,
          addressId: s.customers[0].primaryAddressId,
          planDefinitionId: "PLAN-MONTHLY-01",
          status: "Draft",
          terms: {
            planDefinitionId: "PLAN-MONTHLY-01",
            planName: s.plans.find((p) => p.id === "PLAN-MONTHLY-01")!.name,
            planType: "Monthly",
            collections: 4,
            pricingReference: null,
            amountPesewas: null,
            weekday: 5,
            services: ["SVC-COLLECTION"],
          },
          note: "",
        },
    );
  const [reason, setReason] = useState(""),
    [review, setReview] = useState(false);
  return (
    <>
      {!source && (
        <>
          <PageHeading title="Subscription detail and entitlement ledger" />
          <PeopleNavigation />
        </>
      )}
      <Card title="Subscription draft editor">
        <label className="field">
          Subscription customer
          <select
            aria-label="Subscription customer"
            value={record.customerId}
            onChange={(e) =>
              setRecord({
                ...record,
                customerId: e.target.value,
                addressId: s.customers.find((c) => c.id === e.target.value)!
                  .primaryAddressId,
              })
            }
          >
            {s.customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} · {c.id}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Subscription service address
          <select
            aria-label="Subscription service address"
            value={record.addressId}
            onChange={(e) =>
              setRecord({ ...record, addressId: e.target.value })
            }
          >
            {s.addresses
              .filter((a) => a.customerId === record.customerId)
              .map((a) => (
                <option key={a.id} value={a.id}>
                  {a.location.address}
                </option>
              ))}
          </select>
        </label>
        <label className="field">
          Subscription plan version
          <select
            aria-label="Subscription plan version"
            value={record.planDefinitionId}
            onChange={(e) => {
              const p = s.plans.find((p) => p.id === e.target.value)!;
              setRecord({
                ...record,
                planDefinitionId: p.id,
                terms: {
                  planDefinitionId: p.id,
                  planName: p.name,
                  planType: p.type,
                  collections: p.collections,
                  pricingReference: null,
                  amountPesewas: null,
                  weekday: p.weekday,
                  services: [...p.services],
                },
              });
            }}
          >
            {s.plans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} · {p.status}
              </option>
            ))}
          </select>
        </label>
        <p>
          {record.terms.collections ?? "Unresolved"} included collections ·
          Package price/activation unresolved. No payment or period is created.
        </p>
        <label className="field">
          Subscription draft note
          <textarea
            value={record.note}
            onChange={(e) => setRecord({ ...record, note: e.target.value })}
          />
        </label>
        <label className="field">
          Subscription change reason
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </label>
        <div className="dialog-actions">
          <Button
            onClick={() => (source ? onClose() : navigate("/subscriptions"))}
          >
            Cancel subscription edit
          </Button>
          <Button variant="primary" onClick={() => setReview(true)}>
            Review subscription draft
          </Button>
        </div>
      </Card>
      {review && (
        <PeopleReview
          change={{ kind: "subscription", record, reason }}
          onClose={() => setReview(false)}
          onSaved={() => {
            onClose();
            navigate(`/subscriptions/${record.id}`);
          }}
        />
      )}
    </>
  );
}
