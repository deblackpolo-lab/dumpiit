import type { Actor, BusinessState, Command, Permission } from "./business";
import {assignmentForBooking,routeKeys,routeStopOrder} from './routing';
import {
  staffDirectory,
  staffGrant,
  permissionPresets,
  type Capability,
} from "./access";
import {
  adminId,
  adminText,
  adminInstant,
  adminSeal,
  exactAdminKeys,
} from "./adminUtil";
import {
  importPreview,
  importFingerprint,
  parseSyntheticCsv,
  importCategories,
  type ImportInput,
  type ImportRow,
} from "./adminImports";
import { binView } from "./bins";
import { expenseView, projectPurchasing } from "./purchasing";
import {
  treasuryRecords,
  treasurySource,
  salaryView,
  salaryPaymentState,
  periodState,
} from "./treasury";
import {
  reportingAdjustments,
  adjustmentState,
  reportingExpenseCategory,
} from "./reporting";
import {
  notifications,
  supportCases,
  deletionRequests,
  supportTemplates,
} from "./support";
import { inventoryRecords } from "./inventory";
import { fuelRecords } from "./fuel";
import {
  paymentView,
  refundState,
  confirmedRefund,
  settlementTotals,
} from "./finance";

export const adminClock = "2027-02-19T14:00:00Z";
export type SettingKey =
  "Support email" | "Operational timezone" | "Policy proposal";
export interface SettingProposal {
  id: string;
  key: SettingKey;
  value: string;
  policy: string;
  fingerprint: string;
  note: string;
}
export type JobStage =
  | "Queued"
  | "Processing"
  | "Completed with evidence"
  | "Failed"
  | "Unknown outcome"
  | "Retry pending"
  | "Conflict requiring review"
  | "Cancelled";
export interface JobAttempt {
  id: string;
  previousId: string;
  state: JobStage;
  time: string;
  evidence: string;
  note: string;
}
export interface BackgroundJob {
  id: string;
  category: string;
  sourceType: string;
  sourceId: string;
  state: JobStage;
  correlation: string;
  attempts: JobAttempt[];
  retryable: boolean;
  description: string;
}
export type AckTarget =
  "Original storage" | "Derivative copies" | "Device cache";
export const ackTargets: readonly AckTarget[] = [
  "Original storage",
  "Derivative copies",
  "Device cache",
];
export interface MediaTask {
  id: string;
  bookingId: string;
  completionId: string;
  completionTime: string;
  assetReference: string;
  study: boolean;
  state: JobStage;
  ack: Record<AckTarget, "Pending" | "Acknowledged" | "Failed">;
  attemptId: string;
  late: {
    reference: string;
    outcome: "Rejected" | "Quarantined";
    acknowledged: boolean;
  }[];
}
export type AdministrationChange =
  | {
      kind: "invite-draft";
      invitationId: string;
      staffId: string;
      expired: boolean;
      note: string;
    }
  | {
      kind: "staff-grant";
      staffId: string;
      capabilities: readonly Capability[];
      scope: "Synthetic workspace";
      authority: string;
      note: string;
    }
  | { kind: "staff-revoke"; staffId: string; authority: string; note: string }
  | { kind: "setting-propose"; record: SettingProposal; note: string }
  | {
      kind: "setting-accept" | "setting-reject";
      proposalId: string;
      authority: string;
      note: string;
    }
  | { kind: "import-accept"; input: ImportInput; note: string }
  | {
      kind: "job-retry";
      jobId: string;
      attemptId: string;
      fingerprint: string;
      note: string;
    }
  | {
      kind: "job-result";
      jobId: string;
      attemptId: string;
      state:
        | "Processing"
        | "Completed with evidence"
        | "Failed"
        | "Unknown outcome"
        | "Cancelled";
      evidence: string;
      fingerprint: string;
      note: string;
    }
  | {
      kind: "backup-evidence";
      evidence: string;
      restoreEvidence: string;
      note: string;
    }
  | { kind: "media-study"; bookingId: string; note: string }
  | {
      kind: "media-start" | "media-retry";
      taskId: string;
      attemptId: string;
      note: string;
    }
  | {
      kind: "media-ack";
      taskId: string;
      attemptId: string;
      target: AckTarget;
      outcome: "Acknowledged" | "Failed";
      evidence: string;
      note: string;
    }
  | {
      kind: "media-late";
      taskId: string;
      reference: string;
      outcome: "Rejected" | "Quarantined";
      note: string;
    }
  | {
      kind: "media-quarantine-ack";
      taskId: string;
      reference: string;
      evidence: string;
      note: string;
    };
export interface AdministrationEvent {
  id: string;
  time: string;
  actor: string;
  change: AdministrationChange;
  previousSeal: string;
  seal: string;
  importRows?: ImportRow[];
}
export interface AuditSnapshot {
  id: string;
  time: string;
  actor: string;
  sourceId: string;
  action: string;
  family: string;
  before: Record<string, string | number | boolean | null>;
  after: Record<string, string | number | boolean | null>;
  reason: string;
  seal: string;
}
export interface AdministrationState {
  administrationEvents: readonly AdministrationEvent[];
  auditSnapshots: readonly AuditSnapshot[];
}
export const administrationKeys = [
  "administrationEvents",
  "auditSnapshots",
] as const;
export function extendAdministrationState(
  s: Omit<BusinessState, keyof AdministrationState>,
): BusinessState {
  return { ...s, administrationEvents: [], auditSnapshots: [] };
}
export const settingFingerprint = (s: BusinessState) =>
  adminSeal({ revision: s.revision, contact: currentSettings(s).supportEmail });
