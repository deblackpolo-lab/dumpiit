import type { BusinessState, Charge } from "./index";
export type FinanceScope = "Operational source" | "B07 financial study";
export interface FinancialPayment {
  id: string;
  commercialId: string;
  customerId: string;
  legacyPaymentId: string | null;
  bookingId: string | null;
  periodId: string | null;
  subscriptionId: string | null;
  studyRef: string | null;
  scope: FinanceScope;
  provider: string;
  providerRef: string | null;
  method: string;
  currency: "GHS";
  time: string;
  initialState:
    "Initiated" | "Pending verification" | "Failed" | "Verification unresolved";
  receiptEvidence: boolean;
  snapshot: {
    amountPesewas: number | null;
    charges: readonly Charge[];
    pricingReference: string;
  };
}
export interface PaymentEvidence {
  id: string;
  paymentId: string;
  commercialId: string;
  provider: string;
  providerRef: string | null;
  currency: string;
  amountPesewas: number | null;
  result: "Verified sample" | "Redirect" | "Pending" | "Failed";
  time: string;
  source:
    | "Imported accepted source"
    | "Synthetic verification fixture"
    | "Frontend observation";
}
export interface RefundRequest {
  id: string;
  paymentId: string;
  customerId: string;
  intentKey: string;
  requestedPesewas: number;
  serviceLine: string;
  reason: string;
}
export interface RefundAuthority {
  id: string;
  refundId: string;
  paymentId: string;
  maximumPesewas: number;
  serviceLine: string;
  source: string;
}
export interface RefundEvidence {
  id: string;
  refundId: string;
  paymentId: string;
  amountPesewas: number;
  currency: string;
  source: "Synthetic confirmation fixture";
}
export interface Settlement {
  id: string;
  provider: string;
  providerRef: string;
  destination: string;
  date: string;
  scope: string;
}
export interface SettlementItem {
  id: string;
  settlementId: string;
  paymentId: string;
  grossPesewas: number;
  feePesewas: number | null;
  refundDeductedPesewas: number;
}
export interface StatementEvidence {
  id: string;
  provider: string;
  providerRef: string;
  destination: string;
  currency: string;
  amountPesewas: number;
  eligibleSettlementIds: readonly string[];
  source: string;
}
export type FinancialEventKind =
  | "Imported verification"
  | "Payment verified"
  | "Evidence observed"
  | "Refund requested"
  | "Refund approved"
  | "Refund processing"
  | "Refund failed"
  | "Refund uncertain"
  | "Refund confirmed"
  | "Settlement matched"
  | "Investigation";
export interface FinancialEvent {
  id: string;
  kind: FinancialEventKind;
  sourceId: string;
  evidenceId: string | null;
  amountPesewas: number | null;
  authorityId: string | null;
  allocations: readonly { statementId: string; pesewas: number }[];
  time: string;
  actor: string;
  note: string;
}
export interface FinanceState {
  financialPayments: readonly FinancialPayment[];
  paymentEvidence: readonly PaymentEvidence[];
  refundRequests: readonly RefundRequest[];
  refundAuthorities: readonly RefundAuthority[];
  refundEvidence: readonly RefundEvidence[];
  settlements: readonly Settlement[];
  settlementItems: readonly SettlementItem[];
  statementEvidence: readonly StatementEvidence[];
  financialEvents: readonly FinancialEvent[];
}
export const financeKeys = [
  "financialPayments",
  "paymentEvidence",
  "refundRequests",
  "refundAuthorities",
  "refundEvidence",
  "settlements",
  "settlementItems",
  "statementEvidence",
  "financialEvents",
] as const;
export const financePaymentForBooking = (s: FinanceState, id: string) =>
  s.financialPayments.find((p) => p.bookingId === id);
export const financeVerified = (s: FinanceState, id: string) =>
  s.financialEvents.some(
    (e) =>
      e.sourceId === id &&
      (e.kind === "Imported verification" || e.kind === "Payment verified"),
  );
export const refundEvents = (s: FinanceState, id: string) =>
  s.financialEvents.filter(
    (e) => e.sourceId === id && e.kind.startsWith("Refund "),
  );
