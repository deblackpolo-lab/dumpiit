import {assignmentForBooking,currentAssignments} from './routing';
import { inventoryHold } from "./inventory";
import { dayAvailability, validDate, timeMinutes } from "./areas";
import {
  employeeEligible,
  vehicleAvailableAt,
  assignmentActive,
} from "./workforce";
import { driverAvailableAt } from "./people";
import type { BusinessState, BinObligation } from "./business";
export type BinCondition =
  "Serviceable" | "Damaged" | "Quarantined" | "Unknown";
export type BinStage =
  | "Available"
  | "Reserved"
  | "With customer"
  | "Taken"
  | "Awaiting wash"
  | "Washing"
  | "Washed"
  | "Ready"
  | "Released"
  | "Returned"
  | "Retrieved"
  | "Blocked"
  | "Missing";
export interface PhysicalBin {
  id: string;
  size: "Small" | "Medium" | "Large";
  purpose: "Original" | "Temporary";
  companyOwned: true;
  category: string;
  notes: string;
}
export interface BinPosition {
  carrierVehicleId?: string | null;
  place: "Depot" | "Customer" | "Driver" | "Unknown";
  holderId: string | null;
  customerId: string | null;
  obligationId: string | null;
  stage: BinStage;
  condition: BinCondition;
  rubbishHandled: boolean;
}
export type MovementKind =
  | "Imported baseline"
  | "Registered"
  | "Reserved"
  | "Original taken"
  | "Depot intake"
  | "Washing started"
  | "Washing completed"
  | "Inspection accepted"
  | "Depot released"
  | "Original handed back"
  | "Temporary collected"
  | "Included rubbish handled"
  | "Temporary depot intake"
  | "Condition observed";
export interface BinMovement {
  id: string;
  binId: string;
  kind: MovementKind;
  time: string;
  actor: string;
  note: string;
  after: BinPosition;
}
export interface BinAttempt {
  id: string;
  binId: string;
  obligationId: string | null;
  outcome: "Failed" | "Pending";
  note: string;
  time: string;
  actor: string;
  resolved: boolean;
  resolution: string | null;
}
export interface ReturnPlan {
  id: string;
  obligationId: string;
  date: string;
  start: number;
  end: number;
  driverId: string | null;
  vehicleId: string | null;
  status: "Imported appointment" | "Proposal" | "Confirmed sample";
  reason: string;
}
export interface PhysicalState {
  physicalBins: readonly PhysicalBin[];
  binMovements: readonly BinMovement[];
  binAttempts: readonly BinAttempt[];
  returnPlans: readonly ReturnPlan[];
}
export function binPosition(
  s: Pick<BusinessState, "binMovements">,
  id: string,
): BinPosition | undefined {
  return s.binMovements.filter((e) => e.binId === id).at(-1)?.after;
}
export function binView(s: BusinessState, id: string) {
  const asset = s.physicalBins.find((a) => a.id === id),
    p = binPosition(s, id);
  if (!asset || !p) return undefined;
  const customer = s.customers.find((c) => c.id === p.customerId),
    driver = s.drivers.find((d) => d.id === p.holderId);
  return {
    ...asset,
    ...p,
    available:
      !inventoryHold(s,"Bin",id) &&
      p.place === "Depot" &&
      p.stage === "Available" &&
      !p.customerId &&
      p.condition === "Serviceable",
    custody:
      p.place === "Customer"
        ? `With ${customer?.name ?? "customer"}`
        : p.place === "Driver"
          ? `With ${driver?.name ?? "company carrier"} · ${p.stage === "Retrieved" ? "depot intake pending" : "customer handover owed"}`
          : p.place === "Depot"
            ? p.stage === "Ready"
              ? "Ready at depot · return owed"
              : "Company depot"
            : "Physical location unresolved",
  };
}
export function washLabel(p: BinPosition | undefined) {
  if (!p) return "Unresolved";
  return p.condition !== "Serviceable" ||
    p.stage === "Blocked" ||
    p.stage === "Missing"
    ? "Blocked / investigation"
    : p.stage === "With customer"
      ? "Awaiting collection"
      : p.stage === "Taken"
        ? "Awaiting depot intake"
        : p.stage === "Awaiting wash"
          ? "Awaiting washing"
          : p.stage === "Washing"
            ? "Washing in progress"
            : p.stage === "Washed"
              ? "Washing completed"
              : p.stage === "Ready"
                ? "Ready for return"
                : p.stage === "Released"
                  ? "Released · handover owed"
                  : p.stage === "Returned"
                    ? "Original return fulfilled"
                    : "Unresolved";
}
export function binNeedsReview(s: BusinessState, id: string) {
  const p = binPosition(s, id);
  return (
    !p ||
    p.condition !== "Serviceable" ||
    p.stage === "Missing" ||
    p.stage === "Blocked" ||
    s.binAttempts.some((a) => a.binId === id && !a.resolved)
  );
}
export function activeReturnPlan(s: BusinessState, id: string) {
  return [...s.returnPlans]
    .reverse()
    .find((p) => p.obligationId === id && p.status !== "Proposal");
}
export function returnOutcome(s: BusinessState, b: BinObligation) {
  const original = binPosition(s, b.binId),
    temp = b.temporaryId ? binPosition(s, b.temporaryId) : undefined,
    returned = b.originalReturned,
    retrieved = !b.temporaryId || b.temporaryRetrieved,
    rubbish = !b.temporaryId || b.includedRubbishHandled;
  return {
    original,
    temp,
    returned,
    retrieved,
    rubbish,
    status:
      returned && retrieved && rubbish
        ? "Customer handovers complete"
        : returned || (retrieved && !!b.temporaryId)
          ? "Partial · work remains"
          : "Outstanding",
  };
}
type Old = Omit<
  BusinessState,
  | keyof PhysicalState
  | keyof import("./finance").FinanceState
  | keyof import("./purchasing").PurchasingState
  | keyof import("./treasury").TreasuryState | keyof import("./inventory").InventoryState | keyof import("./fuel").FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState
