import { useState } from "react";
import { Link } from "react-router";
import {
  binProblems,
  binView,
  binSource,
  clock,
  type BinChange,
  type BinCondition,
  type MovementKind,
  type Outcome,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta } from "../data/commands";
import { Button, Card, Dialog } from "./ui";
import { Feedback } from "./operations";
export function BinNavigation() {
  return (
    <div className="tabs" aria-label="Bin operations">
      {[
        ["Company bins", "/bins"],
        ["Washing", "/washing"],
        ["Returns & retrievals", "/returns"],
      ].map(([n, p]) => (
        <Link className="button secondary" key={p} to={p}>
          {n}
        </Link>
      ))}
    </div>
  );
}
export function BinReview({
  change,
  onClose,
  onSaved,
}: {
  change: BinChange;
  onClose: () => void;
  onSaved: () => void;
}) {
  const mock = useWorkspace(),
    [meta] = useState(() => commandMeta(mock.business.revision)),
    [result, setResult] = useState<Outcome | null>(null),
    errors = binProblems(mock.business, change),
    source = binSource(mock.business, change),
    current = binView(mock.business, source),
    proposedPlan =
      change.kind === "return-confirm"
        ? mock.business.returnPlans.find((p) => p.id === change.planId)
        : undefined;
  return (
    <Dialog title="Review bin operation" onClose={onClose}>
      <h3>{source}</h3>
      {current && (
        <p>
          Current custody: {current.custody} · {current.stage} ·{" "}
          {current.condition}
        </p>
      )}
      {change.kind === "bin-move" && (
        <>
          <p>
            {change.movement} · Entered ID {change.expectedId || "Missing"} ·
            Quantity {change.quantity} ·{" "}
            {change.confirmed
              ? "Physical work confirmed"
              : "Physical work not confirmed"}
          </p>
          <p>{change.note}</p>
          {[
            "Depot intake",
            "Inspection accepted",
            "Condition observed",
          ].includes(change.movement) && (
            <p>Observed condition: {change.condition}</p>
          )}
          {change.movement === "Temporary collected" && (
            <p>
              Included rubbish:{" "}
              {change.rubbishHandled
                ? "Handling confirmed"
                : "Still outstanding; no extra charge created"}
            </p>
          )}
        </>
      )}
      {change.kind === "bin-profile" && (
        <p>
          {change.creating
            ? "Register unallocated company bin"
            : "Edit description"}{" "}
          · {change.record.id} · {change.record.size} · {change.record.purpose}{" "}
          · {change.record.category} ·{" "}
          {change.creating ? change.condition : "Custody unchanged"} ·{" "}
          {change.reason}
        </p>
      )}
      {change.kind === "return-proposal" && (
        <p>
          Proposal only · {change.record.date} · {clock(change.record.start)}–
          {clock(change.record.end)} · Driver{" "}
          {change.record.driverId ?? "Unresolved"} · Vehicle{" "}
          {change.record.vehicleId ?? "Unresolved"} · {change.record.reason}
        </p>
      )}
      {change.kind === "return-confirm" && (
        <>
          <p>
            {proposedPlan?.date} ·{" "}
            {proposedPlan &&
              `${clock(proposedPlan.start)}–${clock(proposedPlan.end)}`}{" "}
            · Driver {proposedPlan?.driverId ?? "Unresolved"} · Vehicle{" "}
            {proposedPlan?.vehicleId ?? "Unresolved"}
          </p>
          <p>{proposedPlan?.reason}</p>
          <p>
            Confirm the proposed appointment only. Existing paid collections and
            physical custody are unchanged.
          </p>
        </>
      )}
      {change.kind === "bin-attempt" && (
        <p>
          {change.outcome} observation: {change.note}. No custody movement is
          accepted.
        </p>
      )}
      {change.kind === "bin-recover" && (
        <p>
          {change.note}. Resolving an observation does not change physical
          custody.
        </p>
      )}
      <p>
        Company ownership, accepted prices, payment and collection entitlements
        are unchanged.
      </p>
      {!!errors.length && (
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
            const r = mock.execute({
              ...meta,
              type: "bin",
              change,
              reviewed: true,
            });
            setResult(r);
            if (r.ok) onSaved();
          }}
        >
          Accept bin operation
        </Button>
      </div>
    </Dialog>
  );
}
export type PhysicalAction = Exclude<
  MovementKind,
  "Imported baseline" | "Registered" | "Original taken"
>;
export function PhysicalActionForm({
  binId,
  movement,
  onClose,
  onSaved,
}: {
  binId: string;
  movement: PhysicalAction;
  onClose: () => void;
  onSaved: () => void;
}) {
  const mock = useWorkspace(),
    p = binView(mock.business, binId),
    [expectedId, setExpectedId] = useState(""),
    [quantity, setQuantity] = useState(1),
    [confirmed, setConfirmed] = useState(false),
    [rubbish, setRubbish] = useState(false),
    [condition, setCondition] = useState<BinCondition>("Serviceable"),
    [customerId, setCustomerId] = useState(mock.business.customers[0].id),
    [note, setNote] = useState(""),
    [review, setReview] = useState(false),
    [lookup, setLookup] = useState<string | null>(null);
  return (
    <>
      <Card title={`${movement} — ${binId}`}>
        <label className="field">
          Observed physical bin ID
          <input
            value={expectedId}
            onChange={(e) => {
              setExpectedId(e.target.value.toUpperCase());
              setLookup(null);
            }}
          />
        </label>
        <Button
          onClick={() =>
            setLookup(
              expectedId === binId
                ? "Identity matches. No physical movement recorded."
                : "Wrong or unknown bin. No physical movement recorded.",
            )
          }
        >
          Check typed identity
        </Button>
        {lookup && <p role="status">{lookup}</p>}
        <label className="field">
          Physical quantity
          <input
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
        </label>
        {["Depot intake", "Inspection accepted", "Condition observed"].includes(
          movement,
        ) && (
          <label className="field">
            Observed condition
            <select
              aria-label="Observed condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value as BinCondition)}
            >
              {["Serviceable", "Damaged", "Quarantined", "Unknown"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        )}
        {movement === "Reserved" && (
          <label className="field">
            Reservation customer
            <select
              aria-label="Reservation customer"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
            >
              {mock.business.customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="field">
          Physical evidence or reason
          <textarea value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
        <label className="check-line">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
          />
          I confirm the stated physical action or observation
        </label>
        {movement === "Temporary collected" && (
          <label className="check-line">
            <input
              type="checkbox"
              checked={rubbish}
              onChange={(e) => setRubbish(e.target.checked)}
            />
            Included rubbish was handled or the temporary bin was empty
          </label>
        )}
        <div className="dialog-actions">
          <Button onClick={onClose}>Cancel physical action</Button>
          <Button variant="primary" onClick={() => setReview(true)}>
            Review physical action
          </Button>
        </div>
      </Card>
      {review && (
        <BinReview
          change={{
            kind: "bin-move",
            binId,
            expectedId,
            quantity,
            movement,
            confirmed,
            condition,
            rubbishHandled: rubbish,
            customerId: movement === "Reserved" ? customerId : undefined,
            note,
          }}
          onClose={() => setReview(false)}
          onSaved={() => {
            onSaved();
            onClose();
          }}
        />
      )}
      {p?.stage === "Retrieved" && !p.rubbishHandled && (
        <p>
          Included rubbish is still outstanding under the accepted temporary-bin
          service.
        </p>
      )}
    </>
  );
}
