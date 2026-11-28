import { InventorySummary } from "./Inventory";
import { FuelSummary } from "./Fuel";
import { useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import {
  dailySummary,
  operationalIssues,
  custodyProjection,
  binView,
  type Outcome,
} from "@dumpiit/domain";
import { PageHeading, WorkspaceContext } from "../components/Layout";
import { Button, Card, Dialog } from "../components/ui";
import { Feedback } from "../components/operations";
import { commandMeta } from "../data/commands";
import { useWorkspace } from "../data/MockWorkspace";
import { workspace } from "../data/fixtures";
export function Attention() {
  const mock = useWorkspace();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const editor = mock.investigationDraft,
    setEditor = mock.setInvestigationDraft;
  const [result, setResult] = useState<Outcome | null>(null);
  const issues = operationalIssues(mock.business);
  const q = (params.get("q") ?? "").toLowerCase();
  const category = params.get("category") ?? "";
  const list = issues.filter(
    (i) =>
      (!category || i.category === category) &&
      (!q ||
        `${i.id} ${i.sourceId} ${i.detail} ${mock.business.customers.find((c) => c.id === i.customerId)?.name ?? ""}`
          .toLowerCase()
          .includes(q)),
  );
  function filter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  function save() {
    if (!editor) return;
    const outcome = mock.execute({
      ...commandMeta(editor.revision),
      type: "investigate",
      issueId: editor.id,
      owner: editor.owner,
      nextAction: editor.nextAction,
      note: editor.note,
    });
    setResult(outcome);
    if (outcome.ok) setEditor(null);
  }
  return (
    <>
      <PageHeading title="Attention and exceptions">
        <WorkspaceContext />
      </PageHeading>
      <InventorySummary />
      <FuelSummary />
      <div className="booking-toolbar">
        <label className="search-field">
          <span className="sr-only">Search issue, customer or source</span>
          <input
            placeholder="Search issue, customer or source"
            value={params.get("q") ?? ""}
            onChange={(e) => filter("q", e.target.value)}
          />
        </label>
        <label>
          Category
          <select
            aria-label="Issue category"
            value={category}
            onChange={(e) => filter("category", e.target.value)}
          >
            <option value="">All categories</option>
            {[...new Set(issues.map((i) => i.category))].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <Button onClick={() => setParams({})}>Clear</Button>
        <Link className="button primary" to="/handover">
          Open daily handover
        </Link>
      </div>
      {!editor && <Feedback result={result} />}
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Issue / source",
                "Customer / category",
                "Status",
                "Follow-up owner",
                "Next action",
                "Action",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((issue) => (
              <tr key={issue.id}>
                <td>
                  {issue.id}
                  <small>{issue.sourceId}</small>
                </td>
                <td>
                  {mock.business.customers.find(
                    (c) => c.id === issue.customerId,
                  )?.name ?? "Operations"}
                  <small>{issue.category}</small>
                </td>
                <td>{issue.state}</td>
                <td>{issue.owner}</td>
                <td>{issue.nextAction}</td>
                <td>
                  <Button
                    variant="quiet"
                    aria-label={`Inspect issue ${issue.id}`}
                    onClick={() => {
                      setResult(null);
                      setEditor({
                        id: issue.id,
                        owner: issue.owner,
                        nextAction: issue.nextAction,
                        note: "",
                        revision: mock.business.revision,
                      });
                    }}
                  >
                    Inspect<span className="sr-only"> {issue.id}</span>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!list.length && (
        <p className="state-panel">No issues match this selection.</p>
      )}
      {editor && (
        <Dialog
          title="Investigate source issue"
          onClose={() => setEditor(null)}
        >
          <p>{editor.id}</p>
          <p>
            {issues.find((i) => i.id === editor.id)?.detail ??
              "Source no longer needs this review. Refresh the queue."}
          </p>
          {issues.find((i) => i.id === editor.id)?.bookingId ? (
            <Link
              className="button secondary"
              to={`/bookings/${issues.find((i) => i.id === editor.id)!.bookingId}`}
              state={{
                from: location.pathname + location.search,
                fromList: true,
                returnLabel: "Back to attention",
              }}
            >
              Open source booking
            </Link>
          ) : mock.business.drivers.some(
              (d) => d.id === issues.find((i) => i.id === editor.id)?.sourceId,
            ) ? (
            <Link
              className="button secondary"
              to={`/drivers/${issues.find((i) => i.id === editor.id)!.sourceId}`}
            >
              Open source driver
            </Link>
          ) : mock.business.vehicles.some(
              (v) => v.id === issues.find((i) => i.id === editor.id)?.sourceId,
            ) ? (
            <Link
              className="button secondary"
              to={`/vehicles/${issues.find((i) => i.id === editor.id)!.sourceId}`}
            >
              Open source vehicle
            </Link>
          ) : mock.business.employees.some(
              (e) => e.id === issues.find((i) => i.id === editor.id)?.sourceId,
            ) ? (
            <Link
              className="button secondary"
              to={`/employees/${issues.find((i) => i.id === editor.id)!.sourceId}`}
            >
              Open source employee
            </Link>
          ) : mock.business.physicalBins.some(
              (b) => b.id === issues.find((i) => i.id === editor.id)?.sourceId,
            ) ? (
            <Link
              className="button secondary"
              to={`/bins/${issues.find((i) => i.id === editor.id)!.sourceId}`}
            >
              Open physical bin
            </Link>
          ) : (
            <Link className="button secondary" to="/routes?view=bins">
              Inspect source task
            </Link>
          )}
          <div className="field">
            <label htmlFor="followup-owner">Follow-up owner</label>
            <input
              id="followup-owner"
              value={editor.owner}
              onChange={(e) => setEditor({ ...editor, owner: e.target.value })}
            />
          </div>
          <div className="field">
            <label htmlFor="next-action">Next action</label>
            <input
              id="next-action"
              value={editor.nextAction}
              onChange={(e) =>
                setEditor({ ...editor, nextAction: e.target.value })
              }
            />
          </div>
          <div className="field">
            <label htmlFor="investigation-note">Investigation note</label>
            <textarea
              id="investigation-note"
              value={editor.note}
              onChange={(e) => setEditor({ ...editor, note: e.target.value })}
            />
          </div>
          <p className="small secondary">
            Recording investigation does not verify a payment, assign work,
            fulfil a bin obligation or resolve the source.
          </p>
          <Feedback result={result} />
          {mock.profile !== "full" && (
            <p>Restricted action: read-only mock profile.</p>
          )}
          <div className="dialog-actions">
            <Button
              onClick={() =>
                setEditor({ ...editor, revision: mock.business.revision })
              }
            >
              Refresh source review
            </Button>
            <Button
              variant="primary"
              disabled={mock.profile !== "full"}
              onClick={save}
            >
              Record investigation
            </Button>
          </div>
        </Dialog>
      )}
    </>
  );
}
export function DailyHandover() {
  const mock = useWorkspace();
  const { business, records } = mock;
  const summary = dailySummary(business, workspace.date);
  const note = mock.handoverNote,
    setNote = mock.setHandoverNote;
  const [review, setReview] = useState<ReturnType<typeof commandMeta> | null>(
    null,
  );
  const [ack, setAck] = useState(false);
  const [result, setResult] = useState<Outcome | null>(null);
  const latest = business.handovers
    .filter((h) => h.date === workspace.date)
    .at(-1);
  function confirm() {
    if (!review) return;
    const outcome = mock.execute({
      ...review,
      type: "handover",
      date: workspace.date,
      note,
      reviewed: ack,
    });
    setResult(outcome);
    if (outcome.ok) setReview(null);
  }
  return (
    <>
      <PageHeading title="Daily close and handover">
        <WorkspaceContext />
      </PageHeading>
      <InventorySummary />
      <FuelSummary />
      <div className="booking-toolbar">
        <Link className="button secondary" to="/attention">
          Attention
        </Link>
        <strong>{summary.scheduled} scheduled</strong>
        <span>{summary.completed} completed collections</span>
        <span>{summary.unfinished} outstanding collections</span>
        <span>{summary.unassigned} eligible unassigned</span>
      </div>
      <div className="details-grid">
        <Card title="Outstanding work">
          {records
            .filter(
              (b) =>
                b.date === workspace.date &&
                b.booking === "Confirmed" &&
                b.collection !== "Completed",
            )
            .map((b) => (
              <div className="record-row" key={b.id}>
                <strong>
                  {b.customer} · {b.id}
                </strong>
                <span>
                  Collection: {b.collection} ·{" "}
                  {b.assignment?.driver ?? "Unassigned"}
                </span>
                <Link
                  to={`/bookings/${b.id}`}
                  state={{
                    from: "/handover",
                    fromList: true,
                    returnLabel: "Back to daily handover",
                  }}
                >
                  Open booking
                </Link>
              </div>
            ))}
          {custodyProjection(business)
            .filter(
              (b) =>
                b.originalTaken &&
                (!b.originalReturned ||
                  (b.temporaryId &&
                    (!b.temporaryRetrieved || !b.includedRubbishHandled))),
            )
            .map((b) => (
              <div className="record-row" key={b.id}>
                <strong>
                  {business.customers.find((c) => c.id === b.customerId)?.name}{" "}
                  · {b.binId}
                </strong>
                <span>
                  {b.originalLocation} · {b.washing} ·{" "}
                  {b.originalReturned
                    ? "Original returned"
                    : "Original still owed"}{" "}
                  · {b.due}
                </span>
                {b.temporaryId && (
                  <span>
                    {b.temporaryId} ·{" "}
                    {b.temporaryRetrieved
                      ? "Temporary retrieved"
                      : "Temporary retrieval owed"}{" "}
                    · Included rubbish{" "}
                    {b.includedRubbishHandled ? "handled" : "owed"}
                  </span>
                )}
                <Link to={`/returns/${b.id}`}>Inspect return task {b.id}</Link>
                <Link to="/routes?view=bins">Inspect bin work</Link>
              </div>
            ))}
          {business.physicalBins
            .map((a) => binView(business, a.id)!)
            .filter((a) => a.stage === "Retrieved" && a.place === "Driver")
            .map((a) => (
              <div className="record-row" key={`inbound-${a.id}`}>
                <strong>{a.id} · Company custody</strong>
                <span>
                  Retrieved · Depot intake pending; unavailable for new
                  allocation
                </span>
                <Link to={`/bins/${a.id}`}>Inspect physical bin</Link>
              </div>
            ))}
          {business.tasks
            .filter((t) => t.state === "Planned")
            .map((t) => (
              <div className="record-row" key={t.id}>
                <strong>
                  {t.id} · {t.type}
                </strong>
                <span>
                  {t.binId} · {t.state} · {t.window}
                </span>
              </div>
            ))}
          <Link className="button quiet" to="/attention">
            Review exceptions and follow-up owners
          </Link>
        </Card>
        <Card title="Handover review">
          <dl className="detail-list">
            <div>
              <dt>Originals still owed</dt>
              <dd>{summary.returns}</dd>
            </div>
            <div>
              <dt>Temporary retrievals</dt>
              <dd>{summary.temporary}</dd>
            </div>
            <div>
              <dt>Pending driver actions</dt>
              <dd>{summary.pendingSync}</dd>
            </div>
            <div>
              <dt>Open critical exceptions</dt>
              <dd>{summary.issues}</dd>
            </div>
          </dl>
          <div className="field">
            <label htmlFor="handover-note">Handover note (required)</label>
            <textarea
              id="handover-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
          <div className="dialog-actions">
            <Button
              variant="primary"
              onClick={() => {
                setReview(commandMeta(business.revision));
                setAck(false);
                setResult(null);
              }}
            >
              Review and record handover
            </Button>
          </div>
          {!review && <Feedback result={result} />}
          {latest && (
            <div className="inline-note">
              <strong>Review recorded</strong>
              <p>{latest.note}</p>
              <p className="small secondary">
                Recorded snapshot: {latest.snapshot.unfinished} unfinished
                collections, {latest.snapshot.returns} originals owed,{" "}
                {latest.snapshot.temporary} temporary retrievals,{" "}
                {latest.snapshot.pendingSync} pending actions. Current work
                remains live above.
              </p>
            </div>
          )}
          <p className="small secondary">
            Reviewing the day leaves unfinished work open. This is a local mock
            operational review, not an accounting close.
          </p>
        </Card>
      </div>
      {review && (
        <Dialog title="Confirm handover review" onClose={() => setReview(null)}>
          <p>
            {summary.unfinished} incomplete collections · {summary.returns}{" "}
            original returns · {summary.temporary} temporary retrievals ·{" "}
            {summary.issues} critical exceptions · {summary.pendingSync} pending
            actions
          </p>
          <p>{note || "A handover note is required."}</p>
          <label className="check-line">
            <input
              type="checkbox"
              checked={ack}
              onChange={(e) => setAck(e.target.checked)}
            />{" "}
            I reviewed the listed unfinished work, follow-up actions and pending
            confirmations.
          </label>
          <p className="small secondary">
            No collection, physical obligation or pending action will be marked
            complete.
          </p>
          <Feedback result={result} />
          {mock.profile !== "full" && (
            <p>
              Restricted action: this mock profile cannot close or hand over.
            </p>
          )}
          <div className="dialog-actions">
            <Button onClick={() => setReview(commandMeta(business.revision))}>
              Refresh review
            </Button>
            <Button
              variant="primary"
              disabled={mock.profile !== "full"}
              onClick={confirm}
            >
              Record handover
            </Button>
          </div>
        </Dialog>
      )}
    </>
  );
}
