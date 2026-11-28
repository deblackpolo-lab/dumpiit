import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import {
  calculatePrice,
  binSizes,
  areaLabel,
  money,
  dayAvailability,
  type QuoteInput,
  type BusinessState,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { PageHeading } from "../components/Layout";
import { Button, Card } from "../components/ui";
import { CommerceNavigation } from "../components/Commerce";
export default function PricePreview() {
  const [params] = useSearchParams();
  return (
    <PreviewForm
      key={params.toString()}
      version={params.get("version")}
      plan={params.get("plan")}
      areaId={params.get("area")}
      date={params.get("date")}
    />
  );
}
function PreviewForm({
  version,
  plan,
  areaId,
  date,
}: {
  version: string | null;
  plan: string | null;
  areaId: string | null;
  date: string | null;
}) {
  const mock = useWorkspace();
  const edits = Object.values(mock.commerceDrafts).map((d) => d.change);
  const state: BusinessState = {
    ...mock.business,
    pricingVersions: [
      ...mock.business.pricingVersions.filter(
        (v) => !edits.some((e) => e.kind === "pricing" && e.record.id === v.id),
      ),
      ...edits.flatMap((e) => (e.kind === "pricing" ? [e.record] : [])),
    ],
    plans: [
      ...mock.business.plans.filter(
        (p) => !edits.some((e) => e.kind === "plan" && e.record.id === p.id),
      ),
      ...edits.flatMap((e) => (e.kind === "plan" ? [e.record] : [])),
    ],
  };
  const [input, setInput] = useState<QuoteInput>(() => {
    const selectedPlan = state.plans.find((p) => p.id === plan);
    return {
      areaId: "SUB-BA01",
      date: "2027-02-16",
      versionId: "",
      planId: "PLAN-PAYG-01",
      funding: "Pay as you go",
      branch: "Bins",
      bins: { Small: 0, Medium: 1, Large: 0 },
      washing: { Small: 0, Medium: 0, Large: 0 },
      temporary: { Small: 0, Medium: 0, Large: 0 },
      wasteIds: ["WASTE-GEN"],
      vehicleId: "included",
      looseItems: 0,
      longestCm: 0,
      ...mock.previewInput,
      ...(version ? { versionId: version } : {}),
      ...(plan
        ? {
            planId: plan,
            funding:
              selectedPlan?.type === "Monthly"
                ? ("Existing included fixture" as const)
                : ("Pay as you go" as const),
          }
        : {}),
      ...(areaId ? { areaId } : {}),
      ...(date ? { date } : {}),
    };
  });
  function patch(v: Partial<QuoteInput>) {
    const next = { ...input, ...v };
    setInput(next);
    mock.setPreviewInput(next);
  }
  const result = calculatePrice(state, input),
    day = dayAvailability(state, input.areaId, input.date);
  const all =
      binSizes.every((k) => input.washing[k] === input.bins[k]) &&
      binSizes.some((k) => input.bins[k] > 0),
    none = binSizes.every((k) => input.washing[k] === 0);
  return (
    <>
      <PageHeading title="Automatic price preview" />
      <CommerceNavigation />
      <div className="details-grid">
        <Card title="Calculation inputs">
          <p className="small secondary">
            Synthetic fixtures only. This preview creates no booking, payment,
            reservation or entitlement.
          </p>
          <label className="field">
            Preview pricing version
            <select
              aria-label="Preview pricing version"
              value={input.versionId}
              onChange={(e) => patch({ versionId: e.target.value })}
            >
              <option value="">
                Applicable current sample / draft-plan link
              </option>
              {state.pricingVersions.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.id} · {v.status}
                  {edits.some(
                    (e) => e.kind === "pricing" && e.record.id === v.id,
                  )
                    ? " · unsaved edits"
                    : ""}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            Community / subarea
            <select
              aria-label="Preview area"
              value={input.areaId}
              onChange={(e) => patch({ areaId: e.target.value })}
            >
              {state.areas.map((a) => (
                <option key={a.id} value={a.id}>
                  {areaLabel(state, a.id)}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            Collection date
            <input
              type="date"
              value={input.date}
              onChange={(e) => patch({ date: e.target.value })}
            />
          </label>
          <p>
            {day.status} · {day.remaining ?? "Unresolved"} remaining configured
            slots ·{" "}
            <Link to={`/calendar?area=${input.areaId}&date=${input.date}`}>
              Inspect calendar
            </Link>
          </p>
          <label className="field">
            Service type
            <select
              aria-label="Preview service type"
              value={input.branch}
              onChange={(e) =>
                patch(
                  e.target.value === "Bins"
                    ? {
                        branch: "Bins",
                        bins: { Small: 0, Medium: 1, Large: 0 },
                        washing: { Small: 0, Medium: 0, Large: 0 },
                        temporary: { Small: 0, Medium: 0, Large: 0 },
                        looseItems: 0,
                        longestCm: 0,
                        vehicleId: "included",
                      }
                    : {
                        branch: "Loose load",
                        bins: { Small: 0, Medium: 0, Large: 0 },
                        washing: { Small: 0, Medium: 0, Large: 0 },
                        temporary: { Small: 0, Medium: 0, Large: 0 },
                        looseItems: 1,
                        longestCm: 60,
                        vehicleId: "VEH-OPEN",
                      },
                )
              }
            >
              <option>Bins</option>
              <option>Loose load</option>
            </select>
          </label>
          <label className="field">
            Plan definition
            <select
              aria-label="Preview plan"
              value={input.planId}
              onChange={(e) => {
                const p = state.plans.find((p) => p.id === e.target.value);
                patch({
                  planId: e.target.value,
                  funding:
                    p?.type === "Monthly"
                      ? "Existing included fixture"
                      : "Pay as you go",
                });
              }}
            >
              {state.plans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} · {p.status}
                </option>
              ))}
            </select>
          </label>
          <p className="small secondary">
            {input.funding === "Existing included fixture"
              ? "Existing included-collection fixture; no entitlement consumed, moved or cancelled."
              : "Pay-as-you-go calculation; no subscription purchase."}
          </p>
          {input.branch === "Bins" ? (
            <>
              <div className="quantity-fields">
                {binSizes.map((k) => (
                  <label className="field" key={k}>
                    {k} bins
                    <input
                      aria-label={`${k} bins`}
                      type="number"
                      step="1"
                      min="0"
                      value={input.bins[k]}
                      onChange={(e) =>
                        patch({
                          bins: { ...input.bins, [k]: Number(e.target.value) },
                        })
                      }
                    />
                  </label>
                ))}
              </div>
              <div className="dialog-actions">
                <Button
                  aria-pressed={none}
                  onClick={() =>
                    patch({
                      washing: { Small: 0, Medium: 0, Large: 0 },
                      temporary: { Small: 0, Medium: 0, Large: 0 },
                    })
                  }
                >
                  No washing
                </Button>
                <Button
                  aria-pressed={all}
                  onClick={() => patch({ washing: { ...input.bins } })}
                >
                  All bins
                </Button>
              </div>
              <div className="quantity-fields">
                {binSizes.map((k) => (
                  <label className="field" key={k}>
                    Wash {k.toLowerCase()} bins
                    <input
                      aria-label={`Wash ${k}`}
                      type="number"
                      step="1"
                      min="0"
                      value={input.washing[k]}
                      onChange={(e) => {
                        const n = Number(e.target.value);
                        patch({
                          washing: { ...input.washing, [k]: n },
                          temporary: {
                            ...input.temporary,
                            [k]:
                              Number.isInteger(n) && n >= 0
                                ? Math.min(input.temporary[k], n)
                                : input.temporary[k],
                          },
                        });
                      }}
                    />
                  </label>
                ))}
              </div>
              <div className="quantity-fields">
                {binSizes.map((k) => (
                  <label className="field" key={k}>
                    Temporary {k.toLowerCase()} replacements
                    <input
                      aria-label={`Temporary ${k}`}
                      type="number"
                      step="1"
                      min="0"
                      value={input.temporary[k]}
                      onChange={(e) =>
                        patch({
                          temporary: {
                            ...input.temporary,
                            [k]: Number(e.target.value),
                          },
                        })
                      }
                    />
                  </label>
                ))}
              </div>
              <p className="small secondary">
                Optional temporary fees include retrieval and ANY rubbish
                inside. Return the same washed originals; no second rubbish
                charge. Return timing remains O5.
              </p>
            </>
          ) : (
            <div className="form-pair">
              <label className="field">
                Loose item quantity
                <input
                  type="number"
                  step="1"
                  min="0"
                  value={input.looseItems}
                  onChange={(e) =>
                    patch({ looseItems: Number(e.target.value) })
                  }
                />
              </label>
              <label className="field">
                Longest item (cm)
                <input
                  type="number"
                  step="1"
                  min="0"
                  value={input.longestCm}
                  onChange={(e) => patch({ longestCm: Number(e.target.value) })}
                />
              </label>
            </div>
          )}
          <fieldset>
            <legend>Waste categories</legend>
            {state.catalogue
              .filter(
                (c) => c.kind === "Waste" && c.status === "Configured sample",
              )
              .map((c) => (
                <label className="check-line" key={c.id}>
                  <input
                    type="checkbox"
                    checked={input.wasteIds.includes(c.id)}
                    onChange={(e) =>
                      patch({
                        wasteIds: e.target.checked
                          ? [...input.wasteIds, c.id]
                          : input.wasteIds.filter((id) => id !== c.id),
                      })
                    }
                  />
                  {c.name}
                  {c.eligibility !== "Sample supported"
                    ? ` · ${c.eligibility}`
                    : ""}
                </label>
              ))}
          </fieldset>
          <label className="field">
            Vehicle category
            <select
              aria-label="Preview vehicle"
              value={input.vehicleId}
              onChange={(e) => patch({ vehicleId: e.target.value })}
            >
              <option value="included">
                Included transport · binned fixture
              </option>
              {state.catalogue
                .filter(
                  (c) =>
                    c.kind === "Vehicle" && c.status === "Configured sample",
                )
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} · synthetic compatibility required
                  </option>
                ))}
            </select>
          </label>
        </Card>
        <div className="detail-column">
          <Card title="Calculated price">
            <p>
              {result.status} · {result.versionId ?? "No applicable version"}
            </p>
            {result.status === "Blocked" ? (
              <div role="alert">
                <h3>Price unavailable</h3>
                <ul>
                  {result.errors.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
                <p>No total is confirmed or fabricated.</p>
              </div>
            ) : (
              <>
                <div className="record-list">
                  {result.lines.map((l, i) => (
                    <div className="price-line" key={i}>
                      <span>
                        {l.label}
                        <small>
                          {l.quantity} × {money(l.unitPesewas)}
                        </small>
                      </span>
                      <strong className="money">{money(l.pesewas)}</strong>
                    </div>
                  ))}
                </div>
                <div className="price-line price-total">
                  <strong>Illustrative total</strong>
                  <strong className="money" data-testid="price-total">
                    {money(result.totalPesewas)}
                  </strong>
                </div>
              </>
            )}
            {result.notices.map((n) => (
              <p className="small secondary" key={n}>
                {n}
              </p>
            ))}
            {result.versionId && (
              <Link to={`/pricing/${result.versionId}`}>
                Open pricing configuration
              </Link>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
