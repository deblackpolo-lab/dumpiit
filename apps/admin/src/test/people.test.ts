import { describe, it, expect } from "vitest";
import {
  reduceBusiness,
  subscriptionLedger,
  custodyProjection,
  driverWork,
  driverAvailableAt,
  assignmentProblems,
  operationalIssues,
  dayAvailability,
  binPosition,
  type Actor,
  type BusinessState,
  type Command,
  type PeopleChange,
  type Progress,
} from "@dumpiit/domain";
import { seedBusiness } from "../data/seed";
import { createWorkspaceStore } from "../data/store";
import {
  decodeDemo,
  encodeDemo,
  validBusiness,
  type StoragePort,
} from "../data/persistence";
import { legacySnapshot } from "./legacy";
const actor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: [
    "read",
    "people",
    "subscriptions",
    "driver-access",
    "custody",
    "dispatch",
    "progress",
    "configure",
  ],
};
let serial = 0;
const meta = (s: BusinessState) => ({
  id: `PEOPLE-${++serial}`,
  time: "2027-02-15T10:41:00Z",
  expectedRevision: s.revision,
});
const command = (s: BusinessState, change: PeopleChange): Command => ({
  ...meta(s),
  type: "people",
  reviewed: true,
  change,
});
function accept(s: BusinessState, c: Command) {
  // Earlier custody cases now include the newly required independent depot release.
  if (
    c.type === "people" &&
    c.change.kind === "custody" &&
    c.change.stage === "Original returned"
  ) {
    const change=c.change;
    const b = s.bins.find((b) => b.id === change.obligationId)!;
    if (binPosition(s, b.binId)?.stage === "Ready") {
      const release = reduceBusiness(
        s,
        {
          ...meta(s),
          type: "bin",
          reviewed: true,
          change: {
            kind: "bin-move",
            binId: b.binId,
            expectedId: b.binId,
            quantity: 1,
            movement: "Depot released",
            confirmed: true,
            condition: "Serviceable",
            rubbishHandled: false,
            note: "Independent accepted physical depot release",
          },
        },
        actor,
      );
      expect(release.result.ok, release.result.message).toBe(true);
      s = release.state;
      c = { ...c, expectedRevision: s.revision };
    }
  }
  const r = reduceBusiness(s, c, actor);
  expect(r.result.ok, r.result.message).toBe(true);
  expect(validBusiness(r.state)).toBe(true);
  return r.state;
}
const access = (authorised: boolean): PeopleChange => ({
  kind: "driver-access",
  driverId: "DRV-007",
  authorised,
  reason: "Synthetic access review",
});
const original: PeopleChange = {
  kind: "custody",
  obligationId: "RET-FEB-02",
  stage: "Original returned",
  rubbishHandled: false,
  note: "Accepted physical original-bin handover fixture",
};
const availability = (
  driverId = "DRV-007",
  date = "2027-02-16",
  available = false,
): Extract<PeopleChange, { kind: "driver-availability" }> => ({
  kind: "driver-availability",
  driverId,
  date,
  available,
  start: 540,
  end: 720,
  periodId: "PERIOD-TEST",
  reason: "Configured synthetic dated exception",
});
const assignment = (s: BusinessState, bookingId = "COL-B01-05"): Command => ({
  ...meta(s),
  type: "assign",
  bookingIds: [bookingId],
  driverId: "DRV-007",
  vehicleId: "GA-2418-24",
});
function progress(s: BusinessState, phase: Progress["phase"]) {
  return accept(s, {
    ...meta(s),
    type: "progress",
    bookingId: "COL-B01-05",
    phase,
    note: "Covered collection",
    wasteEmptied: true,
    originalTaken: false,
  });
}
describe("A18–A23 canonical relationships and commands", () => {
  it("uses one person for driver and employee, two Mensah sites and stable source identities", () => {
    const s = seedBusiness(),
      d = s.drivers.find((d) => d.id === "DRV-007")!;
    expect(s.employees.find((e) => e.id === "EMP-007")?.personId).toBe(
      d.personId,
    );
    expect(s.persons.filter((p) => p.id === d.personId)).toHaveLength(1);
    expect(
      s.addresses
        .filter((a) => a.customerId === "CUS-MENSAH")
        .map((a) => a.location.address),
    ).toEqual(["8 Market Lane", "12 Market Lane"]);
    expect(validBusiness(s)).toBe(true);
  });
  it("creates one synthetic account with two addresses, then renames the same identity", () => {
    const s = seedBusiness(),
      base = s.customers[0],
      id = "CUS-TEST",
      addresses = [1, 2].map((n) => ({
        id: `ADDR-TEST-${n}`,
        customerId: id,
        label: `Site ${n}`,
        areaId: base.areaId,
        location: { ...base.location, address: `${n} Test Lane` },
      }));
    let next = accept(
      s,
      command(s, {
        kind: "customer",
        record: {
          ...base,
          id,
          name: "Test business",
          type: "Business",
          email: "test@example.test",
          primaryAddressId: addresses[0].id,
        },
        addresses,
        reason: "Create synthetic account",
      }),
    );
    next = accept(
      next,
      command(next, {
        kind: "customer",
        record: {
          ...next.customers.find((c) => c.id === id)!,
          name: "Renamed business",
        },
        addresses,
        reason: "Owner-corrected profile",
      }),
    );
    expect(next.customers.filter((c) => c.id === id)).toHaveLength(1);
    expect(next.addresses.filter((a) => a.customerId === id)).toHaveLength(2);
    expect(next.bookings).toEqual(s.bookings);
    expect(next.payments).toEqual(s.payments);
    expect(
      decodeDemo(encodeDemo(next)).customers.find((c) => c.id === id)?.name,
    ).toBe("Renamed business");
  });
  it("profile changes preserve accepted booking and bin location snapshots and capacity area", () => {
    const s = seedBusiness(),
      c = s.customers.find((c) => c.id === "CUS-AMA")!,
      addresses = s.addresses
        .filter((a) => a.customerId === c.id)
        .map((a) => ({
          ...a,
          location: { ...a.location, address: "New current profile location" },
        }));
    const next = accept(
      s,
      command(s, {
        kind: "customer",
        record: { ...c, name: "Ama Mensah sample" },
        addresses,
        reason: "Profile correction",
      }),
    );
    expect(next.bookings).toEqual(s.bookings);
    expect(next.bins).toEqual(s.bins);
    expect(custodyProjection(next, c.id)[0].locationSnapshot?.address).toBe(
      c.location.address,
    );
    expect(dayAvailability(next, c.areaId, "2027-02-15").reserved).toEqual(
      dayAvailability(s, c.areaId, "2027-02-15").reserved,
    );
  });
  it("rejects duplicate contacts, stolen address IDs and deletion of an existing address", () => {
    const s = seedBusiness(),
      c = s.customers[0],
      addresses = s.addresses.filter((a) => a.customerId === c.id);
    for (const change of [
      {
        kind: "customer",
        record: { ...c, email: s.customers[1].email },
        addresses,
        reason: "Test",
      },
      { kind: "customer", record: c, addresses: [], reason: "Test" },
      {
        kind: "customer",
        record: c,
        addresses: [
          {
            ...addresses[0],
            id: s.addresses.find((a) => a.customerId !== c.id)!.id,
          },
        ],
        reason: "Test",
      },
    ] as PeopleChange[])
      expect(reduceBusiness(s, command(s, change), actor).result.ok).toBe(
        false,
      );
  });
  it("Ama has exactly four dated monthly slots, two fulfilled, one reserved and one available", () => {
    const s = seedBusiness(),
      l = subscriptionLedger(s, "SUB-FEB-AMA");
    expect(l).toMatchObject({
      fulfilled: 2,
      reserved: 1,
      available: 1,
      unresolved: 0,
    });
    expect(l.entries.map((e) => e.date)).toEqual([
      "2027-02-05",
      "2027-02-12",
      "2027-02-19",
      "2027-02-26",
    ]);
    expect(l.entries).toHaveLength(4);
    expect(l.entries[3].bookingId).toBeNull();
    expect(
      s.periods.filter((p) => p.subscriptionId === "SUB-FEB-AMA"),
    ).toHaveLength(1);
    expect(s.payments.find((p) => p.id === "PAY-REN-AMA01")?.status).toBe(
      "Pending",
    );
  });
  it("rejects a fifth entitlement proposal and retains accepted terms for a valid proposal", () => {
    const s = seedBusiness(),
      change: PeopleChange = {
        kind: "subscription-proposal",
        subscriptionId: "SUB-FEB-AMA",
        requestedCollections: 5,
        note: "Attempt fifth included visit",
      };
    expect(
      reduceBusiness(s, command(s, change), actor).result.message,
    ).toContain("exactly four");
    const next = accept(s, command(s, { ...change, requestedCollections: 4 }));
    for (const key of [
      "subscriptions",
      "periods",
      "entitlements",
      "bookings",
      "payments",
    ] as const)
      expect(next[key]).toEqual(s[key]);
    expect(next.subscriptionProposals).toHaveLength(1);
  });
  it("draft creation has no payment, paid period or booking, and cannot overwrite accepted terms", () => {
    const s = seedBusiness(),
      source = s.subscriptions[0],
      record = {
        ...source,
        id: "SUB-TEST",
        status: "Draft" as const,
        note: "Synthetic draft",
      };
    const next = accept(
      s,
      command(s, {
        kind: "subscription",
        record,
        reason: "Create reviewed draft",
      }),
    );
    expect(next.subscriptions).toHaveLength(s.subscriptions.length + 1);
    for (const key of [
      "periods",
      "entitlements",
      "bookings",
      "payments",
    ] as const)
      expect(next[key]).toEqual(s[key]);
    expect(
      reduceBusiness(
        next,
        command(next, {
          kind: "subscription",
          record: { ...source, status: "Draft", note: "Overwrite" },
          reason: "Test",
        }),
        actor,
      ).result.ok,
    ).toBe(false);
  });
  it("completed covered collection records fulfilment once with no PAYG charge or payment mutation", () => {
    let s = seedBusiness();
    const originalPayments = s.payments;
    s = accept(s, assignment(s));
    for (const phase of [
      "En route",
      "Arrived",
      "Waste emptied",
      "Completed",
    ] as const)
      s = progress(s, phase);
    const booking = s.bookings.find((b) => b.id === "COL-B01-05")!;
    expect(booking.charges).toEqual([]);
    expect(s.payments).toEqual(originalPayments);
    expect(
      s.entitlementEvents.filter((e) => e.bookingId === booking.id),
    ).toHaveLength(1);
    const repeated = reduceBusiness(
      s,
      {
        ...meta(s),
        type: "entitlement-observe",
        bookingId: booking.id,
        reviewed: true,
      },
      actor,
    );
    expect(repeated.result.message).toContain("already recorded");
    expect(repeated.state.entitlementEvents).toEqual(s.entitlementEvents);
    expect(subscriptionLedger(s, booking.subscriptionId!)).toMatchObject({
      fulfilled: 1,
      reserved: 0,
      unresolved: 3,
    });
  });
  it("failed completion and repeated command do not duplicate entitlement events", () => {
    let s = seedBusiness();
    s = accept(s, assignment(s));
    for (const phase of ["En route", "Arrived", "Waste emptied"] as const)
      s = progress(s, phase);
    const cmd: Command = {
      ...meta(s),
      type: "progress",
      bookingId: "COL-B01-05",
      phase: "Completed",
      note: "Once",
      wasteEmptied: true,
      originalTaken: false,
    };
    const failed = reduceBusiness(s, cmd, actor, true);
    expect(failed.result.ok).toBe(false);
    expect(failed.state.entitlementEvents).toBe(s.entitlementEvents);
    const next = accept(s, cmd),
      again = reduceBusiness(next, cmd, actor);
    expect(again.result.duplicate).toBe(true);
    expect(again.state.entitlementEvents).toEqual(next.entitlementEvents);
  });
  it("rejects missing, wrongly bound or fifth-slot subscription coverage at dispatch", () => {
    const s = seedBusiness();
    for (const entitlements of [
      [],
      s.entitlements.map((e) =>
        e.bookingId === "COL-B01-05" ? { ...e, slot: 5 } : e,
      ),
      s.entitlements.map((e) =>
        e.bookingId === "COL-B01-05" ? { ...e, bookingId: "COL-B01-03" } : e,
      ),
    ]) {
      expect(
        assignmentProblems(
          { ...s, entitlements },
          {
            bookingIds: ["COL-B01-05"],
            driverId: "DRV-007",
            vehicleId: "GA-2418-24",
          },
        ).join(" "),
      ).toContain("four-slot");
    }
  });
  it("pricing successor draft does not rewrite historical GH₵42 or agreed subscription snapshots", () => {
    const s = seedBusiness(),
      draft = s.pricingVersions.find((v) => v.status === "Draft")!;
    const next = accept(s, {
      ...meta(s),
      type: "commerce",
      reviewed: true,
      change: {
        kind: "pricing",
        record: {
          ...draft,
          reason: "Synthetic newer quote",
          rules: draft.rules.map((r) =>
            r.component === "collection" ? { ...r, amountPesewas: 9900 } : r,
          ),
        },
      },
    });
    expect(
      next.bookings
        .find((b) => b.id === "COL-B01-03")
        ?.charges.reduce((v, c) => v + c.pesewas, 0),
    ).toBe(4200);
    expect(next.subscriptions).toEqual(s.subscriptions);
    expect(next.periods).toEqual(s.periods);
    expect(next.payments).toEqual(s.payments);
  });
  it("accepted original return updates shared custody and leaves temporary retrieval, washing and entitlements independent", () => {
    const s = seedBusiness();
    expect(custodyProjection(s, "CUS-AMA")[0].originalLocation).toContain(
      "depot",
    );
    const next = accept(s, command(s, original)),
      bin = custodyProjection(next, "CUS-AMA")[0];
    expect(bin.originalLocation).toBe("With Ama Mensah");
    expect(bin.originalReturned).toBe(true);
    expect(bin.nextAction).toBe("Retrieve TMP-M01 with included rubbish");
    expect(
      operationalIssues(next).find((i) => i.id === "FUP-RET-02")?.nextAction,
    ).toBe("Retrieve TMP-M01 with included rubbish");
    expect(bin.washing).toBe("Washed");
    expect(bin.temporaryRetrieved).toBe(false);
    expect(bin.temporaryLocation).toContain(
      "retrieval and included rubbish owed",
    );
    expect(next.payments).toEqual(s.payments);
    expect(next.entitlementEvents).toEqual(s.entitlementEvents);
    expect(
      driverWork(next, "DRV-007").bins.some((b) => b.binId === "DMP-M01"),
    ).toBe(true);
    expect(reduceBusiness(next, command(next, original), actor).result.ok).toBe(
      false,
    );
  });
  it("separate temporary retrieval requires included rubbish and adds no collection charge/debit", () => {
    const seed = seedBusiness(),
      s = accept(seed, command(seed, original)),
      c: PeopleChange = { ...original, stage: "Temporary retrieved" };
    expect(reduceBusiness(s, command(s, c), actor).result.ok).toBe(false);
    const next = accept(s, command(s, { ...c, rubbishHandled: true }));
    expect(custodyProjection(next, "CUS-AMA")[0].temporaryLocation).toContain(
      "Retrieved · included rubbish handled",
    );
    for (const key of [
      "payments",
      "bookings",
      "entitlements",
      "entitlementEvents",
    ] as const)
      expect(next[key]).toEqual(s[key]);
  });
  it("revocation blocks dispatch but preserves historical/unfinished work and employment", () => {
    const s = seedBusiness(),
      next = accept(s, command(s, access(false)));
    expect(
      assignmentProblems(next, {
        bookingIds: ["COL-B01-05"],
        driverId: "DRV-007",
        vehicleId: "GA-2418-24",
      }).join(" "),
    ).toContain("authorised");
    for (const key of [
      "assignments",
      "bookings",
      "bins",
      "tasks",
      "employees",
      "persons",
    ] as const)
      expect(next[key]).toEqual(s[key]);
    expect(
      operationalIssues(next).some(
        (i) => i.id === "DRIVER-ACCESS-DRV-007" && i.critical,
      ),
    ).toBe(true);
  });
  it("rejects active collection and physical-work availability conflicts without auto reassignment", () => {
    const s = seedBusiness();
    for (const change of [
      availability("DRV-008", "2027-02-15"),
      availability("DRV-007", "2027-02-15"),
    ]) {
      const r = reduceBusiness(s, command(s, change), actor);
      expect(r.result.message).toContain("conflicts");
      expect(r.state.assignments).toBe(s.assignments);
      expect(r.state.driverPeriods).toHaveLength(0);
    }
  });
  it("dated restrictions affect eligibility only on the recorded date/window and cannot grant authorisation", () => {
    const seed = seedBusiness(),
      s = accept(seed, command(seed, availability()));
    expect(driverAvailableAt(s, "DRV-007", "2027-02-16", 540, 720)).toBe(false);
    expect(driverAvailableAt(s, "DRV-007", "2027-02-17", 540, 720)).toBe(true);
    const revoked = accept(s, command(s, access(false))),
      next = accept(
        revoked,
        command(revoked, {
          ...availability("DRV-007", "2027-02-17", true),
          periodId: "P2",
        }),
      );
    expect(next.drivers.find((d) => d.id === "DRV-007")?.authorised).toBe(
      false,
    );
  });
  it("review, capability, stale revision and failed writes guard every new mutation", () => {
    const s = seedBusiness(),
      c = command(s, access(false));
    expect(
      reduceBusiness(s, { ...c, reviewed: false } as Command, actor).result.ok,
    ).toBe(false);
    expect(
      reduceBusiness(s, c, { ...actor, permissions: ["read"] }).result.ok,
    ).toBe(false);
    expect(
      reduceBusiness(s, { ...c, expectedRevision: 1 }, actor).result.ok,
    ).toBe(false);
    expect(reduceBusiness(s, c, actor, true).state.drivers).toBe(s.drivers);
  });
  it("v2 migration preserves saved operational/configuration data, does not write on hydration, then saves v4 and resets deterministically", () => {
    const seed = seedBusiness(),
      assigned = accept(seed, { ...assignment(seed, "COL-B01-03") }),
      old = legacySnapshot(assigned, 2);
    old.revision = 8;
    old.pricingVersions = old.pricingVersions.map((v) =>
      v.status === "Draft" ? { ...v, name: "Saved draft name" } : v,
    );
    let raw = JSON.stringify({
        version: 2,
        dataset: "dumpiit-synthetic-demo",
        business: old,
      }),
      writes = 0;
    const originalRaw = raw,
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
    expect(writes).toBe(0);
    expect(raw).toBe(originalRaw);
    expect(m.assignments).toEqual(old.assignments);
    expect(m.pricingVersions).toEqual(old.pricingVersions);
    expect(m.bookings.find((b) => b.id === "COL-B01-03")?.charges).toEqual(
      old.bookings.find((b) => b.id === "COL-B01-03")?.charges,
    );
    expect(store.execute(command(m, access(false))).ok).toBe(true);
    expect(JSON.parse(raw).version).toBe(14);
    expect(decodeDemo(raw).drivers[0].authorised).toBe(false);
    expect(store.reset().ok).toBe(true);
    expect(decodeDemo(raw)).toEqual(seedBusiness());
  });
  it("corrupt relationships, fifth slots and duplicate fulfilment cannot hydrate as valid state", () => {
    const s = seedBusiness();
    for (const bad of [
      {
        ...s,
        entitlements: [
          ...s.entitlements,
          { ...s.entitlements[0], id: "FIFTH", slot: 5 },
        ],
      },
      {
        ...s,
        entitlementEvents: [
          ...s.entitlementEvents,
          { ...s.entitlementEvents[0], id: "DUPLICATE" },
        ],
      },
      {
        ...s,
        drivers: s.drivers.map((d) => ({ ...d, employeeId: "MISSING" })),
      },
      {
        ...s,
        payments: s.payments.map((p) => ({ ...p, subscriptionId: "MISSING" })),
      },
    ])
      expect(() => decodeDemo(encodeDemo(bad))).toThrow();
  });
});

