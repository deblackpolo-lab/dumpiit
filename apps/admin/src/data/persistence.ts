import { type AdministrationState, administrationKeys, extendAdministrationState, validAdministrationHistory, type SupportState, supportKeys, extendSupportState, validSupportHistory } from "@dumpiit/domain";
import {
  type InventoryState,
  type FuelState,
  type ReportingState,
  reportingKeys,
  extendReportingState,
  validReportingHistory,
  fuelKeys,
  extendFuelState,
  validFuelHistory,
  inventoryKeys,
  extendInventoryState,
  validInventoryHistory,
} from "@dumpiit/domain";
import {
  validDate,
  timeMinutes,
  seedCommerce,
  historicalDefinitionRefs,
  type CommerceState,
  type PeopleState,
  extendPeopleState,
  extendWorkforceState,
  type WorkforceState,
  extendPhysicalState,
  syncBinObligations,
  validPhysicalHistory,
  activeReturnPlan,
  clock,
  type PhysicalState,
  type BusinessState,
  extendFinanceState,
  validFinanceHistory,
  financeKeys,
  type PurchasingState,
  type TreasuryState,
  treasuryKeys,
  extendTreasuryState,
  validTreasuryHistory,
  purchasingKeys,
  extendPurchasingState,
  validPurchasingHistory,
  type FinanceState,
} from "@dumpiit/domain";
import {validRoutingHistory} from '@dumpiit/domain';
export const DEMO_KEY = "dumpiit.admin.synthetic.v1";
export interface StoragePort {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}
type Check = (v: unknown) => boolean;
const str: Check = (v) => typeof v === "string" && v.length < 20000;
const num: Check = (v) =>
  typeof v === "number" && Number.isSafeInteger(v) && v >= 0;
const bool: Check = (v) => typeof v === "boolean";
const nullable =
  (check: Check): Check =>
  (v) =>
    v === null || check(v);
const optional =
  (check: Check): Check =>
  (v) =>
    v === undefined || check(v);
const list =
  (check: Check): Check =>
  (v) =>
    Array.isArray(v) && v.length <= 20000 && v.every(check);
const object =
  (fields: Record<string, Check>): Check =>
  (v) =>
    !!v &&
    typeof v === "object" &&
    !Array.isArray(v) &&
    Object.entries(fields).every(([key, check]) =>
      check((v as Record<string, unknown>)[key]),
    );
const one =
  (...values: unknown[]): Check =>
  (v) =>
    values.includes(v);
const location = object({
  address: str,
  community: str,
  subarea: str,
  instructions: optional(str),
});
const limits = object({
  collections: nullable(num),
  washing: nullable(num),
  returns: nullable(num),
});
const origin = one("Configured sample", "Synthetic draft");
const phase = one(
  "Planned",
  "En route",
  "Arrived",
  "Waste emptied",
  "Completed",
  "Needs attention",
);
const collection = one(
  "Completed",
  "In progress",
  "Not started",
  "Not confirmed",
  "Needs attention",
);
const fields: Record<
  Exclude<
    keyof BusinessState,
    | keyof CommerceState
    | keyof PeopleState
    | keyof WorkforceState
    | keyof PhysicalState
    | keyof FinanceState
    | keyof PurchasingState
    | keyof TreasuryState
    | keyof InventoryState
    | keyof FuelState
    | keyof ReportingState | keyof SupportState | keyof AdministrationState
  >,
  Check
