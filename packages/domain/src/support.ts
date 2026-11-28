import {currentAssignments} from './routing';
import type { Actor, BusinessState, Permission } from "./business";
import { validDate, dayAvailability, timeMinutes } from "./areas";
import {
  binPosition,
  binView,
  returnOutcome,
  returnPlanProblems,
} from "./bins";
import { driverAvailableAt } from "./people";
import {
  vehicleAvailableAt,
  employeeEligible,
  assignmentActive,
} from "./workforce";
import { paymentView } from "./finance";

export const supportCategories = [
  "Missed collection",
  "Incomplete collection",
  "Delayed collection",
  "Payment dispute",
  "Subscription problem",
  "Original bin not returned",
  "Temporary bin not retrieved",
  "Washing delay",
  "Damaged or missing bin",
  "Scheduling problem",
  "Other",
] as const;
export type SupportCategory = (typeof supportCategories)[number];
export type SupportSource = {
  type:
    | "Customer"
    | "Booking"
    | "Return"
    | "Bin"
    | "Payment"
    | "Refund"
    | "Subscription";
  id: string;
};
export type CaseStatus =
  | "Open"
  | "Investigating"
  | "Customer information needed"
  | "Recovery review"
  | "Resolved";
export interface SupportCase {
  id: string;
  customerId: string;
  source: SupportSource;
  category: SupportCategory;
  subject: string;
  description: string;
  reportedAt: string;
  ownerEmployeeId: string;
  status: CaseStatus;
  followUp: string;
  nextAction: string;
}
export const publicUpdates = {
  reviewing: "We are reviewing your request.",
  return:
    "Your bin return request remains open. We will contact you to agree the next step.",
  access: "Please contact support about access to your collection location.",
  information:
    "Please contact support with the information needed for your case.",
} as const;
export type PublicUpdate = keyof typeof publicUpdates;
export const templateFamilies = [
  "Booking confirmation",
  "Payment confirmation",
  "Collection reminder",
  "Collection completed",
  "Bin taken for washing",
  "Washing completed",
  "Bin ready for return",
  "Original bin returned",
  "Temporary bin retrieved",
  "Subscription reminder",
  "Support update",
  "Deletion acknowledgment",
  "Information request",
] as const;
export type TemplateFamily = (typeof templateFamilies)[number];
export interface MessageTemplate {
  id: string;
  family: TemplateFamily;
  version: number;
  subject: string;
  body: string;
  variables: readonly string[];
  status: "Published fixture" | "Draft" | "Publication proposed";
}
export interface MessageSnapshot {
  customerId: string;
  source: SupportSource | { type: "Case" | "Deletion"; id: string };
  channel: "Email" | "Push";
  recipient: string;
  templateVersionId: string;
  subject: string;
  body: string;
  values: Record<string, string>;
  triggerId: string;
}
export type NotificationStage =
  | "Draft"
  | "Queued"
  | "Processing"
  | "Sent"
  | "Delivery unknown"
  | "Delivery confirmed"
  | "Failed"
  | "Retry pending"
  | "Cancelled";
export interface NotificationAttempt {
  id: string;
  previousAttemptId: string;
  state: NotificationStage;
  time: string;
  evidence: string;
  note: string;
}
export interface NotificationRecord {
  id: string;
  snapshot: MessageSnapshot;
  attempts: NotificationAttempt[];
  createdAt: string;
}
export interface RecoveryFollowUp {
  id: string;
  caseId: string;
  action: "Investigate" | "Propose visit";
  date: string;
  start: number;
  end: number;
  driverId: string;
  vehicleId: string;
  customerArrangement: string;
  fingerprint: string;
  note: string;
  state: "Recorded follow-up" | "Proposal recorded; owning workflow pending";
}
export type DeletionStage =
  | "Request received"
  | "Under review"
  | "Service coordination pending"
  | "Data-processing coordination pending"
  | "Unable to complete"
  | "Processing failed";
export const deletionStages: DeletionStage[] = [
  "Request received",
  "Under review",
  "Service coordination pending",
  "Data-processing coordination pending",
  "Unable to complete",
  "Processing failed",
];
export interface DeletionRequest {
  id: string;
  customerId: string;
  requestedAt: string;
  note: string;
  state: DeletionStage;
  identity:
    | "Verification required"
    | "Synthetic evidence received; verification pending";
  evidence: string;
}
export type SupportChange =
  | { kind: "case-create"; record: SupportCase; note: string }
  | {
      kind: "case-update";
      caseId: string;
      status: CaseStatus;
      ownerEmployeeId: string;
      nextAction: string;
      followUp: string;
      evidence: string;
      note: string;
    }
  | { kind: "internal-note"; caseId: string; note: string }
  | {
      kind: "customer-update";
      caseId: string;
      notificationId: string;
      update: PublicUpdate;
      channel: "Email" | "Push";
      note: string;
    }
  | { kind: "recovery"; record: RecoveryFollowUp; note: string }
  | { kind: "template-save"; record: MessageTemplate; note: string }
  | { kind: "template-propose"; templateVersionId: string; note: string }
  | {
      kind: "notification-create";
      notificationId: string;
      customerId: string;
      source: MessageSnapshot["source"];
      templateVersionId: string;
      channel: "Email" | "Push";
      note: string;
    }
  | {
      kind: "notification-retry";
      notificationId: string;
      attemptId: string;
      note: string;
    }
  | {
      kind: "notification-transition";
      notificationId: string;
      attemptId: string;
      action:
        | "Queue"
        | "Start"
        | "Sent"
        | "Failed"
        | "Delivery unknown"
        | "Delivery confirmed"
        | "Cancel";
      evidence: string;
      note: string;
    }
  | { kind: "deletion-request"; record: DeletionRequest; note: string }
  | {
      kind: "deletion-coordinate";
      requestId: string;
      state: DeletionStage;
      evidence: string;
      note: string;
    }
  | {
      kind: "deletion-evidence";
      requestId: string;
      evidence: string;
      note: string;
    }
  | {
      kind: "media-followup";
      bookingId: string;
      state: "Failed" | "Review pending";
      evidence: string;
      note: string;
    };
