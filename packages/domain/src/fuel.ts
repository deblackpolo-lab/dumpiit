import type { BusinessState, Permission, Vehicle } from "./business";
import { projectPurchasing, purchaseState } from "./purchasing";
import { fuelStudyActive, FUEL_STUDY_ORDER } from "./fuelSources";
import { employeeEligible, vehicleAvailableAt } from "./workforce";
import { validDate } from "./areas";

// Authoritative quantities are safe integer millilitres: exactly 0.001 L precision.
// Inputs with more precision are rejected, never rounded; gallon/container conversion is unsupported.
export function parseLitres(value: string): number {
  if (!/^\d+(?:\.\d{1,3})?$/.test(value.trim())) return NaN;
  const [whole, decimal = ""] = value.trim().split(".");
  const n = Number(whole) * 1000 + Number(decimal.padEnd(3, "0"));
  return Number.isSafeInteger(n) ? n : NaN;
}
export function litres(n: number | null): string {
  if (n === null) return "Unconfigured";
  if (!Number.isSafeInteger(n)) return "Invalid measurement";
  return (
    (n < 0 ? "-" : "") +
    Math.floor(Math.abs(n) / 1000) +
    (Math.abs(n) % 1000
      ? "." +
        String(Math.abs(n) % 1000)
          .padStart(3, "0")
          .replace(/0+$/, "")
      : "") +
    " L"
  );
}
export interface FuelProduct {
  id: string;
  name: "Diesel" | "Petrol";
}
export interface FuelContainer {
  id: string;
  name: string;
  locationId: string;
  productId: string;
  capacityML: number | null;
  openingML: number | null;
  thresholdML: number | null;
  testOnly: boolean;
}
export interface FuelBase {
  products: readonly FuelProduct[];
  locations: readonly { id: string; name: string }[];
  containers: readonly FuelContainer[];
}
export interface FuelRequest {
  id: string;
  kind: "Receipt" | "Issue" | "Transfer" | "Return";
  productId: string;
  unit: "L";
  millilitres: number;
  rejectedML: number;
  from: string | null;
  to: string | null;
  orderId: string | null;
  lineId: string | null;
  goodsReceiptId: string | null;
  vehicleId: string | null;
  employeeId: string;
  driverId: string | null;
  date: string;
  evidence: string;
  fingerprint: string;
  testCompatibility: boolean;
  issueId: string | null;
}
export interface FuelCount {
  id: string;
  productId: string;
  containerId: string;
  date: string;
  recordedML: number;
  measuredML: number;
  fingerprint: string;
  method: string;
  employeeId: string;
  evidence: string;
}
export type FuelChange =
  | { kind: "study-start"; note: string }
  | { kind: "request-propose"; record: FuelRequest; note: string }
  | {
      kind:
        | "request-confirm"
        | "request-fail"
        | "request-reject"
        | "request-uncertain"
        | "request-retry";
      requestId: string;
      evidence: string;
      note: string;
    }
  | { kind: "count-save"; record: FuelCount; note: string }
  | { kind: "count-submit" | "count-reject"; countId: string; note: string }
  | {
      kind: "count-correct";
      countId: string;
      authority: string;
      evidence: string;
      note: string;
    };
