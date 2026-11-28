import type { BusinessState, Permission } from "./business";
import { projectPurchasing } from "./purchasing";
import { binView } from "./bins";
import { validDate } from "./areas";

export const stockUnits = [
  "containers",
  "rolls",
  "pairs",
  "packs",
  "pieces",
  "bins",
] as const;
export type StockUnit = (typeof stockUnits)[number];
export const stockCategories = [
  "Washing supplies",
  "Cleaning materials",
  "Protective supplies",
  "Office consumables",
  "Other configured supplies",
  "Reusable bin intake",
] as const;
export interface StockItem {
  id: string;
  name: string;
  description: string;
  category: (typeof stockCategories)[number];
  unit: StockUnit;
  type: "Consumable" | "Bin intake";
  status: "Active" | "Draft" | "Archived";
  threshold: number | null;
  supplierId: string | null;
  source: string;
}
export interface StockLocation {
  id: string;
  name: string;
}
export interface InventoryMovement {
  id: string;
  itemId: string;
  quantity: number;
  unit: StockUnit;
  from: string | null;
  to: string | null;
  kind:
    | "Opening"
    | "Receipt"
    | "Issue"
    | "Return"
    | "Transfer"
    | "Correction"
    | "Historical write-off";
  source: string;
  time: string;
  actor: string;
  note: string;
  issueId: string | null;
}
export interface StockRequest {
  id: string;
  reference: string;
  kind: "Issue" | "Return" | "Transfer";
  itemId: string;
  quantity: number;
  unit: StockUnit;
  from: string | null;
  to: string | null;
  employeeId: string | null;
  workId: string | null;
  issueId: string | null;
  condition: "Usable" | "Unverified" | "Damaged";
  evidence: string;
}
export interface StockCount {
  id: string;
  reference: string;
  locationId: string;
  date: string;
  rows: readonly {
    itemId: string;
    unit: StockUnit;
    recorded: number;
    counted: number;
    fingerprint: string;
  }[];
}
export interface Equipment {
  id: string;
  name: string;
  category:
    | "Washing equipment"
    | "Company tool"
    | "Office equipment"
    | "Other equipment";
  source: string;
  purchaseId: string | null;
  locationId: string | null;
  employeeId: string | null;
  condition: "Operational" | "Damaged" | "Missing" | "Unverified";
  received: boolean;
  acquisitionPesewas: number | null;
}
export interface PropertyIncident {
  id: string;
  reference: string;
  target: "Stock" | "Equipment" | "Bin" | "Vehicle";
  targetId: string;
  type: "Suspected missing" | "Confirmed shortage" | "Damaged" | "Unusable";
  date: string;
  location: string;
  employeeId: string | null;
  quantity: number;
  unit: string;
  description: string;
  evidence: string;
  remedy: string;
  countId: string | null;
  estimatePesewas: number | null;
}
export interface ReceiptBinding {
  orderId: string;
  lineId: string;
  itemId: string;
  locationId: string;
}
export interface InventoryBase {
  items: readonly StockItem[];
  locations: readonly StockLocation[];
  movements: readonly InventoryMovement[];
  reservations: readonly {
    itemId: string;
    locationId: string;
    quantity: number;
    source: string;
  }[];
  bindings: readonly ReceiptBinding[];
  equipment: readonly Equipment[];
  incidents: readonly PropertyIncident[];
}
export type InventoryChange =
  | { kind: "item-save"; record: StockItem; note: string }
  | { kind: "receipt-bind"; record: ReceiptBinding; note: string }
  | { kind: "movement-propose"; record: StockRequest; note: string }
  | {
      kind:
        | "movement-confirm"
        | "movement-fail"
        | "movement-uncertain"
        | "movement-retry";
      requestId: string;
      evidence: string;
      note: string;
    }
  | { kind: "count-save"; record: StockCount; note: string }
  | { kind: "count-submit" | "count-reject"; countId: string; note: string }
  | {
      kind: "count-correct";
      countId: string;
      authority: string;
      evidence: string;
      note: string;
    }
  | { kind: "equipment-save"; record: Equipment; note: string }
  | {
      kind: "equipment-custody";
      assetId: string;
      locationId: string;
      employeeId: string | null;
      evidence: string;
      note: string;
    }
  | {
      kind: "equipment-recover";
      assetId: string;
      evidence: string;
      note: string;
    }
  | { kind: "incident-report"; record: PropertyIncident; note: string }
  | {
      kind: "incident-review";
      incidentId: string;
      status:
        "Investigating" | "Remedy proposed" | "Physical shortage confirmed";
      remedy: string;
      evidence: string;
      note: string;
    }
  | { kind: "inventory-note"; sourceId: string; note: string };
export interface InventoryEvent {
  id: string;
  time: string;
  actor: string;
  change: InventoryChange;
}
export interface InventoryState {
  inventoryBase: InventoryBase;
  inventoryEvents: readonly InventoryEvent[];
}
export const inventoryKeys = ["inventoryBase", "inventoryEvents"] as const;
const integer = (n: number) => Number.isSafeInteger(n) && n >= 0;
const text = (s: string) =>
  typeof s === "string" && s.trim().length > 0 && s.length <= 2000;
const norm = (s: string) => s.replace(/[\s-]/g, "").toUpperCase();
const locOffice = "ST-OF",
  locDepot = "ST-DEP";
