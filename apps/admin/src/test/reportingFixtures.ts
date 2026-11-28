import { seedBusiness } from "../data/seed";
import {
  reduceBusiness,
  fuelFingerprint,
  fuelReceiptFingerprint,
  captureFuelCount,
  type Actor,
  type BusinessState,
  type Command,
  type FuelRequest,
} from "@dumpiit/domain";
export const reportActor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: [
    "read",
    "report-read",
    "report-export",
    "report-adjust",
    "report-approve",
    "finance-read",
    "refund-approve",
    "refund-process",
    "payroll-read",
    "payroll-write",
    "payroll-pay",
    "money-read",
    "money-write",
    "inventory-read",
    "fuel-read",
    "fuel-write",
    "fuel-confirm",
    "fuel-adjust",
    "purchasing-write",
    "purchasing-approve",
  ],
};
let sequence = 0;
export function fixtureAction(
  s: BusinessState,
  c:
    | Omit<
        Extract<Command, { type: "purchasing" }>,
        "id" | "expectedRevision" | "time"
      >
    | Omit<
        Extract<Command, { type: "finance" }>,
        "id" | "expectedRevision" | "time"
      >
    | Omit<
        Extract<Command, { type: "fuel" }>,
        "id" | "expectedRevision" | "time"
      >
    | Omit<
        Extract<Command, { type: "treasury" }>,
        "id" | "expectedRevision" | "time"
      >
    | Omit<
        Extract<Command, { type: "reporting" }>,
        "id" | "expectedRevision" | "time"
      >,
): BusinessState {
  const result = reduceBusiness(
    s,
    {
      ...c,
      id: "REPORT-FIXTURE-" + ++sequence,
      expectedRevision: s.revision,
      time: "2027-02-19T10:40:00Z",
    } as Command,
    reportActor,
  );
  if (!result.result.ok) throw new Error(result.result.message);
  return result.state;
}
export function reportingFixture() {
  let s = seedBusiness();
  for (const change of [
    {
      kind: "refund-approve",
      refundId: "RF-DEMO-01",
      authorityId: "APR-DEMO-07",
      amountPesewas: 700,
      note: "B07 specific retained refund case",
    },
    {
      kind: "refund-process",
      refundId: "RF-DEMO-01",
      note: "Mock process, no money returned",
    },
    {
      kind: "refund-confirm",
      refundId: "RF-DEMO-01",
      evidenceId: "CONFIRM-RF-DEMO-01",
      note: "Separate retained confirmation",
    },
  ] as const)
    s = fixtureAction(s, { type: "finance", reviewed: true, change });
  for (const change of [
    {
      kind: "period-approve",
      periodId: "SAL-FEB-DEMO-01",
      note: "Specific B09 source case",
    },
    {
      kind: "salary-process",
      paymentId: "SALPAY-YAW-500",
      note: "Process original instruction",
    },
    {
      kind: "salary-confirm",
      paymentId: "SALPAY-YAW-500",
      evidence: "CONFIRM-YAW-500",
      note: "Confirmed existing500 obligation settlement",
    },
    {
      kind: "transfer-process",
      transferId: "TRF-MOMO-BANK-500",
      note: "Paired transfer, not a sale",
    },
    {
      kind: "transfer-confirm",
      transferId: "TRF-MOMO-BANK-500",
      evidence: "CONFIRM-TRANSFER-500",
      note: "Confirmed paired transfer",
    },
  ] as const)
    s = fixtureAction(s, { type: "treasury", reviewed: true, change });
  s = fixtureAction(s, {
    type: "fuel",
    reviewed: true,
    change: {
      kind: "study-start",
      note: "Explicit isolated B11 source setup for reporting checks",
    },
  });
  const receive: FuelRequest = {
    id: "REPORT-FR-60",
    kind: "Receipt",
    productId: "DIESEL",
    unit: "L",
    millilitres: 60000,
    rejectedML: 0,
    from: null,
    to: "FC-DEMO-01",
    orderId: "PO-FUEL-B11-DEMO-01",
    lineId: "FUEL-B11-60",
    goodsReceiptId: null,
    vehicleId: null,
    employeeId: "EMP-DEMO-011",
    driverId: null,
    date: "2027-02-19",
    evidence: "REPORT-MEASURED-60",
    fingerprint: fuelReceiptFingerprint(
      s,
      "PO-FUEL-B11-DEMO-01",
      "FUEL-B11-60",
      "FC-DEMO-01",
    ),
    testCompatibility: false,
    issueId: null,
  };
  s = fixtureAction(s, {
    type: "fuel",
    reviewed: true,
    change: {
      kind: "request-propose",
      record: receive,
      note: "Measured fuel source",
    },
  });
  s = fixtureAction(s, {
    type: "fuel",
    reviewed: true,
    change: {
      kind: "request-confirm",
      requestId: receive.id,
      evidence: "REPORT-CONFIRM-60",
      note: "Accepted physical receipt, not cost",
    },
  });
  for (const [id, quantity, vehicleId, employeeId, driverId] of [
    ["REPORT-FI-12", 12000, "FUEL-TEST-A", "EMP-007", "DRV-007"],
    ["REPORT-FI-8", 8000, "FUEL-TEST-B", "EMP-008", "DRV-008"],
  ] as const) {
    const issue: FuelRequest = {
      ...receive,
      id,
      kind: "Issue",
      millilitres: quantity,
      from: "FC-DEMO-01",
      to: null,
      orderId: null,
      lineId: null,
      vehicleId,
      employeeId,
      driverId,
      evidence: "PHYSICAL-" + id,
      fingerprint: fuelFingerprint(s, "FC-DEMO-01"),
      testCompatibility: true,
    };
    s = fixtureAction(s, {
      type: "fuel",
      reviewed: true,
      change: {
        kind: "request-propose",
        record: issue,
        note: "Synthetic physical issue, not consumption",
      },
    });
    s = fixtureAction(s, {
      type: "fuel",
      reviewed: true,
      change: {
        kind: "request-confirm",
        requestId: id,
        evidence: "CONFIRM-" + id,
        note: "Separate measured handover",
      },
    });
  }
  const count = {
    ...captureFuelCount(s, "FC-DEMO-01", "REPORT-FCOUNT-38", "2027-02-19"),
    measuredML: 38000,
    evidence: "REPORT-COUNT-EVIDENCE",
  };
  s = fixtureAction(s, {
    type: "fuel",
    reviewed: true,
    change: {
      kind: "count-save",
      record: count,
      note: "Investigate40/38 difference, no financial loss",
    },
  });
  return fixtureAction(s, {
    type: "fuel",
    reviewed: true,
    change: {
      kind: "count-submit",
      countId: count.id,
      note: "Unresolved physical variance",
    },
  });
}