export function currentSettings(s: BusinessState) {
  let supportEmail = "support@example.test",
    version = 1;
  for (const e of s.administrationEvents)
    if (e.change.kind === "setting-accept") {
      const decision = e.change;
      const p = s.administrationEvents.find(
        (x) =>
          x.change.kind === "setting-propose" &&
          x.change.record.id === decision.proposalId,
      );
      if (
        p?.change.kind === "setting-propose" &&
        p.change.record.key === "Support email"
      ) {
        supportEmail = p.change.record.value;
        version++;
      }
    }
  return {
    company: "Dumpiit · synthetic business record",
    supportEmail,
    version,
    currency: "GHS",
    timezone: "Africa/Accra proposed; active app clock remains UTC",
    policy: "O1–O8 unresolved",
  };
}
export function settingProposals(s: BusinessState) {
  return s.administrationEvents.flatMap((e) => {
    if (e.change.kind !== "setting-propose") return [];
    const p = e.change.record;
    const decision = s.administrationEvents.find(
      (x) =>
        (x.change.kind === "setting-accept" ||
          x.change.kind === "setting-reject") &&
        x.change.proposalId === p.id,
    );
    return [
      {
        ...p,
        state:
          decision?.change.kind === "setting-accept"
            ? "Accepted synthetic contact revision"
            : decision
              ? "Rejected; original retained"
              : "Proposed; not active",
        eventId: e.id,
        actor: e.actor,
        time: e.time,
      },
    ];
  });
}
export function settingsImpact(s: BusinessState, p: SettingProposal) {
  return {
    safe: p.key === "Support email",
    bookings: s.bookings.map((b) => ({
      id: b.id,
      date: b.date,
      pricePesewas: b.charges.reduce((v, c) => v + c.pesewas, 0),
    })),
    monthlySlots: s.entitlements.length,
    description:
      p.key === "Support email"
        ? "Contact display only. Existing messages, dates, prices, permissions and obligations retained."
        : "Review-only unresolved proposal. Use owning area/calendar/pricing modules; accepted work cannot be changed here.",
  };
}
export function administrationSource(c: AdministrationChange): string {
  return "staffId" in c
    ? c.staffId
    : "record" in c
      ? c.record.id
      : "proposalId" in c
        ? c.proposalId
        : c.kind === "import-accept"
          ? c.input.batchId
          : "jobId" in c
            ? c.jobId
            : "taskId" in c
              ? c.taskId
              : "bookingId" in c
                ? c.bookingId
                : "BACKUP-METADATA";
}
export function administrationPermission(c: AdministrationChange): Permission {
  return c.kind.startsWith("staff-") || c.kind === "invite-draft"
    ? "access-manage"
    : c.kind.startsWith("setting-")
      ? "settings-write"
      : c.kind === "import-accept"
        ? "import-write"
        : c.kind === "media-ack" || c.kind === "media-quarantine-ack"
          ? "media-ack"
          : c.kind.startsWith("media-")
            ? "media-write"
            : "recovery-write";
}

