import { useState, type ReactNode } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import {
  inventoryRecords,
  inventoryLedger,
  inventoryProblems,
  inventorySource,
  inventoryPermission,
  stockBalance,
  stockUnits,
  stockCategories,
  captureStockCount,
  countState,
  requestState,
  companyAssets,
  inventoryExceptions,
  incidentResolved,
  projectPurchasing,
  purchaseQuantities,
  money as formatMoney,
  parsePesewas,
  type InventoryChange,
  type StockItem,
  type StockRequest,
  type StockCount,
  type Equipment,
  type PropertyIncident,
  type Outcome,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta } from "../data/commands";
import { Card, Button, Dialog } from "../components/ui";
import { PageHeading } from "../components/Layout";
import { Feedback } from "../components/operations";
const money = (n: number | null) =>
  n !== null && !Number.isSafeInteger(n) ? "Invalid amount" : formatMoney(n);
const shown = (n: number) =>
  Number.isSafeInteger(n) ? String(n) : "Invalid whole quantity";
const uid = (p: string) => p + "-" + crypto.randomUUID();
const qty = (s: string) =>
  s.trim() !== "" && /^\d+$/.test(s) ? Number(s) : NaN;
const stage = (s: string) =>
  ({
    pending: "Pending",
    confirm: "Confirmed",
    fail: "Failed",
    uncertain: "Uncertain",
    retry: "Pending retry",
  })[s] ?? s;
