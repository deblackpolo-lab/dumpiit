import { describe, it, expect } from "vitest";
import {
  reduceBusiness,
  binView,
  binPosition,
  returnOutcome,
  custodyProjection,
  dailySummary,
  operationalIssues,
  assignmentProblems,
  activeReturnPlan,
  returnPlanProblems,
  type Actor,
  type BusinessState,
  type Command,
  type BinChange,
  type MovementKind,
  type PhysicalBin,
} from "@dumpiit/domain";
import { seedBusiness } from "../data/seed";
import {
  validBusiness,
  decodeDemo,
  encodeDemo,
  type StoragePort,
} from "../data/persistence";
import { createWorkspaceStore } from "../data/store";
import { legacySnapshot } from "./legacy";
const actor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: [
    "read",
    "custody",
    "wash",
    "bin-register",
    "bin-plan",
    "dispatch",
    "progress",
  ],
};
let serial = 0;
const meta = (s: BusinessState) => ({
  id: `BINTEST-${++serial}`,
  time: "2027-02-15T10:41:00Z",
  expectedRevision: s.revision,
});
const cmd = (s: BusinessState, change: BinChange): Command => ({
  ...meta(s),
  type: "bin",
  reviewed: true,
  change,
});
function accept(s: BusinessState, c: Command) {
  const r = reduceBusiness(s, c, actor);
  expect(r.result.ok, r.result.message).toBe(true);
  expect(validBusiness(r.state)).toBe(true);
  return r.state;
}
const move = (
  binId: string,
  movement: Exclude<
    MovementKind,
    "Imported baseline" | "Registered" | "Original taken"
  >,
  extra: Partial<Extract<BinChange, { kind: "bin-move" }>> = {},
): Extract<BinChange, { kind: "bin-move" }> => ({
  kind: "bin-move",
  binId,
  expectedId: binId,
  quantity: 1,
  movement,
  note: "Synthetic actual action accepted with exact identity",
  confirmed: true,
  condition: "Serviceable",
  rubbishHandled: false,
  ...extra,
});
function perform(
  s: BusinessState,
  binId: string,
  movement: Parameters<typeof move>[1],
  extra: Parameters<typeof move>[2] = {},
) {
  return accept(s, cmd(s, move(binId, movement, extra)));
}
function amaReturned(s = seedBusiness()) {
  s = perform(s, "DMP-M01", "Depot released");
  return perform(s, "DMP-M01", "Original handed back");
}
const asset: PhysicalBin = {
  id: "DMP-DEMO-NEW",
  size: "Medium",
  purpose: "Original",
  companyOwned: true,
  category: "Sample company bin",
  notes: "",
};
describe("A28–A33 canonical physical custody", () => {
  it("imports one baseline per known physical identity, preserving accepted DMP-M04/Adjoa and not inventing an Esi physical ID", () => {
    const s = seedBusiness();
    expect(validBusiness(s)).toBe(true);
    expect(new Set(s.physicalBins.map((a) => a.id)).size).toBe(
      s.physicalBins.length,
    );
    expect(s.binMovements).toHaveLength(s.physicalBins.length);
    expect(binPosition(s, "DMP-M04")).toMatchObject({
      customerId: "CUS-B01-3",
      stage: "With customer",
    });
    expect(
      s.physicalBins.some((a) => a.id === "Recorded source original"),
    ).toBe(false);
    expect(binView(s, "DMP-M01")?.custody).toContain("depot");
    expect(binView(s, "TMP-M01")?.custody).toBe("With Ama Mensah");
  });
  it("registration creates an unallocated company asset, duplicate IDs fail and descriptive edits do not rewrite custody", () => {
    const s = seedBusiness(),
      c: BinChange = {
        kind: "bin-profile",
        record: asset,
        creating: true,
        condition: "Serviceable",
        reason: "Synthetic asset registration",
      };
    const n = accept(s, cmd(s, c));
    expect(binView(n, asset.id)).toMatchObject({
      available: true,
      customerId: null,
      companyOwned: true,
    });
    expect(n.bookings).toEqual(s.bookings);
    expect(reduceBusiness(n, cmd(n, c), actor).result.message).toContain(
      "already registered",
    );
    const edited = accept(
      n,
      cmd(n, {
        ...c,
        creating: false,
        record: { ...asset, notes: "New descriptive note" },
      }),
    );
    expect(edited.binMovements).toEqual(n.binMovements);
    expect(
      reduceBusiness(
        edited,
        cmd(edited, {
          ...c,
          creating: false,
          record: { ...asset, size: "Large" },
        }),
        actor,
      ).result.ok,
    ).toBe(false);
  });
  it("unknown condition and existing reservation prevent duplicate allocation; reservation leaves the bin physically at depot", () => {
    let s = seedBusiness();
    s = accept(
      s,
      cmd(s, {
        kind: "bin-profile",
        record: asset,
        creating: true,
        condition: "Unknown",
        reason: "New asset, inspection pending",
      }),
    );
    expect(
      reduceBusiness(
        s,
        cmd(s, move(asset.id, "Reserved", { customerId: "CUS-AMA" })),
        actor,
      ).result.ok,
    ).toBe(false);
    s = perform(s, asset.id, "Condition observed");
    s = perform(s, asset.id, "Reserved", { customerId: "CUS-AMA" });
    expect(binView(s, asset.id)).toMatchObject({
      place: "Depot",
      stage: "Reserved",
      customerId: "CUS-AMA",
      available: false,
    });
    expect(
      reduceBusiness(
        s,
        cmd(s, move(asset.id, "Reserved", { customerId: "CUS-MENSAH" })),
        actor,
      ).result.ok,
    ).toBe(false);
    expect(binView(s, "TMP-M02")?.available).toBe(false);
  });
  it("customer-held original cannot wash before actual accepted collection, intake and start", () => {
    let s = seedBusiness();
    for (const movement of [
      "Depot intake",
      "Washing started",
      "Washing completed",
    ] as const)
      expect(
        reduceBusiness(s, cmd(s, move("DMP-M04", movement)), actor).result.ok,
      ).toBe(false);
    s = accept(s, {
      ...meta(s),
      type: "assign",
      bookingIds: ["COL-B01-03"],
      driverId: "DRV-007",
      vehicleId: "GA-2418-24",
    });
    for (const phase of [
      "En route",
      "Arrived",
      "Waste emptied",
      "Completed",
    ] as const)
      s = accept(s, {
        ...meta(s),
        type: "progress",
        bookingId: "COL-B01-03",
        phase,
        note: "Actual sample pickup checklist",
        wasteEmptied: true,
        originalTaken: true,
      });
    expect(binPosition(s, "DMP-M04")).toMatchObject({
      place: "Driver",
      stage: "Taken",
      holderId: "DRV-007",
    });
    s = perform(s, "DMP-M04", "Depot intake");
    s = perform(s, "DMP-M04", "Washing started");
    s = perform(s, "DMP-M04", "Washing completed");
    expect(binPosition(s, "DMP-M04")?.stage).toBe("Washed");
    s = perform(s, "DMP-M04", "Inspection accepted");
    expect(binView(s, "DMP-M04")).toMatchObject({
      place: "Depot",
      stage: "Ready",
    });
    expect(s.bins.find((b) => b.binId === "DMP-M04")?.originalReturned).toBe(
      false,
    );
    expect(
      s.bookings
        .find((b) => b.id === "COL-B01-03")
        ?.charges.reduce((n, x) => n + x.pesewas, 0),
    ).toBe(4200);
  });
  it("washing completion, inspection and original return are independent and duplicate completions fail", () => {
    const seed = seedBusiness(),
      washed = perform(seed, "DMP-M02", "Washing completed");
    expect(binPosition(washed, "DMP-M02")?.stage).toBe("Washed");
    expect(
      reduceBusiness(
        washed,
        cmd(washed, move("DMP-M02", "Depot released")),
        actor,
      ).result.ok,
    ).toBe(false);
    expect(
      reduceBusiness(
        washed,
        cmd(washed, move("DMP-M02", "Washing completed")),
        actor,
      ).result.ok,
    ).toBe(false);
    const ready = perform(washed, "DMP-M02", "Inspection accepted");
    expect(
      ready.bins.find((b) => b.binId === "DMP-M02")?.originalReturned,
    ).toBe(false);
    expect(ready.payments).toEqual(seed.payments);
  });
  it("depot release changes only company carrier custody, never customer handover or temporary outcome", () => {
    const s = seedBusiness(),
      n = perform(s, "DMP-M01", "Depot released");
    expect(binPosition(n, "DMP-M01")).toMatchObject({
      place: "Driver",
      stage: "Released",
      holderId: "DRV-007",
      carrierVehicleId: "GA-2418-24",
    });
    expect(n.bins.find((b) => b.id === "RET-FEB-02")?.originalReturned).toBe(
      false,
    );
    expect(binPosition(n, "TMP-M01")).toEqual(binPosition(s, "TMP-M01"));
    expect(custodyProjection(n, "CUS-AMA")[0].originalLocation).toContain(
      "customer handover owed",
    );
  });
  it("Ama accepted original return is canonical everywhere and temporary/rubbish work remains independent", () => {
    const seed = seedBusiness(),
      s = amaReturned(seed),
      b = s.bins.find((b) => b.id === "RET-FEB-02")!;
    expect(binView(s, "DMP-M01")?.custody).toBe("With Ama Mensah");
    expect(custodyProjection(s, "CUS-AMA")[0].originalLocation).toBe(
      "With Ama Mensah",
    );
    expect(returnOutcome(s, b)).toMatchObject({
      returned: true,
      retrieved: false,
      rubbish: false,
      status: "Partial · work remains",
    });
    expect(dailySummary(s, "2027-02-15")).toMatchObject({
      returns: 1,
      temporary: 1,
    });
    expect(s.payments).toEqual(seed.payments);
    expect(s.entitlementEvents).toEqual(seed.entitlementEvents);
    expect(
      s.binMovements.filter((e) => e.kind === "Original handed back"),
    ).toHaveLength(1);
  });
  it("temporary collection, included rubbish and depot intake are separate; reuse cannot reopen the old obligation", () => {
    let s = amaReturned();
    const seed = s;
    s = perform(s, "TMP-M01", "Temporary collected");
    expect(binView(s, "TMP-M01")).toMatchObject({
      place: "Driver",
      stage: "Retrieved",
      available: false,
      rubbishHandled: false,
    });
    expect(
      returnOutcome(
        s,
        s.bins.find((b) => b.id === "RET-FEB-02")!,
      ).status,
    ).toContain("Partial");
    expect(
      reduceBusiness(
        s,
        cmd(s, move("TMP-M01", "Temporary depot intake")),
        actor,
      ).result.ok,
    ).toBe(false);
    s = perform(s, "TMP-M01", "Included rubbish handled");
    s = perform(s, "TMP-M01", "Temporary depot intake");
    expect(binView(s, "TMP-M01")).toMatchObject({
      available: true,
      place: "Depot",
      customerId: null,
    });
    s = perform(s, "TMP-M01", "Reserved", { customerId: "CUS-MENSAH" });
    expect(
      returnOutcome(
        s,
        s.bins.find((b) => b.id === "RET-FEB-02")!,
      ),
    ).toMatchObject({
      retrieved: true,
      rubbish: true,
      status: "Customer handovers complete",
    });
    expect(s.bookings).toEqual(seed.bookings);
    expect(s.payments).toEqual(seed.payments);
    expect(s.entitlements).toEqual(seed.entitlements);
  });
  it("retrieval may explicitly record included rubbish as its own accepted event in the same reviewed action", () => {
    const s = perform(amaReturned(), "TMP-M01", "Temporary collected", {
      rubbishHandled: true,
    });
    expect(s.binMovements.slice(-2).map((e) => e.kind)).toEqual([
      "Temporary collected",
      "Included rubbish handled",
    ]);
    expect(
      returnOutcome(
        s,
        s.bins.find((b) => b.id === "RET-FEB-02")!,
      ).status,
    ).toBe("Customer handovers complete");
    expect(binView(s, "TMP-M01")?.available).toBe(false);
  });
  it("wrong identity, wrong quantity, missing physical confirmation and repeated commands never duplicate movements", () => {
    let s = seedBusiness();
    for (const extra of [
      { expectedId: "DMP-M02" },
      { quantity: 2 },
      { confirmed: false },
    ])
      expect(
        reduceBusiness(
          s,
          cmd(s, move("DMP-M01", "Depot released", extra)),
          actor,
        ).result.ok,
      ).toBe(false);
    const c = cmd(s, move("DMP-M01", "Depot released"));
    s = accept(s, c);
    const repeat = reduceBusiness(s, c, actor);
    expect(repeat.result.duplicate).toBe(true);
    expect(repeat.state.binMovements).toEqual(s.binMovements);
    expect(
      reduceBusiness(s, cmd(s, move("DMP-M01", "Depot released")), actor).result
        .ok,
    ).toBe(false);
    expect(
      reduceBusiness(
        seedBusiness(),
        cmd(seedBusiness(), move("DMP-M01", "Original handed back")),
        actor,
      ).result.ok,
    ).toBe(false);
  });
  it("failed/pending observations and reviewed recovery retain actual physical custody and expose Attention", () => {
    const seed = seedBusiness(),
      released = perform(seed, "DMP-M01", "Depot released");
    let s = accept(
      released,
      cmd(released, {
        kind: "bin-attempt",
        binId: "DMP-M01",
        outcome: "Failed",
        note: "Customer inaccessible; no handover occurred",
      }),
    );
    expect(s.binMovements).toEqual(released.binMovements);
    expect(binPosition(s, "DMP-M01")?.stage).toBe("Released");
    expect(operationalIssues(s).some((i) => i.id.startsWith("PHYSICAL-"))).toBe(
      true,
    );
    s = accept(
      s,
      cmd(s, {
        kind: "bin-attempt",
        binId: "DMP-M01",
        outcome: "Pending",
        note: "Unverified physical observation",
      }),
    );
    expect(dailySummary(s, "2027-02-15").pendingSync).toBe(1);
    const a = s.binAttempts[1];
    s = accept(
      s,
      cmd(s, {
        kind: "bin-recover",
        attemptId: a.id,
        note: "Reviewed as unconfirmed; custody unchanged",
      }),
    );
    expect(binPosition(s, "DMP-M01")?.stage).toBe("Released");
    expect(dailySummary(s, "2027-02-15").pendingSync).toBe(0);
  });
  it("condition inspection blocks readiness without fabricating custody, damages or customer charges", () => {
    const seed = seedBusiness(),
      s = perform(seed, "DMP-M01", "Condition observed", {
        condition: "Damaged",
      });
    expect(binView(s, "DMP-M01")).toMatchObject({
      stage: "Blocked",
      condition: "Damaged",
      place: "Depot",
    });
    expect(
      operationalIssues(s).some(
        (i) =>
          i.sourceId === "DMP-M01" &&
          i.state === "Physical condition unresolved",
      ),
    ).toBe(true);
    expect(
      reduceBusiness(s, cmd(s, move("DMP-M01", "Depot released")), actor).result
        .ok,
    ).toBe(false);
    expect(s.payments).toEqual(seed.payments);
  });
  it("proposal retains accepted appointment; known assignment/vehicle conflicts and unknown compatibility block confirmation", () => {
    const s = seedBusiness(),
      proposal: Extract<BinChange, { kind: "return-proposal" }> = {
        kind: "return-proposal",
        record: {
          id: "PLAN-TEST",
          obligationId: "RET-FEB-02",
          date: "2027-02-15",
          start: 540,
          end: 720,
          driverId: "DRV-008",
          vehicleId: "GA-2418-24",
          status: "Proposal",
          reason: "Attempt known active driver conflict",
        },
      };
    let n = accept(s, cmd(s, proposal));
    expect(activeReturnPlan(n, "RET-FEB-02")?.id).toBe(
      "PLAN-IMPORTED-RET-FEB-02",
    );
    expect(
      reduceBusiness(
        n,
        cmd(n, { kind: "return-confirm", planId: "PLAN-TEST" }),
        actor,
      ).result.message,
    ).toContain("conflict");
    const other = {
      ...proposal,
      record: {
        ...proposal.record,
        id: "PLAN-KOFI",
        obligationId: "WASH-KOFI",
        driverId: "DRV-007",
      },
    };
    n = accept(n, cmd(n, other));
    expect(
      reduceBusiness(
        n,
        cmd(n, { kind: "return-confirm", planId: "PLAN-KOFI" }),
        actor,
      ).result.message,
    ).toContain("compatibility is unresolved");
    expect(n.assignments).toEqual(s.assignments);
    expect(n.bookings).toEqual(s.bookings);
  });
  it("eligible future return confirmation reserves physical work and blocks later conflicting collection dispatch", () => {
    const seed = seedBusiness(),
      proposal: BinChange = {
        kind: "return-proposal",
        record: {
          id: "PLAN-16",
          obligationId: "RET-FEB-02",
          date: "2027-02-16",
          start: 540,
          end: 720,
          driverId: "DRV-007",
          vehicleId: "GA-2418-24",
          status: "Proposal",
          reason: "Reviewed synthetic return fixture",
        },
      };
    let s = accept(seed, cmd(seed, proposal));
    s = accept(s, cmd(s, { kind: "return-confirm", planId: "PLAN-16" }));
    expect(s.bins.find((b) => b.id === "RET-FEB-02")?.returnDate).toBe(
      "2027-02-16",
    );
    expect(binPosition(s, "DMP-M01")?.place).toBe("Depot");
    const dated = {
      ...s,
      bookings: s.bookings.map((b) =>
        b.id === "COL-B01-03" ? { ...b, date: "2027-02-16" } : b,
      ),
    };
    expect(
      assignmentProblems(dated, {
        bookingIds: ["COL-B01-03"],
        driverId: "DRV-007",
        vehicleId: "GA-2418-24",
      }).join(" "),
    ).toContain("Return-task assignment conflict");
    expect(s.payments).toEqual(seed.payments);
  });
  it("partial temporary work retains resource conflicts, while a superseded appointment releases its old slot", () => {
    let s = seedBusiness();
    const plan = (id: string, date: string): BinChange => ({
      kind: "return-proposal",
      record: {
        id,
        date,
        obligationId: "RET-FEB-02",
        start: 540,
        end: 720,
        driverId: "DRV-007",
        vehicleId: "GA-2418-24",
        status: "Proposal",
        reason: "Reviewed synthetic rescheduling",
      },
    });
    s = accept(s, cmd(s, plan("PLAN-16", "2027-02-16")));
    s = accept(s, cmd(s, { kind: "return-confirm", planId: "PLAN-16" }));
    s = amaReturned(s);
    const check = (date: string) =>
      assignmentProblems(
        {
          ...s,
          bookings: s.bookings.map((b) =>
            b.id === "COL-B01-03" ? { ...b, date } : b,
          ),
        },
        {
          bookingIds: ["COL-B01-03"],
          driverId: "DRV-007",
          vehicleId: "GA-2418-24",
        },
      ).join(" ");
    expect(check("2027-02-16")).toContain("Return-task assignment conflict");
    expect(
      returnPlanProblems(s, {
        id: "OTHER",
        obligationId: "WASH-KOFI",
        date: "2027-02-16",
        start: 540,
        end: 720,
        driverId: "DRV-007",
        vehicleId: "GA-2418-24",
        status: "Proposal",
        reason: "Partial-task conflict",
      }).join(" "),
    ).toContain("Return-task conflict: RET-FEB-02");
    s = accept(s, cmd(s, plan("PLAN-19", "2027-02-19")));
    s = accept(s, cmd(s, { kind: "return-confirm", planId: "PLAN-19" }));
    expect(check("2027-02-16")).not.toContain(
      "Return-task assignment conflict",
    );
    expect(check("2027-02-19")).toContain("Return-task assignment conflict");
    expect(
      s.returnPlans.filter((p) => p.status === "Confirmed sample"),
    ).toHaveLength(2);
    s = perform(s, "TMP-M01", "Temporary collected", { rubbishHandled: true });
    expect(check("2027-02-19")).not.toContain(
      "Return-task assignment conflict",
    );
  });
  it("legacy custody commands use the same carrier guards and unallocated stock cannot enter a washing service", () => {
    const seed = seedBusiness(),
      s = { ...seed, returnPlans: [] };
    expect(
      reduceBusiness(
        s,
        {
          ...meta(s),
          type: "people",
          reviewed: true,
          change: {
            kind: "custody",
            obligationId: "RET-FEB-02",
            stage: "Temporary retrieved",
            rubbishHandled: true,
            note: "Legacy path attempt",
          },
        },
        actor,
      ).result.message,
    ).toContain("carrier/vehicle context");
    expect(
      reduceBusiness(
        seed,
        cmd(seed, move("DMP-DEMO-03", "Inspection accepted")),
        actor,
      ).result.message,
    ).toContain("service obligation");
  });
  it("confirming an older saved proposal makes it current without losing a newer proposal's accepted history", () => {
    let s = seedBusiness();
    for (const [id, date] of [
      ["OLDER-19", "2027-02-19"],
      ["NEWER-16", "2027-02-16"],
    ]) {
      s = accept(
        s,
        cmd(s, {
          kind: "return-proposal",
          record: {
            id,
            date,
            obligationId: "RET-FEB-02",
            start: 540,
            end: 720,
            driverId: "DRV-007",
            vehicleId: "GA-2418-24",
            status: "Proposal",
            reason: "Saved proposal for explicit confirmation",
          },
        }),
      );
    }
    s = accept(s, cmd(s, { kind: "return-confirm", planId: "NEWER-16" }));
    s = accept(s, cmd(s, { kind: "return-confirm", planId: "OLDER-19" }));
    expect(activeReturnPlan(s, "RET-FEB-02")).toMatchObject({
      id: "OLDER-19",
      date: "2027-02-19",
    });
    expect(s.bins.find((b) => b.id === "RET-FEB-02")?.returnDate).toBe(
      "2027-02-19",
    );
    expect(
      s.returnPlans.filter((p) => p.status === "Confirmed sample"),
    ).toHaveLength(2);
    expect(activeReturnPlan(decodeDemo(encodeDemo(s)), "RET-FEB-02")?.id).toBe(
      "OLDER-19",
    );
  });
  it("current capabilities, stale review and save failure are rechecked before accepting custody", () => {
    const s = seedBusiness(),
      c = cmd(s, move("DMP-M01", "Depot released"));
    expect(
      reduceBusiness(s, c, { ...actor, permissions: ["read"] }).result.ok,
    ).toBe(false);
    expect(
      reduceBusiness(s, { ...c, expectedRevision: 1 }, actor).result.ok,
    ).toBe(false);
    expect(reduceBusiness(s, c, actor, true).state.binMovements).toEqual(
      s.binMovements,
    );
    expect(
      reduceBusiness(s, { ...c, reviewed: false } as Command, actor).result.ok,
    ).toBe(false);
  });
  it("schema4 migration preserves prior return/payment/pricing/history data, never writes or duplicates baselines during hydration, then saves schema6 and resets", () => {
    const current = amaReturned(),
      old = legacySnapshot(current, 4);
    let raw = JSON.stringify({
        version: 4,
        dataset: "dumpiit-synthetic-demo",
        business: old,
      }),
      writes = 0;
    const before = raw,
      storage: StoragePort = {
        getItem: () => raw,
        setItem: (_k, v) => {
          raw = v;
          writes++;
        },
      },
      store = createWorkspaceStore(storage),
      m = store.getSnapshot().business;
    expect(store.getSnapshot().storageIssue).toBeNull();
    expect(raw).toBe(before);
    expect(writes).toBe(0);
    for (const key of [
      "bins",
      "custodyEvents",
      "payments",
      "bookings",
      "assignments",
      "persons",
      "employees",
      "vehicles",
      "subscriptions",
      "periods",
      "entitlements",
      "pricingVersions",
      "maintenance",
    ] as const)
      expect(m[key]).toEqual(old[key]);
    expect(binView(m, "DMP-M01")?.custody).toBe("With Ama Mensah");
    expect(
      createWorkspaceStore(storage).getSnapshot().business.binMovements,
    ).toEqual(m.binMovements);
    expect(
      store.execute(
        cmd(m, {
          kind: "bin-attempt",
          binId: "TMP-M01",
          outcome: "Pending",
          note: "Review observation",
        }),
      ).ok,
    ).toBe(true);
    expect(JSON.parse(raw).version).toBe(14);
    expect(store.reset().ok).toBe(true);
    expect(decodeDemo(raw)).toEqual(seedBusiness());
  });
  it("corrupt movement order, wrong holder, duplicate events/assets and stale custody projections cannot hydrate", () => {
    const s = seedBusiness(),
      first = s.binMovements.find((e) => e.binId === "DMP-M01")!,
      illegal = {
        ...first,
        id: "ILLEGAL",
        kind: "Original handed back" as const,
        after: {
          ...first.after,
          place: "Customer" as const,
          holderId: "CUS-AMA",
          stage: "Returned" as const,
        },
      };
    for (const bad of [
      { ...s, binMovements: [...s.binMovements, illegal] },
      {
        ...s,
        returnPlans: s.returnPlans.map((p) =>
          p.obligationId === "RET-FEB-02" ? { ...p, date: "2027-02-16" } : p,
        ),
      },
      { ...s, physicalBins: [...s.physicalBins, s.physicalBins[0]] },
      { ...s, binMovements: [...s.binMovements, s.binMovements[0]] },
      {
        ...s,
        bins: s.bins.map((b) =>
          b.id === "RET-FEB-02" ? { ...b, originalReturned: true } : b,
        ),
      },
      {
        ...s,
        physicalBins: s.physicalBins.filter((a) => a.id !== "DMP-M01"),
        binMovements: s.binMovements.filter((e) => e.binId !== "DMP-M01"),
      },
    ])
      expect(() => decodeDemo(encodeDemo(bad))).toThrow();
  });
});