export interface SupportEvent {
  id: string;
  actor: string;
  time: string;
  change: SupportChange;
  snapshot?: MessageSnapshot;
  previousSeal: string;
  seal: string;
}
export interface SupportState {
  supportEvents: readonly SupportEvent[];
}
export const supportKeys = ["supportEvents"] as const;
export const extendSupportState = (
  s: Omit<BusinessState, keyof SupportState | keyof import('./administration').AdministrationState>,
): Omit<BusinessState,keyof import('./administration').AdministrationState> => ({ ...s, supportEvents: [] });
export const supportFixtureClock = "2027-02-19T13:30:00Z";
const date = "2027-02-19T13:00:00Z";
const initialCases: readonly SupportCase[] = [
  {
    id: "SUP-B13-DEMO-01",
    customerId: "CUS-AMA",
    source: { type: "Return", id: "RET-FEB-02" },
    category: "Original bin not returned",
    subject: "Original bin return follow-up",
    description:
      "Customer reports a delayed original-bin return. Inspect actual DMP-M01 and TMP-M01 custody; source pickup reference is not loaded.",
    reportedAt: date,
    ownerEmployeeId: "",
    status: "Open",
    followUp: "",
    nextAction: "Review original return and separate temporary retrieval",
  },
  {
    id: "SUP-B13-DEMO-02",
    customerId: "CUS-B01-5",
    source: { type: "Booking", id: "COL-B01-05" },
    category: "Missed collection",
    subject: "Reported missed included collection",
    description:
      "Synthetic customer report about the existing collection. Its source remains confirmed / not started; no new booking, remedy or entitlement is created.",
    reportedAt: date,
    ownerEmployeeId: "",
    status: "Investigating",
    followUp: "",
    nextAction: "Investigate original service and arrangement",
  },
  {
    id: "SUP-B13-DEMO-03",
    customerId: "CUS-B01-1",
    source: { type: "Booking", id: "COL-M5-01" },
    category: "Washing delay",
    subject: "Washing and original-return follow-up",
    description:
      "Initial waste collection is complete. Washing and original return remain separate source operations.",
    reportedAt: date,
    ownerEmployeeId: "",
    status: "Open",
    followUp: "",
    nextAction: "Inspect washing source; no turnaround promise",
  },
];
const variablesFor = (f: TemplateFamily) =>
  f === "Support update" || f === "Information request"
    ? ["customer_name", "case_reference", "public_update"]
    : ["customer_name", "service_reference", "service_date"];
export const templateId = (f: TemplateFamily) =>
  "TPL-" + f.toUpperCase().replace(/[^A-Z0-9]+/g, "-");
export const templateVersionKey = (
  t: Pick<MessageTemplate, "id" | "version">,
) => t.id + "-v" + t.version;
function seedTemplates(): MessageTemplate[] {
  return templateFamilies.map((f) => ({
    id: templateId(f),
    family: f,
    version: 1,
    status: "Published fixture",
    variables: variablesFor(f),
    subject:
      f +
      " · " +
      (f === "Support update" || f === "Information request"
        ? "{{case_reference}}"
        : "{{service_reference}}"),
    body:
      f === "Support update" || f === "Information request"
        ? "Hello {{customer_name}}, {{public_update}} Case: {{case_reference}}."
        : "Hello {{customer_name}}, " +
          f +
          ": {{service_reference}}. Service context: {{service_date}}.",
  }));
}
export function sourceCustomer(
  s: BusinessState,
  source: MessageSnapshot["source"],
): string | undefined {
  if (source.type === "Customer")
    return s.customers.find((c) => c.id === source.id)?.id;
  if (source.type === "Booking")
    return s.bookings.find((b) => b.id === source.id)?.customerId;
  if (source.type === "Return")
    return s.bins.find((b) => b.id === source.id)?.customerId;
  if (source.type === "Bin")
    return (
      binPosition(s, source.id)?.customerId ??
      s.bins.find((b) => b.binId === source.id || b.temporaryId === source.id)
        ?.customerId
    );
  if (source.type === "Payment")
    return s.financialPayments.find((p) => p.id === source.id)?.customerId;
  if (source.type === "Refund")
    return s.refundRequests.find((r) => r.id === source.id)?.customerId;
  if (source.type === "Subscription")
    return s.subscriptions.find((p) => p.id === source.id)?.customerId;
  if (source.type === "Case")
    return supportCases(s).find((c) => c.id === source.id)?.customerId;
  return deletionRequests(s).find((r) => r.id === source.id)?.customerId;
}
export const supportSourceHref = (r: MessageSnapshot["source"]) =>
  ({
    Customer: "/customers/",
    Booking: "/bookings/",
    Return: "/returns/",
    Bin: "/bins/",
    Payment: "/payments/",
    Refund: "/refunds/",
    Subscription: "/subscriptions/",
    Case: "/support/",
    Deletion: "/deletion-requests?request=",
  })[r.type] + r.id;
