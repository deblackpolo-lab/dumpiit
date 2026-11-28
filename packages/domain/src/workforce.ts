import {currentAssignments,assignmentBookingIds} from './routing';
import { inventoryHold } from "./inventory";
import { validDate } from "./areas";
import type {
  BusinessState,
  EmployeeReference,
  Person,
  Vehicle,
  Assignment,
  PeopleIntermediate,
  PhysicalState,
} from "./index";
export interface EmploymentFields {
  jobTitle: string;
  department: string;
  phone: string;
  workLocation: string;
  startDate: string | null;
  notes: string;
}
export type VehicleStatus =
  | "Available"
  | "Unavailable"
  | "Under maintenance"
  | "Out of service"
  | "Requires review"
  | "Draft";
export interface FleetFields {
  category: string | null;
  status: VehicleStatus;
  odometerKm: number | null;
  notes: string;
  fuelType: "Diesel" | "Petrol" | null;
  fuelVerified: boolean;
}
export interface PayReference {
  id: string;
  employeeId: string;
  period: string;
  status: "Paid" | "Part-paid" | "Unpaid";
  amountPesewas: null;
  source: string;
}
export interface Maintenance {
  id: string;
  vehicleId: string;
  description: string;
  date: string;
  plannedDate: string | null;
  odometerKm: number | null;
  status: "Open" | "Completed";
  completionDate: string | null;
  completionNote: string | null;
}
export interface VehicleRestriction {
  id: string;
  vehicleId: string;
  date: string | null;
  start: number;
  end: number;
  status: "Unavailable" | "Under maintenance" | "Out of service";
  maintenanceId: string | null;
  active: boolean;
  reason: string;
  previousStatus: VehicleStatus;
  previousAvailable: boolean;
  endReason: string | null;
}
export interface FuelReference {
  id: string;
  vehicleId: string;
  driverId: string;
  date: string;
  litresIssued: number;
  fuelType: null;
  consumedLitres: null;
  costPesewas: null;
  stockBalanceLitres: null;
  source: string;
}
export interface WorkforceState {
  payReferences: readonly PayReference[];
  maintenance: readonly Maintenance[];
  vehicleRestrictions: readonly VehicleRestriction[];
  fuelReferences: readonly FuelReference[];
}
export const defaultEmployment = (name = "Driver"): EmploymentFields => ({
  jobTitle: name,
  department: "Operations",
  phone: "",
  workLocation: "Spintex / Baatsona",
  startDate: null,
  notes: "Synthetic employment reference; contract/pay terms not configured.",
});
export function extendWorkforceState(
  old: PeopleIntermediate,
): Omit<
  BusinessState,
  | keyof PhysicalState
  | keyof import("./finance").FinanceState
  | keyof import("./purchasing").PurchasingState
  | keyof import("./treasury").TreasuryState | keyof import("./inventory").InventoryState | keyof import("./fuel").FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState
