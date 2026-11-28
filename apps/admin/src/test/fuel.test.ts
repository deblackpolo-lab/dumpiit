import { describe, it, expect } from "vitest";
import { seedBusiness } from "../data/seed";
import { legacySnapshot } from "./legacy";
import {
  validBusiness,
  decodeDemo,
  encodeDemo,
  DEMO_KEY,
} from "../data/persistence";
import { createWorkspaceStore } from "../data/store";
import {
  reduceBusiness,
  parseLitres,
  litres,
  fuelBalance,
  fuelRecords,
  fuelLedger,
  fuelFingerprint,
  fuelReceiptFingerprint,
  captureFuelCount,
  fuelCountState,
  projectPurchasing,
  purchaseQuantities,
  payable,
  moneySources,
  companyMoney,
  stockBalance,
  binView,
  FUEL_STUDY_ORDER,
  FUEL_STUDY_INVOICE,
  FUEL_STUDY_PAYMENT,
  type BusinessState,
  type FuelChange,
  type FuelRequest,
  type FuelCount,
  type Actor,
  type Command,
} from "@dumpiit/domain";
const actor: Actor = {
  id: "fuel@example.test",
  active: true,
  permissions: [
    "read",
    "fuel-read",
    "fuel-write",
    "fuel-confirm",
    "fuel-adjust",
    "finance-read",
    "purchasing-write",
    "purchasing-approve",
    "fleet",
    "inventory-write",
    "inventory-read",
  ],
};
let next = 0;
const command = (
  s: BusinessState,
  change: FuelChange,
): Extract<Command, { type: "fuel" }> => ({
  type: "fuel",
  id: "FUEL-TEST-CMD-" + ++next,
  time: "2027-02-19T10:00:00Z",
  expectedRevision: s.revision,
  reviewed: true,
  change,
});
function accept(s: BusinessState, c: FuelChange) {
  const out = reduceBusiness(s, command(s, c), actor);
  expect(out.result.ok, out.result.message).toBe(true);
  expect(
    validBusiness(out.state),
    "valid complete business after " + c.kind,
  ).toBe(true);
  expect(decodeDemo(encodeDemo(out.state))).toEqual(out.state);
  return out.state;
}
function block(s: BusinessState, c: FuelChange) {
  const out = reduceBusiness(s, command(s, c), actor);
  expect(out.result.ok, out.result.message).toBe(false);
  expect(out.state).toBe(s);
  return out;
}
const study = () =>
  accept(seedBusiness(), {
    kind: "study-start",
    note: "Explicit isolated B11 source study",
  });