function completion(s: BusinessState, id: string) {
  if (s.progress.find((p) => p.bookingId === id)?.state !== "Completed")
    return null;
  const a = [...s.auditSnapshots]
    .reverse()
    .find((a) => a.action === "progress:Completed" && a.sourceId === id);
  return a
    ? { id: a.id, time: a.time }
    : { id: "IMPORTED-COMPLETION:" + id, time: "Source timestamp unverified" };
}
export function mediaTasks(s: BusinessState): MediaTask[] {
  const list: MediaTask[] = s.bookings
    .filter((b) => completion(s, b.id) && b.media !== "No pickup media")
    .map((b) => {
      const c = completion(s, b.id)!;
      return {
        id: "CLEANUP:" + b.id,
        bookingId: b.id,
        completionId: c.id,
        completionTime: c.time,
        assetReference: "PICKUP-REF:" + b.id,
        study: false,
        state: "Queued",
        ack: Object.fromEntries(
          ackTargets.map((k) => [k, "Pending"]),
        ) as MediaTask["ack"],
        attemptId: "",
        late: [],
      };
    });
  for (const e of s.administrationEvents) {
    const c = e.change;
    if (
      c.kind === "media-study" &&
      completion(s, c.bookingId) &&
      !list.some((t) => t.id === "TEST-ALL-ACKS:" + c.bookingId)
    ) {
      const main = list.find((t) => t.bookingId === c.bookingId);
      if (main)
        list.push({
          ...structuredClone(main),
          id: "TEST-ALL-ACKS:" + c.bookingId,
          study: true,
          state: "Queued",
          ack: Object.fromEntries(
            ackTargets.map((k) => [k, "Pending"]),
          ) as MediaTask["ack"],
          attemptId: "",
          late: [],
        });
    }
    if (!("taskId" in c)) continue;
    const t = list.find((t) => t.id === c.taskId);
    if (!t) continue;
    if (c.kind === "media-retry") {
      t.state = "Retry pending";
      t.attemptId = c.attemptId;
    }
    if (c.kind === "media-start") {
      t.state = "Processing";
      t.attemptId = c.attemptId;
    }
    if (c.kind === "media-ack") {
      t.ack[c.target] = c.outcome;
      t.state =
        c.outcome === "Failed"
          ? "Failed"
          : Object.values(t.ack).every((v) => v === "Acknowledged") &&
              !t.late.some(
                (l) => l.outcome === "Quarantined" && !l.acknowledged,
              )
            ? "Completed with evidence"
            : "Processing";
    }
    if (c.kind === "media-late") {
      t.late.push({
        reference: c.reference,
        outcome: c.outcome,
        acknowledged: false,
      });
      if (c.outcome === "Quarantined") t.state = "Conflict requiring review";
    }
    if (c.kind === "media-quarantine-ack") {
      const l = t.late.find((l) => l.reference === c.reference);
      if (l) l.acknowledged = true;
      t.state =
        Object.values(t.ack).every((v) => v === "Acknowledged") &&
        !t.late.some((l) => l.outcome === "Quarantined" && !l.acknowledged)
          ? "Completed with evidence"
          : Object.values(t.ack).includes("Failed")
            ? "Failed"
            : "Processing";
    }
  }
  for (const t of list)
    if (
      !s.administrationEvents.some(
        (e) => "taskId" in e.change && e.change.taskId === t.id,
      ) &&
      s.supportEvents.some(
        (e) =>
          e.change.kind === "media-followup" &&
          e.change.bookingId === t.bookingId &&
          e.change.state === "Failed",
      )
    )
      t.state = "Failed";
  return list;
}
export function mediaCleanupSummary(s: BusinessState, bookingId: string) {
  const t = mediaTasks(s).find((t) => t.bookingId === bookingId && !t.study);
  if (!t)
    return completion(s, bookingId)
      ? "No pickup-media reference loaded; no cleanup success claimed"
      : "Initial collection incomplete; cleanup not triggered";
  const count = Object.values(t.ack).filter((v) => v === "Acknowledged").length;
  return t.state === "Completed with evidence"
    ? "All required synthetic acknowledgements recorded; no real deletion claimed"
    : `${t.state} · ${count}/3 synthetic acknowledgements · cleanup incomplete`;
}
function baseJobs(s: BusinessState): BackgroundJob[] {
  const jobs: BackgroundJob[] = [];
  const make = (
    id: string,
    category: string,
    sourceType: string,
    sourceId: string,
    state: JobStage,
    retryable: boolean,
    description: string,
  ) =>
    jobs.push({
      id,
      category,
      sourceType,
      sourceId,
      state,
      retryable,
      correlation: "CORRELATION:" + id,
      attempts: [
        {
          id: "ORIGINAL:" + id,
          previousId: "",
          state,
          time: adminClock,
          evidence: "Retained labelled synthetic metadata; no provider run",
          note: description,
        },
      ],
      description,
    });
  const booked = s.bookings.find((b) => b.id === "COL-SUB-AMA03");
  if (booked)
    make(
      "JOB-SCHEDULE-M15",
      "Scheduled booking generation",
      "Booking",
      booked.id,
      "Failed",
      true,
      "Mock metadata reconciliation against the existing booked monthly slot. Retry reuses it; no new booking or entitlement.",
    );
  for (const n of notifications(s).filter(
    (n) => n.attempts.at(-1)!.state !== "Draft",
  )) {
    const stage = (state: string): JobStage =>
      state === "Delivery confirmed"
        ? "Completed with evidence"
        : ["Sent", "Delivery unknown"].includes(state)
          ? "Unknown outcome"
          : (state as JobStage);
    make(
      "JOB-NOTIFY:" + n.id,
      "Notification dispatch",
      "Notification",
      n.id,
      stage(n.attempts.at(-1)!.state),
      false,
      "Retry only through A68 with the original recipient/template/correlation; no independent send here.",
    );
    const job = jobs.at(-1)!;
    job.correlation = n.id + " / " + n.snapshot.triggerId;
    job.attempts = n.attempts.map((a) => ({
      id: a.id,
      previousId: a.previousAttemptId,
      state: stage(a.state),
      time: a.time,
      evidence: a.evidence,
      note: a.note,
    }));
  }
  const pay = s.financialPayments.find((p) => p.id === "PAY-UNRESOLVED-07");
  if (pay)
    make(
      "JOB-PAYMENT-M15",
      "Payment verification follow-up",
      "Payment",
      pay.id,
      paymentView(s, pay.id)?.verified
        ? "Completed with evidence"
        : "Unknown outcome",
      false,
      paymentView(s, pay.id)?.verified
        ? "Current accepted A35 evidence is reflected; this monitor creates no receipt."
        : "Provider outcome unverified. Inspect A35; no blind payment retry.",
    );
  if (s.financialPayments.length)
    make(
      "JOB-SETTLEMENT-M15",
      "Settlement reconciliation",
      "Settlement",
      "SET-DEMO-02",
      settlementTotals(s, "SET-DEMO-02").match
        ? "Completed with evidence"
        : "Conflict requiring review",
      false,
      settlementTotals(s, "SET-DEMO-02").match
        ? "Accepted reconciliation source reflected; no second settlement sale or transfer."
        : "Recorded reconciliation mismatch. Owning financial evidence governs acceptance.",
    );
  if (s.drivers.some((d) => d.id === "DRV-007"))
    make(
      "JOB-DRIVER-M15",
      "Driver update reconciliation",
      "Driver",
      "DRV-007",
      "Conflict requiring review",
      false,
      "Explicit offline-conflict study; O8 authority unresolved. Existing accepted work retained.",
    );
  if (s.bins.some((b) => b.id === "RET-FEB-02"))
    make(
      "JOB-CUSTODY-M15",
      "Bin custody synchronisation",
      "Return",
      "RET-FEB-02",
      "Conflict requiring review",
      false,
      "A33 physical evidence is authoritative; a background retry cannot hand over a bin.",
    );
  make(
    "JOB-CSV-M15",
    "Inventory import processing",
    "Import",
    "CSV-VALIDATION-STUDY",
    "Failed",
    true,
    "Isolated parser-metadata study. No source rows are imported by this retry.",
  );
  make(
    "JOB-BACKUP-M15",
    "Backup metadata verification",
    "Backup",
    "BACKUP-METADATA",
    "Failed",
    true,
    "Scheduled metadata only. No valid backup or restore test proven; no restore function.",
  );
  for (const t of mediaTasks(s).filter((t) => !t.study)) {
    make(
      "JOB-MEDIA:" + t.id,
      "Media deletion",
      "Media",
      t.id,
      t.state,
      false,
      "Use A75 acknowledgement workflow; metadata retry cannot confirm storage/cache cleanup.",
    );
    const job = jobs.at(-1)!;
    job.correlation = t.completionId + " / " + t.assetReference;
    job.attempts = [
      {
        id: "TRIGGER:" + t.id,
        previousId: "",
        state: "Queued",
        time: t.completionTime,
        evidence: t.completionId,
        note: "Initial collection completion triggered cleanup; acknowledgements remain separate.",
      },
    ];
    s.administrationEvents.forEach((e, index) => {
      const c = e.change;
      if (!("taskId" in c) || c.taskId !== t.id) return;
      if (
        (c.kind === "media-start" || c.kind === "media-retry") &&
        !job.attempts.some((a) => a.id === c.attemptId)
      ) {
        job.attempts.push({
          id: c.attemptId,
          previousId: job.attempts.at(-1)!.id,
          state: c.kind === "media-start" ? "Processing" : "Retry pending",
          time: e.time,
          evidence: "",
          note: c.note,
        });
      }
      const attempt = job.attempts.at(-1)!;
      attempt.state = mediaTasks({
        ...s,
        administrationEvents: s.administrationEvents.slice(0, index + 1),
      }).find((task) => task.id === t.id)!.state;
      attempt.time = e.time;
      if ("evidence" in c && c.evidence) {
        attempt.evidence = [
          attempt.evidence,
          ("target" in c ? c.target + " / " + c.outcome + ": " : "") +
            c.evidence,
        ]
          .filter(Boolean)
          .join("; ");
      }
      attempt.note = c.note;
    });
  }
  for (const e of s.administrationEvents)
    if (e.change.kind === "import-accept")
      make(
        "JOB-IMPORT:" + e.change.input.batchId,
        "Inventory import processing",
        "Import",
        e.change.input.batchId,
        "Completed with evidence",
        false,
        "Atomic local import result recorded. No background reposting.",
      );
  return jobs;
}
export function backgroundJobs(s: BusinessState) {
  const jobs = baseJobs(s);
  for (const e of s.administrationEvents) {
    const c = e.change;
    if (c.kind !== "job-retry" && c.kind !== "job-result") continue;
    const job = jobs.find((j) => j.id === c.jobId);
    if (!job) continue;
    if (c.kind === "job-retry") {
      job.attempts.push({
        id: c.attemptId,
        previousId: job.attempts.at(-1)!.id,
        state: "Retry pending",
        time: e.time,
        evidence: "",
        note: c.note,
      });
      job.state = "Retry pending";
    } else {
      const a = job.attempts.find((a) => a.id === c.attemptId);
      if (a) {
        a.state = c.state;
        a.time = e.time;
        a.evidence = c.evidence;
        a.note = c.note;
        job.state = c.state;
      }
    }
  }
  return jobs;
}
export const jobFingerprint = (s: BusinessState, id: string) =>
  adminSeal({
    revision: s.revision,
    id,
    job: backgroundJobs(s).find((j) => j.id === id),
  });