> {
  const persons = [...old.persons],
    employees = old.employees.map((e) => ({
      ...defaultEmployment(),
      ...e,
      startDate: e.id === "EMP-007" ? "2027-01-06" : (e.startDate ?? null),
    }));
  for (const [suffix, name, jobTitle, department, workLocation, status] of [
    [
      "011",
      "Abena Ofori",
      "Washing staff",
      "Washing",
      "Office wash station",
      "Active sample",
    ],
    [
      "012",
      "Kwesi Asare",
      "Collection assistant",
      "Operations",
      "Spintex / Baatsona",
      "Active sample",
    ],
    [
      "013",
      "Esi Boateng",
      "Dispatcher",
      "Dispatch",
      "Office dispatch desk",
      "Active sample",
    ],
    [
      "014",
      "Akosua Nyarko Mensah-Adjei",
      "Office employee",
      "Office",
      "Office",
      "Active sample",
    ],
    [
      "015",
      "Kojo Opoku",
      "Operations support",
      "Other staff",
      "Office",
      "Inactive sample",
    ],
  ] as const) {
    const id = `EMP-DEMO-${suffix}`,
      personId = `PERSON-DEMO-${suffix}`;
    if (!employees.some((e) => e.id === id)) {
      persons.push({
        id: personId,
        name,
        email: name.toLowerCase().replace(/[^a-z]+/g, ".") + "@example.test",
      });
      employees.push({
        id,
        personId,
        status,
        payrollReference: null,
        ...defaultEmployment(jobTitle),
        department,
        workLocation,
      });
    }
  }
  const vehicles = old.vehicles.map((v) => ({
    ...v,
    category: v.id === "GA-2418-24" ? "Open-bed truck" : null,
    status: (v.available ? "Available" : "Requires review") as VehicleStatus,
    odometerKm: null,
    notes: "",
    fuelType: null,
    fuelVerified: false,
  }));
  for (const [id, category, status] of [
    ["GA-DEMO-10", "Open-bed truck", "Draft"],
    ["GA-DEMO-11", "Box truck", "Under maintenance"],
  ] as const)
    if (!vehicles.some((v) => v.id === id))
      vehicles.push({
        id,
        registration: id,
        name: category,
        category,
        status,
        companyOwned: true,
        available: false,
        odometerKm: null,
        notes: "",
        fuelType: null,
        fuelVerified: false,
      });
  return {
    ...old,
    persons,
    employees,
    vehicles,
    payReferences: [
      {
        id: "B05-PAY-EMP007-JAN",
        employeeId: "EMP-007",
        period: "January 2027",
        status: "Paid",
        amountPesewas: null,
        source:
          "B05 pay-history illustration · read-only source, amount not loaded",
      },
      {
        id: "B05-PAY-EMP007-FEB",
        employeeId: "EMP-007",
        period: "February 2027",
        status: "Part-paid",
        amountPesewas: null,
        source:
          "B05 pay-history illustration · read-only source, amount not loaded",
      },
      {
        id: "B05-PAY-EMP007-FUTURE",
        employeeId: "EMP-007",
        period: "Future period · boundaries unresolved",
        status: "Unpaid",
        amountPesewas: null,
        source:
          "B05 unpaid source fixture; no new obligation or payment created",
      },
    ],
    maintenance: [
      {
        id: "B05-MAINT-DEMO11",
        vehicleId: "GA-DEMO-11",
        description: "B05 unassigned maintenance example; no invoice loaded",
        date: "2027-02-15",
        plannedDate: null,
        odometerKm: null,
        status: "Open",
        completionDate: null,
        completionNote: null,
      },
    ],
    vehicleRestrictions: [],
    fuelReferences: [
      {
        id: "FUEL-ISS-007",
        vehicleId: "GA-2418-24",
        driverId: "DRV-007",
        date: "2027-02-15",
        litresIssued: 20,
        fuelType: null,
        consumedLitres: null,
        costPesewas: null,
        stockBalanceLitres: null,
        source:
          "B05 read-only synthetic office-containers → vehicle issue. Real compatibility unresolved; not a confirmed live issue.",
      },
    ],
  };
}
export function employeeEligible(s: BusinessState, driverId: string) {
  const d = s.drivers.find((d) => d.id === driverId);
  return (
    !!d &&
    s.employees.some(
      (e) =>
        e.id === d.employeeId &&
        e.personId === d.personId &&
        e.status === "Active sample",
    )
  );
}
export function vehicleAvailableAt(
  s: BusinessState,
  id: string,
  date: string,
  start: number,
  end: number,
) {
  const v = s.vehicles.find((v) => v.id === id);
  return (
    !!v?.companyOwned &&
    !inventoryHold(s,"Vehicle",id) &&
    v.available &&
    v.status === "Available" &&
    !s.vehicleRestrictions.some(
      (r) =>
        r.vehicleId === id &&
        r.active &&
        (!r.date || (r.date === date && r.start < end && r.end > start)),
    )
  );
}
export function fuelEligible(v: Vehicle) {
  return v.fuelVerified && !!v.fuelType;
}
export function vehicleWork(s: BusinessState, id: string) {
  const assignments = currentAssignments(s).filter((a) => a.vehicleId === id),
    driverIds = new Set(assignments.map((a) => a.driverId));
  return {
    assignments,
    physical: s.bins.filter(
      (b) =>
        b.assignedDriverId &&
        driverIds.has(b.assignedDriverId) &&
        (!b.originalReturned ||
          (b.temporaryId &&
            (!b.temporaryRetrieved || !b.includedRubbishHandled))),
    ),
    tasks: s.tasks.filter(
      (t) =>
        t.state === "Planned" &&
        s.drivers.some((d) => driverIds.has(d.id) && d.name === t.owner),
    ),
  };
}
export function assignmentActive(s: BusinessState, a: Assignment) {
  return assignmentBookingIds(s,a).some(
    (id) => s.progress.find((p) => p.bookingId === id)?.state !== "Completed",
  );
}
export function vehicleReadiness(s: BusinessState, v: Vehicle, date?: string) {
  if (inventoryHold(s,"Vehicle",v.id)) return "Property incident hold";
  if (!date)
    return v.status === "Available" &&
      s.vehicleRestrictions.some((r) => r.vehicleId === v.id && r.active)
      ? "Dated restriction"
      : v.status;
  return vehicleAvailableAt(s, v.id, date, 0, 1440)
    ? "Available"
    : v.status === "Available"
      ? "Unavailable for selected date"
      : v.status;
}
export type WorkforceChange =
  | {
      kind: "employee";
      record: EmployeeReference;
      person: Person;
      reason: string;
    }
  | { kind: "vehicle"; record: Vehicle; reason: string }
  | { kind: "maintenance"; record: Maintenance; reason: string }
  | {
      kind: "restriction";
      record: Pick<
        VehicleRestriction,
        | "id"
        | "vehicleId"
        | "date"
        | "start"
        | "end"
        | "status"
        | "maintenanceId"
        | "reason"
      >;
    }
  | {
      kind: "maintenance-complete";
      maintenanceId: string;
      date: string;
      note: string;
    }
  | { kind: "restriction-end"; restrictionId: string; reason: string };
