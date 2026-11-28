import { describe, it, expect } from "vitest";
import { seedBusiness } from "../data/seed";
import { encodeDemo, decodeDemo, validBusiness } from "../data/persistence";
import { createWorkspaceStore, MOCK_SESSION_KEY } from "../data/store";
import { legacySnapshot } from "./legacy";
import { supportMigrationFixture, supportApply } from "./supportFixtures";
import {
  administrationActor as full,
  administrationApply,
  administrationCommand,
  existingAction,
  importInput,
} from "./administrationFixtures";
import {
  reduceBusiness,
  administrationProblems,
  staffDirectory,
  staffGrant,
  effectiveActor,
  profilePermissions,
  permissionPresets,
  driverWorkspaceAccess,
  routeRequirement,
  currentSettings,
  settingFingerprint,
  settingProposals,
  parseSyntheticCsv,
  importPreview,
  importFingerprint,
  importCategories,
  inventoryRecords,
  binView,
  backgroundJobs,
  jobFingerprint,
  mediaTasks,
  mediaCleanupSummary,
  ackTargets,
  financialSnapshot,
  adjustmentSource,
  auditScopeAllowed,
  auditSourceHref,
  type BusinessState,
  type AdministrationChange,
  type Actor,
  type SettingProposal,
} from "@dumpiit/domain";
const grantId = (s: BusinessState) =>
  staffDirectory(s).find((p) => p.employeeId === "EMP-DEMO-011")!.id;
const note =
  "Reviewed synthetic test action; accepted source work remains independent.";
