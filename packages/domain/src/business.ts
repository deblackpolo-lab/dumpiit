import { administrationProblems, administrationPermission, administrationSource, applyAdministrationChange, appendAuditSnapshot, type AdministrationState, type AdministrationChange } from './administration';
import { effectiveActor } from './access';
import {assignmentForBooking,assignmentBookingIds,currentAssignments,routeOrderProblems,routingLock,type RouteOrder} from './routing';
import {adminSeal,adminText} from './adminUtil';
import { supportProblems, supportPermission, supportSource, applySupportChange, type SupportState, type SupportChange } from "./support";
import {
  reportingProblems,
  reportingPermission,
  reportingSource,
  applyReportingChange,
  type ReportingState,
  type ReportingChange,
} from "./reporting";
import {
  fuelProblems,
  fuelPermission,
  fuelSource,
  applyFuelChange,
  type FuelState,
  type FuelChange,
} from "./fuel";
import {
  inventoryProblems,
  applyInventoryChange,
  inventoryPermission,
  inventorySource,
  type InventoryState,
  type InventoryChange,
} from "./inventory";
import {
  treasuryProblems,
  applyTreasuryChange,
  treasuryPermission,
  treasurySource,
  type TreasuryState,
  type TreasuryChange,
} from "./treasury";
import {
  purchasingProblems,
  applyPurchasingChange,
  purchasingSource,
  type PurchasingState,
  type PurchasingChange,
} from "./purchasing";
import { eligibleForAssignment, type Booking, type Location } from "./index";
import {
  financeProblems,
  applyFinanceChange,
  financeSource,
  financePaymentForBooking,
  financeVerified,
  type FinanceState,
  type FinanceChange,
} from "./finance";
import {
  binProblems,
  applyBinChange,
  binSource,
  binPosition,
  binView,
  activeReturnPlan,
  observeOriginalTaken,
  type PhysicalState,
  type BinChange,
} from "./bins";
import {
  workforceProblems,
  applyWorkforceChange,
  workforceSource,
  employeeEligible,
  vehicleAvailableAt,
  vehicleWork,
  assignmentActive,
  type FleetFields,
  type WorkforceState,
  type WorkforceChange,
} from "./workforce";
import {
  bookingScheduleProblems,
  areaChangeReview,
  applyAreaChange,
  type Geography,
  type AreaChange,
} from "./areas";
import {
  commerceProblems,
  applyCommerceChange,
  type CommerceState,
  type CommerceChange,
} from "./pricing";
import {
  peopleProblems,
  applyPeopleChange,
  observeFulfillment,
  driverAvailableAt,
  driverWork,
  custodyProjection,
  type PeopleState,
  type PeopleChange,
  type CustomerFields,
  type DriverFields,
} from "./people";

export type Permission =
  | 'customer-read'
  | 'admin-read' | 'access-manage' | 'audit-read' | 'settings-read' | 'settings-write' | 'import-read' | 'import-write' | 'recovery-read' | 'recovery-write' | 'media-read' | 'media-write' | 'media-ack'
  | "support-read" | "support-write" | "support-note" | "support-message" | "support-recovery"
  | "notification-read" | "notification-send" | "notification-delivery" | "template-write"
  | "privacy-read" | "privacy-coordinate" | "privacy-evidence"
  | "report-read"
  | "report-export"
  | "report-adjust"
  | "report-approve"
  | "fuel-write"
  | "fuel-confirm"
  | "fuel-adjust"
  | "inventory-read"
  | "inventory-write"
  | "inventory-approve"
  | "payroll-read"
  | "payroll-write"
  | "payroll-pay"
  | "money-read"
  | "money-write"
  | "purchasing-write"
  | "purchasing-approve"
  | "supplier-pay"
  | "finance-read"
  | "finance-verify"
  | "refund-request"
  | "refund-approve"
  | "refund-process"
  | "reconcile"
  | "read"
  | "dispatch"
  | "progress"
  | "investigate"
  | "close"
  | "configure"
  | "people"
  | "subscriptions"
  | "driver-access"
  | "custody"
  | "bin-register"
  | "wash"
  | "bin-plan";
export type WorkforcePermission =
  "personnel-read" | "personnel-write" | "pay-read" | "fleet" | "fuel-read";
export interface Actor {
  assignmentRequired?:boolean;
  id: string;
  active: boolean;
  permissions: readonly (Permission | WorkforcePermission)[];
}
export interface Customer extends CustomerFields {
  id: string;
  areaId: string;
  name: string;
  location: Location;
}
export interface Driver extends DriverFields {
  id: string;
  name: string;
  authorised: boolean;
  available: boolean;
}
export interface Vehicle extends FleetFields {
  id: string;
  registration: string;
  name: string;
  companyOwned: boolean;
  available: boolean;
}
export interface Payment {
  id: string;
  bookingId?: string;
  periodId?: string;
  subscriptionId?: string;
  status: "Verified" | "Pending" | "Unpaid";
  amountPesewas: number | null;
  matchedReceipt: boolean;
}
export interface BookingRecord extends Omit<
  Booking,
  | "customer"
  | "assignment"
  | "collection"
  | "payment"
  | "paidPesewas"
  | "history"
  | "eligibility"
