import { describe, it, expect } from "vitest";
import { seedBusiness } from "../data/seed";
import { validBusiness, encodeDemo, decodeDemo } from "../data/persistence";
import { createWorkspaceStore } from "../data/store";
import { legacySnapshot } from "./legacy";
import {
  validFinanceHistory,
  financeVerified,
  matchProblems,
  settlementTotals,
  paymentView,
  reduceBusiness,
  financialSnapshot,
  financePaymentForBooking,
  refundState,
  financeProblems,
  parsePesewas,
  type BusinessState,
  type FinanceChange,
  type Command,
  type Actor,
} from "@dumpiit/domain";
const actor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: [
    "read",
    "finance-read",
    "finance-verify",
    "refund-request",
    "refund-approve",
    "refund-process",
    "reconcile",
    "custody",
    "wash",
    "bin-register",
    "bin-plan",
    "dispatch",
    "progress",
    "configure",
  ],
};
let serial = 0;
const command = (s: BusinessState, change: FinanceChange): Command => ({
  id: "FINTEST-" + ++serial,
  time: "2027-02-16T10:30:00Z",
  expectedRevision: s.revision,
  type: "finance",
  change,
  reviewed: true,
});
function accept(s: BusinessState, change: FinanceChange) {
  const r = reduceBusiness(s, command(s, change), actor);
  expect(r.result.ok, r.result.message).toBe(true);
  expect(validBusiness(r.state)).toBe(true);
  return r.state;
}
const approve = (
  s: BusinessState,
  id = "RF-DEMO-01",
  amount = id === "RF-DEMO-01" ? 700 : 10000,
) =>
  accept(s, {
    kind: "refund-approve",
    refundId: id,
    authorityId: id === "RF-DEMO-01" ? "APR-DEMO-07" : "APR-DEMO-FULL-07",
    amountPesewas: amount,
    note: "Reviewed test-only case; real O3/O6 policy unresolved",
  });
const processing = (s: BusinessState, id = "RF-DEMO-01") =>
  accept(s, {
    kind: "refund-process",
    refundId: id,
    note: "Simulated submission only",
  });
const confirm = (s: BusinessState, id = "RF-DEMO-01") =>
  accept(s, {
    kind: "refund-confirm",
    refundId: id,
    evidenceId: "CONFIRM-" + id,
    note: "Separate synthetic confirmation accepted",
  });