export function supportCases(s: BusinessState): SupportCase[] {
  const out = initialCases
    .filter((r) => sourceCustomer(s, r.source) === r.customerId)
    .map((r) => ({ ...r }));
  for (const e of s.supportEvents) {
    const c = e.change;
    if (c.kind === "case-create") out.push({ ...c.record });
    if (c.kind === "case-update") {
      const i = out.findIndex((r) => r.id === c.caseId);
      if (i >= 0)
        out[i] = {
          ...out[i],
          status: c.status,
          ownerEmployeeId: c.ownerEmployeeId,
          nextAction: c.nextAction,
          followUp: c.followUp,
        };
    }
  }
  return out;
}
export function deletionRequests(s: BusinessState): DeletionRequest[] {
  const out: DeletionRequest[] = s.customers.some((c) => c.id === "CUS-AMA")
    ? [
        {
          id: "DEL-027",
          customerId: "CUS-AMA",
          requestedAt: date,
          note: "Retained synthetic request context; actual identity and data-processing decisions remain pending.",
          state: "Request received",
          identity: "Verification required",
          evidence: "B13 prototype context only; not an identity verification",
        },
      ]
    : [];
  for (const e of s.supportEvents) {
    const c = e.change;
    if (c.kind === "deletion-request") out.push({ ...c.record });
    if (c.kind === "deletion-coordinate" || c.kind === "deletion-evidence") {
      const r = out.find((r) => r.id === c.requestId);
      if (r) {
        if (c.kind === "deletion-coordinate") r.state = c.state;
        else r.identity = "Synthetic evidence received; verification pending";
        r.evidence = c.evidence;
        r.note = c.note;
      }
    }
  }
  return out;
}
export function supportTemplates(s: BusinessState): MessageTemplate[] {
  const out = seedTemplates();
  for (const e of s.supportEvents) {
    const c = e.change;
    if (c.kind === "template-save") out.push({ ...c.record });
    if (c.kind === "template-propose") {
      const t = out.find((t) => templateVersionKey(t) === c.templateVersionId);
      if (t) t.status = "Publication proposed";
    }
  }
  return out;
}
export function customerObligations(s: BusinessState, customerId: string) {
  const bookings = s.bookings.filter((b) => b.customerId === customerId);
  const bins = s.bins
    .filter((b) => b.customerId === customerId)
    .map((b) => ({
      ...b,
      outcome: returnOutcome(s, b),
      original: binView(s, b.binId),
      temporary: b.temporaryId ? binView(s, b.temporaryId) : undefined,
    }));
  return {
    customer: s.customers.find((c) => c.id === customerId),
    bookings,
    bins,
    subscriptions: s.subscriptions.filter((p) => p.customerId === customerId),
    payments: s.financialPayments
      .filter((p) => p.customerId === customerId)
      .map((p) => paymentView(s, p.id)!),
    refunds: s.refundRequests.filter((r) => r.customerId === customerId),
    companyBins: s.physicalBins
      .filter((b) => binPosition(s, b.id)?.customerId === customerId)
      .map((b) => binView(s, b.id)!),
    incompleteBookings: bookings.filter(
      (b) =>
        s.progress.find((p) => p.bookingId === b.id)?.phase !== "Completed",
    ),
  };
}
export function caseObligations(s: BusinessState, c: SupportCase) {
  const b =
    c.source.type === "Booking"
      ? s.bookings.find((b) => b.id === c.source.id)
      : undefined;
  const bins = s.bins.filter(
    (x) =>
      x.customerId === c.customerId &&
      (c.source.type === "Customer" ||
        (c.source.type === "Return" && x.id === c.source.id) ||
        (c.source.type === "Bin" &&
          [x.binId, x.temporaryId].includes(c.source.id)) ||
        (!!b && x.bookingId === b.id)),
  );
  const rows: {
    id: string;
    label: string;
    state: string;
    outstanding: boolean;
    href: string;
  }[] = [];
  if (b)
    rows.push({
      id: b.id,
      label: "Initial waste collection",
      state:
        s.progress.find((p) => p.bookingId === b.id)?.state ?? "Not started",
      outstanding:
        s.progress.find((p) => p.bookingId === b.id)?.phase !== "Completed",
      href: "/bookings/" + b.id,
    });
  for (const x of bins) {
    const o = returnOutcome(s, x);
    rows.push({
      id: x.binId,
      label: "Original return",
      state: binView(s, x.binId)?.custody ?? "Unresolved",
      outstanding: !o.returned,
      href: "/returns/" + x.id,
    });
    if (x.temporaryId) {
      rows.push({
        id: x.temporaryId,
        label: "Temporary retrieval",
        state: binView(s, x.temporaryId)?.custody ?? "Unresolved",
        outstanding: !o.retrieved,
        href: "/returns/" + x.id,
      });
      rows.push({
        id: x.temporaryId + "-rubbish",
        label: "Included temporary-bin rubbish",
        state: o.rubbish
          ? "Handled by accepted source"
          : "Outstanding; no extra charge",
        outstanding: !o.rubbish,
        href: "/returns/" + x.id,
      });
    }
  }
  if (["Payment", "Refund", "Subscription"].includes(c.source.type))
    rows.push({
      id: c.source.id,
      label: "Source policy review",
      state: "Owning workflow and remedy decision required",
      outstanding: true,
      href: supportSourceHref(c.source),
    });
  return rows;
}
export function recoveryFingerprint(s: BusinessState, c: SupportCase) {
  return digest({
    source: c.source,
    obligations: caseObligations(s, c),
    assignments: s.assignments,
    restrictions: s.vehicleRestrictions,
    periods: s.driverPeriods,
    areas: s.areaConfigs,
    days: s.dayConfigs,
  });
}
export function recoveryProblems(
  s: BusinessState,
  r: RecoveryFollowUp,
): string[] {
  const c = supportCases(s).find((c) => c.id === r.caseId);
  if (!c) return ["Choose a current support case."];
  const errors: string[] = [];
  if (r.fingerprint !== recoveryFingerprint(s, c))
    errors.push("Recovery source changed; reopen the proposal.");
  if (c.status === "Resolved" || !r.note.trim())
    errors.push("An open case and a recorded reason are required.");
  if (r.action === "Investigate") return errors;
  if (
    !validDate(r.date) ||
    !Number.isInteger(r.start) ||
    !Number.isInteger(r.end) ||
    r.start < 0 ||
    r.end > 1440 ||
    r.start >= r.end ||
    !r.customerArrangement.trim()
  )
    return [
      ...errors,
      "Record a valid proposed date/window and customer-arrangement context.",
    ];
  const physicalIssue = [
    "Original bin not returned",
    "Temporary bin not retrieved",
    "Washing delay",
    "Damaged or missing bin",
  ].includes(c.category);
  const relatedReturn =
    c.source.type === "Return"
      ? c.source.id
      : physicalIssue
        ? s.bins.find(
            (b) =>
              b.customerId === c.customerId &&
              (b.bookingId === c.source.id ||
                b.binId === c.source.id ||
                b.temporaryId === c.source.id),
          )?.id
        : undefined;
  if (physicalIssue && !relatedReturn)
    errors.push(
      "Physical follow-up requires its owning bin/return task; investigate the source first.",
    );
  if (relatedReturn)
    return [
      ...errors,
      ...returnPlanProblems(s, {
        id: r.id,
        obligationId: relatedReturn,
        date: r.date,
        start: r.start,
        end: r.end,
        driverId: r.driverId,
        vehicleId: r.vehicleId,
        status: "Proposal",
        reason: r.note,
      }),
    ];
  const b =
    c.source.type === "Booking"
      ? s.bookings.find((b) => b.id === c.source.id)
      : undefined;
  if (!b)
    return [
      ...errors,
      "A visit proposal requires an existing booking or return task. Use investigation for other sources.",
    ];
  const day = dayAvailability(s, b.areaId, r.date);
  if (
    !day.open ||
    r.start < timeMinutes(day.start) ||
    r.end > timeMinutes(day.end)
  )
    errors.push("Coverage/date/window is unavailable.");
  const own = b.date === r.date ? 1 : 0;
  if (
    day.limits.collections === null ||
    day.reserved.collections! - own + 1 > day.limits.collections
  )
    errors.push("Collection capacity is unconfigured or fully reserved.");
  if (
    !driverAvailableAt(s, r.driverId, r.date, r.start, r.end) ||
    !employeeEligible(s, r.driverId)
  )
    errors.push(
      "Driver is unavailable, unauthorised or employment-ineligible.",
    );
  if (!vehicleAvailableAt(s, r.vehicleId, r.date, r.start, r.end))
    errors.push("Vehicle unavailable for this window.");
  for (const a of currentAssignments(s).filter(
    (a) =>
      a.date === r.date &&
      a.start < r.end &&
      a.end > r.start &&
      assignmentActive(s, a),
  ))
    if (a.driverId === r.driverId || a.vehicleId === r.vehicleId)
      errors.push("Known assignment conflict: " + a.id);
  for (const p of s.returnPlans.filter(
    (p) =>
      p.status !== "Proposal" &&
      p.date === r.date &&
      p.start < r.end &&
      p.end > r.start,
  ))
    if (p.driverId === r.driverId || p.vehicleId === r.vehicleId)
      errors.push("Known return-appointment conflict: " + p.obligationId);
  return errors;
}
export function recoveryFollowUps(s: BusinessState) {
  return s.supportEvents.flatMap((e) =>
    e.change.kind === "recovery"
      ? [{ ...e.change.record, actor: e.actor, time: e.time }]
      : [],
  );
}
export function templateProblems(t: MessageTemplate) {
  const problems: string[] = [];
  if (
    !templateFamilies.includes(t.family) ||
    !t.id.trim() ||
    !Number.isSafeInteger(t.version) ||
    t.version < 1 ||
    !t.subject.trim() ||
    !t.body.trim() ||
    t.subject.length > 180 ||
    t.body.length > 2000
  )
    problems.push(
      "A configured family, stable ID/version and bounded subject/body are required.",
    );
  const permitted = variablesFor(t.family);
  const used = [
    ...(t.subject + " " + t.body).matchAll(/\{\{\s*([^{}]+?)\s*\}\}/g),
  ].map((m) => m[1]);
  if (
    used.some((v) => !permitted.includes(v)) ||
    t.variables.some((v) => !permitted.includes(v)) ||
    new Set(t.variables).size !== t.variables.length
  )
    problems.push("Unknown or internal-only template variable.");
  if (
    /\{\{|\}\}/.test((t.subject + t.body).replace(/\{\{\s*[^{}]+?\s*\}\}/g, ""))
  )
    problems.push("Malformed template placeholder.");
  if (
    /(?:DRV-|EMP-|PERSON-|GA-\d|salary|payroll|driver assignment|driver accepted|searching for a driver|internal_note|<img|data:|https?:\/\/)/i.test(
      t.subject + t.body,
    )
  )
    problems.push(
      "Customer templates cannot include internal allocation, payroll, diagnostics or media links.",
    );
  return problems;
}
function renderText(text: string, values: Record<string, string>) {
  return text.replace(
    /\{\{\s*([^{}]+?)\s*\}\}/g,
    (_, k: string) => values[k] ?? "[Value unavailable]",
  );
}
export function messageSnapshot(
  s: BusinessState,
  customerId: string,
  source: MessageSnapshot["source"],
  versionId: string,
  channel: "Email" | "Push",
  triggerId: string,
  update: PublicUpdate = "reviewing",
): MessageSnapshot {
  const c = s.customers.find((c) => c.id === customerId),
    t = supportTemplates(s).find((t) => templateVersionKey(t) === versionId);
  if (!c || !t) throw Error("Customer or template unavailable.");
  const b =
    source.type === "Booking"
      ? s.bookings.find((b) => b.id === source.id)
      : undefined;
  const values = Object.fromEntries(
    t.variables.map((k) => [
      k,
      (
        {
          customer_name: c.name,
          service_reference: source.id,
          service_date: b?.date ?? "See the existing service record",
          case_reference: source.type === "Case" ? source.id : "No case",
          public_update: publicUpdates[update],
        } as Record<string, string>
      )[k] ?? "[Value unavailable]",
    ]),
  );
  return {
    customerId,
    source,
    channel,
    recipient: channel === "Email" ? c.email : "TEST-PUSH:" + customerId,
    templateVersionId: versionId,
    subject: renderText(t.subject, values),
    body: renderText(t.body, values),
    values,
    triggerId,
  };
}
export function previewSupportTemplate(
  s: BusinessState,
  t: MessageTemplate,
  customerId: string,
  source: MessageSnapshot["source"],
  actor?: Actor,
) {
  const errors = [...templateProblems(t), ...sourceAccess(source, actor)];
  if (sourceCustomer(s, source) !== customerId)
    errors.push("Preview source belongs to a different customer.");
  if (errors.length) throw Error(errors.join(" "));
  const base = messageSnapshot(
    s,
    customerId,
    source,
    templateId(t.family) + "-v1",
    "Email",
    "UNSENT-PREVIEW",
  );
  const eligibility = notificationEligibility(s, { snapshot: base });
  if (eligibility.length) throw Error(eligibility.join(" "));
  return {
    ...base,
    templateVersionId: templateVersionKey(t),
    subject: renderText(t.subject, base.values),
    body: renderText(t.body, base.values),
  };
}
function fixtureMessage(
  id: string,
  family: TemplateFamily,
  source: MessageSnapshot["source"],
  state: NotificationStage,
  values: Record<string, string>,
  channel: "Email" | "Push" = "Email",
): NotificationRecord {
  const t = seedTemplates().find((t) => t.family === family)!;
  return {
    id,
    createdAt: date,
    snapshot: {
      customerId: "CUS-AMA",
      source,
      channel,
      recipient:
        channel === "Email" ? "ama.mensah@example.test" : "TEST-PUSH:CUS-AMA",
      templateVersionId: templateVersionKey(t),
      subject: renderText(t.subject, values),
      body: renderText(t.body, values),
      values,
      triggerId: "B13-RETAINED-TEST-" + id,
    },
    attempts: [
      {
        id: "ATT-" + id + "-1",
        previousAttemptId: "",
        state,
        time: date,
        evidence:
          state === "Failed" ? "TEST-TRANSPORT-FAILURE" : "TEST-TRANSPORT-ONLY",
        note:
          state === "Failed"
            ? "Synthetic temporary transport failure; no delivery"
            : "Synthetic transport study; delivery unverified",
      },
    ],
  };
}
export function notifications(s: BusinessState): NotificationRecord[] {
  const out = [
    fixtureMessage(
      "NOT-SUP-DEMO-02",
      "Collection reminder",
      { type: "Booking", id: "COL-SUB-AMA03" },
      "Failed",
      {
        customer_name: "Ama Mensah",
        service_reference: "COL-SUB-AMA03",
        service_date: "2027-02-19",
      },
    ),
    fixtureMessage(
      "NOT-SUP-DEMO-03",
      "Bin ready for return",
      { type: "Return", id: "RET-FEB-02" },
      "Sent",
      {
        customer_name: "Ama Mensah",
        service_reference: "RET-FEB-02",
        service_date: "See the existing service record",
      },
      "Push",
    ),
  ].filter(
    (n) => sourceCustomer(s, n.snapshot.source) === n.snapshot.customerId,
  );
  for (const e of s.supportEvents) {
    const c = e.change;
    if (
      (c.kind === "customer-update" || c.kind === "notification-create") &&
      e.snapshot
    )
      out.push({
        id: c.notificationId,
        snapshot: e.snapshot,
        createdAt: e.time,
        attempts: [
          {
            id: "ATT-" + c.notificationId + "-1",
            previousAttemptId: "",
            state: c.kind === "customer-update" ? "Queued" : "Draft",
            time: e.time,
            evidence: "",
            note: c.note,
          },
        ],
      });
    if (c.kind === "notification-retry") {
      const n = out.find((n) => n.id === c.notificationId);
      if (n)
        n.attempts.push({
          id: c.attemptId,
          previousAttemptId: n.attempts.at(-1)!.id,
          state: "Retry pending",
          time: e.time,
          evidence: "",
          note: c.note,
        });
    }
    if (c.kind === "notification-transition") {
      const a = out
        .find((n) => n.id === c.notificationId)
        ?.attempts.find((a) => a.id === c.attemptId);
      if (a) {
        a.state =
          (
            {
              Queue: "Queued",
              Start: "Processing",
              Cancel: "Cancelled",
            } as Record<string, NotificationStage>
          )[c.action] ?? (c.action as NotificationStage);
        a.time = e.time;
        a.evidence = c.evidence;
        a.note = c.note;
      }
    }
  }
  return out;
}
export function notificationEligibility(
  s: BusinessState,
  n: Pick<NotificationRecord, "snapshot">,
): string[] {
  const snap = n.snapshot,
    t = supportTemplates(s).find(
      (t) => templateVersionKey(t) === snap.templateVersionId,
    ),
    b =
      snap.source.type === "Booking"
        ? s.bookings.find((b) => b.id === snap.source.id)
        : undefined;
  const r =
    snap.source.type === "Return"
      ? s.bins.find((r) => r.id === snap.source.id)
      : undefined;
  const p = r
    ? binPosition(s, r.binId)
    : snap.source.type === "Bin"
      ? binPosition(s, snap.source.id)
      : undefined;
  const errors: string[] = [];
  if (!t || t.status !== "Published fixture")
    errors.push(
      "Draft/proposed templates cannot send; general publication authority remains unresolved.",
    );
  if (sourceCustomer(s, snap.source) !== snap.customerId)
    errors.push("Message source does not belong to the recipient.");
  if (
    snap.channel === "Email"
      ? !/^[^\s@]+@(?:[\w.-]+\.)?example\.test$/.test(snap.recipient)
      : snap.recipient !== "TEST-PUSH:" + snap.customerId
  )
    errors.push(
      "Only a configured synthetic example.test recipient/test push reference is allowed.",
    );
  if (
    snap.channel === "Email" &&
    s.customers.find((c) => c.id === snap.customerId)?.email !== snap.recipient
  )
    errors.push(
      "Recipient contact changed; retain this snapshot and prepare a new reviewed notification.",
    );
  if (
    t?.family === "Collection reminder" &&
    (!b ||
      b.booking !== "Confirmed" ||
      s.progress.find((p) => p.bookingId === b.id)?.phase === "Completed")
  )
    errors.push("Reminder requires an existing unfinished confirmed booking.");
  if (
    t?.family === "Collection completed" &&
    (!b || s.progress.find((p) => p.bookingId === b.id)?.phase !== "Completed")
  )
    errors.push("Collection completion has no accepted source evidence.");
  if (t?.family === "Booking confirmation" && (!b || b.booking !== "Confirmed"))
    errors.push("Booking confirmation requires a confirmed source.");
  if (
    t?.family === "Payment confirmation" &&
    (snap.source.type !== "Payment" ||
      !paymentView(s, snap.source.id)?.verified)
  )
    errors.push("Payment verification has no accepted source evidence.");
  if (
    ["Support update", "Information request"].includes(t?.family ?? "") &&
    snap.source.type !== "Case"
  )
    errors.push("Choose an existing support case for this template.");
  if (
    t?.family === "Deletion acknowledgment" &&
    snap.source.type !== "Deletion"
  )
    errors.push("Choose an existing deletion request.");
  if (
    t?.family === "Subscription reminder" &&
    snap.source.type !== "Subscription"
  )
    errors.push("Choose an existing subscription.");
  if (
    t?.family === "Bin taken for washing" &&
    (!p ||
      ![
        "Taken",
        "Awaiting wash",
        "Washing",
        "Washed",
        "Ready",
        "Released",
      ].includes(p.stage))
  )
    errors.push("Bin-taken source evidence is unavailable.");
  if (
    t?.family === "Washing completed" &&
    (!p || !["Washed", "Ready", "Released", "Returned"].includes(p.stage))
  )
    errors.push("Washing-completion source evidence is unavailable.");
  if (
    t?.family === "Bin ready for return" &&
    (!p || !["Ready", "Released"].includes(p.stage))
  )
    errors.push("Original readiness is not established by custody evidence.");
  if (t?.family === "Original bin returned" && (!r || !r.originalReturned))
    errors.push("Actual original handover is still owed.");
  if (
    t?.family === "Temporary bin retrieved" &&
    (!r || !r.temporaryRetrieved || !r.includedRubbishHandled)
  )
    errors.push("Temporary retrieval/included rubbish is still owed.");
  return errors;
}
export function supportPermission(c: SupportChange): Permission {
  if (c.kind === "internal-note") return "support-note";
  if (c.kind === "customer-update") return "support-message";
  if (c.kind === "recovery") return "support-recovery";
  if (c.kind.startsWith("template-")) return "template-write";
  if (c.kind === "notification-transition" && c.action === "Delivery confirmed")
    return "notification-delivery";
  if (c.kind.startsWith("notification-")) return "notification-send";
  if (c.kind === "deletion-evidence") return "privacy-evidence";
  if (c.kind.startsWith("deletion-")) return "privacy-coordinate";
  return "support-write";
}
export function supportSource(c: SupportChange): string {
  return "record" in c
    ? c.record.id
    : "caseId" in c
      ? c.caseId
      : "notificationId" in c
        ? c.notificationId
        : "templateVersionId" in c
          ? c.templateVersionId
          : "requestId" in c
            ? c.requestId
            : c.bookingId;
}

