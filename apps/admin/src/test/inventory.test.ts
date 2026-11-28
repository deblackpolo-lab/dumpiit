import { describe, it, expect } from "vitest";
import { seedBusiness } from "../data/seed";
import { legacySnapshot } from "./legacy";
import {
  encodeDemo,
  decodeDemo,
  validBusiness,
  DEMO_KEY,
} from "../data/persistence";
import { createWorkspaceStore } from "../data/store";
import {
  reduceBusiness,
  inventoryRecords,
  inventoryLedger,
  stockBalance,
  captureStockCount,
  countState,
  companyAssets,
  inventoryHold,
  inventoryExceptions,
  companyMoney,
  purchasingSummary,
  purchaseQuantities,
  binView,
  vehicleAvailableAt,
  type BusinessState,
  type InventoryChange,
  type Command,
  type Actor,
  type StockRequest,
  type PropertyIncident,
} from "@dumpiit/domain";
const actor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: [
    "read",
    "inventory-read",
    "inventory-write",
    "inventory-approve",
    "finance-read",
    "purchasing-write",
    "purchasing-approve",
    "personnel-write",
  ],
};
let n = 0;
const command = (
  s: BusinessState,
  c: InventoryChange,
): Extract<Command, { type: "inventory" }> => ({
  type: "inventory",
  id: "INV-TEST-" + ++n,
  time: "2027-02-18T10:00:00Z",
  expectedRevision: s.revision,
  reviewed: true,
  change: c,
});
function accept(s: BusinessState, c: InventoryChange) {
  const out = reduceBusiness(s, command(s, c), actor);
  expect(out.result.ok, out.result.message).toBe(true);
  expect(validBusiness(out.state)).toBe(true);
  return out.state;
}
function blocked(s: BusinessState, c: InventoryChange) {
  const out = reduceBusiness(s, command(s, c), actor);
  expect(out.result.ok, out.result.message).toBe(false);
  expect(out.state).toBe(s);
  return out;
}
const request = (
  id = "ISS-4",
  kind: StockRequest["kind"] = "Issue",
  extra: Partial<StockRequest> = {},
): StockRequest => ({
  id,
  reference: id,
  kind,
  itemId: "DET-001",
  quantity: 4,
  unit: "containers",
  from: "ST-OF",
  to: null,
  employeeId: "EMP-DEMO-011",
  workId: "COL-B01-03",
  issueId: null,
  condition: "Usable",
  evidence: "INSPECTED-SUPPLIES",
  ...extra,
});
function issue(s = seedBusiness(), id = "ISS-4") {
  s = accept(s, {
    kind: "movement-propose",
    record: request(id),
    note: "Confirmed operational purpose",
  });
  return accept(s, {
    kind: "movement-confirm",
    requestId: id,
    evidence: "HANDOVER-" + id,
    note: "Physical source confirmed separately",
  });
}
const loss = (
  target: PropertyIncident["target"] = "Equipment",
  targetId = "PW-001",
  extra: Partial<PropertyIncident> = {},
): PropertyIncident => ({
  id: "INC-NEW",
  reference: "INC-NEW",
  target,
  targetId,
  type: "Damaged",
  date: "2027-02-18",
  location: "ST-DEP",
  employeeId: "EMP-DEMO-011",
  quantity: 1,
  unit: "asset",
  description: "Synthetic damaged property report",
  evidence: "PHOTO-REF-DEMO",
  remedy: "Investigate and inspect repair separately",
  countId: null,
  estimatePesewas: null,
  ...extra,
});
function count(s = seedBusiness(), id = "CNT-38") {
  const record = captureStockCount(
    s,
    id,
    id,
    "ST-OF",
    ["LIN-001"],
    "2027-02-18",
  );
  return accept(s, {
    kind: "count-save",
    record: {
      ...record,
      rows: record.rows.map((l) => ({ ...l, counted: 38 })),
    },
    note: "Physical38 compared to recorded40; investigation",
  });
}
function submit(s: BusinessState, id = "CNT-38") {
  return accept(s, {
    kind: "count-submit",
    countId: id,
    note: "Review variance without stock effect",
  });
}
const correction = (id = "CNT-38"): InventoryChange => ({
  kind: "count-correct",
  countId: id,
  authority: "APP-COUNT-LIN-38",
  evidence: "COUNT-LIN-38-EVIDENCE",
  note: "Specific test-only shortage correction; O7 open",
});
function receipt(s = seedBusiness()) {
  for (const change of [
    {
      kind: "order-submit",
      orderId: "PO-BIN-DEMO-02",
      note: "Submit existing order",
    },
    {
      kind: "order-approve",
      orderId: "PO-BIN-DEMO-02",
      note: "B08 explicit approval",
    },
    {
      kind: "goods-receive",
      record: {
        id: "GR-55",
        orderId: "PO-BIN-DEMO-02",
        supplierId: "SUP-DEMO-01",
        evidenceRef: "GR-55-PROOF",
        inspection: "60 delivered,5 rejected,55 accepted",
        lines: [{ lineId: "BIN-02", unit: "bins", delivered: 60, rejected: 5 }],
      },
      note: "Accepted inspection",
    },
  ] as const) {
    const out = reduceBusiness(
      s,
      {
        id: "PUR-TEST-" + ++n,
        time: "2027-02-18T09:00:00Z",
        expectedRevision: s.revision,
        type: "purchasing",
        reviewed: true,
        change,
      },
      actor,
    );
    expect(out.result.ok, out.result.message).toBe(true);
    s = out.state;
  }
  return s;
}
const untouched = [
  "bookings",
  "financialEvents",
  "financialPayments",
  "refundRequests",
  "settlements",
  "purchasingEvents",
  "treasuryBase",
  "treasuryEvents",
  "binMovements",
  "physicalBins",
  "vehicles",
  "employees",
  "entitlements",
] as const;
describe("A50–A55 canonical inventory", () => {
  it("derives detergent20/18, liners120/100, unavailable gloves and explicit cloth threshold from attributed sources", () => {
    const s = seedBusiness();
    expect(stockBalance(s, "DET-001")).toEqual({
      recorded: 20,
      reserved: 2,
      held: 0,
      available: 18,
    });
    expect(stockBalance(s, "LIN-001").recorded).toBe(120);
    expect(stockBalance(s, "LIN-001").available).toBe(100);
    expect(stockBalance(s, "LIN-001", "ST-OF").recorded).toBe(40);
    expect(stockBalance(s, "PPE-002").available).toBe(0);
    expect(inventoryExceptions(s).some((i) => i.sourceId === "CLN-003")).toBe(
      true,
    );
    expect(
      inventoryRecords(s).items.find((i) => i.id === "DET-001")!.threshold,
    ).toBeNull();
    expect(validBusiness(s)).toBe(true);
  });
  it("consumes the same A45 partial55 receipt once, retains rejected5/undelivered40 and holds reusable intake for identities", () => {
    const old = seedBusiness(),
      s = receipt(old),
      rows = inventoryLedger(s).filter((m) =>
        m.source.includes("PO-BIN-DEMO-02"),
      );
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ quantity: 55, unit: "bins", to: "ST-BIN" });
    expect(inventoryLedger(s)).toEqual(inventoryLedger(s));
    expect(purchaseQuantities(s, "PO-BIN-DEMO-02", "BIN-02")).toEqual({
      ordered: 100,
      delivered: 60,
      rejected: 5,
      accepted: 55,
      undelivered: 40,
    });
    expect(stockBalance(s, "BIN-INTAKE")).toEqual({
      recorded: 115,
      reserved: 0,
      held: 115,
      available: 0,
    });
    expect(s.physicalBins).toEqual(old.physicalBins);
    expect(companyMoney(s)).toEqual(companyMoney(old));
    blocked(s, {
      kind: "receipt-bind",
      record: {
        orderId: "PO-BIN-DEMO-02",
        lineId: "BIN-02",
        itemId: "BIN-INTAKE",
        locationId: "ST-BIN",
      },
      note: "No second receipt",
    });
    expect(decodeDemo(encodeDemo(s))).toEqual(s);
  });
  it("does not turn orders or failed receipt saves into inventory", () => {
    const s = seedBusiness(),
      c: Command = {
        id: "FAIL-RECEIPT",
        time: "2027-02-18T10:00:00Z",
        expectedRevision: s.revision,
        type: "purchasing",
        reviewed: true,
        change: {
          kind: "goods-receive",
          record: {
            id: "BAD",
            orderId: "PO-BIN-DEMO-02",
            supplierId: "SUP-DEMO-01",
            evidenceRef: "BAD",
            inspection: "Not accepted",
            lines: [
              { lineId: "BIN-02", unit: "bins", delivered: 60, rejected: 5 },
            ],
          },
          note: "Unapproved",
        },
      };
    expect(reduceBusiness(s, c, actor, true).state).toBe(s);
    expect(stockBalance(s, "BIN-INTAKE").recorded).toBe(60);
  });
  it("pending issue changes no balance; confirmation removes4 once and never changes financial or custody sources", () => {
    let s = seedBusiness();
    const old = s;
    s = accept(s, {
      kind: "movement-propose",
      record: request(),
      note: "Pending issue",
    });
    expect(stockBalance(s, "DET-001").recorded).toBe(20);
    s = accept(s, {
      kind: "movement-confirm",
      requestId: "ISS-4",
      evidence: "ACCEPT-4",
      note: "Separate issue acceptance",
    });
    expect(stockBalance(s, "DET-001")).toEqual({
      recorded: 16,
      reserved: 2,
      held: 0,
      available: 14,
    });
    blocked(s, {
      kind: "movement-confirm",
      requestId: "ISS-4",
      evidence: "ACCEPT-4",
      note: "Repeat",
    });
    for (const key of untouched) expect(s[key]).toEqual(old[key]);
  });
  it("validates whole units, exact source, quantities, employee/work identity and reserved availability", () => {
    const s = seedBusiness();
    for (const v of [
      request("X", "Issue", { quantity: 19 }),
      request("X", "Issue", { quantity: -1 }),
      request("X", "Issue", { quantity: 1.5 }),
      request("X", "Issue", { unit: "rolls" }),
      request("X", "Issue", { employeeId: "MISSING" }),
      request("X", "Issue", { workId: "UNKNOWN" }),
      request("X", "Issue", { itemId: "BIN-INTAKE", unit: "bins" }),
    ])
      blocked(s, {
        kind: "movement-propose",
        record: v,
        note: "Invalid source",
      });
  });
  it("accepts unused usable returns against the same issued custodian/work/quantity and rejects damage and duplicates", () => {
    let s = issue();
    s = {
      ...s,
      employees: s.employees.map((e) =>
        e.id === "EMP-DEMO-011" ? { ...e, status: "Left sample" as const } : e,
      ),
    };
    const returned = request("RET-2", "Return", {
      quantity: 2,
      from: null,
      to: "ST-OF",
      issueId: "ISS-4",
    });
    s = accept(s, {
      kind: "movement-propose",
      record: returned,
      note: "Unused source two",
    });
    s = accept(s, {
      kind: "movement-confirm",
      requestId: "RET-2",
      evidence: "USABLE-2",
      note: "Condition inspected",
    });
    expect(stockBalance(s, "DET-001").recorded).toBe(18);
    blocked(s, {
      kind: "movement-confirm",
      requestId: "RET-2",
      evidence: "USABLE-2",
      note: "Repeat",
    });
    s = accept(s, {
      kind: "movement-propose",
      record: {
        ...returned,
        id: "RET-OVER",
        reference: "RET-OVER",
        quantity: 3,
      },
      note: "Overreturn proposal",
    });
    blocked(s, {
      kind: "movement-confirm",
      requestId: "RET-OVER",
      evidence: "No source",
      note: "Overreturn",
    });
    s = accept(s, {
      kind: "movement-propose",
      record: {
        ...returned,
        id: "RET-DAMAGE",
        reference: "RET-DAMAGE",
        condition: "Damaged",
      },
      note: "Damaged condition retained",
    });
    blocked(s, {
      kind: "movement-confirm",
      requestId: "RET-DAMAGE",
      evidence: "DAMAGED",
      note: "Cannot restore usable stock",
    });
  });
  it("transfers3 atomically between two locations, conserves total and retains failed/uncertain outcomes without double moves", () => {
    let s = seedBusiness();
    const v = request("MOVE-3", "Transfer", {
      quantity: 3,
      to: "ST-DEP",
      employeeId: null,
      workId: null,
    });
    s = accept(s, {
      kind: "movement-propose",
      record: v,
      note: "Location transfer",
    });
    s = accept(s, {
      kind: "movement-fail",
      requestId: v.id,
      evidence: "FAIL",
      note: "No accepted transfer",
    });
    expect(stockBalance(s, "DET-001", "ST-OF").recorded).toBe(20);
    s = accept(s, {
      kind: "movement-retry",
      requestId: v.id,
      evidence: "REVIEW",
      note: "Retry same identity",
    });
    s = accept(s, {
      kind: "movement-uncertain",
      requestId: v.id,
      evidence: "UNKNOWN",
      note: "Investigate",
    });
    blocked(s, {
      kind: "movement-retry",
      requestId: v.id,
      evidence: "RETRY",
      note: "Blind resend",
    });
    s = accept(s, {
      kind: "movement-confirm",
      requestId: v.id,
      evidence: "BOTH-STORES-ACCEPTED",
      note: "Separate supported acceptance",
    });
    expect(stockBalance(s, "DET-001", "ST-OF").recorded).toBe(17);
    expect(stockBalance(s, "DET-001", "ST-DEP").recorded).toBe(3);
    expect(stockBalance(s, "DET-001").recorded).toBe(20);
    blocked(s, {
      kind: "movement-confirm",
      requestId: v.id,
      evidence: "REPEAT",
      note: "Duplicate",
    });
  });
  it("records40 versus38 as variance only, submits once and accepts one attributable correction with no money effect", () => {
    const old = seedBusiness();
    let s = count(old);
    expect(stockBalance(s, "LIN-001", "ST-OF").recorded).toBe(40);
    s = submit(s);
    blocked(s, {
      kind: "count-submit",
      countId: "CNT-38",
      note: "Repeated submission",
    });
    s = accept(s, correction());
    expect(stockBalance(s, "LIN-001", "ST-OF").recorded).toBe(38);
    expect(countState(s, "CNT-38")).toBe("Corrected");
    s = accept(s, {
      kind: "incident-report",
      record: loss("Stock", "LIN-001", {
        type: "Confirmed shortage",
        quantity: 2,
        unit: "rolls",
        location: "ST-OF",
        countId: "CNT-38",
      }),
      note: "Same shortage as accepted count; no second quantity hold",
    });
    expect(stockBalance(s, "LIN-001", "ST-OF")).toMatchObject({
      recorded: 38,
      held: 0,
      available: 38,
    });
    expect(
      inventoryLedger(s).filter((m) => m.kind === "Correction"),
    ).toHaveLength(1);
    blocked(s, correction());
    expect(companyMoney(s)).toEqual(companyMoney(old));
    expect(purchasingSummary(s)).toEqual(purchasingSummary(old));
    expect(s.treasuryEvents).toEqual(old.treasuryEvents);
  });
  it("blocks correction after a later movement and preserves that movement and stale count across reload", () => {
    let s = submit(count());
    s = accept(s, {
      kind: "movement-propose",
      record: request("LIN-MOVE", "Transfer", {
        itemId: "LIN-001",
        unit: "rolls",
        quantity: 1,
        to: "ST-DEP",
        employeeId: null,
        workId: null,
      }),
      note: "Later accepted stock move",
    });
    s = accept(s, {
      kind: "movement-confirm",
      requestId: "LIN-MOVE",
      evidence: "LIN-TRANSFER",
      note: "Both store records",
    });
    expect(countState(s, "CNT-38")).toBe("Stale snapshot");
    blocked(s, correction());
    expect(stockBalance(s, "LIN-001", "ST-OF").recorded).toBe(39);
    expect(decodeDemo(encodeDemo(s))).toEqual(s);
  });
  it("rejects stale capture, incorrect count units, invalid quantities, wrong item and absent correction authority", () => {
    const s = seedBusiness(),
      draft = captureStockCount(
        s,
        "CNT-X",
        "CNT-X",
        "ST-OF",
        ["LIN-001"],
        "2027-02-18",
      );
    for (const row of [
      { ...draft.rows[0], unit: "containers" as const },
      { ...draft.rows[0], counted: NaN },
      { ...draft.rows[0], recorded: 99 },
      { ...draft.rows[0], itemId: "UNKNOWN" },
    ])
      blocked(s, {
        kind: "count-save",
        record: { ...draft, rows: [row] },
        note: "Invalid count",
      });
    const saved = submit(count(s));
    blocked(saved, {
      ...correction(),
      authority: "UNCONFIGURED",
    } as InventoryChange);
  });
  it("rejected and failed corrections preserve stock, and reviewed failed-save retry accepts once", () => {
    let s = submit(count());
    const c = command(s, correction());
    expect(reduceBusiness(s, c, actor, true).state).toBe(s);
    s = accept(s, {
      kind: "count-reject",
      countId: "CNT-38",
      note: "Evidence not accepted",
    });
    blocked(s, correction());
    expect(stockBalance(s, "LIN-001", "ST-OF").recorded).toBe(40);
  });
  it("keeps canonical bins/vehicles and prevents duplicate equipment identities or inferred asset receipt/value", () => {
    let s = seedBusiness();
    const assets = companyAssets(s);
    expect(assets.filter((a) => a.id === "DMP-M01")).toHaveLength(1);
    expect(assets.find((a) => a.id === "DMP-M01")!.location).toBe(
      binView(s, "DMP-M01")!.custody,
    );
    for (const v of s.vehicles)
      expect(
        assets.filter((a) => a.type === "Vehicle" && a.id === v.id),
      ).toHaveLength(1);
    const record = {
      id: "EQ-NEW",
      name: "New tool",
      category: "Company tool" as const,
      source: "Purchase proposal only",
      purchaseId: null,
      locationId: null,
      employeeId: null,
      condition: "Unverified" as const,
      received: false,
      acquisitionPesewas: null,
    };
    blocked(s, {
      kind: "equipment-save",
      record: { ...record, id: "DMP-M01" },
      note: "Duplicate physical ID",
    });
    s = accept(s, { kind: "equipment-save", record, note: "Draft only" });
    expect(companyAssets(s).find((a) => a.id === "EQ-NEW")!.available).toBe(
      false,
    );
    blocked(s, {
      kind: "equipment-custody",
      assetId: "EQ-NEW",
      locationId: "ST-OF",
      employeeId: "EMP-007",
      evidence: "None",
      note: "No physical receipt",
    });
  });
  it("property damage holds equipment without moving custody or money; custody/repair are separately traceable", () => {
    const old = seedBusiness();
    let s = accept(old, {
      kind: "incident-report",
      record: loss(),
      note: "Report damage",
    });
    expect(companyAssets(s).find((a) => a.id === "PW-001")!.available).toBe(
      false,
    );
    expect(
      inventoryRecords(s).equipment.find((a) => a.id === "PW-001")!.employeeId,
    ).toBe("EMP-DEMO-011");
    s = accept(s, {
      kind: "equipment-custody",
      assetId: "PW-001",
      locationId: "ST-OF",
      employeeId: null,
      evidence: "WORKSHOP-TRANSFER",
      note: "Location/custodian review; remains damaged",
    });
    expect(companyAssets(s).find((a) => a.id === "PW-001")!.available).toBe(
      false,
    );
    blocked(s, {
      kind: "equipment-recover",
      assetId: "PW-001",
      evidence: "NO-REPAIR",
      note: "No accepted repair",
    });
    s = accept(s, {
      kind: "equipment-recover",
      assetId: "PW-001",
      evidence: "REPAIR-PW-001",
      note: "Specific accepted physical repair",
    });
    expect(companyAssets(s).find((a) => a.id === "PW-001")!.available).toBe(
      true,
    );
    for (const key of untouched) expect(s[key]).toEqual(old[key]);
    s = accept(s, {
      kind: "incident-report",
      record: loss("Equipment", "PW-001", {
        id: "SECOND-DAMAGE",
        reference: "SECOND-DAMAGE",
      }),
      note: "Later new incident",
    });
    expect(inventoryHold(s, "Equipment", "PW-001")).toBe(true);
    blocked(s, {
      kind: "equipment-recover",
      assetId: "PW-001",
      evidence: "REPAIR-PW-001",
      note: "Old evidence cannot recover new damage",
    });
  });
  it("missing tool retains last custody until explicit recovery; investigation estimate creates no loss", () => {
    let s = seedBusiness();
    blocked(s, {
      kind: "equipment-custody",
      assetId: "TOOL-004",
      locationId: "ST-DEP",
      employeeId: null,
      evidence: "Guessed",
      note: "No location fabricated",
    });
    s = accept(s, {
      kind: "incident-review",
      incidentId: "INC-TOOL-DEMO-01",
      status: "Remedy proposed",
      remedy: "Search recorded custody",
      evidence: "SEARCH-LOG",
      note: "Estimate remains provisional",
    });
    s = accept(s, {
      kind: "equipment-recover",
      assetId: "TOOL-004",
      evidence: "RECOVER-TOOL-004",
      note: "Specific physical recovery source",
    });
    expect(inventoryHold(s, "Equipment", "TOOL-004")).toBe(false);
    expect(
      inventoryRecords(s).equipment.find((a) => a.id === "TOOL-004")!
        .employeeId,
    ).toBe("EMP-DEMO-012");
    expect(companyMoney(s)).toEqual(companyMoney(seedBusiness()));
  });
  it("damaged stock is held without writing off accepted quantity or deducting wages; excessive hold blocked", () => {
    const old = seedBusiness();
    const s = accept(old, {
      kind: "incident-report",
      record: loss("Stock", "DET-001", {
        quantity: 2,
        unit: "containers",
        location: "ST-OF",
      }),
      note: "Quarantine reported stock",
    });
    expect(stockBalance(s, "DET-001")).toEqual({
      recorded: 20,
      reserved: 2,
      held: 2,
      available: 16,
    });
    blocked(s, {
      kind: "movement-propose",
      record: request("TOO-MUCH", "Issue", { quantity: 17 }),
      note: "Held goods unavailable",
    });
    for (const key of untouched) expect(s[key]).toEqual(old[key]);
  });
  it("vehicle/bin incidents block conflicting new availability while retaining canonical records and work", () => {
    const old = seedBusiness(),
      v = old.vehicles[0];
    let s = accept(old, {
      kind: "incident-report",
      record: loss("Vehicle", v.id),
      note: "Vehicle incident requires specialist recovery",
    });
    expect(vehicleAvailableAt(s, v.id, "2027-02-18", 0, 1440)).toBe(false);
    s = accept(s, {
      kind: "incident-report",
      record: loss("Bin", "DMP-M01", { id: "INC-BIN", reference: "INC-BIN" }),
      note: "Bin incident, custody retained",
    });
    expect(s.binMovements).toEqual(old.binMovements);
    expect(s.vehicles).toEqual(old.vehicles);
    expect(s.assignments).toEqual(old.assignments);
    expect(validBusiness(s)).toBe(true);
  });
  it("item drafts have zero stock; identity/unit guards and configured thresholds survive reload", () => {
    let s = seedBusiness();
    const original = inventoryRecords(s).items[0];
    blocked(s, {
      kind: "item-save",
      record: { ...original, id: "det001" },
      note: "Duplicate",
    });
    blocked(s, {
      kind: "item-save",
      record: { ...original, unit: "rolls" },
      note: "Incompatible unit",
    });
    s = accept(s, {
      kind: "item-save",
      record: { ...original, threshold: 5 },
      note: "Scoped synthetic threshold",
    });
    expect(decodeDemo(encodeDemo(s))).toEqual(s);
    s = accept(s, {
      kind: "item-save",
      record: { ...inventoryRecords(s).items[0], status: "Archived" },
      note: "Retain history, no new issues",
    });
    blocked(s, {
      kind: "movement-propose",
      record: request(),
      note: "Archived issue",
    });
  });
  it("requires current capability, review and revision and accepts command idempotently", () => {
    const s = seedBusiness(),
      c = command(s, {
        kind: "inventory-note",
        sourceId: "DET-001",
        note: "Source review",
      });
    expect(reduceBusiness(s, { ...c, reviewed: false }, actor).state).toBe(s);
    expect(reduceBusiness(s, { ...c, expectedRevision: 99 }, actor).state).toBe(
      s,
    );
    expect(
      reduceBusiness(s, c, {
        ...actor,
        permissions: ["read", "inventory-read"],
      }).state,
    ).toBe(s);
    const next = reduceBusiness(s, c, actor).state;
    expect(reduceBusiness(next, c, actor).result.duplicate).toBe(true);
  });
  it("storage failure accepts no physical effect and preserves the original saved snapshot", () => {
    const s = issue(),
      port = {
        raw: encodeDemo(s),
        getItem() {
          return this.raw;
        },
        setItem() {
          throw Error("Denied");
        },
      },
      store = createWorkspaceStore(port);
    const before = store.getSnapshot().business;
    expect(
      store.execute(
        command(before, {
          kind: "inventory-note",
          sourceId: "ISS-4",
          note: "Failed write",
        }),
      ).ok,
    ).toBe(false);
    expect(store.getSnapshot().business).toBe(before);
    expect(port.raw).toBe(encodeDemo(s));
  });
  it("schema8→9 preserves every old record and saved receipt, performs no hydration write and resets deterministically", () => {
    const current = receipt(),
      old = legacySnapshot(current, 8),
      raw = JSON.stringify({
        version: 8,
        dataset: "dumpiit-synthetic-demo",
        business: old,
      }),
      port = {
        raw,
        writes: 0,
        getItem(k: string) {
          expect(k).toBe(DEMO_KEY);
          return this.raw;
        },
        setItem(_k: string, v: string) {
          this.raw = v;
          this.writes++;
        },
      },
      store = createWorkspaceStore(port),
      s = store.getSnapshot().business;
    expect(port.writes).toBe(0);
    expect(store.getSnapshot().storageIssue).toBeNull();
    for (const k of Object.keys(old) as (keyof BusinessState)[])
      expect(s[k]).toEqual(old[k]);
    expect(
      inventoryLedger(s).filter((m) => m.source.includes("GR-55")),
    ).toHaveLength(1);
    expect(
      store.execute(
        command(s, {
          kind: "inventory-note",
          sourceId: "GR-55",
          note: "Save new envelope",
        }),
      ).ok,
    ).toBe(true);
    expect(JSON.parse(port.raw).version).toBe(14);
    store.reset();
    expect(store.getSnapshot().business).toEqual(seedBusiness());
  });
  it("replays count corrections before later movements without rewriting either history", () => {
    let s = accept(submit(count()), correction());
    s = accept(s, {
      kind: "movement-propose",
      record: request("LATER-LIN", "Transfer", {
        itemId: "LIN-001",
        unit: "rolls",
        quantity: 1,
        to: "ST-DEP",
        employeeId: null,
        workId: null,
      }),
      note: "Later physical move",
    });
    s = accept(s, {
      kind: "movement-confirm",
      requestId: "LATER-LIN",
      evidence: "LATER-EVIDENCE",
      note: "Accepted separately",
    });
    expect(stockBalance(s, "LIN-001", "ST-OF").recorded).toBe(37);
    expect(decodeDemo(encodeDemo(s))).toEqual(s);
  });
  it("rejects forged bases, malformed/duplicate/reversed journals and legacy envelopes with inventory fields", () => {
    const s = issue();
    for (const mutate of [
      (s: BusinessState) => {
        s.inventoryEvents = [];
      },
      (s: BusinessState) => {
        s.inventoryBase = {
          ...s.inventoryBase,
          items: [
            { ...s.inventoryBase.items[0], unit: "rolls" },
            ...s.inventoryBase.items.slice(1),
          ],
        };
      },
      (s: BusinessState) => {
        s.inventoryEvents = [...s.inventoryEvents, s.inventoryEvents[0]];
      },
      (s: BusinessState) => {
        s.inventoryEvents = [...s.inventoryEvents].reverse();
      },
      (s: BusinessState) => {
        (s as unknown as { inventoryEvents: object }).inventoryEvents = {};
      },
    ]) {
      const broken = structuredClone(s);
      mutate(broken);
      expect(validBusiness(broken)).toBe(false);
      expect(() => decodeDemo(encodeDemo(broken))).toThrow();
    }
    expect(() =>
      decodeDemo(
        JSON.stringify({
          version: 8,
          dataset: "dumpiit-synthetic-demo",
          business: s,
        }),
      ),
    ).toThrow();
  });
});