describe("A34–A39 shared financial events", () => {
  it("preserves an accepted zero-value legacy source without inventing a refund or new paid period", () => {
    const old = legacySnapshot(seedBusiness(), 5);
    old.payments = old.payments.map((p) =>
      p.id === "PAY-REN-AMA01"
        ? { ...p, status: "Verified", amountPesewas: 0 }
        : p,
    );
    const s = decodeDemo(
      JSON.stringify({
        version: 5,
        dataset: "dumpiit-synthetic-demo",
        business: old,
      }),
    );
    expect(paymentView(s, "PAY-REN-AMA01")).toMatchObject({
      state: "Verified / paid",
      refunded: 0,
      retained: 0,
      receipt: false,
    });
    expect(s.periods).toEqual(old.periods);
    expect(s.entitlements).toEqual(old.entitlements);
  });
  it("migrates one canonical commercial identity per existing payment without changing accepted snapshots", () => {
    const s = seedBusiness();
    for (const p of s.financialPayments.filter((p) => p.legacyPaymentId)) {
      const old = s.payments.find((x) => x.id === p.legacyPaymentId)!;
      expect(p.snapshot.amountPesewas, p.id).toBe(old.amountPesewas);
      expect(financeVerified(s, p.id), p.id).toBe(old.status === "Verified");
      const b = s.bookings.find((b) => b.id === p.bookingId);
      if (b) {
        expect(p.snapshot.charges, p.id).toEqual(b.charges);
        expect(p.snapshot.pricingReference, p.id).toBe(
          b.pricingReference ?? "",
        );
      }
    }
    const withoutMatch = {
      ...s,
      financialEvents: s.financialEvents.filter(
        (e) => e.kind !== "Settlement matched",
      ),
    };
    expect(
      matchProblems(withoutMatch, "SET-DEMO-01", [
        { statementId: "BANK-DEMO-01", pesewas: 13900 },
      ]),
    ).toEqual([]);
    expect(validFinanceHistory(s)).toBe(true);
    expect(validBusiness(s)).toBe(true);
    expect(decodeDemo(encodeDemo(s))).toEqual(s);
  });
  it("preserves the82 operating snapshot, separate100 study and exact142/3/139 transfer without double revenue", () => {
    const s = seedBusiness();
    expect(financialSnapshot(s, "Operational source")).toMatchObject({
      gross: 8200,
      refunds: 0,
      retained: 8200,
      receipts: 3,
    });
    expect(financialSnapshot(s, "B07 financial study").gross).toBe(10000);
    expect(paymentView(s, "PAY-DEMO-FULL-07")?.method).toBe("Card · synthetic");
    expect(settlementTotals(s, "SET-DEMO-01")).toMatchObject({
      gross: 14200,
      fees: 300,
      net: 13900,
    });
    expect(settlementTotals(s, "SET-DEMO-03").net).toBeNull();
    expect(paymentView(s, "HISTORICAL-COL-M5-01")?.time).toBe(
      "Imported time unverified",
    );
  });
  it("redirect observation or wrong amount evidence cannot create verification, paid receipt or confirmed booking", () => {
    let s = seedBusiness();
    const before = s.bookings;
    s = accept(s, {
      kind: "payment-observe",
      paymentId: "PAY-PEND-07",
      evidenceId: "EV-REDIRECT-07",
      note: "Observed frontend return, not verified money",
    });
    expect(paymentView(s, "PAY-PEND-07")).toMatchObject({
      verified: false,
      receipt: false,
      state: "Verification unresolved",
    });
    for (const [paymentId, evidenceId] of [
      ["PAY-PEND-07", "EV-REDIRECT-07"],
      ["PAY-UNRESOLVED-07", "EV-BAD-AMOUNT-07"],
    ])
      expect(
        reduceBusiness(
          s,
          command(s, {
            kind: "payment-verify",
            paymentId,
            evidenceId,
            note: "Invalid local proof",
          }),
          actor,
        ).result.ok,
      ).toBe(false);
    expect(s.bookings).toBe(before);
  });
  it("accepts exact synthetic verification once and treats distinct duplicate provider notifications as one commercial receipt", () => {
    const seed = seedBusiness();
    let s = accept(seed, {
      kind: "payment-verify",
      paymentId: "PAY-VERIFY-07",
      evidenceId: "EV-VERIFY-07",
      note: "Matched labelled verification fixture",
    });
    expect(paymentView(s, "PAY-VERIFY-07")).toMatchObject({
      verified: true,
      receipt: true,
      retained: 4200,
    });
    expect(s.bookings).toEqual(seed.bookings);
    for (const evidenceId of ["EV-DUPLICATE-03A", "EV-DUPLICATE-03B"])
      expect(
        reduceBusiness(
          s,
          command(s, {
            kind: "payment-verify",
            paymentId: "PAY-B01-03",
            evidenceId,
            note: "Duplicate notification",
          }),
          actor,
        ).result.ok,
      ).toBe(false);
    const bad = {
      ...seed,
      paymentEvidence: seed.paymentEvidence.map((e) =>
        e.id === "EV-VERIFY-07" ? { ...e, currency: "USD" } : e,
      ),
    };
    expect(
      reduceBusiness(
        bad,
        command(bad, {
          kind: "payment-verify",
          paymentId: "PAY-VERIFY-07",
          evidenceId: "EV-VERIFY-07",
          note: "Currency mismatch",
        }),
        actor,
      ).result.ok,
    ).toBe(false);
    s = accept(s, {
      kind: "payment-observe",
      paymentId: "PAY-B01-03",
      evidenceId: "EV-DUPLICATE-03B",
      note: "Retain duplicate evidence without a second receipt",
    });
    expect(financialSnapshot(s, "Operational source").gross).toBe(8200);
  });
  it("GH₵7 approval and processing retain zero returned money until a separate confirmation; original42 and physical obligations remain", () => {
    const seed = seedBusiness();
    let s = approve(seed);
    expect(paymentView(s, "PAY-B01-03")?.refunded).toBe(0);
    s = processing(s);
    expect(paymentView(s, "PAY-B01-03")?.refunded).toBe(0);
    s = confirm(s);
    expect(paymentView(s, "PAY-B01-03")).toMatchObject({
      refunded: 700,
      retained: 3500,
      state: "Partially refunded",
      receipt: true,
    });
    for (const key of [
      "bookings",
      "payments",
      "bins",
      "binMovements",
      "entitlements",
      "entitlementEvents",
      "progress",
      "assignments",
    ] as const)
      expect(s[key]).toEqual(seed[key]);
    expect(settlementTotals(s, "SET-DEMO-01").net).toBe(13900);
  });
  it("repeated or stale confirmations never append another refund", () => {
    const seed = processing(approve(seedBusiness())),
      c = command(seed, {
        kind: "refund-confirm",
        refundId: "RF-DEMO-01",
        evidenceId: "CONFIRM-RF-DEMO-01",
        note: "One confirmation",
      });
    const first = reduceBusiness(seed, c, actor);
    expect(first.result.ok).toBe(true);
    expect(reduceBusiness(first.state, c, actor).result.duplicate).toBe(true);
    const repeat = reduceBusiness(
      first.state,
      command(first.state, c.type === "finance" ? c.change : neverChange()),
      actor,
    );
    expect(repeat.result.ok).toBe(false);
    expect(paymentView(repeat.state, "PAY-B01-03")?.refunded).toBe(700);
    expect(
      repeat.state.financialEvents.filter((e) => e.kind === "Refund confirmed"),
    ).toHaveLength(1);
  });
  it("failed processing changes no money and retry uses the same refund; uncertain processing keeps a reservation and needs confirmation", () => {
    let s = processing(approve(seedBusiness()));
    s = accept(s, {
      kind: "refund-fail",
      refundId: "RF-DEMO-01",
      note: "Synthetic processing failed",
    });
    expect(refundState(s, "RF-DEMO-01")).toBe("failed");
    expect(paymentView(s, "PAY-B01-03")?.refunded).toBe(0);
    expect(
      reduceBusiness(
        s,
        command(s, {
          kind: "refund-confirm",
          refundId: "RF-DEMO-01",
          evidenceId: "CONFIRM-RF-DEMO-01",
          note: "Cannot skip retry",
        }),
        actor,
      ).result.ok,
    ).toBe(false);
    s = processing(s);
    s = accept(s, {
      kind: "refund-uncertain",
      refundId: "RF-DEMO-01",
      note: "Result not yet known",
    });
    expect(
      reduceBusiness(
        s,
        command(s, {
          kind: "refund-process",
          refundId: "RF-DEMO-01",
          note: "Unsafe resend",
        }),
        actor,
      ).result.ok,
    ).toBe(false);
    s = confirm(s);
    expect(paymentView(s, "PAY-B01-03")?.retained).toBe(3500);
  });
  it("rejects missing reason, nonpositive/noninteger/excess amount, wrong customer and duplicate intent without granting refund policy", () => {
    const s = seedBusiness(),
      base = {
        id: "RF-NEW",
        paymentId: "PAY-B01-03",
        customerId: s.financialPayments.find((p) => p.id === "PAY-B01-03")!
          .customerId,
        intentKey: "NEW-REASON",
        requestedPesewas: 700,
        serviceLine: "Bin washing",
        reason: "Synthetic request only",
      };
    for (const patch of [
      { reason: "" },
      { requestedPesewas: 0 },
      { requestedPesewas: 701.5 },
      { requestedPesewas: 4201 },
      { customerId: "CUS-AMA" },
      { intentKey: " washing-demo-07 " },
    ])
      expect(
        reduceBusiness(
          s,
          command(s, { kind: "refund-request", record: { ...base, ...patch } }),
          actor,
        ).result.ok,
      ).toBe(false);
    const next = accept(s, { kind: "refund-request", record: base });
    expect(paymentView(next, "PAY-B01-03")?.refunded).toBe(0);
    expect(
      reduceBusiness(
        next,
        command(next, {
          kind: "refund-approve",
          refundId: "RF-NEW",
          authorityId: "APR-DEMO-07",
          amountPesewas: 700,
          note: "Unrelated case authority",
        }),
        actor,
      ).result.ok,
    ).toBe(false);
  });
  it("approval reservations prevent concurrent refunds exceeding the same paid amount", () => {
    let s = seedBusiness();
    const customerId = s.financialPayments.find(
      (p) => p.id === "PAY-B01-03",
    )!.customerId;
    s = accept(s, {
      kind: "refund-request",
      record: {
        id: "RF-HOLD",
        paymentId: "PAY-B01-03",
        customerId,
        intentKey: "HOLD-STUDY",
        requestedPesewas: 4000,
        serviceLine: "Unit test study",
        reason: "Explicit synthetic concurrency study",
      },
    });
    s = {
      ...s,
      refundAuthorities: [
        ...s.refundAuthorities,
        {
          id: "APR-HOLD-TEST",
          refundId: "RF-HOLD",
          paymentId: "PAY-B01-03",
          maximumPesewas: 4000,
          serviceLine: "Unit test study",
          source: "Unit-only approval fixture, no policy",
        },
      ],
    };
    s = accept(s, {
      kind: "refund-approve",
      refundId: "RF-HOLD",
      authorityId: "APR-HOLD-TEST",
      amountPesewas: 4000,
      note: "Reserve test-only amount",
    });
    expect(
      reduceBusiness(
        s,
        command(s, {
          kind: "refund-approve",
          refundId: "RF-DEMO-01",
          authorityId: "APR-DEMO-07",
          amountPesewas: 700,
          note: "Would exceed paid amount",
        }),
        actor,
      ).result.ok,
    ).toBe(false);
    expect(paymentView(s, "PAY-B01-03")?.refunded).toBe(0);
  });
  it("a full pre-service test refund retains its original receipt and never cancels real bookings", () => {
    const seed = seedBusiness(),
      s = confirm(
        processing(approve(seed, "RF-DEMO-02"), "RF-DEMO-02"),
        "RF-DEMO-02",
      );
    expect(paymentView(s, "PAY-DEMO-FULL-07")).toMatchObject({
      refunded: 10000,
      retained: 0,
      state: "Fully refunded",
      receipt: true,
    });
    expect(financialSnapshot(s, "Operational source").gross).toBe(8200);
    expect(s.bookings).toEqual(seed.bookings);
  });
  it("the19.50/18.50 mismatch stays open and an investigation never edits original amounts", () => {
    let s = seedBusiness();
    const bad: FinanceChange = {
      kind: "settlement-match",
      settlementId: "SET-DEMO-02",
      allocations: [{ statementId: "MOMO-DEMO-02A", pesewas: 1850 }],
      note: "Original differing statement",
    };
    expect(reduceBusiness(s, command(s, bad), actor).result.message).toContain(
      "amount difference",
    );
    expect(
      reduceBusiness(
        s,
        command(s, {
          ...bad,
          allocations: [{ statementId: "MOMO-DEMO-02A", pesewas: 1950 }],
        }),
        actor,
      ).result.ok,
    ).toBe(false);
    const before = s.statementEvidence;
    s = accept(s, {
      kind: "finance-note",
      sourceId: "SET-DEMO-02",
      note: "Proposed correction requires independent compatible evidence; original retained",
    });
    expect(s.statementEvidence).toEqual(before);
    expect(settlementTotals(s, "SET-DEMO-02").match).toBeUndefined();
  });
  it("matching a compatible1950 alternative creates one transfer match without additional customer receipts and retains1850 evidence", () => {
    const seed = seedBusiness(),
      c: FinanceChange = {
        kind: "settlement-match",
        settlementId: "SET-DEMO-02",
        allocations: [{ statementId: "MOMO-DEMO-02B", pesewas: 1950 }],
        note: "Matching alternative provider reference/account evidence",
      };
    const s = accept(seed, c);
    expect(settlementTotals(s, "SET-DEMO-02").match?.amountPesewas).toBe(1950);
    expect(financialSnapshot(s, "Operational source")).toEqual(
      financialSnapshot(seed, "Operational source"),
    );
    expect(
      s.statementEvidence.find((e) => e.id === "MOMO-DEMO-02A")?.amountPesewas,
    ).toBe(1850);
    expect(reduceBusiness(s, command(s, c), actor).result.ok).toBe(false);
  });
  it("explicit split evidence totals1950 while duplicate, unrelated, wrong currency/provider/account and unknown fees are rejected", () => {
    const seed = seedBusiness(),
      c: FinanceChange = {
        kind: "settlement-match",
        settlementId: "SET-DEMO-02",
        allocations: [
          { statementId: "MOMO-SPLIT-02A", pesewas: 1000 },
          { statementId: "MOMO-SPLIT-02B", pesewas: 950 },
        ],
        note: "Explicit represented split",
      };
    expect(
      settlementTotals(accept(seed, c), "SET-DEMO-02").match?.allocations,
    ).toHaveLength(2);
    for (const allocations of [
      [
        { statementId: "MOMO-SPLIT-02A", pesewas: 1000 },
        { statementId: "MOMO-SPLIT-02A", pesewas: 950 },
      ],
      [{ statementId: "BANK-DEMO-01", pesewas: 1950 }],
    ])
      expect(
        reduceBusiness(seed, command(seed, { ...c, allocations }), actor).result
          .ok,
      ).toBe(false);
    for (const patch of [
      { currency: "USD" },
      { provider: "Unrelated provider" },
      { providerRef: "Wrong reference" },
      { destination: "Wrong account" },
    ]) {
      const s = {
        ...seed,
        statementEvidence: seed.statementEvidence.map((e) =>
          e.id === "MOMO-SPLIT-02A" ? { ...e, ...patch } : e,
        ),
      };
      expect(reduceBusiness(s, command(s, c), actor).result.ok).toBe(false);
    }
    expect(
      reduceBusiness(
        seed,
        command(seed, { ...c, settlementId: "SET-DEMO-03" }),
        actor,
      ).result.message,
    ).toContain("unresolved");
  });
  it("permissions, stale review, omitted review and failed write guard accepted financial effects", () => {
    const s = processing(approve(seedBusiness())),
      c = command(s, {
        kind: "refund-confirm",
        refundId: "RF-DEMO-01",
        evidenceId: "CONFIRM-RF-DEMO-01",
        note: "Guarded confirmation",
      });
    for (const testActor of [
      { ...actor, active: false },
      { ...actor, permissions: ["read"] as Actor["permissions"] },
      { ...actor, permissions: ["refund-process"] as Actor["permissions"] },
    ])
      expect(reduceBusiness(s, c, testActor).result.ok).toBe(false);
    expect(
      reduceBusiness(s, { ...c, expectedRevision: s.revision - 1 }, actor)
        .result.ok,
    ).toBe(false);
    expect(
      reduceBusiness(s, { ...c, reviewed: false } as Command, actor).result.ok,
    ).toBe(false);
    expect(reduceBusiness(s, c, actor, true).state.financialEvents).toEqual(
      s.financialEvents,
    );
  });
  it("the original42 survives draft-price edits; covered collections create no additionalPAYG record or entitlement debit", () => {
    const seed = seedBusiness(),
      draft = seed.pricingVersions.find((v) => v.status === "Draft")!;
    const c: Command = {
      id: "FIN-DRAFT-PRICE",
      expectedRevision: seed.revision,
      time: "2027-02-16T10:30:00Z",
      type: "commerce",
      reviewed: true,
      change: {
        kind: "pricing",
        record: { ...draft, name: "Changed financial preview draft" },
      },
    };
    const s = reduceBusiness(seed, c, actor).state;
    expect(paymentView(s, "PAY-B01-03")?.snapshot).toEqual(
      paymentView(seed, "PAY-B01-03")?.snapshot,
    );
    for (const b of s.bookings.filter((b) => b.coverageVerified))
      expect(financePaymentForBooking(s, b.id)).toBeUndefined();
    expect(s.entitlements).toEqual(seed.entitlements);
    expect(s.entitlementEvents).toEqual(seed.entitlementEvents);
    expect(parsePesewas("7.00")).toBe(700);
    expect(parsePesewas("7.001")).toBeNull();
  });
  it("schema5 hydration preserves paid snapshots and physical events without writes; next acceptance writes6 and reset restores the full seed", () => {
    const seed = seedBusiness(),
      old = legacySnapshot(seed, 5);
    let raw = JSON.stringify({
        version: 5,
        dataset: "dumpiit-synthetic-demo",
        business: old,
      }),
      writes = 0;
    const original = raw,
      store = createWorkspaceStore({
        getItem: () => raw,
        setItem: (_k, value) => {
          raw = value;
          writes++;
        },
      }),
      s = store.getSnapshot().business;
    expect(store.getSnapshot().storageIssue).toBeNull();
    expect(writes).toBe(0);
    expect(raw).toBe(original);
    for (const key of [
      "payments",
      "bookings",
      "bins",
      "binMovements",
      "binAttempts",
      "returnPlans",
      "entitlements",
      "assignments",
      "activity",
    ] as const)
      expect(s[key]).toEqual(old[key]);
    expect(
      createWorkspaceStore({
        getItem: () => raw,
        setItem: () => {
          throw Error("No hydration writes");
        },
      }).getSnapshot().business.financialEvents,
    ).toEqual(s.financialEvents);
    expect(
      store.execute(
        command(s, {
          kind: "finance-note",
          sourceId: "PAY-B01-03",
          note: "Preserved source investigation",
        }),
      ).ok,
    ).toBe(true);
    expect(JSON.parse(raw).version).toBe(14);
    expect(decodeDemo(raw).financialEvents).toHaveLength(
      s.financialEvents.length + 1,
    );
    expect(store.reset().ok).toBe(true);
    expect(decodeDemo(raw)).toEqual(seedBusiness());
  });
  it("failed storage does not publish a confirmed refund, and a clean retry records it once", () => {
    let raw = encodeDemo(processing(approve(seedBusiness()))),
      fail = true;
    const store = createWorkspaceStore({
        getItem: () => raw,
        setItem: (_k, value) => {
          if (fail) throw Error("Synthetic disk failure");
          raw = value;
        },
      }),
      s = store.getSnapshot().business;
    expect(
      store.execute(
        command(s, {
          kind: "refund-confirm",
          refundId: "RF-DEMO-01",
          evidenceId: "CONFIRM-RF-DEMO-01",
          note: "Attempt failing storage",
        }),
      ).ok,
    ).toBe(false);
    expect(
      paymentView(store.getSnapshot().business, "PAY-B01-03")?.refunded,
    ).toBe(0);
    fail = false;
    const retry = createWorkspaceStore({
      getItem: () => raw,
      setItem: (_k, value) => {
        raw = value;
      },
    });
    expect(
      retry.execute(
        command(retry.getSnapshot().business, {
          kind: "refund-confirm",
          refundId: "RF-DEMO-01",
          evidenceId: "CONFIRM-RF-DEMO-01",
          note: "Clean reviewed retry",
        }),
      ).ok,
    ).toBe(true);
    expect(paymentView(decodeDemo(raw), "PAY-B01-03")?.refunded).toBe(700);
  });
  it("duplicate accepted effects, stale amounts, wrong custody-independent finance links and fabricated redirects cannot hydrate", () => {
    const s = confirm(processing(approve(seedBusiness()))),
      event = s.financialEvents.find((e) => e.kind === "Refund confirmed")!;
    for (const bad of [
      {
        ...s,
        financialEvents: [...s.financialEvents, { ...event, id: "DUP-EFFECT" }],
      },
      {
        ...s,
        financialEvents: s.financialEvents.map((e) =>
          e.id === event.id ? { ...e, amountPesewas: 800 } : e,
        ),
      },
      {
        ...s,
        financialPayments: s.financialPayments.map((p) =>
          p.id === "PAY-B01-03" ? { ...p, customerId: "CUS-AMA" } : p,
        ),
      },
      {
        ...s,
        financialEvents: [
          ...s.financialEvents,
          {
            ...event,
            id: "FAKE-REDIRECT",
            kind: "Imported verification" as const,
            sourceId: "PAY-PEND-07",
            amountPesewas: 4200,
            evidenceId: null,
          },
        ],
      },
      {
        ...s,
        settlementItems: s.settlementItems.map((i) =>
          i.id === "ITEM-01A" ? { ...i, feePesewas: 200 } : i,
        ),
      },
    ])
      expect(() => decodeDemo(encodeDemo(bad))).toThrow();
    expect(
      financeProblems(s, {
        kind: "refund-request",
        record: {
          ...s.refundRequests[0],
          id: "RF-EXCESS",
          intentKey: "EXCESS",
          requestedPesewas: 3501,
        },
      }),
    ).not.toEqual([]);
  });
});
function neverChange(): never {
  throw Error("Expected finance command");
}