const text = (v: unknown, max = 2000): v is string =>
  typeof v === "string" && v.trim().length > 0 && v.length <= max;
const id = (v: unknown): v is string =>
  typeof v === "string" && /^[A-Za-z0-9][A-Za-z0-9_.:-]{1,119}$/.test(v);
const instant = (v: unknown): v is string =>
  typeof v === "string" &&
  /^\d{4}-\d\d-\d\dT/.test(v) &&
  !Number.isNaN(Date.parse(v));
const noMediaCopy = (v: string) =>
  !/(?:data:|<img|https?:\/\/[^\s]+\.(?:png|jpe?g|webp|gif|mp4|mov)|base64,)/i.test(
    v,
  );
const sourceTypes = [
  "Customer",
  "Booking",
  "Return",
  "Bin",
  "Payment",
  "Refund",
  "Subscription",
  "Case",
  "Deletion",
];
function sourceShape(v: unknown): v is MessageSnapshot["source"] {
  return (
    !!v &&
    typeof v === "object" &&
    Object.keys(v).length === 2 &&
    sourceTypes.includes((v as SupportSource).type) &&
    id((v as SupportSource).id)
  );
}
const changeKeys: Record<SupportChange["kind"], readonly string[]> = {
  "case-create": ["record", "note"],
  "case-update": [
    "caseId",
    "status",
    "ownerEmployeeId",
    "nextAction",
    "followUp",
    "evidence",
    "note",
  ],
  "internal-note": ["caseId", "note"],
  "customer-update": ["caseId", "notificationId", "update", "channel", "note"],
  recovery: ["record", "note"],
  "template-save": ["record", "note"],
  "template-propose": ["templateVersionId", "note"],
  "notification-create": [
    "notificationId",
    "customerId",
    "source",
    "templateVersionId",
    "channel",
    "note",
  ],
  "notification-retry": ["notificationId", "attemptId", "note"],
  "notification-transition": [
    "notificationId",
    "attemptId",
    "action",
    "evidence",
    "note",
  ],
  "deletion-request": ["record", "note"],
  "deletion-coordinate": ["requestId", "state", "evidence", "note"],
  "deletion-evidence": ["requestId", "evidence", "note"],
  "media-followup": ["bookingId", "state", "evidence", "note"],
};
function exactKeys(v: unknown, keys: readonly string[]): boolean {
  return (
    !!v &&
    typeof v === "object" &&
    !Array.isArray(v) &&
    Object.keys(v).length === keys.length &&
    keys.every((k) => k in v)
  );
}
function changeShape(c: SupportChange): boolean {
  if (
    !c ||
    !changeKeys[c.kind] ||
    !exactKeys(c, ["kind", ...changeKeys[c.kind]]) ||
    !text(c.note) ||
    !noMediaCopy(c.note)
  )
    return false;
  if (c.kind === "case-create")
    return (
      exactKeys(c.record, [
        "id",
        "customerId",
        "source",
        "category",
        "subject",
        "description",
        "reportedAt",
        "ownerEmployeeId",
        "status",
        "followUp",
        "nextAction",
      ]) &&
      sourceShape(c.record.source) &&
      !["Case", "Deletion"].includes(c.record.source.type)
    );
  if (c.kind === "template-save")
    return (
      exactKeys(c.record, [
        "id",
        "family",
        "version",
        "subject",
        "body",
        "variables",
        "status",
      ]) && Array.isArray(c.record.variables)
    );
  if (c.kind === "recovery")
    return exactKeys(c.record, [
      "id",
      "caseId",
      "action",
      "date",
      "start",
      "end",
      "driverId",
      "vehicleId",
      "customerArrangement",
      "fingerprint",
      "note",
      "state",
    ]);
  if (c.kind === "deletion-request")
    return exactKeys(c.record, [
      "id",
      "customerId",
      "requestedAt",
      "note",
      "state",
      "identity",
      "evidence",
    ]);
  return true;
}
const caseStates: CaseStatus[] = [
  "Open",
  "Investigating",
  "Customer information needed",
  "Recovery review",
  "Resolved",
];
const attemptActions = [
  "Queue",
  "Start",
  "Sent",
  "Failed",
  "Delivery unknown",
  "Delivery confirmed",
  "Cancel",
];
const correlation = (s: MessageSnapshot) =>
  JSON.stringify([
    s.customerId,
    s.source,
    s.templateVersionId,
    s.channel,
    s.recipient,
    s.values.public_update ?? "",
  ]);
