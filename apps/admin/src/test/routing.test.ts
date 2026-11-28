import { describe, it, expect } from "vitest";
import {
  assignmentForBooking,
  currentAssignments,
  routeKey,
  routeStopOrder,
  routeOrderProblems,
  reduceBusiness,
  driverWork,
  vehicleWork,
  validRoutingHistory,
  type BusinessState,
  type Command,
} from "@dumpiit/domain";
import {
  routingAssigned,
  routingActor as actor,
  routingMeta,
  routingApply,
} from "./routingFixtures";
import { seedBusiness } from "../data/seed";
import { decodeDemo, encodeDemo, validBusiness } from "../data/persistence";
import { createWorkspaceStore } from "../data/store";
import { legacySnapshot } from "./legacy";
function reassign(
  s: BusinessState,
  id = "COL-B01-03",
): Extract<Command, { type: "reassign" }> {
  return {
    ...routingMeta(s),
    type: "reassign",
    bookingId: id,
    previousAssignmentId: assignmentForBooking(s, id)!.id,
    driverId: "DRV-008",
    vehicleId: "GA-3260-24",
    reason:
      "Reviewed synthetic replacement resources, no change to accepted service",
    reviewed: true,
  };
}
function order(
  s: BusinessState,
  ids: readonly string[],
): Extract<Command, { type: "route-order" }> {
  return {
    ...routingMeta(s),
    type: "route-order",
    routeKey: routeKey(assignmentForBooking(s, ids[0])!),
    bookingIds: ids,
    reason: "Reviewed manual stop sequence in same accepted window",
    reviewed: true,
  };
}
const preserved = [
  "bookings",
  "payments",
  "financialPayments",
  "financialEvents",
  "entitlements",
  "entitlementEvents",
  "progress",
  "bins",
  "binMovements",
  "purchasingEvents",
  "treasuryEvents",
  "inventoryEvents",
  "fuelEvents",
  "reportingEvents",
  "supportEvents",
] as const;
describe("Retained collection assignments and manual route order", () => {
  it("requires investigation when an existing assignment date no longer matches its accepted booking context", () => {
    const original = routingAssigned(),
      s = {
        ...original,
        bookings: original.bookings.map((b) =>
          b.id === "COL-B01-03" ? { ...b, date: "2027-02-19" } : b,
        ),
      };
    const r = reduceBusiness(s, reassign(s), actor);
    expect(r.result.ok).toBe(false);
    expect(r.result.message).toContain("date/window differ");
    expect(r.state).toBe(s);
  });
  it("appends one linked current assignment and immutable actor/reason/audit facts without changing business outcomes", () => {
    const s = routingAssigned(),
      c = reassign(s),
      n = routingApply(s, c);
    expect(n.assignments.slice(0, s.assignments.length)).toEqual(s.assignments);
    expect(assignmentForBooking(n, c.bookingId)).toMatchObject({
      id: c.id,
      previousAssignmentId: c.previousAssignmentId,
      driverId: "DRV-008",
      vehicleId: "GA-3260-24",
      actor: actor.id,
      reason: c.reason,
      auditId: c.id,
    });
    for (const k of preserved) expect(n[k], k).toEqual(s[k]);
    expect(n.auditSnapshots.at(-1)).toMatchObject({
      id: c.id,
      reason: c.reason,
      before: { assignment: c.previousAssignmentId, driverId: "DRV-007" },
      after: { assignment: c.id, driverId: "DRV-008" },
    });
    expect(validBusiness(n)).toBe(true);
    expect(decodeDemo(encodeDemo(n))).toEqual(n);
  });
  it("keeps the remaining grouped stop with its previous owner and frees only the reassigned stop", () => {
    const s = routingAssigned(),
      n = routingApply(s, reassign(s));
    expect(
      driverWork(n, "DRV-007").assignments.flatMap((a) => a.bookingIds),
    ).not.toContain("COL-B01-03");
    expect(
      driverWork(n, "DRV-007").assignments.flatMap((a) => a.bookingIds),
    ).toContain("COL-B01-05");
    expect(
      vehicleWork(n, "GA-3260-24").assignments.flatMap((a) => a.bookingIds),
    ).toContain("COL-B01-03");
    expect(
      currentAssignments(n)
        .flatMap((a) => a.bookingIds)
        .filter((id) => id === "COL-B01-03"),
    ).toHaveLength(1);
  });
  it("repeated command id creates no second assignment, activity or audit", () => {
    const s = routingAssigned(),
      c = reassign(s),
      n = routingApply(s, c),
      r = reduceBusiness(n, c, actor);
    expect(r.result.duplicate).toBe(true);
    expect(r.state).toBe(n);
    expect(n.assignments.filter((a) => a.id === c.id)).toHaveLength(1);
  });
  it.each(["completed", "in-progress", "uncertain", "offline"] as const)(
    "requires investigation for %s collection instead of inventing O8 transfer authority",
    (kind) => {
      let s = routingAssigned();
      s =
        kind === "offline"
          ? { ...s, pendingSync: 1 }
          : {
              ...s,
              progress: s.progress.map((p) =>
                p.bookingId === "COL-B01-03"
                  ? {
                      ...p,
                      phase:
                        kind === "completed"
                          ? "Completed"
                          : kind === "uncertain"
                            ? "Needs attention"
                            : "En route",
                      state:
                        kind === "completed"
                          ? "Completed"
                          : kind === "uncertain"
                            ? "Needs attention"
                            : "In progress",
                    }
                  : p,
              ),
            };
      const r = reduceBusiness(s, reassign(s), actor);
      expect(r.result.ok).toBe(false);
      expect(r.state).toBe(s);
    },
  );
  it.each([
    "unavailable",
    "unauthorised",
    "conflicting",
    "incompatible",
  ] as const)(
    "rejects %s replacement without changing accepted assignment",
    (kind) => {
      let s = routingAssigned();
      s =
        kind === "unavailable"
          ? {
              ...s,
              drivers: s.drivers.map((d) =>
                d.id === "DRV-008" ? { ...d, available: false } : d,
              ),
            }
          : kind === "unauthorised"
            ? {
                ...s,
                drivers: s.drivers.map((d) =>
                  d.id === "DRV-008" ? { ...d, authorised: false } : d,
                ),
              }
            : kind === "conflicting"
              ? {
                  ...s,
                  progress: s.progress.map((p) =>
                    p.bookingId === "COL-B01-04"
                      ? { ...p, phase: "En route", state: "In progress" }
                      : p,
                  ),
                }
              : {
                  ...s,
                  compatibility: s.compatibility.filter(
                    (c) =>
                      c.bookingId !== "COL-B01-03" ||
                      c.vehicleId !== "GA-3260-24",
                  ),
                };
      const r = reduceBusiness(s, reassign(s), actor);
      expect(r.result.ok).toBe(false);
      expect(r.state).toBe(s);
    },
  );
  it("denies permission loss, changed acting identity, stale revision, missing reason and simulated save failure", () => {
    const s = routingAssigned(),
      c = reassign(s);
    for (const [cmd, a, fail] of [
      [c, { ...actor, permissions: [] }, false],
      [{ ...c, reviewedActorId: "other@example.test" }, actor, false],
      [{ ...c, expectedRevision: -1 }, actor, false],
      [{ ...c, reason: "" }, actor, false],
      [c, actor, true],
    ] as const) {
      const r = reduceBusiness(s, cmd, a, fail);
      expect(r.result.ok).toBe(false);
      expect(r.state).toBe(s);
    }
  });
  it("saves exact complete route sequence once while locking completed stops and conserving all accepted sources", () => {
    const s = routingAssigned(),
      key = routeKey(assignmentForBooking(s, "COL-B01-03")!),
      old = routeStopOrder(s, key),
      ids = [...old];
    [ids[2], ids[3]] = [ids[3], ids[2]];
    const c = order(s, ids),
      n = routingApply(s, c);
    expect(routeStopOrder(n, key)).toEqual(ids);
    expect(n.assignments).toEqual(s.assignments);
    for (const k of preserved) expect(n[k], k).toEqual(s[k]);
    expect(validBusiness(n)).toBe(true);
    expect(decodeDemo(encodeDemo(n))).toEqual(n);
    expect(reduceBusiness(n, c, actor).state).toBe(n);
  });
  it("rejects missing, duplicate, foreign, locked, unchanged and stale orders without overwriting newer state", () => {
    const s = routingAssigned(),
      key = routeKey(assignmentForBooking(s, "COL-B01-03")!),
      old = routeStopOrder(s, key);
    for (const ids of [
      old,
      old.slice(1),
      [...old.slice(1), old[1]],
      [...old.slice(0, -1), "COL-B01-04"],
      [old[2], old[1], old[0], old[3]],
    ])
      expect(
        routeOrderProblems(s, key, ids, "Reviewed route planning"),
      ).not.toHaveLength(0);
    const ids = [...old];
    [ids[2], ids[3]] = [ids[3], ids[2]];
    const c = order(s, ids),
      n = routingApply(s, c);
    expect(
      reduceBusiness(n, { ...c, id: "DIFFERENT-STALE-ACTION" }, actor).result
        .ok,
    ).toBe(false);
    expect(
      reduceBusiness(n, { ...c, id: "DIFFERENT-STALE-ACTION" }, actor).state,
    ).toBe(n);
  });
  it("preserves unrelated route order and appends transferred stops deterministically before later permitted ordering", () => {
    let s = routingAssigned();
    const source = routeKey(assignmentForBooking(s, "COL-B01-03")!),
      old = routeStopOrder(s, source);
    const sourceOrder = [...old];
    [sourceOrder[2], sourceOrder[3]] = [sourceOrder[3], sourceOrder[2]];
    s = routingApply(s, order(s, sourceOrder));
    const previous = s;
    s = routingApply(s, reassign(s));
    const dest = routeKey(assignmentForBooking(s, "COL-B01-03")!);
    expect(routeStopOrder(s, source)).toEqual(
      sourceOrder.filter((id) => id !== "COL-B01-03"),
    );
    expect(routeStopOrder(s, dest)).toEqual(["COL-B01-04", "COL-B01-03"]);
    s = routingApply(s, reassign(s, "COL-B01-05"));
    expect(routeStopOrder(s, dest)).toEqual([
      "COL-B01-04",
      "COL-B01-03",
      "COL-B01-05",
    ]);
    s = routingApply(s, order(s, ["COL-B01-04", "COL-B01-05", "COL-B01-03"]));
    expect(s.routeOrders?.[0]).toEqual(previous.routeOrders?.[0]);
    expect(validBusiness(s)).toBe(true);
  });
  it("rejects erased/reordered/tampered assignment or order history rather than accepting false current ownership", () => {
    const s = routingAssigned(),
      n = routingApply(s, reassign(s));
    for (const bad of [
      { ...n, assignments: n.assignments.slice(0, -1) },
      { ...n, assignments: [...n.assignments].reverse() },
      {
        ...n,
        assignments: n.assignments.map((a) =>
          a.id === n.assignments.at(-1)!.id
            ? { ...a, vehicleId: "GA-2418-24" }
            : a,
        ),
      },
      {
        ...n,
        assignments: n.assignments.map((a) =>
          a.id === n.assignments.at(-1)!.id ? { ...a, driverId: "DRV-007" } : a,
        ),
      },
      {
        ...n,
        assignments: n.assignments.map((a) =>
          a.id === n.assignments.at(-1)!.id ? { ...a, reason: "changed" } : a,
        ),
      },
    ])
      expect(validRoutingHistory(bad)).toBe(false);
    const ids = routeStopOrder(
      s,
      routeKey(assignmentForBooking(s, "COL-B01-03")!),
    );
    [ids[2], ids[3]] = [ids[3], ids[2]];
    const ordered = routingApply(s, order(s, ids));
    expect(validBusiness({ ...ordered, routeOrders: [] })).toBe(false);
    expect(
      validBusiness({
        ...ordered,
        routeOrders: ordered.routeOrders!.map((o) => ({
          ...o,
          bookingIds: [...o.bookingIds].reverse(),
        })),
      }),
    ).toBe(false);
  });
  it("schema13 migration is memory-only, preserves every old source and next accepted action atomically saves14", () => {
    const old = legacySnapshot(seedBusiness(), 13);
    let raw = JSON.stringify({
        version: 13,
        dataset: "dumpiit-synthetic-demo",
        business: old,
      }),
      writes = 0;
    const store = createWorkspaceStore({
      getItem: () => raw,
      setItem: (_, v) => {
        raw = v;
        writes++;
      },
    });
    expect(writes).toBe(0);
    for (const k of Object.keys(old) as (keyof BusinessState)[])
      expect(store.getSnapshot().business[k], k).toEqual(old[k]);
    expect(store.getSnapshot().business.routeOrders).toEqual([]);
    const s = store.getSnapshot().business;
    expect(
      store.execute({
        ...routingMeta(s),
        type: "assign",
        bookingIds: ["COL-B01-03", "COL-B01-05"],
        driverId: "DRV-007",
        vehicleId: "GA-2418-24",
      }).ok,
    ).toBe(true);
    expect(JSON.parse(raw).version).toBe(14);
    expect(writes).toBe(1);
    store.reset();
    expect(store.getSnapshot().business).toEqual(seedBusiness());
  });
});