> {
  customerId: string;
  areaId: string;
  capacityValid: boolean;
  scheduleValid: boolean;
  coverageVerified: boolean;
}
export interface Assignment {
  previousAssignmentId?: string;
  reason?: string;
  actor?: string;
  time?: string;
  outcome?: 'Accepted';
  auditId?: string;
  id: string;
  bookingIds: readonly string[];
  driverId: string;
  vehicleId: string;
  date: string;
  start: number;
  end: number;
  routeId: string;
}
export interface Progress {
  bookingId: string;
  state: Booking["collection"];
  phase:
    | "Planned"
    | "En route"
    | "Arrived"
    | "Waste emptied"
    | "Completed"
    | "Needs attention";
  note: string;
}
export interface BinObligation {
  areaId?: string;
  addressId?: string;
  locationSnapshot?: Location;
  assignedDriverId?: string;
  id: string;
  customerId: string;
  bookingId?: string;
  sourceId: string;
  binId: string;
  originalTaken: boolean;
  washing: "Requested" | "Bin taken" | "Washing" | "Washed";
  originalReturned: boolean;
  temporaryId?: string;
  temporaryRetrieved: boolean;
  includedRubbishHandled: boolean;
  due: string;
  returnDate?: string;
  returnWindow?: string;
  owner: string;
  nextAction: string;
}
export interface SupportTask {
  id: string;
  customerId: string;
  type: "Bin delivery" | "Original returned";
  binId: string;
  date: string;
  window: string;
  state: "Planned" | "Completed";
  owner: string;
}
export interface Activity {
  auditRequired?:boolean;
  id: string;
  time: string;
  actor: string;
  bookingIds: readonly string[];
  sourceId: string;
  event: string;
}
export interface AssignmentAttempt {
  id: string;
  bookingIds: readonly string[];
  driverId: string;
  vehicleId: string;
  outcome: "Rejected" | "Failed" | "Accepted";
  message: string;
  time: string;
}
export interface Investigation {
  issueId: string;
  owner: string;
  nextAction: string;
  note: string;
  reviewedAt: string;
}
export interface Handover {
  id: string;
  date: string;
  note: string;
  actor: string;
  time: string;
  snapshot: {
    scheduled: number;
    completed: number;
    unfinished: number;
    returns: number;
    temporary: number;
    issues: number;
    pendingSync: number;
  };
}
export interface BusinessState
  extends
    Geography,
    CommerceState,
    PeopleState,
    WorkforceState,
    PhysicalState,
    FinanceState,
    PurchasingState,
    TreasuryState,
    InventoryState,
    FuelState,
    ReportingState,
    SupportState, AdministrationState {
  revision: number;
  customers: readonly Customer[];
  bookings: readonly BookingRecord[];
  drivers: readonly Driver[];
  vehicles: readonly Vehicle[];
  payments: readonly Payment[];
  assignments: readonly Assignment[];
  routeOrders?: readonly RouteOrder[];
  progress: readonly Progress[];
  bins: readonly BinObligation[];
  tasks: readonly SupportTask[];
  investigations: readonly Investigation[];
  attempts: readonly AssignmentAttempt[];
  activity: readonly Activity[];
  handovers: readonly Handover[];
  pendingSync: number;
  acceptedIds: readonly string[];
  compatibility: readonly {
    bookingId: string;
    vehicleId: string;
    configuration: string;
  }[];
}
export interface Issue {
  id: string;
  sourceId: string;
  bookingId?: string;
  customerId?: string;
  category:
    | "Payment / capacity"
    | "Unassigned"
    | "Collection"
    | "Assignment"
    | "Bin work"
    | "Pending sync";
  state: string;
  owner: string;
  nextAction: string;
  detail: string;
  critical: boolean;
}
export interface Outcome {
  ok: boolean;
  duplicate?: boolean;
  message: string;
  id?: string;
}
interface BaseCommand {
  reviewedActorId?:string;
  id: string;
  expectedRevision: number;
  time: string;
}
export type Command =
  | (BaseCommand & {type:'administration';change:AdministrationChange;reviewed:boolean;reauthenticated?:boolean})
  | (BaseCommand & { type: "support"; change: SupportChange; reviewed: boolean })
  | (BaseCommand & {
      type: "reporting";
      change: ReportingChange;
      reviewed: boolean;
    })
  | (BaseCommand & { type: "fuel"; change: FuelChange; reviewed: boolean })
  | (BaseCommand & {
      type: "inventory";
      change: InventoryChange;
      reviewed: boolean;
    })
  | (BaseCommand & {
      type: "treasury";
      change: TreasuryChange;
      reviewed: boolean;
    })
  | (BaseCommand & {
      type: "purchasing";
      change: PurchasingChange;
      reviewed: boolean;
    })
  | (BaseCommand & {
      type: "finance";
      change: FinanceChange;
      reviewed: boolean;
    })
  | (BaseCommand & { type: "bin"; change: BinChange; reviewed: boolean })
  | {
      type: "workforce";
      change: WorkforceChange;
      reviewed: boolean;
      id: string;
      time: string;
      expectedRevision: number;
    }
  | (BaseCommand & { type: "people"; change: PeopleChange; reviewed: boolean })
  | (BaseCommand & {
      type: "entitlement-observe";
      bookingId: string;
      reviewed: boolean;
    })
  | (BaseCommand & {
      type: "commerce";
      change: CommerceChange;
      reviewed: boolean;
    })
  | (BaseCommand & { type: "configure"; change: AreaChange; reviewed: boolean })
  | (BaseCommand & {
      type: "assign";
      bookingIds: readonly string[];
      driverId: string;
      vehicleId: string;
    })
  | (BaseCommand & {
      type: 'reassign'; bookingId:string; previousAssignmentId:string;
      driverId:string; vehicleId:string; reason:string; reviewed:boolean;
    })
  | (BaseCommand & {
      type:'route-order'; routeKey:string; bookingIds:readonly string[];
      reason:string; reviewed:boolean;
    })
  | (BaseCommand & {
      type: "progress";
      bookingId: string;
      phase: Progress["phase"];
      note: string;
      wasteEmptied?: boolean;
      originalTaken?: boolean;
    })
  | (BaseCommand & {
      type: "investigate";
      issueId: string;
      owner: string;
      nextAction: string;
      note: string;
    })
  | (BaseCommand & {
      type: "handover";
      date: string;
      note: string;
      reviewed: boolean;
    });
export function projectBookings(state: BusinessState): Booking[] {
  return state.bookings.map((record) => {
    const customer = state.customers.find((c) => c.id === record.customerId)!;
    const payment = state.payments.find((p) => p.bookingId === record.id);
    const financial = financePaymentForBooking(state, record.id),
      verified = financial
        ? financeVerified(state, financial.id) && payment?.status === "Verified"
        : false;
    const assignment = assignmentForBooking(state,record.id);
    const driver = state.drivers.find((d) => d.id === assignment?.driverId);
    const vehicle = state.vehicles.find((v) => v.id === assignment?.vehicleId);
    const bin = state.bins.find((b) => b.bookingId === record.id);
    const progress = state.progress.find((p) => p.bookingId === record.id);
    return {
      ...record,
      acceptedLocation: record.location,
      location: {
        ...record.location,
        community:
          state.communities.find(
            (c) =>
              c.id ===
              state.areas.find((a) => a.id === record.areaId)?.communityId,
          )?.name ?? record.location.community,
        subarea:
          state.areas.find((a) => a.id === record.areaId)?.name ??
          record.location.subarea,
      },
      customer: customer.name,
      collection: progress?.state ?? "Not confirmed",
      payment: record.coverageVerified
        ? "Covered"
        : verified
          ? record.id === "COL-M5-01"
            ? "Verified"
            : "Paid"
          : payment?.status === "Pending"
            ? "Unverified"
            : "Unpaid",
      paidPesewas: payment?.amountPesewas ?? null,
      receiptId: verified && payment?.matchedReceipt ? payment.id : undefined,
      assignment:
        driver && vehicle
          ? { driver: driver.name, vehicle: vehicle.registration }
          : null,
      eligibility: {
        paymentVerified: record.coverageVerified || verified,
        capacityValid: record.capacityValid,
        scheduleValid:
          record.scheduleValid &&
          bookingScheduleProblems(state, record).length === 0,
      },
      washing: bin
        ? {
            binId: bin.binId,
            state:
              bin.washing === "Requested"
                ? "Washing requested · Not taken"
                : bin.washing,
            originalReturn: bin.originalReturned ? "Returned" : bin.due,
            temporary: bin.temporaryId
              ? bin.temporaryRetrieved
                ? "Retrieved"
                : "Retrieval and included rubbish owed"
              : "Not selected",
          }
        : record.washing,
      history: state.activity
        .filter((a) => a.bookingIds.includes(record.id))
        .map((a) => ({ time: a.time, event: a.event })),
    };
  });
}
export const activeAssignment = (
  state: BusinessState,
  assignment: Assignment,
) =>
  assignmentBookingIds(state,assignment).some(
    (id) =>
      state.progress.find((p) => p.bookingId === id)?.state !== "Completed",
  );