function Field({
  label,
  value,
  onChange,
  type = "text",
  readOnly = false,
}: {
  label: string;
  value: string;
  onChange?: (s: string) => void;
  type?: string;
  readOnly?: boolean;
}) {
  return (
    <label className="field">
      {label}
      <input
        aria-label={label}
        type={type}
        value={value}
        readOnly={readOnly}
        onChange={(e) => onChange?.(e.target.value)}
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
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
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
  headers: readonly string[];
  children: ReactNode;
}) {
  return (
    <>
      <p className="table-context">Scroll horizontally for more columns.</p>
      <div
        className="table-scroll"
        role="region"
        aria-label={label}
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
function Shell({ title, children }: { title: string; children: ReactNode }) {
  const m = useWorkspace();
  return (
    <section className="inventory-workspace">
      <PageHeading title={title} date="2027-02-18" />
      <nav className="change-actions" aria-label="Inventory navigation">
        {[
          ["/stock", "Stock"],
          ["/stock-movements", "Movements"],
          ["/stock-counts", "Stock count"],
          ["/assets", "Assets"],
          ["/incidents", "Losses & damage"],
        ].map(([to, label]) => (
          <Link key={to} className="button secondary" to={to}>
            {label}
          </Link>
        ))}
      </nav>
      {m.actor.permissions.includes("inventory-read") ? (
        children
      ) : (
        <p role="alert">Restricted inventory view.</p>
      )}
    </section>
  );
}
function Review({
  change,
  onClose,
  onSaved,
}: {
  change: InventoryChange;
  onClose: () => void;
  onSaved: () => void;
}) {
  const m = useWorkspace(),
    [meta] = useState(() => commandMeta(m.business.revision, "2027-02-18")),
    [ack, setAck] = useState(false),
    [out, setOut] = useState<Outcome | null>(null);
  const errors = inventoryProblems(m.business, change),
    r = inventoryRecords(m.business),
    source = inventorySource(change),
    request =
      "requestId" in change
        ? r.requests.find((x) => x.id === change.requestId)
        : change.kind === "movement-propose"
          ? change.record
          : null,
    count =
      "countId" in change
        ? r.counts.find((x) => x.id === change.countId)
        : change.kind === "count-save"
          ? change.record
          : null;
  return (
    <Dialog title="Review inventory action" onClose={onClose}>
      <h3>{source}</h3>
      <p>{change.kind}</p>
      {request && (
        <Data
          rows={[
            ["Item", request.itemId],
            ["Quantity", shown(request.quantity) + " " + request.unit],
            ["From", request.from ?? "Previously issued custody"],
            ["To", request.to ?? "Operational employee custody"],
            ["Employee", request.employeeId ?? "Not applicable"],
            ["Work source", request.workId ?? "Not applicable"],
            [
              "Current source quantity",
              request.from
                ? stockBalance(m.business, request.itemId, request.from)
                    .recorded
                : "Return requires accepted usable condition",
            ],
          ]}
        />
      )}{" "}
      {count && (
        <Data
          rows={count.rows.map((l) => [
            l.itemId,
            l.recorded +
              " recorded / " +
              shown(l.counted) +
              " counted / difference " +
              shown(l.counted - l.recorded) +
              " " +
              l.unit,
          ])}
        />
      )}{" "}
      {change.kind === "item-save" && (
        <Data
          rows={[
            ["Name", change.record.name],
            ["Unit", change.record.unit],
            ["Status", change.record.status],
            ["Threshold", change.record.threshold ?? "Unset"],
          ]}
        />
      )}{" "}
      {change.kind === "equipment-custody" && (
        <Data
          rows={[
            ["Equipment", change.assetId],
            ["Destination", change.locationId],
            ["Custodian", change.employeeId ?? "Unassigned"],
          ]}
        />
      )}{" "}
      {change.kind === "incident-report" && (
        <Data
          rows={[
            [
              "Affected source",
              change.record.target + " · " + change.record.targetId,
            ],
            [
              "Quantity",
              shown(change.record.quantity) + " " + change.record.unit,
            ],
            ["Evidence", change.record.evidence],
            [
              "Reported estimate",
              money(change.record.estimatePesewas) +
                " · not an accounting loss",
            ],
          ]}
        />
      )}{" "}
      {"evidence" in change && <p>Evidence: {change.evidence || "Required"}</p>}
      <p>{change.note}</p>
      <p>
        Physical quantities and financial recognition remain separate. No salary
        deduction, customer charge, cashbook posting or replacement bin custody.
      </p>
      {errors.length > 0 && (
        <div role="alert">
          <ul>
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}
      {!m.actor.permissions.includes(inventoryPermission(change)) && (
        <p role="alert">Restricted action for this mock staff session.</p>
      )}
      <label className="check-line">
        <input
          type="checkbox"
          checked={ack}
          onChange={(e) => setAck(e.target.checked)}
        />
        I reviewed this synthetic inventory action and its separate effects
      </label>
      <Feedback result={out} />
      <div className="dialog-actions">
        <Button onClick={onClose}>Back to source</Button>
        <Button
          variant="primary"
          disabled={
            !ack ||
            errors.length > 0 ||
            !m.actor.permissions.includes(inventoryPermission(change))
          }
          onClick={() => {
            const out = m.execute({
              ...meta,
              type: "inventory",
              change,
              reviewed: true,
            });
            setOut(out);
            if (out.ok) onSaved();
          }}
        >
          Accept inventory change
        </Button>
      </div>
    </Dialog>
  );
}
function useActions() {
  const [change, set] = useState<InventoryChange | null>(null);
  return {
    review: set,
    overlay: change ? (
      <Review
        key={JSON.stringify(change)}
        change={change}
        onClose={() => set(null)}
        onSaved={() => set(null)}
      />
    ) : null,
  };
}
function History({ id }: { id?: string }) {
  const s = useWorkspace().business;
  return (
    <Card title="Inventory source history">
      {s.inventoryEvents
        .filter((e) => !id || inventorySource(e.change) === id)
        .map((e) => (
          <div className="record-row" key={e.id}>
            <div>
              <strong>
                {e.change.kind} · {inventorySource(e.change)}
              </strong>
              <p>
                {e.time} · {e.actor}
              </p>
              <p>{e.change.note}</p>
              {"evidence" in e.change && <p>{e.change.evidence}</p>}
            </div>
          </div>
        ))}
    </Card>
  );
}
function ItemEditor({
  item,
  onReview,
}: {
  item?: StockItem;
  onReview: (c: InventoryChange) => void;
}) {
  const s = useWorkspace().business;
  const [v, set] = useState<StockItem>(
      () =>
        item ?? {
          id: uid("STK"),
          name: "",
          description: "",
          category: "Office consumables",
          unit: "pieces",
          type: "Consumable",
          status: "Draft",
          threshold: null,
          supplierId: null,
          source: "Synthetic stock-item draft; no receipt or cost inferred",
        },
    ),
    [threshold, setThreshold] = useState(item?.threshold?.toString() ?? ""),
    [note, setNote] = useState("");
  return (
    <Card title={item ? "Stock settings" : "Stock item draft"}>
      <Field
        label="Stock item identity"
        value={v.id}
        readOnly={!!item}
        onChange={(id) => set({ ...v, id })}
      />
      <Field
        label="Item name"
        value={v.name}
        onChange={(name) => set({ ...v, name })}
      />
      <Field
        label="Item description"
        value={v.description}
        onChange={(description) => set({ ...v, description })}
      />
      <Select
        label="Item category"
        value={v.category}
        onChange={(category) =>
          set({ ...v, category: category as StockItem["category"] })
        }
        options={stockCategories
          .filter((c) => c !== "Reusable bin intake")
          .map((c) => [c, c])}
      />
      <Select
        label="Item unit"
        value={v.unit}
        onChange={(unit) => set({ ...v, unit: unit as StockItem["unit"] })}
        options={stockUnits.filter((x) => x !== "bins").map((c) => [c, c])}
      />
      {item && (
        <Select
          label="Item status"
          value={v.status}
          onChange={(status) =>
            set({ ...v, status: status as StockItem["status"] })
          }
          options={["Active", "Draft", "Archived"].map((x) => [x, x])}
        />
      )}
      <Field
        label="Low-stock threshold (blank means unset)"
        value={threshold}
        onChange={setThreshold}
      />
      <Select
        label="Related supplier"
        value={v.supplierId ?? ""}
        onChange={(supplierId) => set({ ...v, supplierId: supplierId || null })}
        options={[
          ["", "Unlinked historical source"],
          ...projectPurchasing(s).suppliers.map((x) => [x.id, x.name] as const),
        ]}
      />
      <Field label="Item change reason" value={note} onChange={setNote} />
      <Button
        onClick={() =>
          onReview({
            kind: "item-save",
            record: {
              ...v,
              threshold: threshold.trim() === "" ? null : qty(threshold),
            },
            note,
          })
        }
      >
        Review item changes
      </Button>
    </Card>
  );
}
export function ConsumableStock() {
  const s = useWorkspace().business,
    r = inventoryRecords(s),
    [q, set] = useSearchParams(),
    [editor, show] = useState(false),
    a = useActions();
  const location = q.get("location") || undefined,
    items = r.items.filter(
      (i) =>
        i.type === "Consumable" &&
        (!q.get("q") ||
          (i.id + " " + i.name)
            .toLowerCase()
            .includes(q.get("q")!.toLowerCase())) &&
        (!q.get("category") || i.category === q.get("category")) &&
        (!q.get("status") || i.status === q.get("status")),
    );
  const update = (k: string, v: string) =>
    set({ ...Object.fromEntries(q), [k]: v });
  return (
    <Shell title="Consumable stock">
      <div className="booking-toolbar">
        <Field
          label="Find stock item"
          value={q.get("q") ?? ""}
          onChange={(v) => update("q", v)}
        />
        <Select
          label="Stock category filter"
          value={q.get("category") ?? ""}
          onChange={(v) => update("category", v)}
          options={[
            ["", "All categories"],
            ...stockCategories
              .filter((x) => x !== "Reusable bin intake")
              .map((x) => [x, x] as const),
          ]}
        />
        <Select
          label="Stock location filter"
          value={location ?? ""}
          onChange={(v) => update("location", v)}
          options={[
            ["", "All locations"],
            ...s.inventoryBase.locations.map((x) => [x.id, x.name] as const),
          ]}
        />
        <Select
          label="Stock status filter"
          value={q.get("status") ?? ""}
          onChange={(v) => update("status", v)}
          options={[
            ["", "All states"],
            ...["Active", "Draft", "Archived"].map((x) => [x, x] as const),
          ]}
        />
      </div>
      <div className="change-actions">
        <Button variant="primary" onClick={() => show(!editor)}>
          Create item draft
        </Button>
        <Link className="button secondary" to="/purchases/PO-BIN-DEMO-02">
          Open purchase order
        </Link>
        <Link className="button secondary" to="/stock-counts">
          Start stock count
        </Link>
      </div>
      {editor && <ItemEditor onReview={a.review} />}
      <Table
        label="Consumable stock table"
        headers={[
          "Item / category",
          "Unit / location",
          "Recorded",
          "Reserved / held",
          "Available",
          "Threshold / state",
        ]}
      >
        {items.map((i) => {
          const b = stockBalance(s, i.id, location);
          return (
            <tr key={i.id}>
              <td>
                <Link to={"/stock/" + i.id}>{i.name}</Link>
                <p>
                  {i.id} · {i.category}
                </p>
              </td>
              <td>
                {i.unit} · {location ?? "All stores"}
              </td>
              <td>{b.recorded}</td>
              <td>
                {b.reserved} reserved / {b.held} held
              </td>
              <td>{b.available}</td>
              <td>
                {i.threshold === null
                  ? "Threshold unset"
                  : i.threshold + " " + i.unit}{" "}
                · {i.status}
                {b.available === 0
                  ? " · Unavailable"
                  : i.threshold !== null && b.available < i.threshold
                    ? " · Low stock"
                    : ""}
              </td>
            </tr>
          );
        })}
      </Table>
      {!items.length && <p>No matching stock items.</p>}
      <Card title="Specialised property and stock">
        <Link to="/stock/BIN-INTAKE">
          Accepted reusable-bin intake quantities
        </Link>
        <p>
          Bin identities and custody stay in the company-bin register. Office
          fuel is managed separately.
        </p>
      </Card>
      <InventorySummary />
      {a.overlay}
    </Shell>
  );
}
export function StockItemDetails() {
  const { id } = useParams(),
    s = useWorkspace().business,
    r = inventoryRecords(s),
    item = r.items.find((x) => x.id === id),
    [edit, show] = useState(false),
    a = useActions();
  if (!item)
    return (
      <Shell title="Stock item unavailable">
        <Link to="/stock">Back to stock</Link>
      </Shell>
    );
  return (
    <Shell title="Stock item details">
      <div className="change-actions">
        <Link className="button secondary" to="/stock">
          Back to stock
        </Link>
        {item.type === "Consumable" && (
          <>
            <Link
              className="button primary"
              to={"/stock-movements?new=Issue&item=" + item.id}
            >
              Issue supplies
            </Link>
            <Link
              className="button secondary"
              to={"/stock-movements?new=Return&item=" + item.id}
            >
              Return / transfer
            </Link>
            <Button onClick={() => show(!edit)}>Stock settings</Button>
          </>
        )}
      </div>
      <Card title={item.name}>
        <Data
          rows={[
            ["Identity", item.id],
            ["Description", item.description],
            ["Unit", item.unit],
            ["Category", item.category],
            ["Status", item.status],
            ["Source", item.source],
            ["Threshold", item.threshold ?? "Not configured"],
            [
              "Supplier",
              item.supplierId ? (
                <Link to={"/suppliers/" + item.supplierId}>
                  {item.supplierId}
                </Link>
              ) : (
                "Historical supplier reference; not linked to a configured supplier"
              ),
            ],
          ]}
        />
      </Card>
      {edit && <ItemEditor item={item} onReview={a.review} />}
      <Table
        label="Item location balances"
        headers={[
          "Location",
          "Recorded",
          "Reserved",
          "Held / intake",
          "Available",
        ]}
      >
        {s.inventoryBase.locations.map((l) => {
          const b = stockBalance(s, item.id, l.id);
          return (
            <tr key={l.id}>
              <td>{l.name}</td>
              <td>
                {b.recorded} {item.unit}
              </td>
              <td>{b.reserved}</td>
              <td>{b.held}</td>
              <td>{b.available}</td>
            </tr>
          );
        })}
      </Table>
      {item.type === "Bin intake" && (
        <p>
          Accepted reusable-bin quantities await specialist identity intake. No
          new physical bin ID, usable allocation or custody is created here.
        </p>
      )}
      <div className="change-actions">
        <Link to={"/stock-movements?item=" + item.id}>
          Inspect quantity sources
        </Link>
        <Link to="/stock-counts">Physical count</Link>
        <Link to="/incidents">Losses and damage</Link>
      </div>
      <MovementRows itemId={item.id} />
      {(r.requests.some(
        (x) => x.itemId === item.id && requestState(s, x.id) !== "confirm",
      ) ||
        r.counts.some((c) => c.rows.some((l) => l.itemId === item.id)) ||
        r.incidents.some(
          (i) => i.target === "Stock" && i.targetId === item.id,
        )) && (
        <Card title="Pending movements and investigations">
          {r.requests
            .filter(
              (x) =>
                x.itemId === item.id && requestState(s, x.id) !== "confirm",
            )
            .map((x) => (
              <p key={x.id}>
                <Link
                  to={"/stock-movements?item=" + item.id + "&request=" + x.id}
                >
                  Pending source {x.id}
                </Link>{" "}
                · {stage(requestState(s, x.id))} · {x.quantity} {x.unit}
              </p>
            ))}
          {r.counts
            .filter((c) => c.rows.some((l) => l.itemId === item.id))
            .map((c) => (
              <p key={c.id}>
                <Link to={"/stock-counts?count=" + c.id}>
                  {c.reference} · {countState(s, c.id)}
                </Link>
              </p>
            ))}
          {r.incidents
            .filter((i) => i.target === "Stock" && i.targetId === item.id)
            .map((i) => (
              <p key={i.id}>
                <Link to={"/incidents?incident=" + i.id}>
                  {i.reference} · source investigation
                </Link>
              </p>
            ))}
        </Card>
      )}
      <History id={item.id} />
      {a.overlay}
    </Shell>
  );
}
function MovementRows({
  itemId,
  orderId,
  q = "",
  type = "",
}: {
  itemId?: string;
  orderId?: string;
  q?: string;
  type?: string;
}) {
  const s = useWorkspace().business,
    rows = inventoryLedger(s).filter(
      (m) =>
        (!type || m.kind === type) &&
        (!itemId || m.itemId === itemId) &&
        (!orderId || m.source.includes(orderId)) &&
        (!q || JSON.stringify(m).toLowerCase().includes(q.toLowerCase())),
    );
  return (
    <Table
      label="Accepted stock movements"
      headers={[
        "Movement / item",
        "Type / source",
        "From → to",
        "Quantity / unit",
        "Actor / time",
      ]}
    >
      {rows.map((m) => (
        <tr key={m.id}>
          <td>
            {m.id}
            <p>
              <Link to={"/stock/" + m.itemId}>{m.itemId}</Link>
            </p>
          </td>
          <td>
            {m.kind}
            <p>{m.source}</p>
            <details>
              <summary>Source details</summary>
              <p>{m.note}</p>
            </details>
          </td>
          <td>
            {m.from ?? "Source receipt / opening"} →{" "}
            {m.to ?? "Issued / physical correction"}
          </td>
          <td>
            {m.quantity} {m.unit}
          </td>
          <td>
            {m.actor}
            <p>{m.time}</p>
          </td>
        </tr>
      ))}
    </Table>
  );
}
function MovementEditor({
  initial = "Issue",
  itemId = "DET-001",
  onReview,
}: {
  initial?: string;
  itemId?: string;
  onReview: (c: InventoryChange) => void;
}) {
  const s = useWorkspace().business,
    r = inventoryRecords(s),
    [id, setId] = useState(() => uid("MOVE")),
    [kind, setKind] = useState<StockRequest["kind"]>(
      initial as StockRequest["kind"],
    ),
    [item, setItem] = useState(itemId),
    [quantity, setQuantity] = useState("4"),
    [unit, setUnit] = useState(
      r.items.find((i) => i.id === itemId)?.unit ?? "containers",
    ),
    [from, setFrom] = useState("ST-OF"),
    [to, setTo] = useState("ST-DEP"),
    [employee, setEmployee] = useState("EMP-DEMO-011"),
    [work, setWork] = useState("COL-B01-03"),
    [issue, setIssue] = useState(""),
    [condition, setCondition] = useState<StockRequest["condition"]>("Usable"),
    [evidence, setEvidence] = useState(""),
    [note, setNote] = useState("");
  const locations = s.inventoryBase.locations.map(
    (l) => [l.id, l.name] as const,
  );
  return (
    <Card title="Stock movement draft">
      <Field label="Movement reference" value={id} onChange={setId} />
      <Select
        label="Movement type"
        value={kind}
        onChange={(v) => setKind(v as StockRequest["kind"])}
        options={["Issue", "Return", "Transfer"].map((v) => [v, v])}
      />
      <Select
        label="Movement item"
        value={item}
        onChange={(v) => {
          setItem(v);
          setUnit(r.items.find((i) => i.id === v)!.unit);
        }}
        options={r.items
          .filter((i) => i.type === "Consumable")
          .map((i) => [i.id, i.name + " · " + i.id])}
      />
      <Field
        label="Movement quantity (whole units)"
        value={quantity}
        onChange={setQuantity}
      />
      <Select
        label="Movement unit"
        value={unit}
        onChange={(v) => setUnit(v as StockRequest["unit"])}
        options={stockUnits.map((v) => [v, v])}
      />
      {kind !== "Return" && (
        <Select
          label="Movement source location"
          value={from}
          onChange={setFrom}
          options={locations}
        />
      )}{" "}
      {kind !== "Issue" && (
        <Select
          label="Movement destination location"
          value={to}
          onChange={setTo}
          options={locations}
        />
      )}{" "}
      {kind === "Return" && (
        <Select
          label="Original accepted issue"
          value={issue}
          onChange={(v) => {
            setIssue(v);
            const old = r.requests.find((x) => x.id === v);
            if (old) {
              setItem(old.itemId);
              setUnit(old.unit);
              setEmployee(old.employeeId ?? "");
              setWork(old.workId ?? "");
              setTo(old.from ?? "ST-OF");
            }
          }}
          options={[
            ["", "Select issued source"],
            ...r.requests
              .filter(
                (x) =>
                  x.kind === "Issue" && requestState(s, x.id) === "confirm",
              )
              .map((x) => [x.id, x.reference + " · " + x.itemId] as const),
          ]}
        />
      )}{" "}
      {kind !== "Transfer" && (
        <>
          <Select
            label="Movement employee"
            value={employee}
            onChange={setEmployee}
            options={[
              ["", "Select canonical employee"],
              ...s.employees.map(
                (e) =>
                  [
                    e.id,
                    e.id +
                      " · " +
                      (s.persons.find((p) => p.id === e.personId)?.name ?? ""),
                  ] as const,
              ),
            ]}
          />
          <Select
            label="Operational work source"
            value={work}
            onChange={setWork}
            options={s.bookings.map((b) => [b.id, b.id])}
          />
        </>
      )}
      <Select
        label="Returned or issued condition"
        value={condition}
        onChange={(v) => setCondition(v as StockRequest["condition"])}
        options={["Usable", "Unverified", "Damaged"].map((v) => [v, v])}
      />
      <Field
        label="Movement supporting evidence"
        value={evidence}
        onChange={setEvidence}
      />
      <Field label="Movement reason" value={note} onChange={setNote} />
      <Button
        onClick={() =>
          onReview({
            kind: "movement-propose",
            record: {
              id,
              reference: id,
              kind,
              itemId: item,
              quantity: qty(quantity),
              unit,
              from: kind === "Return" ? null : from,
              to: kind === "Issue" ? null : to,
              employeeId: kind === "Transfer" ? null : employee || null,
              workId: kind === "Transfer" ? null : work || null,
              issueId: kind === "Return" ? issue || null : null,
              condition,
              evidence,
            },
            note,
          })
        }
      >
        Review pending movement
      </Button>
      <p>
        Pending movements have no quantity effect. An issue records employee
        custody, not measured consumption.
      </p>
    </Card>
  );
}
function RequestPanel({
  request,
  onReview,
}: {
  request: StockRequest;
  onReview: (c: InventoryChange) => void;
}) {
  const s = useWorkspace().business,
    [note, setNote] = useState(""),
    [evidence, setEvidence] = useState("");
  return (
    <Card title={request.reference}>
      <Data
        rows={[
          ["Movement", request.kind + " · " + request.itemId],
          ["Quantity", shown(request.quantity) + " " + request.unit],
          [
            "From / to",
            (request.from ?? "Issued custody") +
              " → " +
              (request.to ?? "Employee custody"),
          ],
          [
            "Employee / work",
            (request.employeeId ?? "None") + " · " + (request.workId ?? "None"),
          ],
          ["Source evidence", request.evidence],
          ["Status", stage(requestState(s, request.id))],
        ]}
      />
      <Field
        label={"Movement outcome evidence " + request.id}
        value={evidence}
        onChange={setEvidence}
      />
      <Field
        label={"Movement outcome reason " + request.id}
        value={note}
        onChange={setNote}
      />
      <div className="change-actions">
        {(
          [
            ["movement-confirm", "Confirm movement"],
            ["movement-fail", "Record movement failure"],
            ["movement-uncertain", "Record uncertain movement"],
            ["movement-retry", "Review failed movement retry"],
          ] as const
        ).map(([kind, label]) => (
          <Button
            key={kind}
            onClick={() =>
              onReview({ kind, requestId: request.id, evidence, note })
            }
          >
            {label} {request.id}
          </Button>
        ))}
      </div>
      <History id={request.id} />
    </Card>
  );
}
function ReceiptMapper({
  onReview,
}: {
  onReview: (c: InventoryChange) => void;
}) {
  const s = useWorkspace().business,
    p = projectPurchasing(s),
    r = inventoryRecords(s),
    [source, setSource] = useState(""),
    [item, setItem] = useState("DET-001"),
    [location, setLocation] = useState("ST-OF"),
    [note, setNote] = useState("");
  return (
    <details>
      <summary>Associate an existing accepted receipt</summary>
      <Select
        label="Accepted purchase line"
        value={source}
        onChange={setSource}
        options={[
          ["", "Select a received line"],
          ...p.orders.flatMap((o) =>
            o.lines
              .filter((l) =>
                p.receipts.some(
                  (g) =>
                    g.orderId === o.id &&
                    g.lines.some((x) => x.lineId === l.id),
                ),
              )
              .map(
                (l) =>
                  [
                    o.id + "/" + l.id,
                    o.id + " · " + l.description + " · " + l.unit,
                  ] as const,
              ),
          ),
        ]}
      />
      <Select
        label="Receipt stock item"
        value={item}
        onChange={setItem}
        options={r.items.map((i) => [i.id, i.id + " · " + i.unit])}
      />
      <Select
        label="Receipt destination"
        value={location}
        onChange={setLocation}
        options={s.inventoryBase.locations.map((l) => [l.id, l.name])}
      />
      <Field
        label="Receipt association reason"
        value={note}
        onChange={setNote}
      />
      <Button
        onClick={() => {
          const [orderId, lineId] = source.split("/");
          onReview({
            kind: "receipt-bind",
            record: {
              orderId: orderId ?? "",
              lineId: lineId ?? "",
              itemId: item,
              locationId: location,
            },
            note,
          });
        }}
      >
        Review receipt association
      </Button>
      <p>
        Uses the existing accepted receipt event. No second goods receipt,
        invoice, payment or expense.
      </p>
    </details>
  );
}
export function StockMovements() {
  const s = useWorkspace().business,
    r = inventoryRecords(s),
    [q, set] = useSearchParams(),
    a = useActions(),
    [editor, show] = useState(!!q.get("new"));
  const order = q.get("order") ?? undefined,
    item = q.get("item") ?? undefined;
  return (
    <Shell title="Stock movement ledger">
      <div className="booking-toolbar">
        <Field
          label="Find movement or source"
          value={q.get("q") ?? ""}
          onChange={(v) => set({ ...Object.fromEntries(q), q: v })}
        />
        <Select
          label="Ledger movement filter"
          value={q.get("type") ?? ""}
          onChange={(v) => set({ ...Object.fromEntries(q), type: v })}
          options={[
            ["", "All types"],
            ...[
              "Opening",
              "Receipt",
              "Issue",
              "Return",
              "Transfer",
              "Correction",
              "Historical write-off",
            ].map((x) => [x, x] as const),
          ]}
        />
      </div>
      <Button variant="primary" onClick={() => show(!editor)}>
        New stock movement
      </Button>
      {editor && (
        <MovementEditor
          initial={q.get("new") ?? "Issue"}
          itemId={item ?? "DET-001"}
          onReview={a.review}
        />
      )}
      <ReceiptMapper onReview={a.review} />
      {order && (
        <Card title="Related purchase receipt">
          <Link to={"/purchases/" + order}>Open purchase {order}</Link>
          {projectPurchasing(s)
            .orders.find((o) => o.id === order)
            ?.lines.map((l) => {
              const v = purchaseQuantities(s, order, l.id);
              return (
                <p key={l.id}>
                  {l.id} · {v.ordered} ordered / {v.delivered} delivered /{" "}
                  {v.rejected} rejected / {v.accepted} accepted /{" "}
                  {v.undelivered} undelivered · {l.unit}
                </p>
              );
            })}
          <p>
            Rejected disposition and undelivered quantities remain separate.
            Reusable bin intake is held for individual identity assessment.
          </p>
        </Card>
      )}
      <MovementRows
        itemId={item}
        orderId={order}
        type={q.get("type") ?? ""}
        q={q.get("q") ?? ""}
      />
      {r.requests
        .filter(
          (v) =>
            (!item || v.itemId === item) &&
            (!q.get("request") || v.id === q.get("request")),
        )
        .map((v) => (
          <RequestPanel key={v.id} request={v} onReview={a.review} />
        ))}
      <History />
      {a.overlay}
    </Shell>
  );
}
export function PhysicalStockCount() {
  const s = useWorkspace().business,
    r = inventoryRecords(s),
    [q] = useSearchParams(),
    a = useActions(),
    [reference, setRef] = useState(() => uid("COUNT")),
    [date, setDate] = useState("2027-02-18"),
    [location, setLocation] = useState("ST-OF"),
    [items, setItems] = useState<string[]>(["LIN-001"]),
    [draft, setDraft] = useState<StockCount | null>(null),
    [note, setNote] = useState(""),
    [authority, setAuthority] = useState("APP-COUNT-LIN-38"),
    [evidence, setEvidence] = useState("COUNT-LIN-38-EVIDENCE");
  const selected = q.get("count"),
    counts = r.counts.filter((c) => !selected || c.id === selected);
  return (
    <Shell title="Physical stock count">
      <Card title="Count scope">
        <Field label="Count reference" value={reference} onChange={setRef} />
        <Field
          label="Stock count date"
          type="date"
          value={date}
          onChange={setDate}
        />
        <Select
          label="Count location"
          value={location}
          onChange={setLocation}
          options={s.inventoryBase.locations.map((l) => [l.id, l.name])}
        />
        <fieldset>
          <legend>Count items</legend>
          {r.items
            .filter((i) => i.type === "Consumable")
            .map((i) => (
              <label className="check-line" key={i.id}>
                <input
                  type="checkbox"
                  checked={items.includes(i.id)}
                  onChange={(e) =>
                    setItems(
                      e.target.checked
                        ? [...items, i.id]
                        : items.filter((x) => x !== i.id),
                    )
                  }
                />
                {i.name} · {i.id} · {i.unit}
              </label>
            ))}
        </fieldset>
        <Button
          onClick={() =>
            setDraft(
              captureStockCount(s, reference, reference, location, items, date),
            )
          }
        >
          Capture recorded snapshot
        </Button>
      </Card>
      {draft && !r.counts.some((c) => c.id === draft.id) && (
        <Card title="Captured count draft">
          <p>
            {draft.locationId} · {draft.reference} · balances as captured
          </p>
          {draft.rows.map((l, index) => (
            <div key={l.itemId}>
              <Data
                rows={[
                  ["Recorded " + l.itemId, l.recorded + " " + l.unit],
                  ["Difference " + l.itemId, shown(l.counted - l.recorded)],
                ]}
              />
              <Field
                label={"Physical count " + l.itemId}
                value={Number.isNaN(l.counted) ? "" : String(l.counted)}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    rows: draft.rows.map((x, n) =>
                      n === index ? { ...x, counted: qty(v) } : x,
                    ),
                  })
                }
              />
              <Field
                label={"Count unit " + l.itemId}
                value={l.unit}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    rows: draft.rows.map((x, n) =>
                      n === index ? { ...x, unit: v as StockItem["unit"] } : x,
                    ),
                  })
                }
              />
            </div>
          ))}
          <Field
            label="Count investigation reason"
            value={note}
            onChange={setNote}
          />
          <Button
            onClick={() =>
              a.review({ kind: "count-save", record: draft, note })
            }
          >
            Review saved count draft
          </Button>
        </Card>
      )}
      <div className="change-actions">
        <Link to="/stock-counts">All count records</Link>
        <Link to="/stock-movements">Movement sources</Link>
      </div>
      {counts.map((c) => (
        <Card key={c.id} title={c.reference}>
          <Data
            rows={[
              ["Location", c.locationId],
              ["Count date", c.date],
              ["Count status", countState(s, c.id)],
            ]}
          />
          <Table
            label={"Count " + c.id}
            headers={[
              "Item / unit",
              "Recorded snapshot",
              "Physically counted",
              "Variance",
              "Current recorded",
            ]}
          >
            {c.rows.map((l) => (
              <tr key={l.itemId}>
                <td>
                  {l.itemId} · {l.unit}
                </td>
                <td>{l.recorded}</td>
                <td>{l.counted}</td>
                <td>{l.counted - l.recorded}</td>
                <td>{stockBalance(s, l.itemId, c.locationId).recorded}</td>
              </tr>
            ))}
          </Table>
          <Field
            label={"Count review reason " + c.id}
            value={note}
            onChange={setNote}
          />
          <div className="change-actions">
            <Button
              onClick={() =>
                a.review({ kind: "count-submit", countId: c.id, note })
              }
            >
              Submit count {c.id}
            </Button>
            <Button
              onClick={() =>
                a.review({ kind: "count-reject", countId: c.id, note })
              }
            >
              Reject count {c.id}
            </Button>
          </div>
          <Field
            label="Correction authority"
            value={authority}
            onChange={setAuthority}
          />
          <Field
            label="Count correction evidence"
            value={evidence}
            onChange={setEvidence}
          />
          <Button
            onClick={() =>
              a.review({
                kind: "count-correct",
                countId: c.id,
                authority,
                evidence,
                note,
              })
            }
          >
            Review authorised correction {c.id}
          </Button>
          <Link to={"/incidents?count=" + c.id}>Investigate this variance</Link>
          <p>
            A saved/submitted count changes no stock or financial loss. Only the
            explicit40→38 liners case permits one reviewed correction.
          </p>
          <History id={c.id} />
        </Card>
      ))}
      {!counts.length && <p>No saved stock counts.</p>}
      {a.overlay}
    </Shell>
  );
}
function EquipmentEditor({
  onReview,
}: {
  onReview: (c: InventoryChange) => void;
}) {
  const s = useWorkspace().business,
    [id, setId] = useState(() => uid("EQ")),
    [name, setName] = useState(""),
    [category, setCategory] = useState<Equipment["category"]>("Company tool"),
    [purchase, setPurchase] = useState(""),
    [source, setSource] = useState(""),
    [note, setNote] = useState("");
  return (
    <Card title="Equipment draft">
      <Field label="Equipment identity" value={id} onChange={setId} />
      <Field label="Equipment name" value={name} onChange={setName} />
      <Select
        label="Equipment category"
        value={category}
        onChange={(v) => setCategory(v as Equipment["category"])}
        options={[
          "Washing equipment",
          "Company tool",
          "Office equipment",
          "Other equipment",
        ].map((v) => [v, v])}
      />
      <Select
        label="Equipment purchase reference"
        value={purchase}
        onChange={setPurchase}
        options={[
          ["", "Unlinked acquisition source"],
          ...projectPurchasing(s).orders.map((o) => [o.id, o.id] as const),
        ]}
      />
      <Field
        label="Equipment acquisition source"
        value={source}
        onChange={setSource}
      />
      <Field label="Equipment draft reason" value={note} onChange={setNote} />
      <Button
        onClick={() =>
          onReview({
            kind: "equipment-save",
            record: {
              id,
              name,
              category,
              purchaseId: purchase || null,
              source,
              received: false,
              locationId: null,
              employeeId: null,
              condition: "Unverified",
              acquisitionPesewas: null,
            },
            note,
          })
        }
      >
        Review equipment draft
      </Button>
      <p>
        Purchase references do not prove physical receipt, allocation or
        acquisition value.
      </p>
    </Card>
  );
}
function EquipmentPanel({
  asset,
  onReview,
}: {
  asset: Equipment;
  onReview: (c: InventoryChange) => void;
}) {
  const m = useWorkspace(),
    s = m.business,
    [location, setLocation] = useState(asset.locationId ?? "ST-OF"),
    [employee, setEmployee] = useState(asset.employeeId ?? ""),
    [evidence, setEvidence] = useState(""),
    [note, setNote] = useState("");
  const current = companyAssets(s).find((a) => a.id === asset.id)!;
  return (
    <Card title={asset.id + " · " + asset.name}>
      <Data
        rows={[
          ["Original acquisition source", asset.source],
          [
            "Received",
            asset.received
              ? "Retained accepted B10 physical source"
              : "Unconfirmed draft",
          ],
          ["Recorded location", asset.locationId ?? "Unconfirmed"],
          [
            "Recorded custodian",
            asset.employeeId ? (
              <Link to={"/employees/" + asset.employeeId}>
                {asset.employeeId}
              </Link>
            ) : (
              "Unassigned"
            ),
          ],
          ["Condition", current.condition],
          [
            "Operational availability",
            current.available ? "Available" : "Unavailable",
          ],
          ...(m.actor.permissions.includes("finance-read")
            ? [
                [
                  "Illustrative acquisition",
                  money(asset.acquisitionPesewas) +
                    " · valuation/depreciation unresolved",
                ] as const,
              ]
            : []),
        ]}
      />
      {asset.purchaseId && (
        <Link to={"/purchases/" + asset.purchaseId}>
          Open purchase {asset.purchaseId}
        </Link>
      )}
      <Select
        label={"Equipment location " + asset.id}
        value={location}
        onChange={setLocation}
        options={s.inventoryBase.locations.map((l) => [l.id, l.name])}
      />
      <Select
        label={"Equipment custodian " + asset.id}
        value={employee}
        onChange={setEmployee}
        options={[
          ["", "Unassigned"],
          ...s.employees.map((e) => [e.id, e.id] as const),
        ]}
      />
      <Field
        label={"Equipment evidence " + asset.id}
        value={evidence}
        onChange={setEvidence}
      />
      <Field
        label={"Equipment action reason " + asset.id}
        value={note}
        onChange={setNote}
      />
      <div className="change-actions">
        <Button
          onClick={() =>
            onReview({
              kind: "equipment-custody",
              assetId: asset.id,
              locationId: location,
              employeeId: employee || null,
              evidence,
              note,
            })
          }
        >
          Review custody {asset.id}
        </Button>
        <Button
          onClick={() =>
            onReview({
              kind: "equipment-recover",
              assetId: asset.id,
              evidence,
              note,
            })
          }
        >
          Review repair or recovery {asset.id}
        </Button>
        <Link to={"/incidents?target=Equipment&asset=" + asset.id}>
          Report property incident
        </Link>
      </div>
      <p>
        PW-001 repair fixture: REPAIR-PW-001. TOOL-004 physical recovery:
        RECOVER-TOOL-004. Separate evidence and review are required; no new
        expense or valuation.
      </p>
      <History id={asset.id} />
    </Card>
  );
}
export function CompanyAssets() {
  const s = useWorkspace().business,
    r = inventoryRecords(s),
    [q, set] = useSearchParams(),
    [editor, show] = useState(false),
    a = useActions();
  const assets = companyAssets(s).filter(
    (v) =>
      (!q.get("q") ||
        JSON.stringify(v).toLowerCase().includes(q.get("q")!.toLowerCase())) &&
      (!q.get("type") || v.type === q.get("type")) &&
      (!q.get("state") || !v.available),
  );
  return (
    <Shell title="Company equipment and assets">
      <div className="booking-toolbar">
        <Field
          label="Find asset or custodian"
          value={q.get("q") ?? ""}
          onChange={(v) => set({ ...Object.fromEntries(q), q: v })}
        />
        <Select
          label="Asset type filter"
          value={q.get("type") ?? ""}
          onChange={(v) => set({ ...Object.fromEntries(q), type: v })}
          options={[
            ["", "All asset types"],
            ...["Equipment", "Bin", "Vehicle"].map((v) => [v, v] as const),
          ]}
        />
        <Select
          label="Asset availability filter"
          value={q.get("state") ?? ""}
          onChange={(v) => set({ ...Object.fromEntries(q), state: v })}
          options={[
            ["", "All states"],
            ["held", "Unavailable / review"],
          ]}
        />
      </div>
      <Button variant="primary" onClick={() => show(!editor)}>
        Register equipment draft
      </Button>
      {editor && <EquipmentEditor onReview={a.review} />}
      <Table
        label="Company asset register"
        headers={[
          "Asset / category",
          "Canonical location / custodian",
          "Condition",
          "Operational availability",
          "Source",
        ]}
      >
        {assets.map((v) => (
          <tr key={v.type + v.id}>
            <td>
              <Link to={v.href}>{v.name}</Link>
              <p>
                {v.id} · {v.category}
              </p>
            </td>
            <td>
              {v.location}
              <p>{v.custodian}</p>
            </td>
            <td>{v.condition}</td>
            <td>
              {v.available ? "Available" : "Unavailable / retained obligation"}
            </td>
            <td>{v.source}</td>
          </tr>
        ))}
      </Table>
      {!assets.length && <p>No matching company assets.</p>}
      {r.equipment
        .filter((e) => !q.get("asset") || e.id === q.get("asset"))
        .map((e) => (
          <EquipmentPanel key={e.id} asset={e} onReview={a.review} />
        ))}
      <Card title="Specialist records">
        <Link to="/bins">Company bin register</Link>
        <p>
          <Link to="/vehicles">Vehicles and maintenance</Link>
        </p>
        <p>
          These links use the same physical identities. Bin custody and vehicle
          maintenance remain in their existing modules.
        </p>
      </Card>
      {a.overlay}
    </Shell>
  );
}
function IncidentEditor({
  onReview,
}: {
  onReview: (c: InventoryChange) => void;
}) {
  const s = useWorkspace().business,
    r = inventoryRecords(s),
    [q] = useSearchParams(),
    count = r.counts.find((x) => x.id === q.get("count")),
    [id, setId] = useState(() => uid("INC")),
    [date, setDate] = useState("2027-02-18"),
    [target, setTarget] = useState<PropertyIncident["target"]>(
      count
        ? "Stock"
        : ((q.get("target") as PropertyIncident["target"]) ?? "Equipment"),
    ),
    [targetId, setTargetId] = useState(
      count?.rows[0]?.itemId ?? q.get("asset") ?? "PW-001",
    ),
    [kind, setKind] = useState<PropertyIncident["type"]>(
      count ? "Suspected missing" : "Damaged",
    ),
    [quantity, setQuantity] = useState(
      count
        ? String(Math.abs(count.rows[0].recorded - count.rows[0].counted))
        : "1",
    ),
    [unit, setUnit] = useState(count?.rows[0]?.unit ?? "asset"),
    [location, setLocation] = useState(count?.locationId ?? "ST-DEP"),
    [employee, setEmployee] = useState("EMP-DEMO-011"),
    [description, setDescription] = useState(""),
    [evidence, setEvidence] = useState(""),
    [remedy, setRemedy] = useState(""),
    [estimate, setEstimate] = useState(""),
    [note, setNote] = useState("");
  const choices =
    target === "Stock"
      ? r.items
          .filter((i) => i.type === "Consumable")
          .map((i) => [i.id, i.id + " · " + i.unit] as const)
      : target === "Equipment"
        ? r.equipment.map((i) => [i.id, i.id + " · " + i.name] as const)
        : target === "Bin"
          ? s.physicalBins.map((i) => [i.id, i.id] as const)
          : s.vehicles.map((i) => [i.id, i.registration] as const);
  return (
    <Card title="Property incident draft">
      <Field label="Incident reference" value={id} onChange={setId} />
      <Field
        label="Incident date"
        type="date"
        value={date}
        onChange={setDate}
      />
      <Select
        label="Incident target type"
        value={target}
        onChange={(v) => {
          setTarget(v as PropertyIncident["target"]);
          const id =
            v === "Stock"
              ? r.items[0].id
              : v === "Equipment"
                ? r.equipment[0].id
                : v === "Bin"
                  ? s.physicalBins[0].id
                  : s.vehicles[0].id;
          setTargetId(id);
          setUnit(v === "Stock" ? r.items[0].unit : "asset");
        }}
        options={["Stock", "Equipment", "Bin", "Vehicle"].map((v) => [v, v])}
      />
      <Select
        label="Affected physical identity"
        value={targetId}
        onChange={(v) => {
          setTargetId(v);
          if (target === "Stock")
            setUnit(r.items.find((i) => i.id === v)!.unit);
        }}
        options={choices}
      />
      <Select
        label="Incident type"
        value={kind}
        onChange={(v) => setKind(v as PropertyIncident["type"])}
        options={[
          "Suspected missing",
          "Confirmed shortage",
          "Damaged",
          "Unusable",
        ].map((v) => [v, v])}
      />
      <Field
        label="Incident quantity"
        value={quantity}
        onChange={setQuantity}
      />
      <Field label="Incident unit" value={unit} onChange={setUnit} />
      <Field
        label="Incident location or last recorded context"
        value={location}
        onChange={setLocation}
      />
      <Select
        label="Relevant recorded custodian"
        value={employee}
        onChange={setEmployee}
        options={[
          ["", "Unassigned / unknown"],
          ...s.employees.map((e) => [e.id, e.id] as const),
        ]}
      />
      <Field
        label="Incident description"
        value={description}
        onChange={setDescription}
      />
      <Field
        label="Incident supporting evidence"
        value={evidence}
        onChange={setEvidence}
      />
      <Field
        label="Proposed incident remedy"
        value={remedy}
        onChange={setRemedy}
      />
      <Field
        label="Estimated GH₵ (blank means unknown)"
        value={estimate}
        onChange={setEstimate}
      />
      <Field label="Incident report reason" value={note} onChange={setNote} />
      <Button
        onClick={() =>
          onReview({
            kind: "incident-report",
            record: {
              id,
              reference: id,
              target,
              targetId,
              type: kind,
              date,
              location,
              employeeId: employee || null,
              quantity: qty(quantity),
              unit,
              description,
              evidence,
              remedy,
              countId: count?.id ?? null,
              estimatePesewas:
                estimate.trim() === "" ? null : (parsePesewas(estimate) ?? NaN),
            },
            note,
          })
        }
      >
        Review property incident
      </Button>
    </Card>
  );
}
function IncidentPanel({
  incident: i,
  onReview,
}: {
  incident: PropertyIncident;
  onReview: (c: InventoryChange) => void;
}) {
  const s = useWorkspace().business,
    [status, setStatus] = useState<
      "Investigating" | "Remedy proposed" | "Physical shortage confirmed"
    >("Investigating"),
    [remedy, setRemedy] = useState(i.remedy),
    [evidence, setEvidence] = useState(""),
    [note, setNote] = useState("");
  const latest = s.inventoryEvents
    .filter(
      (e) =>
        e.change.kind === "incident-review" && e.change.incidentId === i.id,
    )
    .at(-1)?.change;
  const href =
    i.target === "Stock"
      ? "/stock/"
      : i.target === "Bin"
        ? "/bins/"
        : i.target === "Vehicle"
          ? "/vehicles/"
          : "/assets?asset=";
  return (
    <Card title={i.reference}>
      <Data
        rows={[
          [
            "Affected property",
            <Link to={href + i.targetId}>{i.targetId}</Link>,
          ],
          ["Incident type", i.type],
          ["Date / location", i.date + " · " + i.location],
          ["Recorded quantity", i.quantity + " " + i.unit],
          ["Reported custodian", i.employeeId ?? "Unknown"],
          ["Facts / evidence", i.description + " · " + i.evidence],
          [
            "Investigation status",
            incidentResolved(s, i.id)
              ? "Physical recovery accepted"
              : latest?.kind === "incident-review"
                ? latest.status
                : "Investigation open",
          ],
          [
            "Financial decision",
            money(i.estimatePesewas) + " · estimate only; no loss posted",
          ],
        ]}
      />
      {i.countId && (
        <Link to={"/stock-counts?count=" + i.countId}>
          Original stock count
        </Link>
      )}
      <Select
        label={"Investigation status " + i.id}
        value={status}
        onChange={(v) => setStatus(v as typeof status)}
        options={[
          "Investigating",
          "Remedy proposed",
          "Physical shortage confirmed",
        ].map((v) => [v, v])}
      />
      <Field
        label={"Incident remedy " + i.id}
        value={remedy}
        onChange={setRemedy}
      />
      <Field
        label={"Investigation evidence " + i.id}
        value={evidence}
        onChange={setEvidence}
      />
      <Field
        label={"Investigation reason " + i.id}
        value={note}
        onChange={setNote}
      />
      <Button
        onClick={() =>
          onReview({
            kind: "incident-review",
            incidentId: i.id,
            status,
            remedy,
            evidence,
            note,
          })
        }
      >
        Review investigation {i.id}
      </Button>
      <p>
        No automatic salary deduction, customer charge, refund, financial loss,
        asset deletion or bin custody movement.
      </p>
      <History id={i.id} />
    </Card>
  );
}
export function LossesDamage() {
  const s = useWorkspace().business,
    r = inventoryRecords(s),
    [q, set] = useSearchParams(),
    [editor, show] = useState(!!q.get("count") || !!q.get("asset")),
    a = useActions();
  const list = r.incidents.filter(
    (i) =>
      (!q.get("incident") || i.id === q.get("incident")) &&
      (!q.get("q") ||
        JSON.stringify(i).toLowerCase().includes(q.get("q")!.toLowerCase())) &&
      (!q.get("state") || !incidentResolved(s, i.id)),
  );
  return (
    <Shell title="Losses and damage">
      <div className="booking-toolbar">
        <Field
          label="Find incident or physical identity"
          value={q.get("q") ?? ""}
          onChange={(v) => set({ ...Object.fromEntries(q), q: v })}
        />
        <Select
          label="Incident status filter"
          value={q.get("state") ?? ""}
          onChange={(v) => set({ ...Object.fromEntries(q), state: v })}
          options={[
            ["", "All records"],
            ["open", "Investigation / remedy pending"],
          ]}
        />
      </div>
      <div className="change-actions">
        <Button variant="primary" onClick={() => show(!editor)}>
          Report incident
        </Button>
        <Link to="/incidents">All incidents</Link>
      </div>
      {editor && <IncidentEditor onReview={a.review} />}
      {list.map((i) => (
        <IncidentPanel key={i.id} incident={i} onReview={a.review} />
      ))}
      {!list.length && <p>No matching incidents.</p>}
      <InventorySummary />
      {a.overlay}
    </Shell>
  );
}
export function InventorySummary() {
  const m = useWorkspace(),
    s = m.business;
  if (!m.actor.permissions.includes("inventory-read")) return null;
  const issues = inventoryExceptions(s);
  return (
    <Card title="Stock and property follow-up">
      <p>
        {issues.length} inventory exceptions · no automatic financial loss or
        operational completion
      </p>
      {issues.map((i) => (
        <div className="record-row" key={i.id}>
          <Link to={i.href}>{i.detail}</Link>
        </div>
      ))}
      <Link to="/stock">Open stock and assets</Link>
    </Card>
  );
}
export function RelatedInventory({
  target,
  id,
  orderId,
}: {
  target?: PropertyIncident["target"];
  id?: string;
  orderId?: string;
}) {
  const s = useWorkspace().business,
    r = inventoryRecords(s);
  return (
    <Card title="Related inventory sources">
      {orderId ? (
        <Link
          to={
            projectPurchasing(s)
              .orders.find((o) => o.id === orderId)
              ?.lines.some((l) => l.classification === "Fuel")
              ? "/fuel-purchases"
              : "/stock-movements?order=" + orderId
          }
        >
          View accepted receipt quantities in{" "}
          {projectPurchasing(s)
            .orders.find((o) => o.id === orderId)
            ?.lines.some((l) => l.classification === "Fuel")
            ? "office fuel"
            : "stock"}
        </Link>
      ) : (
        <>
          <Link to={"/assets?q=" + encodeURIComponent(id ?? "")}>
            Open canonical asset projection
          </Link>
          {r.incidents
            .filter((i) => i.target === target && i.targetId === id)
            .map((i) => (
              <p key={i.id}>
                <Link to={"/incidents?incident=" + i.id}>
                  {i.reference} ·{" "}
                  {incidentResolved(s, i.id)
                    ? "Physical recovery accepted"
                    : "Open property incident"}
                </Link>
              </p>
            ))}
        </>
      )}
      <p>
        No additional cost, employee liability or substitute physical custody.
      </p>
    </Card>
  );
}
