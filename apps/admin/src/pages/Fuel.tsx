import { useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router";
import {
  fuelBalance,
  fuelLedger,
  fuelRecords,
  fuelRequestState,
  fuelCountState,
  fuelFingerprint,
  fuelReceiptFingerprint,
  fuelProblems,
  fuelPermission,
  fuelSource,
  fuelStudyActive,
  fuelExceptions,
  captureFuelCount,
  parseLitres,
  litres,
  projectPurchasing,
  purchaseQuantities,
  purchaseState,
  payable,
  money,
  FUEL_STUDY_ORDER,
  FUEL_STUDY_PAYMENT,
  type FuelChange,
  type FuelRequest,
  type FuelCount,
  type Outcome,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta } from "../data/commands";
import { Card, Button, Dialog } from "../components/ui";
import { PageHeading } from "../components/Layout";
import { Feedback } from "../components/operations";
const uid = (prefix: string) => prefix + "-" + crypto.randomUUID();
const date = "2027-02-19";
const stateLabel = (value: string) =>
  ({
    pending: "Pending",
    retry: "Pending retry",
    confirm: "Confirmed",
    fail: "Failed",
    uncertain: "Uncertain — investigate",
    reject: "Rejected",
    draft: "Draft — not applied",
    submit: "Submitted — not applied",
    correct: "Correction accepted",
  })[value] ?? value;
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
      <PageHeading title={title} date={date} />
      <nav className="change-actions" aria-label="Office fuel navigation">
        {[
          ["/fuel", "Balances"],
          ["/fuel-purchases", "Purchases & receipts"],
          ["/fuel-issues", "Vehicle issues"],
          ["/fuel-counts", "Count & variances"],
        ].map(([to, label]) => (
          <Link className="button secondary" key={to} to={to}>
            {label}
          </Link>
        ))}
      </nav>
      {m.actor.permissions.includes("fuel-read") ? (
        children
      ) : (
        <p role="alert">Restricted fuel view.</p>
      )}
    </section>
  );
}
function Review({
  change,
  onClose,
  onSaved,
}: {
  change: FuelChange;
  onClose: () => void;
  onSaved: () => void;
}) {
  const m = useWorkspace(),
    [meta] = useState(() => commandMeta(m.business.revision, date)),
    [ack, setAck] = useState(false),
    [out, setOut] = useState<Outcome | null>(null);
  const errors = fuelProblems(m.business, change),
    record =
      "record" in change
        ? change.record
        : "requestId" in change
          ? fuelRecords(m.business).requests.find(
              (q) => q.id === change.requestId,
            )
          : "countId" in change
            ? fuelRecords(m.business).counts.find(
                (q) => q.id === change.countId,
              )
            : null;
  return (
    <Dialog title="Review fuel action" onClose={onClose}>
      <h3>{fuelSource(change)}</h3>
      <p>{change.kind}</p>
      {record && "millilitres" in record && (
        <Data
          rows={[
            ["Measured quantity", litres(record.millilitres)],
            ["Rejected", litres(record.rejectedML)],
            ["Fuel", record.productId],
            [
              "From / to",
              (record.from ?? "External") +
                " / " +
                (record.to ?? record.vehicleId ?? "External"),
            ],
            [
              "Employee / Driver",
              record.employeeId + " / " + (record.driverId ?? "Not applicable"),
            ],
            [
              "Purchase / receipt",
              (record.orderId ?? "Not applicable") +
                " / " +
                (record.goodsReceiptId ?? record.id),
            ],
            [
              "Compatibility",
              record.testCompatibility
                ? "Explicit test-only Diesel fixture; real eligibility unresolved"
                : "Verified real compatibility required for vehicle issue",
            ],
            ["Evidence", record.evidence],
          ]}
        />
      )}{" "}
      {record && "measuredML" in record && (
        <Data
          rows={[
            ["Recorded at snapshot", litres(record.recordedML)],
            ["Physical measurement", litres(record.measuredML)],
            ["Variance", litres(record.measuredML - record.recordedML)],
            [
              "Current ledger",
              litres(fuelBalance(m.business, record.containerId).recordedML),
            ],
            ["Measurement evidence", record.evidence],
          ]}
        />
      )}
      {change.kind === "study-start" && (
        <p>
          Load the isolated B11 study: a separate GH₵900 invoice, its retained
          GH₵300 confirmed payment / GH₵600 payable, two empty measured study
          containers and two dedicated test vehicles. No fuel is physically
          received by this action. Existing purchases, payments and GA vehicle
          records remain unchanged.
        </p>
      )}
      <p>{change.note}</p>
      <p>
        Physical receipt, office issue and actual consumption are separate. No
        new salary deduction, customer charge, financial loss or cash payment is
        generated by fuel movements.
      </p>
      {errors.length > 0 && (
        <ul role="alert">
          {errors.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      )}
      <label className="check-label">
        <input
          type="checkbox"
          checked={ack}
          onChange={(e) => setAck(e.target.checked)}
        />
        I reviewed this synthetic fuel action and its source evidence
      </label>
      <Feedback result={out} />
      <div className="dialog-actions">
        <Button onClick={onClose}>Back to fuel source</Button>
        <Button
          variant="primary"
          disabled={
            !ack ||
            errors.length > 0 ||
            !m.actor.permissions.includes(fuelPermission(change))
          }
          onClick={() => {
            const result = m.execute({
              type: "fuel",
              ...meta,
              reviewed: ack,
              change,
            });
            setOut(result);
            if (result.ok) onSaved();
          }}
        >
          Accept fuel action
        </Button>
      </div>
    </Dialog>
  );
}
function StudyStart() {
  const s = useWorkspace().business,
    [review, setReview] = useState(false);
  return fuelStudyActive(s) ? (
    <p className="table-context">
      Isolated B11 study · test-only containers and compatibility. Actual office
      openings, vehicle fuel eligibility and O7 costing remain unresolved.
    </p>
  ) : (
    <Card title="B11 review study">
      <p>
        Office opening measurements and real vehicle compatibility are
        unconfigured. Load the separate test study to exercise 60 L received −
        12 L issued − 8 L issued = 40 L. These are synthetic records.
      </p>
      <Button onClick={() => setReview(true)}>Load B11 fuel study</Button>
      {review && (
        <Review
          change={{
            kind: "study-start",
            note: "Explicit opt-in to the isolated B11 synthetic purchase/payment and measured-container study.",
          }}
          onClose={() => setReview(false)}
          onSaved={() => setReview(false)}
        />
      )}
    </Card>
  );
}
function History({ id }: { id?: string }) {
  const s = useWorkspace().business,
    events = s.fuelEvents.filter((e) => !id || fuelSource(e.change) === id);
  return (
    <Card title="Fuel activity history">
      {events.length ? (
        events.map((e) => (
          <div className="record-row" key={e.id}>
            <strong>
              {e.change.kind} · {fuelSource(e.change)}
            </strong>
            <p>
              {e.time} · {e.actor}
            </p>
            <p>{e.change.note}</p>
          </div>
        ))
      ) : (
        <p>No accepted fuel action for this source.</p>
      )}
    </Card>
  );
}
function MovementLedger() {
  const m = useWorkspace(),
    [query, setQuery] = useState("");
  const rows = fuelLedger(m.business).filter((r) =>
    JSON.stringify(r).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Card title="Accepted fuel movements">
      <Field
        label="Find accepted fuel movement"
        value={query}
        onChange={setQuery}
      />
      <Table
        label="Accepted fuel movement table"
        headers={[
          "Source / movement",
          "Fuel / litres",
          "From / to",
          "Vehicle / employee",
          "Actor / time",
        ]}
      >
        <>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>
                <strong>{r.sourceId}</strong>
                <p>
                  {r.kind} · {r.id}
                </p>
                <details>
                  <summary>Fuel source details</summary>
                  <p>{r.note}</p>
                  {r.kind === "Receipt" ? (
                    <Link to="/fuel-purchases">Receipt source</Link>
                  ) : r.kind === "Correction" ? (
                    <Link to="/fuel-counts">Count source</Link>
                  ) : (
                    <Link to={"/fuel-issues?request=" + r.sourceId}>
                      Issue source
                    </Link>
                  )}
                </details>
              </td>
              <td>
                {r.productId}
                <p>
                  {litres(
                    r.kind === "Correction" && r.from
                      ? -r.millilitres
                      : r.millilitres,
                  )}
                </p>
              </td>
              <td>
                {r.kind === "Correction"
                  ? `${r.from ?? r.to} · quantity correction`
                  : `${r.from ?? (r.kind === "Return" ? "Vehicle" : "Supplier")} → ${r.to ?? "Vehicle"}`}
              </td>
              <td>
                {r.vehicleId ? (
                  <Link to={"/vehicles/" + r.vehicleId}>{r.vehicleId}</Link>
                ) : (
                  "Not applicable"
                )}
                <p>{r.employeeId}</p>
                {r.testOnly && <span>Test-only</span>}
              </td>
              <td>
                {r.actor}
                <p>{r.time}</p>
              </td>
            </tr>
          ))}
        </>
      </Table>
      {!rows.length && <p>No matching accepted fuel movement.</p>}
    </Card>
  );
}
export function FuelBalances() {
  const m = useWorkspace(),
    s = m.business,
    [query, setQuery] = useState(""),
    [product, setProduct] = useState(""),
    [location, setLocation] = useState(""),
    [container, setContainer] = useState(""),
    [showTransfer, setTransfer] = useState(false);
  const rows = s.fuelBase.containers.filter(
    (c) =>
      (!product || c.productId === product) &&
      (!location || c.locationId === location) &&
      (!container || c.id === container) &&
      JSON.stringify(c).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Shell title="Office fuel balances">
      <StudyStart />
      <div className="booking-toolbar">
        <Field label="Find fuel container" value={query} onChange={setQuery} />
        <Select
          label="Fuel product filter"
          value={product}
          onChange={setProduct}
          options={[
            ["", "All products"],
            ...s.fuelBase.products.map((p) => [p.id, p.name] as const),
          ]}
        />
        <Select
          label="Fuel location filter"
          value={location}
          onChange={setLocation}
          options={[
            ["", "All locations"],
            ...s.fuelBase.locations.map((l) => [l.id, l.name] as const),
          ]}
        />
        <Select
          label="Fuel container filter"
          value={container}
          onChange={setContainer}
          options={[
            ["", "All containers"],
            ...s.fuelBase.containers.map((c) => [c.id, c.id] as const),
          ]}
        />
      </div>
      <div className="change-actions">
        <Link className="button primary" to="/fuel-purchases?new=1">
          Record fuel receipt
        </Link>
        <Link className="button secondary" to="/fuel-issues?new=1">
          Issue to vehicle
        </Link>
        <Link className="button secondary" to="/fuel-counts">
          Start physical count
        </Link>
        <Button onClick={() => setTransfer(!showTransfer)}>
          Transfer between containers
        </Button>
      </div>
      <Table
        label="Office fuel balance table"
        headers={[
          "Fuel / container",
          "Location / measured capacity",
          "Recorded / available",
          "Pending / reserved",
          "Threshold / source",
        ]}
      >
        <>
          {rows.map((c) => {
            const b = fuelBalance(s, c.id);
            return (
              <tr key={c.id}>
                <td>
                  <strong>
                    {c.productId || "Fuel type unconfigured"} · {c.id}
                  </strong>
                  <p>{c.name}</p>
                </td>
                <td>
                  {
                    s.fuelBase.locations.find((l) => l.id === c.locationId)
                      ?.name
                  }
                  <p>
                    {litres(c.capacityML)}{" "}
                    {c.testOnly ? "· measured study capacity" : ""}
                  </p>
                </td>
                <td>
                  <span data-testid={"fuel-recorded-" + c.id}>
                    {litres(b.recordedML)}
                  </span>
                  <p>Available {litres(b.availableML)}</p>
                </td>
                <td>
                  {litres(b.pendingML)} pending
                  <p>{litres(b.reservedML)} reserved</p>
                </td>
                <td>
                  {c.thresholdML === null
                    ? "Threshold unconfigured"
                    : litres(c.thresholdML)}
                  <p>
                    {c.testOnly
                      ? "B11 study opening0 L, only after opt-in"
                      : "Actual opening unresolved"}
                  </p>
                  <Link to="/fuel-counts">Count / variance</Link>
                </td>
              </tr>
            );
          })}
        </>
      </Table>
      {!rows.length && <p>No matching fuel container.</p>}
      <Card title="Measured quantities">
        <Data
          rows={[
            [
              "Received",
              litres(
                fuelLedger(s)
                  .filter((r) => r.kind === "Receipt")
                  .reduce((n, r) => n + r.millilitres, 0),
              ),
            ],
            [
              "Issued to vehicles",
              litres(
                fuelLedger(s)
                  .filter((r) => r.kind === "Issue")
                  .reduce((n, r) => n + r.millilitres, 0),
              ),
            ],
            [
              "Returned usable fuel",
              litres(
                fuelLedger(s)
                  .filter((r) => r.kind === "Return")
                  .reduce((n, r) => n + r.millilitres, 0),
              ),
            ],
            ["Actual consumption", "Not measured"],
            [
              "Pending movements",
              "Not deducted or reserved; balance rechecked on confirmation",
            ],
            ["Costing / loss allocation", "Unresolved under O7"],
          ]}
        />
      </Card>
      {showTransfer && (
        <RequestEditor kind="Transfer" onSaved={() => setTransfer(false)} />
      )}
      <FuelSummary />
      <MovementLedger />
    </Shell>
  );
}
function RequestEditor({
  kind,
  onSaved,
  existingReceiptId,
}: {
  kind: FuelRequest["kind"];
  onSaved: () => void;
  existingReceiptId?: string;
}) {
  const m = useWorkspace(),
    s = m.business,
    p = projectPurchasing(s),
    gr = p.receipts.find((r) => r.id === existingReceiptId),
    orderId = gr?.orderId ?? FUEL_STUDY_ORDER,
    order = p.orders.find((o) => o.id === orderId);
  const [ref, setRef] = useState(() => uid(kind === "Receipt" ? "FR" : "FI")),
    [orderChoice, setOrder] = useState(orderId),
    [lineId, setLine] = useState(
      gr?.lines[0]?.lineId ?? order?.lines[0]?.id ?? "",
    ),
    [product, setProduct] = useState("DIESEL"),
    [from, setFrom] = useState("FC-DEMO-01"),
    [to, setTo] = useState(kind === "Transfer" ? "FC-DEMO-02" : "FC-DEMO-01"),
    [amount, setAmount] = useState(
      gr
        ? String(gr.lines[0]?.delivered ?? "")
        : kind === "Receipt"
          ? "60"
          : kind === "Issue"
            ? "12"
            : "2",
    ),
    [rejected, setRejected] = useState(
      gr ? String(gr.lines[0]?.rejected ?? 0) : "0",
    ),
    [vehicle, setVehicle] = useState("FUEL-TEST-A"),
    [driver, setDriver] = useState("DRV-007"),
    [employee, setEmployee] = useState("EMP-007"),
    [day, setDay] = useState(date),
    [evidence, setEvidence] = useState(gr?.evidenceRef ?? ""),
    [note, setNote] = useState(""),
    [test, setTest] = useState(false),
    [original, setOriginal] = useState(""),
    [review, setReview] = useState<FuelChange | null>(null);
  const originals = fuelRecords(s).requests.filter(
    (r) => r.kind === "Issue" && fuelRequestState(s, r.id) === "confirm",
  );
  const lines =
    p.orders
      .find((o) => o.id === orderChoice)
      ?.lines.filter((l) => l.classification === "Fuel") ?? [];
  const containers = s.fuelBase.containers.map(
    (c) => [c.id, c.id + " · " + (c.productId || "Unconfigured")] as const,
  );
  function chooseReturn(id: string) {
    setOriginal(id);
    const q = originals.find((x) => x.id === id);
    if (q) {
      setVehicle(q.vehicleId ?? "");
      setDriver(q.driverId ?? "");
      setEmployee(q.employeeId);
      setProduct(q.productId);
      setTo(q.from ?? "");
    }
  }
  function propose() {
    const record: FuelRequest = {
      id: ref,
      kind,
      productId: product,
      unit: "L",
      millilitres: parseLitres(amount),
      rejectedML: kind === "Receipt" ? parseLitres(rejected) : 0,
      from: kind === "Receipt" || kind === "Return" ? null : from,
      to: kind === "Issue" ? null : to,
      orderId: kind === "Receipt" ? orderChoice : null,
      lineId: kind === "Receipt" ? lineId : null,
      goodsReceiptId: kind === "Receipt" ? (existingReceiptId ?? null) : null,
      vehicleId: kind === "Issue" || kind === "Return" ? vehicle : null,
      employeeId:
        kind === "Receipt" || kind === "Transfer" ? "EMP-DEMO-011" : employee,
      driverId: kind === "Issue" || kind === "Return" ? driver : null,
      date: day,
      evidence,
      fingerprint:
        kind === "Receipt"
          ? fuelReceiptFingerprint(s, orderChoice, lineId, to)
          : fuelFingerprint(s, kind === "Return" ? to : from),
      testCompatibility: kind === "Issue" && test,
      issueId: kind === "Return" ? original : null,
    };
    setReview({ kind: "request-propose", record, note });
  }
  return (
    <Card
      title={
        kind === "Receipt"
          ? "Measured fuel receipt draft"
          : kind === "Issue"
            ? "Fuel issue draft"
            : kind === "Transfer"
              ? "Container transfer draft"
              : "Usable fuel return draft"
      }
    >
      <div className="form-pair">
        <Field label="Fuel movement reference" value={ref} onChange={setRef} />
        <Field
          label="Fuel movement date"
          value={day}
          onChange={setDay}
          type="date"
        />
        {kind === "Receipt" && (
          <>
            <Select
              label="Fuel purchase"
              value={orderChoice}
              onChange={(id) => {
                setOrder(id);
                setLine(
                  p.orders
                    .find((o) => o.id === id)
                    ?.lines.find((l) => l.classification === "Fuel")?.id ?? "",
                );
              }}
              options={p.orders
                .filter((o) => o.lines.some((l) => l.classification === "Fuel"))
                .map((o) => [o.id, o.reference])}
            />
            <Select
              label="Fuel order line"
              value={lineId}
              onChange={setLine}
              options={lines.map((l) => [l.id, l.description])}
            />
            <Field
              label="Rejected litres"
              value={rejected}
              onChange={setRejected}
            />
          </>
        )}
        {kind === "Return" && (
          <Select
            label="Original accepted fuel issue"
            value={original}
            onChange={chooseReturn}
            options={[
              ["", "Select accepted issue"],
              ...originals.map(
                (q) => [q.id, q.id + " · " + q.vehicleId] as const,
              ),
            ]}
          />
        )}
        <Select
          label="Movement fuel product"
          value={product}
          onChange={setProduct}
          options={s.fuelBase.products.map((p) => [p.id, p.name])}
        />
        {kind !== "Receipt" && kind !== "Return" && (
          <Select
            label="Source fuel container"
            value={from}
            onChange={setFrom}
            options={containers}
          />
        )}
        {kind !== "Issue" && (
          <Select
            label="Destination fuel container"
            value={to}
            onChange={setTo}
            options={containers}
          />
        )}
        <Field
          label={
            kind === "Receipt" ? "Measured delivered litres" : "Measured litres"
          }
          value={amount}
          onChange={setAmount}
        />
        {(kind === "Issue" || kind === "Return") && (
          <>
            <Select
              label="Fuel issue vehicle"
              value={vehicle}
              onChange={setVehicle}
              options={s.vehicles.map((v) => [
                v.id,
                v.registration + " · " + v.status,
              ])}
            />
            <Select
              label="Responsible Driver"
              value={driver}
              onChange={(id) => {
                setDriver(id);
                setEmployee(
                  s.drivers.find((d) => d.id === id)?.employeeId ?? "",
                );
              }}
              options={s.drivers.map((d) => [d.id, d.name + " · " + d.id])}
            />
            <Select
              label="Responsible employee"
              value={employee}
              onChange={setEmployee}
              options={s.employees.map((e) => [e.id, e.id + " · " + e.status])}
            />
          </>
        )}
      </div>
      {kind === "Issue" && (
        <>
          <p>
            Current available {litres(fuelBalance(s, from).availableML)}. Real
            vehicle fuel eligibility remains unresolved.
          </p>
          <label className="check-label">
            <input
              type="checkbox"
              checked={test}
              onChange={(e) => setTest(e.target.checked)}
            />
            Use isolated test-only Diesel compatibility for the selected
            eligible study vehicle
          </label>
        </>
      )}
      {kind === "Return" && (
        <p>
          Usable-condition evidence must start USABLE-. Returned litres cannot
          exceed the original issue remaining quantity. No consumption
          measurement is inferred.
        </p>
      )}
      <Field
        label="Fuel source evidence"
        value={evidence}
        onChange={setEvidence}
      />
      <Field label="Fuel movement reason" value={note} onChange={setNote} />
      <Button variant="primary" onClick={propose}>
        Review fuel request
      </Button>
      {review && (
        <Review
          change={review}
          onClose={() => setReview(null)}
          onSaved={() => {
            setReview(null);
            onSaved();
          }}
        />
      )}
    </Card>
  );
}
function Requests({ kind }: { kind: "Receipt" | "Other" }) {
  const m = useWorkspace(),
    s = m.business,
    [params] = useSearchParams(),
    [query, setQuery] = useState(params.get("request") ?? ""),
    [stage, setStage] = useState(""),
    [day, setDay] = useState(""),
    [evidence, setEvidence] = useState(""),
    [note, setNote] = useState(""),
    [review, setReview] = useState<FuelChange | null>(null);
  const rows = fuelRecords(s).requests.filter(
    (q) =>
      (kind === "Receipt" ? q.kind === "Receipt" : q.kind !== "Receipt") &&
      (!stage || fuelRequestState(s, q.id) === stage) &&
      (!day || q.date === day) &&
      JSON.stringify(q).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <Card
        title={
          kind === "Receipt"
            ? "Fuel receipt requests"
            : "Fuel issues, returns and transfers"
        }
      >
        <div className="booking-toolbar">
          <Field
            label="Find fuel request or vehicle"
            value={query}
            onChange={setQuery}
          />
          <Field
            label="Fuel request date filter"
            value={day}
            onChange={setDay}
            type="date"
          />
          <Select
            label="Fuel request status filter"
            value={stage}
            onChange={setStage}
            options={[
              ["", "All statuses"],
              ["pending", "Pending"],
              ["confirm", "Confirmed"],
              ["fail", "Failed"],
              ["uncertain", "Uncertain"],
              ["reject", "Rejected"],
              ["retry", "Pending retry"],
            ]}
          />
        </div>
        <Table
          label="Fuel request table"
          headers={[
            "Reference / date",
            "Fuel / measured quantity",
            "Storage / vehicle / employee",
            "Status / outcome",
          ]}
        >
          <>
            {rows.map((q) => (
              <tr key={q.id}>
                <td>
                  <strong>{q.id}</strong>
                  <p>
                    {q.date} · {q.kind}
                  </p>
                  <details>
                    <summary>Request evidence</summary>
                    <p>{q.evidence}</p>
                    <History id={q.id} />
                  </details>
                </td>
                <td>
                  {q.productId}
                  <p>
                    {litres(q.millilitres)}
                    {q.rejectedML
                      ? " / " + litres(q.rejectedML) + " rejected"
                      : ""}
                  </p>
                </td>
                <td>
                  {q.from ?? "External"} → {q.to ?? q.vehicleId}
                  <p>
                    {q.employeeId} / {q.driverId ?? "Office staff"}
                  </p>
                  {q.vehicleId && (
                    <Link to={"/vehicles/" + q.vehicleId}>
                      Open vehicle fuel history
                    </Link>
                  )}
                  {q.orderId && (
                    <Link to={"/purchases/" + q.orderId}>
                      Open original purchase
                    </Link>
                  )}
                </td>
                <td>
                  <strong>{stateLabel(fuelRequestState(s, q.id))}</strong>
                  <p>
                    {q.kind === "Issue"
                      ? "Consumption not measured"
                      : "No financial posting"}
                  </p>
                  {q.testCompatibility && <p>Test-only Diesel compatibility</p>}
                  <div className="change-actions">
                    {[
                      ["request-confirm", "Confirm physical movement"],
                      ["request-fail", "Record failed movement"],
                      ["request-reject", "Reject movement"],
                      ["request-uncertain", "Record uncertain outcome"],
                      ["request-retry", "Review failed retry"],
                    ]
                      .filter(([action]) => {
                        const status = fuelRequestState(s, q.id);
                        return status === "confirm" || status === "reject"
                          ? action === "request-confirm"
                          : status === "fail"
                            ? action === "request-retry"
                            : status === "uncertain"
                              ? ["request-confirm", "request-retry"].includes(
                                  action,
                                )
                              : action !== "request-retry";
                      })
                      .map(([action, label]) => (
                        <Button
                          key={action}
                          onClick={() =>
                            setReview({
                              kind: action as "request-confirm",
                              requestId: q.id,
                              evidence,
                              note,
                            })
                          }
                        >
                          {label} {q.id}
                        </Button>
                      ))}
                  </div>
                </td>
              </tr>
            ))}
          </>
        </Table>
        {!rows.length && <p>No matching fuel request.</p>}
        <Field
          label="Fuel outcome evidence"
          value={evidence}
          onChange={setEvidence}
        />
        <Field label="Fuel outcome reason" value={note} onChange={setNote} />
      </Card>
      {review && (
        <Review
          change={review}
          onClose={() => setReview(null)}
          onSaved={() => setReview(null)}
        />
      )}
    </>
  );
}
export function FuelPurchases() {
  const m = useWorkspace(),
    s = m.business,
    p = projectPurchasing(s),
    [params, setParams] = useSearchParams(),
    [query, setQuery] = useState(""),
    [editor, setEditor] = useState(false),
    [existing, setExisting] = useState<string | undefined>();
  const orders = p.orders.filter(
    (o) =>
      o.lines.some((l) => l.classification === "Fuel") &&
      JSON.stringify(o).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Shell title="Fuel purchases and receipts">
      <StudyStart />
      <Field
        label="Find fuel purchase or supplier"
        value={query}
        onChange={setQuery}
      />
      <Button
        variant="primary"
        onClick={() => {
          setExisting(undefined);
          setEditor(!editor);
        }}
      >
        Record measured receipt
      </Button>
      <Table
        label="Fuel purchase table"
        headers={[
          "Purchase / supplier",
          "Original order / measured receipt",
          "Invoice / confirmed payment / payable",
          "Receipt / financial source",
        ]}
      >
        <>
          {orders.map((o) => {
            const i = p.invoices.find((i) => i.orderId === o.id),
              pay = i ? payable(s, i.id) : null;
            return (
              <tr key={o.id}>
                <td>
                  <Link to={"/purchases/" + o.id}>{o.reference}</Link>
                  <p>
                    <Link to={"/suppliers/" + o.supplierId}>
                      {p.suppliers.find((x) => x.id === o.supplierId)?.name}
                    </Link>
                  </p>
                  <p>{purchaseState(s, o.id)}</p>
                </td>
                <td>
                  {o.lines
                    .filter((l) => l.classification === "Fuel")
                    .map((l) => {
                      const q = purchaseQuantities(s, o.id, l.id);
                      return (
                        <div key={l.id}>
                          <strong>
                            {q.ordered} {l.unit} ordered
                          </strong>
                          <p>
                            {q.delivered} L delivered / {q.rejected} L rejected
                          </p>
                          <p>
                            {q.accepted} L accepted / {q.undelivered} L
                            undelivered
                          </p>
                          <p>
                            {money(l.unitPesewas)} per ordered unit · sample
                          </p>
                        </div>
                      );
                    })}
                </td>
                <td>
                  {m.actor.permissions.includes("finance-read") && pay ? (
                    <Data
                      rows={[
                        ["Invoice", money(pay.amount)],
                        ["Confirmed payment", money(pay.paid)],
                        ["Outstanding", money(pay.outstanding)],
                      ]}
                    />
                  ) : (
                    "No verified invoice or finance access"
                  )}
                  <p>Payment does not prove physical receipt.</p>
                </td>
                <td>
                  <Link
                    to={
                      "/money-accounts?q=" +
                      encodeURIComponent(
                        o.id === FUEL_STUDY_ORDER ? FUEL_STUDY_PAYMENT : o.id,
                      )
                    }
                  >
                    Open cashbook source
                  </Link>
                  {p.receipts
                    .filter((r) => r.orderId === o.id)
                    .map((r) => (
                      <p key={r.id}>
                        <strong>{r.id}</strong> · {r.evidenceRef}
                        <br />
                        {fuelRecords(s).requests.some(
                          (q) => q.goodsReceiptId === r.id || q.id === r.id,
                        ) ? (
                          "Fuel request linked"
                        ) : (
                          <Button
                            onClick={() => {
                              setExisting(r.id);
                              setEditor(true);
                            }}
                          >
                            Associate accepted A45 receipt {r.id}
                          </Button>
                        )}
                      </p>
                    ))}
                </td>
              </tr>
            );
          })}
        </>
      </Table>
      {!orders.length && <p>No matching fuel purchase.</p>}
      {(editor || params.get("new") === "1") && (
        <RequestEditor
          key={existing ?? "new"}
          kind="Receipt"
          existingReceiptId={existing}
          onSaved={() => {
            setEditor(false);
            setExisting(undefined);
            setParams({});
          }}
        />
      )}
      <Requests kind="Receipt" />
      <MovementLedger />
    </Shell>
  );
}
export function FuelIssues() {
  const [params, setParams] = useSearchParams(),
    [kind, setKind] = useState<FuelRequest["kind"]>("Issue"),
    [editor, setEditor] = useState(false);
  return (
    <Shell title="Fuel issues to vehicles">
      <StudyStart />
      <div className="change-actions">
        {(["Issue", "Return", "Transfer"] as const).map((k) => (
          <Button
            key={k}
            variant={k === "Issue" ? "primary" : "secondary"}
            onClick={() => {
              setKind(k);
              setEditor(true);
            }}
          >
            Record fuel {k.toLowerCase()}
          </Button>
        ))}
      </div>
      {(editor || params.get("new") === "1") && (
        <RequestEditor
          key={kind}
          kind={kind}
          onSaved={() => {
            setEditor(false);
            setParams({});
          }}
        />
      )}
      <Requests kind="Other" />
      <Card title="Consumption">
        <p>
          Issued litres are physical vehicle handover records. Actual
          consumption, mileage, efficiency and route-cost allocation remain
          unmeasured.
        </p>
      </Card>
      <MovementLedger />
    </Shell>
  );
}
export function FuelCounts() {
  const m = useWorkspace(),
    s = m.business,
    [container, setContainer] = useState("FC-DEMO-01"),
    [ref, setRef] = useState(() => uid("FCOUNT")),
    [day, setDay] = useState(date),
    [measurement, setMeasurement] = useState("38"),
    [method, setMethod] = useState("Calibrated litre measure · synthetic"),
    [employee, setEmployee] = useState("EMP-DEMO-011"),
    [evidence, setEvidence] = useState(""),
    [note, setNote] = useState(""),
    [capture, setCapture] = useState<FuelCount | null>(null),
    [authority, setAuthority] = useState(""),
    [correctionEvidence, setCorrectionEvidence] = useState(""),
    [review, setReview] = useState<FuelChange | null>(null);
  const counts = fuelRecords(s).counts;
  return (
    <Shell title="Fuel count and variances">
      <StudyStart />
      <Card title="Physical measurement">
        <div className="form-pair">
          <Field label="Fuel count reference" value={ref} onChange={setRef} />
          <Field
            label="Fuel count date"
            value={day}
            onChange={setDay}
            type="date"
          />
          <Select
            label="Count fuel container"
            value={container}
            onChange={setContainer}
            options={s.fuelBase.containers.map((c) => [
              c.id,
              c.id + " · " + (c.productId || "Unconfigured"),
            ])}
          />
        </div>
        <Button
          onClick={() => setCapture(captureFuelCount(s, container, ref, day))}
        >
          Capture fuel ledger snapshot
        </Button>
        {capture && !counts.some((c) => c.id === capture.id) && (
          <>
            <Data
              rows={[
                ["Captured container", capture.containerId],
                ["Recorded litres", litres(capture.recordedML)],
                [
                  "Physically measured litres",
                  litres(parseLitres(measurement)),
                ],
                [
                  "Difference",
                  litres(parseLitres(measurement) - capture.recordedML),
                ],
              ]}
            />
            <Field
              label="Physically measured fuel litres"
              value={measurement}
              onChange={setMeasurement}
            />
            <Field
              label="Fuel measurement method"
              value={method}
              onChange={setMethod}
            />
            <Select
              label="Counted by employee"
              value={employee}
              onChange={setEmployee}
              options={s.employees.map((e) => [e.id, e.id])}
            />
            <Field
              label="Fuel count evidence"
              value={evidence}
              onChange={setEvidence}
            />
            <Field
              label="Fuel count investigation notes"
              value={note}
              onChange={setNote}
            />
            <Button
              variant="primary"
              onClick={() =>
                setReview({
                  kind: "count-save",
                  record: {
                    ...capture,
                    measuredML: parseLitres(measurement),
                    method,
                    employeeId: employee,
                    evidence,
                  },
                  note,
                })
              }
            >
              Review fuel count draft
            </Button>
          </>
        )}
      </Card>
      <Field label="Fuel count review reason" value={note} onChange={setNote} />
      <Field
        label="Fuel correction authority"
        value={authority}
        onChange={setAuthority}
      />
      <Field
        label="Fuel correction evidence"
        value={correctionEvidence}
        onChange={setCorrectionEvidence}
      />
      <p className="table-context">
        B11 40/38 L study only: APP-FUEL-40-38 / FUEL-COUNT-40-38-EVIDENCE.
        Other correction authority and O7 financial treatment remain unresolved.
      </p>
      {counts.map((q) => (
        <Card key={q.id} title={q.id}>
          <Data
            rows={[
              ["Fuel / container", q.productId + " / " + q.containerId],
              ["As of / employee", q.date + " / " + q.employeeId],
              ["Method / evidence", q.method + " / " + q.evidence],
              ["Recorded at capture", litres(q.recordedML)],
              ["Physically measured", litres(q.measuredML)],
              ["Variance", litres(q.measuredML - q.recordedML)],
              [
                "Current ledger",
                <span data-testid={"fuel-count-current-" + q.id}>
                  {litres(fuelBalance(s, q.containerId).recordedML)}
                </span>,
              ],
              ["Review state", stateLabel(fuelCountState(s, q.id))],
              [
                "Financial loss",
                "Not recognised; investigation and quantity correction are separate",
              ],
            ]}
          />
          {q.fingerprint !== fuelFingerprint(s, q.containerId) &&
            fuelCountState(s, q.id) !== "correct" && (
              <p role="alert">
                Stale fuel snapshot. New accepted movements are retained.
              </p>
            )}
          <div className="change-actions">
            <Button
              onClick={() =>
                setReview({ kind: "count-submit", countId: q.id, note })
              }
            >
              Submit fuel count {q.id}
            </Button>
            <Button
              onClick={() =>
                setReview({ kind: "count-reject", countId: q.id, note })
              }
            >
              Reject fuel count {q.id}
            </Button>
            <Button
              onClick={() =>
                setReview({
                  kind: "count-correct",
                  countId: q.id,
                  authority,
                  evidence: correctionEvidence,
                  note,
                })
              }
            >
              Review fuel correction {q.id}
            </Button>
          </div>
          <History id={q.id} />
        </Card>
      ))}
      <FuelSummary />
      <MovementLedger />
      {review && (
        <Review
          change={review}
          onClose={() => setReview(null)}
          onSaved={() => setReview(null)}
        />
      )}
    </Shell>
  );
}
export function FuelSummary() {
  const m = useWorkspace();
  if (!m.actor.permissions.includes("fuel-read")) return null;
  const rows = fuelExceptions(m.business);
  return (
    <Card title="Office fuel follow-up">
      <p>
        {rows.length} fuel exceptions · physical stock and consumption remain
        separate
      </p>
      {rows.map((r) => (
        <div className="record-row" key={r.id}>
          <Link to={r.href}>{r.text}</Link>
        </div>
      ))}
      <Link to="/fuel">Open office fuel</Link>
    </Card>
  );
}
export function VehicleFuelHistory({ vehicleId }: { vehicleId: string }) {
  const m = useWorkspace();
  if (!m.actor.permissions.includes("fuel-read")) return null;
  const rows = fuelLedger(m.business).filter((q) => q.vehicleId === vehicleId);
  return (
    <Card title="Accepted measured fuel issues and returns">
      {rows.length ? (
        rows.map((q) => (
          <div className="record-row" key={q.id}>
            <strong>
              {q.sourceId} · {q.kind} · {litres(q.millilitres)}
            </strong>
            <p>
              {q.time} · {q.employeeId} / {q.driverId}
            </p>
            <p>
              {q.testOnly
                ? "Test-only compatibility; real fuel configuration remains unresolved."
                : ""}{" "}
              Consumption not measured.
            </p>
            <Link to={"/fuel-issues?request=" + q.sourceId}>
              Open accepted fuel source
            </Link>
          </div>
        ))
      ) : (
        <p>No accepted measured fuel issue in this milestone.</p>
      )}
      <Link to="/fuel-issues">Office fuel issues</Link>
    </Card>
  );
}