export function refundState(s: FinanceState, id: string) {
  return refundEvents(s, id).at(-1)?.kind.replace("Refund ", "") ?? "requested";
}
export function confirmedRefund(s: FinanceState, paymentId: string) {
  const ids = s.refundRequests
    .filter((r) => r.paymentId === paymentId)
    .map((r) => r.id);
  return s.financialEvents
    .filter((e) => e.kind === "Refund confirmed" && ids.includes(e.sourceId))
    .reduce((sum, e) => sum + (e.amountPesewas ?? 0), 0);
}
export function refundHeld(
  s: FinanceState,
  paymentId: string,
  exclude?: string,
) {
  return s.refundRequests
    .filter(
      (r) =>
        r.paymentId === paymentId &&
        r.id !== exclude &&
        ["approved", "processing", "uncertain"].includes(refundState(s, r.id)),
    )
    .reduce(
      (sum, r) =>
        sum +
        (s.financialEvents.find(
          (e) => e.sourceId === r.id && e.kind === "Refund approved",
        )?.amountPesewas ?? 0),
      0,
    );
}
export function paymentView(s: FinanceState, id: string) {
  const p = s.financialPayments.find((p) => p.id === id);
  if (!p) return undefined;
  const verified = financeVerified(s, id),
    refunded = confirmedRefund(s, id),
    observed = s.financialEvents
      .filter((e) => e.sourceId === id && e.kind === "Evidence observed")
      .at(-1),
    evidence = s.paymentEvidence.find((x) => x.id === observed?.evidenceId),
    state = verified
      ? refunded > 0 && refunded === p.snapshot.amountPesewas
        ? "Fully refunded"
        : refunded > 0
          ? "Partially refunded"
          : "Verified / paid"
      : evidence?.result === "Failed"
        ? "Failed"
        : evidence
          ? "Verification unresolved"
          : p.initialState;
  return {
    ...p,
    verified,
    refunded,
    retained:
      verified && p.snapshot.amountPesewas !== null
        ? p.snapshot.amountPesewas - refunded
        : null,
    state,
    receipt: verified && p.receiptEvidence && p.snapshot.amountPesewas !== null,
  };
}
export function settlementTotals(s: FinanceState, id: string) {
  const items = s.settlementItems.filter((i) => i.settlementId === id),
    gross = items.reduce((n, i) => n + i.grossPesewas, 0),
    fees = items.some((i) => i.feePesewas === null)
      ? null
      : items.reduce((n, i) => n + i.feePesewas!, 0),
    refundDeductions = items.reduce((n, i) => n + i.refundDeductedPesewas, 0),
    match = s.financialEvents.find(
      (e) => e.kind === "Settlement matched" && e.sourceId === id,
    );
  return {
    items,
    gross,
    fees,
    refundDeductions,
    net: fees === null ? null : gross - fees - refundDeductions,
    match,
  };
}
export function financialSnapshot(s: FinanceState, scope: FinanceScope) {
  const payments = s.financialPayments.filter((p) => p.scope === scope),
    receipts = payments
      .map((p) => paymentView(s, p.id)!)
      .filter((p) => p.receipt);
  const gross = receipts.reduce((n, p) => n + p.snapshot.amountPesewas!, 0),
    refunds = payments.reduce((n, p) => n + confirmedRefund(s, p.id), 0);
  return {
    gross,
    refunds,
    retained: gross - refunds,
    receipts: receipts.length,
    unknownAccepted: payments.filter(
      (p) => financeVerified(s, p.id) && p.snapshot.amountPesewas === null,
    ).length,
  };
}
type Previous = Omit<
  BusinessState,
  | keyof FinanceState
  | keyof import("./purchasing").PurchasingState
  | keyof import("./treasury").TreasuryState | keyof import("./inventory").InventoryState | keyof import("./fuel").FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState
>;
export function extendFinanceState(
  old: Previous,
): Omit<
  BusinessState,
  | keyof import("./purchasing").PurchasingState
  | keyof import("./treasury").TreasuryState | keyof import("./inventory").InventoryState | keyof import("./fuel").FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState
