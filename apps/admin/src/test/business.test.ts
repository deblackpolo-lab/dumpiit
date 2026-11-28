import { describe, it, expect } from "vitest";
import {
  reduceBusiness,
  projectBookings,
  assignmentProblems,
  operationalIssues,
  dailySummary,
  type BusinessState,
  type Command,
  type Actor,
  type Progress,
} from "@dumpiit/domain";
import { seedBusiness } from "../data/seed";
import { dashboard } from "../data/selectors";
import { createWorkspaceStore } from "../data/store";
const actor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: ["read", "dispatch", "progress", "investigate", "close"],
};
let serial = 0;
const meta = (s: BusinessState) => ({
  id: `TEST-${++serial}`,
  time: "2027-02-15T10:41:00Z",
  expectedRevision: s.revision,
});
const assign = (s: BusinessState, ids = ["COL-B01-03"]): Command => ({
  ...meta(s),
  type: "assign",
  bookingIds: ids,
  driverId: "DRV-007",
  vehicleId: "GA-2418-24",
});
function accept(s: BusinessState, c: Command) {
  const value = reduceBusiness(s, c, actor);
  expect(value.result.ok, value.result.message).toBe(true);
  return value.state;
}
function advance(s: BusinessState, phase: Progress["phase"]) {
  return accept(s, {
    ...meta(s),
    type: "progress",
    bookingId: "COL-B01-03",
    phase,
    note: "Sample physical work",
    wasteEmptied: true,
    originalTaken: true,
  });
}
describe("shared business commands", () => {
  it("projects coherent booking, customer, payment and physical records", () => {
    const s = seedBusiness();
    const records = projectBookings(s);
    expect(dashboard(records, s).received).toBe(8200);
    expect(
      s.payments.filter((p) => p.matchedReceipt).map((p) => p.bookingId),
    ).toEqual(["COL-B01-03", "COL-B01-04", "PAY-B01-06"]);
    expect(records.find((b) => b.id === "COL-M5-01")?.paidPesewas).toBeNull();
    expect(dailySummary(s, "2027-02-15")).toMatchObject({
      scheduled: 5,
      completed: 2,
      unfinished: 3,
      returns: 2,
      temporary: 1,
    });
  });
  it("assigns internally once and leaves accepted price, payment and collection untouched", () => {
    const seed = seedBusiness();
    const cmd = assign(seed);
    const s = accept(seed, cmd);
    const b = projectBookings(s).find((b) => b.id === "COL-B01-03")!;
    expect(b.assignment).toEqual({
      driver: "Yaw Owusu",
      vehicle: "GA-2418-24",
    });
    expect(b.collection).toBe("Not started");
    expect(b.booking).toBe("Confirmed");
    expect(b.paidPesewas).toBe(4200);
    expect(s.payments).toBe(seed.payments);
    expect(s.bins).toBe(seed.bins);
    const repeated = reduceBusiness(s, cmd, actor);
    expect(repeated.result.duplicate).toBe(true);
    expect(repeated.state).toBe(s);
    expect(
      projectBookings(s)
        .find((b) => b.id === "COL-B01-03")
        ?.history.at(-1)?.event,
    ).toContain("Internal assignment");
  });
  it.each(["Pending", "Unpaid"] as const)(
    "rejects %s payment even when a stale booking label is Confirmed",
    (status) => {
      const seed = seedBusiness();
      const s = {
        ...seed,
        payments: seed.payments.map((p) =>
          p.bookingId === "COL-B01-03" ? { ...p, status } : p,
        ),
      };
      const r = reduceBusiness(s, assign(s), actor);
      expect(r.result.ok).toBe(false);
      expect(r.state.assignments).toBe(s.assignments);
      expect(r.state.bookings).toBe(s.bookings);
    },
  );
  it("rejects the late-paid unresolved capacity booking without confirming service", () => {
    const s = seedBusiness();
    const r = reduceBusiness(s, assign(s, ["PAY-B01-06"]), actor);
    expect(r.result.ok).toBe(false);
    expect(r.state.bookings).toBe(s.bookings);
    expect(
      projectBookings(r.state).find((b) => b.id === "PAY-B01-06"),
    ).toMatchObject({
      booking: "Needs resolution",
      collection: "Not confirmed",
      assignment: null,
      paidPesewas: 2000,
    });
    expect(r.state.attempts.at(-1)?.outcome).toBe("Rejected");
  });
  it("blocks duplicate and conflicting driver/vehicle commitments", () => {
    let s = seedBusiness();
    s = accept(s, assign(s));
    const duplicate = reduceBusiness(s, assign(s), actor);
    expect(duplicate.result.ok).toBe(false);
    const conflict = reduceBusiness(s, assign(s, ["COL-B01-05"]), actor);
    expect(conflict.result.message).toContain("Driver conflict");
    expect(conflict.result.message).toContain("Vehicle conflict");
    expect(conflict.state.assignments).toHaveLength(3);
  });
  it("allows the two explicitly compatible jobs to share one reviewed group", () => {
    const seed = seedBusiness();
    const s = accept(seed, assign(seed, ["COL-B01-03", "COL-B01-05"]));
    expect(s.assignments.at(-1)?.bookingIds).toHaveLength(2);
    expect(dailySummary(s, "2027-02-15").unassigned).toBe(0);
    expect(s.progress).toBe(seed.progress);
  });
  it("rejects revoked drivers, foreign/unavailable vehicles and changed load snapshots", () => {
    const seed = seedBusiness();
    for (const s of [
      {
        ...seed,
        drivers: seed.drivers.map((d) => ({ ...d, authorised: false })),
      },
      {
        ...seed,
        vehicles: seed.vehicles.map((v) => ({ ...v, companyOwned: false })),
      },
      {
        ...seed,
        vehicles: seed.vehicles.map((v) => ({ ...v, available: false })),
      },
      {
        ...seed,
        bookings: seed.bookings.map((b) =>
          b.id === "COL-B01-03" ? { ...b, configuration: "3 large" } : b,
        ),
      },
    ])
      expect(
        assignmentProblems(s, {
          bookingIds: ["COL-B01-03"],
          driverId: "DRV-007",
          vehicleId: "GA-2418-24",
        }),
      ).not.toHaveLength(0);
  });
  it("does not assume a missing or different booked window", () => {
    const seed = seedBusiness();
    const s = {
      ...seed,
      bookings: seed.bookings.map((b) =>
        b.id === "COL-B01-03" ? { ...b, window: "Time unresolved" } : b,
      ),
    };
    expect(reduceBusiness(s, assign(s), actor).result.ok).toBe(false);
  });
  it("rechecks revision and permissions at confirmation including idempotent repeats", () => {
    const seed = seedBusiness();
    const cmd = assign(seed);
    const s = accept(seed, cmd);
    expect(
      reduceBusiness(s, assign(seed, ["COL-B01-05"]), actor).result.message,
    ).toContain("changed after review");
    expect(reduceBusiness(s, cmd, { ...actor, active: false }).result.ok).toBe(
      false,
    );
    expect(
      reduceBusiness(seed, assign(seed), { ...actor, permissions: ["read"] })
        .state,
    ).toBe(seed);
  });
  it("retains records after a save failure and accepts a reviewed retry once", () => {
    const seed = seedBusiness();
    const cmd = assign(seed);
    const fail = reduceBusiness(seed, cmd, actor, true);
    expect(fail.result.ok).toBe(false);
    expect(fail.state.bookings).toBe(seed.bookings);
    expect(fail.state.assignments).toBe(seed.assignments);
    const retry = accept(fail.state, {
      ...cmd,
      expectedRevision: fail.state.revision,
    });
    expect(retry.assignments).toHaveLength(3);
    expect(retry.attempts.map((a) => a.outcome)).toEqual([
      "Failed",
      "Accepted",
    ]);
  });
  it("requires actual work stages and keeps washing, original return and temporary outcomes separate", () => {
    let s = seedBusiness();
    s = accept(s, assign(s));
    const skipped = reduceBusiness(
      s,
      {
        ...meta(s),
        type: "progress",
        bookingId: "COL-B01-03",
        phase: "Completed",
        note: "",
        wasteEmptied: true,
        originalTaken: true,
      },
      actor,
    );
    expect(skipped.result.ok).toBe(false);
    for (const phase of ["En route", "Arrived", "Waste emptied"] as const)
      s = advance(s, phase);
    expect(
      reduceBusiness(
        s,
        {
          ...meta(s),
          type: "progress",
          bookingId: "COL-B01-03",
          phase: "Completed",
          note: "",
          wasteEmptied: true,
          originalTaken: false,
        },
        actor,
      ).result.ok,
    ).toBe(false);
    s = advance(s, "Completed");
    expect(projectBookings(s).find((b) => b.id === "COL-B01-03")).toMatchObject(
      { collection: "Completed", media: expect.stringContaining("mock") },
    );
    expect(s.bins.find((b) => b.binId === "DMP-M04")).toMatchObject({
      washing: "Bin taken",
      originalReturned: false,
    });
    expect(s.bins.find((b) => b.binId === "DMP-M01")).toMatchObject({
      originalReturned: false,
      temporaryRetrieved: false,
      includedRubbishHandled: false,
    });
    expect(dailySummary(s, "2027-02-15")).toMatchObject({
      completed: 3,
      returns: 3,
      temporary: 1,
    });
    expect(
      reduceBusiness(
        s,
        {
          ...meta(s),
          type: "progress",
          bookingId: "COL-B01-03",
          phase: "Completed",
          note: "",
          wasteEmptied: true,
          originalTaken: true,
        },
        actor,
      ).result.ok,
    ).toBe(false);
  });
  it("records an investigation without resolving its payment/capacity or physical source", () => {
    const seed = seedBusiness();
    const issue = operationalIssues(seed).find(
      (i) => i.category === "Payment / capacity",
    )!;
    const s = accept(seed, {
      ...meta(seed),
      type: "investigate",
      issueId: issue.id,
      owner: "Office operations",
      nextAction: "Review configured capacity",
      note: "No service promise or refund made",
    });
    expect(s.bookings).toBe(seed.bookings);
    expect(s.payments).toBe(seed.payments);
    expect(s.bins).toBe(seed.bins);
    expect(
      operationalIssues(s).find((i) => i.id === issue.id)?.state,
    ).toContain("Under review");
    expect(
      projectBookings(s)
        .find((b) => b.id === "PAY-B01-06")
        ?.history.at(-1)?.event,
    ).toContain("Investigation");
  });
  it("requires current source and complete investigation fields", () => {
    const s = seedBusiness();
    expect(
      reduceBusiness(
        s,
        {
          ...meta(s),
          type: "investigate",
          issueId: "missing",
          owner: "",
          nextAction: "",
          note: "",
        },
        actor,
      ).result.ok,
    ).toBe(false);
  });
  it("records handover with outstanding and unsynced work, without erasing or completing anything", () => {
    const seed = { ...seedBusiness(), pendingSync: 2 };
    const cmd: Command = {
      ...meta(seed),
      type: "handover",
      date: "2027-02-15",
      note: "Keep original returns and sync review open",
      reviewed: true,
    };
    expect(reduceBusiness(seed, { ...cmd, note: "" }, actor).result.ok).toBe(
      false,
    );
    expect(
      reduceBusiness(seed, { ...cmd, reviewed: false }, actor).result.ok,
    ).toBe(false);
    const s = accept(seed, cmd);
    expect(s.bookings).toBe(seed.bookings);
    expect(s.progress).toBe(seed.progress);
    expect(s.bins).toBe(seed.bins);
    expect(s.pendingSync).toBe(2);
    expect(s.handovers[0].snapshot).toMatchObject({
      unfinished: 3,
      returns: 2,
      temporary: 1,
      pendingSync: 2,
    });
    expect(reduceBusiness(s, cmd, actor).state.handovers).toHaveLength(1);
  });
  it("serialises store actions and denies a stale UI handler after session expiry", () => {
    const store = createWorkspaceStore();
    const seed = store.getSnapshot().business;
    const cmd = assign(seed);
    expect(store.execute(cmd).ok).toBe(true);
    expect(store.execute(cmd).duplicate).toBe(true);
    store.update({ session: "expired" });
    expect(
      store.execute(assign(store.getSnapshot().business, ["COL-B01-05"])).ok,
    ).toBe(false);
    expect(store.getSnapshot().business.assignments).toHaveLength(3);
  });
});

