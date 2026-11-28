import { describe, it, expect } from "vitest";
import {
  areaChangeReview,
  dayAvailability,
  reduceBusiness,
  projectBookings,
  assignmentProblems,
  operationalIssues,
  type Actor,
  type AreaChange,
  type BusinessState,
} from "@dumpiit/domain";
import { seedBusiness } from "../data/seed";
import { createWorkspaceStore } from "../data/store";
import {
  DEMO_KEY,
  decodeDemo,
  encodeDemo,
  validBusiness,
  type StoragePort,
} from "../data/persistence";
const actor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: ["read", "configure", "dispatch"],
};
let serial = 0;
const meta = (s: BusinessState) => ({
  id: `AREA-TEST-${++serial}`,
  expectedRevision: s.revision,
  time: "2027-02-15T10:42:00Z",
});
const change = (s: BusinessState, proposal: AreaChange) =>
  reduceBusiness(
    s,
    { ...meta(s), type: "configure", change: proposal, reviewed: true },
    actor,
  );
const day = (s: BusinessState, limit: number | null = 6): AreaChange => ({
  kind: "day",
  record: {
    ...s.dayConfigs[0],
    id: `DAY-${++serial}`,
    limits: { ...s.dayConfigs[0].limits, collections: limit },
    reason: "Synthetic test configuration",
  },
});
function memory() {
  let value: string | null = null;
  return {
    getItem: () => value,
    setItem: (_key: string, v: string) => {
      value = v;
    },
  } satisfies StoragePort;
}
describe("area and calendar commands", () => {
  it("retains stable hierarchy and accepted snapshots after renaming", () => {
    const s = seedBusiness();
    const result = change(s, {
      kind: "area",
      record: { ...s.areas[0], name: "Baatsona sample" },
    });
    expect(result.result.ok).toBe(true);
    expect(result.state.bookings).toEqual(s.bookings);
    const projection = projectBookings(result.state);
    expect(
      projection.every(
        (b) =>
          b.areaId === "SUB-BA01" && b.location.subarea === "Baatsona sample",
      ),
    ).toBe(true);
    expect(
      projection.every((b) => b.acceptedLocation?.subarea === "Baatsona"),
    ).toBe(true);
  });
  it("validates names, parent identities and duplicates without promoting draft coverage", () => {
    const s = seedBusiness();
    expect(
      change(s, {
        kind: "community",
        record: { id: "NEW", name: " spintex ", origin: "Synthetic draft" },
      }).result.ok,
    ).toBe(false);
    expect(
      change(s, {
        kind: "area",
        record: {
          id: "NEW",
          name: "New",
          communityId: "MISSING",
          origin: "Synthetic draft",
        },
      }).result.ok,
    ).toBe(false);
    expect(
      change(s, {
        kind: "community",
        record: { id: "NEW", name: "New", origin: "Configured sample" },
      }).result.ok,
    ).toBe(false);
    const next = change(s, {
      kind: "area",
      record: {
        id: "NEW",
        name: "Test only",
        communityId: "COM-SP01",
        origin: "Synthetic draft",
      },
    }).state;
    expect(dayAvailability(next, "NEW", "2027-02-19").status).toBe(
      "Unavailable",
    );
  });
  it("derives five collection, two washing and one return reservations, not seven from assignments", () => {
    const s = seedBusiness(),
      d = dayAvailability(s, "SUB-BA01", "2027-02-15");
    expect(d.reserved).toEqual({ collections: 5, washing: 2, returns: 1 });
    expect(d.remaining).toBe(0);
    expect(d.assigned).toBe(3);
    const accepted = reduceBusiness(
      s,
      {
        ...meta(s),
        type: "assign",
        bookingIds: ["COL-B01-03"],
        driverId: "DRV-007",
        vehicleId: "GA-2418-24",
      },
      actor,
    );
    expect(accepted.result.ok).toBe(true);
    const after = dayAvailability(accepted.state, "SUB-BA01", "2027-02-15");
    expect(after.reserved).toEqual(d.reserved);
    expect(after.assigned).toBe(4);
  });
  it("blocks lowering capacity or closing a reserved date and preserves all accepted records", () => {
    const s = seedBusiness();
    for (const proposal of [
      day(s, 4),
      {
        kind: "day",
        record: {
          ...s.dayConfigs[0],
          id: "CLOSE",
          mode: "Closed",
          reason: "Synthetic closure",
        },
      } as AreaChange,
      day(s, null),
    ]) {
      const rejected = change(s, proposal);
      expect(rejected.result.ok).toBe(false);
      expect(rejected.state).toBe(s);
      expect(areaChangeReview(s, proposal).affected).toHaveLength(6);
    }
    const result = change(s, day(s));
    expect(result.result.ok).toBe(true);
    expect(result.state.bookings).toBe(s.bookings);
    expect(result.state.payments).toBe(s.payments);
    expect(result.state.bins).toBe(s.bins);
    expect(
      dayAvailability(result.state, "SUB-BA01", "2027-02-15").remaining,
    ).toBe(1);
  });
  it("guards washing and return resource minima independently and retains completed reservations", () => {
    const s = seedBusiness();
    for (const limits of [
      { collections: 5, washing: 1, returns: 2 },
      { collections: 5, washing: 2, returns: 0 },
    ])
      expect(
        change(s, {
          kind: "day",
          record: {
            ...s.dayConfigs[0],
            id: crypto.randomUUID(),
            limits,
            reason: "Test",
          },
        }).result.ok,
      ).toBe(false);
  });
  it("retains prior effective configuration and reviews future return obligations", () => {
    const s = seedBusiness();
    const proposal: AreaChange = {
      kind: "coverage",
      record: {
        ...s.areaConfigs[0],
        id: "FUTURE",
        effectiveFrom: "2027-02-19",
        coverage: "Paused",
        reason: "Test closure",
      },
    };
    expect(change(s, proposal).result.ok).toBe(false);
    const narrow: AreaChange = {
      kind: "day",
      record: {
        ...s.dayConfigs[0],
        id: "NARROW-RETURN",
        date: "2027-02-19",
        start: "10:00",
        reason: "Test protected return window",
      },
    };
    expect(change(s, narrow).result.message).toMatch(
      /DMP-M04: accepted original-return window/,
    );
    const safe: AreaChange = {
      kind: "coverage",
      record: {
        ...s.areaConfigs[0],
        id: "FUTURE",
        effectiveFrom: "2027-03-01",
        restrictions: "Future sample restriction",
        reason: "Planned sample",
      },
    };
    const next = change(s, safe).state;
    expect(next.areaConfigs).toHaveLength(2);
    expect(
      dayAvailability(next, "SUB-BA01", "2027-02-19").config?.restrictions,
    ).toBe(s.areaConfigs[0].restrictions);
  });
  it("rejects dispatch on unresolved capacity or known closure and exposes source issues", () => {
    const s = seedBusiness();
    for (const patch of [
      { limits: { collections: null, washing: 2, returns: 2 } },
      { mode: "Closed" as const },
    ]) {
      const broken = {
        ...s,
        dayConfigs: s.dayConfigs.map((d, i) =>
          i === 0 ? { ...d, ...patch } : d,
        ),
      };
      expect(
        assignmentProblems(broken, {
          bookingIds: ["COL-B01-03"],
          driverId: "DRV-007",
          vehicleId: "GA-2418-24",
        }).join(" "),
      ).toMatch(/unresolved|Closed date/);
      expect(
        operationalIssues(broken).some((i) => i.id === "SCHEDULE-COL-B01-03"),
      ).toBe(true);
    }
  });
  it("requires review, current permission/revision and idempotency for configuration", () => {
    const s = seedBusiness(),
      cmd = {
        ...meta(s),
        type: "configure" as const,
        change: day(s),
        reviewed: true,
      };
    expect(
      reduceBusiness(s, { ...cmd, reviewed: false }, actor).result.ok,
    ).toBe(false);
    expect(
      reduceBusiness(s, cmd, { ...actor, permissions: ["read"] }).result.ok,
    ).toBe(false);
    const saved = reduceBusiness(s, cmd, actor);
    expect(saved.result.ok).toBe(true);
    expect(reduceBusiness(saved.state, cmd, actor).result.duplicate).toBe(true);
    expect(
      reduceBusiness(saved.state, { ...cmd, id: "STALE" }, actor).result.ok,
    ).toBe(false);
  });
});
describe("versioned synthetic persistence", () => {
  it("hydrates accepted records once, survives store recreation, and resets to untouched fixtures", () => {
    const storage = memory(),
      store = createWorkspaceStore(storage),
      seed = seedBusiness(),
      cmd = {
        ...meta(seed),
        type: "configure" as const,
        change: day(seed),
        reviewed: true,
      };
    expect(store.execute(cmd).ok).toBe(true);
    const saved = store.getSnapshot().business;
    const hydrated = createWorkspaceStore(storage);
    expect(hydrated.getSnapshot().business).toEqual(saved);
    expect(hydrated.execute(cmd).duplicate).toBe(true);
    expect(hydrated.getSnapshot().business.revision).toBe(1);
    expect(hydrated.reset().ok).toBe(true);
    expect(createWorkspaceStore(storage).getSnapshot().business).toEqual(seed);
    expect(seedBusiness()).toEqual(seed);
  });
  it.each([
    "{bad json",
    JSON.stringify({ version: 999, dataset: "dumpiit-synthetic-demo" }),
    JSON.stringify({
      version: 1,
      dataset: "dumpiit-synthetic-demo",
      business: {},
    }),
  ])("detects invalid data without overwriting it: %s", (raw) => {
    const storage = memory();
    storage.setItem(DEMO_KEY, raw);
    const store = createWorkspaceStore(storage);
    expect(store.getSnapshot().storageIssue).toBeTruthy();
    expect(storage.getItem()).toBe(raw);
    expect(
      store.execute({
        ...meta(seedBusiness()),
        type: "configure",
        change: day(seedBusiness()),
        reviewed: true,
      }).ok,
    ).toBe(false);
    expect(store.reset().ok).toBe(true);
    expect(() => decodeDemo(storage.getItem()!)).not.toThrow();
  });
  it("rejects broken references, invalid dates, duplicate reservations and non-synthetic envelopes", () => {
    const s = seedBusiness();
    expect(validBusiness(s)).toBe(true);
    expect(
      validBusiness({
        ...s,
        bookings: s.bookings.map((b, i) =>
          i === 0 ? { ...b, areaId: "NO-AREA" } : b,
        ),
      }),
    ).toBe(false);
    expect(
      validBusiness({
        ...s,
        dayConfigs: s.dayConfigs.map((d, i) =>
          i === 0 ? { ...d, date: "2027-99-99" } : d,
        ),
      }),
    ).toBe(false);
    expect(
      validBusiness({
        ...s,
        assignments: [
          ...s.assignments,
          { ...s.assignments[0], id: "DUPLICATE" },
        ],
      }),
    ).toBe(false);
    expect(() =>
      decodeDemo(
        JSON.stringify({ version: 1, dataset: "production", business: s }),
      ),
    ).toThrow();
  });
  it("rejects storage write failures without applying business changes", () => {
    const store = createWorkspaceStore({
        getItem: () => null,
        setItem: () => {
          throw new Error("Quota exceeded");
        },
      }),
      before = store.getSnapshot().business;
    expect(
      store.execute({
        ...meta(before),
        type: "configure",
        change: day(before),
        reviewed: true,
      }).ok,
    ).toBe(false);
    expect(store.getSnapshot().business).toBe(before);
    expect(store.getSnapshot().storageIssue).toMatch(/Quota/);
  });
  it("does not overwrite a change accepted in another tab", () => {
    const storage = memory(),
      one = createWorkspaceStore(storage),
      two = createWorkspaceStore(storage),
      seed = seedBusiness();
    expect(
      one.execute({
        ...meta(seed),
        type: "configure",
        change: day(seed),
        reviewed: true,
      }).ok,
    ).toBe(true);
    const saved = storage.getItem();
    expect(
      two.execute({
        ...meta(seed),
        type: "configure",
        change: day(seed, 7),
        reviewed: true,
      }).ok,
    ).toBe(false);
    expect(storage.getItem()).toBe(saved);
    expect(two.getSnapshot().storageIssue).toMatch(/another tab/);
  });
  it("serializes only business records, with no session, identity, code or unsaved drafts", () => {
    const encoded = encodeDemo(seedBusiness());
    expect(encoded).not.toMatch(
      /246810|staff@example|session|areaDraft|progressNotes/,
    );
  });
});

