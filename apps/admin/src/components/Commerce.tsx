import { useState } from "react";
import { Link } from "react-router";
import {
  commerceProblems,
  money,
  type CommerceChange,
  type Outcome,
} from "@dumpiit/domain";
import { Dialog, Button } from "./ui";
import { Feedback } from "./operations";
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta } from "../data/commands";
export function CommerceNavigation() {
  return (
    <div className="tabs" aria-label="Catalogue views">
      {[
        ["Catalogue", "/catalogue"],
        ["Plans", "/plans"],
        ["Pricing", "/pricing"],
        ["Price preview", "/price-preview"],
      ].map(([label, to]) => (
        <Link className="button secondary" key={to} to={to}>
          {label}
        </Link>
      ))}
    </div>
  );
}
export function CommerceReview({
  change,
  revision,
  onClose,
  onSaved,
}: {
  change: CommerceChange;
  revision: number;
  onClose: () => void;
  onSaved: () => void;
}) {
  const mock = useWorkspace(),
    [result, setResult] = useState<Outcome | null>(null),
    errors = commerceProblems(mock.business, change);
  const affected = mock.records.filter((b) =>
    change.kind === "pricing"
      ? b.pricingReference === (change.record.sourceId ?? change.record.id)
      : change.kind === "plan"
        ? b.planDefinitionId === (change.record.sourceId ?? change.record.id)
        : b.serviceDefinitionIds?.includes(
            change.record.sourceId ?? change.record.id,
          ),
  );
  return (
    <Dialog title="Review configuration draft" onClose={onClose}>
      <p>
        {change.record.name} · {change.record.id}
      </p>
      <p className="small secondary">
        Synthetic development configuration. Existing bookings, payments, dates
        and physical obligations remain unchanged.
      </p>
      {change.kind === "pricing" && (
        <p>
          {change.record.effectiveFrom} →{" "}
          {change.record.effectiveTo ?? "Open end"} ·{" "}
          {change.record.status === "Proposed"
            ? "Publication proposal only; no activation."
            : "Draft only; not active."}
        </p>
      )}
      <h3>Protected existing work</h3>
      {change.kind === "pricing" && (
        <p>
          {
            mock.records.filter(
              (b) =>
                b.areaId === change.record.areaId &&
                b.date >= change.record.effectiveFrom &&
                (!change.record.effectiveTo ||
                  b.date <= change.record.effectiveTo),
            ).length
          }{" "}
          existing records fall within the proposed area/date range; their
          accepted prices remain snapshots. Future new calculations can be
          simulated with this draft. No active rule is replaced.
        </p>
      )}
      {affected.length ? (
        affected.map((b) => (
          <p key={b.id}>
            {b.id} · {b.customer} · {b.date} ·{" "}
            {b.charges.length
              ? money(b.charges.reduce((n, c) => n + c.pesewas, 0))
              : "Recorded included / historical terms"}
          </p>
        ))
      ) : (
        <p>No existing accepted booking uses this new definition.</p>
      )}
      {change.kind === "plan" && (
        <p>
          {change.record.type} ·{" "}
          {change.record.collections === null
            ? "No recurring quota inferred"
            : `${change.record.collections} included collections`}{" "}
          · O1/O6 publication decisions remain unresolved.
        </p>
      )}
      {errors.length > 0 && (
        <div role="alert">
          <h3>Draft cannot be saved</h3>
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
              ...commandMeta(revision),
              type: "commerce",
              change,
              reviewed: true,
            });
            setResult(outcome);
            if (outcome.ok) onSaved();
          }}
        >
          {change.kind === "pricing" && change.record.status === "Proposed"
            ? "Record publication proposal"
            : "Confirm save draft"}
        </Button>
      </div>
    </Dialog>
  );
}
export function PolicyReview({ onClose }: { onClose: () => void }) {
  return (
    <Dialog title="Publication blocked by open policy" onClose={onClose}>
      <p>
        O1: billing, activation, weekly entitlements, renewal, rollover and
        fifth-weekday treatment remain unresolved. O6 and final publication
        authority remain open.
      </p>
      <p>
        Monthly includes exactly four collections. Draft review does not create
        entitlements or customer-bookable subscription terms.
      </p>
      <Button onClick={onClose}>Keep draft</Button>
    </Dialog>
  );
}