> = {
  revision: num,
  routeOrders: optional(v=>Array.isArray(v)&&v.length<=20000),
  pendingSync: num,
  acceptedIds: list(str),
  communities: list(object({ id: str, name: str, origin })),
  areas: list(object({ id: str, name: str, communityId: str, origin })),
  areaConfigs: list(
    object({
      id: str,
      areaId: str,
      effectiveFrom: str,
      coverage: one("Active", "Paused", "Unresolved"),
      weekdays: list((v) => num(v) && Number(v) <= 6),
      start: str,
      end: str,
      limits,
      restrictions: str,
      reason: str,
    }),
  ),
  dayConfigs: list(
    object({
      id: str,
      areaId: str,
      date: str,
      mode: one("Open", "Closed", "Special date"),
      start: str,
      end: str,
      limits,
      reason: str,
    }),
  ),
  customers: list(object({ id: str, areaId: str, name: str, location })),
  bookings: list(
    object({
      id: str,
      areaId: str,
      customerId: str,
      location,
      date: str,
      window: str,
      configuration: str,
      pricingReference: optional(str),
      planDefinitionId: optional(str),
      serviceDefinitionIds: optional(list(str)),
      addressId: optional(str),
      subscriptionId: optional(str),
      entitlementId: optional(str),
      arrangement: one("Pay as you go", "Monthly included"),
      booking: one("Confirmed", "Needs resolution"),
      charges: list(object({ label: str, pesewas: num })),
      capacityValid: bool,
      scheduleValid: bool,
      coverageVerified: bool,
      media: str,
      washing: nullable(
        object({ binId: str, state: str, originalReturn: str, temporary: str }),
      ),
    }),
  ),
  payments: list(
    object({
      id: str,
      bookingId: optional(str),
      periodId: optional(str),
      subscriptionId: optional(str),
      status: one("Verified", "Pending", "Unpaid"),
      amountPesewas: nullable(num),
      matchedReceipt: bool,
    }),
  ),
  drivers: list(
    object({ id: str, name: str, authorised: bool, available: bool }),
  ),
  vehicles: list(
    object({
      id: str,
      registration: str,
      name: str,
      companyOwned: bool,
      available: bool,
    }),
  ),
  assignments: list(
    object({
      id: str,
      bookingIds: list(str),
      driverId: str,
      vehicleId: str,
      date: str,
      start: num,
      end: num,
      routeId: str,
    }),
  ),
  progress: list(
    object({ bookingId: str, state: collection, phase, note: str }),
  ),
  bins: list(
    object({
      id: str,
      customerId: str,
      bookingId: optional(str),
      sourceId: str,
      binId: str,
      originalTaken: bool,
      washing: one("Requested", "Bin taken", "Washing", "Washed"),
      originalReturned: bool,
      temporaryId: optional(str),
      temporaryRetrieved: bool,
      includedRubbishHandled: bool,
      due: str,
      returnDate: optional(str),
      returnWindow: optional(str),
      owner: str,
      nextAction: str,
    }),
  ),
  tasks: list(
    object({
      id: str,
      customerId: str,
      type: one("Bin delivery", "Original returned"),
      binId: str,
      date: str,
      window: str,
      state: one("Planned", "Completed"),
      owner: str,
    }),
  ),
  investigations: list(
    object({
      issueId: str,
      owner: str,
      nextAction: str,
      note: str,
      reviewedAt: str,
    }),
  ),
  attempts: list(
    object({
      id: str,
      bookingIds: list(str),
      driverId: str,
      vehicleId: str,
      outcome: one("Accepted", "Rejected", "Failed"),
      message: str,
      time: str,
    }),
  ),
  activity: list(
    object({
      id: str,
      time: str,
      actor: str,
      bookingIds: list(str),
      sourceId: str,
      event: str,
    }),
  ),
  handovers: list(
    object({
      id: str,
      date: str,
      note: str,
      actor: str,
      time: str,
      snapshot: object({
        scheduled: num,
        completed: num,
        unfinished: num,
        returns: num,
        temporary: num,
        issues: num,
        pendingSync: num,
      }),
    }),
  ),
  compatibility: list(
    object({ bookingId: str, vehicleId: str, configuration: str }),
  ),
};
function validBase(value: unknown): value is BusinessState {
  if (!object(fields)(value)) return false;
  const s = value as BusinessState;
  const unique = (ids: readonly string[]) => new Set(ids).size === ids.length;
  for (const records of [
    s.communities,
    s.areas,
    s.customers,
    s.bookings,
    s.drivers,
    s.vehicles,
    s.payments,
    s.assignments,
    s.bins,
    s.tasks,
    s.areaConfigs,
    s.dayConfigs,
    s.handovers,
    s.activity,
  ])
    if (!unique(records.map((x) => x.id)) || records.some((x) => !x.id))
      return false;
  const has = (records: readonly { id: string }[], id: string) =>
    records.some((x) => x.id === id);
  return (
    s.communities.length > 0 &&
    s.areas.length > 0 &&
    unique(s.acceptedIds) &&
    [...s.areaConfigs, ...s.dayConfigs].every(
      (c) =>
        Number.isFinite(timeMinutes(c.start)) &&
        timeMinutes(c.end) > timeMinutes(c.start),
    ) &&
    s.areaConfigs.every(
      (c) => validDate(c.effectiveFrom) && unique(c.weekdays.map(String)),
    ) &&
    s.dayConfigs.every((c) => validDate(c.date)) &&
    s.bookings.every((b) => validDate(b.date)) &&
    s.areas.every((a) => has(s.communities, a.communityId)) &&
    s.customers.every((c) => has(s.areas, c.areaId)) &&
    s.bookings.every(
      (b) => has(s.customers, b.customerId) && has(s.areas, b.areaId),
    ) &&
    [...s.areaConfigs, ...s.dayConfigs].every((c) => has(s.areas, c.areaId)) &&
    s.payments.every((p) =>
      p.bookingId
        ? has(s.bookings, p.bookingId)
        : !!p.periodId !== !!p.subscriptionId,
    ) &&
    unique(s.progress.map((p) => p.bookingId)) &&
    s.progress.length === s.bookings.length &&
    s.progress.every((p) => has(s.bookings, p.bookingId)) &&
    s.assignments.every(
      (a) =>
        a.bookingIds.length > 0 &&
        a.bookingIds.every((id) => has(s.bookings, id)) &&
        has(s.drivers, a.driverId) &&
        has(s.vehicles, a.vehicleId) &&
        a.end > a.start,
    ) &&
    s.bins.every(
      (b) =>
        has(s.customers, b.customerId) &&
        (!b.bookingId || has(s.bookings, b.bookingId)),
    ) &&
    s.tasks.every((t) => has(s.customers, t.customerId)) &&
    s.compatibility.every(
      (c) => has(s.bookings, c.bookingId) && has(s.vehicles, c.vehicleId),
    )
  );
}
const commerceFields: Record<keyof CommerceState, Check> = {
  catalogue: list(
    object({
      id: str,
      code: str,
      name: str,
      description: str,
      kind: one("Service", "Bin", "Waste", "Vehicle"),
      status: one("Configured sample", "Draft"),
      availability: one("Available", "Unavailable"),
      eligibility: one("Sample supported", "Unresolved", "Unsupported"),
      sourceId: nullable(str),
      image: nullable(str),
    }),
  ),
  plans: list(
    object({
      id: str,
      name: str,
      type: one("Pay as you go", "Monthly", "Weekly", "Future proposal"),
      description: str,
      services: list(str),
      collections: nullable(num),
      pricingVersionId: str,
      areaId: str,
      weekday: nullable((v) => num(v) && Number(v) <= 6),
      status: one("Configured sample", "Policy incomplete", "Draft"),
      effectiveFrom: nullable(str),
      sourceId: nullable(str),
    }),
  ),
  pricingVersions: list(
    object({
      id: str,
      name: str,
      status: one("Current sample", "Historical", "Draft", "Proposed"),
      effectiveFrom: str,
      effectiveTo: nullable(str),
      areaId: str,
      currency: one("GHS"),
      sourceId: nullable(str),
      reason: str,
      author: str,
      rules: list(
        object({
          id: str,
          component: one(
            "collection",
            "washing",
            "temporary",
            "special",
            "loose",
            "garden",
            "bulky",
            "long",
            "vehicle",
          ),
          size: one("Small", "Medium", "Large", "Any"),
          amountPesewas: nullable(num),
          enabled: bool,
          serviceId: str,
        }),
      ),
      eligibility: object({
        binsEach: num,
        looseItems: num,
        longestCm: num,
        longThresholdCm: num,
        wasteIds: list(str),
        vehicles: list(
          object({ id: str, scoreLimit: num, wasteIds: list(str) }),
        ),
      }),
    }),
  ),
};
function validCommerceBase(value: unknown): value is BusinessState {
  if (!validBase(value) || !object(commerceFields)(value)) return false;
  const s = value,
    has = (records: readonly { id: string }[], id: string) =>
      records.some((r) => r.id === id);
  for (const records of [s.catalogue, s.plans, s.pricingVersions])
    if (
      new Set(records.map((r) => r.id)).size !== records.length ||
      records.some((r) => !r.id)
    )
      return false;
  return (
    s.catalogue.every((c) => !c.sourceId || has(s.catalogue, c.sourceId)) &&
    s.bookings.every(
      (b) =>
        (!b.pricingReference || has(s.pricingVersions, b.pricingReference)) &&
        (!b.planDefinitionId || has(s.plans, b.planDefinitionId)) &&
        (!b.serviceDefinitionIds ||
          b.serviceDefinitionIds.every((id) => has(s.catalogue, id))),
    ) &&
    s.plans.every(
      (p) =>
        (p.type === "Monthly" ? p.collections === 4 : p.collections === null) &&
        has(s.pricingVersions, p.pricingVersionId) &&
        has(s.areas, p.areaId) &&
        p.services.every((id) => has(s.catalogue, id)) &&
        (!p.sourceId || has(s.plans, p.sourceId)) &&
        (!p.effectiveFrom || validDate(p.effectiveFrom)),
    ) &&
    s.pricingVersions.every(
      (v) =>
        validDate(v.effectiveFrom) &&
        (!v.effectiveTo ||
          (validDate(v.effectiveTo) && v.effectiveTo >= v.effectiveFrom)) &&
        has(s.areas, v.areaId) &&
        v.rules.every((r) => has(s.catalogue, r.serviceId)) &&
        (!v.sourceId || has(s.pricingVersions, v.sourceId)) &&
        v.eligibility.wasteIds.every((id) => has(s.catalogue, id)) &&
        v.eligibility.vehicles.every(
          (c) =>
            has(s.catalogue, c.id) &&
            c.wasteIds.every((id) => has(s.catalogue, id)),
        ),
    )
  );
}
const terms = object({
  planDefinitionId: str,
  planName: str,
  planType: str,
  collections: nullable(num),
  pricingReference: nullable(str),
  amountPesewas: nullable(num),
  weekday: nullable(num),
  services: list(str),
});
const peopleFields: Record<keyof PeopleState, Check> = {
  addresses: list(
    object({ id: str, customerId: str, label: str, areaId: str, location }),
  ),
  persons: list(object({ id: str, name: str, email: str })),
  employees: list(
    object({
      id: str,
      personId: str,
      status: one("Active sample", "Inactive sample", "Left sample"),
      payrollReference: nullable(str),
    }),
  ),
  subscriptions: list(
    object({
      id: str,
      customerId: str,
      addressId: str,
      planDefinitionId: str,
      status: one(
        "Active sample",
        "Coverage context",
        "Draft",
        "Expired sample",
      ),
      terms,
      note: str,
    }),
  ),
  periods: list(
    object({
      id: str,
      subscriptionId: str,
      label: str,
      coverage: one("Verified fixture", "Imported verified coverage"),
      paymentId: nullable(str),
      terms,
    }),
  ),
  entitlements: list(
    object({
      id: str,
      periodId: str,
      slot: num,
      date: nullable(str),
      bookingId: nullable(str),
      allocation: one("Reserved", "Available", "Unresolved"),
    }),
  ),
  entitlementEvents: list(
    object({
      id: str,
      entitlementId: str,
      bookingId: str,
      type: one("Collection fulfilled"),
      time: str,
      source: str,
    }),
  ),
  custodyEvents: list(
    object({
      id: str,
      obligationId: str,
      binId: str,
      stage: one("Original returned", "Temporary retrieved"),
      time: str,
      actor: str,
      note: str,
    }),
  ),
  driverPeriods: list(
    object({
      id: str,
      driverId: str,
      date: str,
      start: num,
      end: num,
      available: bool,
      reason: str,
    }),
  ),
  subscriptionProposals: list(
    object({
      id: str,
      subscriptionId: str,
      note: str,
      requestedCollections: nullable(num),
      time: str,
    }),
  ),
};
function validPeopleBusiness(value: unknown): value is BusinessState {
  if (!validCommerceBase(value) || !object(peopleFields)(value)) return false;
  const s = value,
    has = (rows: readonly { id: string }[], id: string) =>
      rows.some((r) => r.id === id),
    unique = (ids: readonly string[]) => new Set(ids).size === ids.length;
  const knownTerms = (t: BusinessState["subscriptions"][number]["terms"]) =>
    has(s.plans, t.planDefinitionId) &&
    (!t.pricingReference || has(s.pricingVersions, t.pricingReference)) &&
    t.services.every((id) => has(s.catalogue, id)) &&
    (t.weekday === null || (t.weekday >= 0 && t.weekday <= 6)) &&
    (t.planType !== "Monthly" || t.collections === 4);
  for (const rows of Object.values(peopleFields).map(
    (_, i) => s[Object.keys(peopleFields)[i] as keyof PeopleState],
  ))
    if (!unique(rows.map((r) => r.id))) return false;
  if (
    !s.customers.every(
      (c) =>
        object({
          type: one("Household", "Business"),
          email: str,
          phone: str,
          status: one("Active sample", "Inactive sample"),
          primaryAddressId: str,
          notes: str,
        })(c) &&
        s.addresses.some(
          (a) => a.id === c.primaryAddressId && a.customerId === c.id,
        ),
    )
  )
    return false;
  if (
    !s.drivers.every(
      (d) =>
        object({ personId: str, employeeId: str, notes: str })(d) &&
        s.persons.some((p) => p.id === d.personId && p.name === d.name) &&
        s.employees.some(
          (e) => e.id === d.employeeId && e.personId === d.personId,
        ),
    ) ||
    !unique(s.drivers.map((d) => d.personId))
  )
    return false;
  return (
    s.addresses.every(
      (a) => has(s.customers, a.customerId) && has(s.areas, a.areaId),
    ) &&
    s.employees.every((e) => has(s.persons, e.personId)) &&
    s.bins.every(
      (b) =>
        (!b.areaId || has(s.areas, b.areaId)) &&
        (!b.addressId ||
          s.addresses.some(
            (a) => a.id === b.addressId && a.customerId === b.customerId,
          )) &&
        (!b.locationSnapshot || location(b.locationSnapshot)) &&
        (!b.assignedDriverId || has(s.drivers, b.assignedDriverId)),
    ) &&
    s.subscriptions.every(
      (r) =>
        has(s.customers, r.customerId) &&
        has(s.plans, r.planDefinitionId) &&
        r.terms.planDefinitionId === r.planDefinitionId &&
        knownTerms(r.terms) &&
        s.addresses.some(
          (a) => a.id === r.addressId && a.customerId === r.customerId,
        ) &&
        (r.terms.planType !== "Monthly" || r.terms.collections === 4),
    ) &&
    s.periods.every(
      (p) =>
        has(s.subscriptions, p.subscriptionId) &&
        knownTerms(p.terms) &&
        p.terms.planDefinitionId ===
          s.subscriptions.find((r) => r.id === p.subscriptionId)
            ?.planDefinitionId &&
        p.terms.collections === 4 &&
        s.entitlements.filter((e) => e.periodId === p.id).length === 4 &&
        unique(
          s.entitlements
            .filter((e) => e.periodId === p.id)
            .map((e) => String(e.slot)),
        ) &&
        (!p.paymentId ||
          s.payments.some((x) => x.id === p.paymentId && x.periodId === p.id)),
    ) &&
    s.entitlements.every(
      (e) =>
        has(s.periods, e.periodId) &&
        Number.isInteger(e.slot) &&
        e.slot >= 1 &&
        e.slot <= 4 &&
        (!e.date || validDate(e.date)) &&
        (!e.bookingId ||
          s.bookings.some(
            (b) =>
              b.id === e.bookingId &&
              b.entitlementId === e.id &&
              b.subscriptionId ===
                s.periods.find((p) => p.id === e.periodId)?.subscriptionId &&
              b.date === e.date &&
              b.coverageVerified &&
              b.charges.length === 0,
          )),
    ) &&
    unique(
      s.entitlements.filter((e) => !!e.bookingId).map((e) => e.bookingId!),
    ) &&
    unique(s.entitlementEvents.map((e) => e.entitlementId)) &&
    s.entitlementEvents.every(
      (x) =>
        s.entitlements.some(
          (e) => e.id === x.entitlementId && e.bookingId === x.bookingId,
        ) &&
        s.progress.some(
          (p) => p.bookingId === x.bookingId && p.state === "Completed",
        ),
    ) &&
    s.bookings.every(
      (b) =>
        (!b.coverageVerified || (!!b.entitlementId && !!b.subscriptionId)) &&
        (!b.addressId ||
          s.addresses.some(
            (a) => a.id === b.addressId && a.customerId === b.customerId,
          )) &&
        (!b.subscriptionId ||
          s.subscriptions.some(
            (x) => x.id === b.subscriptionId && x.customerId === b.customerId,
          )) &&
        (!b.entitlementId ||
          s.entitlements.some(
            (e) => e.id === b.entitlementId && e.bookingId === b.id,
          )),
    ) &&
    s.payments.every(
      (p) =>
        [p.bookingId, p.periodId, p.subscriptionId].filter(Boolean).length ===
          1 &&
        (!p.periodId || has(s.periods, p.periodId)) &&
        (!p.subscriptionId || has(s.subscriptions, p.subscriptionId)),
    ) &&
    unique(s.custodyEvents.map((e) => `${e.obligationId}:${e.stage}`)) &&
    s.custodyEvents.every((e) =>
      s.bins.some(
        (b) =>
          b.id === e.obligationId &&
          (e.stage === "Original returned"
            ? b.originalReturned && b.binId === e.binId
            : b.temporaryRetrieved && b.temporaryId === e.binId),
      ),
    ) &&
    s.driverPeriods.every(
      (p) =>
        has(s.drivers, p.driverId) &&
        validDate(p.date) &&
        p.end > p.start &&
        p.end <= 1440,
    ) &&
    s.subscriptionProposals.every((p) => has(s.subscriptions, p.subscriptionId))
  );
}
const workforceFields: Record<keyof WorkforceState, Check> = {
  payReferences: list(
    object({
      id: str,
      employeeId: str,
      period: str,
      status: one("Paid", "Part-paid", "Unpaid"),
      amountPesewas: one(null),
      source: str,
    }),
  ),
  maintenance: list(
    object({
      id: str,
      vehicleId: str,
      description: str,
      date: str,
      plannedDate: nullable(str),
      odometerKm: nullable(num),
      status: one("Open", "Completed"),
      completionDate: nullable(str),
      completionNote: nullable(str),
    }),
  ),
  vehicleRestrictions: list(
    object({
      id: str,
      vehicleId: str,
      date: nullable(str),
      start: num,
      end: num,
      status: one("Unavailable", "Under maintenance", "Out of service"),
      maintenanceId: nullable(str),
      active: bool,
      reason: str,
      previousStatus: one(
        "Available",
        "Unavailable",
        "Under maintenance",
        "Out of service",
        "Requires review",
        "Draft",
      ),
      previousAvailable: bool,
      endReason: nullable(str),
    }),
  ),
  fuelReferences: list(
    object({
      id: str,
      vehicleId: str,
      driverId: str,
      date: str,
      litresIssued: num,
      fuelType: one(null),
      consumedLitres: one(null),
      costPesewas: one(null),
      stockBalanceLitres: one(null),
      source: str,
    }),
  ),
};
function validWorkforceBusiness(value: unknown): value is BusinessState {
  if (!validPeopleBusiness(value) || !object(workforceFields)(value))
    return false;
  const s = value;
  const unique = (ids: readonly string[]) => new Set(ids).size === ids.length,
    has = (rows: readonly { id: string }[], id: string) =>
      rows.some((r) => r.id === id);
  for (const key of Object.keys(workforceFields) as (keyof WorkforceState)[])
    if (!unique(s[key].map((r) => r.id)) || s[key].some((r) => !r.id))
      return false;
  return (
    unique(s.employees.map((e) => e.personId)) &&
    unique(s.persons.map((p) => p.email.toLowerCase())) &&
    unique(
      s.vehicles.map((v) => v.registration.replace(/[\s-]/g, "").toUpperCase()),
    ) &&
    s.employees.every(
      (e) =>
        object({
          jobTitle: str,
          department: str,
          phone: str,
          workLocation: str,
          startDate: nullable(str),
          notes: str,
        })(e) &&
        (!e.startDate || validDate(e.startDate)),
    ) &&
    s.vehicles.every(
      (v) =>
        object({
          category: nullable(str),
          status: one(
            "Available",
            "Unavailable",
            "Under maintenance",
            "Out of service",
            "Requires review",
            "Draft",
          ),
          odometerKm: nullable(num),
          notes: str,
          fuelType: nullable(one("Diesel", "Petrol")),
          fuelVerified: bool,
        })(v) &&
        (!v.fuelVerified || !!v.fuelType) &&
        (!v.available || v.status === "Available"),
    ) &&
    s.payReferences.every((p) => has(s.employees, p.employeeId)) &&
    s.maintenance.every(
      (m) =>
        has(s.vehicles, m.vehicleId) &&
        validDate(m.date) &&
        (!m.plannedDate || validDate(m.plannedDate)) &&
        (m.status === "Completed"
          ? !!m.completionDate &&
            validDate(m.completionDate) &&
            m.completionDate >= m.date &&
            !!m.completionNote
          : m.completionDate === null && m.completionNote === null),
    ) &&
    s.vehicleRestrictions.every(
      (r) =>
        has(s.vehicles, r.vehicleId) &&
        (!r.date || validDate(r.date)) &&
        r.end > r.start &&
        r.end <= 1440 &&
        (!r.maintenanceId ||
          s.maintenance.some(
            (m) => m.id === r.maintenanceId && m.vehicleId === r.vehicleId,
          )) &&
        (r.active ? r.endReason === null : !!r.endReason),
    ) &&
    s.fuelReferences.every(
      (f) =>
        has(s.vehicles, f.vehicleId) &&
        has(s.drivers, f.driverId) &&
        validDate(f.date),
    )
  );
}
const position = object({
  carrierVehicleId: optional(nullable(str)),
  place: one("Depot", "Customer", "Driver", "Unknown"),
  holderId: nullable(str),
  customerId: nullable(str),
  obligationId: nullable(str),
  stage: one(
    "Available",
    "Reserved",
    "With customer",
    "Taken",
    "Awaiting wash",
    "Washing",
    "Washed",
    "Ready",
    "Released",
    "Returned",
    "Retrieved",
    "Blocked",
    "Missing",
  ),
  condition: one("Serviceable", "Damaged", "Quarantined", "Unknown"),
  rubbishHandled: bool,
});
const physicalFields: Record<keyof PhysicalState, Check> = {
  physicalBins: list(
    object({
      id: str,
      size: one("Small", "Medium", "Large"),
      purpose: one("Original", "Temporary"),
      companyOwned: one(true),
      category: str,
      notes: str,
    }),
  ),
  binMovements: list(
    object({
      id: str,
      binId: str,
      kind: one(
        "Imported baseline",
        "Registered",
        "Reserved",
        "Original taken",
        "Depot intake",
        "Washing started",
        "Washing completed",
        "Inspection accepted",
        "Depot released",
        "Original handed back",
        "Temporary collected",
        "Included rubbish handled",
        "Temporary depot intake",
        "Condition observed",
      ),
      time: str,
      actor: str,
      note: str,
      after: position,
    }),
  ),
  binAttempts: list(
    object({
      id: str,
      binId: str,
      obligationId: nullable(str),
      outcome: one("Failed", "Pending"),
      note: str,
      time: str,
      actor: str,
      resolved: bool,
      resolution: nullable(str),
    }),
  ),
  returnPlans: list(
    object({
      id: str,
      obligationId: str,
      date: str,
      start: num,
      end: num,
      driverId: nullable(str),
      vehicleId: nullable(str),
      status: one("Imported appointment", "Proposal", "Confirmed sample"),
      reason: str,
    }),
  ),
};
function validPhysicalBusiness(value: unknown): value is BusinessState {
  if (!validWorkforceBusiness(value) || !object(physicalFields)(value))
    return false;
  const s = value,
    has = (rows: readonly { id: string }[], id: string) =>
      rows.some((x) => x.id === id),
    unique = (ids: readonly string[]) => new Set(ids).size === ids.length;
  for (const k of Object.keys(physicalFields) as (keyof PhysicalState)[])
    if (!unique(s[k].map((x) => x.id))) return false;
  if (
    !s.binMovements.every(
      (e) =>
        has(s.physicalBins, e.binId) &&
        (!e.after.customerId || has(s.customers, e.after.customerId)) &&
        (!e.after.obligationId || has(s.bins, e.after.obligationId)) &&
        (!e.after.carrierVehicleId ||
          has(s.vehicles, e.after.carrierVehicleId)) &&
        (e.after.place !== "Customer" ||
          e.after.holderId === e.after.customerId) &&
        (!e.after.holderId ||
          (e.after.place === "Customer" &&
            has(s.customers, e.after.holderId)) ||
          (e.after.place === "Driver" && has(s.drivers, e.after.holderId))) &&
        (e.after.place !== "Depot" ||
          (!e.after.holderId && !e.after.carrierVehicleId)) &&
        (!e.after.obligationId ||
          s.bins.some(
            (b) =>
              b.id === e.after.obligationId &&
              (e.binId === b.binId || e.binId === b.temporaryId) &&
              (!e.after.customerId || e.after.customerId === b.customerId),
          )),
    ) ||
    !s.binAttempts.every(
      (a) =>
        has(s.physicalBins, a.binId) &&
        (!a.obligationId || has(s.bins, a.obligationId)),
    ) ||
    !s.returnPlans.every(
      (p) =>
        has(s.bins, p.obligationId) &&
        validDate(p.date) &&
        Number.isInteger(p.start) &&
        Number.isInteger(p.end) &&
        p.start >= 0 &&
        p.end > p.start &&
        p.end <= 1440 &&
        (!p.driverId || has(s.drivers, p.driverId)) &&
        (!p.vehicleId || has(s.vehicles, p.vehicleId)),
    ) ||
    !validPhysicalHistory(s)
  )
    return false;
  const projected = syncBinObligations(s);
  if (
    !s.bins.every((b) => {
      const p = activeReturnPlan(s, b.id);
      return (
        !p ||
        (b.returnDate === p.date &&
          b.returnWindow === `${clock(p.start)}–${clock(p.end)}` &&
          (b.assignedDriverId ?? null) === p.driverId)
      );
    })
  )
    return false;
  if (
    !s.bins.every(
      (b) =>
        has(s.physicalBins, b.binId) &&
        (!b.temporaryId || has(s.physicalBins, b.temporaryId)) &&
        s.binMovements.some(
          (e) => e.binId === b.binId && e.after.obligationId === b.id,
        ),
    )
  )
    return false;
  return s.bins.every((b, i) =>
    [
      "originalTaken",
      "washing",
      "originalReturned",
      "temporaryRetrieved",
      "includedRubbishHandled",
    ].every(
      (k) => b[k as keyof typeof b] === projected.bins[i][k as keyof typeof b],
    ),
  );
}
const financeFields: Record<keyof FinanceState, Check> = {
  financialPayments: list(
    object({
      id: str,
      commercialId: str,
      customerId: str,
      legacyPaymentId: nullable(str),
      bookingId: nullable(str),
      periodId: nullable(str),
      subscriptionId: nullable(str),
      studyRef: nullable(str),
      scope: one("Operational source", "B07 financial study"),
      provider: str,
      providerRef: nullable(str),
      method: str,
      currency: one("GHS"),
      time: str,
      initialState: one(
        "Initiated",
        "Pending verification",
        "Failed",
        "Verification unresolved",
      ),
      receiptEvidence: bool,
      snapshot: object({
        amountPesewas: nullable(num),
        charges: list(object({ label: str, pesewas: num })),
        pricingReference: str,
      }),
    }),
  ),
  paymentEvidence: list(
    object({
      id: str,
      paymentId: str,
      commercialId: str,
      provider: str,
      providerRef: nullable(str),
      currency: str,
      amountPesewas: nullable(num),
      result: one("Verified sample", "Redirect", "Pending", "Failed"),
      time: str,
      source: one(
        "Imported accepted source",
        "Synthetic verification fixture",
        "Frontend observation",
      ),
    }),
  ),
  refundRequests: list(
    object({
      id: str,
      paymentId: str,
      customerId: str,
      intentKey: str,
      requestedPesewas: num,
      serviceLine: str,
      reason: str,
    }),
  ),
  refundAuthorities: list(
    object({
      id: str,
      refundId: str,
      paymentId: str,
      maximumPesewas: num,
      serviceLine: str,
      source: str,
    }),
  ),
  refundEvidence: list(
    object({
      id: str,
      refundId: str,
      paymentId: str,
      amountPesewas: num,
      currency: str,
      source: one("Synthetic confirmation fixture"),
    }),
  ),
  settlements: list(
    object({
      id: str,
      provider: str,
      providerRef: str,
      destination: str,
      date: str,
      scope: str,
    }),
  ),
  settlementItems: list(
    object({
      id: str,
      settlementId: str,
      paymentId: str,
      grossPesewas: num,
      feePesewas: nullable(num),
      refundDeductedPesewas: num,
    }),
  ),
  statementEvidence: list(
    object({
      id: str,
      provider: str,
      providerRef: str,
      destination: str,
      currency: str,
      amountPesewas: num,
      eligibleSettlementIds: list(str),
      source: str,
    }),
  ),
  financialEvents: list(
    object({
      id: str,
      kind: one(
        "Imported verification",
        "Payment verified",
        "Evidence observed",
        "Refund requested",
        "Refund approved",
        "Refund processing",
        "Refund failed",
        "Refund uncertain",
        "Refund confirmed",
        "Settlement matched",
        "Investigation",
      ),
      sourceId: str,
      evidenceId: nullable(str),
      amountPesewas: nullable(num),
      authorityId: nullable(str),
      allocations: list(object({ statementId: str, pesewas: num })),
      time: str,
      actor: str,
      note: str,
    }),
  ),
};
function validFinancialBusiness(
  value: unknown,
): value is Omit<
  BusinessState,
  | keyof PurchasingState
  | keyof TreasuryState
  | keyof InventoryState
  | keyof FuelState
  | keyof ReportingState | keyof SupportState | keyof AdministrationState