function snapshotContentProblems(snap: MessageSnapshot) {
  return Object.values(snap.values).some(
    (v) => !text(v, 500) || !noMediaCopy(v),
  ) || !noMediaCopy(snap.body)
    ? [
        "Public snapshot values must be bounded text without pickup-media copies/links.",
      ]
    : [];
}
function ownerProblems(s: BusinessState, owner: string, historical: boolean) {
  return owner &&
    (!s.employees.some((e) => e.id === owner) ||
      (!historical &&
        s.employees.find((e) => e.id === owner)?.status !== "Active sample"))
    ? [
        "Choose an existing active employee for recorded responsibility; this grants no access.",
      ]
    : [];
}
function sourceAccess(
  source: MessageSnapshot["source"],
  actor?: Actor,
): string[] {
  if (
    actor &&
    source.type === "Deletion" &&
    !actor.permissions.includes("privacy-read")
  )
    return ["Deletion-source access requires privacy-read."];
  return actor &&
    ["Payment", "Refund"].includes(source.type) &&
    !actor.permissions.includes("finance-read")
    ? [
        "Payment/refund source access requires finance-read; support authority is separate.",
      ]
    : [];
}
export function supportProblems(
  s: BusinessState,
  c: SupportChange,
  actor?: Actor,
  historical = false,
): string[] {
  try {
    if (!changeShape(c))
      return [
        "Unsupported support action or invalid fields. Media copies and permanent deletion are unavailable.",
      ];
    const cases = supportCases(s),
      all = notifications(s),
      templates = supportTemplates(s),
      deletions = deletionRequests(s);
    if (
      actor &&
      (!actor.active || !actor.permissions.includes(supportPermission(c)))
    )
      return ["This mock session cannot accept this support action."];
    if (c.kind === "case-create") {
      const r = c.record;
      if (
        !id(r.id) ||
        !s.customers.some((x) => x.id === r.customerId) ||
        !supportCategories.includes(r.category) ||
        !text(r.subject, 160) ||
        !text(r.description) ||
        !noMediaCopy(r.description) ||
        !instant(r.reportedAt) ||
        r.status !== "Open" ||
        r.followUp !== "" ||
        !text(r.nextAction, 300)
      )
        return [
          "Choose an existing customer, configured category, subject, description and valid reported time. New cases start Open.",
        ];
      if (
        cases.some(
          (x) =>
            x.id === r.id ||
            (x.status !== "Resolved" &&
              x.customerId === r.customerId &&
              x.source.id === r.source.id &&
              x.category === r.category &&
              x.subject.toLowerCase() === r.subject.toLowerCase()),
        )
      )
        return ["Duplicate case identity or matching open complaint."];
      const historicalBin =
        historical &&
        r.source.type === "Bin" &&
        s.binMovements.some(
          (m) => m.binId === r.source.id && m.after.customerId === r.customerId,
        );
      return [
        ...(sourceCustomer(s, r.source) !== r.customerId && !historicalBin
          ? ["The source does not belong to this customer."]
          : []),
        ...ownerProblems(s, r.ownerEmployeeId, historical),
        ...sourceAccess(r.source, actor),
      ];
    }
    if (
      c.kind === "case-update" ||
      c.kind === "internal-note" ||
      c.kind === "customer-update"
    ) {
      const r = cases.find((r) => r.id === c.caseId);
      if (!r) return ["Case source unavailable."];
      if (c.kind === "internal-note") return [];
      if (c.kind === "case-update") {
        const e = ownerProblems(s, c.ownerEmployeeId, historical);
        if (
          !caseStates.includes(c.status) ||
          typeof c.ownerEmployeeId !== "string" ||
          typeof c.evidence !== "string" ||
          typeof c.followUp !== "string" ||
          !text(c.nextAction, 300) ||
          (c.followUp && !instant(c.followUp))
        )
          e.push(
            "Choose a permitted status, next action and valid optional follow-up time.",
          );
        if (
          c.status === "Resolved" &&
          (!text(c.evidence, 300) ||
            (!historical && caseObligations(s, r).some((o) => o.outstanding)))
        )
          e.push(
            "Resolution needs evidence and completed linked source obligations. A reply cannot fulfil service or financial work.",
          );
        return e;
      }
      if (
        !(c.update in publicUpdates) ||
        !["Email", "Push"].includes(c.channel) ||
        !id(c.notificationId) ||
        all.some((n) => n.id === c.notificationId)
      )
        return [
          "Choose a configured public update, synthetic channel and unique notification ID.",
        ];
      const snapshot = messageSnapshot(
        s,
        r.customerId,
        { type: "Case", id: r.id },
        templateId("Support update") + "-v1",
        c.channel,
        "preview",
        c.update,
      );
      const publicErrors = snapshotContentProblems(snapshot);
      if (publicErrors.length) return publicErrors;
      if (
        !historical &&
        all.some(
          (n) =>
            correlation(n.snapshot) === correlation(snapshot) &&
            n.attempts.at(-1)?.state !== "Cancelled",
        )
      )
        return [
          "This public update already has a notification. Inspect its existing attempt instead of sending a duplicate.",
        ];
      return historical ? [] : notificationEligibility(s, { snapshot });
    }
    if (c.kind === "recovery") {
      const r = c.record;
      if (
        !id(r.id) ||
        !text(r.note) ||
        !noMediaCopy(r.note) ||
        !text(r.fingerprint, 120) ||
        ![r.date, r.driverId, r.vehicleId, r.customerArrangement].every(
          (v) => typeof v === "string",
        ) ||
        !Number.isInteger(r.start) ||
        !Number.isInteger(r.end) ||
        !cases.some((x) => x.id === r.caseId) ||
        !["Investigate", "Propose visit"].includes(r.action) ||
        r.state !==
          (r.action === "Investigate"
            ? "Recorded follow-up"
            : "Proposal recorded; owning workflow pending")
      )
        return [
          "Choose a case, permitted follow-up and source fingerprint. No appointment is booked here.",
        ];
      if (recoveryFollowUps(s).some((x) => x.id === r.id))
        return ["Duplicate recovery follow-up."];
      return historical ? [] : recoveryProblems(s, r);
    }
    if (c.kind === "template-save") {
      const t = c.record,
        related = templates.filter((v) => v.id === t.id),
        next = Math.max(0, ...related.map((v) => v.version)) + 1;
      return [
        ...templateProblems(t),
        ...(t.status !== "Draft" ||
        t.version !== next ||
        related.some((v) => v.family !== t.family)
          ? [
              "Save a new Draft version without rewriting an earlier version/family.",
            ]
          : []),
      ];
    }
    if (c.kind === "template-propose") {
      const t = templates.find(
        (t) => templateVersionKey(t) === c.templateVersionId,
      );
      return !t ||
        t.status !== "Draft" ||
        templates.some((v) => v.id === t.id && v.version > t.version)
        ? [
            "Choose the latest saved Draft. Publication remains a proposal, not active authority.",
          ]
        : [];
    }
    if (c.kind === "notification-create") {
      if (
        !id(c.notificationId) ||
        !sourceShape(c.source) ||
        !["Email", "Push"].includes(c.channel) ||
        sourceCustomer(s, c.source) !== c.customerId ||
        !templates.some((t) => templateVersionKey(t) === c.templateVersionId)
      )
        return [
          "Choose a known customer-owned source, template version and synthetic channel.",
        ];
      if (all.some((n) => n.id === c.notificationId))
        return ["Duplicate notification identity."];
      const snapshot = messageSnapshot(
        s,
        c.customerId,
        c.source,
        c.templateVersionId,
        c.channel,
        "preview",
      );
      const publicErrors = snapshotContentProblems(snapshot);
      if (publicErrors.length) return publicErrors;
      if (
        snapshot.channel === "Email" &&
        !/^[^\s@]+@(?:[\w.-]+\.)?example\.test$/.test(snapshot.recipient)
      )
        return [
          "A valid synthetic example.test recipient is required, including for a saved draft.",
        ];
      if (
        !historical &&
        all.some(
          (n) =>
            correlation(n.snapshot) === correlation(snapshot) &&
            n.attempts.at(-1)?.state !== "Cancelled",
        )
      )
        return [
          "This source/template already has a notification. Use its correlated retry or history.",
        ];
      return sourceAccess(c.source, actor);
    }
    if (
      c.kind === "notification-retry" ||
      c.kind === "notification-transition"
    ) {
      const n = all.find((n) => n.id === c.notificationId),
        a = n?.attempts.at(-1);
      if (!n || !a) return ["Notification/attempt unavailable."];
      const access = sourceAccess(n.snapshot.source, actor);
      if (access.length) return access;
      if (c.kind === "notification-retry")
        return a.state !== "Failed" ||
          !id(c.attemptId) ||
          all.some((n) => n.attempts.some((a) => a.id === c.attemptId))
          ? [
              "Retry requires the latest failed attempt and a unique correlated attempt ID. Unknown delivery cannot be blindly retried.",
            ]
          : historical
            ? []
            : notificationEligibility(s, n);
      if (a.id !== c.attemptId || !attemptActions.includes(c.action))
        return ["Stale or unsupported notification attempt."];
      const allowed: Record<string, readonly NotificationStage[]> = {
        Queue: ["Draft"],
        Start: ["Queued", "Retry pending"],
        Sent: ["Processing"],
        Failed: ["Processing"],
        "Delivery unknown": ["Sent"],
        "Delivery confirmed": ["Sent", "Delivery unknown"],
        Cancel: ["Draft", "Queued", "Retry pending"],
      };
      if (!allowed[c.action].includes(a.state))
        return [
          "This attempt already changed or the transition is ineligible; no duplicate outcome accepted.",
        ];
      if (
        ["Sent", "Failed"].includes(c.action) &&
        !c.evidence.startsWith("TEST-")
      )
        return [
          "Record explicit TEST- transport/failure evidence; no real provider outcome is claimed.",
        ];
      if (
        c.action === "Delivery confirmed" &&
        (!c.evidence.startsWith("TEST-DELIVERY:") ||
          c.evidence.length < 19 ||
          s.supportEvents.some(
            (e) =>
              e.change.kind === "notification-transition" &&
              e.change.action === "Delivery confirmed" &&
              e.change.evidence === c.evidence,
          ))
      )
        return [
          "Distinct synthetic TEST-DELIVERY: receipt evidence is required. Sent alone is not delivered.",
        ];
      return !historical && ["Queue", "Start"].includes(c.action)
        ? notificationEligibility(s, n)
        : [];
    }
    if (c.kind === "deletion-request") {
      const r = c.record;
      if (
        !id(r.id) ||
        !s.customers.some((x) => x.id === r.customerId) ||
        !instant(r.requestedAt) ||
        !text(r.note) ||
        !noMediaCopy(r.note) ||
        r.state !== "Request received" ||
        r.identity !== "Verification required" ||
        r.evidence !== ""
      )
        return [
          "Use a known customer and valid request reference/time. New requests are received with identity verification pending.",
        ];
      return deletions.some(
        (d) => d.id === r.id || d.customerId === r.customerId,
      )
        ? [
            "An existing request already covers this customer. Continue its coordination history.",
          ]
        : [];
    }
    if (c.kind === "deletion-coordinate" || c.kind === "deletion-evidence") {
      if (!deletions.some((d) => d.id === c.requestId))
        return ["Deletion request unavailable."];
      if (c.kind === "deletion-evidence")
        return c.evidence.startsWith("TEST-IDENTITY:")
          ? []
          : [
              "Use synthetic TEST-IDENTITY: evidence; this does not verify an actual identity.",
            ];
      return !deletionStages.includes(c.state) ||
        c.state === "Request received" ||
        !text(c.evidence, 300)
        ? [
            "Choose a coordination/review/failure state and evidence. Completed deletion is unavailable pending identity, retention and backend authority.",
          ]
        : [];
    }
    if (c.kind === "media-followup")
      return !s.bookings.some((b) => b.id === c.bookingId) ||
        !["Failed", "Review pending"].includes(c.state) ||
        !text(c.evidence, 300) ||
        (!historical &&
          s.progress.find((p) => p.bookingId === c.bookingId)?.phase !==
            "Completed")
        ? [
            "Only an accepted completed pickup can have this incomplete cleanup follow-up. Media is never restored or copied.",
          ]
        : [];
    return ["Unsupported support action."];
  } catch {
    return ["Support source/fields are invalid; no action accepted."];
  }
}
function stable(value: unknown): string {
  if (Array.isArray(value)) return "[" + value.map(stable).join(",") + "]";
  if (value && typeof value === "object")
    return (
      "{" +
      Object.entries(value)
        .filter(([, v]) => v !== undefined)
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
        .map(([k, v]) => JSON.stringify(k) + ":" + stable(v))
        .join(",") +
      "}"
    );
  return JSON.stringify(value);
}
// Consistency checksum for demo persistence, not a cryptographic signature or authority.
function digest(value: unknown) {
  let n = 2166136261;
  for (const c of stable(value)) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return (n >>> 0).toString(16).padStart(8, "0");
}
function seal(event: Omit<SupportEvent, "seal">) {
  return digest(event);
}
export function applySupportChange(
  s: BusinessState,
  change: SupportChange,
  meta: { id: string; time: string },
  actor: string,
  retainedSnapshot?: MessageSnapshot,
): BusinessState {
  let snapshot = retainedSnapshot;
  if (!snapshot && change.kind === "customer-update") {
    const c = supportCases(s).find((c) => c.id === change.caseId)!;
    snapshot = messageSnapshot(
      s,
      c.customerId,
      { type: "Case", id: c.id },
      templateId("Support update") + "-v1",
      change.channel,
      meta.id,
      change.update,
    );
  }
  if (!snapshot && change.kind === "notification-create")
    snapshot = messageSnapshot(
      s,
      change.customerId,
      change.source,
      change.templateVersionId,
      change.channel,
      meta.id,
    );
  const event = {
    id: meta.id,
    time: meta.time,
    actor,
    change: structuredClone(change),
    ...(snapshot ? { snapshot: structuredClone(snapshot) } : {}),
    previousSeal: s.supportEvents.at(-1)?.seal ?? "SUPPORT-EMPTY",
  };
  return {
    ...s,
    supportEvents: [...s.supportEvents, { ...event, seal: seal(event) }],
  };
}
function snapshotValid(s: BusinessState, e: SupportEvent) {
  const c = e.change;
  if (c.kind !== "customer-update" && c.kind !== "notification-create")
    return !e.snapshot;
  const snap = e.snapshot;
  if (
    !snap ||
    !exactKeys(snap, [
      "customerId",
      "source",
      "channel",
      "recipient",
      "templateVersionId",
      "subject",
      "body",
      "values",
      "triggerId",
    ]) ||
    !sourceShape(snap.source)
  )
    return false;
  const customerId =
    c.kind === "customer-update"
      ? supportCases(s).find((r) => r.id === c.caseId)?.customerId
      : c.customerId;
  const source =
    c.kind === "customer-update" ? { type: "Case", id: c.caseId } : c.source;
  const version =
    c.kind === "customer-update"
      ? templateId("Support update") + "-v1"
      : c.templateVersionId;
  const t = supportTemplates(s).find((t) => templateVersionKey(t) === version);
  if (
    !t ||
    snap.customerId !== customerId ||
    stable(snap.source) !== stable(source) ||
    snap.templateVersionId !== version ||
    snap.channel !== c.channel ||
    snap.triggerId !== e.id ||
    !exactKeys(snap.values, t.variables) ||
    Object.values(snap.values).some((v) => !text(v, 500) || !noMediaCopy(v))
  )
    return false;
  if (
    (snap.source.type === "Case" &&
      snap.values.case_reference !== snap.source.id) ||
    (snap.values.service_reference &&
      snap.values.service_reference !== snap.source.id) ||
    (c.kind === "customer-update" &&
      snap.values.public_update !== publicUpdates[c.update])
  )
    return false;
  if (
    snap.subject !== renderText(t.subject, snap.values) ||
    snap.body !== renderText(t.body, snap.values)
  )
    return false;
  return snap.channel === "Email"
    ? /^[^\s@]+@(?:[\w.-]+\.)?example\.test$/.test(snap.recipient)
    : snap.recipient === "TEST-PUSH:" + customerId;
}
export function validSupportHistory(s: BusinessState): boolean {
  try {
    if (!Array.isArray(s.supportEvents) || s.supportEvents.length > 1500)
      return false;
    let previous = { ...s, supportEvents: [] as readonly SupportEvent[] },
      at = -1;
    const seen = new Set<string>();
    for (const e of s.supportEvents) {
      const keys = [
        "id",
        "actor",
        "time",
        "change",
        "previousSeal",
        "seal",
        ...(e.snapshot ? ["snapshot"] : []),
      ];
      const nextAt = s.acceptedIds.indexOf(e.id);
      const { seal: stored, ...payload } = e;
      if (
        !exactKeys(e, keys) ||
        !text(e.actor, 200) ||
        !instant(e.time) ||
        !id(e.id) ||
        seen.has(e.id) ||
        nextAt <= at ||
        e.previousSeal !==
          (previous.supportEvents.at(-1)?.seal ?? "SUPPORT-EMPTY") ||
        stored !== seal(payload) ||
        supportProblems(previous, e.change, undefined, true).length ||
        !snapshotValid(previous, e) ||
        !s.activity.some(
          (a) =>
            a.id === e.id &&
            a.actor === e.actor &&
            a.time === e.time &&
            a.sourceId === supportSource(e.change) &&
            a.event.startsWith("Synthetic support action accepted:"),
        )
      )
        return false;
      previous = applySupportChange(previous, e.change, e, e.actor, e.snapshot);
      seen.add(e.id);
      at = nextAt;
    }
    return !s.activity.some(
      (a) =>
        a.event.startsWith("Synthetic support action accepted:") &&
        !seen.has(a.id),
    );
  } catch {
    return false;
  }
}
export function supportHistory(s: BusinessState, id: string) {
  return s.supportEvents.filter(
    (e) =>
      supportSource(e.change) === id ||
      (e.change.kind === "customer-update" && e.change.notificationId === id) ||
      (e.change.kind === "recovery" && e.change.record.caseId === id),
  );
}
export function mediaFollowUp(s: BusinessState, bookingId: string) {
  const e = [...s.supportEvents]
    .reverse()
    .find(
      (e) =>
        e.change.kind === "media-followup" && e.change.bookingId === bookingId,
    );
  return e && e.change.kind === "media-followup"
    ? e.change.state + " · " + e.change.evidence
    : s.progress.find((p) => p.bookingId === bookingId)?.phase === "Completed"
      ? "Deletion scheduled on accepted initial collection completion; technical outcome unverified (mock)"
      : "Initial collection not complete; no support media copy";
}