> {
  const financialPayments: FinancialPayment[] = [],
    paymentEvidence: PaymentEvidence[] = [],
    financialEvents: FinancialEvent[] = [];
  for (const legacy of old.payments) {
    const b = old.bookings.find((b) => b.id === legacy.bookingId),
      period = old.periods.find((p) => p.id === legacy.periodId),
      sub = old.subscriptions.find(
        (s) => s.id === (legacy.subscriptionId ?? period?.subscriptionId),
      ),
      customerId = b?.customerId ?? sub?.customerId;
    if (!customerId)
      throw new Error("Cannot migrate payment customer relationship.");
    const known = ["PAY-B01-03", "PAY-B01-04", "PAY-B01-06"].includes(
        legacy.id,
      ),
      p: FinancialPayment = {
        id: legacy.id,
        commercialId: "COMMERCIAL-" + legacy.id,
        legacyPaymentId: legacy.id,
        customerId,
        bookingId: legacy.bookingId ?? null,
        periodId: legacy.periodId ?? null,
        subscriptionId: legacy.subscriptionId ?? null,
        studyRef: null,
        scope: "Operational source",
        provider: known ? "Paystack · synthetic" : "Imported accepted source",
        providerRef: known
          ? legacy.id === "PAY-B01-03"
            ? "PS-DEMO-03"
            : "PS-DEMO-" + legacy.id.slice(-2)
          : null,
        method:
          legacy.id === "PAY-B01-04"
            ? "Card · synthetic"
            : known
              ? "MoMo · synthetic"
              : "Method not loaded",
        currency: "GHS",
        time: known
          ? "2027-02-15T" +
            (legacy.id === "PAY-B01-04"
              ? "08:35:00Z"
              : legacy.id === "PAY-B01-06"
                ? "10:10:00Z"
                : "08:30:00Z")
          : "Imported time unverified",
        initialState:
          legacy.status === "Pending" ? "Pending verification" : "Initiated",
        receiptEvidence: legacy.matchedReceipt,
        snapshot: {
          amountPesewas: legacy.amountPesewas,
          charges: b?.charges ?? [],
          pricingReference: b
            ? (b.pricingReference ?? "")
            : "Accepted source reference; price not loaded",
        },
      };
    financialPayments.push(p);
    if (legacy.status === "Verified")
      financialEvents.push({
        id: "FIN-IMPORT-" + p.id,
        kind: "Imported verification",
        sourceId: p.id,
        evidenceId: null,
        amountPesewas: p.snapshot.amountPesewas,
        authorityId: null,
        allocations: [],
        actor: "Accepted source import",
        time: p.time,
        note: "Preserved existing accepted payment/coverage evidence; no new money or historical timestamp inferred.",
      });
  }
  const adjoa = old.bookings.find((b) => b.id === "COL-B01-03")!.customerId;
  const study = (
    id: string,
    customerId: string,
    amount: number,
    state: FinancialPayment["initialState"],
    ref: string | null,
    charges: readonly Charge[],
  ) => {
    financialPayments.push({
      id,
      commercialId: "COMMERCIAL-" + id,
      customerId,
      legacyPaymentId: null,
      bookingId: null,
      periodId: null,
      subscriptionId: null,
      studyRef: id === "PAY-DEMO-FULL-07" ? "COL-DEMO-FULL-07" : "DRAFT-" + id,
      scope: "B07 financial study",
      provider: "Paystack · synthetic",
      providerRef: ref,
      method:
        id === "PAY-DEMO-FULL-07" ? "Card · synthetic" : "MoMo · synthetic",
      currency: "GHS",
      time:
        id === "PAY-DEMO-FULL-07"
          ? "2027-02-15T14:10:00Z"
          : "2027-02-16T09:05:00Z",
      initialState: state,
      receiptEvidence: true,
      snapshot: {
        amountPesewas: amount,
        charges,
        pricingReference:
          "B07 isolated financial study; no new business rate or booking",
      },
    });
  };
  study(
    "PAY-DEMO-FULL-07",
    "CUS-MENSAH",
    10000,
    "Initiated",
    "PS-DEMO-FULL-07",
    [{ label: "Pre-service financial study", pesewas: 10000 }],
  );
  financialEvents.push({
    id: "FIN-IMPORT-FULL-07",
    kind: "Imported verification",
    sourceId: "PAY-DEMO-FULL-07",
    evidenceId: null,
    amountPesewas: 10000,
    authorityId: null,
    allocations: [],
    time: "2027-02-15T14:10:00Z",
    actor: "B07 synthetic source",
    note: "Explicit B07 pre-service study; does not add a booking or alter the operating receipt snapshot.",
  });
  const charges = old.bookings.find((b) => b.id === "COL-B01-03")!.charges;
  for (const [id, state, ref] of [
    ["PAY-PEND-07", "Pending verification", null],
    ["PAY-INIT-07", "Initiated", "PS-INIT-07"],
    ["PAY-FAIL-07", "Failed", "PS-FAIL-07"],
    ["PAY-VERIFY-07", "Pending verification", "PS-VERIFY-07"],
    ["PAY-UNRESOLVED-07", "Verification unresolved", "PS-UNRESOLVED-07"],
  ] as const)
    study(id, adjoa, 4200, state, ref, charges);
  const evidence = (
    id: string,
    paymentId: string,
    result: PaymentEvidence["result"],
    amount: number | null,
    source: PaymentEvidence["source"],
  ) => {
    const p = financialPayments.find((p) => p.id === paymentId)!;
    paymentEvidence.push({
      id,
      paymentId,
      commercialId: p.commercialId,
      provider: p.provider,
      providerRef: p.providerRef,
      currency: p.currency,
      amountPesewas: amount,
      result,
      time: "2027-02-16T09:10:00Z",
      source,
    });
  };
  evidence(
    "EV-REDIRECT-07",
    "PAY-PEND-07",
    "Redirect",
    4200,
    "Frontend observation",
  );
  evidence(
    "EV-BAD-AMOUNT-07",
    "PAY-UNRESOLVED-07",
    "Verified sample",
    4100,
    "Synthetic verification fixture",
  );
  evidence(
    "EV-VERIFY-07",
    "PAY-VERIFY-07",
    "Verified sample",
    4200,
    "Synthetic verification fixture",
  );
  evidence("EV-FAIL-07", "PAY-FAIL-07", "Failed", 4200, "Frontend observation");
  evidence(
    "EV-DUPLICATE-03A",
    "PAY-B01-03",
    "Verified sample",
    4200,
    "Synthetic verification fixture",
  );
  evidence(
    "EV-DUPLICATE-03B",
    "PAY-B01-03",
    "Verified sample",
    4200,
    "Synthetic verification fixture",
  );
  const refundRequests: RefundRequest[] = [
    {
      id: "RF-DEMO-01",
      paymentId: "PAY-B01-03",
      customerId: adjoa,
      intentKey: "WASHING-DEMO-07",
      requestedPesewas: 700,
      serviceLine: "Bin washing",
      reason:
        "B07 later partial-service study: GH₵7 washing refund; operational events remain independent.",
    },
    {
      id: "RF-DEMO-02",
      paymentId: "PAY-DEMO-FULL-07",
      customerId: "CUS-MENSAH",
      intentKey: "FULL-DEMO-07",
      requestedPesewas: 10000,
      serviceLine: "Pre-service financial study",
      reason:
        "B07 isolated pre-service full-refund study; no real cancellation policy inferred.",
    },
  ];
  const refundAuthorities = refundRequests.map((r, i) => ({
    id: i ? "APR-DEMO-FULL-07" : "APR-DEMO-07",
    refundId: r.id,
    paymentId: r.paymentId,
    maximumPesewas: r.requestedPesewas,
    serviceLine: r.serviceLine,
    source:
      "Test-only B07 case authorisation; O3/O6 eligibility and staff limits remain unresolved.",
  }));
  const refundEvidence = refundRequests.map((r) => ({
    id: "CONFIRM-" + r.id,
    refundId: r.id,
    paymentId: r.paymentId,
    amountPesewas: r.requestedPesewas,
    currency: "GHS",
    source: "Synthetic confirmation fixture" as const,
  }));
  for (const r of refundRequests)
    financialEvents.push({
      id: "FIN-REQUEST-" + r.id,
      kind: "Refund requested",
      sourceId: r.id,
      evidenceId: null,
      amountPesewas: r.requestedPesewas,
      authorityId: null,
      allocations: [],
      time: "2027-02-16T09:15:00Z",
      actor: "B07 synthetic source",
      note: r.reason,
    });
  const settlements: Settlement[] = [1, 2, 3].map((i) => ({
    id: "SET-DEMO-0" + i,
    provider: "Paystack · synthetic",
    providerRef: "PS-PAYOUT-DEMO-0" + i,
    destination: i === 2 ? "MOMO-DEMO-B" : "BANK-DEMO-A",
    date: "2027-02-16",
    scope: "B07 statement study; company account verification not implied",
  }));
  const settlementItems: SettlementItem[] = [
    {
      id: "ITEM-01A",
      settlementId: "SET-DEMO-01",
      paymentId: "PAY-B01-03",
      grossPesewas: 4200,
      feePesewas: 100,
      refundDeductedPesewas: 0,
    },
    {
      id: "ITEM-01B",
      settlementId: "SET-DEMO-01",
      paymentId: "PAY-DEMO-FULL-07",
      grossPesewas: 10000,
      feePesewas: 200,
      refundDeductedPesewas: 0,
    },
    {
      id: "ITEM-02",
      settlementId: "SET-DEMO-02",
      paymentId: "PAY-B01-06",
      grossPesewas: 2000,
      feePesewas: 50,
      refundDeductedPesewas: 0,
    },
    {
      id: "ITEM-03",
      settlementId: "SET-DEMO-03",
      paymentId: "PAY-B01-04",
      grossPesewas: 2000,
      feePesewas: null,
      refundDeductedPesewas: 0,
    },
  ];
  const statementEvidence: StatementEvidence[] = [
    {
      id: "BANK-DEMO-01",
      provider: "Paystack · synthetic",
      providerRef: "PS-PAYOUT-DEMO-01",
      destination: "BANK-DEMO-A",
      currency: "GHS",
      amountPesewas: 13900,
      eligibleSettlementIds: ["SET-DEMO-01"],
      source: "B07 matched statement fixture; not a live bank record",
    },
    ...[
      ["MOMO-DEMO-02A", 1850],
      ["MOMO-DEMO-02B", 1950],
      ["MOMO-SPLIT-02A", 1000],
      ["MOMO-SPLIT-02B", 950],
    ].map(([id, amount]) => ({
      id: String(id),
      provider: "Paystack · synthetic",
      providerRef: "PS-PAYOUT-DEMO-02",
      destination: "MOMO-DEMO-B",
      currency: "GHS",
      amountPesewas: Number(amount),
      eligibleSettlementIds: ["SET-DEMO-02"],
      source:
        "B07 alternative/split statement fixture; original mismatch remains evidence",
    })),
  ];
  financialEvents.push({
    id: "FIN-MATCH-01",
    kind: "Settlement matched",
    sourceId: "SET-DEMO-01",
    evidenceId: null,
    amountPesewas: 13900,
    authorityId: null,
    allocations: [{ statementId: "BANK-DEMO-01", pesewas: 13900 }],
    time: "2027-02-16T10:10:00Z",
    actor: "B07 synthetic source",
    note: "Preserved historical grouped settlement; transfer only, not additional customer sales.",
  });
  return {
    ...old,
    financialPayments,
    paymentEvidence,
    refundRequests,
    refundAuthorities,
    refundEvidence,
    settlements,
    settlementItems,
    statementEvidence,
    financialEvents,
  };
}
export type FinanceChange =
  | {
      kind: "payment-verify" | "payment-observe";
      paymentId: string;
      evidenceId: string;
      note: string;
    }
  | { kind: "refund-request"; record: RefundRequest }
  | {
      kind: "refund-approve";
      refundId: string;
      authorityId: string;
      amountPesewas: number;
      note: string;
    }
  | {
      kind: "refund-process" | "refund-fail" | "refund-uncertain";
      refundId: string;
      note: string;
    }
  | {
      kind: "refund-confirm";
      refundId: string;
      evidenceId: string;
      note: string;
    }
  | {
      kind: "settlement-match";
      settlementId: string;
      allocations: readonly { statementId: string; pesewas: number }[];
      note: string;
    }
  | { kind: "finance-note"; sourceId: string; note: string };