export interface FuelEvent {
  id: string;
  time: string;
  actor: string;
  change: FuelChange;
}
export interface FuelState {
  fuelBase: FuelBase;
  fuelEvents: readonly FuelEvent[];
}
export const fuelKeys = ["fuelBase", "fuelEvents"] as const;
export function seedFuel(): FuelState {
  return {
    fuelBase: {
      products: [
        { id: "DIESEL", name: "Diesel" },
        { id: "PETROL", name: "Petrol" },
      ],
      locations: [{ id: "FUEL-OFFICE", name: "Office stores" }],
      containers: [
        {
          id: "FC-DEMO-01",
          name: "B11 measured study can A",
          locationId: "FUEL-OFFICE",
          productId: "DIESEL",
          capacityML: 60000,
          openingML: 0,
          thresholdML: null,
          testOnly: true,
        },
        {
          id: "FC-DEMO-02",
          name: "B11 measured study can B",
          locationId: "FUEL-OFFICE",
          productId: "DIESEL",
          capacityML: 20000,
          openingML: 0,
          thresholdML: null,
          testOnly: true,
        },
        {
          id: "FC-UNCONFIGURED",
          name: "Unconfigured office container",
          locationId: "FUEL-OFFICE",
          productId: "",
          capacityML: null,
          openingML: null,
          thresholdML: null,
          testOnly: false,
        },
      ],
    },
    fuelEvents: [],
  };
}
export function extendFuelState(
  s: Omit<BusinessState, keyof FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState>,
): Omit<BusinessState,keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState> {
  return { ...s, ...seedFuel() };
}
export function fuelTestVehicles(): Vehicle[] {
  return ["A", "B"].map((x) => ({
    id: "FUEL-TEST-" + x,
    registration: "FUEL-TEST-" + x,
    name: "B11 test vehicle " + x,
    companyOwned: true,
    available: true,
    category: null,
    status: "Available",
    odometerKm: null,
    notes:
      "Isolated B11 synthetic resource; fuel type remains unverified. No canonical GA vehicle changed.",
    fuelType: null,
    fuelVerified: false,
  }));
}
export function fuelRecords(s: FuelState) {
  return {
    requests: s.fuelEvents.flatMap((e) =>
      e.change.kind === "request-propose" ? [e.change.record] : [],
    ),
    counts: s.fuelEvents.flatMap((e) =>
      e.change.kind === "count-save" ? [e.change.record] : [],
    ),
  };
}
export function fuelRequestState(s: FuelState, id: string) {
  return (
    s.fuelEvents
      .filter((e) => "requestId" in e.change && e.change.requestId === id)
      .at(-1)
      ?.change.kind.replace("request-", "") ?? "pending"
  );
}
export function fuelCountState(s: FuelState, id: string) {
  return (
    s.fuelEvents
      .filter((e) => "countId" in e.change && e.change.countId === id)
      .at(-1)
      ?.change.kind.replace("count-", "") ?? "draft"
  );
}
export interface FuelMovement {
  id: string;
  kind: FuelRequest["kind"] | "Correction";
  productId: string;
  millilitres: number;
  from: string | null;
  to: string | null;
  sourceId: string;
  time: string;
  actor: string;
  note: string;
  vehicleId: string | null;
  employeeId: string | null;
  driverId: string | null;
  testOnly: boolean;
}
export function fuelLedger(s: FuelState): FuelMovement[] {
  const r = fuelRecords(s),
    rows: FuelMovement[] = [];
  for (const e of s.fuelEvents) {
    const c = e.change;
    if (c.kind === "request-confirm") {
      const q = r.requests.find((x) => x.id === c.requestId);
      if (q)
        rows.push({
          id: e.id,
          kind: q.kind,
          productId: q.productId,
          millilitres: q.millilitres - q.rejectedML,
          from: q.from,
          to: q.to,
          sourceId: q.id,
          time: e.time,
          actor: e.actor,
          note: c.note,
          vehicleId: q.vehicleId,
          employeeId: q.employeeId,
          driverId: q.driverId,
          testOnly:
            q.testCompatibility ||
            !!s.fuelBase.containers.find((x) => x.id === (q.from ?? q.to))
              ?.testOnly,
        });
    }
    if (c.kind === "count-correct") {
      const q = r.counts.find((x) => x.id === c.countId);
      if (q)
        rows.push({
          id: e.id,
          kind: "Correction",
          productId: q.productId,
          millilitres: Math.abs(q.measuredML - q.recordedML),
          from: q.measuredML < q.recordedML ? q.containerId : null,
          to: q.measuredML > q.recordedML ? q.containerId : null,
          sourceId: q.id,
          time: e.time,
          actor: e.actor,
          note: c.note,
          vehicleId: null,
          employeeId: q.employeeId,
          driverId: null,
          testOnly: true,
        });
    }
  }
  return rows;
}
export function fuelBalance(s: FuelState, id: string) {
  const c = s.fuelBase.containers.find((x) => x.id === id),
    active = !!c && (!c.testOnly || fuelStudyActive(s));
  const rows = fuelLedger(s).filter((x) => x.from === id || x.to === id);
  const recordedML =
    active && c?.openingML !== null && c?.openingML !== undefined
      ? c.openingML +
        rows.reduce(
          (n, r) =>
            n +
            (r.to === id ? r.millilitres : 0) -
            (r.from === id ? r.millilitres : 0),
          0,
        )
      : null;
  const pendingML = fuelRecords(s)
    .requests.filter(
      (r) =>
        r.from === id &&
        ["pending", "retry", "uncertain"].includes(fuelRequestState(s, r.id)),
    )
    .reduce((n, r) => n + r.millilitres, 0);
  return {
    recordedML,
    availableML: recordedML,
    pendingML,
    reservedML: 0,
    receivedML: rows
      .filter((x) => x.kind === "Receipt")
      .reduce((n, r) => n + r.millilitres, 0),
    issuedML: rows
      .filter((x) => x.kind === "Issue")
      .reduce((n, r) => n + r.millilitres, 0),
  };
}
export function fuelFingerprint(s: FuelState, id: string) {
  return JSON.stringify([
    id,
    fuelBalance(s, id).recordedML,
    fuelLedger(s)
      .filter((x) => x.from === id || x.to === id)
      .map((x) => [x.id, x.kind, x.millilitres]),
  ]);
}
export function fuelReceiptFingerprint(
  s: BusinessState,
  orderId: string,
  lineId: string,
  containerId: string,
) {
  return JSON.stringify([
    fuelFingerprint(s, containerId),
    projectPurchasing(s).receipts.filter(
      (r) => r.orderId === orderId && r.lines.some((l) => l.lineId === lineId),
    ),
  ]);
}
export function captureFuelCount(
  s: BusinessState,
  containerId: string,
  id: string,
  date: string,
): FuelCount {
  const c = s.fuelBase.containers.find((x) => x.id === containerId);
  return {
    id,
    containerId,
    productId: c?.productId ?? "",
    date,
    recordedML: fuelBalance(s, containerId).recordedML ?? NaN,
    measuredML: NaN,
    fingerprint: fuelFingerprint(s, containerId),
    method: "Calibrated litre measure · synthetic",
    employeeId: "EMP-DEMO-011",
    evidence: "",
  };
}
const text = (x: unknown): x is string =>
  typeof x === "string" && x.trim().length > 0 && x.length <= 2000;