export function seedInventory(): InventoryState {
  const item = (
    id: string,
    name: string,
    category: StockItem["category"],
    unit: StockUnit,
    threshold: number | null,
  ): StockItem => ({
    id,
    name,
    description: name + " · B10 synthetic source",
    category,
    unit,
    type: "Consumable",
    status: "Active",
    threshold,
    supplierId: null,
    source: "B10 retained study; supplier/cost basis unclassified",
  });
  const move = (
    id: string,
    itemId: string,
    quantity: number,
    unit: StockUnit,
    to: string | null,
    kind: InventoryMovement["kind"],
    source: string,
    from: string | null = null,
  ): InventoryMovement => ({
    id,
    itemId,
    quantity,
    unit,
    from,
    to,
    kind,
    source,
    time: "2027-02-17T09:00:00Z",
    actor: "B10 retained synthetic source",
    note: "Original physical-unit study; no new financial posting",
    issueId: null,
  });
  return {
    inventoryBase: {
      items: [
        item(
          "DET-001",
          "Washing detergent",
          "Washing supplies",
          "containers",
          null,
        ),
        item("LIN-001", "Bin liners", "Other configured supplies", "rolls", 30),
        item(
          "PPE-002",
          "Disposable work gloves",
          "Protective supplies",
          "pairs",
          10,
        ),
        item("CLN-003", "Cleaning cloths", "Cleaning materials", "packs", 5),
        {
          ...item(
            "BIN-INTAKE",
            "Reusable medium bin intake",
            "Reusable bin intake",
            "bins",
            null,
          ),
          type: "Bin intake",
          source:
            "A45 accepted quantities awaiting specialist identity intake; never free consumable stock",
        },
      ],
      locations: [
        { id: locOffice, name: "Office stores" },
        { id: locDepot, name: "Wash depot" },
        { id: "ST-BIN", name: "Company-bin identity intake" },
      ],
      movements: [
        move(
          "OPEN-B10-DET-01",
          "DET-001",
          12,
          "containers",
          locOffice,
          "Opening",
          "Configured B10 opening12",
        ),
        move(
          "GRN-DET-HIST-01",
          "DET-001",
          8,
          "containers",
          locOffice,
          "Receipt",
          "PO-DET-DEMO-01 · retained B10 reference, not an A45 order",
        ),
        move(
          "OPEN-LIN-OFFICE",
          "LIN-001",
          40,
          "rolls",
          locOffice,
          "Opening",
          "B10 count-study split; company total120",
        ),
        move(
          "OPEN-LIN-DEPOT",
          "LIN-001",
          80,
          "rolls",
          locDepot,
          "Opening",
          "B10 company total120; depot portion80",
        ),
        move(
          "GRN-PPE-HIST-01",
          "PPE-002",
          10,
          "pairs",
          locOffice,
          "Receipt",
          "B10 retained received10",
        ),
        move(
          "ISS-PPE-HIST-01",
          "PPE-002",
          8,
          "pairs",
          null,
          "Issue",
          "B10 retained issue8",
          locOffice,
        ),
        move(
          "WO-PPE-HIST-01",
          "PPE-002",
          2,
          "pairs",
          null,
          "Historical write-off",
          "Existing B10 authorised physical write-off; no new financial recognition",
          locOffice,
        ),
        move(
          "OPEN-CLN-003",
          "CLN-003",
          3,
          "packs",
          locDepot,
          "Opening",
          "Configured B10 opening3",
        ),
      ],
      reservations: [
        {
          itemId: "DET-001",
          locationId: locOffice,
          quantity: 2,
          source: "B10 explicit washing reservation",
        },
        {
          itemId: "LIN-001",
          locationId: locDepot,
          quantity: 20,
          source: "B10 explicit liners reservation",
        },
      ],
      bindings: [
        {
          orderId: "PO-BIN-DEMO-01",
          lineId: "BIN-01",
          itemId: "BIN-INTAKE",
          locationId: "ST-BIN",
        },
        {
          orderId: "PO-BIN-DEMO-02",
          lineId: "BIN-02",
          itemId: "BIN-INTAKE",
          locationId: "ST-BIN",
        },
      ],
      equipment: [
        {
          id: "PW-001",
          name: "Pressure washer",
          category: "Washing equipment",
          source: "B10 retained acquisition reference; valuation unresolved",
          purchaseId: null,
          locationId: locDepot,
          employeeId: "EMP-DEMO-011",
          condition: "Operational",
          received: true,
          acquisitionPesewas: 180000,
        },
        {
          id: "TOOL-004",
          name: "Hand tool",
          category: "Company tool",
          source: "B10 retained acquisition reference",
          purchaseId: null,
          locationId: locOffice,
          employeeId: "EMP-DEMO-012",
          condition: "Missing",
          received: true,
          acquisitionPesewas: 12000,
        },
      ],
      incidents: [
        {
          id: "INC-TOOL-DEMO-01",
          reference: "INC-TOOL-DEMO-01",
          target: "Equipment",
          targetId: "TOOL-004",
          type: "Suspected missing",
          date: "2027-02-18",
          location: "Last recorded: office stores",
          employeeId: "EMP-DEMO-012",
          quantity: 1,
          unit: "asset",
          description:
            "Tool not found; recorded custody retained pending investigation",
          evidence: "B10 retained investigation reference",
          remedy: "Investigate physical location; no financial decision",
          countId: null,
          estimatePesewas: 8000,
        },
      ],
    },
    inventoryEvents: [],
  };
}
export function extendInventoryState(
  s: Omit<BusinessState, keyof InventoryState | keyof import("./fuel").FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState>,
): Omit<BusinessState, keyof import("./fuel").FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState> {
  return { ...s, ...seedInventory() };
}
export function inventoryRecords(s: InventoryState) {
  const b = s.inventoryBase,
    items = [...b.items],
    equipment = [...b.equipment],
    bindings = [...b.bindings],
    requests: StockRequest[] = [],
    counts: StockCount[] = [],
    incidents = [...b.incidents];
  for (const e of s.inventoryEvents) {
    const c = e.change;
    if (c.kind === "item-save") {
      const i = items.findIndex((x) => x.id === c.record.id);
      if (i < 0) items.push(c.record);
      else items[i] = c.record;
    }
    if (c.kind === "equipment-save") equipment.push(c.record);
    if (c.kind === "equipment-custody") {
      const i = equipment.findIndex((x) => x.id === c.assetId);
      if (i >= 0)
        equipment[i] = {
          ...equipment[i],
          locationId: c.locationId,
          employeeId: c.employeeId,
        };
    }
    if (c.kind === "equipment-recover") {
      const i = equipment.findIndex((x) => x.id === c.assetId);
      if (i >= 0) equipment[i] = { ...equipment[i], condition: "Operational" };
    }
    if (c.kind === "receipt-bind") bindings.push(c.record);
    if (c.kind === "movement-propose") requests.push(c.record);
    if (c.kind === "count-save") counts.push(c.record);
    if (c.kind === "incident-report") incidents.push(c.record);
  }
  return { items, equipment, bindings, requests, counts, incidents };
}
export function requestState(s: InventoryState, id: string) {
  return (
    s.inventoryEvents
      .filter((e) => "requestId" in e.change && e.change.requestId === id)
      .at(-1)
      ?.change.kind.replace("movement-", "") ?? "pending"
  );
}
export function incidentResolved(s: InventoryState, id: string) {
  const i = inventoryRecords(s).incidents.find((x) => x.id === id);
  return (
    !!i &&
    i.target === "Equipment" &&
    s.inventoryEvents.some(
      (e, index) =>
        e.change.kind === "equipment-recover" &&
        e.change.assetId === i.targetId &&
        index >
          s.inventoryEvents.findIndex(
            (x) =>
              x.change.kind === "incident-report" && x.change.record.id === id,
          ),
    )
  );
}
export function inventoryHold(
  s: Partial<InventoryState>,
  target: PropertyIncident["target"],
  id: string,
) {
  if (!s.inventoryBase || !Array.isArray(s.inventoryEvents)) return false;
  return inventoryRecords(s as InventoryState).incidents.some(
    (i) =>
      i.target === target &&
      i.targetId === id &&
      !incidentResolved(s as InventoryState, i.id),
  );
}
export function inventoryLedger(s: BusinessState): InventoryMovement[] {
  if (!s.inventoryBase) return [];
  const r = inventoryRecords(s),
    p = projectPurchasing(s),
    rows = [...s.inventoryBase.movements];
  for (const receipt of p.receipts)
    for (const l of receipt.lines) {
      const b = r.bindings.find(
        (x) => x.orderId === receipt.orderId && x.lineId === l.lineId,
      );
      if (!b || l.delivered === l.rejected) continue;
      const accepted = s.purchasingEvents.find(
        (e) =>
          e.change.kind === "goods-receive" &&
          e.change.record.id === receipt.id,
      );
      rows.push({
        id: "A45:" + receipt.id + ":" + l.lineId,
        itemId: b.itemId,
        unit: l.unit as StockUnit,
        quantity: l.delivered - l.rejected,
        from: null,
        to: b.locationId,
        kind: "Receipt",
        source:
          receipt.id + " · " + receipt.orderId + " · " + receipt.evidenceRef,
        time: accepted?.time ?? "Historical accepted receipt · time unverified",
        actor: accepted?.actor ?? "Retained A45 source",
        note: receipt.inspection,
        issueId: null,
      });
    }
  for (const e of s.inventoryEvents) {
    const c = e.change;
    if (c.kind === "movement-confirm") {
      const v = r.requests.find((x) => x.id === c.requestId);
      if (v)
        rows.push({
          id: v.id,
          itemId: v.itemId,
          unit: v.unit,
          quantity: v.quantity,
          from: v.from,
          to: v.to,
          kind: v.kind,
          source: v.reference + " · " + c.evidence,
          time: e.time,
          actor: e.actor,
          note: c.note,
          issueId: v.issueId,
        });
    }
    if (c.kind === "count-correct") {
      const count = r.counts.find((x) => x.id === c.countId);
      if (count)
        for (const line of count.rows) {
          const d = line.counted - line.recorded;
          if (d)
            rows.push({
              id: c.countId + ":" + line.itemId,
              itemId: line.itemId,
              unit: line.unit,
              quantity: Math.abs(d),
              from: d < 0 ? count.locationId : null,
              to: d > 0 ? count.locationId : null,
              kind: "Correction",
              source: count.id + " · " + c.authority + " · " + c.evidence,
              time: e.time,
              actor: e.actor,
              note: c.note,
              issueId: null,
            });
        }
    }
  }
  return rows;
}
export function stockBalance(
  s: BusinessState,
  itemId: string,
  locationId?: string,
) {
  const rows = inventoryLedger(s).filter((x) => x.itemId === itemId),
    r = inventoryRecords(s),
    matches = (v: string | null) => !!v && (!locationId || v === locationId);
  let recorded = 0;
  for (const m of rows) {
    if (matches(m.to)) recorded += m.quantity;
    if (matches(m.from)) recorded -= m.quantity;
  }
  const reserved = s.inventoryBase.reservations
    .filter(
      (x) =>
        x.itemId === itemId && (!locationId || x.locationId === locationId),
    )
    .reduce((n, x) => n + x.quantity, 0);
  const held =
    (r.items.find((i) => i.id === itemId)?.type === "Bin intake"
      ? recorded
      : 0) +
    r.incidents
      .filter(
        (i) =>
          i.target === "Stock" &&
          i.targetId === itemId &&
          (!locationId || i.location === locationId) &&
          (!i.countId ||
            !s.inventoryEvents.some(
              (e) =>
                e.change.kind === "count-correct" &&
                e.change.countId === i.countId,
            )) &&
          !incidentResolved(s, i.id),
      )
      .reduce((n, i) => n + i.quantity, 0);
  return { recorded, reserved, held, available: recorded - reserved - held };
}
export function stockFingerprint(
  s: BusinessState,
  itemId: string,
  locationId: string,
) {
  return JSON.stringify(
    inventoryLedger(s)
      .filter(
        (m) =>
          m.itemId === itemId && (m.from === locationId || m.to === locationId),
      )
      .map((m) => [m.id, m.quantity, m.from, m.to]),
  );
}
export function captureStockCount(
  s: BusinessState,
  id: string,
  reference: string,
  locationId: string,
  items: readonly string[],
  date: string,
): StockCount {
  return {
    id,
    reference,
    locationId,
    date,
    rows: items.map((itemId) => ({
      itemId,
      unit: inventoryRecords(s).items.find((x) => x.id === itemId)!.unit,
      recorded: stockBalance(s, itemId, locationId).recorded,
      counted: stockBalance(s, itemId, locationId).recorded,
      fingerprint: stockFingerprint(s, itemId, locationId),
    })),
  };
}
export function countState(s: BusinessState, id: string) {
  const r = inventoryRecords(s).counts.find((x) => x.id === id);
  if (!r) return "Unknown";
  const event = s.inventoryEvents
    .filter((e) => "countId" in e.change && e.change.countId === id)
    .at(-1)?.change.kind;
  if (event === "count-correct") return "Corrected";
  if (event === "count-reject") return "Rejected";
  if (
    r.rows.some(
      (l) => l.fingerprint !== stockFingerprint(s, l.itemId, r.locationId),
    )
  )
    return "Stale snapshot";
  return event === "count-submit" ? "Submitted" : "Draft";
}
export function companyAssets(s: BusinessState) {
  const r = inventoryRecords(s);
  return [
    ...r.equipment.map((e) => ({
      ...e,
      type: "Equipment" as const,
      location: e.locationId ?? "Unconfirmed",
      custodian: e.employeeId ?? "Unassigned",
      condition: inventoryHold(s, "Equipment", e.id)
        ? e.condition === "Missing"
          ? "Missing"
          : "Incident hold"
        : e.condition,
      available:
        e.received &&
        e.condition === "Operational" &&
        !inventoryHold(s, "Equipment", e.id),
      href: "/assets?asset=" + e.id,
    })),
    ...s.physicalBins.map((b) => {
      const v = binView(s, b.id);
      return {
        id: b.id,
        name: b.id + " · company bin",
        type: "Bin" as const,
        category: "Company bin",
        location: v?.custody ?? "Unresolved",
        custodian: v?.holderId ?? "Unassigned",
        condition: v?.condition ?? "Unknown",
        available: !!v?.available && !inventoryHold(s, "Bin", b.id),
        source: "Canonical A28–A33 custody",
        href: "/bins/" + b.id,
      };
    }),
    ...s.vehicles
      .filter((v) => v.companyOwned)
      .map((v) => ({
        id: v.id,
        name: v.registration,
        type: "Vehicle" as const,
        category: "Company vehicle",
        location: "Canonical fleet record",
        custodian: "See retained assignments",
        condition: v.status,
        available:
          v.available &&
          v.status === "Available" &&
          !inventoryHold(s, "Vehicle", v.id) &&
          !s.vehicleRestrictions.some((r) => r.vehicleId === v.id && r.active),
        source: "Canonical A26–A27 fleet/maintenance",
        href: "/vehicles/" + v.id,
      })),
  ];
}
export function inventoryExceptions(s: BusinessState) {
  if (!s.inventoryBase) return [];
  const r = inventoryRecords(s);
  return [
    ...r.items
      .filter(
        (i) =>
          i.type === "Consumable" &&
          i.status === "Active" &&
          (stockBalance(s, i.id).available === 0 ||
            (i.threshold !== null &&
              stockBalance(s, i.id).available < i.threshold)),
      )
      .map((i) => ({
        id: "LOW:" + i.id,
        sourceId: i.id,
        detail:
          i.name +
          " · " +
          stockBalance(s, i.id).available +
          " " +
          i.unit +
          " available · threshold " +
          (i.threshold ?? "unset"),
        href: "/stock/" + i.id,
      })),
    ...r.counts
      .filter(
        (c) =>
          !["Corrected", "Rejected"].includes(countState(s, c.id)) &&
          c.rows.some((l) => l.counted !== l.recorded),
      )
      .map((c) => ({
        id: c.id,
        sourceId: c.id,
        detail:
          c.reference +
          " · " +
          countState(s, c.id) +
          " · variance not an accounting loss",
        href: "/stock-counts?count=" + c.id,
      })),
    ...r.incidents
      .filter((i) => !incidentResolved(s, i.id))
      .map((i) => ({
        id: i.id,
        sourceId: i.targetId,
        detail:
          i.reference +
          " · " +
          i.target +
          " " +
          i.targetId +
          " · investigation remains open",
        href: "/incidents?incident=" + i.id,
      })),
  ];
}
export function inventorySource(c: InventoryChange): string {
  return "record" in c
    ? "id" in c.record
      ? c.record.id
      : c.record.orderId
    : "requestId" in c
      ? c.requestId
      : "countId" in c
        ? c.countId
        : "assetId" in c
          ? c.assetId
          : "incidentId" in c
            ? c.incidentId
            : c.sourceId;
}
export function inventoryPermission(c: InventoryChange): Permission {
  return c.kind === "count-correct" || c.kind === "equipment-recover"
    ? "inventory-approve"
    : "inventory-write";
}
export function inventoryProblems(
  s: BusinessState,
  c: InventoryChange,
  historical = false,
): string[] {
  const errors: string[] = [],
    r = inventoryRecords(s),
    where = (id: string | null) =>
      id !== null && s.inventoryBase.locations.some((l) => l.id === id),
    item = (id: string) => r.items.find((i) => i.id === id);
  if (!text(c.note)) errors.push("A recorded reason is required.");
  if (c.kind === "item-save") {
    const v = c.record,
      old = item(v.id);
    if (
      !text(v.id) ||
      !text(v.name) ||
      !text(v.description) ||
      !stockCategories.includes(v.category) ||
      !stockUnits.includes(v.unit) ||
      !["Active", "Draft", "Archived"].includes(v.status) ||
      !["Consumable", "Bin intake"].includes(v.type)
    )
      errors.push(
        "Valid item identity, category, unit and description are required.",
      );
    if (r.items.some((i) => i.id !== old?.id && norm(i.id) === norm(v.id)))
      errors.push("Duplicate item identity.");
    if (v.threshold !== null && !integer(v.threshold))
      errors.push(
        "Threshold must be an explicitly configured whole quantity, or unset.",
      );
    if (
      v.supplierId &&
      !projectPurchasing(s).suppliers.some((x) => x.id === v.supplierId)
    )
      errors.push("Unknown supplier identity.");
    if (
      !old &&
      (v.status !== "Draft" ||
        v.type !== "Consumable" ||
        v.unit === "bins" ||
        v.category === "Reusable bin intake")
    )
      errors.push(
        "New consumables start as drafts; specialised bins/fuel are not interchangeable stock.",
      );
    if (
      old &&
      (old.unit !== v.unit || old.type !== v.type || old.source !== v.source)
    )
      errors.push(
        "Recorded unit, physical type and original source are immutable.",
      );
  }
  if (c.kind === "receipt-bind") {
    const v = c.record,
      p = projectPurchasing(s),
      order = p.orders.find((o) => o.id === v.orderId),
      line = order?.lines.find((l) => l.id === v.lineId),
      i = item(v.itemId);
    if (
      !line ||
      !i ||
      !where(v.locationId) ||
      !["Company bin", "Consumable"].includes(line.classification) ||
      line.unit !== i.unit ||
      (line.classification === "Company bin") !== (i.type === "Bin intake") ||
      !p.receipts.some(
        (q) =>
          q.orderId === v.orderId &&
          q.lines.some(
            (l) => l.lineId === v.lineId && l.delivered > l.rejected,
          ),
      )
    )
      errors.push(
        "Map an existing accepted receipt line to the same unit, applicable item and destination; fuel/assets/services stay separate.",
      );
    if (
      r.bindings.some((b) => b.orderId === v.orderId && b.lineId === v.lineId)
    )
      errors.push("Receipt line is already bound; no second receipt effect.");
  }
  if (c.kind === "movement-propose") {
    if (
      !["Issue", "Return", "Transfer"].includes(c.record.kind) ||
      !["Usable", "Unverified", "Damaged"].includes(c.record.condition)
    )
      errors.push("Invalid movement type or condition.");
    const v = c.record,
      i = item(v.itemId);
    if (
      !text(v.id) ||
      !text(v.reference) ||
      inventoryLedger(s).some((m) => norm(m.id) === norm(v.id)) ||
      r.requests.some(
        (x) =>
          norm(x.id) === norm(v.id) || norm(x.reference) === norm(v.reference),
      )
    )
      errors.push("A unique movement identity and reference are required.");
    if (
      !i ||
      i.type !== "Consumable" ||
      i.status !== "Active" ||
      v.unit !== i.unit ||
      !integer(v.quantity) ||
      v.quantity === 0 ||
      (v.from !== null && !where(v.from)) ||
      (v.to !== null && !where(v.to)) ||
      !text(v.evidence)
    )
      errors.push(
        "Active consumable, exact unit, positive whole quantity, valid locations and evidence are required.",
      );
    if (
      v.kind === "Issue" &&
      (!v.from ||
        v.to !== null ||
        v.issueId !== null ||
        !v.employeeId ||
        !s.employees.some(
          (e) =>
            e.id === v.employeeId &&
            (historical || e.status === "Active sample"),
        ) ||
        !v.workId ||
        !s.bookings.some((b) => b.id === v.workId))
    )
      errors.push(
        "Issue requires one source, canonical active employee and existing work identity.",
      );
    if (
      v.kind === "Transfer" &&
      (!v.from ||
        !v.to ||
        v.from === v.to ||
        v.employeeId !== null ||
        v.issueId !== null)
    )
      errors.push(
        "Transfer needs two different company locations and one linked identity.",
      );
    if (v.kind === "Return" && (!v.to || v.from !== null || !v.issueId))
      errors.push(
        "Return must reference an accepted issue and its destination.",
      );
    if (v.kind !== "Return" && v.condition !== "Usable")
      errors.push(
        "Only confirmed usable supplies can be newly issued or transferred.",
      );
    if (
      v.from &&
      integer(v.quantity) &&
      stockBalance(s, v.itemId, v.from).available < v.quantity
    )
      errors.push(
        "Insufficient available stock; pending movements do not reduce accepted balances.",
      );
  }
  if (
    c.kind.startsWith("movement-") &&
    c.kind !== "movement-propose" &&
    "requestId" in c
  ) {
    const v = r.requests.find((v) => v.id === c.requestId),
      state = requestState(s, c.requestId);
    if (!v) errors.push("Unknown movement source.");
    else {
      if (state === "confirm")
        errors.push(
          "Movement already confirmed; duplicate quantity effect blocked.",
        );
      if (c.kind === "movement-retry" && state !== "fail")
        errors.push(
          "Only a failed movement can retry; an uncertain outcome requires investigation.",
        );
      if (
        ["movement-fail", "movement-uncertain"].includes(c.kind) &&
        state !== "pending" &&
        state !== "retry"
      )
        errors.push("No pending movement outcome to record.");
      if (c.kind === "movement-confirm") {
        if (!text(c.evidence))
          errors.push("Separate accepted physical evidence is required.");
        const i = item(v.itemId);
        if (!i || i.status !== "Active")
          errors.push("Stock item is not active.");
        if (v.from && stockBalance(s, v.itemId, v.from).available < v.quantity)
          errors.push("Insufficient available quantity at confirmation.");
        if (
          v.kind === "Issue" &&
          v.employeeId &&
          !historical &&
          !s.employees.some(
            (e) => e.id === v.employeeId && e.status === "Active sample",
          )
        )
          errors.push("Employee is inactive; previous issued custody remains.");
        if (state === "fail")
          errors.push("Review a failed movement retry first.");
        if (v.kind === "Return") {
          const issue = inventoryLedger(s).find(
              (x) => x.id === v.issueId && x.kind === "Issue",
            ),
            request = r.requests.find((x) => x.id === v.issueId),
            used = inventoryLedger(s)
              .filter((x) => x.kind === "Return" && x.issueId === v.issueId)
              .reduce((n, m) => n + m.quantity, 0);
          if (
            !issue ||
            issue.itemId !== v.itemId ||
            issue.unit !== v.unit ||
            v.to !== issue.from ||
            v.condition !== "Usable" ||
            used + v.quantity > issue.quantity ||
            !request ||
            request.employeeId !== v.employeeId ||
            request.workId !== v.workId
          )
            errors.push(
              "Return requires the same issue/item/unit/custodian/work, original location, accepted usable condition and unreturned quantity.",
            );
        }
        if (
          v.to &&
          !integer(stockBalance(s, v.itemId, v.to).recorded + v.quantity)
        )
          errors.push("Quantity overflow.");
      }
    }
  }
  if (c.kind === "count-save") {
    const v = c.record;
    if (
      !text(v.id) ||
      !text(v.reference) ||
      !validDate(v.date) ||
      !where(v.locationId) ||
      !v.rows.length ||
      r.counts.some(
        (x) =>
          norm(x.id) === norm(v.id) || norm(x.reference) === norm(v.reference),
      ) ||
      new Set(v.rows.map((l) => l.itemId)).size !== v.rows.length
    )
      errors.push(
        "A unique count identity, valid date/location and distinct items are required.",
      );
    for (const l of v.rows) {
      const i = item(l.itemId);
      if (
        !i ||
        i.type !== "Consumable" ||
        i.unit !== l.unit ||
        !integer(l.counted) ||
        l.recorded !== stockBalance(s, l.itemId, v.locationId).recorded ||
        l.fingerprint !== stockFingerprint(s, l.itemId, v.locationId)
      )
        errors.push(
          "Count snapshot is stale or has an invalid item, unit or quantity; capture a new snapshot.",
        );
    }
  }
  if (
    c.kind === "count-submit" ||
    c.kind === "count-reject" ||
    c.kind === "count-correct"
  ) {
    const count = r.counts.find((x) => x.id === c.countId),
      state = countState(s, c.countId);
    if (!count) errors.push("Unknown stock count.");
    else {
      if (c.kind === "count-submit" && state !== "Draft")
        errors.push(
          "Only a current draft can be submitted once; stale counts require a new snapshot.",
        );
      if (c.kind === "count-reject" && state !== "Submitted")
        errors.push("Only a submitted count can be rejected.");
      if (c.kind === "count-correct") {
        if (state !== "Submitted")
          errors.push(
            "A submitted, current count is required; stale/repeated corrections are blocked.",
          );
        if (
          c.authority !== "APP-COUNT-LIN-38" ||
          c.evidence !== "COUNT-LIN-38-EVIDENCE" ||
          count.locationId !== locOffice ||
          count.rows.length !== 1 ||
          count.rows[0].itemId !== "LIN-001" ||
          count.rows[0].recorded !== 40 ||
          count.rows[0].counted !== 38 ||
          s.inventoryEvents.some(
            (e) =>
              e.change.kind === "count-correct" &&
              e.change.authority === c.authority,
          )
        )
          errors.push(
            "Only the explicitly supported40→38 liners synthetic correction has authority once; other variances remain proposals.",
          );
        if (
          count.rows.some(
            (l) =>
              l.counted <
              stockBalance(s, l.itemId, count.locationId).reserved +
                stockBalance(s, l.itemId, count.locationId).held,
          )
        )
          errors.push("Correction would create negative available stock.");
      }
    }
  }
  if (c.kind === "equipment-save") {
    const v = c.record;
    if (
      !text(v.id) ||
      !text(v.name) ||
      !text(v.source) ||
      ![
        "Washing equipment",
        "Company tool",
        "Office equipment",
        "Other equipment",
      ].includes(v.category) ||
      r.equipment.some((x) => norm(x.id) === norm(v.id)) ||
      s.physicalBins.some((x) => norm(x.id) === norm(v.id)) ||
      s.vehicles.some(
        (x) => norm(x.id) === norm(v.id) || norm(x.registration) === norm(v.id),
      )
    )
      errors.push(
        "A unique equipment identity is required; existing bins and vehicles use specialist canonical records.",
      );
    if (
      v.received ||
      v.locationId !== null ||
      v.employeeId !== null ||
      v.condition !== "Unverified" ||
      v.acquisitionPesewas !== null
    )
      errors.push(
        "A new equipment draft has no inferred receipt, custodian, condition or valuation.",
      );
    if (
      v.purchaseId &&
      !projectPurchasing(s).orders.some((x) => x.id === v.purchaseId)
    )
      errors.push("Unknown purchase source.");
  }
  if (c.kind === "equipment-custody") {
    const a = r.equipment.find((x) => x.id === c.assetId);
    if (
      !a ||
      !a.received ||
      !where(c.locationId) ||
      !text(c.evidence) ||
      (c.employeeId &&
        !s.employees.some(
          (e) =>
            e.id === c.employeeId &&
            (historical || e.status === "Active sample"),
        ))
    )
      errors.push(
        "Confirmed equipment, company location, eligible canonical custodian and evidence required.",
      );
    if (a?.condition === "Missing" && inventoryHold(s, "Equipment", a.id))
      errors.push(
        "Missing equipment cannot be moved by changing recorded custody; recover it separately first.",
      );
    if (a && a.locationId === c.locationId && a.employeeId === c.employeeId)
      errors.push("Custody already recorded; no duplicate transfer.");
  }
  if (c.kind === "equipment-recover") {
    const a = r.equipment.find((x) => x.id === c.assetId);
    if (
      !a ||
      !a.received ||
      !inventoryHold(s, "Equipment", a.id) ||
      s.inventoryEvents.some(
        (e) =>
          e.change.kind === "equipment-recover" &&
          e.change.assetId === c.assetId &&
          e.change.evidence === c.evidence,
      ) ||
      !(
        (a.id === "PW-001" && c.evidence === "REPAIR-PW-001") ||
        (a.id === "TOOL-004" && c.evidence === "RECOVER-TOOL-004")
      )
    )
      errors.push(
        "Separate supported synthetic repair/recovery evidence is required; no automatic operational restoration.",
      );
  }
  if (c.kind === "incident-report") {
    const v = c.record;
    if (
      !text(v.id) ||
      !text(v.reference) ||
      r.incidents.some(
        (x) =>
          norm(x.id) === norm(v.id) || norm(x.reference) === norm(v.reference),
      ) ||
      !validDate(v.date) ||
      !text(v.location) ||
      !text(v.description) ||
      !text(v.evidence) ||
      !text(v.remedy) ||
      !integer(v.quantity) ||
      v.quantity === 0 ||
      ![
        "Suspected missing",
        "Confirmed shortage",
        "Damaged",
        "Unusable",
      ].includes(v.type)
    )
      errors.push(
        "Unique incident reference, valid identity/date, quantity, location, description, evidence and remedy required.",
      );
    if (v.employeeId && !s.employees.some((e) => e.id === v.employeeId))
      errors.push("Unknown custodian identity.");
    if (v.estimatePesewas !== null && !integer(v.estimatePesewas))
      errors.push(
        "Estimate must be nonnegative integer pesewas or unknown; it is not an accepted loss.",
      );
    if (v.target === "Stock") {
      const i = item(v.targetId);
      if (
        !i ||
        i.type !== "Consumable" ||
        v.unit !== i.unit ||
        !where(v.location) ||
        v.quantity > stockBalance(s, v.targetId, v.location).available
      )
        errors.push(
          "Stock incident needs the correct unit/location and available quantity; quantity is held, never automatically written off.",
        );
    } else if (
      v.quantity !== 1 ||
      v.unit !== "asset" ||
      !(v.target === "Equipment"
        ? r.equipment.some((x) => x.id === v.targetId)
        : v.target === "Bin"
          ? s.physicalBins.some((x) => x.id === v.targetId)
          : v.target === "Vehicle"
            ? s.vehicles.some((x) => x.id === v.targetId)
            : false)
    )
      errors.push("Use one existing canonical equipment/bin/vehicle identity.");
    if (v.countId) {
      const count = r.counts.find((x) => x.id === v.countId);
      const line = count?.rows.find((l) => l.itemId === v.targetId);
      if (
        !count ||
        v.target !== "Stock" ||
        !line ||
        line.recorded - line.counted !== v.quantity ||
        v.location !== count.locationId ||
        !["Suspected missing", "Confirmed shortage"].includes(v.type)
      )
        errors.push(
          "Count investigation must reference its actual affected stock item.",
        );
    }
    if (
      r.incidents.some(
        (i) =>
          i.target === v.target &&
          i.targetId === v.targetId &&
          !incidentResolved(s, i.id),
      )
    )
      errors.push(
        "An open incident already covers this physical source; add investigation evidence there.",
      );
  }
  if (c.kind === "incident-review") {
    const i = r.incidents.find((x) => x.id === c.incidentId);
    if (
      !i ||
      incidentResolved(s, c.incidentId) ||
      ![
        "Investigating",
        "Remedy proposed",
        "Physical shortage confirmed",
      ].includes(c.status) ||
      !text(c.remedy) ||
      !text(c.evidence)
    )
      errors.push(
        "Open source incident, investigation status, remedy and evidence required; no accounting or payroll consequence.",
      );
  }
  if (c.kind === "inventory-note" && !text(c.sourceId))
    errors.push("A source reference is required.");
  if (
    !errors.length &&
    [
      "movement-confirm",
      "count-correct",
      "receipt-bind",
      "incident-report",
    ].includes(c.kind)
  ) {
    const candidate = applyInventoryChange(
      s,
      c,
      { id: "VALIDATION-CANDIDATE", time: "2027-02-18T10:00:00Z" },
      "validation",
    );
    if (
      inventoryRecords(candidate).items.some((i) =>
        [
          stockBalance(candidate, i.id),
          ...candidate.inventoryBase.locations.map((l) =>
            stockBalance(candidate, i.id, l.id),
          ),
        ].some(
          (b) => ![b.recorded, b.reserved, b.held, b.available].every(integer),
        ),
      )
    )
      errors.push(
        "Accepted quantities must remain safe whole units with nonnegative availability.",
      );
  }
  return errors;
}
export function applyInventoryChange(
  s: BusinessState,
  change: InventoryChange,
  meta: { id: string; time: string },
  actor: string,
): BusinessState {
  return {
    ...s,
    inventoryEvents: [
      ...s.inventoryEvents,
      { id: meta.id, time: meta.time, actor, change },
    ],
  };
}
function changeShape(c: unknown): c is InventoryChange {
  if (!c || typeof c !== "object" || Array.isArray(c)) return false;
  const v = c as Record<string, unknown>;
  if (typeof v.kind !== "string" || typeof v.note !== "string") return false;
  const str = (x: unknown): x is string =>
      typeof x === "string" && x.length < 20000,
    nullable = (x: unknown) => x === null || str(x),
    obj = (x: unknown): x is Record<string, unknown> =>
      !!x && typeof x === "object" && !Array.isArray(x),
    num = (x: unknown) =>
      typeof x === "number" && Number.isSafeInteger(x) && x >= 0;
  if (
    [
      "item-save",
      "equipment-save",
      "movement-propose",
      "count-save",
      "incident-report",
      "receipt-bind",
    ].includes(v.kind)
  ) {
    if (!obj(v.record)) return false;
    const r = v.record;
    if (v.kind === "receipt-bind")
      return ["orderId", "lineId", "itemId", "locationId"].every((k) =>
        str(r[k]),
      );
    if (!str(r.id)) return false;
    if (v.kind === "item-save")
      return (
        [
          "name",
          "description",
          "category",
          "unit",
          "type",
          "status",
          "source",
        ].every((k) => str(r[k])) &&
        nullable(r.supplierId) &&
        (r.threshold === null || num(r.threshold))
      );
    if (v.kind === "equipment-save")
      return (
        ["name", "category", "source", "condition"].every((k) => str(r[k])) &&
        nullable(r.purchaseId) &&
        nullable(r.locationId) &&
        nullable(r.employeeId) &&
        typeof r.received === "boolean" &&
        (r.acquisitionPesewas === null || num(r.acquisitionPesewas))
      );
    if (v.kind === "movement-propose")
      return (
        ["reference", "kind", "itemId", "unit", "condition", "evidence"].every(
          (k) => str(r[k]),
        ) &&
        ["from", "to", "employeeId", "workId", "issueId"].every((k) =>
          nullable(r[k]),
        ) &&
        num(r.quantity) &&
        ["Issue", "Return", "Transfer"].includes(String(r.kind))
      );
    if (v.kind === "count-save")
      return (
        ["reference", "locationId", "date"].every((k) => str(r[k])) &&
        Array.isArray(r.rows) &&
        r.rows.length < 1000 &&
        r.rows.every(
          (l) =>
            obj(l) &&
            ["itemId", "unit", "fingerprint"].every((k) => str(l[k])) &&
            num(l.recorded) &&
            num(l.counted),
        )
      );
    return (
      [
        "reference",
        "target",
        "targetId",
        "type",
        "date",
        "location",
        "description",
        "evidence",
        "remedy",
        "unit",
      ].every((k) => str(r[k])) &&
      nullable(r.employeeId) &&
      nullable(r.countId) &&
      num(r.quantity) &&
      (r.estimatePesewas === null || num(r.estimatePesewas))
    );
  }
  if (v.kind.startsWith("movement-"))
    return (
      [
        "movement-confirm",
        "movement-fail",
        "movement-uncertain",
        "movement-retry",
      ].includes(v.kind) &&
      str(v.requestId) &&
      str(v.evidence)
    );
  if (v.kind === "count-submit" || v.kind === "count-reject")
    return str(v.countId);
  if (v.kind === "count-correct")
    return str(v.countId) && str(v.authority) && str(v.evidence);
  if (v.kind === "equipment-custody")
    return (
      str(v.assetId) &&
      str(v.locationId) &&
      nullable(v.employeeId) &&
      str(v.evidence)
    );
  if (v.kind === "equipment-recover") return str(v.assetId) && str(v.evidence);
  if (v.kind === "incident-review")
    return ["incidentId", "status", "remedy", "evidence"].every((k) =>
      str(v[k]),
    );
  return v.kind === "inventory-note" && str(v.sourceId);
}
export function validInventoryHistory(s: BusinessState) {
  try {
    const seed = seedInventory();
    if (
      JSON.stringify(s.inventoryBase) !== JSON.stringify(seed.inventoryBase) ||
      !Array.isArray(s.inventoryEvents) ||
      s.inventoryEvents.length > 20000
    )
      return false;
    let previous: BusinessState = { ...s, inventoryEvents: [] };
    const seen = new Set<string>();
    let last = -1;
    for (const e of s.inventoryEvents) {
      if (!e || typeof e.id !== "string") return false;
      const at = s.acceptedIds.indexOf(e.id);
      if (
        seen.has(e.id) ||
        at <= last ||
        typeof e.actor !== "string" ||
        !e.actor.trim() ||
        typeof e.time !== "string" ||
        Number.isNaN(Date.parse(e.time)) ||
        !changeShape(e.change)
      )
        return false;
      // Use the actual globally accepted command order. Later A45 receipts cannot
      // retroactively invalidate a count snapshot which was current when accepted.
      const asOf = {
        ...previous,
        purchasingEvents: s.purchasingEvents.filter(
          (p) => s.acceptedIds.indexOf(p.id) < at,
        ),
      };
      if (inventoryProblems(asOf, e.change, true).length) return false;
      seen.add(e.id);
      last = at;
      previous = {
        ...previous,
        inventoryEvents: [...previous.inventoryEvents, e],
      };
    }
    if (
      s.activity
        .filter((a) =>
          a.event.startsWith("Synthetic inventory action accepted:"),
        )
        .some((a) => !seen.has(a.id))
    )
      return false;
    return inventoryRecords(s).items.every((i) =>
      s.inventoryBase.locations.every((l) => {
        const b = stockBalance(s, i.id, l.id);
        return [b.recorded, b.reserved, b.held, b.available].every(integer);
      }),
    );
  } catch {
    return false;
  }
}
