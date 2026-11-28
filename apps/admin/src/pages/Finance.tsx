import { useState, type ReactNode } from "react";
import { Link, useParams, useSearchParams, useNavigate } from "react-router";
import {
  money as formatMoney,
  decimalAmount,
  parsePesewas,
  paymentView,
  refundState,
  refundHeld,
  confirmedRefund,
  settlementTotals,
  financeProblems,
  financeSource,
  financialSnapshot,
  type FinanceChange,
  type FinancialPayment,
  type Outcome,
} from "@dumpiit/domain";
const money = (value: number | null) =>
  value !== null && !Number.isSafeInteger(value)
    ? "Invalid amount"
    : formatMoney(value);
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta } from "../data/commands";
import { PageHeading } from "../components/Layout";
import { Button, Card, Dialog } from "../components/ui";
import { Feedback } from "../components/operations";

function FinanceNavigation() {
  return (
    <div className="tabs" aria-label="Financial records">
      {[
        ["Payments", "/payments"],
        ["Refunds", "/refunds"],
        ["Reconciliation", "/reconciliation"],
      ].map(([label, to]) => (
        <Link key={to} className="button secondary" to={to}>
          {label}
        </Link>
      ))}
    </div>
  );
}
function Heading({ title }: { title: string }) {
  return (
    <>
      <PageHeading title={title} date="2027-02-16" />
      <FinanceNavigation />
      <Link to="/money-accounts">Open business cashbook</Link>
    </>
  );
}
function Data({ rows }: { rows: readonly (readonly [string, ReactNode])[] }) {
  return (
    <dl className="detail-list">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
function SourceLinks({ p }: { p: FinancialPayment }) {
  const s = useWorkspace().business;
  return (
    <div className="dialog-actions">
      <Link to={"/money-accounts?source=" + p.id}>
        Open related cashbook sources
      </Link>
      <Link to={"/customers/" + p.customerId + "?tab=Payments"}>
        Open customer
      </Link>
      {p.bookingId && (
        <Link to={"/bookings/" + p.bookingId}>Open booking {p.bookingId}</Link>
      )}
      {p.periodId && (
        <Link
          to={
            "/subscriptions/" +
            s.periods.find((x) => x.id === p.periodId)?.subscriptionId
          }
        >
          Open subscription coverage
        </Link>
      )}
      {p.subscriptionId && (
        <Link to={"/subscriptions/" + p.subscriptionId}>Open subscription</Link>
      )}
      {p.studyRef && (
        <span>
          {p.studyRef} · Isolated financial study; no confirmed booking created
        </span>
      )}
    </div>
  );
}
function Timeline({ sourceId }: { sourceId: string }) {
  const s = useWorkspace().business;
  return (
    <Card title="Financial event history">
      {s.financialEvents
        .filter((e) => e.sourceId === sourceId)
        .map((e) => (
          <div className="record-row" key={e.id}>
            <strong>{e.kind}</strong>
            <span>
              {e.time} · {e.actor}
            </span>
            <span>{e.note}</span>
            {e.amountPesewas !== null && <span>{money(e.amountPesewas)}</span>}
            {e.evidenceId && <span>Evidence {e.evidenceId}</span>}
            {e.authorityId && <span>Test authority {e.authorityId}</span>}
            {e.allocations.map((a) => (
              <span key={a.statementId}>
                Allocation {a.statementId} · {money(a.pesewas)}
              </span>
            ))}
          </div>
        ))}
    </Card>
  );
}
function FinanceReview({
  change,
  onClose,
  onSaved,
}: {
  change: FinanceChange;
  onClose: () => void;
  onSaved: () => void;
}) {
  const mock = useWorkspace(),
    s = mock.business,
    [meta] = useState(() => commandMeta(s.revision, "2027-02-16")),
    [ack, setAck] = useState(false),
    [result, setResult] = useState<Outcome | null>(null),
    errors = financeProblems(s, change),
    id = financeSource(change),
    r = s.refundRequests.find((r) => r.id === id),
    p = paymentView(s, r?.paymentId ?? id),
    totals = s.settlements.some((b) => b.id === id)
      ? settlementTotals(s, id)
      : null;
  return (
    <Dialog title="Review financial action" onClose={onClose}>
      <h3>
        {id} · {change.kind}
      </h3>
      {p && (
        <Data
          rows={[
            ["Original accepted payment", money(p.snapshot.amountPesewas)],
            ["Confirmed refunds", money(p.refunded)],
            ["Net retained", money(p.retained)],
            ["Payment evidence state", p.state],
          ]}
        />
      )}
      {change.kind === "refund-request" && (
        <Data
          rows={[
            ["Requested refund", money(change.record.requestedPesewas)],
            ["Commercial request intent", change.record.intentKey],
            ["Service line", change.record.serviceLine],
            ["Reason", change.record.reason],
          ]}
        />
      )}
      {change.kind === "refund-approve" && (
        <Data
          rows={[
            ["Test-only approval", change.authorityId || "Not selected"],
            ["Approved amount", money(change.amountPesewas)],
            ["Reason", change.note],
          ]}
        />
      )}
      {(change.kind === "payment-verify" ||
        change.kind === "payment-observe" ||
        change.kind === "refund-confirm") && (
        <p>Evidence: {change.evidenceId || "Not selected"}</p>
      )}
      {totals && (
        <Data
          rows={[
            ["Gross", money(totals.gross)],
            ["Fees", money(totals.fees)],
            ["Expected transfer", money(totals.net)],
          ]}
        />
      )}
      {change.kind === "settlement-match" &&
        change.allocations.map((a) => (
          <p key={a.statementId}>
            {a.statementId} · {money(a.pesewas)}
          </p>
        ))}
      {change.kind !== "refund-request" && change.kind !== "refund-approve" && (
        <p>{change.note}</p>
      )}
      <p>
        Test-only financial action. Requests and processing confirm no refund.
        Settlement matching creates no sale. Physical work remains independent.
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
      <label className="check-line">
        <input
          type="checkbox"
          checked={ack}
          onChange={(e) => setAck(e.target.checked)}
        />
        I reviewed this synthetic financial action and its separate effects
      </label>
      <Feedback result={result} />
      <div className="dialog-actions">
        <Button onClick={onClose}>Back to financial record</Button>
        <Button
          variant="primary"
          disabled={!!errors.length || !ack}
          onClick={() => {
            const result = mock.execute({
              ...meta,
              type: "finance",
              change,
              reviewed: true,
            });
            setResult(result);
            if (result.ok) onSaved();
          }}
        >
          Accept synthetic financial action
        </Button>
      </div>
    </Dialog>
  );
}
function Investigation({ sourceId }: { sourceId: string }) {
  const [note, setNote] = useState(""),
    [review, setReview] = useState(false);
  return (
    <>
      <Card title="Investigation / proposed correction">
        <label className="field">
          Financial investigation note
          <textarea value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
        <Button onClick={() => setReview(true)}>
          Review financial investigation
        </Button>
      </Card>
      {review && (
        <FinanceReview
          change={{ kind: "finance-note", sourceId, note }}
          onClose={() => setReview(false)}
          onSaved={() => {
            setReview(false);
            setNote("");
          }}
        />
      )}
    </>
  );
}
function Filters({
  label,
  statuses,
  children,
}: {
  label: string;
  statuses: readonly string[];
  children?: ReactNode;
}) {
  const [params, setParams] = useSearchParams();
  const update = (key: string, value: string) =>
    setParams(
      (p) => {
        if (value) p.set(key, value);
        else p.delete(key);
        return p;
      },
      { replace: true },
    );
  return (
    <div className="booking-toolbar">
      <label className="search-field">
        {label}
        <input
          value={params.get("q") ?? ""}
          onChange={(e) => update("q", e.target.value)}
        />
      </label>
      <label>
        Status
        <select
          aria-label="Financial status filter"
          value={params.get("status") ?? ""}
          onChange={(e) => update("status", e.target.value)}
        >
          <option value="">All states</option>
          {statuses.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        Date
        <input
          aria-label="Financial date filter"
          type="date"
          value={params.get("date") ?? ""}
          onChange={(e) => update("date", e.target.value)}
        />
      </label>
      <Button onClick={() => setParams({})}>Clear</Button>
      {children}
    </div>
  );
}
export function Payments() {
  const s = useWorkspace().business,
    [params] = useSearchParams();
  const list = s.financialPayments
    .map((p) => paymentView(s, p.id)!)
    .filter(
      (p) =>
        (!params.get("status") || p.state === params.get("status")) &&
        (!params.get("date") || p.time.startsWith(params.get("date")!)) &&
        (
          p.id +
          " " +
          p.bookingId +
          " " +
          p.studyRef +
          " " +
          p.providerRef +
          " " +
          s.customers.find((c) => c.id === p.customerId)?.name
        )
          .toLowerCase()
          .includes((params.get("q") ?? "").toLowerCase()),
    );
  return (
    <>
      <Heading title="Customer payments" />
      <Filters
        label="Search customer, booking or payment reference"
        statuses={[
          "Initiated",
          "Pending verification",
          "Verified / paid",
          "Failed",
          "Verification unresolved",
          "Partially refunded",
          "Fully refunded",
        ]}
      >
        <Link className="button secondary" to="/subscriptions">
          Included collection funding
        </Link>
      </Filters>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Payment / customer",
                "Purpose / source",
                "Accepted gross",
                "Evidence state",
                "Refund / settlement",
                "Action",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id}>
                <td>
                  <Link to={"/payments/" + p.id}>{p.id}</Link>
                  <small>
                    {s.customers.find((c) => c.id === p.customerId)?.name}
                  </small>
                </td>
                <td>
                  {p.bookingId ?? p.periodId ?? p.subscriptionId ?? p.studyRef}
                  <small>{p.scope}</small>
                </td>
                <td>
                  {money(p.snapshot.amountPesewas)}
                  <small>
                    {p.currency} · {p.time}
                  </small>
                </td>
                <td>
                  {p.state}
                  <small>
                    {p.providerRef ?? "Provider reference not loaded"}
                  </small>
                </td>
                <td>
                  {money(p.refunded)} refunded
                  <small>
                    {s.settlementItems
                      .filter((i) => i.paymentId === p.id)
                      .map((i) => i.settlementId)
                      .join(" / ") ||
                      (p.verified
                        ? "No settlement linked"
                        : "Unverified · no settlement")}
                  </small>
                </td>
                <td>
                  <Link to={"/payments/" + p.id}>Open payment {p.id}</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!list.length && <p className="state-panel">No payments match.</p>}
      </div>
    </>
  );
}
export function PaymentDetails() {
  const { id } = useParams();
  return <PaymentRecord key={id} id={id ?? ""} />;
}
function PaymentRecord({ id }: { id: string }) {
  const s = useWorkspace().business,
    p = paymentView(s, id),
    evidence = s.paymentEvidence.filter((e) => e.paymentId === id),
    [evidenceId, setEvidence] = useState(evidence[0]?.id ?? ""),
    [note, setNote] = useState(""),
    [receipt, setReceipt] = useState(false),
    [review, setReview] = useState<FinanceChange | null>(null);
  if (!p)
    return (
      <>
        <Heading title="Payment unavailable" />
        <Link to="/payments">Back to payments</Link>
      </>
    );
  const refunds = s.refundRequests.filter((r) => r.paymentId === id);
  return (
    <>
      <Heading title="Payment details and receipt" />
      <div className="booking-toolbar">
        <Link className="button secondary" to="/payments">
          Back to payments
        </Link>
        <Button disabled={!p.receipt} onClick={() => setReceipt(true)}>
          Mock receipt preview
        </Button>
        <Link className="button secondary" to={"/refunds/new?payment=" + p.id}>
          Request refund
        </Link>
      </div>
      <h2>
        {p.id} · {s.customers.find((c) => c.id === p.customerId)?.name}
      </h2>
      <SourceLinks p={p} />
      <div className="details-grid">
        <Card title="Customer payment">
          <Data
            rows={[
              ["Verification", p.state],
              ["Accepted amount", money(p.snapshot.amountPesewas)],
              ["Confirmed refunded", money(p.refunded)],
              ["Net retained", money(p.retained)],
              ["Currency", p.currency],
              ["Commercial identity", p.commercialId],
              ["Date / time", p.time],
            ]}
          />
        </Card>
        <Card title="Provider and source">
          <Data
            rows={[
              ["Provider", p.provider],
              ["Provider reference", p.providerRef ?? "Not loaded"],
              ["Method", p.method],
              ["Source", p.scope],
              [
                "Accepted pricing reference",
                p.snapshot.pricingReference || "Not recorded",
              ],
            ]}
          />
          {s.settlementItems
            .filter((i) => i.paymentId === id)
            .map((i) => (
              <p key={i.id}>
                <Link to={"/settlements/" + i.settlementId}>
                  Open settlement {i.settlementId}
                </Link>{" "}
                · Gross {money(i.grossPesewas)} · Fee {money(i.feePesewas)}
              </p>
            ))}
        </Card>
      </div>
      <Card title="Accepted purchased services">
        {p.snapshot.charges.length ? (
          p.snapshot.charges.map((c, i) => (
            <div className="financial-row" key={i}>
              <span>{c.label}</span>
              <strong>{money(c.pesewas)}</strong>
            </div>
          ))
        ) : (
          <p>Itemised price not loaded; no amount invented.</p>
        )}
      </Card>
      <Card title="Verification evidence">
        <label className="field">
          Payment evidence
          <select
            aria-label="Payment evidence"
            value={evidenceId}
            onChange={(e) => setEvidence(e.target.value)}
          >
            <option value="">Select evidence</option>
            {evidence.map((e) => (
              <option key={e.id}>{e.id}</option>
            ))}
          </select>
        </label>
        {evidence.map((e) => (
          <div className="record-row" key={e.id}>
            <strong>
              {e.id} · {e.result}
            </strong>
            <span>
              {e.providerRef ?? "Missing reference"} · {money(e.amountPesewas)}{" "}
              · {e.currency}
            </span>
            <span>
              {e.source} · {e.time}
            </span>
          </div>
        ))}
        {!evidence.length && (
          <p>
            Imported accepted source only; no new verification fixture loaded.
          </p>
        )}
        <label className="field">
          Payment review note
          <textarea value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
        <div className="dialog-actions">
          <Button
            onClick={() =>
              setReview({
                kind: "payment-observe",
                paymentId: id,
                evidenceId,
                note,
              })
            }
          >
            Record evidence observation
          </Button>
          <Button
            onClick={() =>
              setReview({
                kind: "payment-verify",
                paymentId: id,
                evidenceId,
                note,
              })
            }
          >
            Review synthetic verification
          </Button>
        </div>
      </Card>
      <Card title="Refund history">
        {refunds.length ? (
          refunds.map((r) => (
            <p key={r.id}>
              <Link to={"/refunds/" + r.id}>{r.id}</Link> ·{" "}
              {refundState(s, r.id)} · Requested {money(r.requestedPesewas)} ·
              Confirmed{" "}
              {money(
                s.financialEvents.find(
                  (e) => e.sourceId === r.id && e.kind === "Refund confirmed",
                )?.amountPesewas ?? 0,
              )}
            </p>
          ))
        ) : (
          <p>No refund request recorded.</p>
        )}
      </Card>
      <Investigation sourceId={id} />
      <Timeline sourceId={id} />
      {receipt && (
        <Dialog title="Mock paid receipt" onClose={() => setReceipt(false)}>
          <h3>{p.id}</h3>
          <p>
            Verified synthetic payment · {p.currency} · {p.time}
          </p>
          <p>
            {s.customers.find((c) => c.id === p.customerId)?.name} ·{" "}
            {p.bookingId ?? p.periodId ?? p.studyRef}
          </p>
          {p.snapshot.charges.map((c, i) => (
            <p key={i}>
              {c.label} · {money(c.pesewas)}
            </p>
          ))}
          <strong>Original paid {money(p.snapshot.amountPesewas)}</strong>
          <p>
            Confirmed refunds {money(p.refunded)} · Net retained{" "}
            {money(p.retained)}
          </p>
          <p>
            {p.providerRef ?? "Provider reference not loaded"} · Mock preview;
            no provider communication.
          </p>
        </Dialog>
      )}
      {review && (
        <FinanceReview
          change={review}
          onClose={() => setReview(null)}
          onSaved={() => setReview(null)}
        />
      )}
    </>
  );
}
export function Refunds() {
  const s = useWorkspace().business,
    [params] = useSearchParams();
  const list = s.refundRequests.filter((r) => {
    const p = s.financialPayments.find((p) => p.id === r.paymentId)!;
    return (
      (!params.get("status") ||
        refundState(s, r.id) === params.get("status")) &&
      (!params.get("date") ||
        s.financialEvents.some(
          (e) => e.sourceId === r.id && e.time.startsWith(params.get("date")!),
        )) &&
      (
        r.id +
        " " +
        r.paymentId +
        " " +
        r.reason +
        " " +
        s.customers.find((c) => c.id === p.customerId)?.name
      )
        .toLowerCase()
        .includes((params.get("q") ?? "").toLowerCase())
    );
  });
  return (
    <>
      <Heading title="Refunds" />
      <Filters
        label="Search refund, customer or payment"
        statuses={[
          "requested",
          "approved",
          "processing",
          "failed",
          "uncertain",
          "confirmed",
        ]}
      >
        <Link className="button primary" to="/refunds/new">
          New refund request
        </Link>
      </Filters>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Refund / customer",
                "Original payment / service",
                "Requested",
                "Confirmed returned",
                "State / authority",
                "Action",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.id}>
                <td>
                  {r.id}
                  <small>
                    {s.customers.find((c) => c.id === r.customerId)?.name}
                  </small>
                </td>
                <td>
                  <Link to={"/payments/" + r.paymentId}>{r.paymentId}</Link>
                  <small>{r.serviceLine}</small>
                </td>
                <td>{money(r.requestedPesewas)}</td>
                <td>
                  {money(
                    s.financialEvents.find(
                      (e) =>
                        e.sourceId === r.id && e.kind === "Refund confirmed",
                    )?.amountPesewas ?? 0,
                  )}
                </td>
                <td>
                  {refundState(s, r.id)}
                  <small>
                    {s.financialEvents.find(
                      (e) =>
                        e.sourceId === r.id && e.kind === "Refund approved",
                    )?.authorityId ?? "No accepted approval · O3/O6 unresolved"}
                  </small>
                </td>
                <td>
                  <Link to={"/refunds/" + r.id}>Open refund {r.id}</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!list.length && <p className="state-panel">No refunds match.</p>}
      </div>
    </>
  );
}
export function RefundDetails() {
  const { id } = useParams();
  return id === "new" ? (
    <RefundRequestEditor />
  ) : (
    <RefundRecord key={id} id={id ?? ""} />
  );
}
function RefundRequestEditor() {
  const s = useWorkspace().business,
    [params] = useSearchParams(),
    navigate = useNavigate(),
    eligible = s.financialPayments.filter((p) => paymentView(s, p.id)?.receipt),
    [paymentId, setPayment] = useState(
      params.get("payment") ?? eligible[0]?.id ?? "",
    ),
    [intent, setIntent] = useState(""),
    [amount, setAmount] = useState("7.00"),
    [line, setLine] = useState("Bin washing"),
    [reason, setReason] = useState(""),
    [id] = useState(() => "RF-" + crypto.randomUUID()),
    [review, setReview] = useState(false),
    p = s.financialPayments.find((p) => p.id === paymentId);
  return (
    <>
      <Heading title="Request refund" />
      <Link to="/refunds">Back to refunds</Link>
      <Card title="Refund request">
        <label className="field">
          Verified payment
          <select
            aria-label="Verified payment"
            value={paymentId}
            onChange={(e) => setPayment(e.target.value)}
          >
            {eligible.map((p) => (
              <option key={p.id}>{p.id}</option>
            ))}
          </select>
        </label>
        <label className="field">
          Commercial refund intent
          <input value={intent} onChange={(e) => setIntent(e.target.value)} />
        </label>
        <label className="field">
          Service line
          <input value={line} onChange={(e) => setLine(e.target.value)} />
        </label>
        <label className="field">
          Requested amount GH₵
          <input
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
        <label className="field">
          Refund reason
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </label>
        <p>
          Request only · real eligibility and approval authority remain
          unresolved.
        </p>
        <Button onClick={() => setReview(true)}>Review refund request</Button>
      </Card>
      {review && (
        <FinanceReview
          change={{
            kind: "refund-request",
            record: {
              id,
              paymentId,
              customerId: p?.customerId ?? "",
              intentKey: intent.trim(),
              requestedPesewas: parsePesewas(amount) ?? Number.NaN,
              serviceLine: line.trim(),
              reason,
            },
          }}
          onClose={() => setReview(false)}
          onSaved={() => navigate("/refunds/" + id)}
        />
      )}
    </>
  );
}
function RefundRecord({ id }: { id: string }) {
  const s = useWorkspace().business,
    r = s.refundRequests.find((r) => r.id === id),
    p = r ? paymentView(s, r.paymentId) : undefined,
    [amount, setAmount] = useState(decimalAmount(r?.requestedPesewas ?? 0)),
    [authorityId, setAuthority] = useState(""),
    [note, setNote] = useState(""),
    [evidenceId, setEvidence] = useState(
      s.refundEvidence.find((e) => e.refundId === id)?.id ?? "",
    ),
    [review, setReview] = useState<FinanceChange | null>(null);
  if (!r || !p)
    return (
      <>
        <Heading title="Refund unavailable" />
        <Link to="/refunds">Back to refunds</Link>
      </>
    );
  const approved = s.financialEvents.find(
      (e) => e.sourceId === id && e.kind === "Refund approved",
    ),
    confirmed =
      s.financialEvents.find(
        (e) => e.sourceId === id && e.kind === "Refund confirmed",
      )?.amountPesewas ?? 0;
  return (
    <>
      <Heading title="Refund details" />
      <div className="booking-toolbar">
        <Link className="button secondary" to="/refunds">
          Back to refunds
        </Link>
        <Link className="button secondary" to={"/payments/" + p.id}>
          Original payment {p.id}
        </Link>
      </div>
      <SourceLinks p={p} />
      <h2>
        {r.id} · {refundState(s, r.id)}
      </h2>
      <div className="details-grid">
        <Card title="Refund review">
          <Data
            rows={[
              [
                "Customer",
                s.customers.find((c) => c.id === r.customerId)?.name,
              ],
              ["Original paid", money(p.snapshot.amountPesewas)],
              [
                "All previously confirmed refunds",
                money(confirmedRefund(s, p.id)),
              ],
              ["Remaining retained", money(p.retained)],
              [
                "Other active refund reservations",
                money(refundHeld(s, p.id, r.id)),
              ],
              ["Requested", money(r.requestedPesewas)],
              [
                "Approved",
                approved ? money(approved.amountPesewas) : "Not approved",
              ],
              ["This refund confirmed", money(confirmed)],
              ["Service line", r.serviceLine],
              ["Reason", r.reason],
            ]}
          />
        </Card>
        <Card title="Case authority / processing">
          <p>{approved?.authorityId ?? "No accepted approval"}</p>
          <p>
            O3/O6 real eligibility and staff thresholds remain unresolved.
            Test-only case authority is not permanent policy.
          </p>
          <label className="field">
            Test case authorisation
            <select
              aria-label="Test case authorisation"
              value={authorityId}
              onChange={(e) => setAuthority(e.target.value)}
            >
              <option value="">Select test-only case</option>
              {s.refundAuthorities
                .filter((a) => a.refundId === id)
                .map((a) => (
                  <option key={a.id}>{a.id}</option>
                ))}
            </select>
          </label>
          <label className="field">
            Approval amount GH₵
            <input
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </label>
          <label className="field">
            Synthetic refund confirmation
            <select
              aria-label="Synthetic refund confirmation"
              value={evidenceId}
              onChange={(e) => setEvidence(e.target.value)}
            >
              <option value="">Select confirmation</option>
              {s.refundEvidence
                .filter((e) => e.refundId === id)
                .map((e) => (
                  <option key={e.id}>{e.id}</option>
                ))}
            </select>
          </label>
          <label className="field">
            Refund review note
            <textarea value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
        </Card>
      </div>
      <div className="dialog-actions">
        <Button
          onClick={() =>
            setReview({
              kind: "refund-approve",
              refundId: id,
              authorityId,
              amountPesewas: parsePesewas(amount) ?? Number.NaN,
              note,
            })
          }
        >
          Review test-only approval
        </Button>
        <Button
          onClick={() =>
            setReview({ kind: "refund-process", refundId: id, note })
          }
        >
          Simulate refund processing
        </Button>
        <Button
          onClick={() => setReview({ kind: "refund-fail", refundId: id, note })}
        >
          Record processing failure
        </Button>
        <Button
          onClick={() =>
            setReview({ kind: "refund-uncertain", refundId: id, note })
          }
        >
          Record uncertain result
        </Button>
        <Button
          variant="primary"
          onClick={() =>
            setReview({
              kind: "refund-confirm",
              refundId: id,
              evidenceId,
              note,
            })
          }
        >
          Confirm simulated refund
        </Button>
      </div>
      <p>
        Collection, washing, original return and temporary retrieval are
        unchanged by financial actions.
      </p>
      <Investigation sourceId={id} />
      <Timeline sourceId={id} />
      {review && (
        <FinanceReview
          change={review}
          onClose={() => setReview(null)}
          onSaved={() => setReview(null)}
        />
      )}
    </>
  );
}
export function Reconciliation() {
  const s = useWorkspace().business,
    [params] = useSearchParams(),
    q = (params.get("q") ?? "").toLowerCase();
  const list = s.settlements.filter(
    (b) =>
      (!params.get("date") || b.date === params.get("date")) &&
      (!params.get("status") ||
        (settlementTotals(s, b.id).match ? "Matched" : "Unresolved") ===
          params.get("status")) &&
      (
        b.id +
        " " +
        b.providerRef +
        " " +
        s.settlementItems
          .filter((i) => i.settlementId === b.id)
          .map((i) => i.paymentId)
          .join(" ")
      )
        .toLowerCase()
        .includes(q),
  );
  return (
    <>
      <Heading title="Payment reconciliation" />
      <Filters
        label="Search payment, settlement or provider reference"
        statuses={["Matched", "Unresolved"]}
      />
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Settlement / source payments",
                "Gross / fees",
                "Expected transfer",
                "Match state",
                "Destination / date",
                "Action",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((b) => {
              const t = settlementTotals(s, b.id);
              return (
                <tr key={b.id}>
                  <td>
                    {b.id}
                    <small>{t.items.map((i) => i.paymentId).join(" + ")}</small>
                  </td>
                  <td>
                    {money(t.gross)}
                    <small>Fees {money(t.fees)}</small>
                  </td>
                  <td>{money(t.net)}</td>
                  <td>
                    {t.match
                      ? "Matched · transfer only"
                      : t.net === null
                        ? "Fee/net unresolved"
                        : "Unmatched evidence"}
                  </td>
                  <td>
                    {b.destination}
                    <small>{b.date}</small>
                  </td>
                  <td>
                    <Link to={"/settlements/" + b.id}>
                      Open settlement {b.id}
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!list.length && <p className="state-panel">No settlements match.</p>}
      </div>
      <Card title="Statement evidence">
        <div className="table-scroll">
          <table className="operations-table">
            <thead>
              <tr>
                {[
                  "Evidence / provider reference",
                  "Statement amount",
                  "Eligible settlement",
                  "Accepted allocation",
                  "Unmatched evidence",
                ].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.statementEvidence
                .filter((e) =>
                  (e.id + " " + e.providerRef).toLowerCase().includes(q),
                )
                .map((e) => {
                  const used = s.financialEvents
                    .flatMap((x) => x.allocations)
                    .filter((a) => a.statementId === e.id)
                    .reduce((n, a) => n + a.pesewas, 0);
                  return (
                    <tr key={e.id}>
                      <td>
                        {e.id}
                        <small>{e.providerRef}</small>
                      </td>
                      <td>{money(e.amountPesewas)}</td>
                      <td>
                        {e.eligibleSettlementIds.map((id) => (
                          <Link key={id} to={"/settlements/" + id}>
                            {id}
                          </Link>
                        ))}
                      </td>
                      <td>{money(used)}</td>
                      <td>{money(e.amountPesewas - used)}</td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </Card>
      <Card title="Payment evidence review">
        {s.financialPayments
          .filter((p) => !paymentView(s, p.id)?.verified)
          .map((p) => (
            <p key={p.id}>
              <Link to={"/payments/" + p.id}>{p.id}</Link> ·{" "}
              {paymentView(s, p.id)?.state}
            </p>
          ))}
        <p>
          Duplicate provider observations remain linked to their original
          commercial payment. Matching a payout is not additional earned revenue
          or bank verification.
        </p>
      </Card>
    </>
  );
}
export function SettlementDetails() {
  const { id } = useParams();
  return <SettlementRecord key={id} id={id ?? ""} />;
}
function SettlementRecord({ id }: { id: string }) {
  const s = useWorkspace().business,
    b = s.settlements.find((b) => b.id === id),
    totals = settlementTotals(s, id),
    [allocations, setAllocations] = useState<Record<string, string>>({}),
    [note, setNote] = useState(""),
    [review, setReview] = useState(false);
  if (!b)
    return (
      <>
        <Heading title="Settlement unavailable" />
        <Link to="/reconciliation">Back to reconciliation</Link>
      </>
    );
  const eligible = s.statementEvidence.filter((e) =>
    e.eligibleSettlementIds.includes(id),
  );
  return (
    <>
      <Heading title="Settlement details" />
      <Link className="button secondary" to="/reconciliation">
        Back to reconciliation
      </Link>
      <h2>
        {b.id} ·{" "}
        {totals.match ? "Matched · synthetic transfer evidence" : "Unresolved"}
      </h2>
      <div className="details-grid">
        <Card title="Payout components">
          <Data
            rows={[
              ["Gross customer payments", money(totals.gross)],
              ["Provider fees", money(totals.fees)],
              ["Historical refunds deducted", money(totals.refundDeductions)],
              ["Net expected transfer", money(totals.net)],
              ["Provider reference", b.providerRef],
              ["Destination reference", b.destination],
              ["Date", b.date],
            ]}
          />
        </Card>
        <Card title="Statement comparison">
          {eligible.map((e) => (
            <div className="record-row" key={e.id}>
              <strong>
                {e.id} · {money(e.amountPesewas)}
              </strong>
              <span>
                Difference from expected:{" "}
                {totals.net === null
                  ? "Unresolved"
                  : money(e.amountPesewas - totals.net)}
              </span>
              <span>{e.source}</span>
            </div>
          ))}
          {totals.match && (
            <p>
              Accepted match {totals.match.id} ·{" "}
              {money(totals.match.amountPesewas)}. No additional customer sale.
            </p>
          )}
          <p>
            {b.scope}. Real bank/MoMo verification and A49 cashbook remain
            outside this milestone.
          </p>
        </Card>
      </div>
      <Card title="Included customer payments">
        {totals.items.map((i) => (
          <div className="record-row" key={i.id}>
            <Link to={"/payments/" + i.paymentId}>{i.paymentId}</Link>
            <span>
              Gross {money(i.grossPesewas)} · Fee {money(i.feePesewas)}
            </span>
            <span>
              Later confirmed refunds {money(confirmedRefund(s, i.paymentId))} ·
              historical payout unchanged
            </span>
          </div>
        ))}
      </Card>
      <Card title="Review statement match">
        <div className="table-scroll">
          <table className="operations-table financial-allocation-table">
            <thead>
              <tr>
                {[
                  "Use evidence",
                  "Provider / destination",
                  "Available statement amount",
                  "Allocation GH₵",
                ].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.statementEvidence.map((e) => (
                <tr key={e.id}>
                  <td>
                    <label>
                      <input
                        type="checkbox"
                        aria-label={"Use " + e.id}
                        checked={e.id in allocations}
                        onChange={(ev) =>
                          setAllocations((a) => {
                            const n = { ...a };
                            if (ev.target.checked)
                              n[e.id] = decimalAmount(e.amountPesewas);
                            else delete n[e.id];
                            return n;
                          })
                        }
                      />
                      {e.id}
                    </label>
                  </td>
                  <td>
                    {e.providerRef}
                    <small>
                      {e.destination} · {e.currency}
                    </small>
                  </td>
                  <td>{money(e.amountPesewas)}</td>
                  <td>
                    <small>{e.id}</small>
                    <input
                      aria-label={"Allocation " + e.id}
                      inputMode="decimal"
                      disabled={!(e.id in allocations)}
                      value={allocations[e.id] ?? ""}
                      onChange={(ev) =>
                        setAllocations({
                          ...allocations,
                          [e.id]: ev.target.value,
                        })
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <label className="field">
          Settlement match reason
          <textarea value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
        <Button variant="primary" onClick={() => setReview(true)}>
          Review statement match
        </Button>
      </Card>
      <Investigation sourceId={id} />
      <Timeline sourceId={id} />
      {review && (
        <FinanceReview
          change={{
            kind: "settlement-match",
            settlementId: id,
            allocations: Object.entries(allocations).map(
              ([statementId, value]) => ({
                statementId,
                pesewas: parsePesewas(value) ?? Number.NaN,
              }),
            ),
            note,
          }}
          onClose={() => setReview(false)}
          onSaved={() => setReview(false)}
        />
      )}
    </>
  );
}
export function FinancialSummary() {
  const s = useWorkspace().business,
    ops = financialSnapshot(s, "Operational source"),
    study = financialSnapshot(s, "B07 financial study"),
    batch = settlementTotals(s, "SET-DEMO-01");
  return (
    <Card title="Payment and settlement evidence">
      <Data
        rows={[
          ["Operational receipts · known amounts", money(ops.gross)],
          ["Operational confirmed refunds", money(ops.refunds)],
          ["Operational retained · known amounts", money(ops.retained)],
          ["B07 study receipts · separate scope", money(study.gross)],
          ["SET-DEMO-01 gross", money(batch.gross)],
          ["SET-DEMO-01 fees", money(batch.fees)],
          ["SET-DEMO-01 transfer · not new sales", money(batch.net)],
        ]}
      />
      <p>
        {ops.unknownAccepted} accepted sources have amounts not loaded.
        Statements, receipts and refunds are separate; this is not company
        profit or accounting close.
      </p>
      <Link to="/payments">Inspect financial records</Link>
    </Card>
  );
}
