import { useState, type ReactNode } from "react";
import { Link, useParams, useSearchParams, useNavigate } from "react-router";
import {
  treasuryRecords,
  treasuryProblems,
  treasurySource,
  periodState,
  salaryView,
  salaryPaymentState,
  fundView,
  floatAttemptState,
  transferState,
  moneySources,
  accountView,
  companyMoney,
  settlementTotals,
  parsePesewas,
  money as formatMoney,
  type TreasuryChange,
  type MoneySource,
  type Outcome,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta } from "../data/commands";
import { PageHeading } from "../components/Layout";
import { Card, Button, Dialog } from "../components/ui";
import { Feedback } from "../components/operations";
const money = (n: number | null) =>
    n !== null && !Number.isSafeInteger(n) ? "Invalid amount" : formatMoney(n),
  amount = (v: string) => parsePesewas(v) ?? NaN,
  uid = (p: string) => p + "-" + crypto.randomUUID();
const stateLabel = (s: string) =>
  ({
    process: "Processing",
    fail: "Failed",
    confirm: "Confirmed",
    issue: "Issued",
    approve: "Approved",
    requested: "Requested",
    pending: "Pending",
    uncertain: "Uncertain",
    none: "Not started",
    start: "Pending settlement",
  })[s] ?? s;