export function administrationProblems(
  s: BusinessState,
  c: AdministrationChange,
  actor?: Actor,
  historical = false,
): string[] {
  try {
    if (!c || typeof c !== "object" || !adminText(c.note))
      return [
        "A bounded synthetic reason is required; no secrets or media links.",
      ];
    const fields: Record<AdministrationChange["kind"], string[]> = {
      "invite-draft": ["invitationId", "staffId", "expired"],
      "staff-grant": ["staffId", "capabilities", "scope", "authority"],
      "staff-revoke": ["staffId", "authority"],
      "setting-propose": ["record"],
      "setting-accept": ["proposalId", "authority"],
      "setting-reject": ["proposalId", "authority"],
      "import-accept": ["input"],
      "job-retry": ["jobId", "attemptId", "fingerprint"],
      "job-result": ["jobId", "attemptId", "state", "evidence", "fingerprint"],
      "backup-evidence": ["evidence", "restoreEvidence"],
      "media-study": ["bookingId"],
      "media-start": ["taskId", "attemptId"],
      "media-retry": ["taskId", "attemptId"],
      "media-ack": ["taskId", "attemptId", "target", "outcome", "evidence"],
      "media-late": ["taskId", "reference", "outcome"],
      "media-quarantine-ack": ["taskId", "reference", "evidence"],
    };
    if (
      !fields[c.kind] ||
      !exactAdminKeys(c, ["kind", "note", ...fields[c.kind]])
    )
      return ["Unexpected or missing administration fields."];
    if (
      c.kind === "setting-propose" &&
      !exactAdminKeys(c.record, [
        "id",
        "key",
        "value",
        "policy",
        "fingerprint",
        "note",
      ])
    )
      return ["Invalid configuration proposal shape."];
    if (
      c.kind === "import-accept" &&
      !exactAdminKeys(c.input, [
        "batchId",
        "category",
        "filename",
        "content",
        "mapping",
        "acknowledged",
        "note",
        "fingerprint",
      ])
    )
      return ["Invalid import input shape."];
    if (
      actor &&
      (!actor.active ||
        !actor.permissions.includes(administrationPermission(c)))
    )
      return ["Restricted administration action for this mock session."];
    if (c.kind === "invite-draft") {
      const staff = staffDirectory(s).find((p) => p.id === c.staffId);
      return staff?.employeeId &&
        adminId(c.invitationId) &&
        typeof c.expired === "boolean" &&
        (historical ||
          !s.administrationEvents.some(
            (e) =>
              e.change.kind === "invite-draft" &&
              e.change.invitationId === c.invitationId,
          ))
        ? []
        : [
            "Use an existing employee identity and a unique synthetic invitation reference; no new identity or access is created.",
          ];
    }
    if (c.kind === "staff-grant" || c.kind === "staff-revoke") {
      const person = staffDirectory(s).find((p) => p.id === c.staffId);
      if (!person || !person.employeeId || c.staffId === "staff@example.test")
        return [
          "Choose an existing employee-linked identity; bootstrap owner access is preserved.",
        ];
      if (c.authority !== "TEST-ACCESS-M15")
        return [
          "Explicit TEST-ACCESS-M15 fixture authority is required; general staff authority remains unresolved.",
        ];
      if (c.kind === "staff-grant") {
        const permitted = Object.values(permissionPresets).some(
          (p) =>
            p.length === c.capabilities.length &&
            p.every((k) => c.capabilities.includes(k)),
        );
        if (!permitted || c.scope !== "Synthetic workspace")
          return [
            "Choose an existing bounded mock capability preset; no new company role or sensitive approval grant.",
          ];
        if (
          !historical &&
          s.employees.find((e) => e.id === person.employeeId)?.status !==
            "Active sample"
        )
          return [
            "Inactive employment cannot receive new active Admin access.",
          ];
        if (!historical && staffGrant(s, c.staffId).active)
          return ["Revoke or inspect the current grant before replacing it."];
      } else if (!historical && !staffGrant(s, c.staffId).active)
        return [
          "No active Admin assignment to revoke. Driver access is a separate owning record.",
        ];
      return [];
    }
    if (c.kind === "setting-propose") {
      const p = c.record;
      if (
        !p ||
        !adminId(p.id) ||
        !["Support email", "Operational timezone", "Policy proposal"].includes(
          p.key,
        ) ||
        !adminText(p.value, 500) ||
        !adminText(p.note) ||
        !adminText(p.fingerprint, 100) ||
        typeof p.policy !== "string"
      )
        return ["Invalid configuration proposal."];
      if (
        p.key === "Support email" &&
        !/^[^\s@]+@(?:[\w.-]+\.)?example\.test$/.test(p.value)
      )
        return ["Use a synthetic example.test support contact."];
      if (p.key === "Policy proposal" && !/^O[1-8]$/.test(p.policy))
        return ["Choose the relevant unresolved O1–O8 policy."];
      return !historical &&
        (p.fingerprint !== settingFingerprint(s) ||
          settingProposals(s).some((x) => x.id === p.id))
        ? ["Configuration source changed or proposal ID already exists."]
        : [];
    }
    if (c.kind === "setting-accept" || c.kind === "setting-reject") {
      const p = settingProposals(s).find((p) => p.id === c.proposalId);
      if (!p || !p.state.startsWith("Proposed"))
        return ["Proposal is missing or already decided."];
      if (
        c.kind === "setting-accept" &&
        (p.key !== "Support email" || c.authority !== "TEST-CONTACT-M15")
      )
        return [
          "Only the bounded contact-display fixture can be accepted. Policy/timezone publication remains unresolved.",
        ];
      if (
        !historical &&
        c.kind === "setting-accept" &&
        s.administrationEvents.some(
          (e, i) =>
            e.change.kind === "setting-accept" &&
            s.administrationEvents.findIndex((x) => x.id === p.eventId) < i,
        )
      )
        return ["A newer contact revision requires a fresh proposal."];
      return [];
    }
    if (c.kind === "import-accept") {
      const i = c.input;
      if (
        !i ||
        !importCategories.includes(i.category) ||
        !adminId(i.batchId) ||
        !adminText(i.note) ||
        !adminText(i.filename, 150) ||
        typeof i.content !== "string" ||
        typeof i.mapping !== "object" ||
        Array.isArray(i.mapping) ||
        typeof i.acknowledged !== "boolean" ||
        !adminText(i.fingerprint, 100)
      )
        return ["Invalid synthetic import source."];
      parseSyntheticCsv(i.content);
      if (historical) return [];
      if (
        s.administrationEvents.some(
          (e) =>
            e.change.kind === "import-accept" &&
            e.change.input.batchId === i.batchId,
        )
      )
        return ["Import batch already accepted; inspect its original result."];
      if (i.fingerprint !== importFingerprint(s, i.category))
        return ["Import source changed after validation; validate again."];
      if (!actor)
        return ["Current scoped actor required for canonical source actions."];
      const preview = importPreview(s, i, actor);
      return [
        ...preview.errors,
        ...(!i.acknowledged
          ? ["Acknowledge accepted, skipped, rejected and review-only rows."]
          : []),
        ...(!preview.rows.some(
          (r) =>
            r.status === "Accepted candidate" || r.status === "Review required",
        )
          ? [
              "No new eligible source rows; duplicate/invalid records retained without import.",
            ]
          : []),
      ];
    }
    if (c.kind === "job-retry" || c.kind === "job-result") {
      if (
        !adminId(c.jobId) ||
        !adminId(c.attemptId) ||
        !adminText(c.fingerprint, 100)
      )
        return ["Invalid correlation/attempt reference."];
      if (
        c.kind === "job-result" &&
        (![
          "Processing",
          "Completed with evidence",
          "Failed",
          "Unknown outcome",
          "Cancelled",
        ].includes(c.state) ||
          typeof c.evidence !== "string")
      )
        return ["Invalid recovery outcome."];
      if (historical) return [];
      const job = backgroundJobs(s).find((j) => j.id === c.jobId);
      if (!job || jobFingerprint(s, c.jobId) !== c.fingerprint)
        return ["Job/source changed after review."];
      if (c.kind === "job-retry")
        return !job.retryable ||
          job.state !== "Failed" ||
          job.attempts.some((a) => a.id === c.attemptId)
          ? [
              "Only a definite failed, eligible metadata job can retry with a new correlated attempt. Unknown/conflict/accepted outcomes cannot be blindly repeated.",
            ]
          : [];
      const latest = job.attempts.at(-1)!;
      if (
        latest.id !== c.attemptId ||
        !(
          (latest.state === "Retry pending" &&
            ["Processing", "Cancelled"].includes(c.state)) ||
          (latest.state === "Processing" &&
            ["Completed with evidence", "Failed", "Unknown outcome"].includes(
              c.state,
            ))
        )
      )
        return ["Attempt state already changed or transition is not eligible."];
      if (
        c.state !== "Processing" &&
        c.state !== "Cancelled" &&
        !/^TEST-JOB:[A-Za-z0-9_.:-]+$/.test(c.evidence)
      )
        return [
          "Explicit TEST-JOB: evidence is required; requesting retry is not completion.",
        ];
      return [];
    }
    if (c.kind === "backup-evidence")
      return /^TEST-BACKUP:[A-Za-z0-9_.:-]+$/.test(c.evidence) &&
        (c.restoreEvidence === "" ||
          /^TEST-RESTORE:[A-Za-z0-9_.:-]+$/.test(c.restoreEvidence))
        ? []
        : [
            "Separate synthetic backup/restore-test evidence is required; no real backup or restore is performed.",
          ];
    if (c.kind === "media-study")
      return completion(s, c.bookingId) &&
        mediaTasks(s).some((t) => t.bookingId === c.bookingId && !t.study) &&
        (!mediaTasks(s).some((t) => t.id === "TEST-ALL-ACKS:" + c.bookingId) ||
          historical)
        ? []
        : ["Choose accepted pickup media with no existing isolated study."];
    if (!("taskId" in c) || !adminId(c.taskId))
      return ["Unknown administration action."];
    if (historical) {
      if (
        "evidence" in c &&
        !/^TEST-CLEANUP:[A-Za-z0-9_.:-]+$/.test(c.evidence)
      )
        return ["Invalid cleanup acknowledgement evidence."];
      if ("attemptId" in c && !adminId(c.attemptId))
        return ["Invalid cleanup attempt."];
      if (
        c.kind === "media-ack" &&
        (!ackTargets.includes(c.target) ||
          !["Acknowledged", "Failed"].includes(c.outcome))
      )
        return ["Invalid acknowledgement target/outcome."];
      if (
        c.kind === "media-late" &&
        (!adminId(c.reference) ||
          !["Rejected", "Quarantined"].includes(c.outcome))
      )
        return ["Invalid late-upload reference."];
      return [];
    }
    const t = mediaTasks(s).find((t) => t.id === c.taskId);
    if (!t || !completion(s, t.bookingId))
      return ["Accepted completion/cleanup source unavailable."];
    if (c.kind === "media-start" || c.kind === "media-retry") {
      if (!adminId(c.attemptId))
        return ["Use a stable synthetic attempt reference."];
      if (c.kind === "media-retry")
        return t.state === "Failed" &&
          !s.administrationEvents.some(
            (e) =>
              (e.change.kind === "media-start" ||
                e.change.kind === "media-retry") &&
              e.change.attemptId === c.attemptId,
          )
          ? []
          : [
              "Retry needs a definite failure and a new correlation-linked attempt; not unknown/completed work.",
            ];
      return (t.state === "Queued" &&
        !s.administrationEvents.some(
          (e) =>
            (e.change.kind === "media-start" ||
              e.change.kind === "media-retry") &&
            e.change.attemptId === c.attemptId,
        )) ||
        (t.state === "Retry pending" && t.attemptId === c.attemptId)
        ? []
        : ["Only queued/retry-pending cleanup can start once."];
    }
    if (c.kind === "media-ack")
      return t.state === "Processing" &&
        t.attemptId === c.attemptId &&
        ackTargets.includes(c.target) &&
        ["Acknowledged", "Failed"].includes(c.outcome) &&
        t.ack[c.target] !== "Acknowledged" &&
        /^TEST-CLEANUP:[A-Za-z0-9_.:-]+$/.test(c.evidence)
        ? []
        : [
            "Cleanup needs the current processing attempt, an unresolved target and explicit TEST-CLEANUP: evidence. Partial acknowledgements are incomplete.",
          ];
    if (c.kind === "media-late")
      return adminId(c.reference) &&
        ["Rejected", "Quarantined"].includes(c.outcome) &&
        !t.late.some((l) => l.reference === c.reference)
        ? []
        : [
            "Use a unique late-upload reference and rejected/quarantined disposition. No media asset is recreated.",
          ];
    if (c.kind === "media-quarantine-ack")
      return t.late.some(
        (l) =>
          l.reference === c.reference &&
          l.outcome === "Quarantined" &&
          !l.acknowledged,
      ) && /^TEST-CLEANUP:[A-Za-z0-9_.:-]+$/.test(c.evidence)
        ? []
        : [
            "Unresolved quarantine reference and separate cleanup evidence required.",
          ];
    return ["Unknown administration action."];
  } catch {
    return ["Malformed or unavailable administration source."];
  }
}
export function applyAdministrationChange(
  s: BusinessState,
  c: AdministrationChange,
  meta: { id: string; time: string },
  actor: Actor,
): BusinessState {
  let next = s;
  let rows: ImportRow[] | undefined;
  if (c.kind === "import-accept") {
    const preview = importPreview(s, c.input, actor, meta);
    next = preview.staged;
    rows = preview.rows;
  }
  const payload = {
    id: meta.id,
    time: meta.time,
    actor: actor.id,
    change: structuredClone(c),
    previousSeal: s.administrationEvents.at(-1)?.seal ?? "ADMIN-EMPTY",
    ...(rows ? { importRows: structuredClone(rows) } : {}),
  };
  return {
    ...next,
    administrationEvents: [
      ...next.administrationEvents,
      { ...payload, seal: adminSeal(payload) },
    ],
  };
}
function auditFacts(s: BusinessState, source: string): AuditSnapshot["before"] {
  const staff = staffDirectory(s).find((p) => p.id === source);
  if (staff) {
    const grant = staffGrant(s, source);
    return {
      staffId: source,
      employeeId: staff.employeeId,
      active: grant.active,
      capabilities: grant.permissions.join(", "),
      scope: "Synthetic workspace; no access from employment alone",
    };
  }
  const configuration = settingProposals(s).find((p) => p.id === source);
  if (configuration)
    return {
      proposalId: configuration.id,
      key: configuration.key,
      state: configuration.state,
      supportEmail: currentSettings(s).supportEmail,
      contactRevision: currentSettings(s).version,
    };
  const d = s.drivers.find((x) => x.id === source);
  if (d)
    return {
      driverId: d.id,
      employeeId: d.employeeId,
      personId: d.personId,
      authorised: d.authorised,
      available: d.available,
    };
  const e = s.employees.find((x) => x.id === source);
  if (e) return { employeeId: e.id, personId: e.personId, status: e.status };
  const b = s.bookings.find((x) => x.id === source);
  if(routeKeys(s).includes(source)||(s.routeOrders??[]).some(o=>o.routeKey===source))return {routeKey:source,stopOrder:routeStopOrder(s,source).join(', ')};
  const assignment = s.assignments.find((x) => x.id === source);
  if (assignment)
    return {
      assignmentId: assignment.id,
      driverId: assignment.driverId,
      vehicleId: assignment.vehicleId,
      bookings: assignment.bookingIds.join(", "),
      date: assignment.date,
    };
  if (b)
    return {
      booking: b.booking,
      date: b.date,
      window: b.window,
      acceptedPesewas: b.charges.reduce((n, c) => n + c.pesewas, 0),
      collection:
        s.progress.find((p) => p.bookingId === b.id)?.state ?? "Not started",
      assignment:assignmentForBooking(s,b.id)?.id??null,
      driverId:assignmentForBooking(s,b.id)?.driverId??null,
      vehicleId:assignmentForBooking(s,b.id)?.vehicleId??null,
    };
  const bin = binView(s, source);
  if (bin)
    return {
      binId: bin.id,
      custody: bin.custody,
      stage: bin.stage,
      condition: bin.condition,
    };
  const adj = reportingAdjustments(s).find((x) => x.id === source);
  if (adj) {
    const expense =
      adj.sourceType === "Expense" ? expenseView(s, adj.sourceId) : null;
    return {
      adjustmentId: adj.id,
      sourceId: adj.sourceId,
      proposedCategory: adj.category,
      state: adjustmentState(s, adj.id),
      sourceCategory: expense?.category ?? null,
      reportingCategory: expense
        ? reportingExpenseCategory(s, expense.id, expense.category)
        : null,
      sourceCurrentPesewas: expense?.current ?? null,
      sourceOriginalPesewas: expense?.amountPesewas ?? null,
      reportingEvents: s.reportingEvents.filter((e) =>
        JSON.stringify(e.change).includes(adj.id),
      ).length,
    };
  }
  const payment = paymentView(s, source);
  if (payment)
    return {
      paymentId: source,
      state: payment.state,
      acceptedPesewas: payment.snapshot.amountPesewas,
      confirmedRefundPesewas: payment.refunded,
      retainedPesewas: payment.retained,
    };
  const refund = s.refundRequests.find((r) => r.id === source);
  if (refund)
    return {
      refundId: source,
      state: refundState(s, source),
      paymentId: refund.paymentId,
      confirmedRefundPesewas: confirmedRefund(s, refund.paymentId),
    };
  const treasury = treasuryRecords(s);
  const salaryPayment = treasury.payments.find((p) => p.id === source);
  const salary = salaryView(s, salaryPayment?.lineId ?? source);
  if (salary)
    return {
      salaryLineId: salary.id,
      periodId: salary.periodId,
      employeeId: salary.employeeId,
      paymentId: salaryPayment?.id ?? null,
      paymentState: salaryPayment
        ? salaryPaymentState(s, salaryPayment.id)
        : null,
      sourceOriginalPesewas: salary.original,
      salaryTotalPesewas: salary.total,
      confirmedPaidPesewas: salary.paid,
      outstandingPesewas: salary.outstanding,
    };
  const period = treasury.periods.find((p) => p.id === source);
  if (period)
    return {
      periodId: period.id,
      state: periodState(s, period.id),
      employees: period.employeeIds.length,
    };
  return { sourceId: source, revision: s.revision };
}
export function appendAuditSnapshot(
  before: BusinessState,
  after: BusinessState,
  c: Command,
  actor: Actor,
): BusinessState {
  const a = after.activity.find((a) => a.id === c.id);
  if (!a || after.auditSnapshots.some((x) => x.id === c.id)) return after;
  const action =
    c.type === "progress"
      ? "progress:" + c.phase
      : "change" in c
        ? c.type + ":" + c.change.kind
        : c.type;
  const reason =
    c.type === 'reassign'||c.type==='route-order'?c.reason:c.type === "administration"
      ? c.change.note
      : "Source-linked accepted action; sensitive notes remain in their guarded owning record.";
  const record = {
    id: a.id,
    time: a.time,
    actor: a.actor,
    sourceId: a.sourceId ?? a.bookingIds[0] ?? "WORKSPACE",
    action,
    family: c.type,
    before: auditFacts(before, a.sourceId ?? ""),
    after: auditFacts(after, a.sourceId ?? ""),
    reason,
  };
  void actor;
  return {
    ...after,
    auditSnapshots: [
      ...after.auditSnapshots,
      { ...record, seal: adminSeal(record) },
    ],
  };
}
export function validAdministrationHistory(s: BusinessState): boolean {
  try {
    if (
      !Array.isArray(s.administrationEvents) ||
      s.administrationEvents.length > 1500 ||
      !Array.isArray(s.auditSnapshots) ||
      s.auditSnapshots.length > 10000
    )
      return false;
    let prior = {
      ...s,
      administrationEvents: [] as readonly AdministrationEvent[],
    };
    let index = -1;
    const seen = new Set<string>();
    for (const e of s.administrationEvents) {
      const { seal, ...payload } = e;
      const at = s.acceptedIds.indexOf(e.id);
      if (
        !exactAdminKeys(e, [
          "id",
          "actor",
          "time",
          "change",
          "previousSeal",
          "seal",
          ...(e.importRows ? ["importRows"] : []),
        ]) ||
        !adminId(e.id) ||
        !adminText(e.actor, 200) ||
        !adminInstant(e.time) ||
        at <= index ||
        seen.has(e.id) ||
        e.previousSeal !==
          (prior.administrationEvents.at(-1)?.seal ?? "ADMIN-EMPTY") ||
        seal !== adminSeal(payload) ||
        administrationProblems(prior, e.change, undefined, true).length ||
        !s.activity.some(
          (a) =>
            a.id === e.id &&
            a.actor === e.actor &&
            a.time === e.time &&
            a.sourceId === administrationSource(e.change) &&
            a.event.startsWith("Synthetic administration action accepted:"),
        )
      )
        return false;
      if (
        e.change.kind === "import-accept" &&
        (!Array.isArray(e.importRows) ||
          e.importRows.length > 100 ||
          e.importRows.some(
            (r: ImportRow) =>
              ![
                "Accepted candidate",
                "Duplicate skipped",
                "Invalid rejected",
                "Review required",
              ].includes(r.status),
          ))
      )
        return false;
      prior = {
        ...prior,
        administrationEvents: [...prior.administrationEvents, e],
      };
      seen.add(e.id);
      index = at;
    }
    if (
      s.activity.some(
        (a) =>
          a.event.startsWith("Synthetic administration action accepted:") &&
          !seen.has(a.id),
      )
    )
      return false;
    const auditSeen = new Set<string>();
    for (const a of s.auditSnapshots) {
      const { seal, ...payload } = a;
      if (
        !exactAdminKeys(a, [
          "id",
          "time",
          "actor",
          "sourceId",
          "action",
          "family",
          "before",
          "after",
          "reason",
          "seal",
        ]) ||
        auditSeen.has(a.id) ||
        seal !== adminSeal(payload) ||
        !s.acceptedIds.includes(a.id) ||
        !adminInstant(a.time) ||
        !adminText(a.reason) ||
        !s.activity.some(
          (x) =>
            x.id === a.id &&
            x.actor === a.actor &&
            x.time === a.time &&
            x.sourceId === a.sourceId,
        ) ||
        Object.values(a.before)
          .concat(Object.values(a.after))
          .some((v) => typeof v === "object" && v !== null)
      )
        return false;
      auditSeen.add(a.id);
    }
    return !s.activity.some((a) => a.auditRequired && !auditSeen.has(a.id));
  } catch {
    return false;
  }
}
export function administrationHref(type: string, id: string) {
  const routes: Record<string, string> = {
    Booking: "/bookings/",
    Subscription: "/subscriptions/",
    Driver: "/drivers/",
    Return: "/returns/",
    Payment: "/payments/",
    Settlement: "/settlements/",
    Notification: "/notifications?notification=",
    Import: "/imports?batch=",
    Media: "/media-cleanup?task=",
    Backup: "/system-recovery?job=",
  };
  return (routes[type] ?? "/audit?event=") + encodeURIComponent(id);
}
export function auditSourceHref(s: BusinessState, id: string): string | null {
  const legacyTreasuryEvent = s.treasuryEvents.find((e) => e.id === id);
  if (legacyTreasuryEvent && treasurySource(legacyTreasuryEvent.change) !== id)
    return auditSourceHref(s, treasurySource(legacyTreasuryEvent.change));
  if (s.bookings.some((x) => x.id === id)) return "/bookings/" + id;
  if(routeKeys(s).includes(id)||(s.routeOrders??[]).some(o=>o.routeKey===id))return '/routes?route='+encodeURIComponent(id);
  const assignment = s.assignments.find((a) => a.id === id);
  if (assignment?.bookingIds[0]) return "/bookings/" + assignment.bookingIds[0];
  if (s.drivers.some((x) => x.id === id)) return "/drivers/" + id;
  if (s.employees.some((x) => x.id === id)) return "/employees/" + id;
  if (s.vehicles.some((x) => x.id === id)) return "/vehicles/" + id;
  if (s.subscriptions.some((x) => x.id === id)) return "/subscriptions/" + id;
  if (s.customers.some((x) => x.id === id)) return "/customers/" + id;
  if (s.physicalBins.some((x) => x.id === id)) return "/bins/" + id;
  if (s.bins.some((x) => x.id === id)) return "/returns/" + id;
  if (s.areas.some((x) => x.id === id)) return "/areas/" + id;
  if (s.communities.some((x) => x.id === id)) return "/areas";
  if (s.plans.some((x) => x.id === id)) return "/plans/" + id;
  if (s.pricingVersions.some((x) => x.id === id)) return "/pricing/" + id;
  if (s.catalogue.some((x) => x.id === id)) return "/catalogue";
  if (s.financialPayments.some((x) => x.id === id)) return "/payments/" + id;
  const adjustment = reportingAdjustments(s).find((x) => x.id === id);
  if (adjustment)
    return (
      "/financial-adjustments?source=" + encodeURIComponent(adjustment.sourceId)
    );
  if (s.refundRequests.some((r) => r.id === id)) return "/refunds/" + id;
  if (s.settlements.some((x) => x.id === id)) return "/settlements/" + id;
  if (supportCases(s).some((x) => x.id === id)) return "/support/" + id;
  if (notifications(s).some((x) => x.id === id))
    return "/notifications?notification=" + encodeURIComponent(id);
  if (deletionRequests(s).some((x) => x.id === id))
    return "/deletion-requests?request=" + encodeURIComponent(id);
  if (supportTemplates(s).some((x) => x.id === id))
    return "/notifications?view=templates";
  const inventory = inventoryRecords(s);
  if (inventory.items.some((x) => x.id === id)) return "/stock/" + id;
  if (inventory.equipment.some((x) => x.id === id))
    return "/assets?asset=" + encodeURIComponent(id);
  if (inventory.requests.some((x) => x.id === id))
    return "/stock-movements?request=" + encodeURIComponent(id);
  if (inventory.counts.some((x) => x.id === id))
    return "/stock-counts?count=" + encodeURIComponent(id);
  if (inventory.incidents.some((x) => x.id === id)) return "/incidents";
  const fuel = fuelRecords(s),
    fuelRequest = fuel.requests.find((x) => x.id === id);
  if (fuelRequest)
    return (
      (fuelRequest.kind === "Receipt"
        ? "/fuel-purchases?request="
        : "/fuel-issues?request=") + encodeURIComponent(id)
    );
  if (fuel.counts.some((x) => x.id === id)) return "/fuel-counts";
  const purchasing = projectPurchasing(s);
  if (purchasing.expenses.some((x) => x.id === id)) return "/expenses/" + id;
  if (purchasing.suppliers.some((x) => x.id === id)) return "/suppliers/" + id;
  if (purchasing.orders.some((x) => x.id === id)) return "/purchases/" + id;
  const supplierPayment = purchasing.payments.find((x) => x.id === id);
  if (supplierPayment) return "/suppliers/" + supplierPayment.supplierId;
  const invoice = purchasing.invoices.find((x) => x.id === id);
  if (invoice) return "/suppliers/" + invoice.supplierId;
  const receipt = purchasing.receipts.find((x) => x.id === id);
  if (receipt) return "/purchases/" + receipt.orderId;
  const treasury = treasuryRecords(s);
  const salary = treasury.payments.find((x) => x.id === id);
  const salaryLine = s.treasuryBase.lines.find(
    (x) => x.id === (salary?.lineId ?? id),
  );
  if (salaryLine) return "/salary-periods/" + salaryLine.periodId;
  if (treasury.periods.some((x) => x.id === id)) return "/salary-periods/" + id;
  if (treasury.funds.some((x) => x.id === id))
    return "/staff-funds?fund=" + encodeURIComponent(id);
  if (treasury.transfers.some((x) => x.id === id))
    return "/money-accounts?transfer=" + encodeURIComponent(id);
  if (
    s.auditSnapshots.some((x) => x.sourceId === id && x.family === "treasury")
  )
    return "/money-accounts?source=" + encodeURIComponent(id);
  const e = s.administrationEvents.find(
    (e) => administrationSource(e.change) === id,
  );
  if (e) {
    const c = e.change;
    return c.kind.startsWith("staff-") || c.kind === "invite-draft"
      ? "/roles?staff=" + encodeURIComponent(id)
      : c.kind.startsWith("setting-")
        ? "/settings"
        : c.kind === "import-accept"
          ? "/imports?batch=" + id
          : "jobId" in c
            ? "/system-recovery?job=" + encodeURIComponent(id)
            : "taskId" in c
              ? "/media-cleanup?task=" + encodeURIComponent(id)
              : "/media-cleanup";
  }
  return null;
}
export function auditScopeAllowed(
  s: BusinessState,
  a: { family?: string; sourceId?: string; event?: string },
  actor: Actor,
) {
  if (!actor.active || !actor.permissions.includes("audit-read")) return false;
  const id = a.sourceId ?? "",
    family =
      a.family ?? s.auditSnapshots.find((x) => x.sourceId === id)?.family ?? "";
  if (family === "treasury" || /SAL|FUND|FLOAT|EMP-PAY/.test(id))
    return actor.permissions.includes("payroll-read");
  if (
    ["finance", "purchasing", "reporting"].includes(family) ||
    /^(PAY-|RF-|EXP-|INV-|ADJ-|SET-|SUP-)/.test(id)
  )
    return actor.permissions.includes("finance-read");
  if (family === "fuel" || id.startsWith("FUEL-"))
    return actor.permissions.includes("fuel-read");
  if (family === "support") return actor.permissions.includes("support-read");
  return true;
}