function change(s: BusinessState, c: AdministrationChange) {
  const next = administrationApply(s, c);
  expect(validBusiness(next), c.kind).toBe(true);
  expect(decodeDemo(encodeDemo(next))).toEqual(next);
  return next;
}
function sources(s: BusinessState) {
  const {
    administrationEvents,
    auditSnapshots,
    acceptedIds,
    activity,
    revision,
    ...rest
  } = s;
  void administrationEvents;
  void auditSnapshots;
  void acceptedIds;
  void activity;
  void revision;
  return rest;
}
function grant(s: BusinessState) {
  return change(s, {
    kind: "staff-grant",
    staffId: grantId(s),
    capabilities: permissionPresets["Expense entry fixture"],
    scope: "Synthetic workspace",
    authority: "TEST-ACCESS-M15",
    note,
  });
}
function proposal(
  s: BusinessState,
  id = "CFG-TEST",
  key: SettingProposal["key"] = "Support email",
  value = "office.support@example.test",
): SettingProposal {
  return {
    id,
    key,
    value,
    policy: "O3",
    fingerprint: settingFingerprint(s),
    note,
  };
}
function propose(s: BusinessState, p = proposal(s)) {
  return change(s, { kind: "setting-propose", record: p, note });
}
function jobAction(
  s: BusinessState,
  c:
    | Omit<
        Extract<AdministrationChange, { kind: "job-retry" }>,
        "fingerprint" | "note"
      >
    | Omit<
        Extract<AdministrationChange, { kind: "job-result" }>,
        "fingerprint" | "note"
      >,
) {
  return change(s, { ...c, fingerprint: jobFingerprint(s, c.jobId), note });
}
function startTask(
  s: BusinessState,
  taskId = "CLEANUP:COL-M5-01",
  attemptId = "CLEAN-TEST-01",
) {
  return change(s, { kind: "media-start", taskId, attemptId, note });
}
function ack(
  s: BusinessState,
  taskId: string,
  target: (typeof ackTargets)[number],
  outcome: "Acknowledged" | "Failed" = "Acknowledged",
) {
  const t = mediaTasks(s).find((t) => t.id === taskId)!;
  return change(s, {
    kind: "media-ack",
    taskId,
    attemptId: t.attemptId,
    target,
    outcome,
    evidence: "TEST-CLEANUP:" + target.replace(/ /g, "-"),
    note,
  });
}
describe("A70–A75 canonical administration", () => {
  it("expired invitation metadata creates no person, access or communication", () => {
    const before = seedBusiness(),
      s = change(before, {
        kind: "invite-draft",
        invitationId: "INVITE-EXPIRED-TEST",
        staffId: grantId(before),
        expired: true,
        note,
      });
    expect(staffGrant(s, grantId(s)).active).toBe(false);
    expect(sources(s)).toEqual(sources(before));
    expect(s.administrationEvents[0].change.kind).toBe("invite-draft");
  });
  it("access acceptance requires re-authentication evidence and saves no mock code", () => {
    const s = seedBusiness(),
      cmd = administrationCommand(s, {
        kind: "staff-grant",
        staffId: grantId(s),
        capabilities: ["read"],
        scope: "Synthetic workspace",
        authority: "TEST-ACCESS-M15",
        note,
      });
    const denied = reduceBusiness(s, { ...cmd, reauthenticated: false }, full);
    expect(denied.result.message).toContain("Re-authenticate");
    expect(denied.state).toEqual(s);
    const accepted = reduceBusiness(s, cmd, full);
    expect(accepted.result.ok).toBe(true);
    expect(JSON.stringify(accepted.state.administrationEvents)).not.toContain(
      "246810",
    );
  });
  it("Recovery projects actual A68 attempt/correlation state through processing, unknown delivery and explicit receipt", () => {
    let s = seedBusiness();
    const before = sources(s);
    s = supportApply(s, {
      kind: "notification-retry",
      notificationId: "NOT-SUP-DEMO-02",
      attemptId: "ATT-PROJECTED-M15",
      note,
    });
    s = supportApply(s, {
      kind: "notification-transition",
      notificationId: "NOT-SUP-DEMO-02",
      attemptId: "ATT-PROJECTED-M15",
      action: "Start",
      evidence: "",
      note,
    });
    let job = backgroundJobs(s).find(
      (j) => j.id === "JOB-NOTIFY:NOT-SUP-DEMO-02",
    )!;
    expect(job.state).toBe("Processing");
    expect(job.attempts.at(-1)?.id).toBe("ATT-PROJECTED-M15");
    expect(job.correlation).toContain("NOT-SUP-DEMO-02");
    s = supportApply(s, {
      kind: "notification-transition",
      notificationId: "NOT-SUP-DEMO-02",
      attemptId: "ATT-PROJECTED-M15",
      action: "Sent",
      evidence: "TEST-TRANSPORT:M15",
      note,
    });
    expect(backgroundJobs(s).find((j) => j.id === job.id)?.state).toBe(
      "Unknown outcome",
    );
    s = supportApply(s, {
      kind: "notification-transition",
      notificationId: "NOT-SUP-DEMO-02",
      attemptId: "ATT-PROJECTED-M15",
      action: "Delivery confirmed",
      evidence: "TEST-DELIVERY:M15-RECEIPT-01",
      note,
    });
    job = backgroundJobs(s).find((j) => j.id === job.id)!;
    expect(job.state).toBe("Completed with evidence");
    const { supportEvents, ...afterSources } = sources(s);
    const { supportEvents: oldSupport, ...beforeSources } = before;
    void supportEvents;
    void oldSupport;
    expect(afterSources).toEqual(beforeSources);
  });
  it("retains restricted mock identity/scope across reloads and tabs; corrupt metadata fails closed", () => {
    const values = new Map<string, string>(),
      port = {
        getItem: (k: string) => values.get(k) ?? null,
        setItem: (k: string, v: string) => {
          values.set(k, v);
        },
      };
    const first = createWorkspaceStore(port, port);
    first.update({ profile: "support" });
    const second = createWorkspaceStore(port, port);
    expect(second.actor().permissions).not.toContain("finance-read");
    expect(second.getSnapshot().profile).toBe("support");
    first.update({ session: "signed-out" });
    second.refreshSession();
    expect(second.actor().active).toBe(false);
    values.set(MOCK_SESSION_KEY, "invalid-json");
    expect(createWorkspaceStore(port, port).getSnapshot().session).toBe(
      "signed-out",
    );
  });
  it("a removed employee grant cannot fall back to bootstrap privileges after an owner reset", () => {
    const s = grant(seedBusiness()),
      employee = grantId(s),
      scoped: Actor = {
        id: employee,
        active: true,
        permissions: profilePermissions("full"),
        assignmentRequired: true,
      };
    expect(effectiveActor(s, scoped).permissions).not.toContain(
      "access-manage",
    );
    expect(effectiveActor(seedBusiness(), scoped).active).toBe(false);
    expect(
      effectiveActor(seedBusiness(), { ...scoped, assignmentRequired: false })
        .active,
    ).toBe(false);
  });
  it("adds empty journals without copying identities or source records", () => {
    const s = seedBusiness();
    expect(validBusiness(s)).toBe(true);
    expect(s.administrationEvents).toEqual([]);
    expect(s.auditSnapshots).toEqual([]);
    expect(
      staffDirectory(s).find((p) => p.driverId === "DRV-007")?.employeeId,
    ).toBe("EMP-007");
    expect(staffGrant(s, grantId(s)).active).toBe(false);
  });
  it("accepts a narrow employee expense assignment without payroll, approval, Driver or deletion authority", () => {
    const before = seedBusiness(),
      s = grant(before),
      actor = effectiveActor(s, { ...full, id: grantId(s) });
    expect(actor.active).toBe(true);
    expect(actor.permissions).toEqual(
      permissionPresets["Expense entry fixture"],
    );
    for (const p of [
      "payroll-pay",
      "report-approve",
      "driver-access",
      "privacy-evidence",
      "access-manage",
    ])
      expect(actor.permissions).not.toContain(p);
    expect(sources(s)).toEqual(sources(before));
    expect(s.auditSnapshots).toHaveLength(1);
  });
  it("rejects bootstrap-owner replacement, unsupported capability combinations and inactive employment grants", () => {
    const s = seedBusiness();
    for (const c of [
      {
        kind: "staff-revoke",
        staffId: full.id,
        authority: "TEST-ACCESS-M15",
        note,
      },
      {
        kind: "staff-grant",
        staffId: grantId(s),
        capabilities: ["read", "report-approve"],
        scope: "Synthetic workspace",
        authority: "TEST-ACCESS-M15",
        note,
      },
    ] as AdministrationChange[])
      expect(administrationProblems(s, c, full).length).toBeGreaterThan(0);
    const inactive = {
      ...s,
      employees: s.employees.map((e) =>
        e.id === "EMP-DEMO-011"
          ? { ...e, status: "Inactive sample" as const }
          : e,
      ),
    };
    expect(
      administrationProblems(
        inactive,
        {
          kind: "staff-grant",
          staffId: grantId(s),
          capabilities: ["read"],
          scope: "Synthetic workspace",
          authority: "TEST-ACCESS-M15",
          note,
        },
        full,
      ).join(),
    ).toContain("Inactive");
  });
  it("revalidates an existing grant at mutation time and revocation rejects a stale privileged actor", () => {
    let s = grant(seedBusiness());
    const stale = effectiveActor(s, { ...full, id: grantId(s) });
    s = change(s, {
      kind: "staff-revoke",
      staffId: grantId(s),
      authority: "TEST-ACCESS-M15",
      note,
    });
    const denied = reduceBusiness(
      s,
      {
        ...administrationCommand(s, {
          kind: "backup-evidence",
          evidence: "TEST-BACKUP:X",
          restoreEvidence: "",
          note,
        }),
        reviewedActorId: stale.id,
      },
      stale,
    );
    expect(denied.result.ok).toBe(false);
    expect(denied.state).toEqual(s);
    expect(effectiveActor(s, stale).active).toBe(false);
  });
  it("revokes actual Yaw Driver access while retaining employment, job history, salaries, floats and custody", () => {
    const before = seedBusiness(),
      s = existingAction(before, {
        type: "people",
        reviewed: true,
        change: {
          kind: "driver-access",
          driverId: "DRV-007",
          authorised: false,
          reason: note,
        },
      });
    expect(driverWorkspaceAccess(s, "DRV-007")).toBe(false);
    for (const k of [
      "employees",
      "persons",
      "bookings",
      "assignments",
      "progress",
      "bins",
      "treasuryBase",
      "treasuryEvents",
      "financialEvents",
      "inventoryEvents",
    ] as const)
      expect(s[k], k).toEqual(before[k]);
    expect(
      staffGrant(s, staffDirectory(s).find((p) => p.driverId === "DRV-007")!.id)
        .active,
    ).toBe(false);
    const attempt = reduceBusiness(
      s,
      {
        type: "assign",
        id: "DENIED-YAW",
        time: "2027-02-19T14:00:00Z",
        expectedRevision: s.revision,
        bookingIds: ["COL-B01-03"],
        driverId: "DRV-007",
        vehicleId: "GA-2418-24",
      },
      full,
    );
    expect(attempt.result.ok).toBe(false);
    for (const k of [
      "bookings",
      "assignments",
      "drivers",
      "employees",
      "bins",
      "progress",
      "treasuryEvents",
      "acceptedIds",
      "activity",
      "auditSnapshots",
    ] as const)
      expect(attempt.state[k], k).toEqual(s[k]);
    expect(attempt.state.revision).toBe(s.revision + 1);
    expect(attempt.state.attempts).toHaveLength(s.attempts.length + 1);
    expect(attempt.state.attempts.at(-1)?.outcome).toBe("Rejected");
  });
  it("separates direct salary/finance routes and denies mutations for ordinary Support", () => {
    const s = seedBusiness(),
      actor: Actor = { ...full, permissions: profilePermissions("support") };
    for (const path of [
      "/salary-periods/SAL-FEB-DEMO-01",
      "/financial-adjustments",
      "/refunds/RF-DEMO-01",
      "/roles",
      "/media-cleanup",
    ])
      expect(actor.permissions).not.toContain(routeRequirement(path));
    expect(routeRequirement("/customers/CUS-AMA")).toBe("customer-read");
    const out = reduceBusiness(
      s,
      administrationCommand(s, {
        kind: "backup-evidence",
        evidence: "TEST-BACKUP:X",
        restoreEvidence: "",
        note,
      }),
      actor,
    );
    expect(out.result.ok).toBe(false);
    expect(out.state).toEqual(s);
  });
  it("rejects a changed acting session and stale review without accepted audit effects", () => {
    const s = seedBusiness(),
      cmd = administrationCommand(s, {
        kind: "setting-propose",
        record: proposal(s),
        note,
      });
    expect(
      reduceBusiness(
        s,
        { ...cmd, reviewedActorId: "previous@example.test" },
        full,
      ).result.ok,
    ).toBe(false);
    expect(reduceBusiness({ ...s, revision: 1 }, cmd, full).result.ok).toBe(
      false,
    );
    expect(s.auditSnapshots).toEqual([]);
  });
  it("captures an actual source-backed financial classification correction before/after without rewriting180 or its original200", () => {
    let s = seedBusiness();
    const before = s.purchasingEvents;
    s = existingAction(s, {
      type: "reporting",
      reviewed: true,
      change: {
        kind: "adjustment-propose",
        record: {
          id: "ADJ-AUDIT-TEST",
          sourceType: "Expense",
          sourceId: "EXP-NET-DEMO-01",
          kind: "Category mapping",
          category: "Software and communication",
          proposedPesewas: 18000,
          fingerprint: adjustmentSource(s, "Expense", "EXP-NET-DEMO-01")
            .fingerprint,
          evidence: "TEST-ORIGINAL-CLASSIFICATION",
          reason: note,
        },
        note,
      },
    });
    s = existingAction(s, {
      type: "reporting",
      reviewed: true,
      change: {
        kind: "adjustment-approve",
        adjustmentId: "ADJ-AUDIT-TEST",
        authority: "APP-B12-NET-CATEGORY",
        evidence: "B12-NET-CATEGORY-EVIDENCE",
        note,
      },
    });
    const a = s.auditSnapshots.at(-1)!;
    expect(a.actor).toBe(full.id);
    expect(a.sourceId).toBe("ADJ-AUDIT-TEST");
    expect(a.before.state).toBe("pending");
    expect(a.after.state).toBe("approve");
    expect(a.after.sourceCurrentPesewas).toBe(18000);
    expect(a.after.sourceOriginalPesewas).toBe(20000);
    expect(a.after.reportingCategory).toBe("Software and communication");
    expect(s.purchasingEvents).toEqual(before);
    expect(validBusiness(s)).toBe(true);
  });
  it("duplicate accepted command adds no second audit effect and sensitive audit scope is enforced", () => {
    const s = seedBusiness(),
      cmd = administrationCommand(s, {
        kind: "setting-propose",
        record: proposal(s),
        note,
      }),
      out = reduceBusiness(s, cmd, full),
      dup = reduceBusiness(out.state, cmd, full);
    expect(dup.result.duplicate).toBe(true);
    expect(dup.state).toEqual(out.state);
    expect(
      auditScopeAllowed(
        s,
        { family: "treasury", sourceId: "SALPAY-YAW-500" },
        { ...full, permissions: profilePermissions("read-only") },
      ),
    ).toBe(false);
  });
  it("audit source navigation reuses canonical assignments, custody, pricing, settlement, support, stock and fuel owners", () => {
    const s = supportMigrationFixture(),
      assignment = s.assignments[0];
    expect(auditSourceHref(s, assignment.id)).toBe(
      "/bookings/" + assignment.bookingIds[0],
    );
    for (const [id, path] of [
      ["RET-FEB-02", "/returns/RET-FEB-02"],
      ["GA-2418-24", "/vehicles/GA-2418-24"],
      ["SET-DEMO-02", "/settlements/SET-DEMO-02"],
      ["SUP-B13-DEMO-01", "/support/SUP-B13-DEMO-01"],
      ["NOT-SUP-DEMO-02", "/notifications?notification=NOT-SUP-DEMO-02"],
      ["REPORT-FR-60", "/fuel-purchases?request=REPORT-FR-60"],
      [s.plans[0].id, "/plans/" + s.plans[0].id],
      [s.pricingVersions[0].id, "/pricing/" + s.pricingVersions[0].id],
      [s.areas[0].id, "/areas/" + s.areas[0].id],
      [
        inventoryRecords(s).items[0].id,
        "/stock/" + inventoryRecords(s).items[0].id,
      ],
    ])
      expect(auditSourceHref(s, id), id).toBe(path);
    expect(auditSourceHref(s, "MISSING-SOURCE")).toBeNull();
  });
  it("new salary confirmations bind canonical payment and period; historical action references still resolve without rewriting history", () => {
    const s = supportMigrationFixture();
    const a = s.auditSnapshots.find(
      (x) => x.action === "treasury:salary-confirm",
    )!;
    expect(a.sourceId).toBe("SALPAY-YAW-500");
    expect(a.before.paymentState).toBe("process");
    expect(a.after.paymentState).toBe("confirm");
    expect(a.after.confirmedPaidPesewas).toBeGreaterThan(
      a.before.confirmedPaidPesewas as number,
    );
    expect(auditSourceHref(s, a.sourceId)).toBe(
      "/salary-periods/SAL-FEB-DEMO-01",
    );
    expect(auditSourceHref(s, a.id)).toBe("/salary-periods/SAL-FEB-DEMO-01");
    expect(validBusiness(s)).toBe(true);
  });
  it("keeps redacted failed/rejected attempts session-local while accepted business state remains untouched", () => {
    const store = createWorkspaceStore();
    store.update({ profile: "support" });
    const before = store.getSnapshot().business;
    expect(
      store.execute(
        administrationCommand(before, {
          kind: "backup-evidence",
          evidence: "TEST-BACKUP:X",
          restoreEvidence: "",
          note,
        }),
      ).ok,
    ).toBe(false);
    expect(store.getSnapshot().business).toEqual(before);
    expect(store.getSnapshot().auditObservations[0].outcome).toBe("Rejected");
    expect(JSON.stringify(store.getSnapshot().auditObservations)).not.toContain(
      "TEST-BACKUP:X",
    );
  });
  it("accepts only a safe contact revision and preserves source prices, slots, access, messages and obligations", () => {
    const before = seedBusiness();
    let s = propose(before);
    s = change(s, {
      kind: "setting-accept",
      proposalId: "CFG-TEST",
      authority: "TEST-CONTACT-M15",
      note,
    });
    expect(currentSettings(s).supportEmail).toBe("office.support@example.test");
    expect(currentSettings(s).version).toBe(2);
    expect(sources(s)).toEqual(sources(before));
    expect(settingProposals(s)[0].state).toContain("Accepted");
    expect(s.administrationEvents[0].change.kind).toBe("setting-propose");
  });
  it("leaves timezone/O3 changes proposed, blocks publication and records rejection without repricing or rescheduling", () => {
    const before = seedBusiness();
    let s = propose(
      before,
      proposal(
        before,
        "POLICY-TEST",
        "Policy proposal",
        "Proposed review of moved-visit treatment",
      ),
    );
    expect(
      administrationProblems(
        s,
        {
          kind: "setting-accept",
          proposalId: "POLICY-TEST",
          authority: "TEST-CONTACT-M15",
          note,
        },
        full,
      ).join(),
    ).toContain("unresolved");
    s = change(s, {
      kind: "setting-reject",
      proposalId: "POLICY-TEST",
      authority: "TEST-CONTACT-M15",
      note,
    });
    expect(settingProposals(s)[0].state).toContain("Rejected");
    expect(sources(s)).toEqual(sources(before));
    expect(currentSettings(s).supportEmail).toBe("support@example.test");
  });
  it("a competing accepted contact invalidates an older undecided proposal", () => {
    let s = seedBusiness();
    s = propose(s, proposal(s, "CONTACT-OLD"));
    s = propose(
      s,
      proposal(s, "CONTACT-NEW", "Support email", "new.contact@example.test"),
    );
    s = change(s, {
      kind: "setting-accept",
      proposalId: "CONTACT-NEW",
      authority: "TEST-CONTACT-M15",
      note,
    });
    expect(
      administrationProblems(
        s,
        {
          kind: "setting-accept",
          proposalId: "CONTACT-OLD",
          authority: "TEST-CONTACT-M15",
          note,
        },
        full,
      ).join(),
    ).toContain("newer contact");
  });
  it("parses actual UTF-8 CSV with BOM, quoted commas/newlines and escaped quotes", () => {
    expect(
      parseSyntheticCsv('\uFEFFid,name\r\nA1,"Test, ""quoted""\nname"\r\n'),
    ).toEqual({
      headers: ["id", "name"],
      rows: [["A1", 'Test, "quoted"\nname']],
    });
  });
  it.each([
    "id,id\nA,B",
    "id,name\nA",
    'id,name\nA,"bad',
    "__proto__,id\nx,y",
    'id,name\nA,"ok"bad',
  ])("rejects malformed CSV source: %s", (csv) => {
    expect(() => parseSyntheticCsv(csv)).toThrow();
  });
  it("enforces byte, row and field limits before accepting input", () => {
    for (const csv of [
      "id,name\n" +
        Array.from({ length: 101 }, (_, i) => "ID" + i + ",Test").join("\n"),
      "id,name\nA," + "x".repeat(1501),
      "id,name\n" + "x".repeat(70000),
    ])
      expect(() => parseSyntheticCsv(csv)).toThrow();
  });
  it("requires real nonduplicated field mappings and refuses missing source headers", () => {
    const s = seedBusiness(),
      input = importInput(s, "Company bins");
    input.mapping.size = "unknown";
    expect(importPreview(s, input, full).errors.join()).toContain("Map every");
    input.mapping = { id: "id", size: "id", unit: "unit" };
    expect(importPreview(s, input, full).errors.length).toBeGreaterThan(0);
  });
  it("company-bin partial import creates exactly one canonical unknown-condition asset and no customer allocation", () => {
    const before = seedBusiness(),
      input = importInput(before, "Company bins"),
      preview = importPreview(before, input, full);
    expect(preview.rows.map((r) => r.status)).toEqual([
      "Duplicate skipped",
      "Accepted candidate",
      "Invalid rejected",
    ]);
    const s = change(before, { kind: "import-accept", input, note });
    expect(s.physicalBins).toHaveLength(before.physicalBins.length + 1);
    expect(binView(s, "DMP-M15-001")?.condition).toBe("Unknown");
    expect(binView(s, "DMP-M15-001")?.available).toBe(false);
    expect(s.bins).toEqual(before.bins);
    expect(s.payments).toEqual(before.payments);
    expect(s.administrationEvents[0].importRows).toHaveLength(3);
  });
  it.each(importCategories)(
    "validates and applies the safe %s sample using canonical identity boundaries",
    (category) => {
      const before = seedBusiness(),
        input = importInput(before, category),
        preview = importPreview(before, input, full);
      expect(preview.errors).toEqual([]);
      expect(
        preview.rows.some(
          (r) =>
            r.status === "Accepted candidate" || r.status === "Review required",
        ),
        JSON.stringify(preview.rows),
      ).toBe(true);
      const s = change(before, { kind: "import-accept", input, note });
      expect(s.bookings).toEqual(before.bookings);
      expect(s.financialEvents).toEqual(before.financialEvents);
      expect(s.entitlementEvents).toEqual(before.entitlementEvents);
      if (category === "Drivers") {
        expect(s.drivers.at(-1)?.authorised).toBe(false);
        expect(s.drivers.at(-1)?.employeeId).toBe("EMP-DEMO-011");
      }
      if (category === "Consumable stock")
        expect(inventoryRecords(s).items.at(-1)?.status).toBe("Draft");
    },
  );
  it("repeated batch/new-batch duplicate IDs cannot create another canonical asset", () => {
    let s = seedBusiness();
    const input = importInput(s, "Company bins", "IMP-REPEAT");
    s = change(s, { kind: "import-accept", input, note });
    expect(
      administrationProblems(
        s,
        {
          kind: "import-accept",
          input: {
            ...input,
            fingerprint: importFingerprint(s, input.category),
          },
          note,
        },
        full,
      ).join(),
    ).toContain("already accepted");
    const next = importInput(s, "Company bins", "IMP-REPEAT-NEXT");
    expect(
      importPreview(s, next, full).rows.filter(
        (r) => r.status === "Accepted candidate",
      ),
    ).toHaveLength(0);
  });
  it("rejects existing person/Driver linkage, normalized vehicle registration and non-synthetic contacts", () => {
    const s = seedBusiness();
    const employee = importInput(s, "Employees");
    employee.content =
      "id,personId,name,email\nEMP-NEW," +
      s.employees.find((e) => e.id === "EMP-007")!.personId +
      ",Unrelated clone,clone@example.test";
    expect(importPreview(s, employee, full).rows[0].status).toBe(
      "Invalid rejected",
    );
    const driver = importInput(s, "Drivers");
    driver.content = "id,employeeId\nDRV-CLONE,EMP-007";
    expect(importPreview(s, driver, full).rows[0].status).toBe(
      "Invalid rejected",
    );
    const vehicle = importInput(s, "Vehicles");
    vehicle.content = "id,registration,name\nVEH-CLONE,GA241824,Vehicle clone";
    expect(importPreview(s, vehicle, full).rows[0].status).toBe(
      "Invalid rejected",
    );
    const customer = importInput(s, "Customers");
    customer.content = customer.content.replace(
      "import.customer@example.test",
      "person@gmail.com",
    );
    expect(importPreview(s, customer, full).rows[0].status).toBe(
      "Invalid rejected",
    );
  });
  it("accepts an unposted synthetic opening worksheet without income, expense, account or stock effects; duplicate source cannot recur", () => {
    const before = seedBusiness();
    const s = change(before, {
      kind: "import-accept",
      input: importInput(before, "Opening balances"),
      note,
    });
    expect(sources(s)).toEqual(sources(before));
    expect(financialSnapshot(s, "Operational source")).toEqual(
      financialSnapshot(before, "Operational source"),
    );
    const input = importInput(s, "Opening balances");
    input.content = input.content.replace("OB-M15-TEST", "OB-DIFFERENT-ID");
    expect(importPreview(s, input, full).rows[0].status).toBe(
      "Invalid rejected",
    );
    expect(s.administrationEvents[0].importRows?.[0].status).toBe(
      "Review required",
    );
  });
  it("stock openings use exact units separately from pesewas and an existing receipt is never another opening", () => {
    const s = seedBusiness(),
      item = inventoryRecords(s).items.find((i) => i.type === "Consumable")!,
      input = importInput(s, "Opening balances");
    input.content =
      "id,kind,accountId,amountPesewas,quantity,unit,sourceReference\nOB-STOCK,Stock," +
      item.id +
      ",,10," +
      item.unit +
      ",TEST-COUNT-SOURCE";
    expect(importPreview(s, input, full).rows[0].status).toBe(
      "Review required",
    );
    input.content = input.content.replace(",10,", ",10.5,");
    expect(importPreview(s, input, full).rows[0].status).toBe(
      "Invalid rejected",
    );
  });
  it("mock failed import save publishes no partial canonical rows or parent/child audit and the reviewed retry accepts once", () => {
    const store = createWorkspaceStore(),
      before = store.getSnapshot().business,
      cmd = administrationCommand(before, {
        kind: "import-accept",
        input: importInput(before, "Company bins"),
        note,
      });
    store.update({ nextWriteFailure: true });
    expect(store.execute(cmd).ok).toBe(false);
    expect(store.getSnapshot().business).toEqual(before);
    expect(store.execute(cmd).ok).toBe(true);
    const saved = store.getSnapshot().business;
    expect(store.execute(cmd).duplicate).toBe(true);
    expect(store.getSnapshot().business).toEqual(saved);
    expect(saved.physicalBins).toHaveLength(before.physicalBins.length + 1);
  });
  it("recovery retains the original failure/correlation; pending/processing/evidenced completion create no business effects", () => {
    const before = seedBusiness();
    let s = jobAction(before, {
      kind: "job-retry",
      jobId: "JOB-SCHEDULE-M15",
      attemptId: "ATT-SCHEDULE-TEST",
    });
    expect(
      backgroundJobs(s).find((j) => j.id === "JOB-SCHEDULE-M15")?.state,
    ).toBe("Retry pending");
    s = jobAction(s, {
      kind: "job-result",
      jobId: "JOB-SCHEDULE-M15",
      attemptId: "ATT-SCHEDULE-TEST",
      state: "Processing",
      evidence: "",
    });
    expect(sources(s)).toEqual(sources(before));
    s = jobAction(s, {
      kind: "job-result",
      jobId: "JOB-SCHEDULE-M15",
      attemptId: "ATT-SCHEDULE-TEST",
      state: "Completed with evidence",
      evidence: "TEST-JOB:SCHEDULE-READBACK",
    });
    const job = backgroundJobs(s).find((j) => j.id === "JOB-SCHEDULE-M15")!;
    expect(job.attempts.map((a) => a.state)).toEqual([
      "Failed",
      "Completed with evidence",
    ]);
    expect(job.attempts[1].previousId).toBe(job.attempts[0].id);
    expect(sources(s)).toEqual(sources(before));
    expect(
      administrationProblems(
        s,
        {
          kind: "job-retry",
          jobId: job.id,
          attemptId: "ATT-AGAIN",
          fingerprint: jobFingerprint(s, job.id),
          note,
        },
        full,
      ).length,
    ).toBeGreaterThan(0);
  });
  it("unknown financial and custody-conflict jobs cannot be blindly retried", () => {
    const s = seedBusiness();
    for (const job of backgroundJobs(s).filter((j) =>
      ["Unknown outcome", "Conflict requiring review"].includes(j.state),
    )) {
      expect(
        administrationProblems(
          s,
          {
            kind: "job-retry",
            jobId: job.id,
            attemptId: "ATT-BLIND",
            fingerprint: jobFingerprint(s, job.id),
            note,
          },
          full,
        ).length,
      ).toBeGreaterThan(0);
    }
  });
  it("failed and unknown retry outcomes stay distinct and missing evidence cannot complete", () => {
    let s = seedBusiness();
    s = jobAction(s, {
      kind: "job-retry",
      jobId: "JOB-CSV-M15",
      attemptId: "ATT-CSV-TEST",
    });
    s = jobAction(s, {
      kind: "job-result",
      jobId: "JOB-CSV-M15",
      attemptId: "ATT-CSV-TEST",
      state: "Processing",
      evidence: "",
    });
    expect(
      administrationProblems(
        s,
        {
          kind: "job-result",
          jobId: "JOB-CSV-M15",
          attemptId: "ATT-CSV-TEST",
          state: "Completed with evidence",
          evidence: "",
          fingerprint: jobFingerprint(s, "JOB-CSV-M15"),
          note,
        },
        full,
      ).join(),
    ).toContain("evidence");
    s = jobAction(s, {
      kind: "job-result",
      jobId: "JOB-CSV-M15",
      attemptId: "ATT-CSV-TEST",
      state: "Unknown outcome",
      evidence: "TEST-JOB:OUTCOME-UNCERTAIN",
    });
    expect(backgroundJobs(s).find((j) => j.id === "JOB-CSV-M15")?.state).toBe(
      "Unknown outcome",
    );
    expect(
      administrationProblems(
        s,
        {
          kind: "job-retry",
          jobId: "JOB-CSV-M15",
          attemptId: "ATT-BLIND-2",
          fingerprint: jobFingerprint(s, "JOB-CSV-M15"),
          note,
        },
        full,
      ).length,
    ).toBeGreaterThan(0);
  });
  it("backup verification does not assert a restore test or alter business records", () => {
    const before = seedBusiness(),
      s = change(before, {
        kind: "backup-evidence",
        evidence: "TEST-BACKUP:METADATA-ONLY",
        restoreEvidence: "",
        note,
      });
    expect(sources(s)).toEqual(sources(before));
    const c = s.administrationEvents[0].change;
    expect(c.kind === "backup-evidence" && c.restoreEvidence).toBe("");
  });
  it("actual accepted collection completion triggers a source-linked media task while washing and return remain owed", () => {
    let s = seedBusiness();
    s = existingAction(s, {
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
      s = existingAction(s, {
        type: "progress",
        bookingId: "COL-B01-03",
        phase,
        note,
        wasteEmptied: phase === "Completed",
        originalTaken: phase === "Completed",
      });
    const t = mediaTasks(s).find((t) => t.bookingId === "COL-B01-03")!;
    expect(t.completionId).toBe(s.auditSnapshots.at(-1)!.id);
    expect(t.state).toBe("Queued");
    expect(s.bins.find((b) => b.binId === "DMP-M04")?.originalReturned).toBe(
      false,
    );
    expect(validBusiness(s)).toBe(true);
  });
  it("original storage acknowledgement alone stays incomplete and cannot complete another physical service", () => {
    const before = seedBusiness();
    let s = startTask(before);
    s = ack(s, "CLEANUP:COL-M5-01", "Original storage");
    const t = mediaTasks(s).find((t) => t.id === "CLEANUP:COL-M5-01")!;
    expect(t.ack["Original storage"]).toBe("Acknowledged");
    expect(t.ack["Derivative copies"]).toBe("Pending");
    expect(t.state).toBe("Processing");
    expect(mediaCleanupSummary(s, t.bookingId)).toContain("incomplete");
    const job = backgroundJobs(s).find((j) => j.id === "JOB-MEDIA:" + t.id)!;
    expect(job.state).toBe(t.state);
    expect(job.correlation).toContain(t.completionId);
    expect(job.attempts.at(-1)?.id).toBe(t.attemptId);
    expect(job.attempts.at(-1)?.evidence).toContain(
      "Original storage / Acknowledged",
    );
    expect(job.attempts.at(-1)?.state).toBe("Processing");
    expect(sources(s)).toEqual(sources(before));
  });
  it("only all required acknowledgements complete the isolated study while the canonical main task stays incomplete", () => {
    let s = change(seedBusiness(), {
      kind: "media-study",
      bookingId: "COL-M5-01",
      note,
    });
    const id = "TEST-ALL-ACKS:COL-M5-01";
    s = startTask(s, id);
    s = ack(s, id, "Original storage");
    s = ack(s, id, "Derivative copies");
    expect(mediaTasks(s).find((t) => t.id === id)?.state).toBe("Processing");
    s = ack(s, id, "Device cache");
    expect(mediaTasks(s).find((t) => t.id === id)?.state).toBe(
      "Completed with evidence",
    );
    expect(mediaTasks(s).find((t) => t.id === "CLEANUP:COL-M5-01")?.state).toBe(
      "Queued",
    );
  });
  it("failed acknowledgement is not success, retry retains old correlation and does not repeat acknowledged targets", () => {
    let s = startTask(seedBusiness());
    s = ack(s, "CLEANUP:COL-M5-01", "Original storage");
    s = ack(s, "CLEANUP:COL-M5-01", "Derivative copies", "Failed");
    expect(
      mediaTasks(s).find((t) => !t.study && t.bookingId === "COL-M5-01")?.state,
    ).toBe("Failed");
    s = change(s, {
      kind: "media-retry",
      taskId: "CLEANUP:COL-M5-01",
      attemptId: "CLEAN-TEST-02",
      note,
    });
    expect(mediaTasks(s).find((t) => t.id === "CLEANUP:COL-M5-01")?.state).toBe(
      "Retry pending",
    );
    s = startTask(s, "CLEANUP:COL-M5-01", "CLEAN-TEST-02");
    const c: AdministrationChange = {
      kind: "media-ack",
      taskId: "CLEANUP:COL-M5-01",
      attemptId: "CLEAN-TEST-02",
      target: "Original storage",
      outcome: "Acknowledged",
      evidence: "TEST-CLEANUP:REPEATED",
      note,
    };
    expect(administrationProblems(s, c, full).length).toBeGreaterThan(0);
    s = ack(s, "CLEANUP:COL-M5-01", "Derivative copies");
    expect(
      mediaTasks(s).find((t) => t.id === "CLEANUP:COL-M5-01")?.ack[
        "Device cache"
      ],
    ).toBe("Pending");
  });
  it("late uploads cannot recreate media; quarantined reappearance keeps all-ack cleanup incomplete until separate evidence", () => {
    let s = startTask(seedBusiness());
    for (const target of ackTargets) s = ack(s, "CLEANUP:COL-M5-01", target);
    s = change(s, {
      kind: "media-late",
      taskId: "CLEANUP:COL-M5-01",
      reference: "LATE-REJECTED",
      outcome: "Rejected",
      note,
    });
    expect(mediaTasks(s).find((t) => t.id === "CLEANUP:COL-M5-01")?.state).toBe(
      "Completed with evidence",
    );
    s = change(s, {
      kind: "media-late",
      taskId: "CLEANUP:COL-M5-01",
      reference: "LATE-QUARANTINED",
      outcome: "Quarantined",
      note,
    });
    expect(mediaTasks(s).find((t) => t.id === "CLEANUP:COL-M5-01")?.state).toBe(
      "Conflict requiring review",
    );
    s = change(s, {
      kind: "media-quarantine-ack",
      taskId: "CLEANUP:COL-M5-01",
      reference: "LATE-QUARANTINED",
      evidence: "TEST-CLEANUP:QUARANTINE-DISPOSITION",
      note,
    });
    expect(mediaTasks(s).find((t) => t.id === "CLEANUP:COL-M5-01")?.state).toBe(
      "Completed with evidence",
    );
    expect(JSON.stringify(s.administrationEvents)).not.toMatch(
      /data:|blob:|https?:\/\//,
    );
  });
  it("read-only/support cannot invoke cleanup acknowledgement or invent completion without a source", () => {
    const s = seedBusiness(),
      c: AdministrationChange = {
        kind: "media-study",
        bookingId: "COL-B01-03",
        note,
      };
    expect(administrationProblems(s, c, full).length).toBeGreaterThan(0);
    const cmd = administrationCommand(s, {
      kind: "media-start",
      taskId: "CLEANUP:COL-M5-01",
      attemptId: "DENIED-CLEANUP",
      note,
    });
    for (const profile of ["read-only", "support"] as const)
      expect(
        reduceBusiness(s, cmd, {
          ...full,
          permissions: profilePermissions(profile),
        }).result.ok,
      ).toBe(false);
  });
  it("schema12 rich support/financial state hydrates without writes, saves13 once and resets coherent originals", () => {
    let source = supportMigrationFixture();
    source = supportApply(source, {
      kind: "internal-note",
      caseId: "SUP-B13-DEMO-01",
      note: "Existing private support evidence before schema13",
    });
    const old = legacySnapshot(source, 12);
    let raw = JSON.stringify({
        version: 12,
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
    expect(store.getSnapshot().business.administrationEvents).toEqual([]);
    expect(
      store.execute(
        administrationCommand(store.getSnapshot().business, {
          kind: "setting-propose",
          record: proposal(store.getSnapshot().business),
          note,
        }),
      ).ok,
    ).toBe(true);
    expect(JSON.parse(raw).version).toBe(14);
    expect(writes).toBe(1);
    expect(decodeDemo(raw).supportEvents).toEqual(old.supportEvents);
    store.reset();
    expect(store.getSnapshot().business).toEqual(seedBusiness());
  });
  it("corrupt, erased or reordered new journals and unexpected schema12 fields are retained for recovery", () => {
    let s = grant(seedBusiness());
    s = propose(s);
    for (const bad of [
      { ...s, administrationEvents: [] },
      { ...s, administrationEvents: [...s.administrationEvents].reverse() },
      { ...s, auditSnapshots: [] },
      {
        ...s,
        auditSnapshots: s.auditSnapshots.map((a, i) =>
          i ? a : { ...a, actor: "altered@example.test" },
        ),
      },
    ])
      expect(validBusiness(bad)).toBe(false);
    expect(() =>
      decodeDemo(
        JSON.stringify({
          version: 12,
          dataset: "dumpiit-synthetic-demo",
          business: s,
        }),
      ),
    ).toThrow();
    const erased = { ...s } as Partial<BusinessState>;
    delete erased.administrationEvents;
    delete erased.auditSnapshots;
    expect(() =>
      decodeDemo(
        JSON.stringify({
          version: 13,
          dataset: "dumpiit-synthetic-demo",
          business: erased,
        }),
      ),
    ).toThrow();
  });
});

