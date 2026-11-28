import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import {
  areaLabel,
  componentNames,
  componentServices,
  binSizes,
  money,
  parsePesewas,
  decimalAmount,
  type PricingVersion,
  type PriceRule,
  type Component,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { useCommerceDraft } from "../data/commerceDraft";
import { PageHeading } from "../components/Layout";
import { Button, Card } from "../components/ui";
import { CommerceNavigation, CommerceReview } from "../components/Commerce";
const services = componentServices;
export function PricingVersions() {
  const { business, records } = useWorkspace();
  return (
    <>
      <PageHeading title="Pricing versions" />
      <CommerceNavigation />
      <Link className="button primary" to="/pricing/new?source=SAMPLE-PRICE-01">
        Create pricing successor
      </Link>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Version / source",
                "Effective period",
                "Scope / rules",
                "State",
                "Action",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {business.pricingVersions.map((v) => (
              <tr key={v.id}>
                <td>
                  {v.id}
                  <small>{v.name}</small>
                  {v.sourceId && <small>Successor of {v.sourceId}</small>}
                </td>
                <td>
                  {v.effectiveFrom} → {v.effectiveTo ?? "Open end"}
                </td>
                <td>
                  {areaLabel(business, v.areaId)}
                  <small>
                    {v.rules.filter((r) => r.enabled).length} enabled components
                    · GHS
                  </small>
                </td>
                <td>
                  {v.status}
                  <small>
                    {v.status === "Draft" || v.status === "Proposed"
                      ? "Not active; current pricing unchanged"
                      : v.author}
                  </small>
                </td>
                <td>
                  <Link to={`/pricing/${v.id}`}>Open {v.id}</Link>
                  <Link to={`/price-preview?version=${v.id}`}>
                    Preview {v.id}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Card title="Accepted price snapshots">
        {records
          .filter((b) => !!b.pricingReference)
          .map((b) => (
            <p key={b.id}>
              <Link to={`/bookings/${b.id}`}>
                {b.id} · {b.customer}
              </Link>{" "}
              · {b.pricingReference} ·{" "}
              {money(b.charges.reduce((n, c) => n + c.pesewas, 0))}. Accepted
              payment, appointment and original-bin return remain unchanged.
            </p>
          ))}
        <p className="small secondary">
          Draft comparison never records revenue or recalculates accepted
          prices.
        </p>
      </Card>
    </>
  );
}
export function PricingEditor() {
  const { id } = useParams(),
    { business, commerceDrafts } = useWorkspace(),
    [params] = useSearchParams();
  const source = [
    ...business.pricingVersions,
    ...Object.values(commerceDrafts).flatMap((d) =>
      d.change.kind === "pricing" ? [d.change.record] : [],
    ),
  ]
    .reverse()
    .find(
      (v) =>
        v.id ===
        (id === "new" ? (params.get("source") ?? "SAMPLE-PRICE-01") : id),
    );
  if (!source)
    return (
      <>
        <PageHeading title="Pricing version unavailable" />
        <Link to="/pricing">Back to versions</Link>
      </>
    );
  return (
    <PricingForm
      key={`${id}:${params.get("source")}`}
      source={source}
      isNew={id === "new"}
    />
  );
}
function PricingForm({
  source,
  isNew,
}: {
  source: PricingVersion;
  isNew: boolean;
}) {
  const navigate = useNavigate(),
    draft = useCommerceDraft(() => ({
      kind: "pricing",
      record: isNew
        ? {
            ...source,
            id: `PRICE-DRAFT-${crypto.randomUUID()}`,
            name: "Successor draft",
            status: "Draft",
            sourceId: source.id,
            reason: "",
            author: "Super Admin · fixture",
          }
        : source,
    }));
  const [review, setReview] = useState<"save" | "proposal" | null>(null),
    [rates, setRates] = useState<Record<string, string>>({});
  if (draft.change.kind !== "pricing") return null;
  const v = draft.change.record,
    editable = v.status === "Draft" || v.status === "Proposed",
    mock = draft.mock;
  const patch = (values: Partial<PricingVersion>) =>
    draft.update({
      kind: "pricing",
      record: { ...v, ...values, status: "Draft" },
    });
  const patchRule = (id: string, values: Partial<PriceRule>) =>
    patch({
      rules: v.rules.map((r) => (r.id === id ? { ...r, ...values } : r)),
    });
  const original = mock.business.pricingVersions.find(
    (x) => x.id === v.sourceId,
  );
  return (
    <>
      <PageHeading title="Pricing rule editor" />
      <CommerceNavigation />
      <div className="booking-toolbar">
        <Link className="button secondary" to="/pricing">
          Back to versions
        </Link>
        {editable ? (
          <>
            <Button
              variant="primary"
              onClick={() => {
                draft.refreshReview();
                setReview("save");
              }}
            >
              Save pricing draft
            </Button>
            <Button
              onClick={() => {
                draft.refreshReview();
                setReview("proposal");
              }}
            >
              Review publication proposal
            </Button>
          </>
        ) : (
          <Link className="button primary" to={`/pricing/new?source=${v.id}`}>
            Create successor draft
          </Link>
        )}
        <Link
          className="button secondary"
          to={`/price-preview?version=${v.id}`}
          onClick={() => {
            if (editable) draft.update(draft.change);
          }}
        >
          Preview these rules
        </Link>
      </div>
      <Card title={v.id}>
        <p>
          {v.status} ·{" "}
          {v.sourceId ? `Derived from ${v.sourceId}` : "Preserved original"}
        </p>
        <fieldset disabled={!editable}>
          <legend>Version configuration</legend>
          <div className="form-pair">
            <label className="field">
              Version name
              <input
                value={v.name}
                onChange={(e) => patch({ name: e.target.value })}
              />
            </label>
            <label className="field">
              Pricing area
              <select
                aria-label="Pricing area"
                value={v.areaId}
                onChange={(e) => patch({ areaId: e.target.value })}
              >
                {mock.business.areas.map((a) => (
                  <option value={a.id} key={a.id}>
                    {areaLabel(mock.business, a.id)}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              Effective from
              <input
                type="date"
                value={v.effectiveFrom}
                onChange={(e) => patch({ effectiveFrom: e.target.value })}
              />
            </label>
            <label className="field">
              Effective until (optional)
              <input
                type="date"
                value={v.effectiveTo ?? ""}
                onChange={(e) => patch({ effectiveTo: e.target.value || null })}
              />
            </label>
          </div>
          <label className="field">
            Pricing change reason
            <textarea
              value={v.reason}
              onChange={(e) => patch({ reason: e.target.value })}
            />
          </label>
          <p>
            Currency: GHS · Amounts use integer pesewas. Enter up to two decimal
            places; fractional pesewas are rejected, never rounded silently.
          </p>
        </fieldset>
        <div className="table-scroll">
          <table className="operations-table pricing-table">
            <thead>
              <tr>
                {[
                  "Component",
                  "Size / unit",
                  "Rate (GHS)",
                  "Source comparison",
                  "Enabled / action",
                ].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {v.rules.map((r) => (
                <tr key={r.id}>
                  <td>
                    {editable ? (
                      <select
                        aria-label={`Component ${r.id}`}
                        value={r.component}
                        onChange={(e) => {
                          const c = e.target.value as Component;
                          patchRule(r.id, {
                            component: c,
                            serviceId: services[c],
                            size: [
                              "collection",
                              "washing",
                              "temporary",
                            ].includes(c)
                              ? "Medium"
                              : "Any",
                          });
                        }}
                      >
                        {Object.entries(componentNames).map(
                          ([value, label]) => (
                            <option key={value} value={value}>
                              {value === "temporary"
                                ? "Temporary replacement"
                                : value === "vehicle"
                                  ? "Vehicle upgrade"
                                  : label}
                            </option>
                          ),
                        )}
                      </select>
                    ) : (
                      componentNames[r.component]
                    )}
                  </td>
                  <td>
                    {editable ? (
                      <select
                        aria-label={`Size ${r.id}`}
                        value={r.size}
                        onChange={(e) =>
                          patchRule(r.id, {
                            size: e.target.value as PriceRule["size"],
                          })
                        }
                      >
                        {[...binSizes, "Any"].map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                    ) : (
                      r.size
                    )}
                  </td>
                  <td className="money">
                    {editable ? (
                      <input
                        aria-label={`${r.component} ${r.size} rate (GHS)`}
                        inputMode="decimal"
                        value={
                          rates[r.id] ??
                          (r.amountPesewas === null
                            ? ""
                            : decimalAmount(r.amountPesewas))
                        }
                        onChange={(e) => {
                          setRates({ ...rates, [r.id]: e.target.value });
                          patchRule(r.id, {
                            amountPesewas: parsePesewas(e.target.value),
                          });
                        }}
                      />
                    ) : (
                      money(r.amountPesewas)
                    )}
                  </td>
                  <td className="money">
                    {original
                      ? money(
                          original.rules.find(
                            (x) =>
                              x.component === r.component && x.size === r.size,
                          )?.amountPesewas ?? null,
                        )
                      : "Original"}
                  </td>
                  <td>
                    {editable ? (
                      <>
                        <label className="check-line">
                          <input
                            type="checkbox"
                            aria-label={`Enable ${r.component} ${r.size}`}
                            checked={r.enabled}
                            onChange={(e) =>
                              patchRule(r.id, { enabled: e.target.checked })
                            }
                          />
                          Enabled
                        </label>
                        <Button
                          onClick={() =>
                            patch({
                              rules: v.rules.filter((x) => x.id !== r.id),
                            })
                          }
                        >
                          Remove rule {r.component} {r.size}
                        </Button>
                      </>
                    ) : r.enabled ? (
                      "Enabled"
                    ) : (
                      "Disabled"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {editable && (
          <Button
            onClick={() =>
              patch({
                rules: [
                  ...v.rules,
                  {
                    id: crypto.randomUUID(),
                    component: "collection",
                    size: "Medium",
                    serviceId: "SVC-COLLECTION",
                    amountPesewas: null,
                    enabled: true,
                  },
                ],
              })
            }
          >
            Add pricing rule
          </Button>
        )}
        <p className="small secondary">
          Missing/disabled components block applicable scenarios. Original rules
          and accepted prices remain unchanged.
        </p>
      </Card>
      <Card title="Inherited synthetic eligibility">
        <p>
          Bins per size: {v.eligibility.binsEach} · Loose items:{" "}
          {v.eligibility.looseItems} · Longest item: {v.eligibility.longestCm}
          cm. These are B03 simulation limits, not permanent vehicle
          capabilities.
        </p>
        <p>
          Other material classes, eligibility and publication authority remain
          unresolved. Catalogue drafts do not automatically become eligible.
        </p>
      </Card>
      {review && (
        <CommerceReview
          change={{
            kind: "pricing",
            record: {
              ...v,
              status: review === "proposal" ? "Proposed" : "Draft",
            },
          }}
          revision={draft.revision}
          onClose={() => setReview(null)}
          onSaved={() => {
            draft.clear();
            navigate("/pricing");
          }}
        />
      )}
    </>
  );
}