export function financeSource(c: FinanceChange) {
  return "paymentId" in c
    ? c.paymentId
    : "refundId" in c
      ? c.refundId
      : "settlementId" in c
        ? c.settlementId
        : c.kind === "refund-request"
          ? c.record.id
          : c.sourceId;
}
const positive = (v: number) => Number.isSafeInteger(v) && v > 0;
export function evidenceProblems(
  s: FinanceState,
  paymentId: string,
  evidenceId: string,
) {
  const p = s.financialPayments.find((p) => p.id === paymentId),
    e = s.paymentEvidence.find((e) => e.id === evidenceId);
  return !p ||
    !e ||
    e.paymentId !== p.id ||
    e.commercialId !== p.commercialId ||
    e.source !== "Synthetic verification fixture" ||
    e.result !== "Verified sample" ||
    !p.providerRef ||
    e.providerRef !== p.providerRef ||
    e.provider !== p.provider ||
    e.currency !== p.currency ||
    !positive(e.amountPesewas ?? 0) ||
    e.amountPesewas !== p.snapshot.amountPesewas
    ? [
        "Matching synthetic verification evidence is required: commercial identity, provider/reference, currency and exact accepted amount. Redirect/unknown evidence cannot verify payment.",
      ]
    : [];
}
export function matchProblems(
  s: FinanceState,
  id: string,
  allocations: Extract<
    FinanceChange,
    { kind: "settlement-match" }
  >["allocations"],
) {
  const batch = s.settlements.find((x) => x.id === id),
    totals = settlementTotals(s, id),
    errors: string[] = [];
  if (!batch) return ["Settlement not found."];
  if (totals.match)
    errors.push(
      "Settlement already matched; no duplicate credit or match is accepted.",
    );
  if (totals.net === null || !positive(totals.net))
    errors.push("Fees/net settlement unresolved; no amount is invented.");
  if (
    !allocations.length ||
    new Set(allocations.map((a) => a.statementId)).size !==
      allocations.length ||
    allocations.some((a) => !positive(a.pesewas))
  )
    errors.push(
      "Choose distinct evidence rows with positive whole-pesewa allocations.",
    );
  if (allocations.reduce((n, a) => n + a.pesewas, 0) !== totals.net)
    errors.push(
      "Unresolved amount difference: allocated evidence must equal the expected net; source amounts are unchanged.",
    );
  for (const a of allocations) {
    const e = s.statementEvidence.find((e) => e.id === a.statementId);
    const used = s.financialEvents
      .filter((e) => e.kind === "Settlement matched")
      .flatMap((e) => e.allocations)
      .filter((x) => x.statementId === a.statementId)
      .reduce((n, x) => n + x.pesewas, 0);
    if (
      !e ||
      !e.eligibleSettlementIds.includes(id) ||
      e.provider !== batch.provider ||
      e.providerRef !== batch.providerRef ||
      e.destination !== batch.destination ||
      e.currency !== "GHS" ||
      used + a.pesewas > e.amountPesewas
    )
      errors.push(
        "Unrelated, duplicated, insufficient or incompatible statement evidence: " +
          a.statementId +
          ".",
      );
  }
  return errors;
}
export function financeProblems(s: FinanceState, c: FinanceChange) {
  const errors: string[] = [],
    note = c.kind === "refund-request" ? c.record.reason : c.note;
  if (!note.trim())
    errors.push("A specific review reason/evidence note is required.");
  if (c.kind === "finance-note") {
    if (
      ![...s.financialPayments, ...s.refundRequests, ...s.settlements].some(
        (x) => x.id === c.sourceId,
      )
    )
      errors.push("Choose a current financial source.");
  } else if (c.kind === "payment-verify" || c.kind === "payment-observe") {
    const p = s.financialPayments.find((p) => p.id === c.paymentId),
      e = s.paymentEvidence.find((e) => e.id === c.evidenceId);
    if (!p || !e || e.paymentId !== p.id)
      errors.push("Evidence must refer to the same commercial payment.");
    if (c.kind === "payment-verify") {
      errors.push(...evidenceProblems(s, c.paymentId, c.evidenceId));
      if (financeVerified(s, c.paymentId))
        errors.push(
          "Commercial payment already verified; distinct duplicate provider events create no new receipt.",
        );
    } else if (
      s.financialEvents.some(
        (x) => x.kind === "Evidence observed" && x.evidenceId === c.evidenceId,
      )
    )
      errors.push("This evidence observation was already recorded.");
  } else if (c.kind === "refund-request") {
    const r = c.record,
      p = paymentView(s, r.paymentId);
    if (!p?.receipt || p.customerId !== r.customerId)
      errors.push(
        "A verified receipted payment and its correct customer are required.",
      );
    if (
      !r.id.trim() ||
      !r.intentKey.trim() ||
      !r.serviceLine.trim() ||
      !positive(r.requestedPesewas) ||
      r.requestedPesewas > (p?.retained ?? 0) - refundHeld(s, r.paymentId)
    )
      errors.push(
        "Positive refund must fit the remaining unreserved paid balance.",
      );
    if (
      s.refundRequests.some(
        (x) =>
          x.id === r.id ||
          (x.paymentId === r.paymentId &&
            x.intentKey.trim().toLowerCase() ===
              r.intentKey.trim().toLowerCase()),
      )
    )
      errors.push("Duplicate refund identity or commercial request intent.");
  } else if (c.kind === "settlement-match")
    errors.push(...matchProblems(s, c.settlementId, c.allocations));
  else if ("refundId" in c) {
    const r = s.refundRequests.find((r) => r.id === c.refundId),
      p = r ? paymentView(s, r.paymentId) : undefined,
      state = refundState(s, c.refundId),
      approved = s.financialEvents.find(
        (e) => e.sourceId === c.refundId && e.kind === "Refund approved",
      );
    if (!r || !p?.receipt || r.customerId !== p.customerId)
      return [
        ...errors,
        "Refund requires its original verified payment/customer.",
      ];
    if (c.kind === "refund-approve") {
      const auth = s.refundAuthorities.find((a) => a.id === c.authorityId);
      if (
        state !== "requested" ||
        approved ||
        !s.financialEvents.some(
          (e) => e.sourceId === r.id && e.kind === "Refund requested",
        )
      )
        errors.push("Only a requested refund can receive one test approval.");
      if (
        !auth ||
        auth.refundId !== r.id ||
        auth.paymentId !== p.id ||
        auth.serviceLine !== r.serviceLine ||
        !positive(c.amountPesewas) ||
        c.amountPesewas > auth.maximumPesewas ||
        c.amountPesewas > r.requestedPesewas ||
        c.amountPesewas > (p.retained ?? 0) - refundHeld(s, p.id, r.id)
      )
        errors.push(
          "No matching test-only case authority/remaining balance. Real O3/O6 eligibility and approval limits are unresolved.",
        );
    } else {
      const auth = s.refundAuthorities.find(
        (a) => a.id === approved?.authorityId,
      );
      if (
        !approved ||
        !auth ||
        auth.refundId !== r.id ||
        (approved.amountPesewas ?? 0) >
          (p.retained ?? 0) - refundHeld(s, p.id, r.id)
      )
        errors.push(
          "Current test authority and reserved refundable balance required.",
        );
      if (
        c.kind === "refund-process" &&
        !["approved", "failed"].includes(state)
      )
        errors.push(
          "Processing requires approval or an explicit failed retry; an uncertain result must be investigated.",
        );
      if (
        (c.kind === "refund-fail" || c.kind === "refund-uncertain") &&
        state !== "processing"
      )
        errors.push(
          "Only current simulated processing can record failure/uncertainty.",
        );
      if (c.kind === "refund-confirm") {
        const e = s.refundEvidence.find((e) => e.id === c.evidenceId);
        if (
          !["processing", "uncertain"].includes(state) ||
          !e ||
          e.refundId !== r.id ||
          e.paymentId !== p.id ||
          e.currency !== p.currency ||
          e.amountPesewas !== approved?.amountPesewas ||
          s.financialEvents.some(
            (x) =>
              x.kind === "Refund confirmed" &&
              (x.sourceId === r.id || x.evidenceId === c.evidenceId),
          )
        )
          errors.push(
            "A matching separate synthetic confirmation is required once; pending, failed or repeated results refund no additional money.",
          );
      }
    }
  }
  return [...new Set(errors)];
}
export function applyFinanceChange(
  s: BusinessState,
  c: FinanceChange,
  meta: { id: string; time: string },
  actor: string,
): BusinessState {
  const e: FinancialEvent = {
    id: meta.id,
    kind: "Investigation",
    sourceId: financeSource(c),
    evidenceId: null,
    amountPesewas: null,
    authorityId: null,
    allocations: [],
    time: meta.time,
    actor,
    note: c.kind === "refund-request" ? c.record.reason : c.note,
  };
  let next = s;
  if (c.kind === "refund-request") {
    next = { ...s, refundRequests: [...s.refundRequests, c.record] };
    e.kind = "Refund requested";
    e.amountPesewas = c.record.requestedPesewas;
  } else if (c.kind === "payment-verify" || c.kind === "payment-observe") {
    e.kind =
      c.kind === "payment-verify" ? "Payment verified" : "Evidence observed";
    e.evidenceId = c.evidenceId;
    if (c.kind === "payment-verify") {
      const p = s.financialPayments.find((p) => p.id === c.paymentId)!;
      e.amountPesewas = p.snapshot.amountPesewas;
      next = {
        ...s,
        payments: s.payments.map((x) =>
          x.id === p.legacyPaymentId
            ? { ...x, status: "Verified", matchedReceipt: p.receiptEvidence }
            : x,
        ),
      };
    }
  } else if (c.kind === "refund-approve") {
    e.kind = "Refund approved";
    e.authorityId = c.authorityId;
    e.amountPesewas = c.amountPesewas;
  } else if (c.kind === "refund-confirm") {
    e.kind = "Refund confirmed";
    e.evidenceId = c.evidenceId;
    e.amountPesewas = s.refundEvidence.find(
      (x) => x.id === c.evidenceId,
    )!.amountPesewas;
  } else if (c.kind === "refund-process") e.kind = "Refund processing";
  else if (c.kind === "refund-fail") e.kind = "Refund failed";
  else if (c.kind === "refund-uncertain") e.kind = "Refund uncertain";
  else if (c.kind === "settlement-match") {
    e.kind = "Settlement matched";
    e.allocations = c.allocations;
    e.amountPesewas = settlementTotals(s, c.settlementId).net;
  }
  return { ...next, financialEvents: [...next.financialEvents, e] };
}
// Relationship and replay validation is independent of today's simulated staff permissions.
export function validFinanceHistory(s: BusinessState) {
  const ids = new Set<string>(),
    commercial = new Set<string>(),
    providerRefs = new Set<string>();
  for (const p of s.financialPayments) {
    if (
      ids.has(p.id) ||
      commercial.has(p.commercialId) ||
      !s.customers.some((c) => c.id === p.customerId) ||
      (p.bookingId &&
        !s.bookings.some(
          (b) => b.id === p.bookingId && b.customerId === p.customerId,
        )) ||
      (p.periodId && !s.periods.some((x) => x.id === p.periodId)) ||
      (p.subscriptionId &&
        !s.subscriptions.some(
          (x) => x.id === p.subscriptionId && x.customerId === p.customerId,
        ))
    )
      return false;
    ids.add(p.id);
    commercial.add(p.commercialId);
    if (p.providerRef) {
      const key = p.provider + "|" + p.providerRef;
      if (providerRefs.has(key)) return false;
      providerRefs.add(key);
    }
    if (
      p.snapshot.amountPesewas !== null &&
      (!Number.isSafeInteger(p.snapshot.amountPesewas) ||
        p.snapshot.amountPesewas < 0)
    )
      return false;
    const legacy = s.payments.find((x) => x.id === p.legacyPaymentId);
    if (
      p.legacyPaymentId &&
      (!legacy ||
        legacy.amountPesewas !== p.snapshot.amountPesewas ||
        legacy.bookingId !== (p.bookingId ?? undefined) ||
        legacy.periodId !== (p.periodId ?? undefined) ||
        legacy.subscriptionId !== (p.subscriptionId ?? undefined) ||
        (legacy.status === "Verified") !== financeVerified(s, p.id) ||
        legacy.matchedReceipt !== p.receiptEvidence)
    )
      return false;
    if (
      p.snapshot.charges.length &&
      p.snapshot.amountPesewas !== null &&
      p.snapshot.charges.reduce((n, c) => n + c.pesewas, 0) !==
        p.snapshot.amountPesewas
    )
      return false;
    const b = s.bookings.find((b) => b.id === p.bookingId);
    if (
      b &&
      (JSON.stringify(b.charges) !== JSON.stringify(p.snapshot.charges) ||
        (b.pricingReference ?? "") !== p.snapshot.pricingReference)
    )
      return false;
  }
  if (
    !s.payments.every(
      (p) =>
        s.financialPayments.filter((f) => f.legacyPaymentId === p.id).length ===
        1,
    )
  )
    return false;
  const uniques = (rows: readonly { id: string }[]) =>
    new Set(rows.map((x) => x.id)).size === rows.length;
  if (!financeKeys.every((k) => uniques(s[k]))) return false;
  if (
    !s.paymentEvidence.every((e) => ids.has(e.paymentId)) ||
    !s.refundRequests.every(
      (r) =>
        ids.has(r.paymentId) &&
        s.financialPayments.some(
          (p) => p.id === r.paymentId && p.customerId === r.customerId,
        ) &&
        positive(r.requestedPesewas),
    )
  )
    return false;
  if (
    new Set(
      s.refundRequests.map(
        (r) => r.paymentId + "|" + r.intentKey.trim().toLowerCase(),
      ),
    ).size !== s.refundRequests.length
  )
    return false;
  for (const a of s.refundAuthorities)
    if (
      !s.refundRequests.some(
        (r) =>
          r.id === a.refundId &&
          r.paymentId === a.paymentId &&
          r.serviceLine === a.serviceLine,
      ) ||
      !positive(a.maximumPesewas)
    )
      return false;
  for (const e of s.refundEvidence)
    if (
      !s.refundRequests.some(
        (r) => r.id === e.refundId && r.paymentId === e.paymentId,
      ) ||
      !positive(e.amountPesewas)
    )
      return false;
  for (const i of s.settlementItems)
    if (
      !s.settlements.some((b) => b.id === i.settlementId) ||
      !ids.has(i.paymentId) ||
      !financeVerified(s, i.paymentId) ||
      !positive(i.grossPesewas) ||
      i.grossPesewas < (i.feePesewas ?? 0) + i.refundDeductedPesewas
    )
      return false;
  for (const p of s.financialPayments)
    if (
      s.settlementItems
        .filter((i) => i.paymentId === p.id)
        .reduce((n, i) => n + i.grossPesewas, 0) >
      (p.snapshot.amountPesewas ?? 0)
    )
      return false;
  let previous: FinanceState = { ...s, financialEvents: [] };
  for (const e of s.financialEvents) {
    if (
      !e.note.trim() ||
      (e.kind !== "Settlement matched" && e.allocations.length) ||
      (e.kind !== "Refund approved" && e.authorityId !== null) ||
      (!["Payment verified", "Evidence observed", "Refund confirmed"].includes(
        e.kind,
      ) &&
        e.evidenceId !== null) ||
      ([
        "Evidence observed",
        "Refund processing",
        "Refund failed",
        "Refund uncertain",
        "Investigation",
      ].includes(e.kind) &&
        e.amountPesewas !== null)
    )
      return false;
    let c: FinanceChange | undefined;
    if (e.kind === "Imported verification") {
      const p = s.financialPayments.find((p) => p.id === e.sourceId);
      if (
        !p ||
        (!p.legacyPaymentId && p.id !== "PAY-DEMO-FULL-07") ||
        financeVerified(previous, p.id) ||
        e.amountPesewas !== p.snapshot.amountPesewas
      )
        return false;
    } else if (e.kind === "Payment verified" || e.kind === "Evidence observed")
      c = {
        kind:
          e.kind === "Payment verified" ? "payment-verify" : "payment-observe",
        paymentId: e.sourceId,
        evidenceId: e.evidenceId ?? "",
        note: e.note,
      };
    else if (e.kind === "Refund requested") {
      const r = s.refundRequests.find((r) => r.id === e.sourceId);
      const priorRequests = previous.refundRequests.filter((x) =>
        previous.financialEvents.some(
          (p) => p.kind === "Refund requested" && p.sourceId === x.id,
        ),
      );
      if (
        !r ||
        financeProblems(
          { ...previous, refundRequests: priorRequests },
          { kind: "refund-request", record: r },
        ).length ||
        previous.financialEvents.some(
          (x) => x.kind === e.kind && x.sourceId === e.sourceId,
        ) ||
        !s.refundRequests.some(
          (r) => r.id === e.sourceId && r.requestedPesewas === e.amountPesewas,
        )
      )
        return false;
    } else if (e.kind === "Refund approved")
      c = {
        kind: "refund-approve",
        refundId: e.sourceId,
        authorityId: e.authorityId ?? "",
        amountPesewas: e.amountPesewas ?? 0,
        note: e.note,
      };
    else if (
      e.kind === "Refund processing" ||
      e.kind === "Refund failed" ||
      e.kind === "Refund uncertain"
    )
      c = {
        kind:
          e.kind === "Refund processing"
            ? "refund-process"
            : e.kind === "Refund failed"
              ? "refund-fail"
              : "refund-uncertain",
        refundId: e.sourceId,
        note: e.note,
      };
    else if (e.kind === "Refund confirmed")
      c = {
        kind: "refund-confirm",
        refundId: e.sourceId,
        evidenceId: e.evidenceId ?? "",
        note: e.note,
      };
    else if (e.kind === "Settlement matched")
      c = {
        kind: "settlement-match",
        settlementId: e.sourceId,
        allocations: e.allocations,
        note: e.note,
      };
    else if (e.kind === "Investigation")
      c = { kind: "finance-note", sourceId: e.sourceId, note: e.note };
    if (c && financeProblems(previous, c).length) return false;
    if (
      e.kind === "Refund confirmed" &&
      e.amountPesewas !==
        s.refundEvidence.find((x) => x.id === e.evidenceId)?.amountPesewas
    )
      return false;
    if (
      e.kind === "Payment verified" &&
      e.amountPesewas !==
        s.financialPayments.find((p) => p.id === e.sourceId)?.snapshot
          .amountPesewas
    )
      return false;
    if (
      e.kind === "Settlement matched" &&
      e.amountPesewas !== settlementTotals(previous, e.sourceId).net
    )
      return false;
    previous = {
      ...previous,
      financialEvents: [...previous.financialEvents, e],
    };
  }
  return s.refundRequests.every(
    (r) =>
      s.financialEvents.filter(
        (e) => e.sourceId === r.id && e.kind === "Refund requested",
      ).length === 1,
  );
}
