import { describe, it, expect } from "vitest";
import { seedBusiness } from "../data/seed";
import { encodeDemo, decodeDemo, validBusiness } from "../data/persistence";
import { createWorkspaceStore } from "../data/store";
import { legacySnapshot } from "./legacy";
import {
  supportActor,
  ordinarySupport,
  supportCommand,
  supportApply,
  supportPhysical,
  supportMigrationFixture,
} from "./supportFixtures";
import { reportingFixture, reportActor } from "./reportingFixtures";
import {
  supportCases,
  supportProblems,
  supportTemplates,
  templateId,
  templateVersionKey,
  previewSupportTemplate,
  templateProblems,
  notifications,
  notificationEligibility,
  caseObligations,
  customerObligations,
  recoveryFingerprint,
  recoveryProblems,
  deletionRequests,
  mediaFollowUp,
  binPosition,
  binView,
  reduceBusiness,
  adjustmentSource,
  companyMoney,
  type BusinessState,
  type SupportCase,
  type SupportChange,
  type MessageTemplate,
  type RecoveryFollowUp,
  type Command,
} from "@dumpiit/domain";
const caseId = "SUP-B13-DEMO-01",
  notificationId = "NOT-SUP-DEMO-02";
function message(s: BusinessState) {
  return notifications(s).find((n) => n.id === notificationId)!;
}
function update(
  note = "Review the retained sources and arrange customer contact",
): SupportChange {
  return {
    kind: "customer-update",
    caseId,
    notificationId: "NOT-M14-UPDATE",
    update: "return",
    channel: "Email",
    note,
  };
}
function caseRecord(extra: Partial<SupportCase> = {}): SupportCase {
  return {
    id: "SUP-M14-NEW",
    customerId: "CUS-B01-3",
    source: { type: "Booking", id: "COL-B01-03" },
    category: "Delayed collection",
    subject: "Collection follow-up",
    description:
      "Synthetic customer request linked to the accepted original booking",
    reportedAt: "2027-02-19T13:00:00Z",
    ownerEmployeeId: "",
    status: "Open",
    followUp: "",
    nextAction: "Investigate source and arrangement",
    ...extra,
  };
}
function unchanged(before: BusinessState, after: BusinessState) {
  for (const k of Object.keys(before) as (keyof BusinessState)[])
    if (!["supportEvents", "acceptedIds", "activity", "revision", "auditSnapshots"].includes(k))
      expect(after[k], k).toEqual(before[k]);
}
function accepted(s: BusinessState, c: SupportChange, actor = supportActor) {
  const next = supportApply(s, c, actor);
  expect(validBusiness(next), c.kind).toBe(true);
  expect(decodeDemo(encodeDemo(next))).toEqual(next);
  return next;
}
function transition(
  s: BusinessState,
  action: Extract<SupportChange, { kind: "notification-transition" }>["action"],
  evidence = "TEST-TRANSPORT:M14",
) {
  return accepted(s, {
    kind: "notification-transition",
    notificationId,
    attemptId: message(s).attempts.at(-1)!.id,
    action,
    evidence,
    note: "Separate synthetic transport outcome; business sources unchanged",
  });
}
function retry(s: BusinessState, id = "ATT-M14-RETRY") {
  return accepted(s, {
    kind: "notification-retry",
    notificationId,
    attemptId: id,
    note: "Correlated retry of the original failed reminder",
  });
}
describe("A65–A69 source-linked support operations", () => {
  it("retains a historical recipient/body after canonical profile edits and prevents retry to the old contact", () => {
    let s = accepted(seedBusiness(), update());
    const original = structuredClone(
      notifications(s).find((n) => n.id === "NOT-M14-UPDATE")!,
    );
    const customer = s.customers.find((c) => c.id === "CUS-AMA")!;
    const out = reduceBusiness(
      s,
      {
        type: "people",
        id: "SUPPORT-PROFILE-EDIT",
        expectedRevision: s.revision,
        time: "2027-02-19T14:00:00Z",
        reviewed: true,
        change: {
          kind: "customer",
          record: {
            ...customer,
            name: "Ama Mensah Revised",
            email: "ama.revised@example.test",
          },
          addresses: s.addresses.filter((a) => a.customerId === customer.id),
          reason:
            "Canonical later profile edit; retain historical recipient snapshots",
        },
      },
      supportActor,
    );
    expect(out.result.ok, out.result.message).toBe(true);
    s = out.state;
    expect(validBusiness(s)).toBe(true);
    expect(
      notifications(s).find((n) => n.id === original.id)?.snapshot,
    ).toEqual(original.snapshot);
    expect(notificationEligibility(s, original).join()).toContain(
      "Recipient contact changed",
    );
  });
  it("starts with one empty journal and canonical sources; no customer/booking/payment/bin copies", () => {
    const s = seedBusiness();
    expect(validBusiness(s)).toBe(true);
    expect(s.supportEvents).toEqual([]);
    expect(supportCases(s)).toHaveLength(3);
    expect(supportTemplates(s)).toHaveLength(13);
    expect(notifications(s)).toHaveLength(2);
    expect(supportCases(s).find((c) => c.id === caseId)).toMatchObject({
      customerId: "CUS-AMA",
      source: { type: "Return", id: "RET-FEB-02" },
    });
    expect(
      caseObligations(s, supportCases(s)[0])
        .filter((o) => o.outstanding)
        .map((o) => o.id),
    ).toEqual(["DMP-M01", "TMP-M01", "TMP-M01-rubbish"]);
  });
  it("validates required case fields, canonical ownership and duplicate active complaints", () => {
    const s = seedBusiness();
    const create: SupportChange = {
      kind: "case-create",
      record: caseRecord(),
      note: "Create an existing-customer case",
    };
    expect(
      supportProblems(s, {
        ...create,
        record: caseRecord({ description: "" }),
      }),
    ).not.toEqual([]);
    expect(
      supportProblems(s, {
        ...create,
        record: caseRecord({ customerId: "CUS-AMA" }),
      }).join(),
    ).toContain("belong");
    const next = accepted(s, create);
    unchanged(s, next);
    expect(supportProblems(next, create).join()).toContain("Duplicate");
  });
  it("a customer without services gets no unrelated seeded bookings, bins, payments or cases", () => {
    let s = seedBusiness();
    s = accepted(s, {
      kind: "case-create",
      record: caseRecord({
        id: "SUP-EMPTY",
        customerId: "CUS-ESI",
        source: { type: "Customer", id: "CUS-ESI" },
        category: "Other",
      }),
      note: "Existing no-service customer; do not inherit Ama records",
    });
    const o = customerObligations(s, "CUS-ESI");
    expect(o.bookings).toEqual([]);
    expect(o.bins).toEqual([]);
    expect(o.payments).toEqual([]);
    expect(o.subscriptions).toEqual([]);
    expect(
      supportCases(s).filter((c) => c.customerId === "CUS-ESI"),
    ).toHaveLength(1);
  });
  it("stores private notes separately; public snapshots exclude notes, allocation and financial discussions", () => {
    const before = seedBusiness();
    let s = accepted(before, {
      kind: "internal-note",
      caseId,
      note: "PRIVATE-M14: Yaw Owusu / GA-2418-24 / payroll approval discussion",
    });
    s = accepted(s, update());
    const snap = notifications(s).find(
      (n) => n.id === "NOT-M14-UPDATE",
    )!.snapshot;
    expect(snap.recipient).toBe("ama.mensah@example.test");
    expect(snap.body).toContain("return request remains open");
    for (const v of ["PRIVATE-M14", "Yaw", "GA-2418", "payroll"])
      expect(JSON.stringify(snap)).not.toContain(v);
    unchanged(before, s);
    expect(
      supportProblems(s, {
        ...update(),
        notificationId: "NOT-DUPLICATE-UPDATE",
      } as SupportChange).join(),
    ).toContain("already");
  });
  it("a support update cannot complete original return or temporary retrieval", () => {
    const s = accepted(seedBusiness(), update());
    expect(binPosition(s, "DMP-M01")?.stage).toBe("Ready");
    expect(binPosition(s, "TMP-M01")?.place).toBe("Customer");
    expect(
      caseObligations(s, supportCases(s)[0]).filter((o) => o.outstanding),
    ).toHaveLength(3);
  });
  it("A33 original handover updates support/customer/recovery projections while temporary retrieval remains owed", () => {
    let s = accepted(seedBusiness(), update());
    const financial = companyMoney(s);
    s = supportPhysical(s, "DMP-M01", "Depot released");
    s = supportPhysical(s, "DMP-M01", "Original handed back");
    expect(validBusiness(s)).toBe(true);
    const obligations = caseObligations(s, supportCases(s)[0]);
    expect(obligations.find((o) => o.id === "DMP-M01")?.outstanding).toBe(
      false,
    );
    expect(obligations.find((o) => o.id === "TMP-M01")?.outstanding).toBe(true);
    expect(customerObligations(s, "CUS-AMA").bins[0].outcome.returned).toBe(
      true,
    );
    expect(binPosition(s, "DMP-M01")).toMatchObject({
      place: "Customer",
      customerId: "CUS-AMA",
      stage: "Returned",
    });
    expect(companyMoney(s)).toEqual(financial);
  });
  it("temporary pickup and included rubbish complete separately without another charge; only then can the case resolve", () => {
    let s = seedBusiness();
    const change: SupportChange = {
      kind: "case-update",
      caseId,
      status: "Resolved",
      ownerEmployeeId: "",
      nextAction: "Retain accepted source history",
      followUp: "",
      evidence: "TEST-PHYSICAL-HANDOVERS",
      note: "Support resolution after actual source work",
    };
    expect(supportProblems(s, change).join()).toContain("source obligations");
    const financial = JSON.stringify([
      s.financialEvents,
      s.financialPayments,
      s.entitlements,
      s.entitlementEvents,
    ]);
    for (const [bin, movement] of [
      ["DMP-M01", "Depot released"],
      ["DMP-M01", "Original handed back"],
      ["TMP-M01", "Temporary collected"],
      ["TMP-M01", "Included rubbish handled"],
    ] as const)
      s = supportPhysical(s, bin, movement);
    s = accepted(s, change);
    expect(supportCases(s)[0].status).toBe("Resolved");
    expect(binPosition(s, "TMP-M01")?.place).toBe("Driver");
    expect(binView(s, "TMP-M01")?.available).toBe(false);
    expect(
      JSON.stringify([
        s.financialEvents,
        s.financialPayments,
        s.entitlements,
        s.entitlementEvents,
      ]),
    ).toBe(financial);
  });
  it("rejects stale owner reviews and preserves the newer accepted responsibility", () => {
    const before = seedBusiness(),
      c: SupportChange = {
        kind: "case-update",
        caseId,
        status: "Investigating",
        ownerEmployeeId: "EMP-007",
        nextAction: "Inspect owning task",
        followUp: "2027-02-19T13:15:00Z",
        evidence: "",
        note: "Recorded responsibility, no access grant or SLA",
      },
      old = supportCommand(before, c),
      s = accepted(before, c);
    const out = reduceBusiness(s, old, supportActor);
    expect(out.result.ok).toBe(false);
    expect(out.state).toEqual(s);
    expect(supportCases(s)[0].ownerEmployeeId).toBe("EMP-007");
  });
  it("recovery reuses calendar/resource guards, rejects known conflicts and saves no replacement booking", () => {
    const before = seedBusiness(),
      c = supportCases(before).find((c) => c.id === "SUP-B13-DEMO-02")!,
      r: RecoveryFollowUp = {
        id: "REC-M14",
        caseId: c.id,
        action: "Propose visit",
        date: "2027-02-26",
        start: 600,
        end: 720,
        driverId: "DRV-007",
        vehicleId: "GA-2418-24",
        customerArrangement:
          "Synthetic proposed access window; owning approval pending",
        fingerprint: recoveryFingerprint(before, c),
        note: "Review existing missed-service complaint",
        state: "Proposal recorded; owning workflow pending",
      };
    expect(
      recoveryProblems(before, { ...r, date: "2027-02-15", start: 540 }).join(),
    ).toContain("conflict");
    expect(
      recoveryProblems(before, { ...r, vehicleId: "GA-3260-24" }).join(),
    ).toContain("unavailable");
    expect(recoveryProblems(before, r)).toEqual([]);
    const s = accepted(before, { kind: "recovery", record: r, note: r.note });
    unchanged(before, s);
    expect(s.bookings.find((b) => b.id === "COL-B01-05")?.date).toBe(
      "2027-02-15",
    );
    expect(s.supportEvents.at(-1)?.change.kind).toBe("recovery");
  });
  it("retains original failed notification and correlated retry/failure/sent/unknown states", () => {
    const before = seedBusiness(),
      original = structuredClone(message(before));
    let s = retry(before);
    expect(message(s).attempts.at(-1)).toMatchObject({
      state: "Retry pending",
      previousAttemptId: original.attempts[0].id,
    });
    s = transition(s, "Start");
    s = transition(s, "Failed", "TEST-FAILURE:M14");
    s = retry(s, "ATT-M14-RETRY2");
    s = transition(s, "Start");
    s = transition(s, "Sent");
    expect(message(s).attempts.at(-1)?.state).toBe("Sent");
    expect(message(s).attempts[0]).toEqual(original.attempts[0]);
    expect(message(s).snapshot).toEqual(original.snapshot);
    s = transition(s, "Delivery unknown");
    expect(message(s).attempts).toHaveLength(3);
    unchanged(before, s);
  });
  it("requires explicit synthetic delivery evidence and protects duplicate outcomes and unknown-delivery retries", () => {
    let s = transition(transition(retry(seedBusiness()), "Start"), "Sent");
    const sent = message(s);
    expect(
      supportProblems(s, {
        kind: "notification-retry",
        notificationId,
        attemptId: "ATT-NOT-SAFE",
        note: "Attempt blind resend",
      }).join(),
    ).toContain("Unknown delivery");
    expect(
      supportProblems(s, {
        kind: "notification-transition",
        notificationId,
        attemptId: sent.attempts.at(-1)!.id,
        action: "Delivery confirmed",
        evidence: "Transport only",
        note: "No delivery receipt",
      }).join(),
    ).toContain("TEST-DELIVERY");
    s = transition(s, "Delivery confirmed", "TEST-DELIVERY:M14-RECEIPT");
    expect(message(s).attempts.at(-1)?.state).toBe("Delivery confirmed");
    const c = {
      kind: "notification-transition" as const,
      notificationId,
      attemptId: sent.attempts.at(-1)!.id,
      action: "Delivery confirmed" as const,
      evidence: "TEST-DELIVERY:M14-RECEIPT",
      note: "Repeated confirmation must not add an event",
    };
    expect(supportProblems(s, c).join()).toContain("already changed");
  });
  it("saves immutable template versions, validates variables and leaves historical messages on v1", () => {
    const before = seedBusiness(),
      old = structuredClone(message(before).snapshot),
      base = supportTemplates(before).find(
        (t) => t.family === "Collection reminder",
      )!,
      draft: MessageTemplate = {
        ...base,
        version: 2,
        status: "Draft",
        body: base.body + " Please check the existing service details.",
      };
    expect(
      templateProblems({
        ...draft,
        body: "{{driver_name}} {{internal_note}}",
      }).join(),
    ).toContain("internal-only");
    expect(() =>
      previewSupportTemplate(
        before,
        { ...draft, body: "{{salary}}" },
        "CUS-AMA",
        { type: "Booking", id: "COL-SUB-AMA03" },
      ),
    ).toThrow();
    let s = accepted(before, {
      kind: "template-save",
      record: draft,
      note: "Save recipient-safe next version",
    });
    const preview = previewSupportTemplate(s, draft, "CUS-AMA", {
      type: "Booking",
      id: "COL-SUB-AMA03",
    });
    expect(preview.body).toContain("Ama Mensah");
    s = accepted(s, {
      kind: "template-propose",
      templateVersionId: templateVersionKey(draft),
      note: "Review publication; activation authority unresolved",
    });
    expect(message(s).snapshot).toEqual(old);
    expect(supportTemplates(s).find((t) => t.version === 2)?.status).toBe(
      "Publication proposed",
    );
    unchanged(before, s);
  });
  it("a draft/proposed template or unperformed completion cannot queue a claimed outcome", () => {
    let s = seedBusiness();
    const base = supportTemplates(s).find(
        (t) => t.family === "Collection completed",
      )!,
      draft = { ...base, version: 2, status: "Draft" as const };
    s = accepted(s, {
      kind: "template-save",
      record: draft,
      note: "Draft completed-message version, no actual completion",
    });
    s = accepted(s, {
      kind: "notification-create",
      notificationId: "NOT-FUTURE",
      customerId: "CUS-AMA",
      source: { type: "Booking", id: "COL-SUB-AMA03" },
      templateVersionId: templateVersionKey(draft),
      channel: "Email",
      note: "Save draft only",
    });
    const n = notifications(s).find((n) => n.id === "NOT-FUTURE")!;
    expect(notificationEligibility(s, n).join()).toContain(
      "no accepted source",
    );
    expect(
      supportProblems(s, {
        kind: "notification-transition",
        notificationId: n.id,
        attemptId: n.attempts[0].id,
        action: "Queue",
        evidence: "",
        note: "Try queue without publication and source completion",
      }).join(),
    ).toContain("publication authority");
  });
  it("cannot create another notification for the same failed source; retry correlation is required", () => {
    const s = seedBusiness();
    expect(
      supportProblems(s, {
        kind: "notification-create",
        notificationId: "NOT-DUPLICATE",
        customerId: "CUS-AMA",
        source: { type: "Booking", id: "COL-SUB-AMA03" },
        templateVersionId: templateId("Collection reminder") + "-v1",
        channel: "Email",
        note: "Duplicate semantic source",
      }).join(),
    ).toContain("already");
  });
  it("deletion requests accept active paid services without removing any source records", () => {
    const before = reportingFixture();
    let s = accepted(before, {
      kind: "deletion-request",
      record: {
        id: "DEL-M14",
        customerId: "CUS-B01-3",
        requestedAt: "2027-02-19T13:00:00Z",
        note: "Customer requests account coordination while services remain",
        state: "Request received",
        identity: "Verification required",
        evidence: "",
      },
      note: "Record request without any service prohibition",
    });
    s = accepted(s, {
      kind: "deletion-coordinate",
      requestId: "DEL-M14",
      state: "Service coordination pending",
      evidence: "TEST-SERVICE-REVIEW",
      note: "Retain paid booking, original price and all company property obligations",
    });
    unchanged(before, s);
    expect(deletionRequests(s).find((r) => r.id === "DEL-M14")?.state).toBe(
      "Service coordination pending",
    );
    expect(
      supportProblems(s, {
        kind: "deletion-complete",
        requestId: "DEL-M14",
        note: "Try permanent deletion",
      } as unknown as SupportChange).join(),
    ).toContain("permanent deletion");
  });
  it("identity evidence and failed coordination remain incomplete rather than verified or deleted", () => {
    const before = seedBusiness();
    let s = accepted(before, {
      kind: "deletion-evidence",
      requestId: "DEL-027",
      evidence: "TEST-IDENTITY:REQUEST-027",
      note: "Receive synthetic evidence; no actual identity verification",
    });
    s = accepted(s, {
      kind: "deletion-coordinate",
      requestId: "DEL-027",
      state: "Processing failed",
      evidence: "TEST-COORDINATION-FAILURE",
      note: "Administrative step incomplete; account and sources retained",
    });
    expect(deletionRequests(s)[0]).toMatchObject({
      state: "Processing failed",
      identity: "Synthetic evidence received; verification pending",
    });
    unchanged(before, s);
  });
  it("ordinary support cannot approve financial corrections, read payment sources or attest identity/delivery", () => {
    const s = seedBusiness(),
      change = {
        kind: "adjustment-propose" as const,
        record: {
          id: "ADJ-SUPPORT-TRY",
          sourceType: "Expense" as const,
          sourceId: "EXP-NET-DEMO-01",
          kind: "Category mapping" as const,
          category: "Software and communication",
          proposedPesewas: 18000,
          fingerprint: adjustmentSource(s, "Expense", "EXP-NET-DEMO-01")
            .fingerprint,
          evidence: "TEST-INTERNET-SOURCE",
          reason: "Preserve original200/current180; proposal only",
        },
        note: "Valid existing financial source; no support authority",
      };
    const cmd: Command = {
      type: "reporting",
      id: "FIN-SUPPORT-TRY",
      expectedRevision: s.revision,
      time: "2027-02-19T13:30:00Z",
      reviewed: true,
      change,
    };
    expect(reduceBusiness(s, cmd, reportActor).result.ok).toBe(true);
    const out = reduceBusiness(s, cmd, ordinarySupport);
    expect(out.result.ok).toBe(false);
    expect(out.state).toEqual(s);
    expect(
      supportProblems(
        s,
        {
          kind: "case-create",
          record: caseRecord({ source: { type: "Payment", id: "PAY-B01-03" } }),
          note: "Try financial source",
        },
        ordinarySupport,
      ).join(),
    ).toContain("finance-read");
    expect(
      reduceBusiness(
        s,
        supportCommand(s, {
          kind: "deletion-evidence",
          requestId: "DEL-027",
          evidence: "TEST-IDENTITY:TRY",
          note: "Restricted evidence action",
        }),
        ordinarySupport,
      ).result.ok,
    ).toBe(false);
  });
  it("completed-pickup cleanup remains pending/failed with no copied or restored media", () => {
    const before = seedBusiness(),
      s = accepted(before, {
        kind: "media-followup",
        bookingId: "COL-M5-01",
        state: "Failed",
        evidence: "TEST-CLEANUP-FAILED",
        note: "Cleanup incomplete; do not retain or restore pickup media",
      });
    expect(mediaFollowUp(s, "COL-M5-01")).toContain("Failed");
    unchanged(before, s);
    expect(
      supportProblems(s, {
        kind: "internal-note",
        caseId,
        note: "data:image/png;base64,AAA",
      }).join(),
    ).toContain("Media copies");
    expect(
      supportProblems(s, {
        kind: "media-followup",
        bookingId: "COL-M5-01",
        state: "Deleted",
        evidence: "TEST-NO-REAL-DELETION",
        note: "Unsupported cleanup success",
      } as unknown as SupportChange),
    ).not.toEqual([]);
  });
  it("migrates schema11 in memory with no writes, retains prior journals, saves12 and resets deterministically", () => {
    const old = legacySnapshot(supportMigrationFixture(),11),
      raw = JSON.stringify({
        version: 11,
        dataset: "dumpiit-synthetic-demo",
        business: legacySnapshot(old, 11),
      });
    let stored = raw,
      writes = 0;
    const store = createWorkspaceStore({
      getItem: () => stored,
      setItem: (_, v) => {
        writes++;
        stored = v;
      },
    });
    expect(writes).toBe(0);
    const hydrated = store.getSnapshot().business;
    for (const k of Object.keys(old) as (keyof BusinessState)[])
      if (k !== "supportEvents") expect(hydrated[k], k).toEqual(old[k]);
    expect(hydrated.supportEvents).toEqual([]);
    const c = supportCommand(hydrated, update());
    expect(store.execute(c).ok).toBe(true);
    expect(JSON.parse(stored).version).toBe(14);
    expect(decodeDemo(stored).supportEvents).toHaveLength(1);
    expect(writes).toBe(1);
    store.reset();
    expect(store.getSnapshot().business).toEqual(seedBusiness());
  });
  it("failed durable saves publish no support action; retry with the same reviewed identity accepts once", () => {
    let raw = encodeDemo(seedBusiness()),
      fail = true;
    const store = createWorkspaceStore({
        getItem: () => raw,
        setItem: (_, v) => {
          if (fail) throw Error("Quota failed");
          raw = v;
        },
      }),
      before = store.getSnapshot().business,
      cmd = supportCommand(before, update());
    expect(store.execute(cmd).ok).toBe(false);
    expect(store.getSnapshot().business).toEqual(before);
    fail = false;
    const recovered = createWorkspaceStore({
      getItem: () => raw,
      setItem: (_, v) => {
        raw = v;
      },
    });
    expect(recovered.execute(cmd).ok).toBe(true);
    const saved = recovered.getSnapshot().business;
    expect(recovered.execute(cmd).duplicate).toBe(true);
    expect(recovered.getSnapshot().business).toEqual(saved);
    expect(saved.supportEvents).toHaveLength(1);
  });
  it("rejects altered, erased, duplicated or reordered support history and unexpected legacy fields", () => {
    const s = accepted(
      accepted(seedBusiness(), {
        kind: "internal-note",
        caseId,
        note: "Original private investigation",
      }),
      update(),
    );
    for (const corrupt of [
      () => {
        const n = structuredClone(s);
        (n.supportEvents[0].change as { note: string }).note =
          "Changed history";
        return n;
      },
      () => ({ ...s, supportEvents: [] }),
      () => ({ ...s, supportEvents: [s.supportEvents[0], ...s.supportEvents] }),
      () => ({ ...s, supportEvents: [...s.supportEvents].reverse() }),
    ])
      expect(validBusiness(corrupt())).toBe(false);
    expect(() =>
      decodeDemo(
        JSON.stringify({
          version: 11,
          dataset: "dumpiit-synthetic-demo",
          business: s,
        }),
      ),
    ).toThrow();
  });
});