function receipt(
  s: BusinessState,
  id = "FR-60",
  extra: Partial<FuelRequest> = {},
): FuelRequest {
  return {
    id,
    kind: "Receipt",
    productId: "DIESEL",
    unit: "L",
    millilitres: 60000,
    rejectedML: 0,
    from: null,
    to: "FC-DEMO-01",
    orderId: FUEL_STUDY_ORDER,
    lineId: "FUEL-B11-60",
    goodsReceiptId: null,
    vehicleId: null,
    employeeId: "EMP-DEMO-011",
    driverId: null,
    date: "2027-02-19",
    evidence: "DELIVERY-" + id,
    fingerprint: fuelReceiptFingerprint(
      s,
      FUEL_STUDY_ORDER,
      "FUEL-B11-60",
      "FC-DEMO-01",
    ),
    testCompatibility: false,
    issueId: null,
    ...extra,
  };
}
function issue(
  s: BusinessState,
  id = "FI-12",
  extra: Partial<FuelRequest> = {},
): FuelRequest {
  return {
    id,
    kind: "Issue",
    productId: "DIESEL",
    unit: "L",
    millilitres: 12000,
    rejectedML: 0,
    from: "FC-DEMO-01",
    to: null,
    orderId: null,
    lineId: null,
    goodsReceiptId: null,
    vehicleId: "FUEL-TEST-A",
    employeeId: "EMP-007",
    driverId: "DRV-007",
    date: "2027-02-19",
    evidence: "ISSUED-" + id,
    fingerprint: fuelFingerprint(s, "FC-DEMO-01"),
    testCompatibility: true,
    issueId: null,
    ...extra,
  };
}
function propose(s: BusinessState, r: FuelRequest) {
  return accept(s, {
    kind: "request-propose",
    record: r,
    note: "Measured physical source prepared, not completed",
  });
}
function confirm(s: BusinessState, id: string) {
  return accept(s, {
    kind: "request-confirm",
    requestId: id,
    evidence: "CONFIRM-" + id,
    note: "Separate inspected physical outcome",
  });
}
function received() {
  let s = study();
  s = propose(s, receipt(s));
  return confirm(s, "FR-60");
}
function forty() {
  let s = received();
  s = confirm(propose(s, issue(s)), "FI-12");
  return confirm(
    propose(
      s,
      issue(s, "FI-8", {
        millilitres: 8000,
        vehicleId: "FUEL-TEST-B",
        employeeId: "EMP-008",
        driverId: "DRV-008",
      }),
    ),
    "FI-8",
  );
}
function count(s: BusinessState, id = "FC-38", extra: Partial<FuelCount> = {}) {
  const r = {
    ...captureFuelCount(s, "FC-DEMO-01", id, "2027-02-19"),
    measuredML: 38000,
    evidence: "MEASURED-" + id,
    ...extra,
  };
  s = accept(s, {
    kind: "count-save",
    record: r,
    note: "Investigate two-litre difference",
  });
  return accept(s, {
    kind: "count-submit",
    countId: id,
    note: "Submitted for source review",
  });
}
const correction = (id = "FC-38"): FuelChange => ({
  kind: "count-correct",
  countId: id,
  authority: "APP-FUEL-40-38",
  evidence: "FUEL-COUNT-40-38-EVIDENCE",
  note: "Specific B11 quantity correction, financial treatment unresolved",
});
describe("A56–A59 measured office fuel", () => {
  it("retains an independently rejected issue without stock or financial effects", () => {
    let s = received();
    const money = companyMoney(s);
    s = propose(s, issue(s, "REJECTED"));
    s = accept(s, {
      kind: "request-reject",
      requestId: "REJECTED",
      evidence: "REJECT-PHYSICAL",
      note: "Inspected request rejected; no physical fuel delivered",
    });
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(60000);
    block(s, {
      kind: "request-confirm",
      requestId: "REJECTED",
      evidence: "NO-REPLAY",
      note: "Rejected request cannot confirm",
    });
    expect(companyMoney(s)).toEqual(money);
  });
  it("keeps fractional receipt totals exact in the shared A45 projection", () => {
    let s = study();
    s = confirm(
      propose(s, receipt(s, "DECIMAL-1", { millilitres: 100 })),
      "DECIMAL-1",
    );
    s = confirm(
      propose(s, receipt(s, "DECIMAL-2", { millilitres: 200 })),
      "DECIMAL-2",
    );
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(300);
    expect(
      purchaseQuantities(s, FUEL_STUDY_ORDER, "FUEL-B11-60"),
    ).toMatchObject({ delivered: 0.3, accepted: 0.3, undelivered: 59.7 });
  });
  it("parses exactly to millilitres without rounding or gallon conversions", () => {
    for (const [input, value] of [
      ["0", 0],
      ["0.001", 1],
      ["12.125", 12125],
      ["60", 60000],
      ["38.010", 38010],
    ] as const)
      expect(parseLitres(input)).toBe(value);
    for (const input of [
      "",
      "-1",
      "1e3",
      "1.0001",
      "gallon",
      "1,5",
      "Infinity",
      "9007199254740991",
    ])
      expect(Number.isNaN(parseLitres(input))).toBe(true);
    expect(litres(12125)).toBe("12.125 L");
    expect(litres(-2000)).toBe("-2 L");
  });
  it("leaves openings and real fuel compatibility unknown until explicit isolated study", () => {
    const original = seedBusiness();
    expect(fuelBalance(original, "FC-DEMO-01").recordedML).toBe(null);
    expect(
      projectPurchasing(original).orders.some((o) => o.id === FUEL_STUDY_ORDER),
    ).toBe(false);
    const s = study();
    expect(s.vehicles.filter((v) => !v.id.startsWith("FUEL-TEST-"))).toEqual(
      original.vehicles,
    );
    expect(s.fuelReferences).toEqual(original.fuelReferences);
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(0);
    expect(s.vehicles.every((v) => !v.fuelVerified)).toBe(true);
    block(s, { kind: "study-start", note: "Duplicate source load" });
  });
  it("shares one900 invoice/300 payment/600 payable without treating payment as physical stock", () => {
    const s = study(),
      p = projectPurchasing(s);
    expect(p.orders.filter((o) => o.id === FUEL_STUDY_ORDER)).toHaveLength(1);
    expect(
      p.orders.find((o) => o.id === "PO-FUEL-DEMO-01")?.lines[0].quantity,
    ).toBe(40);
    expect(payable(s, FUEL_STUDY_INVOICE)).toMatchObject({
      amount: 90000,
      paid: 30000,
      outstanding: 60000,
    });
    const pay = moneySources(s).filter(
      (r) => r.sourceId === FUEL_STUDY_PAYMENT,
    );
    expect(pay).toHaveLength(1);
    expect(pay[0]).toMatchObject({
      accountId: "BANK-DEMO-A",
      amountPesewas: 30000,
      sign: -1,
    });
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(0);
    expect(p.expenses).toEqual(projectPurchasing(seedBusiness()).expenses);
  });
  it("accepts60 once through the identical A45 receipt source, independent of money", () => {
    let s = study();
    const cash = companyMoney(s),
      pay = payable(s, FUEL_STUDY_INVOICE);
    s = propose(s, receipt(s));
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(0);
    s = confirm(s, "FR-60");
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(60000);
    expect(
      projectPurchasing(s).receipts.filter((r) => r.id === "FR-60"),
    ).toHaveLength(1);
    expect(
      projectPurchasing(s).receipts.find((r) => r.id === "FR-60")?.lines[0],
    ).toEqual({
      lineId: "FUEL-B11-60",
      unit: "litres",
      delivered: 60,
      rejected: 0,
    });
    block(s, {
      kind: "request-confirm",
      requestId: "FR-60",
      evidence: "DUP",
      note: "Repeat receipt",
    });
    expect(companyMoney(s)).toEqual(cash);
    expect(payable(s, FUEL_STUDY_INVOICE)).toEqual(pay);
    block(s, {
      kind: "request-propose",
      record: receipt(s, "OTHER", { evidence: "DELIVERY-FR-60" }),
      note: "Duplicate source",
    });
  });
  it("records independent12/8 issues and40L while preserving canonical vehicle types and historical20L", () => {
    const s = forty();
    expect(fuelBalance(s, "FC-DEMO-01")).toMatchObject({
      recordedML: 40000,
      availableML: 40000,
      issuedML: 20000,
    });
    expect(
      fuelLedger(s)
        .filter((r) => r.kind === "Issue")
        .map((r) => [r.vehicleId, r.millilitres]),
    ).toEqual([
      ["FUEL-TEST-A", 12000],
      ["FUEL-TEST-B", 8000],
    ]);
    expect(s.vehicles.find((v) => v.id === "GA-2418-24")?.fuelType).toBe(null);
    expect(s.fuelReferences).toEqual(seedBusiness().fuelReferences);
    block(s, {
      kind: "request-confirm",
      requestId: "FI-12",
      evidence: "AGAIN",
      note: "Repeat first issue",
    });
  });
  it("blocks unknown, wrong type, invalid identity, unavailable vehicle, wrong employee and unit", () => {
    const s = received();
    for (const extra of [
      { testCompatibility: false },
      { productId: "PETROL" },
      { vehicleId: "missing" },
      { vehicleId: "GA-3260-24" },
      { driverId: "DRV-008" },
      { employeeId: "EMP-DEMO-011" },
      { unit: "gallons" as "L" },
      { from: "FC-UNCONFIGURED" },
      { from: "FC-DEMO-02" },
      { millilitres: 0 },
      { millilitres: -1 },
      { millilitres: 1.2 },
      { millilitres: 61000 },
    ])
      block(s, {
        kind: "request-propose",
        record: issue(s, "INVALID", extra),
        note: "Invalid movement",
      });
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(60000);
  });
  it("retains pending/failed/rejected/uncertain quantities and disallows blind uncertain retry", () => {
    let s = received();
    s = propose(s, issue(s));
    expect(fuelBalance(s, "FC-DEMO-01")).toMatchObject({
      recordedML: 60000,
      pendingML: 12000,
      availableML: 60000,
    });
    s = accept(s, {
      kind: "request-fail",
      requestId: "FI-12",
      evidence: "FAILED",
      note: "No physical issue",
    });
    block(s, {
      kind: "request-confirm",
      requestId: "FI-12",
      evidence: "WRONG",
      note: "Failed cannot confirm",
    });
    s = accept(s, {
      kind: "request-retry",
      requestId: "FI-12",
      evidence: "RETRY",
      note: "Failure resolved",
    });
    s = accept(s, {
      kind: "request-uncertain",
      requestId: "FI-12",
      evidence: "UNKNOWN",
      note: "Investigate physical result",
    });
    block(s, {
      kind: "request-retry",
      requestId: "FI-12",
      evidence: "BLIND",
      note: "No blind retry",
    });
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(60000);
    s = confirm(s, "FI-12");
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(48000);
  });
  it("rechecks stale issue balance after another accepted movement and rejects source evidence reuse", () => {
    let s = received();
    s = propose(s, issue(s, "FIRST"));
    s = confirm(
      propose(s, issue(s, "SECOND", { millilitres: 1000 })),
      "SECOND",
    );
    block(s, {
      kind: "request-confirm",
      requestId: "FIRST",
      evidence: "STALE",
      note: "Old source review",
    });
    block(s, {
      kind: "request-propose",
      record: issue(s, "COPY", { evidence: "ISSUED-SECOND" }),
      note: "Same evidence twice",
    });
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(59000);
  });
  it("supports exact fractional partial delivery/rejection, with no assumed gallon measurement", () => {
    let s = study();
    s = confirm(
      propose(
        s,
        receipt(s, "FR-PART", { millilitres: 30125, rejectedML: 125 }),
      ),
      "FR-PART",
    );
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(30000);
    expect(
      projectPurchasing(s).receipts.find((r) => r.id === "FR-PART")?.lines[0],
    ).toMatchObject({ delivered: 30.125, rejected: 0.125 });
    s = confirm(
      propose(s, receipt(s, "FR-REST", { millilitres: 29875 })),
      "FR-REST",
    );
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(59875);
    block(s, {
      kind: "request-propose",
      record: receipt(s, "OVER", { millilitres: 1000 }),
      note: "Overreceipt blocked",
    });
  });
  it("associates an existing accepted A45 receipt without producing another goods receipt", () => {
    let s = study();
    const c: Command = {
      type: "purchasing",
      id: "A45-FUEL",
      time: "2027-02-19T09:00:00Z",
      expectedRevision: s.revision,
      reviewed: true,
      change: {
        kind: "goods-receive",
        record: {
          id: "A45-EXISTING-60",
          orderId: FUEL_STUDY_ORDER,
          supplierId: "SUP-DEMO-04",
          evidenceRef: "A45-DELIVERY",
          inspection: "Measured Diesel accepted",
          lines: [
            {
              lineId: "FUEL-B11-60",
              unit: "litres",
              delivered: 60,
              rejected: 0,
            },
          ],
        },
        note: "A45 receiving",
      },
    };
    const out = reduceBusiness(s, c, actor);
    expect(out.result.ok, out.result.message).toBe(true);
    s = out.state;
    expect(validBusiness(s)).toBe(true);
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(0);
    s = confirm(
      propose(
        s,
        receipt(s, "MAP", {
          goodsReceiptId: "A45-EXISTING-60",
          evidence: "A45-DELIVERY",
        }),
      ),
      "MAP",
    );
    expect(
      projectPurchasing(s).receipts.filter(
        (r) => r.orderId === FUEL_STUDY_ORDER,
      ),
    ).toHaveLength(1);
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(60000);
    block(s, {
      kind: "request-propose",
      record: receipt(s, "MAP2", {
        goodsReceiptId: "A45-EXISTING-60",
        evidence: "OTHER-MAP",
      }),
      note: "No duplicate receipt mapping",
    });
  });
  it("conserves a linked container transfer with integer decimal litres and independent return", () => {
    let s = forty();
    s = confirm(
      propose(
        s,
        issue(s, "TRANSFER", {
          kind: "Transfer",
          millilitres: 5125,
          to: "FC-DEMO-02",
          vehicleId: null,
          driverId: null,
          employeeId: "EMP-DEMO-011",
          testCompatibility: false,
        }),
      ),
      "TRANSFER",
    );
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(34875);
    expect(fuelBalance(s, "FC-DEMO-02").recordedML).toBe(5125);
    expect(fuelLedger(s).filter((r) => r.sourceId === "TRANSFER")).toHaveLength(
      1,
    );
    block(s, {
      kind: "request-confirm",
      requestId: "TRANSFER",
      evidence: "DUP",
      note: "No double transfer",
    });
    s = confirm(
      propose(
        s,
        issue(s, "RETURN", {
          kind: "Return",
          millilitres: 2000,
          from: null,
          to: "FC-DEMO-01",
          issueId: "FI-12",
          testCompatibility: false,
          evidence: "USABLE-RETURN",
          fingerprint: fuelFingerprint(s, "FC-DEMO-01"),
        }),
      ),
      "RETURN",
    );
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(36875);
    block(s, {
      kind: "request-propose",
      record: issue(s, "RETURN-OVER", {
        kind: "Return",
        millilitres: 11000,
        from: null,
        to: "FC-DEMO-01",
        issueId: "FI-12",
        testCompatibility: false,
        evidence: "USABLE-OVER",
      }),
      note: "Cannot exceed original usable issue",
    });
  });
  it("keeps40/38 discrepancy unadjusted until one specific accepted correction, with no financial loss", () => {
    let s = count(forty());
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(40000);
    expect(fuelCountState(s, "FC-38")).toBe("submit");
    const financial = {
      money: companyMoney(s),
      expenses: projectPurchasing(s).expenses,
      payroll: s.treasuryEvents,
    };
    s = accept(s, correction());
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(38000);
    expect(fuelLedger(s).filter((r) => r.kind === "Correction")).toHaveLength(
      1,
    );
    block(s, correction());
    expect({
      money: companyMoney(s),
      expenses: projectPurchasing(s).expenses,
      payroll: s.treasuryEvents,
    }).toEqual(financial);
  });
  it("detects stale count, including a later movement which eventually restores the same balance", () => {
    let s = count(forty());
    s = confirm(propose(s, issue(s, "LATER", { millilitres: 1000 })), "LATER");
    block(s, correction());
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(39000);
    s = confirm(
      propose(
        s,
        issue(s, "LATER-RETURN", {
          kind: "Return",
          millilitres: 1000,
          from: null,
          to: "FC-DEMO-01",
          issueId: "LATER",
          testCompatibility: false,
          evidence: "USABLE-LATER",
          fingerprint: fuelFingerprint(s, "FC-DEMO-01"),
        }),
      ),
      "LATER-RETURN",
    );
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(40000);
    block(s, correction());
  });
  it("protects count snapshot identity/unit/precision/authority, rejected and failed correction", () => {
    const s = forty();
    for (const extra of [
      { measuredML: NaN },
      { measuredML: 1.1 },
      { productId: "PETROL" },
      { containerId: "BAD" },
      { recordedML: 39000 },
      { fingerprint: "STALE" },
    ])
      block(s, {
        kind: "count-save",
        record: {
          ...captureFuelCount(s, "FC-DEMO-01", "INVALID", "2027-02-19"),
          measuredML: 38000,
          evidence: "EVIDENCE",
          ...extra,
        },
        note: "Bad count",
      });
    let saved = count(s);
    block(saved, { ...correction(), authority: "UNKNOWN" } as FuelChange);
    const failed = reduceBusiness(
      saved,
      command(saved, correction()),
      actor,
      true,
    );
    expect(failed.state).toBe(saved);
    saved = accept(saved, {
      kind: "count-reject",
      countId: "FC-38",
      note: "Rejected evidence",
    });
    block(saved, correction());
  });
  it("preserves inventory/bin/vehicle/pricing/finance records across physical fuel movements", () => {
    const before = seedBusiness(),
      s = forty();
    for (const key of [
      "customers",
      "bookings",
      "payments",
      "physicalBins",
      "binMovements",
      "inventoryEvents",
      "purchasingEvents",
      "treasuryEvents",
      "assignments",
      "subscriptions",
    ] as const)
      expect(s[key]).toEqual(before[key]);
    expect(stockBalance(s, "DET-001", "ST-OF")).toEqual(
      stockBalance(before, "DET-001", "ST-OF"),
    );
    expect(binView(s, "DMP-M01")).toEqual(binView(before, "DMP-M01"));
    expect(
      fuelRecords(s)
        .requests.filter((r) => r.kind === "Issue")
        .every((r) => r.testCompatibility),
    ).toBe(true);
  });
  it("requires active scoped read/write/confirm capabilities, reviewed revision and durable save", () => {
    const s = received(),
      c = command(s, {
        kind: "request-propose",
        record: issue(s),
        note: "Issue review",
      });
    for (const a of [
      { ...actor, active: false },
      { ...actor, permissions: ["fuel-read"] as Actor["permissions"] },
      { ...actor, permissions: ["fuel-write"] as Actor["permissions"] },
    ])
      expect(reduceBusiness(s, c, a).result.ok).toBe(false);
    expect(reduceBusiness(s, { ...c, reviewed: false }, actor).result.ok).toBe(
      false,
    );
    expect(
      reduceBusiness(s, { ...c, expectedRevision: 0 }, actor).result.ok,
    ).toBe(false);
    const port = {
      raw: encodeDemo(s),
      getItem() {
        return this.raw;
      },
      setItem() {
        throw new Error("Blocked storage");
      },
    };
    const store = createWorkspaceStore(port);
    expect(store.execute(c).ok).toBe(false);
    expect(store.getSnapshot().business).toEqual(s);
  });
  it("migrates schema9 without hydration writes, preserves old sources and resets deterministically", () => {
    const before = legacySnapshot(seedBusiness(), 9);
    let raw = JSON.stringify({
        version: 9,
        dataset: "dumpiit-synthetic-demo",
        business: before,
      }),
      writes = 0;
    const original = raw;
    const store = createWorkspaceStore({
      getItem: () => raw,
      setItem: (key, value) => {
        expect(key).toBe(DEMO_KEY);
        raw = value;
        writes++;
      },
    });
    expect(writes).toBe(0);
    expect(raw).toBe(original);
    const migrated = store.getSnapshot().business;
    expect(validBusiness(migrated)).toBe(true);
    for (const key of Object.keys(before))
      expect(migrated[key as keyof BusinessState]).toEqual(
        before[key as keyof BusinessState],
      );
    expect(migrated.fuelEvents).toEqual([]);
    expect(
      store.execute(
        command(migrated, { kind: "study-start", note: "Opt-in source study" }),
      ).ok,
    ).toBe(true);
    expect(JSON.parse(raw).version).toBe(14);
    expect(
      createWorkspaceStore({
        getItem: () => raw,
        setItem: () => {},
      }).getSnapshot().business,
    ).toEqual(store.getSnapshot().business);
    store.reset();
    expect(store.getSnapshot().business).toEqual(seedBusiness());
  });
  it("rejects altered baseline, erased/reordered/duplicate journal or unexpected legacy fuel without replacing raw data", () => {
    const s = forty();
    for (const alter of [
      (x: BusinessState) => {
        x.fuelBase = {
          ...x.fuelBase,
          containers: x.fuelBase.containers.map((c, i) =>
            i === 0 ? { ...c, openingML: 99000 } : c,
          ),
        };
      },
      (x: BusinessState) => {
        x.fuelEvents = [];
      },
      (x: BusinessState) => {
        x.fuelEvents = [...x.fuelEvents].reverse();
      },
      (x: BusinessState) => {
        x.fuelEvents = [...x.fuelEvents, x.fuelEvents[0]];
      },
    ]) {
      const copy = structuredClone(s);
      alter(copy);
      expect(validBusiness(copy)).toBe(false);
    }
    expect(() =>
      decodeDemo(
        JSON.stringify({
          version: 9,
          dataset: "dumpiit-synthetic-demo",
          business: seedBusiness(),
        }),
      ),
    ).toThrow();
  });
});

