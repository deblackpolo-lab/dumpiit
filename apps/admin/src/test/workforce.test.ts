import { describe, it, expect } from "vitest";
import {
  reduceBusiness,
  employeeEligible,
  vehicleAvailableAt,
  vehicleWork,
  operationalIssues,
  assignmentProblems,
  fuelEligible,
  defaultEmployment,
  type BusinessState,
  type Actor,
  type Command,
  type WorkforceChange,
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
  permissions: ["read", "personnel-write", "fleet", "dispatch"],
};
let serial = 0;
const command = (s: BusinessState, c: WorkforceChange): Command => ({
  id: `FLEET-${++serial}`,
  expectedRevision: s.revision,
  time: "2027-02-15T10:41:00Z",
  type: "workforce",
  reviewed: true,
  change: c,
});
function accept(s: BusinessState, c: Command) {
  const r = reduceBusiness(s, c, actor);
  expect(r.result.ok, r.result.message).toBe(true);
  expect(validBusiness(r.state)).toBe(true);
  return r.state;
}
const issue = (id = "MAINT-TEST"): WorkforceChange => ({
  kind: "maintenance",
  record: {
    id,
    vehicleId: "GA-2418-24",
    description: "Synthetic brake inspection",
    date: "2027-02-15",
    plannedDate: "2027-02-16",
    odometerKm: 12000,
    status: "Open",
    completionDate: null,
    completionNote: null,
  },
  reason: "Recorded workshop report",
});
const restriction = (dated = false): WorkforceChange => ({
  kind: "restriction",
  record: {
    id: "RESTRICT-TEST",
    vehicleId: "GA-2418-24",
    date: dated ? "2027-02-16" : null,
    start: 540,
    end: 720,
    status: "Under maintenance",
    maintenanceId: "MAINT-TEST",
    reason: "Synthetic safety inspection; retain existing work",
  },
});
function employeeChange(
  s: BusinessState,
  status: BusinessState["employees"][number]["status"] = "Active sample",
): WorkforceChange {
  const e = s.employees.find((e) => e.id === "EMP-007")!,
    p = s.persons.find((p) => p.id === e.personId)!;
  return {
    kind: "employee",
    record: { ...e, status, phone: "+233 000 000 000" },
    person: {
      ...p,
      name: "Yaw Owusu sample",
      email: "yaw.updated@example.test",
    },
    reason: "Synthetic profile correction",
  };
}
describe("A24–A27 employee/fleet shared state", () => {
  it("retains one Yaw identity, seven B05 employees, four vehicles and unknown fuel configuration", () => {
    const s = seedBusiness();
    expect(s.employees).toHaveLength(7);
    expect(s.vehicles).toHaveLength(4);
    expect(s.employees.find((e) => e.id === "EMP-007")?.personId).toBe(
      s.drivers.find((d) => d.id === "DRV-007")?.personId,
    );
    expect(
      s.vehicles.every((v) => !fuelEligible(v) && v.fuelType === null),
    ).toBe(true);
    expect(validBusiness(s)).toBe(true);
  });
  it("profile contact/name updates the same canonical Person/Driver without changing pay or assignment IDs", () => {
    const s = seedBusiness(),
      n = accept(s, command(s, employeeChange(s)));
    expect(n.drivers.find((d) => d.id === "DRV-007")?.name).toBe(
      "Yaw Owusu sample",
    );
    expect(n.persons.find((p) => p.id === "PERSON-007")?.email).toBe(
      "yaw.updated@example.test",
    );
    expect(n.employees.filter((e) => e.personId === "PERSON-007")).toHaveLength(
      1,
    );
    for (const key of [
      "assignments",
      "bookings",
      "payments",
      "payReferences",
      "entitlements",
    ] as const)
      expect(n[key]).toEqual(s[key]);
    expect(n.tasks.find((t) => t.id === "DEL-M5-01")?.owner).toBe(
      "Yaw Owusu sample",
    );
  });
  it("new employee creates no Driver/application grant or salary obligation", () => {
    const s = seedBusiness(),
      change: WorkforceChange = {
        kind: "employee",
        record: {
          ...defaultEmployment("Office assistant"),
          id: "EMP-TEST",
          personId: "PERSON-TEST",
          status: "Active sample",
          payrollReference: null,
        },
        person: {
          id: "PERSON-TEST",
          name: "New staff sample",
          email: "staff.new@example.test",
        },
        reason: "Synthetic staff intake",
      };
    const n = accept(s, command(s, change));
    expect(n.employees).toHaveLength(8);
    expect(n.drivers).toEqual(s.drivers);
    expect(n.payReferences).toEqual(s.payReferences);
    expect(
      decodeDemo(encodeDemo(n)).employees.some((e) => e.id === "EMP-TEST"),
    ).toBe(true);
  });
  it("rejects duplicate contacts, second employment identity, missing fields and payroll-reference edits", () => {
    const s = seedBusiness(),
      base = employeeChange(s);
    if (base.kind !== "employee") throw Error("Fixture");
    for (const change of [
      {
        ...base,
        person: {
          ...base.person,
          email: s.persons.find((p) => p.id === "PERSON-008")!.email,
        },
      },
      { ...base, record: { ...base.record, id: "EMP-DUP" } },
      { ...base, record: { ...base.record, jobTitle: "" } },
      { ...base, record: { ...base.record, payrollReference: "UNAUTHORISED" } },
    ])
      expect(reduceBusiness(s, command(s, change), actor).result.ok).toBe(
        false,
      );
  });
  it("left employment blocks new assignments but does not silently revoke Driver access or cancel work", () => {
    const s = seedBusiness(),
      n = accept(s, command(s, employeeChange(s, "Left sample")));
    expect(employeeEligible(n, "DRV-007")).toBe(false);
    expect(n.drivers.find((d) => d.id === "DRV-007")?.authorised).toBe(true);
    expect(
      assignmentProblems(n, {
        bookingIds: ["COL-B01-03"],
        driverId: "DRV-007",
        vehicleId: "GA-2418-24",
      }).join(" "),
    ).toContain("authorised");
    expect(n.assignments).toEqual(s.assignments);
    expect(
      operationalIssues(n).some((i) => i.id === "EMPLOYMENT-EMP-007"),
    ).toBe(true);
    expect(n.payReferences).toEqual(s.payReferences);
  });
  it("editing a non-driver with the same display name does not move Driver-owned physical records", () => {
    const s = seedBusiness(),
      e = s.employees.find((e) => e.id === "EMP-DEMO-011")!,
      person = s.persons.find((p) => p.id === e.personId)!;
    const first = accept(
      s,
      command(s, {
        kind: "employee",
        record: e,
        person: { ...person, name: "Yaw Owusu" },
        reason: "Same display name test",
      }),
    );
    const next = accept(
      first,
      command(first, {
        kind: "employee",
        record: e,
        person: { ...person, name: "Different employee" },
        reason: "Rename unlinked employee",
      }),
    );
    expect(next.bins).toEqual(s.bins);
    expect(next.tasks).toEqual(s.tasks);
  });
  it("vehicle drafts cannot acquire compatibility and duplicate registrations are rejected", () => {
    const s = seedBusiness(),
      v = s.vehicles[0],
      draft = {
        ...v,
        id: "VEH-TEST",
        registration: "GA-DEMO-NEW",
        name: "Test vehicle",
        status: "Draft" as const,
        available: false,
      };
    const n = accept(
      s,
      command(s, {
        kind: "vehicle",
        record: draft,
        reason: "Synthetic register draft",
      }),
    );
    expect(vehicleAvailableAt(n, draft.id, "2027-02-15", 540, 720)).toBe(false);
    expect(
      assignmentProblems(n, {
        bookingIds: ["COL-B01-03"],
        driverId: "DRV-007",
        vehicleId: draft.id,
      }).join(" "),
    ).toContain("compatibility");
    expect(
      reduceBusiness(
        s,
        command(s, {
          kind: "vehicle",
          record: { ...draft, registration: "ga-2418-24" },
          reason: "Duplicate test",
        }),
        actor,
      ).result.message,
    ).toContain("already exists");
  });
  it("registration/history, readiness and fuel cannot be silently changed through vehicle profile editing", () => {
    const s = seedBusiness(),
      v = s.vehicles[0];
    for (const record of [
      { ...v, registration: "GA-9999-99" },
      { ...v, status: "Out of service" as const },
      { ...v, fuelType: "Diesel" as const, fuelVerified: true },
    ])
      expect(
        reduceBusiness(
          s,
          command(s, {
            kind: "vehicle",
            record,
            reason: "Attempt unsupported change",
          }),
          actor,
        ).result.ok,
      ).toBe(false);
    const n = accept(
      s,
      command(s, {
        kind: "vehicle",
        record: { ...v, notes: "Inspected profile", odometerKm: 12000 },
        reason: "Record known sample reading",
      }),
    );
    expect(n.assignments).toEqual(s.assignments);
    expect(
      reduceBusiness(
        n,
        command(n, {
          kind: "vehicle",
          record: {
            ...n.vehicles.find((x) => x.id === v.id)!,
            odometerKm: 11000,
          },
          reason: "Reverse reading",
        }),
        actor,
      ).result.message,
    ).toContain("Odometer");
  });
  it("global restriction blocks new dispatch and exposes unfinished physical work for investigation", () => {
    const seed = seedBusiness(),
      s = accept(seed, command(seed, issue())),
      n = accept(s, command(s, restriction()));
    expect(vehicleAvailableAt(n, "GA-2418-24", "2027-02-15", 540, 720)).toBe(
      false,
    );
    expect(
      assignmentProblems(n, {
        bookingIds: ["COL-B01-03"],
        driverId: "DRV-007",
        vehicleId: "GA-2418-24",
      }).join(" "),
    ).toContain("Vehicle unavailable");
    for (const key of [
      "assignments",
      "bookings",
      "progress",
      "bins",
      "tasks",
      "payments",
      "payReferences",
    ] as const)
      expect(n[key]).toEqual(seed[key]);
    expect(
      vehicleWork(n, "GA-2418-24").tasks.some((t) => t.id === "DEL-M5-01"),
    ).toBe(true);
    expect(
      operationalIssues(n).some((i) => i.id === "VEHICLE-ACCESS-GA-2418-24"),
    ).toBe(true);
  });
  it("dated maintenance periods constrain only their date/window and conflicting periods cannot be duplicated", () => {
    const seed = seedBusiness(),
      s = accept(seed, command(seed, issue())),
      n = accept(s, command(s, restriction(true)));
    expect(n.vehicles.find((v) => v.id === "GA-2418-24")?.available).toBe(true);
    expect(vehicleAvailableAt(n, "GA-2418-24", "2027-02-16", 540, 720)).toBe(
      false,
    );
    expect(vehicleAvailableAt(n, "GA-2418-24", "2027-02-15", 540, 720)).toBe(
      true,
    );
    const c = restriction(true);
    if (c.kind !== "restriction") throw Error("Fixture");
    expect(
      reduceBusiness(
        n,
        command(n, { ...c, record: { ...c.record, id: "OTHER" } }),
        actor,
      ).result.message,
    ).toContain("overlapping");
  });
  it("maintenance completion is separate from recovery and customer collection completion", () => {
    const seed = seedBusiness(),
      s = accept(seed, command(seed, issue())),
      restricted = accept(s, command(s, restriction()));
    expect(
      reduceBusiness(
        restricted,
        command(restricted, {
          kind: "restriction-end",
          restrictionId: "RESTRICT-TEST",
          reason: "Too early",
        }),
        actor,
      ).result.message,
    ).toContain("Complete all open");
    const done = accept(
      restricted,
      command(restricted, {
        kind: "maintenance-complete",
        maintenanceId: "MAINT-TEST",
        date: "2027-02-15",
        note: "Synthetic passed inspection",
      }),
    );
    expect(vehicleAvailableAt(done, "GA-2418-24", "2027-02-15", 540, 720)).toBe(
      false,
    );
    expect(done.progress).toEqual(seed.progress);
    const n = accept(
      done,
      command(done, {
        kind: "restriction-end",
        restrictionId: "RESTRICT-TEST",
        reason: "Review completed inspection and restore prior readiness",
      }),
    );
    expect(vehicleAvailableAt(n, "GA-2418-24", "2027-02-15", 540, 720)).toBe(
      true,
    );
    expect(n.progress).toEqual(seed.progress);
    expect(n.assignments).toEqual(seed.assignments);
    expect(n.fuelReferences).toEqual(seed.fuelReferences);
  });
  it("other open issues prevent recovery and failed/repeated maintenance actions cannot duplicate records", () => {
    const seed = seedBusiness(),
      s = accept(seed, command(seed, issue())),
      cmd = command(s, restriction());
    expect(
      reduceBusiness(s, cmd, actor, true).state.vehicleRestrictions,
    ).toHaveLength(0);
    let n = accept(s, cmd);
    expect(reduceBusiness(n, cmd, actor).result.duplicate).toBe(true);
    n = accept(n, command(n, issue("SECOND")));
    n = accept(
      n,
      command(n, {
        kind: "maintenance-complete",
        maintenanceId: "MAINT-TEST",
        date: "2027-02-15",
        note: "One issue finished",
      }),
    );
    expect(
      reduceBusiness(
        n,
        command(n, {
          kind: "restriction-end",
          restrictionId: "RESTRICT-TEST",
          reason: "Still unsafe",
        }),
        actor,
      ).result.ok,
    ).toBe(false);
  });
  it("fuel reference remains 20L issued with no inferred consumption, cost or stock; Diesel is not configured", () => {
    const s = seedBusiness();
    expect(s.fuelReferences[0]).toMatchObject({
      id: "FUEL-ISS-007",
      litresIssued: 20,
      fuelType: null,
      consumedLitres: null,
      costPesewas: null,
      stockBalanceLitres: null,
    });
    expect(fuelEligible(s.vehicles[0])).toBe(false);
    expect(s.vehicles.find((v) => v.id === "GA-3260-24")?.fuelType).toBeNull();
  });
  it("personnel/fleet capabilities, stale reviews and failed saves guard changes", () => {
    const s = seedBusiness(),
      cmd = command(s, employeeChange(s));
    expect(
      reduceBusiness(s, cmd, { ...actor, permissions: ["read", "fleet"] })
        .result.ok,
    ).toBe(false);
    expect(
      reduceBusiness(s, { ...cmd, expectedRevision: 1 }, actor).result.ok,
    ).toBe(false);
    expect(reduceBusiness(s, cmd, actor, true).state.persons).toEqual(
      s.persons,
    );
    expect(
      reduceBusiness(s, { ...cmd, reviewed: false } as Command, actor).result
        .ok,
    ).toBe(false);
  });
  it("schema3 migration retains all accepted data, hydrates without a write, then saves schema4 and resets", () => {
    const seed = seedBusiness(),
      old = legacySnapshot(seed, 3);
    old.revision = 11;
    old.bins = old.bins.map((b) =>
      b.id === "RET-FEB-02" ? { ...b, originalReturned: true } : b,
    );
    old.customers = old.customers.map((c) =>
      c.id === "CUS-AMA" ? { ...c, email: "saved.ama@example.test" } : c,
    );
    old.pricingVersions = old.pricingVersions.map((v) =>
      v.status === "Draft" ? { ...v, name: "Saved schema3 quote" } : v,
    );
    let raw = JSON.stringify({
        version: 3,
        dataset: "dumpiit-synthetic-demo",
        business: old,
      }),
      writes = 0;
    const original = raw,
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
    expect(raw).toBe(original);
    for (const key of [
      "assignments",
      "bookings",
      "progress",
      "payments",
      "customers",
      "subscriptions",
      "periods",
      "entitlements",
      "custodyEvents",
      "pricingVersions",
      "areaConfigs",
    ] as const)
      expect(m[key]).toEqual(old[key]);
    expect(m.bins).toEqual(old.bins);
    expect(m.revision).toBe(11);
    expect(store.execute(command(m, employeeChange(m))).ok).toBe(true);
    expect(JSON.parse(raw).version).toBe(14);
    expect(store.reset().ok).toBe(true);
    expect(decodeDemo(raw)).toEqual(seedBusiness());
  });
  it("corrupt employee links, duplicate registration, maintenance refs and fuel measurements are retained for recovery", () => {
    const s = seedBusiness();
    const bad = [
      {
        ...s,
        employees: s.employees.map((e) => ({ ...e, personId: "MISSING" })),
      },
      {
        ...s,
        vehicles: s.vehicles.map((v) => ({
          ...v,
          registration: s.vehicles[0].registration,
        })),
      },
      { ...s, maintenance: [{ ...s.maintenance[0], vehicleId: "MISSING" }] },
      {
        ...s,
        fuelReferences: [{ ...s.fuelReferences[0], consumedLitres: 20 }],
      },
    ];
    for (const data of bad)
      expect(() =>
        decodeDemo(
          JSON.stringify({
            version: 4,
            dataset: "dumpiit-synthetic-demo",
            business: data,
          }),
        ),
      ).toThrow();
  });
});