>;
export function extendPhysicalState(
  old: Old,
): Omit<
  BusinessState,
  | keyof import("./finance").FinanceState
  | keyof import("./purchasing").PurchasingState
  | keyof import("./treasury").TreasuryState | keyof import("./inventory").InventoryState | keyof import("./fuel").FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState
> {
  const physicalBins: PhysicalBin[] = [],
    binMovements: BinMovement[] = [],
    returnPlans: ReturnPlan[] = [];
  const add = (
    id: string,
    purpose: PhysicalBin["purpose"],
    p: BinPosition,
    note: string,
    size: PhysicalBin["size"] = "Medium",
  ) => {
    if (physicalBins.some((a) => a.id === id)) return;
    physicalBins.push({
      id,
      size,
      purpose,
      companyOwned: true,
      category: "Company bin",
      notes: "",
    });
    binMovements.push({
      id: `BASE-${id}`,
      binId: id,
      kind: "Imported baseline",
      time: "Imported accepted snapshot · source time unverified",
      actor: "Synthetic source import",
      note,
      after: p,
    });
  };
  for (const b of old.bins) {
    const stage: BinStage = b.originalReturned
        ? "Returned"
        : !b.originalTaken
          ? "With customer"
          : b.washing === "Washed"
            ? "Ready"
            : b.washing === "Washing"
              ? "Washing"
              : "Taken",
      holderId =
        stage === "Returned" || stage === "With customer"
          ? b.customerId
          : stage === "Taken"
            ? (b.assignedDriverId ?? null)
            : null;
    add(
      b.binId,
      "Original",
      {
        place:
          stage === "Returned" || stage === "With customer"
            ? "Customer"
            : stage === "Taken"
              ? "Driver"
              : "Depot",
        holderId,
        customerId: b.customerId,
        obligationId: b.id,
        stage,
        condition: "Serviceable",
        rubbishHandled: false,
      },
      "Imported current accepted custody/washing snapshot. Earlier individual stage timestamps are not loaded. Legacy custody history remains preserved.",
    );
    if (b.temporaryId)
      add(
        b.temporaryId,
        "Temporary",
        {
          place: b.temporaryRetrieved ? "Driver" : "Customer",
          holderId: b.temporaryRetrieved
            ? (b.assignedDriverId ?? null)
            : b.customerId,
          customerId: b.customerId,
          obligationId: b.id,
          stage: b.temporaryRetrieved ? "Retrieved" : "With customer",
          condition: "Serviceable",
          rubbishHandled: b.includedRubbishHandled,
        },
        "Imported accepted temporary-bin outcome; retrieval is not proof of depot intake.",
      );
    if (b.returnDate && b.returnWindow) {
      const [start, end] = b.returnWindow.split("–").map(timeMinutes),
        driverId = b.assignedDriverId ?? null,
        vehicleId = b.id === "RET-FEB-02" ? "GA-2418-24" : null;
      returnPlans.push({
        id: `PLAN-IMPORTED-${b.id}`,
        obligationId: b.id,
        date: b.returnDate,
        start,
        end,
        driverId,
        vehicleId,
        status: "Imported appointment",
        reason:
          "Preserved accepted appointment/context; no new booking or transport capacity inferred.",
      });
    }
  }
  for (const t of old.tasks.filter(
    (t) => t.type === "Bin delivery" && /^DMP-[A-Z0-9-]+$/.test(t.binId),
  ))
    add(
      t.binId,
      "Original",
      {
        place: "Depot",
        holderId: null,
        customerId: t.customerId,
        obligationId: null,
        stage: "Reserved",
        condition: "Serviceable",
        rubbishHandled: false,
      },
      `Existing ${t.id} delivery planned, not physically handed over.`,
      "Large",
    );
  for (const [id, purpose, stage, condition, customerId, size] of [
    ["TMP-M02", "Temporary", "Reserved", "Serviceable", "CUS-MENSAH", "Medium"],
    ["TMP-M03", "Temporary", "Available", "Serviceable", null, "Medium"],
    ["DMP-DEMO-03", "Original", "Blocked", "Damaged", null, "Large"],
    ["DMP-DEMO-04", "Original", "Missing", "Unknown", null, "Medium"],
  ] as const)
    add(
      id,
      purpose,
      {
        place: stage === "Missing" ? "Unknown" : "Depot",
        holderId: null,
        customerId,
        obligationId: null,
        stage,
        condition,
        rubbishHandled: false,
      },
      "B06 synthetic stock/custody study; no paid allocation or physical issue inferred.",
      size,
    );
  return { ...old, physicalBins, binMovements, returnPlans, binAttempts: [] };
}
export type BinChange =
  | {
      kind: "bin-profile";
      record: PhysicalBin;
      reason: string;
      creating: boolean;
      condition: BinCondition;
    }
  | {
      kind: "bin-move";
      binId: string;
      expectedId: string;
      quantity: number;
      movement: Exclude<
        MovementKind,
        "Imported baseline" | "Registered" | "Original taken"
      >;
      note: string;
      confirmed: boolean;
      condition: BinCondition;
      rubbishHandled: boolean;
      customerId?: string;
    }
  | {
      kind: "bin-attempt";
      binId: string;
      outcome: BinAttempt["outcome"];
      note: string;
    }
  | { kind: "bin-recover"; attemptId: string; note: string }
  | { kind: "return-proposal"; record: ReturnPlan }
  | { kind: "return-confirm"; planId: string };