function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="field">
      {label}
      <input
        aria-label={label}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly (readonly [string, string])[];
}) {
  return (
    <label className="field">
      {label}
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map(([id, name]) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
function Data({ rows }: { rows: readonly (readonly [string, ReactNode])[] }) {
  return (
    <dl className="detail-list">
      {rows.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
function Heading({
  title,
  children,
  accounts = false,
}: {
  title: string;
  children: ReactNode;
  accounts?: boolean;
}) {
  const m = useWorkspace();
  return (
    <>
      <PageHeading title={title} date="2027-02-17" />
      <div className="tabs">
        {[
          ["Salary periods", "/salary-periods"],
          ["Advances & floats", "/staff-funds"],
          ["Money accounts", "/money-accounts"],
        ].map(([label, to]) => (
          <Link className="button secondary" key={to} to={to}>
            {label}
          </Link>
        ))}
      </div>
      {m.actor.permissions.includes(
        accounts ? "money-read" : "payroll-read",
      ) ? (
        children
      ) : (
        <p role="alert">
          {accounts ? "Money-account" : "Payroll and staff-finance"} records are
          restricted in this mock session.
        </p>
      )}
    </>
  );
}
function Review({
  change,
  onClose,
  onSaved,
}: {
  change: TreasuryChange;
  onClose: () => void;
  onSaved: () => void;
}) {
  const m = useWorkspace(),
    s = m.business,
    r = treasuryRecords(s),
    [meta] = useState(() => commandMeta(s.revision, "2027-02-17")),
    [ack, setAck] = useState(false),
    [result, setResult] = useState<Outcome | null>(null),
    errors = treasuryProblems(s, change),
    id = treasurySource(change),
    f = "fundId" in change ? fundView(s, change.fundId) : undefined,
    payment =
      "paymentId" in change
        ? r.payments.find((p) => p.id === change.paymentId)
        : undefined,
    line =
      "lineId" in change
        ? salaryView(s, change.lineId)
        : payment
          ? salaryView(s, payment.lineId)
          : undefined,
    t =
      "transferId" in change
        ? r.transfers.find((t) => t.id === change.transferId)
        : change.kind === "transfer-create"
          ? change.record
          : undefined;
  return (
    <Dialog title="Review payroll or money action" onClose={onClose}>
      <h3>{id}</h3>
      <p>{change.kind.replaceAll("-", " ")}</p>
      {change.kind === "account-draft" && (
        <Data
          rows={[
            ["Account name", change.record.name],
            ["Type", change.record.type],
            ["Currency", change.record.currency],
            ["Opening source", "Unconfigured · no amount inferred"],
            [
              "Aggregate effect",
              "Unresolved until every account has a verified recorded basis",
            ],
          ]}
        />
      )}
      {line && (
        <Data
          rows={[
            ["Employee", line.employeeId],
            ["Original obligation", money(line.original)],
            ["Current obligation", money(line.total)],
            ["Confirmed paid", money(line.paid)],
            ["Unpaid obligation", money(line.outstanding)],
          ]}
        />
      )}{" "}
      {payment && (
        <Data
          rows={[
            ["Payment instruction", payment.reference],
            ["Payment amount", money(payment.amountPesewas)],
            ["Account", payment.accountId],
            [
              "Recorded account balance",
              money(accountView(s, payment.accountId)?.closing ?? null),
            ],
            ["Payment state", stateLabel(salaryPaymentState(s, payment.id))],
          ]}
        />
      )}{" "}
      {f && (
        <Data
          rows={[
            [
              "Staff source",
              f.employeeId + (f.driverId ? " / " + f.driverId : ""),
            ],
            ["Type", f.type],
            ["Requested amount", money(f.amountPesewas)],
            ["Company money account", f.accountId],
            [
              "Recorded source balance",
              money(accountView(s, f.accountId)?.closing ?? null),
            ],
            ["Confirmed issued", money(f.issued)],
            ["Outstanding", money(f.outstanding)],
            ["Current state", stateLabel(f.state)],
          ]}
        />
      )}{" "}
      {t && (
        <Data
          rows={[
            ["From", t.from],
            ["To", t.to],
            ["Transfer", money(t.amountPesewas)],
            [
              "Source recorded balance",
              money(accountView(s, t.from)?.closing ?? null),
            ],
            [
              "Destination recorded balance",
              money(accountView(s, t.to)?.closing ?? null),
            ],
            ["Aggregate before", money(companyMoney(s).total)],
          ]}
        />
      )}{" "}
      {"amountPesewas" in change && (
        <p>Proposed amount {money(change.amountPesewas)}</p>
      )}
      {"evidence" in change && (
        <p>Evidence: {change.evidence || "Not supplied"}</p>
      )}
      {change.kind === "source-link" && (
        <Data
          rows={[
            ["Existing confirmed source", change.sourceKey],
            ["Selected account", change.accountId],
            [
              "Source amount",
              money(
                moneySources(s).find((x) => x.key === change.sourceKey)
                  ?.amountPesewas ?? null,
              ),
            ],
          ]}
        />
      )}{" "}
      {change.kind === "period-save" && (
        <Data
          rows={[
            ["Period", change.record.reference],
            ["Dates", change.record.start + " → " + change.record.end],
            ["Employees", change.record.employeeIds.join(", ")],
            ["Terms", "Unverified · no salary inferred"],
          ]}
        />
      )}{" "}
      {change.kind === "fund-request" && (
        <Data
          rows={[
            ["Type", change.record.type],
            ["Employee", change.record.employeeId],
            ["Amount", money(change.record.amountPesewas)],
            ["Account", change.record.accountId],
            ["Purpose", change.record.purpose],
          ]}
        />
      )}{" "}
      <p>{change.note}</p>
      <p>
        O6/O7 remain unresolved. Only confirmed evidence changes recorded money.
        No automatic wage deduction or additional expense.
      </p>
      {errors.length > 0 && (
        <ul role="alert">
          {errors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      )}
      {change.kind === "period-approve" && (
        <Data
          rows={[
            [
              "Source period",
              r.periods.find((p) => p.id === change.periodId)?.reference,
            ],
            ["Current source review", periodState(s, change.periodId)],
            [
              "Recorded obligations",
              money(
                s.treasuryBase.lines
                  .filter((l) => l.periodId === change.periodId)
                  .reduce((n, l) => n + salaryView(s, l.id)!.total, 0),
              ),
            ],
            [
              "Already confirmed paid",
              money(
                s.treasuryBase.lines
                  .filter((l) => l.periodId === change.periodId)
                  .reduce((n, l) => n + salaryView(s, l.id)!.paid, 0),
              ),
            ],
          ]}
        />
      )}
      {change.kind === "cash-proposal" && (
        <Data
          rows={[
            ["Company account", change.accountId],
            ["Direction", change.direction],
            ["Source reference", change.reference],
            ["Effect", "Pending proposal only · no recorded money change"],
          ]}
        />
      )}
      {change.kind === "cash-confirm" && (
        <Data
          rows={[
            [
              "Proposed account",
              s.treasuryEvents.find(
                (e) =>
                  e.change.kind === "cash-proposal" &&
                  e.change.entryId === change.entryId,
              )?.change.kind === "cash-proposal"
                ? "Office cash · explicit100 funding case"
                : "No matching proposal",
            ],
            [
              "Confirmation effect",
              "Separate owner-funding source; no customer receipt or expense",
            ],
          ]}
        />
      )}
      {"action" in change && "expenseId" in change && change.expenseId && (
        <p>
          Existing expense source {change.expenseId}; no second cost or company
          cash outflow.
        </p>
      )}
      <label className="check-line">
        <input
          type="checkbox"
          checked={ack}
          onChange={(e) => setAck(e.target.checked)}
        />
        I reviewed this synthetic payroll or money action and its separate
        effects
      </label>
      <Feedback result={result} />
      <div className="dialog-actions">
        <Button onClick={onClose}>Back to source</Button>
        <Button
          variant="primary"
          disabled={!ack || errors.length > 0}
          onClick={() => {
            const out = m.execute({
              ...meta,
              type: "treasury",
              change,
              reviewed: true,
            });
            setResult(out);
            if (out.ok) onSaved();
          }}
        >
          Accept treasury change
        </Button>
      </div>
    </Dialog>
  );
}
function useActions() {
  const [change, set] = useState<TreasuryChange | null>(null);
  return {
    review: set,
    overlay: change ? (
      <Review
        change={change}
        onClose={() => set(null)}
        onSaved={() => set(null)}
      />
    ) : null,
  };
}
function History({ id }: { id: string }) {
  const s = useWorkspace().business;
  return (
    <Card title="Treasury source history">
      {s.treasuryEvents
        .filter((e) => treasurySource(e.change) === id)
        .map((e) => (
          <div className="record-row" key={e.id}>
            <strong>{e.change.kind.replaceAll("-", " ")}</strong>
            <span>
              {e.time} · {e.actor}
            </span>
            <span>{e.change.note}</span>
            {"evidence" in e.change && (
              <span>Evidence {e.change.evidence}</span>
            )}
            {"amountPesewas" in e.change && (
              <span>{money(e.change.amountPesewas)}</span>
            )}
          </div>
        ))}
    </Card>
  );
}
function Note({
  id,
  onReview,
}: {
  id: string;
  onReview: (c: TreasuryChange) => void;
}) {
  const [note, set] = useState("");
  return (
    <Card title="Investigation">
      <Field label={"Investigation note " + id} value={note} onChange={set} />
      <Button
        onClick={() => onReview({ kind: "treasury-note", sourceId: id, note })}
      >
        Review investigation {id}
      </Button>
    </Card>
  );
}
function PeriodEditor({ onReview }: { onReview: (c: TreasuryChange) => void }) {
  const s = useWorkspace().business,
    [id] = useState(() => uid("SAL")),
    [reference, setRef] = useState(""),
    [start, st] = useState("2027-04-01"),
    [end, en] = useState("2027-04-30"),
    [employees, setEmployees] = useState<string[]>([]),
    [note, setNote] = useState("");
  return (
    <Card title="Salary period draft">
      <Field
        label="Salary period reference"
        value={reference}
        onChange={setRef}
      />
      <div className="form-grid">
        <Field
          label="Salary period start"
          type="date"
          value={start}
          onChange={st}
        />
        <Field
          label="Salary period end"
          type="date"
          value={end}
          onChange={en}
        />
      </div>
      <fieldset>
        <legend>Included employees</legend>
        {s.employees.map((e) => (
          <label className="check-line" key={e.id}>
            <input
              type="checkbox"
              checked={employees.includes(e.id)}
              onChange={(ev) =>
                setEmployees(
                  ev.target.checked
                    ? [...employees, e.id]
                    : employees.filter((x) => x !== e.id),
                )
              }
            />
            {e.id} · {s.persons.find((p) => p.id === e.personId)?.name}
          </label>
        ))}
      </fieldset>
      <p>
        New periods have unverified effective terms; no salary is generated from
        job titles.
      </p>
      <Field label="Salary period reason" value={note} onChange={setNote} />
      <Button
        onClick={() =>
          onReview({
            kind: "period-save",
            record: {
              id,
              reference,
              start,
              end,
              employeeIds: employees,
              initial: "Draft",
            },
            note,
          })
        }
      >
        Review period draft
      </Button>
    </Card>
  );
}
export function SalaryPeriods() {
  const s = useWorkspace().business,
    r = treasuryRecords(s),
    [q, setQ] = useSearchParams(),
    [editor, setEditor] = useState(false),
    [change, setChange] = useState<TreasuryChange | null>(null),
    navigate = useNavigate();
  return (
    <Heading title="Salary periods">
      <div className="form-grid">
        <Field
          label="Find salary period or employee"
          value={q.get("q") ?? ""}
          onChange={(v) => setQ({ ...Object.fromEntries(q), q: v })}
        />
        <Select
          label="Salary period state"
          value={q.get("status") ?? ""}
          onChange={(v) => setQ({ ...Object.fromEntries(q), status: v })}
          options={["", "Draft", "Source review", "Approved"].map((v) => [
            v,
            v || "All states",
          ])}
        />
      </div>
      <Button variant="primary" onClick={() => setEditor(!editor)}>
        Create period draft
      </Button>
      {editor && <PeriodEditor onReview={setChange} />}
      <p id="salary-table-help" className="table-context">
        Scroll horizontally for more columns.
      </p>
      <div
        className="table-scroll"
        role="region"
        aria-label="Salary periods table"
        aria-describedby="salary-table-help"
        tabIndex={0}
      >
        <table className="treasury-data-table">
          <thead>
            <tr>
              {[
                "Period",
                "Employees / review",
                "Obligations",
                "Confirmed paid",
                "Unpaid",
              ].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {r.periods
              .filter(
                (p) =>
                  (
                    p.reference +
                    " " +
                    p.id +
                    " " +
                    p.employeeIds
                      .map(
                        (id) =>
                          s.persons.find(
                            (x) =>
                              x.id ===
                              s.employees.find((e) => e.id === id)?.personId,
                          )?.name,
                      )
                      .join(" ")
                  )
                    .toLowerCase()
                    .includes((q.get("q") ?? "").toLowerCase()) &&
                  (!q.get("status") ||
                    periodState(s, p.id) === q.get("status")),
              )
              .map((p) => {
                const lines = s.treasuryBase.lines
                  .filter((l) => l.periodId === p.id)
                  .map((l) => salaryView(s, l.id)!);
                return (
                  <tr key={p.id}>
                    <td>
                      <Link to={"/salary-periods/" + p.id}>{p.reference}</Link>
                      <small>
                        {p.start} → {p.end}
                      </small>
                    </td>
                    <td>
                      {p.employeeIds.length} employee(s)
                      <small>{periodState(s, p.id)}</small>
                    </td>
                    <td>
                      {lines.length
                        ? money(lines.reduce((n, l) => n + l.total, 0))
                        : "Terms unverified"}
                    </td>
                    <td>
                      {lines.length
                        ? money(lines.reduce((n, l) => n + l.paid, 0))
                        : "No payment"}
                    </td>
                    <td>
                      {lines.length
                        ? money(lines.reduce((n, l) => n + l.outstanding, 0))
                        : "Not calculated"}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
      {change && (
        <Review
          change={change}
          onClose={() => setChange(null)}
          onSaved={() => {
            const id = treasurySource(change);
            setChange(null);
            navigate("/salary-periods/" + id);
          }}
        />
      )}
    </Heading>
  );
}
function SalaryLinePanel({
  lineId,
  onReview,
}: {
  lineId: string;
  onReview: (c: TreasuryChange) => void;
}) {
  const s = useWorkspace().business,
    r = treasuryRecords(s),
    line = salaryView(s, lineId)!,
    employee = s.employees.find((e) => e.id === line.employeeId),
    [reason, setReason] = useState(""),
    [proposal, setProposal] = useState("1650.00"),
    [newAmount, na] = useState(""),
    [reference, ref] = useState(""),
    [instructionId] = useState(() => uid("SALPAY"));
  return (
    <Card
      title={
        s.persons.find((p) => p.id === employee?.personId)?.name ??
        line.employeeId
      }
    >
      <Data
        rows={[
          [
            "Employee",
            <Link to={"/employees/" + line.employeeId}>{line.employeeId}</Link>,
          ],
          ["Base salary", money(line.basePesewas)],
          ...line.components.map((a) => [a.label, money(a.current)] as const),
          ["Original source obligation", money(line.original)],
          ["Current obligation", money(line.total)],
          ["Confirmed salary paid", money(line.paid)],
          ["Unpaid salary obligation", money(line.outstanding)],
          ["Terms / source", line.source],
        ]}
      />
      <Field
        label={"Salary action reason " + lineId}
        value={reason}
        onChange={setReason}
      />
      {r.payments
        .filter((p) => p.lineId === lineId)
        .map((p) => (
          <div className="record-row" key={p.id}>
            <strong>
              {p.id} · {stateLabel(salaryPaymentState(s, p.id))}
            </strong>
            <span>
              {p.reference} · {money(p.amountPesewas)} · {p.accountId}
            </span>
            <span>
              {p.inOpeningBasis
                ? "Historical payment included in opening basis; no new cashbook posting"
                : (p.evidence ??
                  (s.treasuryEvents.find(
                    (e) =>
                      e.change.kind === "salary-confirm" &&
                      e.change.paymentId === p.id,
                  )?.change.kind === "salary-confirm"
                    ? "Accepted confirmation in history"
                    : "No confirmed payment evidence"))}
            </span>
            <div className="dialog-actions">
              {(["process", "fail", "uncertain", "confirm"] as const).map(
                (action) => (
                  <Button
                    key={action}
                    onClick={() =>
                      onReview(
                        action === "confirm"
                          ? {
                              kind: "salary-confirm",
                              paymentId: p.id,
                              evidence:
                                p.id === "SALPAY-YAW-500"
                                  ? "CONFIRM-YAW-500"
                                  : (p.evidence ?? ""),
                              note: reason,
                            }
                          : {
                              kind: ("salary-" + action) as
                                | "salary-process"
                                | "salary-fail"
                                | "salary-uncertain",
                              paymentId: p.id,
                              note: reason,
                            },
                      )
                    }
                  >
                    {action === "process"
                      ? "Simulate salary processing"
                      : action === "fail"
                        ? "Record salary failure"
                        : action === "uncertain"
                          ? "Record salary uncertainty"
                          : "Review salary confirmation"}{" "}
                    {p.id}
                  </Button>
                ),
              )}
            </div>
            <Link to={"/money-accounts?source=" + p.id}>
              Open cashbook source
            </Link>
            <History id={p.id} />
          </div>
        ))}
      <details>
        <summary>Propose salary correction</summary>
        <Field
          label={"Proposed salary amount GH₵ " + lineId}
          value={proposal}
          onChange={setProposal}
        />
        <Button
          onClick={() =>
            onReview({
              kind: "salary-proposal",
              lineId,
              amountPesewas: amount(proposal),
              note: reason,
            })
          }
        >
          Review correction proposal {lineId}
        </Button>
        {lineId === "SAL-YAW-FEB" && (
          <Button
            onClick={() =>
              onReview({
                kind: "salary-correct",
                lineId,
                componentId: "ADJUSTMENT",
                amountPesewas: 5000,
                authorityId: "APR-SAL-FEB-01",
                note: reason,
              })
            }
          >
            Recheck original correction
          </Button>
        )}
        <p>
          Proposals alter no wages. The original 1,700→1,650 correction is
          already retained once.
        </p>
      </details>
      <details>
        <summary>New pending salary instruction</summary>
        <Field
          label={"Salary instruction reference " + lineId}
          value={reference}
          onChange={ref}
        />
        <Field
          label={"Salary instruction amount GH₵ " + lineId}
          value={newAmount}
          onChange={na}
        />
        <Button
          onClick={() =>
            onReview({
              kind: "salary-instruction",
              record: {
                id: instructionId,
                lineId,
                accountId: "MOMO-DEMO-B",
                amountPesewas: amount(newAmount),
                reference,
                initial: "Pending",
                evidence: null,
                inOpeningBasis: false,
              },
              note: reason,
            })
          }
        >
          Review pending salary instruction {lineId}
        </Button>
      </details>
      <History id={lineId} />
    </Card>
  );
}
export function SalaryPeriodReview() {
  const { id = "" } = useParams(),
    s = useWorkspace().business,
    p = treasuryRecords(s).periods.find((p) => p.id === id),
    { review, overlay } = useActions(),
    [reason, setReason] = useState("");
  return (
    <Heading title="Salary period review">
      <Link to="/salary-periods">Back to periods</Link>
      {!p ? (
        <p>Salary period unavailable.</p>
      ) : (
        <>
          <Card title={p.reference}>
            <Data
              rows={[
                ["Period identity", p.id],
                ["Dates", p.start + " → " + p.end],
                ["Review state", periodState(s, id)],
                ["Employees", p.employeeIds.join(", ")],
              ]}
            />
            <Field
              label="Period approval reason"
              value={reason}
              onChange={setReason}
            />
            <Button
              onClick={() =>
                review({ kind: "period-approve", periodId: id, note: reason })
              }
            >
              Review salary source approval
            </Button>
          </Card>
          {s.treasuryBase.lines
            .filter((l) => l.periodId === id)
            .map((l) => (
              <SalaryLinePanel key={l.id} lineId={l.id} onReview={review} />
            ))}
          {!s.treasuryBase.lines.some((l) => l.periodId === id) && (
            <p>
              Effective salary terms unverified. No obligation, payment or
              deduction has been generated.
            </p>
          )}
          <History id={id} />
          {overlay}
        </>
      )}
    </Heading>
  );
}
function FundPanel({
  id,
  onReview,
}: {
  id: string;
  onReview: (c: TreasuryChange) => void;
}) {
  const s = useWorkspace().business,
    f = fundView(s, id)!,
    [note, nt] = useState(""),
    [recovery, setRecovery] = useState("100.00");
  return (
    <Card title={f.type + " · " + id}>
      <Data
        rows={[
          [
            "Employee",
            <Link to={"/employees/" + f.employeeId}>{f.employeeId}</Link>,
          ],
          [
            "Driver",
            f.driverId ? (
              <Link to={"/drivers/" + f.driverId}>{f.driverId}</Link>
            ) : (
              "Not an operational float"
            ),
          ],
          [
            "Work source",
            f.bookingId ? (
              <Link to={"/bookings/" + f.bookingId}>{f.bookingId}</Link>
            ) : (
              "No operational work link"
            ),
          ],
          ["Purpose", f.purpose],
          ["Requested", money(f.amountPesewas)],
          ["Issue state", stateLabel(f.state)],
          ["Confirmed issued", money(f.issued)],
          ["Recovered", money(f.recovered)],
          ["Supported spending", money(f.spent)],
          ["Returned cash", money(f.returned)],
          ["Outstanding", money(f.outstanding)],
        ]}
      />
      <Field label={"Fund action reason " + id} value={note} onChange={nt} />
      <div className="dialog-actions">
        {(["approve", "process", "fail", "uncertain", "issue"] as const).map(
          (action) => (
            <Button
              key={action}
              onClick={() =>
                onReview(
                  action === "issue"
                    ? {
                        kind: "fund-issue",
                        fundId: id,
                        evidence:
                          f.type === "Advance"
                            ? "ISSUE-ADV-300"
                            : "ISSUE-FLOAT-200",
                        note,
                      }
                    : {
                        kind: ("fund-" + action) as
                          | "fund-approve"
                          | "fund-process"
                          | "fund-fail"
                          | "fund-uncertain",
                        fundId: id,
                        note,
                      },
                )
              }
            >
              {action === "approve"
                ? "Review fund approval"
                : action === "process"
                  ? "Simulate fund processing"
                  : action === "fail"
                    ? "Record issue failure"
                    : action === "uncertain"
                      ? "Record issue uncertainty"
                      : "Confirm synthetic issue"}{" "}
              {id}
            </Button>
          ),
        )}
      </div>
      {f.type === "Advance" ? (
        <>
          <Field
            label="Voluntary recovery amount GH₵"
            value={recovery}
            onChange={setRecovery}
          />
          <Button
            onClick={() =>
              onReview({
                kind: "recovery-propose",
                fundId: id,
                amountPesewas: amount(recovery),
                evidence: "VOLUNTARY-RECOVERY-100",
                note,
              })
            }
          >
            Review recovery proposal
          </Button>
          <Button
            onClick={() =>
              onReview({
                kind: "recovery-confirm",
                fundId: id,
                amountPesewas: amount(recovery),
                evidence: "VOLUNTARY-RECOVERY-100",
                note,
              })
            }
          >
            Confirm voluntary recovery
          </Button>
          <p>Outstanding advance is not deducted from salary.</p>
        </>
      ) : (
        <>
          {(["Spending", "Return"] as const).map((action) => (
            <div className="record-row" key={action}>
              <strong>
                {action} · {stateLabel(floatAttemptState(s, id, action))}
              </strong>
              <span>
                Case amount {money(action === "Spending" ? 12000 : 5000)}
              </span>
              {action === "Spending" && (
                <Link to="/expenses/EXP-FLOAT-120">
                  Open existing supported expense EXP-FLOAT-120
                </Link>
              )}
              <div className="dialog-actions">
                <Button
                  onClick={() =>
                    onReview({
                      kind: "float-start",
                      fundId: id,
                      action,
                      amountPesewas: action === "Spending" ? 12000 : 5000,
                      expenseId: action === "Spending" ? "EXP-FLOAT-120" : null,
                      note,
                    })
                  }
                >
                  Start float {action}
                </Button>
                <Button
                  onClick={() =>
                    onReview({
                      kind: "float-uncertain",
                      fundId: id,
                      action,
                      note,
                    })
                  }
                >
                  Record uncertain float {action}
                </Button>
                <Button
                  onClick={() =>
                    onReview({ kind: "float-fail", fundId: id, action, note })
                  }
                >
                  Record failed float {action}
                </Button>
                <Button
                  onClick={() =>
                    onReview({
                      kind: "float-confirm",
                      fundId: id,
                      action,
                      amountPesewas: action === "Spending" ? 12000 : 5000,
                      expenseId: action === "Spending" ? "EXP-FLOAT-120" : null,
                      evidence:
                        action === "Spending"
                          ? "B09-SPEND-120"
                          : "RETURN-FLOAT-50",
                      note,
                    })
                  }
                >
                  Confirm float {action}
                </Button>
              </div>
            </div>
          ))}
          <p>
            Supported spending explains previously issued cash. Returned money
            is not revenue. Any unexplained balance stays outstanding.
          </p>
        </>
      )}
      <Link to={"/money-accounts?source=" + id}>Open money history</Link>
      <History id={id} />
      <Note id={id} onReview={onReview} />
    </Card>
  );
}
function FundEditor({ onReview }: { onReview: (c: TreasuryChange) => void }) {
  const s = useWorkspace().business,
    [id] = useState(() => uid("FUND")),
    [type, setType] = useState("Advance"),
    [employee, emp] = useState("EMP-007"),
    [driver, drv] = useState("DRV-007"),
    [booking, bk] = useState("COL-B01-03"),
    [purpose, pp] = useState(""),
    [value, pv] = useState(""),
    [note, nt] = useState("");
  return (
    <Card title="Staff funding request">
      <Select
        label="Funding type"
        value={type}
        onChange={setType}
        options={["Advance", "Driver float"].map((x) => [x, x])}
      />
      <Select
        label="Funding employee"
        value={employee}
        onChange={emp}
        options={s.employees.map((e) => [e.id, e.id])}
      />
      {type === "Driver float" && (
        <>
          <Select
            label="Funding Driver"
            value={driver}
            onChange={drv}
            options={s.drivers.map((d) => [d.id, d.name])}
          />
          <Select
            label="Funding booking"
            value={booking}
            onChange={bk}
            options={s.bookings.map((b) => [b.id, b.id])}
          />
        </>
      )}
      <Field label="Funding amount GH₵" value={value} onChange={pv} />
      <Field label="Funding purpose" value={purpose} onChange={pp} />
      <Field label="Funding request reason" value={note} onChange={nt} />
      <Button
        onClick={() =>
          onReview({
            kind: "fund-request",
            record: {
              id,
              type: type as "Advance" | "Driver float",
              employeeId: employee,
              driverId: type === "Driver float" ? driver : null,
              bookingId: type === "Driver float" ? booking : null,
              purpose,
              amountPesewas: amount(value),
              accountId: "CASH-DEMO",
            },
            note,
          })
        }
      >
        Review staff request
      </Button>
    </Card>
  );
}
export function AdvancesFloats() {
  const s = useWorkspace().business,
    [q, set] = useSearchParams(),
    [editor, se] = useState(false),
    { review, overlay } = useActions(),
    records = treasuryRecords(s).funds.filter(
      (f) =>
        `${f.id} ${f.employeeId} ${f.driverId ?? ""} ${f.type}`
          .toLowerCase()
          .includes((q.get("q") ?? "").toLowerCase()) &&
        (!q.get("fund") || q.get("fund") === f.id),
    );
  return (
    <Heading title="Advances and driver floats">
      <Field
        label="Find staff funding"
        value={q.get("q") ?? ""}
        onChange={(v) => set({ q: v })}
      />
      <Button onClick={() => se(!editor)}>New staff request</Button>
      {editor && <FundEditor onReview={review} />}
      <Button onClick={() => set({})}>Show all staff funds</Button>
      {records.map((f) => (
        <FundPanel key={f.id} id={f.id} onReview={review} />
      ))}
      {!records.length && <p>No matching staff funding.</p>}
      {overlay}
    </Heading>
  );
}
function TransferPanel({
  id,
  onReview,
}: {
  id: string;
  onReview: (c: TreasuryChange) => void;
}) {
  const s = useWorkspace().business,
    t = treasuryRecords(s).transfers.find((t) => t.id === id)!,
    [note, nt] = useState("");
  return (
    <Card title={t.reference}>
      <Data
        rows={[
          ["Transfer identity", t.id],
          ["Source", t.from],
          ["Destination", t.to],
          ["Amount", money(t.amountPesewas)],
          ["State", stateLabel(transferState(s, id))],
        ]}
      />
      <Field label={"Transfer reason " + id} value={note} onChange={nt} />
      <div className="dialog-actions">
        {(["process", "fail", "uncertain", "confirm"] as const).map(
          (action) => (
            <Button
              key={action}
              onClick={() =>
                onReview(
                  action === "confirm"
                    ? {
                        kind: "transfer-confirm",
                        transferId: id,
                        evidence: "CONFIRM-TRANSFER-500",
                        note,
                      }
                    : {
                        kind: ("transfer-" + action) as
                          | "transfer-process"
                          | "transfer-fail"
                          | "transfer-uncertain",
                        transferId: id,
                        note,
                      },
                )
              }
            >
              {action === "process"
                ? "Simulate transfer processing"
                : action === "fail"
                  ? "Record transfer failure"
                  : action === "uncertain"
                    ? "Record transfer uncertainty"
                    : "Confirm internal transfer"}{" "}
              {id}
            </Button>
          ),
        )}
      </div>
      <History id={id} />
    </Card>
  );
}
function TransferEditor({
  onReview,
}: {
  onReview: (c: TreasuryChange) => void;
}) {
  const s = useWorkspace().business,
    [id] = useState(() => uid("TRF")),
    [reference, ref] = useState(""),
    [from, sf] = useState("MOMO-DEMO-B"),
    [to, st] = useState("BANK-DEMO-A"),
    [value, sv] = useState(""),
    [note, nt] = useState("");
  return (
    <Card title="Internal transfer instruction">
      <Field label="New transfer reference" value={reference} onChange={ref} />
      <Select
        label="Transfer source account"
        value={from}
        onChange={sf}
        options={treasuryRecords(s).accounts.map((a) => [a.id, a.name])}
      />
      <Select
        label="Transfer destination account"
        value={to}
        onChange={st}
        options={treasuryRecords(s).accounts.map((a) => [a.id, a.name])}
      />
      <Field label="Transfer amount GH₵" value={value} onChange={sv} />
      <Field label="Transfer instruction reason" value={note} onChange={nt} />
      <Button
        onClick={() =>
          onReview({
            kind: "transfer-create",
            record: {
              id,
              reference,
              from,
              to,
              amountPesewas: amount(value),
              currency: "GHS",
            },
            note,
          })
        }
      >
        Review pending transfer
      </Button>
    </Card>
  );
}
function CashEditor({ onReview }: { onReview: (c: TreasuryChange) => void }) {
  const s = useWorkspace().business,
    [id, si] = useState("CASH-FUNDING-100"),
    [account, sa] = useState("CASH-DEMO"),
    [value, sv] = useState("100.00"),
    [direction, sd] = useState("In"),
    [reference, sr] = useState("OWNER-FUNDING-100-DEMO"),
    [evidence, se] = useState("B09-OWNER-FUNDING-100"),
    [note, nt] = useState("");
  return (
    <Card title="Cash movement proposal">
      <Field label="Cash entry identity" value={id} onChange={si} />
      <Select
        label="Cash entry account"
        value={account}
        onChange={sa}
        options={treasuryRecords(s).accounts.map((a) => [a.id, a.name])}
      />
      <Select
        label="Cash direction"
        value={direction}
        onChange={sd}
        options={["In", "Out"].map((x) => [x, x])}
      />
      <Field label="Cash amount GH₵" value={value} onChange={sv} />
      <Field label="Cash source reference" value={reference} onChange={sr} />
      <Field label="Cash supporting evidence" value={evidence} onChange={se} />
      <Field label="Cash review reason" value={note} onChange={nt} />
      <Button
        onClick={() =>
          onReview({
            kind: "cash-proposal",
            entryId: id,
            accountId: account,
            amountPesewas: amount(value),
            direction: direction as "In" | "Out",
            reference,
            evidence,
            note,
          })
        }
      >
        Review cash proposal
      </Button>
      <Button
        onClick={() =>
          onReview({
            kind: "cash-confirm",
            entryId: id,
            evidence: "CONFIRM-FUNDING-100",
            note,
          })
        }
      >
        Confirm test funding
      </Button>
      <p>
        Only the explicit owner-funding100 test case has confirmation authority.
        Generic proposals remain pending.
      </p>
    </Card>
  );
}
function SourceRow({
  source,
  payrollAccess,
  onReview,
}: {
  source: MoneySource;
  payrollAccess: boolean;
  onReview: (c: TreasuryChange) => void;
}) {
  const s = useWorkspace().business,
    [account, sa] = useState("BANK-DEMO-A"),
    [evidence, se] = useState(""),
    [note, nt] = useState(""),
    masked = source.payroll && !payrollAccess;
  return (
    <div className="record-row">
      <strong>
        {source.type} · {money(source.amountPesewas)}
      </strong>
      <span>
        {masked ? "Restricted staff-finance source" : source.sourceId} ·{" "}
        {source.date}
      </span>
      <span>
        {source.accountId ??
          (source.sign === 0
            ? "Driver custody explanation"
            : "Unmatched company account")}{" "}
        · {source.state}
      </span>
      {!masked && (
        <>
          <span>Evidence {source.evidence}</span>
          <Link to={source.href}>Open source {source.sourceId}</Link>
        </>
      )}
      {!source.accountId && source.sign !== 0 && !masked && (
        <>
          <Select
            label={"Source account " + source.key}
            value={account}
            onChange={sa}
            options={treasuryRecords(s).accounts.map((a) => [a.id, a.name])}
          />
          <Field
            label={"Account link evidence " + source.key}
            value={evidence}
            onChange={se}
          />
          <Field
            label={"Account link reason " + source.key}
            value={note}
            onChange={nt}
          />
          <Button
            onClick={() =>
              onReview({
                kind: "source-link",
                sourceKey: source.key,
                accountId: account,
                evidence,
                note,
              })
            }
          >
            Review source account {source.sourceId}
          </Button>
        </>
      )}
    </div>
  );
}
function AccountEditor({
  onReview,
}: {
  onReview: (c: TreasuryChange) => void;
}) {
  const [id] = useState(() => uid("ACCOUNT")),
    [name, setName] = useState(""),
    [type, setType] = useState("Cash"),
    [note, setNote] = useState("");
  return (
    <Card title="Company account draft">
      <Field label="New account name" value={name} onChange={setName} />
      <Select
        label="New account type"
        value={type}
        onChange={setType}
        options={["Bank", "Mobile money", "Cash"].map((v) => [v, v])}
      />
      <Field label="Account draft reason" value={note} onChange={setNote} />
      <p>
        Opening source unconfigured. This account has no invented zero balance;
        aggregate money remains unresolved.
      </p>
      <Button
        onClick={() =>
          onReview({
            kind: "account-draft",
            record: {
              id,
              name,
              type: type as "Bank" | "Mobile money" | "Cash",
              currency: "GHS",
              openingPesewas: null,
              basis: "Opening source unconfigured · draft account",
            },
            note,
          })
        }
      >
        Review account draft
      </Button>
    </Card>
  );
}
export function MoneyAccounts() {
  const m = useWorkspace(),
    s = m.business,
    [q, set] = useSearchParams(),
    { review, overlay } = useActions(),
    [transfer, st] = useState(false),
    [cash, sc] = useState(false),
    [accountDraft, showAccountDraft] = useState(false),
    payrollAccess = m.actor.permissions.includes("payroll-read"),
    records = companyMoney(s),
    sources = moneySources(s).filter(
      (x) =>
        (!q.get("account") || x.accountId === q.get("account")) &&
        (!q.get("date") || x.date === q.get("date")) &&
        (!q.get("direction") || String(x.sign) === q.get("direction")) &&
        `${x.type} ${x.payroll && !payrollAccess ? "Restricted staff-finance source" : x.sourceId + " " + (x.relatedIds ?? []).join(" ")}`
          .toLowerCase()
          .includes((q.get("source") ?? "").toLowerCase()),
    );
  return (
    <Heading title="Business accounts and cashbook" accounts>
      <p>
        Recorded synthetic balances; not externally bank-verified. Unmatched
        sources remain separate from this configured account cohort.
      </p>
      <div className="form-grid">
        <Select
          label="Money account filter"
          value={q.get("account") ?? ""}
          onChange={(v) => set({ ...Object.fromEntries(q), account: v })}
          options={[
            ["", "All accounts"],
            ...treasuryRecords(s).accounts.map((a) => [a.id, a.name] as const),
          ]}
        />
        <Select
          label="Money direction filter"
          value={q.get("direction") ?? ""}
          onChange={(v) => set({ ...Object.fromEntries(q), direction: v })}
          options={[
            ["", "All directions"],
            ["1", "In"],
            ["-1", "Out"],
            ["0", "Custody explanation"],
          ]}
        />
        <Field
          label="Cashbook source filter"
          value={q.get("source") ?? ""}
          onChange={(v) => set({ ...Object.fromEntries(q), source: v })}
        />
        <Field
          label="Cashbook date filter"
          type="date"
          value={q.get("date") ?? ""}
          onChange={(v) => set({ ...Object.fromEntries(q), date: v })}
        />
      </div>
      <Button onClick={() => set({})}>Clear cashbook filters</Button>
      <p id="accounts-table-help" className="table-context">
        Scroll horizontally for more columns.
      </p>
      <div
        className="table-scroll"
        role="region"
        aria-label="Money accounts table"
        aria-describedby="accounts-table-help"
        tabIndex={0}
      >
        <table className="treasury-data-table">
          <thead>
            <tr>
              {[
                "Account / basis",
                "Opening",
                "Confirmed in",
                "Confirmed out",
                "Internal transfers",
                "Recorded closing",
              ].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.accounts.map((a) => (
              <tr key={a.id}>
                <td>
                  <Link to={"/money-accounts?account=" + a.id}>{a.name}</Link>
                  <small>
                    {a.id} · GHS · {a.basis}
                  </small>
                </td>
                <td>{money(a.openingPesewas)}</td>
                <td>{money(a.inflow)}</td>
                <td>{money(a.outflow)}</td>
                <td>{money(a.transfers)}</td>
                <td>{money(a.closing)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Card title="Recorded money across configured accounts">
        <Data
          rows={[
            ["All constituent accounts", String(records.accounts.length)],
            ["Recorded aggregate", money(records.total)],
          ]}
        />
        <p>
          Opening plus confirmed movements only. This is not company profit or
          complete financial reporting.
        </p>
      </Card>
      <Button onClick={() => showAccountDraft(!accountDraft)}>
        New account draft
      </Button>
      {accountDraft && <AccountEditor onReview={review} />}
      <div className="dialog-actions">
        <Button onClick={() => st(!transfer)}>New internal transfer</Button>
        <Button onClick={() => sc(!cash)}>Record cash movement</Button>
      </div>
      {transfer && <TransferEditor onReview={review} />}{" "}
      {treasuryRecords(s)
        .transfers.filter(
          (t) => !q.get("transfer") || t.id === q.get("transfer"),
        )
        .map((t) => (
          <TransferPanel key={t.id} id={t.id} onReview={review} />
        ))}
      {cash && <CashEditor onReview={review} />}
      <Card title="Cashbook source movements">
        {sources.map((x) => (
          <SourceRow
            key={x.key}
            source={x}
            payrollAccess={payrollAccess}
            onReview={review}
          />
        ))}
        {!sources.length && <p>No matching cashbook sources.</p>}
      </Card>
      <Card title="Pending and unresolved actions">
        {treasuryRecords(s)
          .payments.filter(
            (p) =>
              !["confirm", "confirmed"].includes(salaryPaymentState(s, p.id)),
          )
          .map((p) => (
            <div key={p.id}>
              {payrollAccess ? p.id : "Restricted salary instruction"} ·{" "}
              {stateLabel(salaryPaymentState(s, p.id))}
            </div>
          ))}
        {treasuryRecords(s)
          .funds.filter((f) => {
            const v = fundView(s, f.id);
            return !v || v.state !== "issue" || v.outstanding > 0;
          })
          .map((f) => (
            <div key={f.id}>
              {payrollAccess ? f.id : "Restricted staff-funding request"} ·{" "}
              {stateLabel(fundView(s, f.id)?.state ?? "unknown")}
              {fundView(s, f.id)?.state === "issue" &&
                ` · Outstanding ${money(fundView(s, f.id)!.outstanding)}`}
              {f.type === "Driver float" && fundView(s, f.id)?.state === "issue" &&
                ` · Spending ${stateLabel(floatAttemptState(s, f.id, "Spending"))} · Return ${stateLabel(floatAttemptState(s, f.id, "Return"))}`}
            </div>
          ))}
        {s.settlements
          .filter(
            (b) =>
              !s.financialEvents.some(
                (e) => e.kind === "Settlement matched" && e.sourceId === b.id,
              ),
          )
          .map((b) => (
            <div key={b.id}>
              <Link to={"/settlements/" + b.id}>{b.id}</Link> · expected{" "}
              {money(settlementTotals(s, b.id).net)} · reconciliation
              unresolved; no account inflow
            </div>
          ))}
        <p>
          Pending instructions, unverified provider outcomes and unknown
          company-account links change no confirmed balance.
        </p>
        {treasuryRecords(s)
          .transfers.filter((t) => transferState(s, t.id) !== "confirm")
          .map((t) => (
            <div key={t.id}>
              {t.reference} · {stateLabel(transferState(s, t.id))}
            </div>
          ))}
        {s.treasuryEvents
          .filter(
            (e) =>
              e.change.kind === "cash-proposal" &&
              !s.treasuryEvents.some(
                (x) =>
                  x.change.kind === "cash-confirm" &&
                  x.change.entryId === treasurySource(e.change),
              ),
          )
          .map((e) => (
            <div key={e.id}>
              {treasurySource(e.change)} ·{" "}
              Pending proposal
            </div>
          ))}
        <Link to="/reconciliation">Open payment reconciliation</Link>
      </Card>
      {overlay}
    </Heading>
  );
}
export function RelatedTreasury({
  employeeId,
  driverId,
}: {
  employeeId?: string;
  driverId?: string;
}) {
  const m = useWorkspace(),
    s = m.business;
  if (!m.actor.permissions.includes("payroll-read")) return null;
  const lines = s.treasuryBase.lines.filter((l) => l.employeeId === employeeId),
    funds = treasuryRecords(s).funds.filter(
      (f) =>
        f.employeeId === employeeId || (driverId && f.driverId === driverId),
    );
  return (
    <Card title="Payroll and staff funding sources">
      {lines.map((l) => {
        const v = salaryView(s, l.id)!;
        return (
          <div className="record-row" key={l.id}>
            <Link to={"/salary-periods/" + l.periodId}>{l.id}</Link>
            <span>
              {money(v.total)} obligation · {money(v.paid)} confirmed paid ·{" "}
              {money(v.outstanding)} unpaid
            </span>
          </div>
        );
      })}
      {funds.map((f) => (
        <div className="record-row" key={f.id}>
          <Link to={"/staff-funds?fund=" + f.id}>
            {f.id} · {f.type}
          </Link>
          <span>{money(fundView(s, f.id)?.outstanding ?? 0)} outstanding</span>
        </div>
      ))}
    </Card>
  );
}
export function TreasurySummary() {
  const m = useWorkspace(),
    s = m.business;
  if (!m.actor.permissions.includes("money-read")) return null;
  return (
    <Card title="Recorded money and payroll">
      <Data
        rows={[
          ["Configured account cohort", money(companyMoney(s).total)],
          [
            "Unmatched confirmed money sources",
            String(
              moneySources(s).filter((x) => !x.accountId && x.sign !== 0)
                .length,
            ),
          ],
          ...(m.actor.permissions.includes("payroll-read")
            ? ([
                [
                  "February salary obligations",
                  money(
                    s.treasuryBase.lines
                      .filter((l) => l.periodId === "SAL-FEB-DEMO-01")
                      .reduce((n, l) => n + salaryView(s, l.id)!.total, 0),
                  ),
                ],
                [
                  "February confirmed salary payments",
                  money(
                    s.treasuryBase.lines
                      .filter((l) => l.periodId === "SAL-FEB-DEMO-01")
                      .reduce((n, l) => n + salaryView(s, l.id)!.paid, 0),
                  ),
                ],
              ] as const)
            : []),
        ]}
      />
      <p>
        Recorded mock money and obligations are separate from cost recognition
        and company profit.
      </p>
      <Link to="/money-accounts">Inspect money sources</Link>
    </Card>
  );
}
