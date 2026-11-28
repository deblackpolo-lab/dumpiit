import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import {
  areaLabel,
  configAt,
  fourDateProposal,
  weekdayNames,
  type PlanDefinition,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { useCommerceDraft } from "../data/commerceDraft";
import { PageHeading } from "../components/Layout";
import { Button, Card } from "../components/ui";
import {
  CommerceNavigation,
  CommerceReview,
  PolicyReview,
} from "../components/Commerce";
export function Plans() {
  const { business, records } = useWorkspace();
  return (
    <>
      <PageHeading title="Plan definitions" />
      <CommerceNavigation />
      <Link className="button primary" to="/plans/new">
        Create plan draft
      </Link>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Plan / reference",
                "Type / status",
                "Included collections",
                "Pricing / effective date",
                "Usage / action",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {business.plans.map((p) => (
              <tr key={p.id}>
                <td>
                  {p.name}
                  <small>{p.id}</small>
                </td>
                <td>
                  {p.type}
                  <small>{p.status}</small>
                </td>
                <td>
                  {p.collections === null
                    ? p.type === "Pay as you go"
                      ? "Per selected load"
                      : "Unresolved · O1"
                    : `Exactly ${p.collections}`}
                  <small>
                    {p.services
                      .map(
                        (id) =>
                          business.catalogue.find((c) => c.id === id)?.name,
                      )
                      .join(", ")}
                  </small>
                </td>
                <td>
                  {p.pricingVersionId}
                  <small>
                    {p.effectiveFrom ?? "No activation/billing date configured"}
                  </small>
                </td>
                <td>
                  {records.filter((b) => b.planDefinitionId === p.id).length}{" "}
                  source bookings{" "}
                  <Link to={`/plans/${p.id}`}>Open {p.name}</Link>
                  {p.sourceId && (
                    <small>Revision of {p.sourceId}; original retained</small>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small secondary">
        Weekly remains in launch scope without an invented quota. Monthly
        includes exactly four collections. Package sale/renewal pricing and
        O1/O6 policies remain unresolved.
      </p>
    </>
  );
}
export function PlanEditor() {
  const { id } = useParams(),
    { business, commerceDrafts } = useWorkspace(),
    [params] = useSearchParams();
  const source = [
    ...business.plans,
    ...Object.values(commerceDrafts).flatMap((d) =>
      d.change.kind === "plan" ? [d.change.record] : [],
    ),
  ]
    .reverse()
    .find((p) => p.id === (id === "new" ? params.get("source") : id));
  if (id !== "new" && !source)
    return (
      <>
        <PageHeading title="Plan unavailable" />
        <Link to="/plans">Back to plans</Link>
      </>
    );
  return (
    <PlanForm
      key={`${id}:${params.get("source")}`}
      source={source}
      isNew={id === "new"}
    />
  );
}
function PlanForm({
  source,
  isNew,
}: {
  source: PlanDefinition | undefined;
  isNew: boolean;
}) {
  const navigate = useNavigate();
  const draft = useCommerceDraft(() => ({
    kind: "plan",
    record: isNew
      ? {
          ...(source ?? {
            name: "",
            type: "Monthly" as const,
            description: "",
            services: ["SVC-COLLECTION"],
            collections: 4,
            pricingVersionId: "SAMPLE-PRICE-01",
            areaId: "SUB-BA01",
            weekday: 5,
            effectiveFrom: null,
          }),
          id: `PLAN-DRAFT-${crypto.randomUUID()}`,
          status: "Draft",
          sourceId: source?.id ?? null,
        }
      : source!,
  }));
  const [review, setReview] = useState(false),
    [policy, setPolicy] = useState(false),
    [month, setMonth] = useState("2027-03");
  if (draft.change.kind !== "plan") return null;
  const p = draft.change.record,
    mock = draft.mock,
    editable = p.status === "Draft",
    config = configAt(mock.business, p.areaId, p.effectiveFrom ?? "2027-02-15"),
    dates = fourDateProposal(mock.business, p, month);
  const patch = (v: Partial<PlanDefinition>) =>
    draft.update({ kind: "plan", record: { ...p, ...v } });
  return (
    <>
      <PageHeading title="Plan definition editor" />
      <CommerceNavigation />
      <div className="booking-toolbar">
        <Link className="button secondary" to="/plans">
          Back to plans
        </Link>
        {editable ? (
          <Button
            variant="primary"
            onClick={() => {
              draft.refreshReview();
              setReview(true);
            }}
          >
            Save plan draft
          </Button>
        ) : (
          <Link className="button primary" to={`/plans/new?source=${p.id}`}>
            Create plan revision
          </Link>
        )}
        <Button onClick={() => setPolicy(true)}>Review publication</Button>
        <Link
          className="button secondary"
          to={`/price-preview?plan=${p.id}`}
          onClick={() => {
            if (editable) draft.update(draft.change);
          }}
        >
          Preview plan implications
        </Link>
      </div>
      <div className="details-grid">
        <Card title="Plan configuration">
          <p>
            {p.id} · {p.status}
            {p.sourceId ? ` · Revision of ${p.sourceId}` : ""}
          </p>
          <fieldset disabled={!editable}>
            <legend>Definition fields</legend>
            <label className="field">
              Plan name
              <input
                required
                maxLength={120}
                value={p.name}
                onChange={(e) => patch({ name: e.target.value })}
              />
            </label>
            <label className="field">
              Plan type
              <select
                aria-label="Plan type"
                value={p.type}
                onChange={(e) =>
                  patch({
                    type: e.target.value as PlanDefinition["type"],
                    collections: e.target.value === "Monthly" ? 4 : null,
                    weekday:
                      e.target.value === "Pay as you go" ? null : p.weekday,
                  })
                }
              >
                {["Pay as you go", "Monthly", "Weekly", "Future proposal"].map(
                  (x) => (
                    <option key={x}>{x}</option>
                  ),
                )}
              </select>
            </label>
            <label className="field">
              Plan description
              <textarea
                value={p.description}
                onChange={(e) => patch({ description: e.target.value })}
              />
            </label>
            {p.type === "Monthly" ? (
              <label className="field">
                Included collections
                <input
                  type="number"
                  step="1"
                  value={p.collections ?? ""}
                  onChange={(e) =>
                    patch({
                      collections:
                        e.target.value === "" ? null : Number(e.target.value),
                    })
                  }
                />
              </label>
            ) : (
              <p>
                {p.type === "Pay as you go"
                  ? "Per selected load; no recurring entitlement."
                  : "Entitlement quantity unresolved · O1."}
              </p>
            )}
            <fieldset>
              <legend>Proposed included services</legend>
              {mock.business.catalogue
                .filter(
                  (c) =>
                    c.kind === "Service" && c.status === "Configured sample",
                )
                .map((c) => (
                  <label className="check-line" key={c.id}>
                    <input
                      type="checkbox"
                      checked={p.services.includes(c.id)}
                      onChange={(e) =>
                        patch({
                          services: e.target.checked
                            ? [...p.services, c.id]
                            : p.services.filter((id) => id !== c.id),
                        })
                      }
                    />
                    {c.name}
                  </label>
                ))}
            </fieldset>
            <label className="field">
              Plan area
              <select
                aria-label="Plan area"
                value={p.areaId}
                onChange={(e) =>
                  patch({ areaId: e.target.value, weekday: null })
                }
              >
                {mock.business.areas.map((a) => (
                  <option value={a.id} key={a.id}>
                    {areaLabel(mock.business, a.id)}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              Selected available weekday
              <select
                aria-label="Selected available weekday"
                value={p.weekday ?? ""}
                onChange={(e) =>
                  patch({
                    weekday:
                      e.target.value === "" ? null : Number(e.target.value),
                  })
                }
              >
                <option value="">Not selected</option>
                {config?.weekdays.map((i) => (
                  <option key={i} value={i}>
                    {weekdayNames[i]}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              Plan pricing version
              <select
                aria-label="Plan pricing version"
                value={p.pricingVersionId}
                onChange={(e) => patch({ pricingVersionId: e.target.value })}
              >
                {mock.business.pricingVersions.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.id} · {v.status}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              Proposed effective date
              <input
                type="date"
                value={p.effectiveFrom ?? ""}
                onChange={(e) =>
                  patch({ effectiveFrom: e.target.value || null })
                }
              />
            </label>
          </fieldset>
        </Card>
        <div className="detail-column">
          <Card title="Publication readiness">
            <p>
              O1 / O6 and final publication authority unresolved. Saving a draft
              cannot activate a subscription or rewrite agreed terms.
            </p>
            <p>
              Monthly: exactly four included collections; optional extras remain
              separate. No billing anchor, rollover, fifth visit or weekly
              entitlement is inferred.
            </p>
            <Button onClick={() => setPolicy(true)}>
              Review missing decisions
            </Button>
          </Card>
          <Card title="Four-date illustration">
            <label className="field">
              Illustration month
              <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
              />
            </label>
            {dates.length === 4 ? (
              dates.map((d) => <p key={d}>{d} · Proposed only</p>)
            ) : (
              <p>
                No complete four-date illustration for the selected monthly
                weekday.
              </p>
            )}
            <p className="small secondary">
              An illustration does not generate entitlements or define the
              billing period.
            </p>
          </Card>
        </div>
      </div>
      {review && (
        <CommerceReview
          change={draft.change}
          revision={draft.revision}
          onClose={() => setReview(false)}
          onSaved={() => {
            draft.clear();
            navigate("/plans");
          }}
        />
      )}
      {policy && <PolicyReview onClose={() => setPolicy(false)} />}
    </>
  );
}