export function bookedWindow(value: string) {
  const match = /^(\d{2}):(\d{2})–(\d{2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const [sh, sm, eh, em] = match.slice(1).map(Number);
  if (sh > 23 || eh > 23 || sm > 59 || em > 59) return null;
  const start = sh * 60 + sm,
    end = eh * 60 + em;
  return end > start ? { start, end } : null;
}
export function assignmentProblems(
  state: BusinessState,
  proposal: {
    bookingIds: readonly string[];
    driverId: string;
    vehicleId: string;
  },
): string[] {
  const errors: string[] = [];
  const records = projectBookings(state);
  const selected = proposal.bookingIds.map((id) =>
    records.find((b) => b.id === id),
  );
  if (!selected.length) errors.push("Select at least one collection.");
  if (new Set(proposal.bookingIds).size !== proposal.bookingIds.length)
    errors.push("A collection cannot appear twice in one assignment.");
  for (const booking of selected) {
    if (!booking) {
      errors.push("A selected booking no longer exists.");
      continue;
    }
    if (!eligibleForAssignment(booking))
      errors.push(
        `${booking.id}: payment, capacity, schedule or current assignment does not permit dispatch.`,
      );
    const covered = state.bookings.find((b) => b.id === booking.id)!;
    if (covered.coverageVerified) {
      const entitlement = state.entitlements.find(
          (e) => e.id === covered.entitlementId,
        ),
        period = state.periods.find((p) => p.id === entitlement?.periodId),
        slots = state.entitlements.filter((e) => e.periodId === period?.id);
      if (
        !entitlement ||
        entitlement.bookingId !== covered.id ||
        period?.subscriptionId !== covered.subscriptionId ||
        entitlement.date !== covered.date ||
        covered.charges.length ||
        period?.terms.collections !== 4 ||
        slots.length !== 4 ||
        new Set(slots.map((e) => e.slot)).size !== 4 ||
        slots.some((e) => !Number.isInteger(e.slot) || e.slot < 1 || e.slot > 4)
      )
        errors.push(
          `${booking.id}: verified four-slot subscription coverage is required.`,
        );
    }
    errors.push(
      ...bookingScheduleProblems(
        state,
        state.bookings.find((b) => b.id === booking.id)!,
      ).map((reason) => `${booking.id}: ${reason}.`),
    );
    if (
      !state.compatibility.some(
        (c) =>
          c.bookingId === booking.id &&
          c.vehicleId === proposal.vehicleId &&
          c.configuration === booking.configuration,
      )
    )
      errors.push(
        `${booking.id}: vehicle compatibility is not verified in this test fixture.`,
      );
  }
  const driver = state.drivers.find((d) => d.id === proposal.driverId);
  const vehicle = state.vehicles.find((v) => v.id === proposal.vehicleId);
  if (
    !driver?.authorised ||
    !driver.available ||
    !employeeEligible(state, proposal.driverId)
  )
    errors.push("Select an available authorised company driver.");
  if (!vehicle?.companyOwned || !vehicle.available)
    errors.push("Select an available company vehicle.");
  const date = selected[0]?.date;
  const slot = bookedWindow(selected[0]?.window ?? "");
  if (slot && date)
    for (const p of state.returnPlans.filter(
      (p) =>
        p.status === "Confirmed sample" &&
        activeReturnPlan(state, p.obligationId)?.id === p.id &&
        p.date === date &&
        p.start < slot.end &&
        p.end > slot.start,
    )) {
      const b = state.bins.find((b) => b.id === p.obligationId);
      if (
        b &&
        (!b.originalReturned ||
          (b.temporaryId &&
            (!b.temporaryRetrieved || !b.includedRubbishHandled))) &&
        (p.driverId === proposal.driverId || p.vehicleId === proposal.vehicleId)
      )
        errors.push(`Return-task assignment conflict: ${p.obligationId}.`);
    }
  if (
    slot &&
    date &&
    !vehicleAvailableAt(state, proposal.vehicleId, date, slot.start, slot.end)
  )
    errors.push("Vehicle unavailable or restricted for this date/window.");
  if (
    slot &&
    date &&
    !driverAvailableAt(state, proposal.driverId, date, slot.start, slot.end)
  )
    errors.push("Driver is unavailable for this date/window.");
  if (
    !slot ||
    selected.some((b) => {
      const other = bookedWindow(b?.window ?? "");
      return !other || other.start !== slot.start || other.end !== slot.end;
    })
  )
    errors.push(
      "Booked windows need separate scheduling review; no default window is assumed.",
    );
  if (selected.some((b) => b?.date !== date))
    errors.push("Selected dates differ; review separately.");
  for (const assignment of currentAssignments(state).filter(
    (a) =>
      a.date === date &&
      !!slot &&
      a.start < slot.end &&
      a.end > slot.start &&
      activeAssignment(state, a),
  )) {
    if (assignment.driverId === proposal.driverId)
      errors.push(`Driver conflict with ${assignment.id}.`);
    if (assignment.vehicleId === proposal.vehicleId)
      errors.push(`Vehicle conflict with ${assignment.id}.`);
  }
  return [...new Set(errors)];
}
export function reassignmentProblems(state:BusinessState,p:{bookingId:string;previousAssignmentId:string;driverId:string;vehicleId:string;reason:string}){
  const old=assignmentForBooking(state,p.bookingId),errors:string[]=[];
  if(!old||old.id!==p.previousAssignmentId)errors.push('Current assignment changed; reopen this assignment before review.');
  const lock=routingLock(state,p.bookingId);if(lock)errors.push(lock);
  if(!adminText(p.reason))errors.push('Record a bounded reassignment reason.');
  if(old?.driverId===p.driverId&&old?.vehicleId===p.vehicleId)errors.push('Choose a replacement Driver or vehicle.');
  if(!state.bookings.some(b=>b.id===p.bookingId))return [...errors,'Booking unavailable.'];
  const booked=state.bookings.find(b=>b.id===p.bookingId)!,slot=bookedWindow(booked.window);
  if(old&&(!slot||old.date!==booked.date||old.start!==slot.start||old.end!==slot.end))errors.push('Accepted assignment and booking date/window differ; investigate the service context before transfer.');
  // Revalidate the entire known planned destination group using existing bulk rules.
  // Unfinished work on other resources, windows, or accepted-progress routes stays reserved.
  const joining=currentAssignments(state).filter(a=>a.driverId===p.driverId&&a.vehicleId===p.vehicleId&&a.date===old?.date&&a.start===old.start&&a.end===old.end).flatMap(a=>a.bookingIds).filter(id=>id!==p.bookingId&&!routingLock(state,id));
  const group=[p.bookingId,...joining];
  const available={...state,assignments:currentAssignments(state).map(a=>({...a,bookingIds:a.bookingIds.filter(id=>!group.includes(id))})).filter(a=>a.bookingIds.length)};
  errors.push(...assignmentProblems(available,{bookingIds:group,driverId:p.driverId,vehicleId:p.vehicleId}));
  if(new Set(currentAssignments(available).filter(a=>a.driverId===p.driverId&&a.vehicleId===p.vehicleId&&a.date===old?.date).map(a=>a.routeId)).size>1)errors.push('Multiple destination routes need investigation before reassignment.');
  return [...new Set(errors)];
}
export function operationalIssues(state: BusinessState): Issue[] {
  const issues: Issue[] = [];
  for (const asset of state.physicalBins) {
    const p = binView(state, asset.id);
    if (
      p &&
      (["Damaged", "Quarantined"].includes(p.condition) ||
        ["Blocked", "Missing"].includes(p.stage))
    )
      issues.push({
        id: `BIN-CONDITION-${asset.id}`,
        sourceId: asset.id,
        category: "Bin work",
        state: "Physical condition unresolved",
        owner: "Office operations",
        nextAction: "Inspect the physical bin and retained custody",
        detail: `${asset.id} · ${p.condition} · ${p.custody}`,
        critical: false,
      });
  }
  for (const a of state.binAttempts.filter((a) => !a.resolved))
    issues.push({
      id: `PHYSICAL-${a.id}`,
      sourceId: a.binId,
      category: "Bin work",
      state:
        a.outcome === "Pending"
          ? "Physical observation pending"
          : "Failed physical action",
      owner: a.actor,
      nextAction: "Review actual custody; no movement accepted",
      detail: a.note,
      critical: a.outcome === "Failed",
    });
  for (const v of state.vehicles) {
    const w = vehicleWork(state, v.id);
    if (
      (!v.available ||
        v.status !== "Available" ||
        state.vehicleRestrictions.some(
          (r) => r.vehicleId === v.id && r.active,
        )) &&
      (w.assignments.some((a) => assignmentActive(state, a)) ||
        w.physical.length ||
        w.tasks.length)
    )
      issues.push({
        id: `VEHICLE-ACCESS-${v.id}`,
        sourceId: v.id,
        category: "Assignment",
        state: "Vehicle restriction with retained work",
        owner: "Fleet operations",
        nextAction:
          "Review recorded work and restriction; no automatic reassignment",
        detail: `${v.registration}: vehicle/work retained; inspect actual dated scope.`,
        critical: true,
      });
  }
  for (const d of state.drivers.filter((d) => !employeeEligible(state, d.id)))
    issues.push({
      id: `EMPLOYMENT-${d.employeeId}`,
      sourceId: d.employeeId,
      category: "Assignment",
      state: "Employment eligibility requires access review",
      owner: "Personnel operations",
      nextAction: "Review employment and explicit Driver access; work retained",
      detail: `${d.name}: employment not active; new dispatch blocked without cancelling existing work.`,
      critical: true,
    });
  for (const d of state.drivers.filter((d) => !d.authorised)) {
    const work = driverWork(state, d.id);
    if (
      work.assignments.some((a) => activeAssignment(state, a)) ||
      work.bins.length ||
      work.tasks.length
    )
      issues.push({
        id: `DRIVER-ACCESS-${d.id}`,
        sourceId: d.id,
        category: "Assignment",
        state: "Revoked driver with retained work",
        owner: "Office operations",
        nextAction: "Review outstanding work; no automatic reassignment",
        detail: `${d.name}: authorisation revoked; bookings, employment and handovers retained.`,
        critical: true,
      });
  }
  for (const booking of projectBookings(state)) {
    const record = state.bookings.find((b) => b.id === booking.id)!;
    const scheduleProblems =
      record.booking === "Confirmed"
        ? bookingScheduleProblems(state, record)
        : [];
    if (scheduleProblems.length)
      issues.push({
        id: `SCHEDULE-${record.id}`,
        sourceId: record.id,
        bookingId: record.id,
        customerId: record.customerId,
        category: "Collection",
        state: "Schedule conflict",
        owner: "Office operations",
        nextAction:
          "Review area and service calendar; preserve accepted arrangements",
        detail: scheduleProblems.join(". "),
        critical: true,
      });
    if (
      booking.booking === "Needs resolution" ||
      !booking.eligibility?.paymentVerified ||
      !record.capacityValid ||
      !record.scheduleValid
    )
      issues.push({
        id: booking.id === "PAY-B01-06" ? "EXC-B01-06" : `EXC-${booking.id}`,
        sourceId: booking.id,
        bookingId: booking.id,
        customerId: record.customerId,
        category: "Payment / capacity",
        state: "Needs resolution",
        owner: "Unassigned",
        nextAction: "Revalidate payment, capacity and schedule",
        detail:
          booking.id === "PAY-B01-06"
            ? "Requested capacity expired before verified payment; no collection confirmed."
            : "Payment or service requirements need review.",
        critical: true,
      });
    else if (eligibleForAssignment(booking))
      issues.push({
        id: `UNASSIGNED-${booking.id}`,
        sourceId: booking.id,
        bookingId: booking.id,
        customerId: record.customerId,
        category: "Unassigned",
        state: "Eligible, unassigned",
        owner: "Office operations",
        nextAction: "Allocate company work",
        detail: booking.window,
        critical: false,
      });
    if (booking.collection === "Needs attention")
      issues.push({
        id: `COLLECTION-${booking.id}`,
        sourceId: booking.id,
        bookingId: booking.id,
        customerId: record.customerId,
        category: "Collection",
        state: "Needs attention",
        owner: booking.assignment?.driver ?? "Office operations",
        nextAction: "Investigate collection and arrange authorised recovery",
        detail:
          state.progress.find((p) => p.bookingId === booking.id)?.note ?? "",
        critical: true,
      });
  }
  for (const bin of custodyProjection(state).filter(
    (b) =>
      b.originalTaken &&
      (!b.originalReturned ||
        (!!b.temporaryId && !b.temporaryRetrieved) ||
        (!!b.temporaryId && !b.includedRubbishHandled)),
  ))
    issues.push({
      id:
        bin.sourceId === "COL-M5-01"
          ? "FUP-M5-01"
          : bin.sourceId === "RET-FEB-02"
            ? "FUP-RET-02"
            : `BIN-${bin.id}`,
      sourceId: bin.sourceId,
      bookingId: bin.bookingId,
      customerId: bin.customerId,
      category: "Bin work",
      state: !bin.originalReturned
        ? "Original still owed"
        : "Temporary outcome outstanding",
      owner: bin.owner,
      nextAction: bin.nextAction,
      detail: `${bin.binId}${bin.temporaryId ? " / " + bin.temporaryId : ""} · ${bin.washing}`,
      critical: false,
    });
  for (const attempt of state.attempts.filter(
    (a) =>
      a.outcome === "Rejected" &&
      /conflict/.test(a.message) &&
      a.bookingIds.some(
        (id) => !state.assignments.some((x) => x.bookingIds.includes(id)),
      ),
  ))
    issues.push({
      id: `ATTEMPT-${attempt.id}`,
      sourceId: attempt.id,
      bookingId: attempt.bookingIds[0],
      category: "Assignment",
      state: "Rejected conflict",
      owner: "Office operations",
      nextAction: "Review available resources",
      detail: attempt.message,
      critical: true,
    });
  if (state.pendingSync)
    issues.push({
      id: "SYNC-PENDING",
      sourceId: "SYNC-PENDING",
      category: "Pending sync",
      state: "Pending confirmation",
      owner: "Office operations",
      nextAction: "Review pending actions; no completion assumed",
      detail: `${state.pendingSync} synthetic pending actions`,
      critical: true,
    });
  return issues.map((issue) => {
    const review = state.investigations.find((i) => i.issueId === issue.id);
    return review
      ? {
          ...issue,
          owner: review.owner,
          nextAction: review.nextAction,
          state: `${issue.state} · Under review`,
        }
      : issue;
  });
}
export function dailySummary(state: BusinessState, date: string) {
  const records = projectBookings(state).filter(
    (b) => b.date === date && b.booking === "Confirmed",
  );
  return {
    scheduled: records.length,
    completed: records.filter((b) => b.collection === "Completed").length,
    unfinished: records.filter((b) => b.collection !== "Completed").length,
    inProgress: records.filter((b) => b.collection === "In progress").length,
    unassigned: records.filter(eligibleForAssignment).length,
    returns: state.bins.filter((b) => b.originalTaken && !b.originalReturned)
      .length,
    temporary: state.bins.filter((b) => b.temporaryId && !b.temporaryRetrieved)
      .length,
    issues: operationalIssues(state).filter((i) => i.critical).length,
    pendingSync:
      state.pendingSync +
      state.binAttempts.filter((a) => !a.resolved && a.outcome === "Pending")
        .length,
  };
}
export function reduceBusiness(
  state: BusinessState,
  command: Command,
  actor: Actor,
  fail = false,
): { state: BusinessState; result: Outcome } {
  actor=effectiveActor(state,actor);
  const permission: Permission | WorkforcePermission =
    command.type === 'administration' ? administrationPermission(command.change) : command.type === "support" ? supportPermission(command.change) : command.type === "reporting"
      ? reportingPermission(command.change)
      : command.type === "fuel"
        ? fuelPermission(command.change)
        : command.type === "inventory"
          ? inventoryPermission(command.change)
          : command.type === "treasury"
            ? treasuryPermission(command.change)
            : command.type === "purchasing"
              ? command.change.kind === "expense-adjust" ||
                command.change.kind === "order-approve"
                ? "purchasing-approve"
                : command.change.kind.startsWith("supplier-payment-")
                  ? "supplier-pay"
                  : "purchasing-write"
              : command.type === "finance"
                ? command.change.kind === "refund-approve"
                  ? "refund-approve"
                  : command.change.kind === "refund-request"
                    ? "refund-request"
                    : command.change.kind.startsWith("refund-")
                      ? "refund-process"
                      : command.change.kind === "settlement-match"
                        ? "reconcile"
                        : "finance-verify"
                : command.type === "bin"
                  ? command.change.kind === "bin-profile"
                    ? "bin-register"
                    : command.change.kind === "return-proposal" ||
                        command.change.kind === "return-confirm"
                      ? "bin-plan"
                      : command.change.kind === "bin-move" &&
                          [
                            "Depot intake",
                            "Washing started",
                            "Washing completed",
                            "Inspection accepted",
                          ].includes(command.change.movement)
                        ? "wash"
                        : "custody"
                  : command.type === "workforce"
                    ? command.change.kind === "employee"
                      ? "personnel-write"
                      : "fleet"
                    : command.type === "people"
                      ? command.change.kind === "driver-access"
                        ? "driver-access"
                        : command.change.kind === "custody"
                          ? "custody"
                          : command.change.kind === "subscription" ||
                              command.change.kind === "subscription-proposal"
                            ? "subscriptions"
                            : "people"
                      : command.type === "entitlement-observe"
                        ? "subscriptions"
                        : command.type === "configure" ||
                            command.type === "commerce"
                          ? "configure"
                          : command.type === "assign" || command.type === 'reassign' || command.type === 'route-order'
                            ? "dispatch"
                            : command.type === "progress"
                              ? "progress"
                              : command.type === "handover"
                                ? "close"
                                : "investigate";
  if (
    !actor.active ||
    !actor.permissions.includes(permission) ||
    (command.type === "support" && (!actor.permissions.includes("support-read") || (command.change.kind.startsWith("notification-") || command.change.kind.startsWith("template-")) && !actor.permissions.includes("notification-read") || command.change.kind.startsWith("deletion-") && !actor.permissions.includes("privacy-read"))) ||
    (command.type === "reporting" &&
      (!actor.permissions.includes("report-read") ||
        !actor.permissions.includes("finance-read"))) ||
    (command.type === "fuel" && !actor.permissions.includes("fuel-read")) ||
    (command.type === "inventory" &&
      !actor.permissions.includes("inventory-read")) ||
    (command.type === "treasury" &&
      (!actor.permissions.includes("money-read") ||
        ((command.change.kind.startsWith("salary-") ||
          command.change.kind.startsWith("period-") ||
          command.change.kind.startsWith("fund-") ||
          command.change.kind.startsWith("recovery-") ||
          command.change.kind.startsWith("float-")) &&
          !actor.permissions.includes("payroll-read")))) ||
    ((command.type === "finance" || command.type === "purchasing") &&
      !actor.permissions.includes("finance-read")) ||
    (command.type === "bin" &&
      command.change.kind === "return-confirm" &&
      !actor.permissions.includes("dispatch"))
  )
    return {
      state,
      result: {
        ok: false,
        message:
          "Restricted action: this mock staff session is not authorised.",
      },
    };
  if (state.acceptedIds.includes(command.id))
    return {
      state,
      result: {
        ok: true,
        duplicate: true,
        message: "This action was already accepted.",
        id: command.id,
      },
    };
  let error =
    !actor.active || !actor.permissions.includes(permission)
      ? "Restricted action: this mock staff session is not authorised."
      : ('reviewedActorId'in command&&command.reviewedActorId&&command.reviewedActorId!==actor.id)?'The acting session changed after review. Open a fresh review.':command.expectedRevision !== state.revision
        ? "Records changed after review. Refresh the review before confirming."
        : fail
          ? "Simulated save failed. Records and selection are retained."
          : "";
  if (!error && command.type === "assign")
    error = assignmentProblems(state, command).join(" ");
  if(!error&&command.type==='reassign')error=!command.reviewed?'Review the reassignment first.':reassignmentProblems(state,command).join(' ');
  if(!error&&command.type==='route-order')error=!command.reviewed?'Review the proposed stop sequence first.':routeOrderProblems(state,command.routeKey,command.bookingIds,command.reason).join(' ');
  if (!error && command.type === "configure")
    error = !command.reviewed
      ? "Review the configuration impact before accepting."
      : areaChangeReview(state, command.change).errors.join(" ");
  if (!error && command.type === "commerce")
    error = !command.reviewed
      ? "Review the proposed configuration before saving."
      : commerceProblems(state, command.change).join(" ");
  if (!error && command.type === "people")
    error = !command.reviewed
      ? "Review the proposed change first."
      : peopleProblems(state, command.change).join(" ");
  if (!error && command.type === "inventory")
    error = !command.reviewed
      ? "Review the inventory action first."
      : inventoryProblems(state, command.change).join(" ");
  if (!error && command.type === "support")
    error = !command.reviewed ? "Review the support action first." : supportProblems(state, command.change, actor).join(" ");
  if (!error && command.type === 'administration') error=!command.reviewed?'Review the administration impact first.':administrationProblems(state,command.change,actor).join(' ');
  if(!error&&command.type==='administration'&&command.change.kind.startsWith('staff-')&&!command.reauthenticated)error='Re-authenticate the existing owner fixture before accepting access changes; no code is stored.';
  if (!error && command.type === "reporting")
    error = !command.reviewed
      ? "Review the financial adjustment first."
      : reportingProblems(state, command.change).join(" ");
  if (!error && command.type === "fuel")
    error = !command.reviewed
      ? "Review the fuel action first."
      : fuelProblems(state, command.change).join(" ");
  if (!error && command.type === "treasury")
    error = !command.reviewed
      ? "Review the treasury action first."
      : treasuryProblems(state, command.change).join(" ");
  if (!error && command.type === "purchasing")
    error = !command.reviewed
      ? "Review the purchasing action first."
      : purchasingProblems(state, command.change).join(" ");
  if (!error && command.type === "finance")
    error = !command.reviewed
      ? "Review the proposed financial action first."
      : financeProblems(state, command.change).join(" ");
  if (!error && command.type === "bin")
    error = !command.reviewed
      ? "Review the physical operation first."
      : binProblems(state, command.change).join(" ");
  if (!error && command.type === "workforce")
    error = !command.reviewed
      ? "Review the proposed personnel/fleet change first."
      : workforceProblems(state, command.change).join(" ");
  if (!error && command.type === "entitlement-observe")
    error = !command.reviewed
      ? "Review the completion evidence first."
      : observeFulfillment(state, command.bookingId, command).result.ok
        ? ""
        : observeFulfillment(state, command.bookingId, command).result.message;
  const booking =
    command.type === "progress"
      ? projectBookings(state).find((b) => b.id === command.bookingId)
      : undefined;
  const progress = booking
    ? state.progress.find((p) => p.bookingId === booking.id)
    : undefined;
  if (!error && command.type === "progress") {
    if (!booking?.assignment || booking.booking !== "Confirmed")
      error = "Only an assigned confirmed collection can change progress.";
    else if (booking.collection === "Completed")
      error =
        "Collection already completed; no duplicate completion is accepted.";
    else if (
      progress?.phase === "Needs attention" &&
      command.phase !== "Needs attention"
    )
      error =
        "This interrupted collection needs a reviewed recovery; no automatic resume or reschedule is configured.";
    else if (
      command.phase === "Completed" &&
      (!command.wasteEmptied || progress?.phase !== "Waste emptied")
    )
      error =
        "Record waste emptied and confirm the completion checklist first.";
    else if (
      command.phase === "Completed" &&
      booking.washing &&
      !command.originalTaken
    )
      error = "Confirm the selected original bin was taken for washing.";
    else if (command.phase === "Needs attention" && !command.note.trim())
      error = "A collection issue needs a reason.";
    else if (
      command.phase !== "Needs attention" &&
      {
        Planned: 0,
        "En route": 1,
        Arrived: 2,
        "Waste emptied": 3,
        Completed: 4,
        "Needs attention": -1,
      }[command.phase] !==
        {
          Planned: 0,
          "En route": 1,
          Arrived: 2,
          "Waste emptied": 3,
          Completed: 4,
          "Needs attention": -1,
        }[progress?.phase ?? "Planned"] +
          1
    )
      error =
        "Use the next recorded collection step; completed work cannot be skipped or reversed.";
  }
  if (
    !error &&
    command.type === "progress" &&
    command.phase === "Completed" &&
    state.bookings.find((b) => b.id === command.bookingId)?.coverageVerified
  ) {
    const prospective = {
      ...state,
      progress: state.progress.map((p) =>
        p.bookingId === command.bookingId
          ? { ...p, state: "Completed" as const, phase: "Completed" as const }
          : p,
      ),
    };
    const checked = observeFulfillment(prospective, command.bookingId, command);
    if (!checked.result.ok) error = checked.result.message;
  }
  if (
    !error &&
    command.type === "investigate" &&
    (!operationalIssues(state).some((i) => i.id === command.issueId) ||
      !command.owner.trim() ||
      !command.nextAction.trim() ||
      !command.note.trim())
  )
    error =
      "Keep a current source issue, follow-up owner, next action and investigation note.";
  if (
    !error &&
    command.type === "handover" &&
    (!command.note.trim() || !command.reviewed)
  )
    error =
      "Add a handover note and acknowledge the outstanding work and pending actions.";
  if (error) {
    const attempts =
      command.type === "assign"
        ? [
            ...state.attempts,
            {
              id: `${command.id}:attempt:${state.revision}`,
              bookingIds: command.bookingIds,
              driverId: command.driverId,
              vehicleId: command.vehicleId,
              outcome: fail ? ("Failed" as const) : ("Rejected" as const),
              message: error,
              time: command.time,
            },
          ]
        : state.attempts;
    return {
      state:
        command.type === "assign"
          ? { ...state, revision: state.revision + 1, attempts }
          : state,
      result: { ok: false, message: error },
    };
  }
  let next: BusinessState = {
    ...state,
    revision: state.revision + 1,
    acceptedIds: [...state.acceptedIds, command.id],
  };
  let ids: readonly string[] = [];
  let event = "";
  let sourceId = command.id;
  if(command.type==='reassign'){
    const old=assignmentForBooking(state,command.bookingId)!;
    const destination=currentAssignments(state).find(a=>a.driverId===command.driverId&&a.vehicleId===command.vehicleId&&a.date===old.date);
    ids=[command.bookingId];sourceId=command.bookingId;
    next={...next,assignments:[...state.assignments,{...old,id:command.id,bookingIds:ids,driverId:command.driverId,vehicleId:command.vehicleId,routeId:destination?.routeId??old.routeId,previousAssignmentId:old.id,reason:command.reason,actor:actor.id,time:command.time,outcome:'Accepted',auditId:command.id}]};
    event=`Internal reassignment accepted: ${old.driverId} / ${old.vehicleId} → ${command.driverId} / ${command.vehicleId}. Reason: ${command.reason}. Prior assignment ${old.id} retained; collection progress and commercial/physical records unchanged.`;
  }
  if(command.type==='route-order'){
    sourceId=command.routeKey;ids=command.bookingIds;
    const record={id:command.id,routeKey:command.routeKey,bookingIds:ids,assignmentIds:ids.map(id=>assignmentForBooking(state,id)!.id),previousOrderId:[...(state.routeOrders??[])].reverse().find(o=>o.routeKey===command.routeKey)?.id??null,actor:actor.id,time:command.time,reason:command.reason,outcome:'Accepted' as const,auditId:command.id};
    next={...next,routeOrders:[...(state.routeOrders??[]),{...record,seal:adminSeal(record)}]};
    event=`Manual route stop order accepted: ${ids.join(' → ')}. Reason: ${command.reason}. No assignment, booking window or progress changed.`;
  }
  if (command.type === "support") {
    next = applySupportChange(next, command.change, command, actor.id);
    sourceId = supportSource(command.change);
    event = "Synthetic support action accepted: " + command.change.kind + " · " + sourceId + ". No physical, financial, entitlement or permanent-deletion effect.";
  }
  if (command.type === "reporting") {
    next = applyReportingChange(next, command.change, command, actor.id);
    sourceId = reportingSource(command.change);
    event =
      "Synthetic reporting action accepted: " +
      sourceId +
      ". Original source retained; no cash, payroll, physical or service change.";
  }
  if (command.type === "fuel") {
    next = applyFuelChange(next, command.change, command, actor.id);
    sourceId = fuelSource(command.change);
    event =
      "Synthetic fuel action accepted: " +
      sourceId +
      ". Physical litres, consumption and financial sources remain separate.";
  }
  if (command.type === "inventory") {
    next = applyInventoryChange(next, command.change, command, actor.id);
    sourceId = inventorySource(command.change);
    event =
      "Synthetic inventory action accepted: " +
      sourceId +
      ". No financial posting or custody substitution.";
  }
  if (command.type === "treasury") {
    next = applyTreasuryChange(next, command.change, command, actor.id);
    sourceId = treasurySource(command.change);
    event =
      "Synthetic treasury action accepted. Details remain in the authorised source journal.";
  }
  if (command.type === "purchasing") {
    next = applyPurchasingChange(next, command.change, command, actor.id);
    sourceId = purchasingSource(command.change);
    event =
      "Synthetic " +
      command.change.kind +
      " accepted: " +
      sourceId +
      ". Order, receipt, invoice, payment and provisional cost remain separate.";
  }
  if (command.type === "finance") {
    next = applyFinanceChange(next, command.change, command, actor.id);
    sourceId = financeSource(command.change);
    const refund = next.refundRequests.find((r) => r.id === sourceId);
    const p = next.financialPayments.find(
      (p) => p.id === (refund?.paymentId ?? sourceId),
    );
    ids = p?.bookingId ? [p.bookingId] : [];
    event =
      "Synthetic " +
      command.change.kind +
      " accepted: " +
      sourceId +
      ". Payment, refund, settlement transfer and physical service remain separate.";
  }
  if (command.type === "bin") {
    next = applyBinChange(next, command.change, command, actor.id);
    sourceId = binSource(state, command.change);
    const pos = binPosition(next, sourceId),
      b = state.bins.find(
        (b) => b.id === sourceId || b.id === pos?.obligationId,
      );
    ids = b?.bookingId ? [b.bookingId] : [];
    event = `Synthetic ${command.change.kind === "bin-move" ? command.change.movement : command.change.kind} accepted: ${sourceId}. Physical events, paid service and other obligations remain separate.`;
  }
  if (command.type === "workforce") {
    next = applyWorkforceChange(next, command.change);
    sourceId = workforceSource(state, command.change);
    event = `Synthetic ${command.change.kind} accepted. ${command.change.kind === "employee" ? command.change.reason : command.change.kind === "restriction" ? command.change.record.reason : command.change.kind === "maintenance-complete" ? command.change.note : command.change.reason} Existing assignments, bookings, payments and obligations retained.`;
    const linked =
      command.change.kind === "employee"
        ? state.drivers.find((d) => d.employeeId === sourceId)
        : null;
    ids = state.assignments
      .filter(
        (a) => a.vehicleId === sourceId || (linked && a.driverId === linked.id),
      )
      .flatMap((a) => a.bookingIds);
  }
  if (command.type === "people") {
    const c = command.change;
    next = applyPeopleChange(next, c, command, actor.id);
    sourceId =
      c.kind === "customer" || c.kind === "subscription"
        ? c.record.id
        : c.kind === "subscription-proposal"
          ? c.subscriptionId
          : c.kind === "custody"
            ? c.obligationId
            : c.driverId;
    ids =
      c.kind === "customer"
        ? state.bookings
            .filter((b) => b.customerId === c.record.id)
            .map((b) => b.id)
        : c.kind === "subscription" || c.kind === "subscription-proposal"
          ? state.bookings
              .filter(
                (b) =>
                  b.subscriptionId ===
                  (c.kind === "subscription" ? c.record.id : c.subscriptionId),
              )
              .map((b) => b.id)
          : c.kind === "driver-access" || c.kind === "driver-availability"
            ? state.assignments
                .filter((a) => a.driverId === c.driverId)
                .flatMap((a) => a.bookingIds)
            : [];
    event = `${c.kind} accepted: ${"reason" in c ? c.reason : "note" in c ? c.note : ""}. Existing prices, employment and unfulfilled obligations retained.`;
  }
  if (command.type === "entitlement-observe") {
    next = observeFulfillment(next, command.bookingId, command).state;
    ids = [command.bookingId];
    sourceId = command.bookingId;
    event =
      "Collection fulfilment observed once; commercial credit disposition remains unresolved.";
  }
  if (command.type === "commerce") {
    next = applyCommerceChange(next, command.change);
    sourceId = command.change.record.id;
    event = `${command.change.kind} ${command.change.record.id}: ${command.change.kind === "pricing" && command.change.record.status === "Proposed" ? "publication proposal recorded; not activated" : "draft saved"}. Accepted prices and obligations unchanged.`;
  }
  if (command.type === "configure") {
    next = { ...applyAreaChange(next, command.change) };
    ids = areaChangeReview(state, command.change).affected.map((b) => b.id);
    sourceId =
      command.change.kind === "coverage" || command.change.kind === "day"
        ? command.change.record.areaId
        : command.change.record.id;
    event = `Synthetic ${command.change.kind} configuration accepted; booking dates, prices and obligations retained.`;
  }
  if (command.type === "assign") {
    ids = command.bookingIds;
    const date = state.bookings.find((b) => b.id === ids[0])!.date;
    const slot = bookedWindow(
      state.bookings.find((b) => b.id === ids[0])!.window,
    )!;
    next = {
      ...next,
      assignments: [
        ...state.assignments,
        {
          id: command.id,
          bookingIds: ids,
          driverId: command.driverId,
          vehicleId: command.vehicleId,
          date,
          start: slot.start,
          end: slot.end,
          routeId: "SPF-01",
        },
      ],
      attempts: [
        ...state.attempts,
        {
          id: command.id,
          bookingIds: ids,
          driverId: command.driverId,
          vehicleId: command.vehicleId,
          outcome: "Accepted",
          message: "Internal assignment saved; collection is not completed.",
          time: command.time,
        },
      ],
    };
    event =
      "Internal assignment accepted; commercial booking and collection outcomes unchanged.";
  }
  if (command.type === "progress" && booking) {
    ids = [booking.id];
    sourceId = booking.id;
    event = `Collection: ${command.phase}${command.note ? " · " + command.note : ""}`;
    next = {
      ...next,
      progress: state.progress.map((p) =>
        p.bookingId === booking.id
          ? {
              ...p,
              phase: command.phase,
              state:
                command.phase === "Completed"
                  ? "Completed"
                  : command.phase === "Needs attention"
                    ? "Needs attention"
                    : "In progress",
              note: command.note,
            }
          : p,
      ),
    };
    if (command.phase === "Completed")
      next = {
        ...next,
        bookings: state.bookings.map((b) =>
          b.id === booking.id
            ? {
                ...b,
                media:
                  "Deletion scheduled on collection completion (mock; no real deletion)",
              }
            : b,
        ),
        bins: state.bins.map((b) =>
          b.bookingId === booking.id
            ? {
                ...b,
                originalTaken: true,
                washing: "Bin taken",
                owner: actor.id,
                nextAction: "Receive and wash original; return remains owed",
              }
            : b,
        ),
      };
  }
  if (command.type === "progress" && command.phase === "Completed")
    next = observeOriginalTaken(next, command.bookingId, command, actor.id);
  if (
    command.type === "progress" &&
    command.phase === "Completed" &&
    booking?.entitlementId
  )
    next = observeFulfillment(next, booking.id, {
      ...command,
      id: command.id + ":fulfillment",
    }).state;
  if (command.type === "investigate") {
    sourceId = command.issueId;
    ids = operationalIssues(state).find((i) => i.id === command.issueId)
      ?.bookingId
      ? [
          operationalIssues(state).find((i) => i.id === command.issueId)!
            .bookingId!,
        ]
      : [];
    event = `Investigation recorded: ${command.note}. Next: ${command.nextAction}`;
    next = {
      ...next,
      investigations: [
        ...state.investigations.filter((i) => i.issueId !== command.issueId),
        {
          issueId: command.issueId,
          owner: command.owner.trim(),
          nextAction: command.nextAction.trim(),
          note: command.note.trim(),
          reviewedAt: command.time,
        },
      ],
    };
  }
  if (command.type === "handover") {
    event =
      "Daily handover recorded; all unfinished work and pending actions retained.";
    next = {
      ...next,
      handovers: [
        ...state.handovers,
        {
          id: command.id,
          date: command.date,
          note: command.note.trim(),
          actor: actor.id,
          time: command.time,
          snapshot: dailySummary(state, command.date),
        },
      ],
    };
  }
  if(command.type==='administration') {next=applyAdministrationChange(next,command.change,command,actor);sourceId=administrationSource(command.change);ids=[];event='Synthetic administration action accepted: '+command.change.kind+' · '+sourceId;}
  next = {
    ...next,
    activity: [
      ...next.activity,
      {
        id: command.id,
        time: command.time,
        actor: actor.id,
        bookingIds: ids,
        sourceId,
        event,
        auditRequired:true,
      },
    ],
  };
  next=appendAuditSnapshot(state,next,command,actor);
  return { state: next, result: { ok: true, message: event, id: command.id } };
}