export function workforceSource(s: BusinessState, c: WorkforceChange) {
  return c.kind === "maintenance-complete"
    ? (s.maintenance.find((m) => m.id === c.maintenanceId)?.vehicleId ??
        "missing")
    : c.kind === "restriction-end"
      ? (s.vehicleRestrictions.find((r) => r.id === c.restrictionId)
          ?.vehicleId ?? "missing")
      : c.kind === "employee" || c.kind === "vehicle"
        ? c.record.id
        : c.record.vehicleId;
}
export function workforceProblems(s: BusinessState, c: WorkforceChange) {
  const errors: string[] = [];
  if (c.kind === "employee") {
    const r = c.record,
      p = c.person,
      old = s.employees.find((e) => e.id === r.id);
    if (
      !r.id ||
      !p.id ||
      p.name.trim().length < 2 ||
      !r.jobTitle.trim() ||
      !r.department.trim() ||
      !r.workLocation.trim() ||
      !c.reason.trim()
    )
      errors.push(
        "Name, job, department, work location and change reason are required.",
      );
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email))
      errors.push("Enter a valid synthetic contact email.");
    if (r.phone && !/^\+?[0-9 ()-]{7,20}$/.test(r.phone))
      errors.push("Enter a valid synthetic phone or leave it blank.");
    if (r.startDate && !validDate(r.startDate))
      errors.push("Start date must be a valid date or unconfigured.");
    if (
      r.personId !== p.id ||
      (old && old.personId !== r.personId) ||
      (!old && s.employees.some((e) => e.personId === p.id))
    )
      errors.push("Keep the canonical Employee and Person identity.");
    if (
      s.persons.some(
        (x) =>
          x.id !== p.id &&
          x.email.toLowerCase() === p.email.trim().toLowerCase(),
      )
    )
      errors.push("That contact already identifies another person.");
    if (
      old?.payrollReference !== undefined &&
      r.payrollReference !== old.payrollReference
    )
      errors.push("Profile edits cannot change historical payroll references.");
    if (!["Active sample", "Inactive sample", "Left sample"].includes(r.status))
      errors.push("Choose a valid employment state.");
  }
  if (c.kind === "vehicle") {
    const r = c.record,
      old = s.vehicles.find((v) => v.id === r.id);
    if (
      !r.id ||
      !r.name.trim() ||
      !c.reason.trim() ||
      !/^[A-Z0-9][A-Z0-9 -]{3,31}$/i.test(r.registration.trim()) ||
      (!/[0-9]/.test(r.registration) && !/DEMO/i.test(r.registration))
    )
      errors.push(
        "Provide a record identity, valid fixture registration, vehicle name and reason.",
      );
    if (
      s.vehicles.some(
        (v) =>
          v.id !== r.id &&
          v.registration.replace(/[\s-]/g, "").toUpperCase() ===
            r.registration.replace(/[\s-]/g, "").toUpperCase(),
      )
    )
      errors.push("Vehicle registration already exists.");
    if (
      old &&
      s.assignments.some((a) => a.vehicleId === old.id) &&
      old.registration !== r.registration
    )
      errors.push(
        "Registration with recorded assignments is preserved; use a later reviewed correction workflow.",
      );
    if (
      old &&
      (old.status !== r.status ||
        old.available !== r.available ||
        old.companyOwned !== r.companyOwned)
    )
      errors.push(
        "Change operational readiness through a restriction/recovery review.",
      );
    if (!old && (r.status !== "Draft" || r.available || !r.companyOwned))
      errors.push(
        "New vehicles remain company-owned drafts with unconfigured compatibility.",
      );
    if (
      (r.fuelType !== old?.fuelType && r.fuelType !== null) ||
      r.fuelVerified !== !!old?.fuelVerified
    )
      errors.push(
        "Real fuel configuration is unresolved; profile editing cannot verify it.",
      );
    if (
      r.odometerKm !== null &&
      (!Number.isSafeInteger(r.odometerKm) ||
        r.odometerKm < 0 ||
        (old?.odometerKm !== null &&
          old?.odometerKm !== undefined &&
          r.odometerKm < old.odometerKm))
    )
      errors.push(
        "Odometer must be a nonnegative whole reading without reversing a recorded reading.",
      );
  }
  if (c.kind === "maintenance") {
    const r = c.record;
    if (
      !s.vehicles.some((v) => v.id === r.vehicleId) ||
      !r.id ||
      s.maintenance.some((m) => m.id === r.id) ||
      !r.description.trim() ||
      !validDate(r.date) ||
      !c.reason.trim() ||
      (r.plannedDate && !validDate(r.plannedDate)) ||
      r.status !== "Open" ||
      r.completionDate ||
      r.completionNote
    )
      errors.push(
        "Provide a new issue, known vehicle, valid dates and review reason.",
      );
    const v = s.vehicles.find((v) => v.id === r.vehicleId);
    if (
      r.odometerKm !== null &&
      (!Number.isSafeInteger(r.odometerKm) ||
        r.odometerKm < 0 ||
        (v?.odometerKm !== null &&
          v?.odometerKm !== undefined &&
          r.odometerKm < v.odometerKm))
    )
      errors.push("Maintenance reading cannot reverse the recorded odometer.");
  }
  if (c.kind === "restriction") {
    const r = c.record;
    if (
      !s.vehicles.some((v) => v.id === r.vehicleId) ||
      !r.id ||
      s.vehicleRestrictions.some((x) => x.id === r.id) ||
      !r.reason.trim() ||
      (r.date !== null && !validDate(r.date)) ||
      !Number.isInteger(r.start) ||
      !Number.isInteger(r.end) ||
      r.start < 0 ||
      r.end > 1440 ||
      r.end <= r.start
    )
      errors.push(
        "Choose a current vehicle, valid scope/window and restriction reason.",
      );
    if (
      r.maintenanceId &&
      !s.maintenance.some(
        (m) =>
          m.id === r.maintenanceId &&
          m.vehicleId === r.vehicleId &&
          m.status === "Open",
      )
    )
      errors.push("Link an open maintenance issue belonging to this vehicle.");
    if (
      s.vehicleRestrictions.some(
        (x) =>
          x.vehicleId === r.vehicleId &&
          x.active &&
          (!x.date ||
            !r.date ||
            (x.date === r.date && x.start < r.end && x.end > r.start)),
      )
    )
      errors.push(
        "An overlapping restriction already exists; resolve it before another restriction.",
      );
  }
  if (c.kind === "maintenance-complete") {
    const m = s.maintenance.find((m) => m.id === c.maintenanceId);
    if (
      !m ||
      m.status !== "Open" ||
      !c.note.trim() ||
      !validDate(c.date) ||
      c.date < m.date
    )
      errors.push(
        "An open issue, valid completion date and completion evidence are required.",
      );
  }
  if (c.kind === "restriction-end") {
    const r = s.vehicleRestrictions.find((r) => r.id === c.restrictionId);
    if (!r?.active || !c.reason.trim())
      errors.push("Choose an active restriction and give a recovery reason.");
    if (
      r &&
      s.maintenance.some(
        (m) => m.vehicleId === r.vehicleId && m.status === "Open",
      )
    )
      errors.push(
        "Complete all open maintenance issues before restoring readiness.",
      );
  }
  return errors;
}
export function applyWorkforceChange(
  s: BusinessState,
  c: WorkforceChange,
): BusinessState {
  if (c.kind === "employee")
    return {
      ...s,
      persons: [
        ...s.persons.filter((p) => p.id !== c.person.id),
        {
          ...c.person,
          name: c.person.name.trim(),
          email: c.person.email.trim(),
        },
      ],
      employees: [...s.employees.filter((e) => e.id !== c.record.id), c.record],
      drivers: s.drivers.map((d) =>
        d.personId === c.person.id ? { ...d, name: c.person.name.trim() } : d,
      ),
      tasks: s.tasks.map((t) => {
        const old = s.persons.find((p) => p.id === c.person.id);
        return old &&
          s.drivers.some((d) => d.personId === old.id) &&
          t.owner === old.name
          ? { ...t, owner: c.person.name.trim() }
          : t;
      }),
      bins: s.bins.map((b) => {
        const old = s.persons.find((p) => p.id === c.person.id);
        return old &&
          s.drivers.some(
            (d) => d.personId === old.id && d.id === b.assignedDriverId,
          ) &&
          b.owner === old.name
          ? { ...b, owner: c.person.name.trim() }
          : b;
      }),
    };
  if (c.kind === "vehicle")
    return {
      ...s,
      vehicles: [
        ...s.vehicles.filter((v) => v.id !== c.record.id),
        {
          ...c.record,
          registration: c.record.registration.trim().toUpperCase(),
        },
      ],
    };
  if (c.kind === "maintenance")
    return {
      ...s,
      maintenance: [...s.maintenance, c.record],
      vehicles: s.vehicles.map((v) =>
        v.id === c.record.vehicleId && c.record.odometerKm !== null
          ? { ...v, odometerKm: c.record.odometerKm }
          : v,
      ),
    };
  if (c.kind === "restriction") {
    const v = s.vehicles.find((v) => v.id === c.record.vehicleId)!;
    return {
      ...s,
      vehicleRestrictions: [
        ...s.vehicleRestrictions,
        {
          ...c.record,
          active: true,
          previousStatus: v.status,
          previousAvailable: v.available,
          endReason: null,
        },
      ],
      vehicles: s.vehicles.map((v) =>
        v.id === c.record.vehicleId && !c.record.date
          ? { ...v, status: c.record.status, available: false }
          : v,
      ),
    };
  }
  if (c.kind === "maintenance-complete")
    return {
      ...s,
      maintenance: s.maintenance.map((m) =>
        m.id === c.maintenanceId
          ? {
              ...m,
              status: "Completed",
              completionDate: c.date,
              completionNote: c.note,
            }
          : m,
      ),
    };
  const r = s.vehicleRestrictions.find((r) => r.id === c.restrictionId)!;
  return {
    ...s,
    vehicleRestrictions: s.vehicleRestrictions.map((x) =>
      x.id === r.id ? { ...x, active: false, endReason: c.reason } : x,
    ),
    vehicles: s.vehicles.map((v) =>
      v.id === r.vehicleId && !r.date
        ? { ...v, status: r.previousStatus, available: r.previousAvailable }
        : v,
    ),
  };
}