> {
  return (
    validPhysicalBusiness(value) &&
    object(financeFields)(value) &&
    validFinanceHistory(value as BusinessState)
  );
}
function validPurchasingBusiness(
  value: unknown,
): value is Omit<
  BusinessState,
  | keyof TreasuryState
  | keyof InventoryState
  | keyof FuelState
  | keyof ReportingState | keyof SupportState | keyof AdministrationState
> {
  return (
    validFinancialBusiness(value) &&
    validPurchasingHistory(value as BusinessState)
  );
}
function validTreasuryBusiness(
  value: unknown,
): value is Omit<
  BusinessState,
  keyof InventoryState | keyof FuelState | keyof ReportingState | keyof SupportState | keyof AdministrationState
> {
  return (
    validPurchasingBusiness(value) &&
    validTreasuryHistory(value as BusinessState)
  );
}
function validInventoryBusiness(
  value: unknown,
): value is Omit<BusinessState, keyof FuelState | keyof ReportingState | keyof SupportState | keyof AdministrationState> {
  return (
    validTreasuryBusiness(value) &&
    validInventoryHistory(value as BusinessState)
  );
}
function validFuelBusiness(
  value: unknown,
): value is Omit<BusinessState, keyof ReportingState | keyof SupportState | keyof AdministrationState> {
  return (
    validInventoryBusiness(value) && validFuelHistory(value as BusinessState)
  );
}
function validReportingBusiness(value: unknown): value is Omit<BusinessState, keyof SupportState | keyof AdministrationState> {
  return (
    validFuelBusiness(value) && validReportingHistory(value as BusinessState)
  );
}
export const encodeDemo = (business: BusinessState) =>
  JSON.stringify({ version: 14, dataset: "dumpiit-synthetic-demo", business });
