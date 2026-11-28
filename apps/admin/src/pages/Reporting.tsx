import {
  startTransition,
  useOptimistic,
  useState,
  type ReactNode,
} from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import {
  reportKinds,
  defaultReportFilters,
  reportingRange,
  reportFilterProblems,
  reportRows,
  filterReportRows,
  reportSummary,
  reportingOverview,
  receiptReportMetrics,
  salaryReportMetrics,
  incomeDetails,
  servicePriceComponents,
  reportCsv,
  canReadReport,
  reportingAdjustments,
  adjustmentState,
  adjustmentSource,
  reportAdjustmentTargets,
  adjustmentSources,
  reportingProblems,
  reportingPermission,
  reportingSource,
  reportingExpenseCategory,
  settlementTotals,
  projectPurchasing,
  money,
  parsePesewas,
  litres,
  type ReportKind,
  type ReportFilters,
  type ReportRow,
  type ReportingChange,
  type FinancialAdjustment,
  type AdjustmentSource,
  type Outcome,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta } from "../data/commands";
import { Card, Button, Dialog } from "../components/ui";
import { PageHeading } from "../components/Layout";
import { Feedback } from "../components/operations";
const today = () => new Date().toISOString().slice(0, 10);
function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (s: string) => void;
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
  onChange: (s: string) => void;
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
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
function Table({
  label,
  headers,
  children,
}: {
  label: string;
  headers: string[];
  children: ReactNode;
}) {
  return (
    <>
      <p className="table-context">Scroll horizontally for more columns.</p>
      <div
        role="region"
        aria-label={label}
        className="table-scroll"
        tabIndex={0}
      >
        <table className="inventory-data-table">
          <thead>
            <tr>
              {headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </>
  );
}
function filtersFromQuery(q: URLSearchParams) {
  const f = defaultReportFilters();
  for (const k of Object.keys(f) as (keyof ReportFilters)[])
    if (k === "includeUndated") f[k] = q.get(k) === "true";
    else if (q.has(k)) f[k] = q.get(k)!;
  return f;
}
function useFilters() {
  const [q, setQ] = useSearchParams();
  const f = filtersFromQuery(q);
  function update(patch: Record<string, string>) {
    // History updates before a transition renders. Merge into that current URL
    // so consecutive filter edits cannot discard another pending query change.
    const next = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(patch)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setQ(next);
  }
  return { q, f, update };
}
export function ReportSourceLink({
  to,
  children,
}: {
  to: string;
  children: ReactNode;
}) {
  const location = useLocation();
  return (
    <Link to={to} state={{ reportReturn: location.pathname + location.search }}>
      {children}
    </Link>
  );
}
function Shell({ title, children }: { title: string; children: ReactNode }) {
  const m = useWorkspace(),
    { q, f } = useFilters();
  return (
    <section className="inventory-workspace">
      <PageHeading title={title} date={f.end} />
      <nav
        aria-label="Financial reporting navigation"
        className="change-actions"
      >
        {[
          ["/financial-overview", "Overview"],
          ["/income-ledger", "Income"],
          ["/financial-adjustments", "Adjustments"],
          ["/profit-loss", "Profit & loss"],
          ["/reports", "Reports"],
        ].map(([to, label]) => (
          <Link
            className="button secondary"
            key={to}
            to={to + "?" + q.toString()}
          >
            {label}
          </Link>
        ))}
      </nav>
      <p className="table-context">
        Synthetic sources · {f.start} to {f.end} · Recorded/provisional basis ·
        O7 unresolved
      </p>
      {Object.entries(f).some(
        ([k, v]) => !["start", "end", "includeUndated"].includes(k) && v,
      ) && (
        <p className="table-context">
          Active scope:{" "}
          {Object.entries(f)
            .filter(
              ([k, v]) => !["start", "end", "includeUndated"].includes(k) && v,
            )
            .map(([k, v]) => k + " " + v)
            .join(" · ")}
        </p>
      )}
      {m.actor.active && m.actor.permissions.includes("report-read") ? (
        children
      ) : (
        <p role="alert">Restricted financial report view.</p>
      )}
    </section>
  );
}
function PeriodControls() {
  const { q, f, update } = useFilters();
  // Router query updates are transitions; keep the controlled checkbox responsive
  // until the matching URL commits, including back/forward navigation.
  const [undated, setUndated] = useOptimistic(f.includeUndated);
  return (
    <Card title="Reporting period">
      <div className="booking-toolbar">
        <Select
          label="Reporting period preset"
          value={q.get("preset") ?? "custom"}
          onChange={(preset) => {
            if (preset === "custom") update({ preset });
            else
              update({
                preset,
                ...reportingRange(
                  preset,
                  q.get("fixture") ?? "2027-02-19",
                  today(),
                ),
              });
          }}
          options={[
            ["custom", "Custom"],
            ["today", "Today"],
            ["week", "This week"],
            ["month", "This month"],
            ["year", "This year"],
            ["fixture", "Selected fixture day"],
          ]}
        />
        <Field
          label="Fixture day"
          value={q.get("fixture") ?? "2027-02-19"}
          onChange={(v) => {
            update(
              q.get("preset") === "fixture"
                ? { fixture: v, start: v, end: v }
                : { fixture: v },
            );
          }}
          type="date"
        />
        <Field
          label="Report start date"
          value={f.start}
          onChange={(start) => update({ start, preset: "custom" })}
          type="date"
        />
        <Field
          label="Report end date"
          value={f.end}
          onChange={(end) => update({ end, preset: "custom" })}
          type="date"
        />
      </div>
      <label className="check-line">
        <input
          type="checkbox"
          checked={undated}
          onChange={(e) => {
            const checked = e.target.checked;
            startTransition(() => {
              setUndated(checked);
              update({ includeUndated: String(checked) });
            });
          }}
        />
        Include undated source snapshots separately
      </label>
      <p>
        Today/week/month/year use the current clock. Future 2027 fixtures retain
        their actual dates. Undated snapshots are not attributed to a
        transaction period.
      </p>
      {reportFilterProblems(f).length > 0 && (
        <p role="alert">{reportFilterProblems(f).join(" ")}</p>
      )}
    </Card>
  );
}
function SourceTable({
  rows,
  label = "Financial source table",
  onInspect,
}: {
  rows: ReportRow[];
  label?: string;
  onInspect?: (r: ReportRow) => void;
}) {
  return (
    <>
      <Table
        label={label}
        headers={[
          "Source / cohort",
          "Date / basis",
          "Category / status",
          "Recorded amount / unit",
          "Source evidence",
        ]}
      >
        <>
          {rows.map((r) => (
            <tr key={r.key}>
              <td>
                <ReportSourceLink to={r.href}>{r.sourceId}</ReportSourceLink>
                <p>{r.cohort}</p>
                {r.customerId && <span>{r.customerId}</span>}
              </td>
              <td>
                {r.date ?? "Date not loaded"}
                {r.periodStart && (
                  <p>
                    {r.periodStart} to {r.periodEnd}
                  </p>
                )}
                <p>{r.dateBasis}</p>
              </td>
              <td>
                {r.category}
                <p>{r.status}</p>
              </td>
              <td>
                {r.amountPesewas === null
                  ? r.amountState
                  : money(r.amountPesewas)}
                <p>{r.amountPesewas !== null ? r.amountState : ""}</p>
                {r.quantity !== null && (
                  <p>
                    {r.unit === "mL"
                      ? litres(r.quantity)
                      : r.quantity + " " + r.unit}
                  </p>
                )}
              </td>
              <td>
                <details>
                  <summary>Source details</summary>
                  <p>{r.detail}</p>
                  <p>{r.evidence}</p>
                  <p>
                    {[
                      r.employeeId,
                      r.driverId,
                      r.vehicleId,
                      r.supplierId,
                      r.areaId,
                      r.routeId,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </details>
                {onInspect && (
                  <Button onClick={() => onInspect(r)}>
                    Inspect {r.sourceId}
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </>
      </Table>
      {!rows.length && <p>No matching permitted source records.</p>}
    </>
  );
}
function GroupSummary({ rows }: { rows: ReportRow[] }) {
  const groups = reportSummary(rows);
  return (
    <Data
      rows={groups.map((g) => [
        g.cohort + " · " + g.category + " · " + g.status,
        <span key={g.cohort + g.category + g.status}>
          {g.missing === g.rows
            ? "Not calculated"
            : money(g.knownPesewas) + " known subtotal"}
          {g.missing > 0 ? " · " + g.missing + " amounts unavailable" : ""} ·{" "}
          {g.rows} source records
        </span>,
      ])}
    />
  );
}
function SourceBreakdown({
  kind,
  title,
  f,
}: {
  kind: ReportKind;
  title: string;
  f: ReportFilters;
}) {
  const m = useWorkspace();
  const rows = filterReportRows(reportRows(m.business, kind, m.actor), f);
  return (
    <Card title={title}>
      {canReadReport(m.actor, kind) ? (
        <>
          <GroupSummary rows={rows} />
          <ReportSourceLink
            to={
              "/reports?" +
              new URLSearchParams({
                ...Object.fromEntries(
                  Object.entries(f).map(([k, v]) => [k, String(v)]),
                ),
                kind,
              }).toString()
            }
          >
            Inspect {kind.toLowerCase()} sources
          </ReportSourceLink>
          {!rows.length && (
            <p>
              No dated source rows match this scope. Undated sources remain
              separate.
            </p>
          )}
        </>
      ) : (
        <p role="alert">Restricted {kind.toLowerCase()} report.</p>
      )}
    </Card>
  );
}
export function FinancialOverview() {
  const m = useWorkspace(),
    { f } = useFilters(),
    view = reportingOverview(m.business, m.actor, f),
    receipts = receiptReportMetrics(m.business, m.actor, f),
    salary = salaryReportMetrics(m.business, m.actor, f);
  const settlements = filterReportRows(
    reportRows(m.business, "Settlements", m.actor),
    f,
  );
  const moneyRows = filterReportRows(
    reportRows(m.business, "Money movements", m.actor),
    f,
  );
  return (
    <Shell title="Financial overview">
      <PeriodControls />
      <Card title="Customer receipt flows by source cohort">
        {receipts.map((r) => (
          <section className="record-row" key={r.cohort}>
            <h3>{r.cohort}</h3>
            <Data
              rows={[
                ["Known confirmed receipts", money(r.knownConfirmed)],
                ["Confirmed refunds in period", money(r.confirmedRefunds)],
                ["Known net retained receipt flow", money(r.knownNetRetained)],
                ["Accepted amounts missing", r.missingAccepted],
                ["Unconfirmed payment sources", r.pendingCount],
                [
                  "Earned revenue",
                  "Not calculated — O1/O7 recognition unresolved",
                ],
              ]}
            />
          </section>
        ))}
        {!receipts.length && <p>No matching dated customer receipt sources.</p>}
        <ReportSourceLink
          to={
            "/income-ledger?" +
            new URLSearchParams({
              start: f.start,
              end: f.end,
              includeUndated: String(f.includeUndated),
            })
          }
        >
          Open income ledger
        </ReportSourceLink>
      </Card>
      <Card title="Provider fees and settlement transfers">
        <Table
          label="Settlement summary table"
          headers={["Settlement", "Gross / fee / net", "Match / basis"]}
        >
          <>
            {settlements.map((row) => {
              const v = settlementTotals(m.business, row.sourceId);
              return (
                <tr key={row.key}>
                  <td>
                    <ReportSourceLink to={row.href}>
                      {row.sourceId}
                    </ReportSourceLink>
                    <p>
                      {row.date} · {row.cohort}
                    </p>
                  </td>
                  <td>
                    {money(v.gross)} gross
                    <p>
                      {v.fees === null
                        ? "Fee not loaded"
                        : money(v.fees) + " recorded fee"}
                    </p>
                    <p>
                      {v.net === null
                        ? "Net not calculated"
                        : money(v.net) + " transfer"}
                    </p>
                  </td>
                  <td>
                    {row.status}
                    <p>
                      Transfer is not another sale. Fee recognition remains
                      provisional.
                    </p>
                  </td>
                </tr>
              );
            })}
          </>
        </Table>
      </Card>
      <SourceBreakdown
        kind="Operating costs"
        title="Recorded operating cost sources"
        f={{ ...f, status: "Accepted provisional" }}
      />
      <SourceBreakdown
        kind="Supplier payables"
        title="Current supplier obligations on dated invoices"
        f={f}
      />
      <Card title="Salary obligations and settlements">
        {salary ? (
          <>
            <Data
              rows={[
                [
                  "Recorded terms for overlapping full periods",
                  money(salary.obligations),
                ],
                [
                  "Current confirmed salary payments",
                  money(salary.paidCurrent),
                ],
                [
                  "Current outstanding salary balances",
                  money(salary.outstandingCurrent),
                ],
              ]}
            />
            <p>{salary.basis}</p>
            <ReportSourceLink to="/salary-periods">
              Open salary periods
            </ReportSourceLink>
          </>
        ) : (
          <p role="alert">Payroll reporting restricted.</p>
        )}
      </Card>
      <Card title="Current recorded money-account snapshot">
        {view.money ? (
          <>
            <Data
              rows={view.money.accounts.map((a) => [
                a.name,
                a.closing === null
                  ? "Opening balance unconfigured"
                  : money(a.closing),
              ])}
            />
            <p>
              Opening dates are unconfigured. These are current loaded balances,
              not a calculated closing balance for the selected period.
            </p>
            <ReportSourceLink to="/money-accounts">
              Open business accounts
            </ReportSourceLink>
            <h3>Confirmed payment and cash-movement sources in period</h3>
            <GroupSummary rows={moneyRows} />
          </>
        ) : (
          <p role="alert">Money accounts restricted.</p>
        )}
      </Card>
      <SourceBreakdown
        kind="Staff funds"
        title="Current advances and Driver floats"
        f={f}
      />
      <Card title="Financial completeness">
        <p role="status">Profit: {view.profitState}</p>
        <ul>
          {view.missing.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
        {view.groups
          .filter((g) => g.allowed)
          .map((g) => {
            const all = reportRows(m.business, g.kind, m.actor),
              undated = all.filter(
                (r) => r.date === null && !r.periodStart,
              ).length;
            return undated > 0 ? (
              <p key={g.kind}>
                {g.kind}: {undated} undated sources{" "}
                {f.includeUndated
                  ? "shown as snapshots"
                  : "excluded from dated totals"}
                .
              </p>
            ) : null;
          })}
        <p>
          {settlements.filter((r) => r.status === "Unreconciled").length}{" "}
          unreconciled settlement sources in scope.{" "}
          {
            reportingAdjustments(m.business).filter(
              (r) => adjustmentState(m.business, r.id) === "pending",
            ).length
          }{" "}
          pending reporting proposals.
        </p>
      </Card>
    </Shell>
  );
}
export function IncomeLedger() {
  const m = useWorkspace(),
    { f, q, update } = useFilters(),
    [selected, setSelected] = useState<ReportRow | null>(null),
    rows = filterReportRows(
      reportRows(m.business, "Customer receipts", m.actor),
      f,
    ),
    detail = selected ? incomeDetails(m.business, selected.sourceId) : null;
  return (
    <Shell title="Income and earned-revenue ledger">
      <PeriodControls />
      <div className="booking-toolbar">
        <Select
          label="Income source cohort"
          value={f.cohort}
          onChange={(cohort) => update({ cohort })}
          options={[
            ["", "All separately labelled cohorts"],
            ...Array.from(
              new Set(
                reportRows(m.business, "Customer receipts", m.actor).map(
                  (r) => r.cohort,
                ),
              ),
            ).map((c) => [c, c] as const),
          ]}
        />
        <Select
          label="Income customer"
          value={f.customerId}
          onChange={(customerId) => update({ customerId })}
          options={[
            ["", "All customers"],
            ...m.business.customers.map((c) => [c.id, c.name] as const),
          ]}
        />
      </div>
      <Card title="Receipt and recognition status">
        <p>
          Rows use their accepted receipt/initiation dates. Retained receipt
          snapshots and subscription coverage do not establish earned revenue.
          Missing amounts and dates remain explicit.
        </p>
        <GroupSummary rows={rows} />
      </Card>
      <SourceTable
        rows={rows}
        label="Income source ledger"
        onInspect={setSelected}
      />
      {detail && selected && (
        <Dialog
          title={"Income source " + selected.sourceId}
          onClose={() => setSelected(null)}
        >
          <Data
            rows={[
              ["Customer", detail.payment.customerId],
              [
                "Verified source",
                detail.payment.verified
                  ? "Accepted verification"
                  : "Unconfirmed",
              ],
              [
                "Accepted price / payment amount",
                money(detail.payment.snapshot.amountPesewas),
              ],
              ["Current confirmed refunds", money(detail.payment.refunded)],
              [
                "Current retained receipt",
                detail.payment.retained === null
                  ? "Not calculated"
                  : money(detail.payment.retained),
              ],
              ["Collection completion", detail.completion],
              ["Earned revenue", "Not calculated"],
              [
                "Unrecognised / deferred amount",
                "Not calculated — no approved recognition basis",
              ],
              ["Recognition", detail.recognition],
            ]}
          />
          <h3>Accepted price components</h3>
          {detail.payment.snapshot.charges.map((c, i) => (
            <p key={i}>
              {c.label} · {money(c.pesewas)}
            </p>
          ))}
          {detail.period && (
            <Card title="Subscription coverage">
              <p>
                {detail.period.terms.collections === 4
                  ? "Exactly four monthly collection slots"
                  : (detail.period.terms.collections ??
                    "Quantity unresolved")}{" "}
                · {detail.fulfilled} fulfilled of {detail.slots.length} loaded
                slots
              </p>
              <p>
                Payment, covered entitlement, collection completion and earned
                revenue remain separate.
              </p>
              {detail.subscription && (
                <ReportSourceLink
                  to={"/subscriptions/" + detail.subscription.id}
                >
                  Open subscription entitlement ledger
                </ReportSourceLink>
              )}
              {detail.slots.map((s) => (
                <p key={s.id}>
                  {s.slot} · {s.date ?? "Date unresolved"} · {s.allocation} ·{" "}
                  {s.bookingId ?? "No linked booking"}
                </p>
              ))}
            </Card>
          )}
          <ReportSourceLink to={selected.href}>
            Open canonical payment
          </ReportSourceLink>
          <p>{q.get("cohort") ?? "All source cohorts remain labelled"}</p>
        </Dialog>
      )}
    </Shell>
  );
}
function AdjustmentReview({
  change,
  onClose,
  onSaved,
}: {
  change: ReportingChange;
  onClose: () => void;
  onSaved: () => void;
}) {
  const m = useWorkspace(),
    [meta] = useState(() => commandMeta(m.business.revision, "2027-02-19")),
    [ack, setAck] = useState(false),
    [result, setResult] = useState<Outcome | null>(null),
    errors = reportingProblems(m.business, change),
    r =
      "record" in change
        ? change.record
        : reportingAdjustments(m.business).find(
            (r) => r.id === change.adjustmentId,
          ),
    source = r ? adjustmentSource(m.business, r.sourceType, r.sourceId) : null;
  return (
    <Dialog title="Review financial adjustment" onClose={onClose}>
      <h3>{reportingSource(change)}</h3>
      {r && source && (
        <Data
          rows={[
            ["Original source", r.sourceType + " / " + r.sourceId],
            [
              "Current recorded amount",
              source.amountPesewas === null
                ? "Missing / not a financial valuation"
                : money(source.amountPesewas),
            ],
            ["Current reporting category", source.category],
            ["Proposed category", r.category],
            [
              "Proposed amount context",
              r.proposedPesewas === null
                ? "Unclassified"
                : money(r.proposedPesewas),
            ],
            ["Supporting evidence", r.evidence],
            ["Original proposal reason", r.reason],
          ]}
        />
      )}
      <p>{change.note}</p>
      <p>
        The specific B12 category mapping retains original history and creates
        no cash, salary, refund, stock, bin custody or service effect. Other
        accounting consequences remain review-only.
      </p>
      {errors.length > 0 && (
        <ul role="alert">
          {errors.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      )}
      <label className="check-line">
        <input
          type="checkbox"
          checked={ack}
          onChange={(e) => setAck(e.target.checked)}
        />
        I reviewed this reporting adjustment and its source
      </label>
      <Feedback result={result} />
      <div className="dialog-actions">
        <Button onClick={onClose}>Back to adjustment</Button>
        <Button
          variant="primary"
          disabled={
            !ack ||
            errors.length > 0 ||
            !m.actor.permissions.includes(reportingPermission(change))
          }
          onClick={() => {
            const out = m.execute({
              type: "reporting",
              ...meta,
              change,
              reviewed: ack,
            });
            setResult(out);
            if (out.ok) onSaved();
          }}
        >
          Accept reporting action
        </Button>
      </div>
    </Dialog>
  );
}
export function FinancialAdjustments() {
  const m = useWorkspace(),
    s = m.business,
    [q] = useSearchParams(),
    [search, setSearch] = useState(q.get("source") ?? ""),
    [status, setStatus] = useState(""),
    [editor, setEditor] = useState(false),
    [sourceType, setType] = useState<AdjustmentSource>("Expense"),
    [sourceId, setSource] = useState("EXP-NET-DEMO-01"),
    [id, setId] = useState(() => "ADJ-" + crypto.randomUUID()),
    [kind, setKind] = useState<FinancialAdjustment["kind"]>("Category mapping"),
    [category, setCategory] = useState("Software and communication"),
    [amount, setAmount] = useState("180.00"),
    [evidence, setEvidence] = useState(""),
    [reason, setReason] = useState(""),
    [authority, setAuthority] = useState(""),
    [outcomeEvidence, setOutcomeEvidence] = useState(""),
    [outcomeReason, setOutcomeReason] = useState(""),
    [review, setReview] = useState<ReportingChange | null>(null);
  const proposals = reportingAdjustments(s).filter(
      (r) =>
        JSON.stringify(r).toLowerCase().includes(search.toLowerCase()) &&
        (!status || adjustmentState(s, r.id) === status),
    ),
    source = adjustmentSource(s, sourceType, sourceId);
  return (
    <Shell title="Financial adjustments">
      {m.actor.permissions.includes("finance-read") ? (
        <>
          <p className="table-context">
            Adjustment history spans source periods; each review retains its
            source date and evidence.
          </p>
          <div className="booking-toolbar">
            <Field
              label="Find financial adjustment or source"
              value={search}
              onChange={setSearch}
            />
            <Select
              label="Adjustment status filter"
              value={status}
              onChange={setStatus}
              options={[
                ["", "All statuses"],
                ["pending", "Pending"],
                ["approve", "Accepted"],
                ["reject", "Rejected"],
                ["reverse", "Reversed"],
              ]}
            />
            <Button variant="primary" onClick={() => setEditor(!editor)}>
              Prepare financial adjustment
            </Button>
          </div>
          {editor && (
            <Card title="Adjustment proposal">
              <div className="form-pair">
                <Field
                  label="Adjustment reference"
                  value={id}
                  onChange={setId}
                />
                <Select
                  label="Adjustment source type"
                  value={sourceType}
                  onChange={(v) => {
                    const type = v as AdjustmentSource;
                    setType(type);
                    setSource(reportAdjustmentTargets(s, type)[0] ?? "");
                  }}
                  options={adjustmentSources.map((v) => [v, v])}
                />
                <Select
                  label="Adjustment original source"
                  value={sourceId}
                  onChange={setSource}
                  options={reportAdjustmentTargets(s, sourceType).map((v) => [
                    v,
                    v,
                  ])}
                />
                <Select
                  label="Adjustment kind"
                  value={kind}
                  onChange={(v) => setKind(v as FinancialAdjustment["kind"])}
                  options={[
                    "Category mapping",
                    "Amount review",
                    "Allocation review",
                    "Financial loss review",
                  ].map((v) => [v, v])}
                />
                <Field
                  label="Proposed reporting category"
                  value={category}
                  onChange={setCategory}
                />
                <Field
                  label="Proposed amount GH₵ (blank means unclassified)"
                  value={amount}
                  onChange={setAmount}
                />
              </div>
              <Data
                rows={[
                  [
                    "Current source amount",
                    source.amountPesewas === null
                      ? "Not a recognised financial amount"
                      : money(source.amountPesewas),
                  ],
                  ["Current reporting category", source.category],
                ]}
              />
              {source.exists && (
                <ReportSourceLink to={source.href}>
                  Open original adjustment source
                </ReportSourceLink>
              )}
              <Field
                label="Adjustment evidence"
                value={evidence}
                onChange={setEvidence}
              />
              <Field
                label="Adjustment reason"
                value={reason}
                onChange={setReason}
              />
              <Button
                onClick={() =>
                  setReview({
                    kind: "adjustment-propose",
                    record: {
                      id,
                      sourceType,
                      sourceId,
                      kind,
                      category,
                      proposedPesewas: amount.trim()
                        ? parsePesewas(amount)
                        : null,
                      fingerprint: source.fingerprint,
                      evidence,
                      reason,
                    },
                    note: reason,
                  })
                }
              >
                Review proposed adjustment
              </Button>
            </Card>
          )}
          <Card title="Adjustment review evidence">
            <Field
              label="Adjustment approval authority"
              value={authority}
              onChange={setAuthority}
            />
            <Field
              label="Adjustment outcome evidence"
              value={outcomeEvidence}
              onChange={setOutcomeEvidence}
            />
            <Field
              label="Adjustment review reason"
              value={outcomeReason}
              onChange={setOutcomeReason}
            />
            <p className="table-context">
              B12 internet180 mapping only: APP-B12-NET-CATEGORY /
              B12-NET-CATEGORY-EVIDENCE. Separately reviewed reversal:
              APP-B12-NET-REVERSAL / B12-NET-REVERSAL-EVIDENCE. General approval
              and accounting policy remain unresolved.
            </p>
          </Card>
          {proposals.map((r) => (
            <Card title={r.id} key={r.id}>
              <Data
                rows={[
                  [
                    "Source",
                    <ReportSourceLink
                      to={adjustmentSource(s, r.sourceType, r.sourceId).href}
                    >
                      {r.sourceType + " / " + r.sourceId}
                    </ReportSourceLink>,
                  ],
                  ["Proposed effect", r.kind + " · " + r.category],
                  [
                    "Review state",
                    (
                      {
                        pending: "Pending — no effect",
                        approve: "Accepted category mapping",
                        reject: "Rejected — no effect",
                        reverse: "Reversed category mapping",
                      } as Record<string, string>
                    )[adjustmentState(s, r.id)],
                  ],
                  ["Reason / evidence", r.reason + " / " + r.evidence],
                  [
                    "Current reporting category",
                    adjustmentSource(s, r.sourceType, r.sourceId).category,
                  ],
                ]}
              />
              <div className="change-actions">
                {[
                  ["adjustment-approve", "Review approval"],
                  ["adjustment-reject", "Review rejection"],
                  ["adjustment-reverse", "Review reversal"],
                ].map(([kind, label]) => (
                  <Button
                    key={kind}
                    onClick={() =>
                      setReview({
                        kind: kind as "adjustment-approve",
                        adjustmentId: r.id,
                        authority,
                        evidence: outcomeEvidence,
                        note: outcomeReason,
                      })
                    }
                  >
                    {label} {r.id}
                  </Button>
                ))}
              </div>
              <h3>Adjustment history</h3>
              {s.reportingEvents
                .filter((e) => reportingSource(e.change) === r.id)
                .map((e) => (
                  <p key={e.id}>
                    {e.time} · {e.actor} · {e.change.kind} · {e.change.note}
                  </p>
                ))}
            </Card>
          ))}
          {!proposals.length && <p>No matching proposed adjustments.</p>}
          <Card title="Physical and financial review boundaries">
            <ReportSourceLink to="/stock-counts">
              Physical stock count investigations
            </ReportSourceLink>
            <p>
              <ReportSourceLink to="/incidents">
                Asset and damage investigations
              </ReportSourceLink>
            </p>
            <p>
              <ReportSourceLink to="/fuel-counts">
                Fuel variances and quantity corrections
              </ReportSourceLink>
            </p>
            <p>
              These sources do not create a recognised financial loss
              automatically.
            </p>
          </Card>
          {review && (
            <AdjustmentReview
              change={review}
              onClose={() => setReview(null)}
              onSaved={() => {
                setReview(null);
                if (review.kind === "adjustment-propose") {
                  setEditor(false);
                  setId("ADJ-" + crypto.randomUUID());
                }
              }}
            />
          )}
        </>
      ) : (
        <p role="alert">Financial adjustment sources restricted.</p>
      )}
    </Shell>
  );
}
export function ProvisionalProfitLoss() {
  const m = useWorkspace(),
    { f, update } = useFilters(),
    costs = filterReportRows(
      reportRows(m.business, "Operating costs", m.actor),
      { ...f, status: "Accepted provisional" },
    ),
    salary = filterReportRows(
      reportRows(m.business, "Payroll", m.actor),
      f,
    ).filter((r) => r.category === "Salary obligation"),
    components = servicePriceComponents(m.business, m.actor, f),
    unallocated = filterReportRows(
      reportRows(m.business, "Operating costs", m.actor),
      {
        ...f,
        areaId: "",
        vehicleId: "",
        service: "",
        customerId: "",
        status: "Accepted provisional",
      },
    ).filter((r) => !r.areaId && !r.vehicleId);
  return (
    <Shell title="Provisional profit and loss">
      <PeriodControls />
      <Card title="Provisional basis — incomplete">
        <p role="status">
          Profit: Not calculated — required costing or recognition policies
          unresolved.
        </p>
        <Data
          rows={[
            ["Earned service revenue", "Not calculated — O1/O7"],
            ["Fuel consumed", "Not measured"],
            ["Stock consumed / asset depreciation", "Not calculated"],
            [
              "Recognised financial losses",
              "Not calculated — physical investigations are separate",
            ],
            [
              "Reporting basis",
              "Source-backed partial information; no verified net-profit figure",
            ],
          ]}
        />
      </Card>
      <div className="booking-toolbar">
        <Select
          label="Profit area context"
          value={f.areaId}
          onChange={(areaId) => update({ areaId })}
          options={[
            ["", "All area contexts"],
            ...m.business.areas.map((a) => [a.id, a.name] as const),
          ]}
        />
        <Select
          label="Profit vehicle context"
          value={f.vehicleId}
          onChange={(vehicleId) => update({ vehicleId })}
          options={[
            ["", "All vehicle contexts"],
            ...m.business.vehicles.map((v) => [v.id, v.registration] as const),
          ]}
        />
        <Field
          label="Profit service context"
          value={f.service}
          onChange={(service) => update({ service })}
        />
      </div>
      <Card title="Accepted price components — not earned revenue">
        {components.map((c) => (
          <div className="record-row" key={c.id}>
            <ReportSourceLink to={"/payments/" + c.paymentId}>
              {c.paymentId}
            </ReportSourceLink>
            <span>
              {c.cohort} · {c.label} · {money(c.pricedPesewas)}
            </span>
            <span>Earned amount not calculated.</span>
          </div>
        ))}
        {!components.length && (
          <p>No matching dated verified price components.</p>
        )}
      </Card>
      <Card title="Provisional cost sources">
        <GroupSummary rows={costs} />
        <SourceTable rows={costs} label="Provisional cost source table" />
      </Card>
      <Card title="Salary terms — payment is not another expense">
        {canReadReport(m.actor, "Payroll") ? (
          <SourceTable rows={salary} label="Provisional salary source table" />
        ) : (
          <p>Payroll sources restricted.</p>
        )}
      </Card>
      <Card title="Unallocated operating costs">
        <p>
          No precise service, area, vehicle or route profit is inferred. These
          dated costs lack supported area/vehicle attribution.
        </p>
        <SourceTable rows={unallocated} label="Unallocated cost table" />
      </Card>
      <SourceBreakdown
        kind="Fuel"
        title="Physical fuel context — consumption and financial loss unmeasured"
        f={f}
      />
      <SourceBreakdown
        kind="Assets and incidents"
        title="Asset and incident context — no assumed depreciation or loss"
        f={f}
      />
    </Shell>
  );
}
function ReportFiltersPanel({
  kind,
  all,
}: {
  kind: ReportKind;
  all: ReportRow[];
}) {
  const { f, update } = useFilters();
  const fields: [keyof ReportFilters, string, (r: ReportRow) => string][] = [
    ["cohort", "Report source cohort", (r) => r.cohort],
    ["status", "Report status", (r) => r.status],
    ["areaId", "Report area", (r) => r.areaId],
    ["customerId", "Report customer", (r) => r.customerId],
    ["employeeId", "Report employee", (r) => r.employeeId],
    ["driverId", "Report Driver", (r) => r.driverId],
    ["vehicleId", "Report vehicle", (r) => r.vehicleId],
    ["supplierId", "Report supplier", (r) => r.supplierId],
  ];
  return (
    <Card title={kind + " filters"}>
      <div className="booking-toolbar">
        {fields.map(([key, label, get]) => {
          const values = Array.from(
            new Set(all.map(get).filter(Boolean)),
          ).sort();
          return values.length ? (
            <Select
              key={key}
              label={label}
              value={String(f[key])}
              onChange={(value) => update({ [key]: value })}
              options={[["", "All"], ...values.map((v) => [v, v] as const)]}
            />
          ) : null;
        })}
        {all.some((r) => r.service) && (
          <Field
            label="Report service contains"
            value={f.service}
            onChange={(service) => update({ service })}
          />
        )}
        <Button
          onClick={() =>
            update(
              Object.fromEntries(
                [
                  "cohort",
                  "status",
                  "areaId",
                  "customerId",
                  "employeeId",
                  "driverId",
                  "vehicleId",
                  "supplierId",
                  "service",
                ].map((k) => [k, ""]),
              ),
            )
          }
        >
          Clear report filters
        </Button>
      </div>
    </Card>
  );
}
function ReportChart({ rows }: { rows: ReportRow[] }) {
  const groups = reportSummary(rows),
    known = groups.filter((g) => g.missing < g.rows),
    max = Math.max(1, ...known.map((g) => Math.abs(g.knownPesewas)));
  return (
    <Card title="Known recorded amounts by source category">
      <p>
        GHS · same filtered rows as the table · no earned-revenue or
        profitability claim. Missing amounts are not plotted as zero.
      </p>
      {known.map((g) => (
        <div className="record-row" key={g.cohort + g.category + g.status}>
          <span>
            {g.cohort} · {g.category} · {g.status} · {money(g.knownPesewas)}
            {g.missing ? " · partial" : ""}
          </span>
          <svg
            role="img"
            aria-label={
              g.cohort +
              " / " +
              g.category +
              " / " +
              g.knownPesewas +
              " pesewas"
            }
            viewBox="0 0 1000 12"
            width="100%"
            height="12"
          >
            <rect
              width={(Math.abs(g.knownPesewas) / max) * 1000}
              height="12"
              fill="#b3b3b3"
            />
          </svg>
        </div>
      ))}
      {!known.length && (
        <p>
          No known monetary amount to chart. {rows.length} filtered source
          records remain in the table.
        </p>
      )}
    </Card>
  );
}
export function ReportsAnalytics() {
  const m = useWorkspace(),
    { q, f, update } = useFilters(),
    kind = (
      reportKinds.includes(q.get("kind") as ReportKind)
        ? q.get("kind")
        : "Customer receipts"
    ) as ReportKind,
    all = reportRows(m.business, kind, m.actor),
    rows = filterReportRows(all, f),
    [exported, setExported] = useState(""),
    allowed = canReadReport(m.actor, kind);
  function download() {
    try {
      // A filter can update history before its transition paints. Export the
      // requested URL scope even if the user immediately activates Download.
      const latestQuery = new URLSearchParams(window.location.search),
        latestKind = reportKinds.includes(latestQuery.get("kind") as ReportKind)
          ? (latestQuery.get("kind") as ReportKind)
          : "Customer receipts",
        latestFilters = filtersFromQuery(latestQuery),
        latestRows = filterReportRows(
          reportRows(m.business, latestKind, m.actor),
          latestFilters,
        ),
        csv = reportCsv(m.business, latestKind, m.actor, latestFilters),
        url = URL.createObjectURL(
          new Blob([csv], { type: "text/csv;charset=utf-8" }),
        ),
        a = document.createElement("a");
      a.href = url;
      a.download =
        "dumpiit-" +
        latestKind.replace(/[^a-z0-9]+/gi, "-").toLowerCase() +
        "-" +
        latestFilters.start +
        "-" +
        latestFilters.end +
        ".csv";
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setExported(
        "CSV download generated for " +
          latestRows.length +
          " filtered source records.",
      );
    } catch (e) {
      setExported(e instanceof Error ? e.message : "Export unavailable.");
    }
  }
  return (
    <Shell title="Reports and analytics">
      <PeriodControls />
      <Select
        label="Report family"
        value={kind}
        onChange={(kind) => {
          update({
            kind,
            cohort: "",
            status: "",
            areaId: "",
            customerId: "",
            employeeId: "",
            driverId: "",
            vehicleId: "",
            supplierId: "",
            service: "",
          });
          setExported("");
        }}
        options={reportKinds.map((k) => [k, k])}
      />
      {allowed ? (
        <>
          <ReportFiltersPanel kind={kind} all={all} />
          <Card title="Report coverage">
            <p>
              {rows.length} permitted source records ·{" "}
              {all.filter((r) => !r.date && !r.periodStart).length} undated
              sources {f.includeUndated ? "shown separately" : "excluded"}.
              Reporting basis is recorded/provisional; current obligations and
              snapshots are labelled by their source date basis.
            </p>
            <div className="change-actions">
              <Button
                variant="primary"
                disabled={
                  !m.actor.permissions.includes("report-export") ||
                  reportFilterProblems(f).length > 0
                }
                onClick={download}
              >
                Download filtered CSV
              </Button>
              <span>PDF and XLSX unavailable.</span>
            </div>
            {exported && <p role="status">{exported}</p>}
          </Card>
          <ReportChart rows={rows} />
          <SourceTable rows={rows} label="Report result table" />
        </>
      ) : (
        <p role="alert">This mock session cannot access this report family.</p>
      )}
    </Shell>
  );
}
export function RelatedFinancialReporting({
  expenseId,
}: {
  expenseId: string;
}) {
  const m = useWorkspace();
  if (
    !m.actor.permissions.includes("report-read") ||
    !m.actor.permissions.includes("finance-read")
  )
    return null;
  const e = projectPurchasing(m.business).expenses.find(
    (e) => e.id === expenseId,
  );
  if (!e) return null;
  return (
    <Card title="Reporting classification">
      <Data
        rows={[
          ["Original expense category", e.category],
          [
            "Current report mapping",
            reportingExpenseCategory(m.business, e.id, e.category),
          ],
        ]}
      />
      <Link to={"/financial-adjustments?source=" + expenseId}>
        Inspect linked reporting adjustments
      </Link>
    </Card>
  );
}
