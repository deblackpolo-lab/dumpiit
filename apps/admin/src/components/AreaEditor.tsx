import { useState } from "react";
import { Link } from "react-router";
import {
  areaChangeReview,
  weekdayNames,
  areaLabel,
  money,
  type AreaChange,
  type Outcome,
} from "@dumpiit/domain";
import { Button, Dialog } from "./ui";
import { Feedback } from "./operations";
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta } from "../data/commands";

export default function AreaEditor() {
  const mock = useWorkspace(),
    draft = mock.areaDraft;
  const [result, setResult] = useState<Outcome | null>(null);
  if (!draft) return null;
  const change = draft.change,
    record = change.record;
  const review = areaChangeReview(mock.business, change);
  const config =
    change.kind === "coverage" || change.kind === "day" ? change.record : null;
  function patch(values: object) {
    mock.setAreaDraft({
      ...draft!,
      change: { ...change, record: { ...record, ...values } } as AreaChange,
    });
    setResult(null);
  }
  const editing = draft.stage === "edit";
  return (
    <Dialog
      title={
        editing
          ? `Edit ${change.kind === "day" ? "date availability" : change.kind}`
          : "Review configuration impact"
      }
      onClose={() => mock.setAreaDraft(null)}
    >
      <p className="small secondary">
        Synthetic configuration only. Accepted booking dates, prices and bin
        obligations are retained.
      </p>
      {editing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            mock.setAreaDraft({
              ...draft,
              revision: mock.business.revision,
              stage: "review",
            });
            setResult(null);
          }}
        >
          {(change.kind === "community" || change.kind === "area") && (
            <>
              <label className="field">
                Name
                <input
                  value={change.record.name}
                  onChange={(e) => patch({ name: e.target.value })}
                  maxLength={80}
                  required
                />
              </label>
              {change.kind === "area" && (
                <label className="field">
                  Parent community
                  <select
                    value={change.record.communityId}
                    onChange={(e) => patch({ communityId: e.target.value })}
                  >
                    {mock.business.communities.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} · {c.origin}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <p>
                {record.id} · {change.record.origin}
              </p>
            </>
          )}
          {config && (
            <>
              <p>{areaLabel(mock.business, config.areaId)}</p>
              {change.kind === "coverage" ? (
                <>
                  <label className="field">
                    Effective from
                    <input
                      type="date"
                      value={change.record.effectiveFrom}
                      min="2027-02-15"
                      onChange={(e) => patch({ effectiveFrom: e.target.value })}
                      required
                    />
                  </label>
                  <label className="field">
                    Coverage status
                    <select
                      value={change.record.coverage}
                      onChange={(e) => patch({ coverage: e.target.value })}
                    >
                      {["Active", "Paused", "Unresolved"].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <fieldset>
                    <legend>Regular collection weekdays</legend>
                    <div className="weekday-choices">
                      {weekdayNames.map((name, i) => (
                        <label className="check-line" key={name}>
                          <input
                            type="checkbox"
                            checked={change.record.weekdays.includes(i)}
                            onChange={(e) =>
                              patch({
                                weekdays: e.target.checked
                                  ? [...change.record.weekdays, i]
                                  : change.record.weekdays.filter(
                                      (x) => x !== i,
                                    ),
                              })
                            }
                          />
                          {name}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <label className="field">
                    Service restrictions
                    <textarea
                      value={change.record.restrictions}
                      onChange={(e) => patch({ restrictions: e.target.value })}
                      maxLength={1000}
                    />
                  </label>
                </>
              ) : (
                change.kind === "day" && (
                  <>
                    <p>Selected date: {change.record.date}</p>
                    <label className="field">
                      Date availability
                      <select
                        aria-label="Date availability"
                        value={change.record.mode}
                        onChange={(e) => patch({ mode: e.target.value })}
                      >
                        {["Open", "Closed", "Special date"].map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                    </label>
                  </>
                )
              )}
              <div className="form-pair">
                <label className="field">
                  Window start
                  <input
                    type="time"
                    value={config.start}
                    required
                    onChange={(e) => patch({ start: e.target.value })}
                  />
                </label>
                <label className="field">
                  Window end
                  <input
                    type="time"
                    value={config.end}
                    required
                    onChange={(e) => patch({ end: e.target.value })}
                  />
                </label>
              </div>
              <fieldset>
                <legend>Synthetic resource limits</legend>
                <p className="small secondary">
                  Blank means unresolved. These are separate reservation units,
                  not vehicle capacities.
                </p>
                {(["collections", "washing", "returns"] as const).map((key) => (
                  <label className="field" key={key}>
                    {key === "collections"
                      ? "Collection slots"
                      : key === "washing"
                        ? "Washing bins"
                        : "Original-return visits"}
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={config.limits[key] ?? ""}
                      onChange={(e) =>
                        patch({
                          limits: {
                            ...config.limits,
                            [key]:
                              e.target.value === ""
                                ? null
                                : Number(e.target.value),
                          },
                        })
                      }
                    />
                  </label>
                ))}
              </fieldset>
              <label className="field">
                Change reason
                <textarea
                  value={config.reason}
                  maxLength={1000}
                  required
                  onChange={(e) => patch({ reason: e.target.value })}
                />
              </label>
            </>
          )}
          <div className="dialog-actions">
            <Button onClick={() => mock.setAreaDraft(null)} type="button">
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Review change
            </Button>
          </div>
        </form>
      ) : (
        <>
          <p>
            {change.kind === "community" || change.kind === "area"
              ? `${change.record.name} · ${change.record.id}`
              : change.kind === "coverage"
                ? `Effective ${change.record.effectiveFrom} · ${change.record.coverage} · ${change.record.weekdays.map((i) => weekdayNames[i]).join(", ") || "No regular weekdays"}`
                : `${change.record.date} · ${change.record.mode}`}
          </p>
          {config && (
            <>
              <p>
                {config.start}–{config.end} · Collection slots{" "}
                {config.limits.collections ?? "unresolved"} · Washing bins{" "}
                {config.limits.washing ?? "unresolved"} · Return visits{" "}
                {config.limits.returns ?? "unresolved"}
              </p>
              <p>{config.reason}</p>
            </>
          )}
          <h3>Affected bookings: {review.affected.length}</h3>
          <div className="record-list">
            {review.affected.map((b) => (
              <div className="record-row" key={b.id}>
                <Link to={`/bookings/${b.id}`}>{b.id}</Link>
                <span>
                  {b.date} · {b.window} · {b.booking}
                </span>
                <span>
                  {b.arrangement} ·{" "}
                  {b.charges.length
                    ? money(b.charges.reduce((sum, c) => sum + c.pesewas, 0))
                    : "Accepted amount not recorded"}
                </span>
              </div>
            ))}
          </div>
          {!review.affected.length && (
            <p>No accepted booking is changed by this proposal.</p>
          )}
          <h3>Retained bin obligations</h3>
          {review.bins.map((b) => (
            <p key={b.id}>
              {b.binId} · {b.washing} · Original{" "}
              {b.originalReturned
                ? "returned"
                : b.originalTaken
                  ? "still owed"
                  : "not taken"}{" "}
              · {b.due}
              {b.temporaryId
                ? ` · ${b.temporaryId} retrieval / included rubbish ${b.temporaryRetrieved && b.includedRubbishHandled ? "recorded" : "owed"}`
                : ""}
            </p>
          ))}
          {!review.bins.length && <p>No linked outstanding bin obligations.</p>}
          {review.errors.length > 0 && (
            <div role="alert">
              <h3>Change blocked</h3>
              <ul>
                {review.errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            </div>
          )}
          <Feedback result={result} />
          <div className="dialog-actions">
            <Button
              onClick={() => {
                mock.setAreaDraft({ ...draft, stage: "edit" });
                setResult(null);
              }}
            >
              Back to edit
            </Button>
            <Button onClick={() => mock.setAreaDraft(null)}>
              Discard change
            </Button>
            <Button
              variant="primary"
              disabled={!!review.errors.length}
              onClick={() => {
                const outcome = mock.execute({
                  ...commandMeta(draft.revision),
                  type: "configure",
                  change,
                  reviewed: true,
                });
                setResult(outcome);
                if (outcome.ok) mock.setAreaDraft(null);
              }}
            >
              Accept configuration
            </Button>
          </div>
        </>
      )}
    </Dialog>
  );
}