function decodeThroughInventory(
  raw: string,
): Omit<BusinessState, keyof FuelState | keyof ReportingState | keyof SupportState | keyof AdministrationState> {
  if (raw.length > 8_000_000)
    throw new Error("Stored demo exceeds the supported size.");
  const data = JSON.parse(raw) as {
    version?: unknown;
    dataset?: unknown;
    business?: unknown;
  };
  if (
    !data ||
    ![1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].includes(Number(data.version)) ||
    typeof data.version !== "number" ||
    data.dataset !== "dumpiit-synthetic-demo"
  )
    throw new Error("Stored demo version is incompatible.");
  if (
    data.version! < 6 &&
    data.business &&
    financeKeys.some((k) => k in (data.business as object))
  )
    throw new Error(
      "Legacy finance data contains unexpected records; original retained.",
    );
  if (
    data.version! < 7 &&
    data.business &&
    purchasingKeys.some((k) => k in (data.business as object))
  )
    throw new Error(
      "Legacy purchasing records cannot be safely imported; originals retained.",
    );
  if (
    data.version! < 8 &&
    data.business &&
    treasuryKeys.some((k) => k in (data.business as object))
  )
    throw new Error(
      "Legacy treasury records are unexpected; originals retained.",
    );
  if (
    data.version! < 9 &&
    data.business &&
    inventoryKeys.some((k) => k in (data.business as object))
  )
    throw new Error(
      "Legacy inventory records are unexpected; originals retained.",
    );
  if (
    data.version! < 10 &&
    data.business &&
    fuelKeys.some((k) => k in (data.business as object))
  )
    throw new Error("Legacy fuel records are unexpected; originals retained.");
  if (
    data.version! < 11 &&
    data.business &&
    reportingKeys.some((k) => k in (data.business as object))
  )
    throw new Error("Unexpected legacy reporting records; originals retained.");
  if (data.version! < 12 && data.business && supportKeys.some(k => k in (data.business as object))) throw new Error("Unexpected legacy support records; originals retained.");
  if(data.version! < 13 && data.business && administrationKeys.some(k=>k in (data.business as object)))throw new Error('Unexpected legacy administration records; original retained.');
  if (data.version === 1) {
    if (
      !validBase(data.business) ||
      [
        "catalogue",
        "plans",
        "pricingVersions",
        ...Object.keys(peopleFields),
        ...Object.keys(workforceFields),
        ...Object.keys(physicalFields),
      ].some((key) => key in (data.business as object))
    )
      throw new Error(
        "Legacy demo records are corrupted or contain unexpected pricing data; retained for recovery.",
      );
    const old = data.business;
    // Add configuration only. Do not recalculate accepted prices or rebuild operational records.
    const business = {
      ...old,
      ...seedCommerce(),
      bookings: old.bookings.map((b) => ({
        ...b,
        ...historicalDefinitionRefs(b),
      })),
    };
    if (!validCommerceBase(business))
      throw new Error(
        "Legacy demo migration could not be validated; original data retained.",
      );
    const upgraded = extendFinanceState(
      extendPhysicalState(extendWorkforceState(extendPeopleState(business))),
    );
    if (!validFinancialBusiness(upgraded))
      throw new Error(
        "Legacy relationship migration failed; original data retained.",
      );
    return extendInventoryState(
      extendTreasuryState(extendPurchasingState(upgraded)),
    );
  }
  if (data.version === 2) {
    if (
      !validCommerceBase(data.business) ||
      Object.keys(peopleFields).some((k) => k in (data.business as object)) ||
      Object.keys(workforceFields).some(
        (k) => k in (data.business as object),
      ) ||
      Object.keys(physicalFields).some((k) => k in (data.business as object)) ||
      data.business.payments.some((p) => !p.bookingId)
    )
      throw new Error(
        "Version-2 demo relationships cannot be migrated safely; original data retained.",
      );
    const upgraded = extendFinanceState(
      extendPhysicalState(
        extendWorkforceState(extendPeopleState(data.business)),
      ),
    );
    if (!validFinancialBusiness(upgraded))
      throw new Error("Relationship migration failed; original data retained.");
    return extendInventoryState(
      extendTreasuryState(extendPurchasingState(upgraded)),
    );
  }
  if (data.version === 3) {
    if (
      !validPeopleBusiness(data.business) ||
      Object.keys(workforceFields).some(
        (k) => k in (data.business as object),
      ) ||
      Object.keys(physicalFields).some((k) => k in (data.business as object)) ||
      data.business.employees.some((e) => "jobTitle" in e)
    )
      throw new Error(
        "Version-3 workforce data cannot be migrated safely; original retained.",
      );
    const upgraded = extendFinanceState(
      extendPhysicalState(extendWorkforceState(data.business)),
    );
    if (!validFinancialBusiness(upgraded))
      throw new Error("Workforce migration failed; original retained.");
    return extendInventoryState(
      extendTreasuryState(extendPurchasingState(upgraded)),
    );
  }
  if (data.version === 4) {
    if (
      !validWorkforceBusiness(data.business) ||
      Object.keys(physicalFields).some((k) => k in (data.business as object))
    )
      throw new Error(
        "Schema4 physical custody cannot be migrated safely; original retained.",
      );
    const upgraded = extendFinanceState(extendPhysicalState(data.business));
    if (!validFinancialBusiness(upgraded))
      throw new Error("Physical custody migration failed; original retained.");
    return extendInventoryState(
      extendTreasuryState(extendPurchasingState(upgraded)),
    );
  }
  if (data.version === 5) {
    if (!validPhysicalBusiness(data.business))
      throw new Error("Schema5 records are corrupted; retained for recovery.");
    const upgraded = extendFinanceState(data.business);
    if (!validFinancialBusiness(upgraded))
      throw new Error("Financial migration failed; original retained.");
    return extendInventoryState(
      extendTreasuryState(extendPurchasingState(upgraded)),
    );
  }
  if (data.version === 6) {
    if (!validFinancialBusiness(data.business))
      throw new Error(
        "Schema6 financial records are corrupted; original retained.",
      );
    const upgraded = extendPurchasingState(data.business);
    if (!validPurchasingBusiness(upgraded))
      throw new Error("Purchasing migration failed; original retained.");
    return extendInventoryState(extendTreasuryState(upgraded));
  }
  if (data.version === 7) {
    if (!validPurchasingBusiness(data.business))
      throw new Error(
        "Schema7 purchasing records are corrupted; originals retained.",
      );
    const upgraded = extendTreasuryState(data.business);
    if (!validTreasuryBusiness(upgraded))
      throw new Error("Treasury migration failed; original retained.");
    return extendInventoryState(upgraded);
  }
  if (data.version === 8) {
    if (!validTreasuryBusiness(data.business))
      throw new Error(
        "Schema8 treasury records are corrupted; originals retained.",
      );
    const upgraded = extendInventoryState(data.business);
    if (!validInventoryBusiness(upgraded))
      throw new Error("Inventory migration failed; originals retained.");
    return upgraded;
  }
  if (!validInventoryBusiness(data.business))
    throw new Error("Stored demo records are corrupted or inconsistent.");
  return data.business;
}