const uint = (x: number) => Number.isSafeInteger(x) && x >= 0;
const positive = (x: number) => uint(x) && x > 0;
const norm = (x: string) => x.replace(/[\s-]/g, "").toUpperCase();
export function fuelPermission(c: FuelChange): Permission {
  return c.kind === "count-correct"
    ? "fuel-adjust"
    : c.kind === "request-confirm"
      ? "fuel-confirm"
      : "fuel-write";
}
export function fuelSource(c: FuelChange) {
  return "record" in c
    ? c.record.id
    : "requestId" in c
      ? c.requestId
      : "countId" in c
        ? c.countId
        : "B11-FUEL-STUDY";
}
export function fuelProblems(
  s: BusinessState,
  c: FuelChange,
  replay = false,
): string[] {
  const errors: string[] = [],
    r = fuelRecords(s),
    p = projectPurchasing(s);
  if (!text(c.note)) errors.push("An attributed reason is required.");
  if (c.kind === "study-start") {
    if (fuelStudyActive(s))
      errors.push(
        "The B11 study is already loaded; sources are not imported twice.",
      );
    if (
      p.orders.some((o) => o.id === FUEL_STUDY_ORDER) ||
      s.vehicles.some((v) => fuelTestVehicles().some((t) => t.id === v.id))
    )
      errors.push("Study source identity already exists.");
    return errors;
  }
  const validateRequest = (q: FuelRequest, confirm: boolean) => {
    const source = s.fuelBase.containers.find((x) => x.id === q.from),
      dest = s.fuelBase.containers.find((x) => x.id === q.to),
      employee = s.employees.find((x) => x.id === q.employeeId);
    if (
      !text(q.id) ||
      !validDate(q.date) ||
      q.unit !== "L" ||
      !positive(q.millilitres) ||
      !uint(q.rejectedML) ||
      !text(q.evidence) ||
      !s.fuelBase.products.some((x) => x.id === q.productId)
    )
      errors.push(
        "Use a unique reference, valid date, measured litres (up to three decimals), fuel type and source evidence.",
      );
    if (!employee || (!replay && employee.status !== "Active sample"))
      errors.push("Select an active responsible employee.");
    if (q.kind !== "Receipt" && q.rejectedML !== 0)
      errors.push("Rejected litres belong to a receipt only.");
    if (q.kind === "Receipt") {
      const order = p.orders.find((x) => x.id === q.orderId),
        line = order?.lines.find((x) => x.id === q.lineId),
        gr = p.receipts.find((x) => x.id === q.goodsReceiptId),
        gl = gr?.lines.find((x) => x.lineId === q.lineId);
      if (
        !order ||
        p.suppliers.find((x) => x.id === order.supplierId)?.status !== "Active"
      )
        errors.push(
          "A current active supplier is required for new fuel acceptance.",
        );
      if (
        !order ||
        !line ||
        line.classification !== "Fuel" ||
        line.unit !== "litres" ||
        q.from !== null ||
        !dest ||
        dest.productId !== q.productId ||
        !fuelStudyActive(s) ||
        !dest.testOnly
      )
        errors.push(
          "Receipt needs the exact fuel order/line and matching configured study container. Unconfigured office openings stay unresolved.",
        );
      if (q.vehicleId || q.driverId || q.testCompatibility || q.issueId)
        errors.push(
          "Receipt cannot carry vehicle issue or compatibility state.",
        );
      if (q.rejectedML >= q.millilitres)
        errors.push(
          "At least some measured delivery must be accepted; rejected litres stay separate.",
        );
      if (q.goodsReceiptId) {
        if (
          !gr ||
          gr.orderId !== q.orderId ||
          !gl ||
          gl.unit !== "litres" ||
          parseLitres(String(gl.delivered)) !== q.millilitres ||
          parseLitres(String(gl.rejected)) !== q.rejectedML
        )
          errors.push(
            "Match the existing accepted A45 receipt exactly; it cannot be recreated.",
          );
      } else {
        const delivered = p.receipts
          .filter((x) => x.orderId === q.orderId)
          .flatMap((x) => x.lines)
          .filter((l) => l.lineId === q.lineId)
          .reduce((n, l) => n + parseLitres(String(l.delivered)), 0);
        if (
          !["Approved · test-only", "Partially received"].includes(
            purchaseState(s, q.orderId ?? ""),
          ) ||
          !line ||
          q.millilitres > parseLitres(String(line.quantity)) - delivered
        )
          errors.push(
            "Measured delivery must fit the approved order’s undelivered litres.",
          );
        if (
          p.receipts.some(
            (x) => x.id === q.id || norm(x.evidenceRef) === norm(q.evidence),
          )
        )
          errors.push(
            "Duplicate physical receipt identity or source evidence.",
          );
      }
      const accepted = r.requests.filter(
        (x) => x.kind === "Receipt" && fuelRequestState(s, x.id) === "confirm",
      );
      if (
        accepted.some(
          (x) =>
            x.id !== q.id &&
            (q.goodsReceiptId
              ? x.goodsReceiptId === q.goodsReceiptId
              : norm(x.evidence) === norm(q.evidence)),
        )
      )
        errors.push(
          "This accepted receipt already contributes to office stock.",
        );
      if (
        confirm &&
        q.fingerprint !==
          fuelReceiptFingerprint(s, q.orderId ?? "", q.lineId ?? "", q.to ?? "")
      )
        errors.push(
          "Receipt or container changed after capture. Create a fresh receipt review.",
        );
      if (
        dest?.capacityML !== null &&
        dest?.capacityML !== undefined &&
        (fuelBalance(s, dest.id).recordedML ?? 0) +
          q.millilitres -
          q.rejectedML >
          dest.capacityML
      )
        errors.push(
          "Measured receipt exceeds this explicitly measured study-container capacity.",
        );
    } else {
      if (q.orderId || q.lineId || q.goodsReceiptId)
        errors.push(
          "Issue/transfer/return must not create a purchasing source.",
        );
      if (q.kind === "Issue" || q.kind === "Transfer") {
        if (
          !source ||
          source.productId !== q.productId ||
          fuelBalance(s, q.from ?? "").availableML === null
        )
          errors.push(
            "Select a configured source container with the correct fuel product.",
          );
        if ((fuelBalance(s, q.from ?? "").availableML ?? 0) < q.millilitres)
          errors.push(
            "Insufficient available litres; no accepted balance changed.",
          );
        if (confirm && q.fingerprint !== fuelFingerprint(s, q.from ?? ""))
          errors.push(
            "Office balance changed after review; capture a fresh issue or transfer.",
          );
      }
      if (q.kind === "Issue") {
        const v = s.vehicles.find((x) => x.id === q.vehicleId),
          d = s.drivers.find((x) => x.id === q.driverId);
        if (q.to !== null || q.issueId)
          errors.push(
            "Vehicle issue needs an office source and no destination container/return link.",
          );
        if (!v || (!replay && !vehicleAvailableAt(s, v.id, q.date, 0, 1440)))
          errors.push(
            "Vehicle is invalid or unavailable; existing work is retained.",
          );
        const fixture =
          q.testCompatibility &&
          fuelStudyActive(s) &&
          ["FUEL-TEST-A", "FUEL-TEST-B", "GA-2418-24", "GA-3260-24"].includes(
            v?.id ?? "",
          ) &&
          q.productId === "DIESEL";
        if (
          !v ||
          (!(
            v.fuelVerified &&
            v.fuelType ===
              s.fuelBase.products.find((x) => x.id === q.productId)?.name
          ) &&
            !fixture)
        )
          errors.push(
            "Verified compatible fuel is required. Real eligibility remains unresolved; the isolated Diesel fixture must be selected explicitly.",
          );
        if (
          !d ||
          d.employeeId !== q.employeeId ||
          (!replay && (!d.authorised || !employeeEligible(s, d.id)))
        )
          errors.push(
            "Use the same authorised Driver and active employee identity.",
          );
      }
      if (q.kind === "Transfer") {
        if (
          !dest ||
          dest.id === source?.id ||
          dest.productId !== q.productId ||
          fuelBalance(s, dest.id).recordedML === null ||
          q.vehicleId ||
          q.driverId ||
          q.testCompatibility ||
          q.issueId
        )
          errors.push(
            "Transfer needs two distinct compatible measured containers, with no vehicle or return state.",
          );
      }
      if (q.kind === "Return") {
        const original = r.requests.find((x) => x.id === q.issueId);
        const returned = r.requests
          .filter(
            (x) =>
              x.issueId === q.issueId &&
              fuelRequestState(s, x.id) === "confirm",
          )
          .reduce((n, x) => n + x.millilitres, 0);
        if (
          !original ||
          original.kind !== "Issue" ||
          fuelRequestState(s, original.id) !== "confirm" ||
          q.from !== null ||
          q.to !== original.from ||
          q.vehicleId !== original.vehicleId ||
          q.employeeId !== original.employeeId ||
          q.driverId !== original.driverId ||
          q.productId !== original.productId ||
          q.millilitres > original.millilitres - returned
        )
          errors.push(
            "Measured usable return must match the original issue, identity, container and remaining issued quantity.",
          );
        if (!q.evidence.startsWith("USABLE-"))
          errors.push(
            "A measured return requires separately accepted usable-condition evidence beginning USABLE-.",
          );
        if (confirm && q.fingerprint !== fuelFingerprint(s, q.to ?? ""))
          errors.push("Return container changed; capture a fresh review.");
      }
      if (
        dest &&
        q.kind !== "Issue" &&
        dest.capacityML !== null &&
        (fuelBalance(s, dest.id).recordedML ?? 0) + q.millilitres >
          dest.capacityML
      )
        errors.push("Destination exceeds its explicitly measured capacity.");
    }
  };
  if (c.kind === "request-propose") {
    if (r.requests.some((x) => norm(x.id) === norm(c.record.id)))
      errors.push("Duplicate movement identity; no second movement.");
    if (r.requests.some((x) => norm(x.evidence) === norm(c.record.evidence)))
      errors.push(
        "Duplicate physical source evidence; keep the original request identity.",
      );
    validateRequest(c.record, false);
  } else if (c.kind.startsWith("request-") && "requestId" in c) {
    const q = r.requests.find((x) => x.id === c.requestId),
      state = fuelRequestState(s, c.requestId);
    if (!q || !text(c.evidence))
      errors.push(
        "Current request and separate outcome evidence are required.",
      );
    if (c.kind === "request-retry") {
      if (state !== "fail")
        errors.push(
          "Only a failed request may retry. Uncertain outcomes require investigation, not blind resend.",
        );
    } else if (c.kind === "request-confirm") {
      if (!["pending", "retry", "uncertain"].includes(state))
        errors.push(
          "This request is completed/rejected/failed; it cannot be confirmed again.",
        );
      if (q) validateRequest(q, true);
    } else if (!["pending", "retry"].includes(state))
      errors.push("Only a pending request can record this outcome once.");
  } else if (c.kind === "count-save") {
    const q = c.record,
      b = fuelBalance(s, q.containerId),
      container = s.fuelBase.containers.find((x) => x.id === q.containerId);
    if (
      !text(q.id) ||
      r.counts.some((x) => norm(x.id) === norm(q.id)) ||
      !validDate(q.date) ||
      !container ||
      container.productId !== q.productId ||
      !uint(q.measuredML) ||
      q.recordedML !== b.recordedML ||
      !uint(q.recordedML) ||
      q.fingerprint !== fuelFingerprint(s, q.containerId) ||
      (container?.capacityML !== null &&
        container?.capacityML !== undefined &&
        q.measuredML > container.capacityML) ||
      !text(q.method) ||
      !text(q.evidence) ||
      !s.employees.some((e) => e.id === q.employeeId)
    )
      errors.push(
        "Unique count, current measured-litre snapshot, product/container, measurement method, employee and evidence are required.",
      );
  } else if ("countId" in c) {
    const q = r.counts.find((x) => x.id === c.countId),
      stage = fuelCountState(s, c.countId);
    if (!q) errors.push("Select an existing count.");
    if (c.kind === "count-submit" && stage !== "draft")
      errors.push("Only a draft count can be submitted once.");
    if (c.kind === "count-reject" && !["draft", "submit"].includes(stage))
      errors.push("Only an unadjusted count can be rejected.");
    if (c.kind === "count-correct") {
      if (
        !q ||
        stage !== "submit" ||
        q.fingerprint !== fuelFingerprint(s, q.containerId)
      )
        errors.push(
          "Count is stale or already corrected/rejected. New movements must not be overwritten.",
        );
      if (
        !q ||
        q.recordedML !== 40000 ||
        q.measuredML !== 38000 ||
        q.containerId !== "FC-DEMO-01" ||
        q.productId !== "DIESEL" ||
        c.authority !== "APP-FUEL-40-38" ||
        c.evidence !== "FUEL-COUNT-40-38-EVIDENCE" ||
        s.fuelEvents.some(
          (e) =>
            e.change.kind === "count-correct" &&
            e.change.authority === c.authority,
        )
      )
        errors.push(
          "Only the explicit B11 40/38 L case has one synthetic correction authority; general adjustment and O7 costing remain unresolved.",
        );
    }
  }
  if (!errors.length && c.kind === "request-confirm") {
    const next = applyFuelChange(
      s,
      c,
      { id: "VALIDATE-FUEL", time: "2027-02-19T10:00:00Z" },
      "validation",
    );
    if (
      s.fuelBase.containers.some((x) => {
        const n = fuelBalance(next, x.id).recordedML;
        return n !== null && !uint(n);
      })
    )
      errors.push(
        "Movement would create an invalid or negative measured balance.",
      );
  }
  return errors;
}
export function applyFuelChange(
  s: BusinessState,
  c: FuelChange,
  meta: { id: string; time: string },
  actor: string,
): BusinessState {
  return {
    ...s,
    vehicles:
      c.kind === "study-start"
        ? [...s.vehicles, ...fuelTestVehicles()]
        : s.vehicles,
    fuelEvents: [
      ...s.fuelEvents,
      { id: meta.id, time: meta.time, actor, change: c },
    ],
  };
}
export function fuelExceptions(s: BusinessState) {
  const r = fuelRecords(s);
  return [
    ...r.requests
      .filter((q) =>
        ["pending", "retry", "uncertain", "fail"].includes(
          fuelRequestState(s, q.id),
        ),
      )
      .map((q) => ({
        id: q.id,
        text:
          q.id +
          " · " +
          fuelRequestState(s, q.id) +
          " · " +
          litres(q.millilitres) +
          " not accepted",
        href: q.kind === "Receipt" ? "/fuel-purchases" : "/fuel-issues",
      })),
    ...r.counts
      .filter(
        (q) =>
          q.measuredML !== q.recordedML &&
          !["correct", "reject"].includes(fuelCountState(s, q.id)),
      )
      .map((q) => ({
        id: q.id,
        text:
          q.id +
          " · " +
          litres(q.measuredML - q.recordedML) +
          " discrepancy; ledger unchanged",
        href: "/fuel-counts",
      })),
    ...s.fuelBase.containers
      .filter(
        (c) =>
          c.thresholdML !== null &&
          fuelBalance(s, c.id).availableML !== null &&
          fuelBalance(s, c.id).availableML! < c.thresholdML!,
      )
      .map((c) => ({
        id: c.id,
        text: c.id + " · below configured threshold",
        href: "/fuel",
      })),
  ];
}
function changeShape(v: unknown): v is FuelChange {
  if (!v || typeof v !== "object") return false;
  const c = v as Record<string, unknown>;
  if (!text(c.note) || !text(c.kind)) return false;
  if (c.kind === "study-start") return true;
  if (c.kind === "request-propose" || c.kind === "count-save") {
    if (!c.record || typeof c.record !== "object") return false;
    const r = c.record as Record<string, unknown>;
    if (c.kind === "count-save")
      return (
        [
          "id",
          "productId",
          "containerId",
          "date",
          "fingerprint",
          "method",
          "employeeId",
          "evidence",
        ].every((k) => text(r[k])) &&
        ["recordedML", "measuredML"].every((k) => uint(r[k] as number))
      );
    return (
      [
        "id",
        "productId",
        "date",
        "evidence",
        "fingerprint",
        "employeeId",
      ].every((k) => text(r[k])) &&
      ["Receipt", "Issue", "Transfer", "Return"].includes(String(r.kind)) &&
      r.unit === "L" &&
      typeof r.testCompatibility === "boolean" &&
      positive(r.millilitres as number) &&
      uint(r.rejectedML as number) &&
      [
        "from",
        "to",
        "orderId",
        "lineId",
        "goodsReceiptId",
        "vehicleId",
        "driverId",
        "issueId",
      ].every((k) => r[k] === null || text(r[k]))
    );
  }
  if (
    [
      "request-confirm",
      "request-fail",
      "request-reject",
      "request-uncertain",
      "request-retry",
    ].includes(c.kind)
  )
    return text(c.requestId) && text(c.evidence);
  if (["count-submit", "count-reject"].includes(c.kind)) return text(c.countId);
  return (
    c.kind === "count-correct" &&
    text(c.countId) &&
    text(c.authority) &&
    text(c.evidence)
  );
}
export function validFuelHistory(s: BusinessState): boolean {
  try {
    if (
      JSON.stringify(s.fuelBase) !== JSON.stringify(seedFuel().fuelBase) ||
      !Array.isArray(s.fuelEvents) ||
      s.fuelEvents.length > 20000
    )
      return false;
    let previous: BusinessState = {
        ...s,
        fuelEvents: [],
        vehicles: s.vehicles.filter(
          (v) => !fuelTestVehicles().some((t) => t.id === v.id),
        ),
      },
      last = -1;
    const seen = new Set<string>();
    for (const e of s.fuelEvents) {
      const at = s.acceptedIds.indexOf(e.id);
      if (
        !text(e.id) ||
        seen.has(e.id) ||
        at <= last ||
        !text(e.actor) ||
        !text(e.time) ||
        Number.isNaN(Date.parse(e.time)) ||
        !changeShape(e.change)
      )
        return false;
      if (
        !s.activity.some(
          (a) => a.id === e.id && a.sourceId === fuelSource(e.change),
        )
      )
        return false;
      const asOf = {
        ...previous,
        purchasingEvents: s.purchasingEvents.filter(
          (p) => s.acceptedIds.indexOf(p.id) < at || p.id === "PUR-SEED-NET",
        ),
      };
      if (fuelProblems(asOf, e.change, true).length) return false;
      previous = applyFuelChange(previous, e.change, e, e.actor);
      seen.add(e.id);
      last = at;
    }
    if (
      s.activity
        .filter((a) => a.event.startsWith("Synthetic fuel action accepted:"))
        .some((a) => !seen.has(a.id))
    )
      return false;
    if (
      fuelStudyActive(s) &&
      fuelTestVehicles().some((v) => !s.vehicles.some((x) => x.id === v.id))
    )
      return false;
    if (
      !fuelStudyActive(s) &&
      s.vehicles.some((v) => fuelTestVehicles().some((t) => t.id === v.id))
    )
      return false;
    return s.fuelBase.containers.every((c) => {
      const n = fuelBalance(s, c.id).recordedML;
      return n === null || uint(n);
    });
  } catch {
    return false;
  }
}
