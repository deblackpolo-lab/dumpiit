import { RelatedInventory } from "./Inventory";
import { RelatedFinancialReporting } from "./Reporting";
import { useState, type ReactNode } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import {
  projectPurchasing,
  purchasingProblems,
  purchasingSource,
  purchasingSummary,
  expenseView,
  expenseCategories,
  purchaseClasses,
  orderTotal,
  purchaseState,
  purchaseQuantities,
  payable,
  supplierPaymentState,
  supplierPaymentProof,
  parsePesewas,
  decimalAmount,
  money as formatMoney,
  type PurchasingChange,
  type Supplier,
  type PurchaseOrder,
  type PurchaseLine,
  type Outcome,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta } from "../data/commands";
import { PageHeading } from "../components/Layout";
import { Card, Button, Dialog } from "../components/ui";
import { Feedback } from "../components/operations";
const money = (n: number | null) =>
  n !== null && !Number.isSafeInteger(n) ? "Invalid amount" : formatMoney(n);
const amount = (v: string) => parsePesewas(v) ?? NaN;
const paymentLabel = (state: string) =>
  ({
    pending: "Pending",
    confirmed: "Confirmed",
    process: "Processing",
    fail: "Failed",
    uncertain: "Uncertain",
  })[state] ?? state;
const reviewLabels: Record<string, string> = {
  id: "Identity",
  reference: "Reference",
  name: "Name",
  contact: "Contact",
  email: "Email",
  location: "Location",
  category: "Category",
  status: "Status",
  description: "Description",
  amountPesewas: "Amount",
  sourceDate: "Source date",
  recordedDate: "Recorded date",
  supplierId: "Supplier",
  invoiceId: "Invoice",
  evidenceRef: "Evidence reference",
  vehicleId: "Vehicle",
  employeeId: "Employee",
  orderId: "Order",
  date: "Date",
  note: "Source note",
  inspection: "Inspection",
  verified: "Verified",
  disputed: "Disputed",
  initial: "Initial payment state",
};
const uid = (prefix: string) => prefix + "-" + crypto.randomUUID();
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
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
function Heading({ title, children }: { title: string; children: ReactNode }) {
  const { actor } = useWorkspace();
  return (
    <>
      <PageHeading title={title} date="2027-02-17" />
      <div className="tabs" aria-label="Purchasing records">
        {[
          ["Expenses", "/expenses"],
          ["Suppliers", "/suppliers"],
          ["Purchases", "/purchases"],
        ].map(([label, to]) => (
          <Link className="button secondary" key={to} to={to}>
            {label}
          </Link>
        ))}
      </div>
      {actor.permissions.includes("finance-read") ? (
        children
      ) : (
        <p role="alert">
          Financial records are restricted in this mock session.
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
  change: PurchasingChange;
  onClose: () => void;
  onSaved: () => void;
}) {
  const mock = useWorkspace(),
    [meta] = useState(() => commandMeta(mock.business.revision, "2027-02-17")),
    [ack, setAck] = useState(false),
    [result, setResult] = useState<Outcome | null>(null),
    errors = purchasingProblems(mock.business, change),
    record = "record" in change ? change.record : null,
    projected = projectPurchasing(mock.business),
    payment =
      "paymentId" in change
        ? projected.payments.find((p) => p.id === change.paymentId)
        : undefined,
    balance = payment ? payable(mock.business, payment.invoiceId) : undefined,
    order =
      "orderId" in change
        ? projected.orders.find((o) => o.id === change.orderId)
        : undefined;
  return (
    <Dialog title="Review purchasing action" onClose={onClose}>
      <h3>{purchasingSource(change)}</h3>
      <p>{change.kind.replaceAll("-", " ")}</p>
      {record && (
        <Data
          rows={Object.entries(record)
            .filter(
              ([k, v]) => k !== "lines" && typeof v !== "object" && v !== null,
            )
            .map(
              ([k, v]) =>
                [
                  reviewLabels[k] ?? k,
                  k === "amountPesewas" ? money(Number(v)) : String(v),
                ] as const,
            )}
        />
      )}
      {change.kind === "order-save" && (
        <>
          <p>Order value {money(orderTotal(change.record))}</p>
          {change.record.lines.map((l) => (
            <p key={l.id}>
              {l.description} · {l.quantity} {l.unit} × {money(l.unitPesewas)} ={" "}
              {money(l.quantity * l.unitPesewas)} · {l.classification}
            </p>
          ))}
        </>
      )}
      {change.kind === "goods-receive" &&
        change.record.lines.map((l) => (
          <p key={l.lineId}>
            {l.lineId}: {l.delivered} {l.unit} delivered − {l.rejected} rejected
            = {l.delivered - l.rejected} accepted for future inventory reference
          </p>
        ))}
      {change.kind === "expense-adjust" && (
        <Data
          rows={[
            [
              "Original amount",
              money(
                expenseView(mock.business, change.expenseId)?.amountPesewas ??
                  null,
              ),
            ],
            [
              "Current amount",
              money(
                expenseView(mock.business, change.expenseId)?.current ?? null,
              ),
            ],
            ["Proposed corrected amount", money(change.amountPesewas)],
            ["Test case", change.authorityId],
          ]}
        />
      )}
      {order && (
        <Data
          rows={[
            ["Order", order.reference],
            [
              "Supplier",
              projected.suppliers.find((s) => s.id === order.supplierId)?.name,
            ],
            ["Order value", money(orderTotal(order))],
            ["Current state", purchaseState(mock.business, order.id)],
            [
              "Test approval",
              order.id === "PO-BIN-DEMO-02"
                ? "APR-PO-DEMO-02"
                : order.id === "PO-FUEL-DEMO-01"
                  ? "APR-PO-FUEL-01"
                  : "No configured case",
            ],
          ]}
        />
      )}
      {"paymentId" in change && (
        <Data
          rows={[
            ["Payment", change.paymentId],
            ["Supplier invoice", payment?.invoiceId ?? "Unknown source"],
            ["Payment amount", money(payment?.amountPesewas ?? null)],
            ["Previously confirmed paid", money(balance?.paid ?? null)],
            ["Outstanding invoice", money(balance?.outstanding ?? null)],
            [
              "Current state",
              paymentLabel(
                supplierPaymentState(mock.business, change.paymentId),
              ),
            ],
            [
              "Confirmation evidence",
              "evidenceId" in change
                ? change.evidenceId
                : "No confirmed payment effect",
            ],
          ]}
        />
      )}
      <p>{change.note}</p>
      <p>
        O6/O7 remain unresolved. Order, receipt, invoice, payment and
        provisional cost are separate.
      </p>
      {errors.length > 0 && (
        <ul role="alert">
          {errors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      )}
      <label className="check-line">
        <input
          type="checkbox"
          checked={ack}
          onChange={(e) => setAck(e.target.checked)}
        />
        I reviewed this synthetic purchasing action and its separate effects
      </label>
      <Feedback result={result} />
      <div className="dialog-actions">
        <Button onClick={onClose}>Back to record</Button>
        <Button
          variant="primary"
          disabled={!ack || errors.length > 0}
          onClick={() => {
            const r = mock.execute({
              ...meta,
              type: "purchasing",
              change,
              reviewed: true,
            });
            setResult(r);
            if (r.ok) onSaved();
          }}
        >
          Accept mock change
        </Button>
      </div>
    </Dialog>
  );
}
function History({ id }: { id: string }) {
  const s = useWorkspace().business,
    base = s.purchasingBase,
    original = [
      ...base.suppliers,
      ...base.expenses,
      ...base.orders,
      ...base.receipts,
      ...base.invoices,
      ...base.payments,
      ...base.directPayments,
    ].find((x) => x.id === id);
  return (
    <Card title="Purchasing activity history">
      {original && (
        <div className="record-row">
          <strong>Retained original B08 synthetic source</strong>
          <span>
            {original.id} ·{" "}
            {"name" in original
              ? original.name
              : "description" in original
                ? original.description
                : "reference" in original
                  ? original.reference
                  : "evidenceRef" in original
                    ? original.evidenceRef
                    : ""}
          </span>
          {"amountPesewas" in original && (
            <span>Original source amount {money(original.amountPesewas)}</span>
          )}
          {"initial" in original && (
            <span>Imported payment state {original.initial}</span>
          )}
        </div>
      )}
      {s.purchasingEvents
        .filter((e) => purchasingSource(e.change) === id)
        .map((e) => (
          <div className="record-row" key={e.id}>
            <strong>{e.change.kind.replaceAll("-", " ")}</strong>
            <span>
              {e.time} · {e.actor}
            </span>
            <span>{e.change.note}</span>
            {e.change.kind === "expense-adjust" && (
              <span>
                {money(e.change.amountPesewas)} · {e.change.authorityId}
              </span>
            )}
            {"record" in e.change && "amountPesewas" in e.change.record && (
              <span>{money(e.change.record.amountPesewas)}</span>
            )}
            {e.change.kind === "goods-receive" && (
              <span>{e.change.record.evidenceRef}</span>
            )}
            {e.change.kind === "supplier-payment-confirm" && (
              <span>{e.change.evidenceId}</span>
            )}
          </div>
        ))}
    </Card>
  );
}
function Investigation({
  id,
  onReview,
}: {
  id: string;
  onReview: (c: PurchasingChange) => void;
}) {
  const [note, setNote] = useState("");
  return (
    <Card title="Investigation / proposed correction">
      <Field
        label="Purchasing investigation note"
        value={note}
        onChange={setNote}
      />
      <Button
        onClick={() =>
          onReview({ kind: "purchasing-note", sourceId: id, note })
        }
      >
        Review investigation
      </Button>
    </Card>
  );
}
function Filters({
  statuses,
  category = false,
  date = true,
}: {
  statuses: readonly string[];
  category?: boolean;
  date?: boolean;
}) {
  const [q, set] = useSearchParams(),
    update = (k: string, v: string) => {
      const n = new URLSearchParams(q);
      if (v) n.set(k, v);
      else n.delete(k);
      set(n);
    };
  return (
    <div className="filters">
      <Field
        label="Find purchasing records"
        value={q.get("q") ?? ""}
        onChange={(v) => update("q", v)}
      />
      <Select
        label="Record status"
        value={q.get("status") ?? ""}
        onChange={(v) => update("status", v)}
        options={[
          ["", "All statuses"],
          ...statuses.map((x) => [x, x] as const),
        ]}
      />
      {category && (
        <Select
          label="Expense category filter"
          value={q.get("category") ?? ""}
          onChange={(v) => update("category", v)}
          options={[
            ["", "All categories"],
            ...expenseCategories.map((x) => [x, x] as const),
          ]}
        />
      )}
      {date && (
        <Field
          label="Source date filter"
          type="date"
          value={q.get("date") ?? ""}
          onChange={(v) => update("date", v)}
        />
      )}
      <Button onClick={() => set({})}>Clear filters</Button>
    </div>
  );
}
function useActions() {
  const [change, setChange] = useState<PurchasingChange | null>(null);
  return {
    review: setChange,
    overlay: change ? (
      <Review
        change={change}
        onClose={() => setChange(null)}
        onSaved={() => setChange(null)}
      />
    ) : null,
  };
}
function ExpenseEditor({
  onReview,
}: {
  onReview: (c: PurchasingChange) => void;
}) {
  const s = useWorkspace().business,
    p = projectPurchasing(s),
    [id] = useState(() => uid("EXP")),
    [description, desc] = useState(""),
    [price, setPrice] = useState(""),
    [category, cat] = useState<string>(expenseCategories[0]),
    [supplier, sup] = useState(""),
    [invoice, inv] = useState(""),
    [evidence, ev] = useState(""),
    [date, dt] = useState("2027-02-17"),
    [vehicle, veh] = useState(""),
    [employee, emp] = useState(""),
    [note, nt] = useState("");
  return (
    <Card title="Expense draft">
      <div className="form-grid">
        <Field
          label="Expense description"
          value={description}
          onChange={desc}
        />
        <Field label="Expense amount GH₵" value={price} onChange={setPrice} />
        <Select
          label="Expense category"
          value={category}
          onChange={cat}
          options={expenseCategories.map((x) => [x, x])}
        />
        <Select
          label="Expense supplier"
          value={supplier}
          onChange={(v) => {
            sup(v);
            inv("");
          }}
          options={[
            ["", "No supplier"],
            ...p.suppliers
              .filter((x) => x.status === "Active")
              .map((x) => [x.id, x.name] as const),
          ]}
        />
        <Select
          label="Expense source invoice"
          value={invoice}
          onChange={inv}
          options={[
            ["", "No invoice"],
            ...p.invoices
              .filter((x) => x.supplierId === supplier)
              .map((x) => [x.id, x.id] as const),
          ]}
        />
        <Field
          label="Expense source date"
          type="date"
          value={date}
          onChange={dt}
        />
        <Field
          label="Expense supporting evidence"
          value={evidence}
          onChange={ev}
        />
        <Select
          label="Related vehicle"
          value={vehicle}
          onChange={veh}
          options={[
            ["", "No vehicle"],
            ...s.vehicles.map((x) => [x.id, x.registration] as const),
          ]}
        />
        <Select
          label="Related employee"
          value={employee}
          onChange={emp}
          options={[
            ["", "No employee"],
            ...s.employees.map((x) => [x.id, x.id] as const),
          ]}
        />
        <Field label="Expense review reason" value={note} onChange={nt} />
      </div>
      <Button
        onClick={() =>
          onReview({
            kind: "expense-create",
            record: {
              id,
              description,
              amountPesewas: amount(price),
              category,
              supplierId: supplier || null,
              invoiceId: invoice || null,
              sourceDate: date,
              recordedDate: "2027-02-17",
              evidenceRef: evidence,
              vehicleId: vehicle || null,
              employeeId: employee || null,
              status: "Draft",
            },
            note,
          })
        }
      >
        Review expense draft
      </Button>
    </Card>
  );
}
export function Expenses() {
  const mock = useWorkspace(),
    p = projectPurchasing(mock.business),
    [q] = useSearchParams(),
    [editor, setEditor] = useState(false),
    [change, setChange] = useState<PurchasingChange | null>(null),
    navigate = useNavigate();
  const rows = p.expenses.filter((e) => {
    const v = expenseView(mock.business, e.id)!;
    return (
      `${e.id} ${e.description} ${p.suppliers.find((s) => s.id === e.supplierId)?.name ?? ""} ${e.evidenceRef}`
        .toLowerCase()
        .includes((q.get("q") ?? "").toLowerCase()) &&
      (!q.get("status") || v.status === q.get("status")) &&
      (!q.get("category") || e.category === q.get("category")) &&
      (!q.get("date") || e.sourceDate === q.get("date"))
    );
  });
  return (
    <Heading title="Expenses">
      <Filters
        statuses={["Draft", "Accepted provisional", "Disputed"]}
        category
      />
      <Button variant="primary" onClick={() => setEditor(!editor)}>
        {editor ? "Close expense editor" : "Add expense"}
      </Button>
      {editor && <ExpenseEditor onReview={setChange} />}
      <div
        className="table-scroll"
        role="region"
        aria-label="Expenses table"
        tabIndex={0}
      >
        <table className="purchasing-data-table">
          <thead>
            <tr>
              {[
                "Expense / payee",
                "Category / source",
                "Current amount",
                "Payment / source balance",
                "Date / review",
              ].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((e) => {
              const v = expenseView(mock.business, e.id)!;
              return (
                <tr key={e.id}>
                  <td>
                    <Link to={"/expenses/" + e.id}>{e.id}</Link>
                    <small>{e.description}</small>
                  </td>
                  <td>
                    {e.category}
                    <small>{e.evidenceRef}</small>
                  </td>
                  <td>
                    {money(v.current)}
                    <small>{v.classification}</small>
                  </td>
                  <td>
                    {money(v.paid)} confirmed paid
                    <small>
                      {e.invoiceId
                        ? money(
                            payable(mock.business, e.invoiceId).outstanding,
                          ) + " invoice outstanding"
                        : "No linked invoice balance"}
                    </small>
                  </td>
                  <td>
                    {e.sourceDate}
                    <small>{e.status}</small>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {!rows.length && <p>No matching expenses.</p>}
      {change && (
        <Review
          change={change}
          onClose={() => setChange(null)}
          onSaved={() => {
            const id = purchasingSource(change);
            setChange(null);
            setEditor(false);
            navigate("/expenses/" + id);
          }}
        />
      )}
    </Heading>
  );
}
export function ExpenseDetails() {
  const { id = "" } = useParams(),
    s = useWorkspace().business,
    e = expenseView(s, id),
    p = projectPurchasing(s),
    { review, overlay } = useActions(),
    [target, setTarget] = useState("430.00"),
    [authority, setAuthority] = useState("APR-REPAIR-430"),
    [note, setNote] = useState(""),
    [sourcePreview, setSourcePreview] = useState(false);
  return (
    <Heading title="Expense details">
      <Link to="/expenses">Back to expenses</Link>
      {!e ? (
        <p>Expense unavailable.</p>
      ) : (
        <>
          <Card title={e.id}>
            <Data
              rows={[
                ["Description", e.description],
                ["Category", e.category],
                ["Classification", e.classification],
                ["Original amount", money(e.amountPesewas)],
                ["Current source cost", money(e.current)],
                ["Confirmed payment", money(e.paid)],
                [
                  "Invoice outstanding",
                  e.invoiceId
                    ? money(payable(s, e.invoiceId).outstanding)
                    : "No invoice balance recorded",
                ],
                ["Source date", e.sourceDate],
                ["Recorded date", e.recordedDate],
                ["Review status", e.status],
                ["Supporting evidence", e.evidenceRef],
                [
                  "Supplier",
                  e.supplierId ? (
                    <Link to={"/suppliers/" + e.supplierId}>
                      {p.suppliers.find((x) => x.id === e.supplierId)?.name}
                    </Link>
                  ) : (
                    "No supplier recorded"
                  ),
                ],
                ["Source invoice", e.invoiceId ?? "No invoice linked"],
              ]}
            />
            <div className="dialog-actions">
              <Link to={"/money-accounts?source=" + e.id}>
                Open cashbook relationship
              </Link>
              {e.vehicleId && (
                <Link to={"/vehicles/" + e.vehicleId}>
                  Open vehicle {e.vehicleId}
                </Link>
              )}
              {e.employeeId && (
                <Link to={"/employees/" + e.employeeId}>
                  Open employee {e.employeeId}
                </Link>
              )}
            </div>
          </Card>
          <Button onClick={() => setSourcePreview(true)}>
            Review supporting source
          </Button>
          <RelatedFinancialReporting expenseId={e.id} />
          {sourcePreview && (
            <Dialog
              title="Synthetic supporting source"
              onClose={() => setSourcePreview(false)}
            >
              <Data
                rows={[
                  ["Reference", e.evidenceRef],
                  ["Original description", e.description],
                  ["Original source amount", money(e.amountPesewas)],
                  ["Source date", e.sourceDate],
                  ["Current provisional cost", money(e.current)],
                ]}
              />
              <p>
                Synthetic record representation. No real PDF is loaded or
                externally verified.
              </p>
              <Button onClick={() => setSourcePreview(false)}>
                Close source preview
              </Button>
            </Dialog>
          )}
          <Card title="Propose source correction">
            <p>
              Original evidence remains retained. Corrected cost does not change
              the invoice or record a payment.
            </p>
            <Field
              label="Corrected expense amount GH₵"
              value={target}
              onChange={setTarget}
            />
            <Select
              label="Expense correction case"
              value={authority}
              onChange={setAuthority}
              options={[
                ["", "No configured authority"],
                ["APR-REPAIR-430", "Test repair source corrected to 430.00"],
                [
                  "APR-DISPOSAL-REVERSE",
                  "Test disputed disposal source reversed to zero",
                ],
              ]}
            />
            <Field label="Correction reason" value={note} onChange={setNote} />
            <Button
              onClick={() =>
                review({
                  kind: "expense-adjust",
                  expenseId: id,
                  amountPesewas: amount(target),
                  authorityId: authority,
                  note,
                })
              }
            >
              Review expense correction
            </Button>
          </Card>
          <History id={id} />
          <Investigation id={id} onReview={review} />
          {overlay}
        </>
      )}
    </Heading>
  );
}
function SupplierEditor({
  record,
  onReview,
}: {
  record?: Supplier;
  onReview: (c: PurchasingChange) => void;
}) {
  const [r, set] = useState<Supplier>(
      () =>
        record ?? {
          id: uid("SUP"),
          reference: "",
          name: "",
          contact: "",
          email: "",
          location: "",
          category: "",
          status: "Active",
        },
    ),
    [note, nt] = useState("");
  return (
    <Card title="Supplier profile editor">
      <div className="form-grid">
        {(
          [
            "reference",
            "name",
            "contact",
            "email",
            "location",
            "category",
          ] as const
        ).map((k) => (
          <Field
            key={k}
            label={"Supplier " + k}
            value={r[k]}
            onChange={(v) => set({ ...r, [k]: v })}
          />
        ))}
        <Select
          label="Supplier status"
          value={r.status}
          onChange={(v) => set({ ...r, status: v as Supplier["status"] })}
          options={["Active", "Inactive"].map((x) => [x, x])}
        />
        <Field label="Supplier change reason" value={note} onChange={nt} />
      </div>
      <Button
        onClick={() => onReview({ kind: "supplier-save", record: r, note })}
      >
        Review supplier profile
      </Button>
    </Card>
  );
}
export function Suppliers() {
  const s = useWorkspace().business,
    p = projectPurchasing(s),
    [q] = useSearchParams(),
    [edit, setEdit] = useState(false),
    [change, setChange] = useState<PurchasingChange | null>(null),
    navigate = useNavigate();
  const rows = p.suppliers.filter(
    (x) =>
      `${x.name} ${x.reference} ${x.id}`
        .toLowerCase()
        .includes((q.get("q") ?? "").toLowerCase()) &&
      (!q.get("status") || x.status === q.get("status")),
  );
  return (
    <Heading title="Suppliers">
      <Filters statuses={["Active", "Inactive"]} date={false} />
      <Button variant="primary" onClick={() => setEdit(!edit)}>
        Add supplier
      </Button>
      {edit && <SupplierEditor onReview={setChange} />}
      <div
        className="table-scroll"
        role="region"
        aria-label="Suppliers table"
        tabIndex={0}
      >
        <table className="purchasing-data-table">
          <thead>
            <tr>
              {[
                "Supplier / contact",
                "Category / location",
                "Status",
                "Verified payable outstanding",
              ].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((x) => (
              <tr key={x.id}>
                <td>
                  <Link to={"/suppliers/" + x.id}>
                    {x.id} · {x.name}
                  </Link>
                  <small>{x.email}</small>
                </td>
                <td>
                  {x.category}
                  <small>{x.location}</small>
                </td>
                <td>{x.status}</td>
                <td>
                  {money(
                    p.invoices
                      .filter(
                        (i) =>
                          i.supplierId === x.id && i.verified && !i.disputed,
                      )
                      .reduce((n, i) => n + payable(s, i.id).outstanding, 0),
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && <p>No matching suppliers.</p>}
      {change && (
        <Review
          change={change}
          onClose={() => setChange(null)}
          onSaved={() => navigate("/suppliers/" + purchasingSource(change))}
        />
      )}
    </Heading>
  );
}
function InvoiceEditor({
  supplierId,
  orderId,
  onReview,
}: {
  supplierId: string;
  orderId?: string;
  onReview: (c: PurchasingChange) => void;
}) {
  const [id] = useState(() => uid("INV")),
    [reference, ref] = useState(""),
    [price, pr] = useState(""),
    [evidence, ev] = useState(""),
    [note, nt] = useState("");
  return (
    <Card title="Record supplier invoice">
      <Field label="Invoice reference" value={reference} onChange={ref} />
      <Field label="Invoice amount GH₵" value={price} onChange={pr} />
      <Field label="Invoice evidence" value={evidence} onChange={ev} />
      <Field label="Invoice reason" value={note} onChange={nt} />
      <Button
        onClick={() =>
          onReview({
            kind: "invoice-record",
            record: {
              id,
              supplierId,
              orderId: orderId ?? null,
              reference,
              amountPesewas: amount(price),
              date: "2027-02-17",
              evidenceRef: evidence,
              verified: false,
              disputed: false,
            },
            note,
          })
        }
      >
        Review unverified invoice
      </Button>
      <p>
        New evidence remains unverified; no new payable approval policy is
        configured.
      </p>
    </Card>
  );
}
function InvoicePanel({
  id,
  onReview,
}: {
  id: string;
  onReview: (c: PurchasingChange) => void;
}) {
  const s = useWorkspace().business,
    p = projectPurchasing(s),
    i = p.invoices.find((x) => x.id === id)!,
    v = payable(s, id),
    [note, nt] = useState(""),
    [reference, ref] = useState(""),
    [price, pr] = useState(""),
    [paymentId] = useState(() => uid("SPAY"));
  return (
    <Card title={id}>
      <Data
        rows={[
          ["Invoice reference", i.reference],
          [
            "Verified invoice amount",
            i.verified
              ? money(i.amountPesewas)
              : "Unverified · " + money(i.amountPesewas),
          ],
          ["Confirmed paid", money(v.paid)],
          [
            "Outstanding payable",
            v.verified ? money(v.outstanding) : "Verification unresolved",
          ],
          ["Pending / processing / uncertain reservations", money(v.held)],
          ["Evidence", i.evidenceRef],
          ["Disputed", i.disputed ? "Yes" : "No"],
        ]}
      />
      {i.orderId && (
        <Link to={"/purchases/" + i.orderId}>
          Open source purchase {i.orderId}
        </Link>
      )}
      {p.payments
        .filter((x) => x.invoiceId === id)
        .map((payment) => (
          <div className="record-row" key={payment.id}>
            <strong>
              {payment.id} · {paymentLabel(supplierPaymentState(s, payment.id))}
            </strong>
            <span>
              {payment.reference} · {money(payment.amountPesewas)}
            </span>
            <span>
              {supplierPaymentProof(s, payment.id)
                ? "Confirmed source " + supplierPaymentProof(s, payment.id)
                : "No confirmed payment source"}
            </span>
            <div className="dialog-actions">
              {(["process", "fail", "uncertain", "confirm"] as const).map(
                (kind) => (
                  <Button
                    key={kind}
                    onClick={() =>
                      onReview(
                        kind === "confirm"
                          ? {
                              kind: "supplier-payment-confirm",
                              paymentId: payment.id,
                              evidenceId:
                                payment.id === "SPAY-TCW-02"
                                  ? "CONFIRM-TCW-1000-DEMO"
                                  : (payment.evidenceRef ?? ""),
                              note,
                            }
                          : {
                              kind: ("supplier-payment-" + kind) as
                                | "supplier-payment-process"
                                | "supplier-payment-fail"
                                | "supplier-payment-uncertain",
                              paymentId: payment.id,
                              note,
                            },
                      )
                    }
                  >
                    {kind === "process"
                      ? "Simulate processing"
                      : kind === "fail"
                        ? "Record failed result"
                        : kind === "uncertain"
                          ? "Record uncertain result"
                          : "Review payment confirmation"}{" "}
                    {payment.id}
                  </Button>
                ),
              )}
            </div>
            <Link to={"/money-accounts?source=" + payment.id}>
              Open supplier cashbook source
            </Link>
            <History id={payment.id} />
          </div>
        ))}
      <Field label={"Payment review note " + id} value={note} onChange={nt} />
      <details>
        <summary>New pending supplier payment</summary>
        <Field
          label={"New supplier payment reference " + id}
          value={reference}
          onChange={ref}
        />
        <Field
          label={"New supplier payment amount GH₵ " + id}
          value={price}
          onChange={pr}
        />
        <Button
          onClick={() =>
            onReview({
              kind: "supplier-payment-create",
              record: {
                id: paymentId,
                supplierId: i.supplierId,
                invoiceId: id,
                reference,
                amountPesewas: amount(price),
                initial: "Pending",
                evidenceRef: null,
              },
              note,
            })
          }
        >
          Review pending payment {id}
        </Button>
      </details>
      <History id={id} />
    </Card>
  );
}
export function SupplierDetails() {
  const { id = "" } = useParams(),
    s = useWorkspace().business,
    p = projectPurchasing(s),
    supplier = p.suppliers.find((x) => x.id === id),
    { review, overlay } = useActions(),
    [edit, setEdit] = useState(false);
  return (
    <Heading title="Supplier details and payables">
      <Link to="/suppliers">Back to suppliers</Link>
      {!supplier ? (
        <p>Supplier unavailable.</p>
      ) : (
        <>
          <Card title={supplier.name}>
            <Data
              rows={[
                ["Stable reference", supplier.reference],
                ["Status", supplier.status],
                ["Contact", supplier.contact],
                ["Email", supplier.email],
                ["Location", supplier.location],
                ["Category", supplier.category],
              ]}
            />
            <Button onClick={() => setEdit(!edit)}>
              Edit supplier profile
            </Button>
            <Link
              className="button secondary"
              to={"/purchases/new?supplier=" + id}
            >
              Create purchase order
            </Link>
          </Card>
          {edit && (
            <SupplierEditor
              key={JSON.stringify(supplier)}
              record={supplier}
              onReview={review}
            />
          )}
          <Card title="Purchase and delivery history">
            {p.orders
              .filter((o) => o.supplierId === id)
              .map((o) => (
                <div className="record-row" key={o.id}>
                  <Link to={"/purchases/" + o.id}>{o.id}</Link>
                  <span>
                    Order value {money(orderTotal(o))} ·{" "}
                    {purchaseState(s, o.id)}
                  </span>
                  <span>
                    Accepted goods value{" "}
                    {money(
                      o.lines.reduce(
                        (n, l) =>
                          n +
                          purchaseQuantities(s, o.id, l.id).accepted *
                            l.unitPesewas,
                        0,
                      ),
                    )}{" "}
                    · no inferred payment
                  </span>
                </div>
              ))}
          </Card>
          {p.invoices
            .filter((i) => i.supplierId === id)
            .map((i) => (
              <InvoicePanel key={i.id} id={i.id} onReview={review} />
            ))}
          <InvoiceEditor supplierId={id} onReview={review} />
          <History id={id} />
          <Investigation id={id} onReview={review} />
          {overlay}
        </>
      )}
    </Heading>
  );
}
function OrderEditor({
  record,
  supplierId,
  onReview,
}: {
  record?: PurchaseOrder;
  supplierId?: string;
  onReview: (c: PurchasingChange) => void;
}) {
  const p = projectPurchasing(useWorkspace().business),
    [id] = useState(() => record?.id ?? uid("PO")),
    [ref, rf] = useState(record?.reference ?? ""),
    [supplier, sup] = useState(record?.supplierId ?? supplierId ?? ""),
    [note, nt] = useState(record?.note ?? ""),
    [date, dt] = useState(record?.date ?? "2027-02-17"),
    [lines, setLines] = useState(
      () =>
        record?.lines.map((l) => ({
          ...l,
          quantityText: String(l.quantity),
          priceText: decimalAmount(l.unitPesewas),
        })) ?? [
          {
            id: "LINE-1",
            description: "",
            classification: "Unclassified" as PurchaseLine["classification"],
            unit: "pieces" as PurchaseLine["unit"],
            quantity: 1,
            unitPesewas: 0,
            quantityText: "1",
            priceText: "",
          },
        ],
    );
  const converted = lines.map((l) => ({
    id: l.id,
    description: l.description,
    classification: l.classification,
    unit: l.unit,
    quantity: Number(l.quantityText),
    unitPesewas: amount(l.priceText),
  }));
  return (
    <Card title="Purchase order editor">
      <div className="form-grid">
        <Field label="Order reference" value={ref} onChange={rf} />
        <Select
          label="Order supplier"
          value={supplier}
          onChange={sup}
          options={[
            ["", "Choose supplier"],
            ...p.suppliers
              .filter((x) => x.status === "Active")
              .map((x) => [x.id, x.name] as const),
          ]}
        />
        <Field label="Order date" type="date" value={date} onChange={dt} />
      </div>
      {lines.map((l, index) => {
        const update = (k: string, v: string) =>
          setLines(lines.map((x, i) => (i === index ? { ...x, [k]: v } : x)));
        return (
          <fieldset key={l.id}>
            <legend>Order line {index + 1}</legend>
            <div className="form-grid">
              <Field
                label={"Item description " + (index + 1)}
                value={l.description}
                onChange={(v) => update("description", v)}
              />
              <Select
                label={"Item class " + (index + 1)}
                value={l.classification}
                onChange={(v) => update("classification", v)}
                options={purchaseClasses.map((x) => [x, x])}
              />
              <Select
                label={"Item unit " + (index + 1)}
                value={l.unit}
                onChange={(v) => update("unit", v)}
                options={["pieces", "bins", "litres", "service"].map((x) => [
                  x,
                  x,
                ])}
              />
              <Field
                label={"Quantity " + (index + 1)}
                value={l.quantityText}
                onChange={(v) => update("quantityText", v)}
              />
              <Field
                label={"Unit price GH₵ " + (index + 1)}
                value={l.priceText}
                onChange={(v) => update("priceText", v)}
              />
            </div>
            <p>
              Line total{" "}
              {money(converted[index].quantity * converted[index].unitPesewas)}
            </p>
            <Button
              onClick={() => setLines(lines.filter((_, i) => i !== index))}
            >
              Remove line {index + 1}
            </Button>
          </fieldset>
        );
      })}
      <Button
        onClick={() =>
          setLines([
            ...lines,
            {
              id: uid("LINE"),
              description: "",
              classification: "Unclassified",
              unit: "pieces",
              quantity: 1,
              unitPesewas: 0,
              quantityText: "1",
              priceText: "",
            },
          ])
        }
      >
        Add order line
      </Button>
      <p>
        Order total{" "}
        {money(converted.reduce((n, l) => n + l.quantity * l.unitPesewas, 0))}
      </p>
      <Field label="Order review note" value={note} onChange={nt} />
      <Button
        onClick={() =>
          onReview({
            kind: "order-save",
            record: {
              id,
              reference: ref,
              supplierId: supplier,
              date,
              lines: converted,
              note,
            },
            note,
          })
        }
      >
        Review order draft
      </Button>
    </Card>
  );
}
export function Purchases() {
  const s = useWorkspace().business,
    p = projectPurchasing(s),
    [q, set] = useSearchParams();
  const rows = p.orders.filter(
    (o) =>
      `${o.id} ${o.reference} ${p.suppliers.find((x) => x.id === o.supplierId)?.name}`
        .toLowerCase()
        .includes((q.get("q") ?? "").toLowerCase()) &&
      (!q.get("status") || purchaseState(s, o.id) === q.get("status")) &&
      (!q.get("supplier") || o.supplierId === q.get("supplier")) &&
      (!q.get("date") || o.date === q.get("date")),
  );
  return (
    <Heading title="Purchases and orders">
      <Filters
        statuses={[
          "Draft",
          "Submitted",
          "Approved · test-only",
          "Partially received",
          "Fully received",
          "Cancelled",
        ]}
      />
      <Select
        label="Purchase supplier filter"
        value={q.get("supplier") ?? ""}
        onChange={(v) => {
          const next = new URLSearchParams(q);
          if (v) next.set("supplier", v);
          else next.delete("supplier");
          set(next);
        }}
        options={[
          ["", "All suppliers"],
          ...p.suppliers.map((x) => [x.id, x.name] as const),
        ]}
      />
      <Link className="button primary" to="/purchases/new">
        Create purchase order
      </Link>
      <div
        className="table-scroll"
        role="region"
        aria-label="Purchases table"
        tabIndex={0}
      >
        <table className="purchasing-data-table">
          <thead>
            <tr>
              {[
                "Order / supplier",
                "Items / classification",
                "Value",
                "Delivery / review",
              ].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id}>
                <td>
                  <Link to={"/purchases/" + o.id}>{o.reference}</Link>
                  <small>
                    {p.suppliers.find((x) => x.id === o.supplierId)?.name}
                  </small>
                </td>
                <td>
                  {o.lines.map((l) => (
                    <div key={l.id}>
                      {l.description}
                      <small>
                        {l.classification} · {l.quantity} {l.unit}
                      </small>
                    </div>
                  ))}
                </td>
                <td>
                  {money(orderTotal(o))}
                  <small>Order value; no inferred cost/payment</small>
                </td>
                <td>
                  {purchaseState(s, o.id)}
                  <small>
                    {o.lines
                      .map((l) => {
                        const q = purchaseQuantities(s, o.id, l.id);
                        return q.undelivered + " " + l.unit + " undelivered";
                      })
                      .join(" · ")}
                  </small>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && <p>No matching orders.</p>}
    </Heading>
  );
}
function ReceiptEditor({
  order,
  onReview,
}: {
  order: PurchaseOrder;
  onReview: (c: PurchasingChange) => void;
}) {
  const [id] = useState(() => uid("GR")),
    [evidence, ev] = useState(""),
    [inspection, ins] = useState(""),
    [note, nt] = useState(""),
    [values, set] = useState(() =>
      order.lines.map((l) => ({
        lineId: l.id,
        unit: l.unit,
        delivered: "",
        rejected: "0",
      })),
    );
  return (
    <Card title="Record delivery and inspection">
      {values.map((l, index) => (
        <fieldset key={l.lineId}>
          <legend>
            {order.lines[index].description} · {l.unit}
          </legend>
          <Field
            label={"Delivered " + l.lineId}
            value={l.delivered}
            onChange={(v) =>
              set(
                values.map((x, i) =>
                  i === index ? { ...x, delivered: v } : x,
                ),
              )
            }
          />
          <Field
            label={"Rejected " + l.lineId}
            value={l.rejected}
            onChange={(v) =>
              set(
                values.map((x, i) => (i === index ? { ...x, rejected: v } : x)),
              )
            }
          />
        </fieldset>
      ))}
      <Field label="Goods receipt evidence" value={evidence} onChange={ev} />
      <Field label="Inspection findings" value={inspection} onChange={ins} />
      <Field label="Receipt review note" value={note} onChange={nt} />
      <Button
        onClick={() =>
          onReview({
            kind: "goods-receive",
            record: {
              id,
              orderId: order.id,
              supplierId: order.supplierId,
              evidenceRef: evidence,
              inspection,
              lines: values
                .filter((l) => l.delivered !== "")
                .map((l) => ({
                  ...l,
                  delivered: Number(l.delivered),
                  rejected: Number(l.rejected),
                })),
            },
            note,
          })
        }
      >
        Review goods receipt
      </Button>
      <p>
        Accepted quantities reference a future inventory handoff. No
        usable-stock, bin identity, fuel stock, expense or payment is created.
      </p>
    </Card>
  );
}
export function PurchaseDetails() {
  const { id = "" } = useParams(),
    [params] = useSearchParams(),
    s = useWorkspace().business,
    p = projectPurchasing(s),
    o = p.orders.find((x) => x.id === id),
    navigate = useNavigate(),
    [edit, setEdit] = useState(false),
    [receive, setReceive] = useState(false),
    [change, setChange] = useState<PurchasingChange | null>(null),
    [note, nt] = useState("");
  return (
    <Heading title="Purchase details and goods receipt">
      <Link to="/purchases">Back to purchases</Link>
      {o && <RelatedInventory orderId={o.id} />}
      {id === "new" ? (
        <OrderEditor
          supplierId={params.get("supplier") ?? undefined}
          onReview={setChange}
        />
      ) : !o ? (
        <p>Purchase unavailable.</p>
      ) : (
        <>
          <Card title={o.reference}>
            <Data
              rows={[
                [
                  "Supplier",
                  <Link to={"/suppliers/" + o.supplierId}>
                    {p.suppliers.find((x) => x.id === o.supplierId)?.name}
                  </Link>,
                ],
                ["Order value", money(orderTotal(o))],
                ["Order status", purchaseState(s, id)],
                ["Date", o.date],
                ["Source note", o.note],
              ]}
            />
            <div className="dialog-actions">
              <Button onClick={() => setEdit(!edit)}>Edit draft order</Button>
              <Button onClick={() => setReceive(!receive)}>
                Record goods receipt
              </Button>
            </div>
            <Field label="Order action reason" value={note} onChange={nt} />
            {(["order-submit", "order-approve", "order-cancel"] as const).map(
              (kind) => (
                <Button
                  key={kind}
                  onClick={() => setChange({ kind, orderId: id, note })}
                >
                  {kind === "order-submit"
                    ? "Review submission"
                    : kind === "order-approve"
                      ? "Review test-only approval"
                      : "Review cancellation"}
                </Button>
              ),
            )}
          </Card>
          {edit && <OrderEditor record={o} onReview={setChange} />}
          <div
            className="table-scroll"
            role="region"
            aria-label="Purchase quantities"
            tabIndex={0}
          >
            <table className="purchasing-data-table">
              <thead>
                <tr>
                  {[
                    "Item / unit / treatment",
                    "Ordered",
                    "Delivered",
                    "Rejected",
                    "Accepted",
                    "Undelivered",
                    "Order value",
                  ].map((x) => (
                    <th key={x}>{x}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {o.lines.map((l) => {
                  const q = purchaseQuantities(s, id, l.id);
                  return (
                    <tr key={l.id}>
                      <td>
                        {l.description}
                        <small>
                          {l.id} · {l.unit} · {l.classification} · costing
                          pending O7
                        </small>
                      </td>
                      {[
                        q.ordered,
                        q.delivered,
                        q.rejected,
                        q.accepted,
                        q.undelivered,
                      ].map((n, i) => (
                        <td key={i}>{n}</td>
                      ))}
                      <td>{money(l.quantity * l.unitPesewas)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {receive && <ReceiptEditor key={id} order={o} onReview={setChange} />}
          <Card title="Accepted receipt sources">
            {p.receipts
              .filter((r) => r.orderId === id)
              .map((r) => (
                <div className="record-row" key={r.id}>
                  <strong>
                    {r.id} · {r.evidenceRef}
                  </strong>
                  <span>{r.inspection}</span>
                  {r.lines.map((l) => (
                    <span key={l.lineId}>
                      {l.lineId}: {l.delivered} {l.unit} delivered, {l.rejected}{" "}
                      rejected, {l.delivered - l.rejected} accepted.{" "}
                      {l.rejected > 0
                        ? "Rejected-item follow-up remains open."
                        : "No rejected units in this receipt."}
                    </span>
                  ))}
                  <span>
                    Future inventory source {r.id}; availability not assessed.
                  </span>
                  <Button
                    onClick={() =>
                      setChange({
                        kind: "goods-receive",
                        record: r,
                        note: "Recheck exact recorded source; duplicate must not add quantity",
                      })
                    }
                  >
                    Recheck same receipt {r.evidenceRef}
                  </Button>
                </div>
              ))}
          </Card>
          {p.invoices
            .filter((i) => i.orderId === id)
            .map((i) => (
              <InvoicePanel key={i.id} id={i.id} onReview={setChange} />
            ))}
          <InvoiceEditor
            supplierId={o.supplierId}
            orderId={id}
            onReview={setChange}
          />
          <History id={id} />
          {p.receipts
            .filter((r) => r.orderId === id)
            .map((r) => (
              <History key={r.id} id={r.id} />
            ))}
          <Investigation id={id} onReview={setChange} />
        </>
      )}
      {change && (
        <Review
          change={change}
          onClose={() => setChange(null)}
          onSaved={() => {
            const c = change;
            setChange(null);
            if (c.kind === "order-save") {
              setEdit(false);
              navigate("/purchases/" + c.record.id);
            }
          }}
        />
      )}
    </Heading>
  );
}
export function PurchasingSummary() {
  const s = useWorkspace().business,
    view = purchasingSummary(s);
  return (
    <Card title="Purchasing source snapshot">
      <Data
        rows={[
          [
            "Accepted provisional source costs · O7 pending",
            money(view.provisional),
          ],
          ["Disputed source amounts", money(view.disputed)],
          ["Confirmed supplier/direct payments", money(view.paid)],
          ["Verified supplier payables outstanding", money(view.payables)],
        ]}
      />
      <p>
        Orders, receipts and payments do not add another cost. Accounting basis
        and profit remain unresolved.
      </p>
      <Link to="/expenses">Inspect expenses and purchasing</Link>
    </Card>
  );
}
export function RelatedPurchasing({
  vehicleId,
  employeeId,
}: {
  vehicleId?: string;
  employeeId?: string;
}) {
  const s = useWorkspace().business,
    p = projectPurchasing(s);
  return (
    <Card title="Related expense sources">
      {p.expenses
        .filter(
          (e) =>
            (vehicleId && e.vehicleId === vehicleId) ||
            (employeeId && e.employeeId === employeeId),
        )
        .map((e) => (
          <div className="record-row" key={e.id}>
            <Link to={"/expenses/" + e.id}>
              {e.id} · {e.description}
            </Link>
            <span>
              {money(expenseView(s, e.id)?.current ?? null)} · {e.status}
            </span>
          </div>
        ))}
      <Link to="/expenses">Open expenses</Link>
      <p>Expense records do not complete maintenance or change salaries.</p>
    </Card>
  );
}