export function binSource(s: BusinessState, c: BinChange) {
  return c.kind === "bin-profile"
    ? c.record.id
    : c.kind === "return-proposal"
      ? c.record.obligationId
      : c.kind === "return-confirm"
        ? (s.returnPlans.find((p) => p.id === c.planId)?.obligationId ??
          "missing")
        : c.kind === "bin-recover"
          ? (s.binAttempts.find((a) => a.id === c.attemptId)?.binId ??
            "missing")
          : c.binId;
}
export function returnPlanProblems(s: BusinessState, p: ReturnPlan) {
  const errors: string[] = [],
    b = s.bins.find((b) => b.id === p.obligationId);
  if (
    !b ||
    !validDate(p.date) ||
    !Number.isInteger(p.start) ||
    !Number.isInteger(p.end) ||
    p.end <= p.start ||
    p.start < 0 ||
    p.end > 1440 ||
    !p.reason.trim()
  )
    return ["Choose a current obligation, valid date/window and reason."];
  const day = dayAvailability(
    s,
    b.areaId ?? s.customers.find((c) => c.id === b.customerId)!.areaId,
    p.date,
  );
  const outcome = returnOutcome(s, b);
  if (outcome.returned && outcome.retrieved && outcome.rubbish)
    errors.push(
      "Customer handovers already complete; no new return assignment is required.",
    );
  if (outcome.original?.condition !== "Serviceable")
    errors.push(
      "Original condition requires investigation before scheduling confirmed handover.",
    );
  if (
    !outcome.returned &&
    !["Ready", "Released"].includes(outcome.original?.stage ?? "")
  )
    errors.push(
      "Original readiness is unresolved; save a proposal without promising turnaround.",
    );
  if (
    outcome.original?.stage === "Released" &&
    (outcome.original.holderId !== p.driverId ||
      (outcome.original.carrierVehicleId &&
        outcome.original.carrierVehicleId !== p.vehicleId))
  )
    errors.push(
      "Accepted carrier custody cannot be changed by a scheduling edit.",
    );
  if (
    !day.open ||
    p.start < timeMinutes(day.start) ||
    p.end > timeMinutes(day.end)
  )
    errors.push(
      "Area coverage or service window does not permit this appointment.",
    );
  const own = b.returnDate === p.date ? 1 : 0;
  if (
    day.limits.returns === null ||
    day.reserved.returns! - own + 1 > day.limits.returns
  )
    errors.push("Return capacity is unconfigured or fully reserved.");
  const driver = s.drivers.find((d) => d.id === p.driverId),
    vehicle = s.vehicles.find((v) => v.id === p.vehicleId);
  if (
    !driver?.authorised ||
    !driver.available ||
    !employeeEligible(s, driver.id) ||
    s.driverPeriods.some(
      (r) =>
        r.driverId === driver.id &&
        !r.available &&
        r.date === p.date &&
        r.start < p.end &&
        r.end > p.start,
    )
  )
    errors.push(
      "Choose an authorised, employment-eligible driver available for this window.",
    );
  if (!vehicle || !vehicleAvailableAt(s, vehicle.id, p.date, p.start, p.end))
    errors.push("Vehicle unavailable for this window.");
  if (b.id !== "RET-FEB-02" || vehicle?.id !== "GA-2418-24")
    errors.push(
      "Return-load compatibility is unresolved for this task/vehicle; save a proposal only.",
    );
  for (const a of currentAssignments(s).filter(
    (a) =>
      a.date === p.date &&
      a.start < p.end &&
      a.end > p.start &&
      assignmentActive(s, a),
  ))
    if (a.driverId === p.driverId || a.vehicleId === p.vehicleId)
      errors.push(`Known assignment conflict: ${a.id}.`);
  for (const other of s.bins.filter((x) => x.id !== b.id)) {
    const plan = activeReturnPlan(s, other.id);
    if (
      plan &&
      plan.date === p.date &&
      plan.start < p.end &&
      plan.end > p.start &&
      returnOutcome(s, other).status !== "Customer handovers complete" &&
      (plan.driverId === p.driverId || plan.vehicleId === p.vehicleId)
    )
      errors.push(`Return-task conflict: ${other.id}.`);
  }
  return errors;
}
export function binProblems(s: BusinessState, c: BinChange) {
  const errors: string[] = [];
  if (c.kind === "bin-profile") {
    const r = c.record,
      old = s.physicalBins.find((a) => a.id === r.id);
    if (
      !/^(?:DMP|TMP)-[A-Z0-9-]{2,60}$/.test(r.id) ||
      !r.category.trim() ||
      !c.reason.trim() ||
      !["Small", "Medium", "Large"].includes(r.size) ||
      !["Original", "Temporary"].includes(r.purpose) ||
      r.companyOwned !== true ||
      !["Serviceable", "Damaged", "Quarantined", "Unknown"].includes(
        c.condition,
      )
    )
      errors.push(
        "Use a unique DMP-/TMP- physical identity, size, category and review reason.",
      );
    if (
      c.creating &&
      s.physicalBins.some((a) => a.id.toUpperCase() === r.id.toUpperCase())
    )
      errors.push("Physical bin ID already registered.");
    if (old && (r.size !== old.size || r.purpose !== old.purpose))
      errors.push(
        "Existing physical size/purpose is preserved; no identity substitution is permitted.",
      );
    if (!c.creating && !old)
      errors.push("The physical record no longer exists; reopen the register.");
    return errors;
  }
  if (c.kind === "return-proposal") {
    if (
      s.returnPlans.some((p) => p.id === c.record.id) ||
      c.record.status !== "Proposal" ||
      !s.bins.some((b) => b.id === c.record.obligationId) ||
      !c.record.id ||
      (c.record.driverId !== null &&
        !s.drivers.some((d) => d.id === c.record.driverId)) ||
      (c.record.vehicleId !== null &&
        !s.vehicles.some((v) => v.id === c.record.vehicleId)) ||
      !validDate(c.record.date) ||
      !Number.isInteger(c.record.start) ||
      !Number.isInteger(c.record.end) ||
      c.record.start < 0 ||
      c.record.end > 1440 ||
      c.record.end <= c.record.start ||
      !c.record.reason.trim()
    )
      errors.push(
        "A new appointment proposal needs a valid obligation, date/window and reason.",
      );
    return errors;
  }
  if (c.kind === "return-confirm") {
    const p = s.returnPlans.find((p) => p.id === c.planId);
    return !p || p.status !== "Proposal"
      ? ["Choose an unconfirmed proposal."]
      : returnPlanProblems(s, p);
  }
  if (c.kind === "bin-recover") {
    if (
      !s.binAttempts.some((a) => a.id === c.attemptId && !a.resolved) ||
      !c.note.trim()
    )
      errors.push(
        "Choose an outstanding observation and give a recovery note.",
      );
    return errors;
  }
  const a = s.physicalBins.find((a) => a.id === c.binId),
    p = binPosition(s, c.binId);
  if (!a || !p) return ["Physical bin identity not found."];
  if (!c.note.trim()) errors.push("Record the actual observation/evidence.");
  if (c.kind === "bin-attempt") return errors;
  if (c.expectedId.trim() !== c.binId || c.quantity !== 1)
    errors.push(
      "Wrong physical bin or quantity: confirm the exact expected ID and quantity 1.",
    );
  if (!c.confirmed)
    errors.push(
      "An observation/scan is not physical acceptance; confirm actual work.",
    );
  if (
    !["Serviceable", "Damaged", "Quarantined", "Unknown"].includes(c.condition)
  )
    errors.push("Choose an observed condition.");
  if (
    [
      "Depot intake",
      "Washing started",
      "Washing completed",
      "Inspection accepted",
    ].includes(c.movement) &&
    (a.purpose !== "Original" ||
      !s.bins.some((b) => b.id === p.obligationId && b.binId === a.id))
  )
    errors.push(
      "Washing requires the same original linked to its accepted service obligation.",
    );
  const plan = p.obligationId ? activeReturnPlan(s, p.obligationId) : undefined;
  if (c.movement === "Reserved") {
    if (
      p.place !== "Depot" ||
      p.stage !== "Available" ||
      p.customerId ||
      p.condition !== "Serviceable" ||
      !s.customers.some((x) => x.id === c.customerId)
    )
      errors.push(
        "Only an available serviceable company bin can be reserved once for a known customer. Reservation does not record customer delivery.",
      );
  } else if (c.movement === "Condition observed") {
    if (
      !["Serviceable", "Damaged", "Quarantined", "Unknown"].includes(
        c.condition,
      )
    )
      errors.push("Choose an observed condition.");
  } else if (c.movement === "Depot intake") {
    if (a.purpose !== "Original" || p.stage !== "Taken" || p.place !== "Driver")
      errors.push(
        "Depot intake requires the same original physically taken for washing.",
      );
  } else if (c.movement === "Washing started") {
    if (
      p.stage !== "Awaiting wash" ||
      p.place !== "Depot" ||
      p.condition !== "Serviceable"
    )
      errors.push(
        "Washing can start only after eligible physical depot intake.",
      );
  } else if (c.movement === "Washing completed") {
    if (
      p.stage !== "Washing" ||
      p.place !== "Depot" ||
      p.condition !== "Serviceable"
    )
      errors.push(
        "Complete washing only after its accepted intake/start, once.",
      );
  } else if (c.movement === "Inspection accepted") {
    if (!["Washed", "Blocked"].includes(p.stage) || p.place !== "Depot")
      errors.push("Inspect the washed original at depot before readiness.");
  } else if (c.movement === "Depot released") {
    if (
      a.purpose !== "Original" ||
      p.stage !== "Ready" ||
      p.place !== "Depot" ||
      p.condition !== "Serviceable"
    )
      errors.push(
        "Only the same washed, inspected depot original can be released.",
      );
    if (
      !plan?.driverId ||
      !plan.vehicleId ||
      !s.drivers.some(
        (d) =>
          d.id === plan.driverId && d.authorised && employeeEligible(s, d.id),
      ) ||
      !driverAvailableAt(s, plan.driverId, plan.date, plan.start, plan.end) ||
      !vehicleAvailableAt(s, plan.vehicleId, plan.date, plan.start, plan.end)
    )
      errors.push(
        "Known authorised carrier and available vehicle context required; review the return plan.",
      );
  } else if (c.movement === "Original handed back") {
    if (
      a.purpose !== "Original" ||
      p.stage !== "Released" ||
      p.place !== "Driver"
    )
      errors.push(
        "The same original needs an accepted depot release before customer handover; duplicates are rejected.",
      );
  } else if (c.movement === "Temporary collected") {
    if (!plan?.driverId || !plan.vehicleId)
      errors.push(
        "Known carrier/vehicle context required; review the task plan.",
      );
    if (
      a.purpose !== "Temporary" ||
      p.place !== "Customer" ||
      p.stage !== "With customer" ||
      !p.obligationId
    )
      errors.push(
        "Temporary retrieval requires the outstanding customer-held replacement, once.",
      );
  } else if (c.movement === "Included rubbish handled") {
    if (
      a.purpose !== "Temporary" ||
      p.stage !== "Retrieved" ||
      p.rubbishHandled
    )
      errors.push(
        "Record included rubbish for the retrieved temporary bin once.",
      );
  } else if (c.movement === "Temporary depot intake") {
    if (
      a.purpose !== "Temporary" ||
      p.stage !== "Retrieved" ||
      p.place !== "Driver" ||
      !p.rubbishHandled
    )
      errors.push(
        "Receive the retrieved replacement and accepted included rubbish before depot availability.",
      );
  }
  return errors;
}
function moved(
  p: BinPosition,
  c: Extract<BinChange, { kind: "bin-move" }>,
  driverId: string | null,
  vehicleId: string | null = null,
): BinPosition {
  switch (c.movement) {
    case "Reserved":
      return {
        ...p,
        customerId: c.customerId!,
        obligationId: null,
        stage: "Reserved",
        rubbishHandled: false,
      };
    case "Depot intake":
      return {
        ...p,
        place: "Depot",
        holderId: null,
        stage: "Awaiting wash",
        carrierVehicleId: null,
        condition: c.condition,
      };
    case "Washing started":
      return { ...p, stage: "Washing" };
    case "Washing completed":
      return { ...p, stage: "Washed" };
    case "Inspection accepted":
      return {
        ...p,
        condition: c.condition,
        stage: c.condition === "Serviceable" ? "Ready" : "Blocked",
      };
    case "Depot released":
      return {
        ...p,
        place: "Driver",
        holderId: driverId,
        stage: "Released",
        carrierVehicleId: vehicleId,
      };
    case "Original handed back":
      return {
        ...p,
        place: "Customer",
        holderId: p.customerId,
        stage: "Returned",
        carrierVehicleId: null,
      };
    case "Temporary collected":
      return {
        ...p,
        place: "Driver",
        holderId: driverId,
        stage: "Retrieved",
        carrierVehicleId: vehicleId,
        rubbishHandled: false,
      };
    case "Included rubbish handled":
      return { ...p, rubbishHandled: true };
    case "Temporary depot intake":
      return {
        ...p,
        place: "Depot",
        holderId: null,
        customerId: null,
        stage: "Available",
        carrierVehicleId: null,
      };
    case "Condition observed":
      return {
        ...p,
        condition: c.condition,
        stage:
          p.stage === "Ready" && c.condition !== "Serviceable"
            ? "Blocked"
            : p.stage,
      };
  }
}
export function syncBinObligations(s: BusinessState): BusinessState {
  return {
    ...s,
    bins: s.bins.map((b) => {
      const history = s.binMovements.filter(
          (e) => e.binId === b.binId && e.after.obligationId === b.id,
        ),
        p = history.at(-1)?.after,
        tempHistory = b.temporaryId
          ? s.binMovements.filter(
              (e) => e.binId === b.temporaryId && e.after.obligationId === b.id,
            )
          : [];
      if (!p) return b;
      const washing: BinObligation["washing"] =
        p.stage === "Washing"
          ? "Washing"
          : ["Washed", "Ready", "Released", "Returned", "Blocked"].includes(
                p.stage,
              )
            ? "Washed"
            : p.stage === "With customer"
              ? "Requested"
              : "Bin taken";
      return {
        ...b,
        originalTaken: p.stage !== "With customer",
        washing,
        originalReturned: history.some((e) => e.after.stage === "Returned"),
        temporaryRetrieved: tempHistory.some((e) =>
          ["Retrieved", "Available"].includes(e.after.stage),
        ),
        includedRubbishHandled: tempHistory.some((e) => e.after.rubbishHandled),
      };
    }),
  };
}
export function applyBinChange(
  s: BusinessState,
  c: BinChange,
  meta: { id: string; time: string },
  actor: string,
): BusinessState {
  if (c.kind === "bin-profile") {
    const old = s.physicalBins.some((a) => a.id === c.record.id);
    return {
      ...s,
      physicalBins: [
        ...s.physicalBins.filter((a) => a.id !== c.record.id),
        c.record,
      ],
      binMovements: old
        ? s.binMovements
        : [
            ...s.binMovements,
            {
              id: meta.id,
              binId: c.record.id,
              kind: "Registered",
              actor,
              time: meta.time,
              note: c.reason,
              after: {
                place: "Depot",
                holderId: null,
                customerId: null,
                obligationId: null,
                stage: "Available",
                condition: c.condition,
                rubbishHandled: false,
              },
            },
          ],
    };
  }
  if (c.kind === "return-proposal")
    return { ...s, returnPlans: [...s.returnPlans, c.record] };
  if (c.kind === "return-confirm") {
    const p = s.returnPlans.find((p) => p.id === c.planId)!;
    return {
      ...s,
      returnPlans: [
        ...s.returnPlans.filter((x) => x.id !== p.id),
        { ...p, status: "Confirmed sample" },
      ],
      bins: s.bins.map((b) =>
        b.id === p.obligationId
          ? {
              ...b,
              returnDate: p.date,
              returnWindow: `${clock(p.start)}–${clock(p.end)}`,
              due: `${p.date} · ${clock(p.start)}–${clock(p.end)}`,
              assignedDriverId: p.driverId ?? undefined,
              owner:
                s.drivers.find((d) => d.id === p.driverId)?.name ?? b.owner,
            }
          : b,
      ),
    };
  }
  if (c.kind === "bin-attempt") {
    const p = binPosition(s, c.binId)!;
    return {
      ...s,
      binAttempts: [
        ...s.binAttempts,
        {
          id: meta.id,
          binId: c.binId,
          obligationId: p.obligationId,
          outcome: c.outcome,
          note: c.note,
          time: meta.time,
          actor,
          resolved: false,
          resolution: null,
        },
      ],
    };
  }
  if (c.kind === "bin-recover")
    return {
      ...s,
      binAttempts: s.binAttempts.map((a) =>
        a.id === c.attemptId ? { ...a, resolved: true, resolution: c.note } : a,
      ),
    };
  const p = binPosition(s, c.binId)!,
    plan = p.obligationId ? activeReturnPlan(s, p.obligationId) : undefined,
    after = moved(p, c, plan?.driverId ?? null, plan?.vehicleId ?? null);
  let next = {
    ...s,
    binMovements: [
      ...s.binMovements,
      {
        id: meta.id,
        binId: c.binId,
        kind: c.movement,
        actor,
        time: meta.time,
        note: c.note,
        after,
      },
    ],
  };
  if (c.movement === "Temporary collected" && c.rubbishHandled)
    next = {
      ...next,
      binMovements: [
        ...next.binMovements,
        {
          id: meta.id + ":rubbish",
          binId: c.binId,
          kind: "Included rubbish handled",
          actor,
          time: meta.time,
          note: c.note,
          after: { ...after, rubbishHandled: true },
        },
      ],
    };
  if (
    p.obligationId &&
    (c.movement === "Original handed back" ||
      c.movement === "Temporary collected")
  )
    next = {
      ...next,
      custodyEvents: [
        ...next.custodyEvents,
        {
          id: meta.id,
          obligationId: p.obligationId,
          binId: c.binId,
          stage:
            c.movement === "Original handed back"
              ? "Original returned"
              : "Temporary retrieved",
          time: meta.time,
          actor,
          note: c.note,
        },
      ],
    };
  return syncBinObligations(next);
}
export const clock = (n: number) =>
  `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
// Validate saved physical history without rechecking today's personnel/fleet state.
export function validPhysicalHistory(s: BusinessState) {
  const seen = new Map<string, BinPosition>();
  for (const e of s.binMovements) {
    const old = seen.get(e.binId),
      p = e.after;
    const stagePlace: Partial<Record<BinStage, BinPosition["place"]>> = {
      Available: "Depot",
      Reserved: "Depot",
      "With customer": "Customer",
      Taken: "Driver",
      "Awaiting wash": "Depot",
      Washing: "Depot",
      Washed: "Depot",
      Ready: "Depot",
      Released: "Driver",
      Returned: "Customer",
      Retrieved: "Driver",
      Blocked: "Depot",
      Missing: "Unknown",
    };
    if (
      stagePlace[p.stage] !== p.place ||
      (["With customer", "Returned", "Reserved"].includes(p.stage) &&
        !p.customerId)
    )
      return false;
    if (e.kind === "Imported baseline" || e.kind === "Registered") {
      if (
        old ||
        (e.kind === "Registered" &&
          (p.place !== "Depot" ||
            p.customerId !== null ||
            p.obligationId !== null ||
            p.rubbishHandled ||
            p.stage !== "Available"))
      )
        return false;
    } else {
      if (!old) return false;
      if (e.kind === "Original taken") {
        if (
          old.stage !== "With customer" ||
          p.stage !== "Taken" ||
          p.place !== "Driver" ||
          p.customerId !== old.customerId ||
          p.obligationId !== old.obligationId ||
          p.condition !== old.condition ||
          p.rubbishHandled !== old.rubbishHandled ||
          !p.holderId ||
          !p.carrierVehicleId
        )
          return false;
      } else {
        const allowed: Partial<Record<MovementKind, readonly BinStage[]>> = {
          Reserved: ["Available"],
          "Depot intake": ["Taken"],
          "Washing started": ["Awaiting wash"],
          "Washing completed": ["Washing"],
          "Inspection accepted": ["Washed", "Blocked"],
          "Depot released": ["Ready"],
          "Original handed back": ["Released"],
          "Temporary collected": ["With customer"],
          "Included rubbish handled": ["Retrieved"],
          "Temporary depot intake": ["Retrieved"],
        };
        if (
          e.kind !== "Condition observed" &&
          !allowed[e.kind]?.includes(old.stage)
        )
          return false;
        if (
          ([
            "Washing started",
            "Washing completed",
            "Depot released",
            "Reserved",
          ].includes(e.kind) &&
            old.condition !== "Serviceable") ||
          (e.kind === "Reserved" && old.customerId !== null) ||
          (e.kind === "Included rubbish handled" && old.rubbishHandled) ||
          (e.kind === "Temporary depot intake" && !old.rubbishHandled) ||
          (["Depot released", "Temporary collected"].includes(e.kind) &&
            (!p.holderId || !p.carrierVehicleId))
        )
          return false;
        const expected = moved(
          old,
          {
            kind: "bin-move",
            binId: e.binId,
            expectedId: e.binId,
            quantity: 1,
            movement: e.kind,
            confirmed: true,
            note: e.note,
            condition: p.condition,
            rubbishHandled: false,
            customerId: p.customerId ?? undefined,
          },
          p.holderId,
          p.carrierVehicleId ?? null,
        );
        if (
          (Object.keys(expected) as (keyof BinPosition)[]).some(
            (k) => expected[k] !== p[k],
          )
        )
          return false;
      }
    }
    seen.set(e.binId, p);
  }
  return s.physicalBins.every((a) => seen.has(a.id));
}
export function observeOriginalTaken(
  s: BusinessState,
  bookingId: string,
  meta: { id: string; time: string },
  actor: string,
): BusinessState {
  let next = s;
  for (const b of s.bins.filter((b) => b.bookingId === bookingId)) {
    const p = binPosition(next, b.binId);
    if (p?.stage === "With customer") {
      const driver =
        assignmentForBooking(s,bookingId)?.driverId ??
        null;
      next = {
        ...next,
        binMovements: [
          ...next.binMovements,
          {
            id: meta.id + ":taken:" + b.binId,
            binId: b.binId,
            kind: "Original taken",
            actor,
            time: meta.time,
            note: "Accepted collection completion checklist explicitly confirmed original taken for washing.",
            after: {
              ...p,
              place: "Driver",
              holderId: driver,
              stage: "Taken",
              carrierVehicleId:
                assignmentForBooking(s,bookingId)
                  ?.vehicleId ?? null,
            },
          },
        ],
      };
    }
  }
  return syncBinObligations(next);
}