function decodeThroughFuel(
  raw: string,
): Omit<BusinessState, keyof ReportingState | keyof SupportState | keyof AdministrationState> {
  const previous = decodeThroughInventory(raw);
  const full =
    "fuelBase" in previous
      ? (previous as Omit<BusinessState, keyof ReportingState | keyof SupportState | keyof AdministrationState>)
      : extendFuelState(previous);
  if (!validFuelBusiness(full))
    throw new Error("Fuel migration/history is corrupted; originals retained.");
  return full;
}

function decodeThroughReporting(raw: string): Omit<BusinessState, keyof SupportState | keyof AdministrationState> {
  const previous = decodeThroughFuel(raw);
  const full =
    "reportingEvents" in previous
      ? (previous as Omit<BusinessState, keyof SupportState | keyof AdministrationState>)
      : extendReportingState(previous);
  if (!validReportingBusiness(full))
    throw new Error(
      "Reporting migration/history is corrupted; original data retained.",
    );
  return full;
}

function validSupportBusiness(value:unknown):value is Omit<BusinessState,keyof AdministrationState> {return validReportingBusiness(value)&&validSupportHistory(value as BusinessState);}
export function validBusiness(value: unknown): value is BusinessState { return validSupportBusiness(value) && validAdministrationHistory(value as BusinessState) && validRoutingHistory(value as BusinessState); }
export function decodeDemo(raw: string): BusinessState {
 const envelope=JSON.parse(raw);if(envelope.version>=13&&(!envelope.business||administrationKeys.some(k=>!(k in envelope.business))))throw new Error('Schema13 administration history is missing; original retained.');
 if(envelope.version===14&&!Array.isArray(envelope.business?.routeOrders))throw new Error('Schema14 route history is missing; original retained.');
 if(envelope.version<14&&(envelope.business?.routeOrders?.length||envelope.business?.assignments?.some((a:{previousAssignmentId?:string})=>a.previousAssignmentId)))throw new Error('Legacy version contains unexpected route/assignment revisions; original retained.');
 const previous=decodeThroughReporting(raw);const support='supportEvents'in previous?previous as Omit<BusinessState,keyof AdministrationState>:extendSupportState(previous);
 if(!validSupportBusiness(support))throw new Error('Support migration/history is corrupted; original retained.');
 const existing='administrationEvents'in support?support as BusinessState:extendAdministrationState(support);
 const full={...existing,routeOrders:existing.routeOrders??[]};
 if(!validBusiness(full))throw new Error('Administration migration/history is corrupted; original retained.');return full;
}
