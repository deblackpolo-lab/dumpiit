import {currentAssignments} from './routing';
import { validDate, timeMinutes } from "./areas";
import type { FinanceState } from "./finance";
import {
  binPosition,
  binView,
  applyBinChange,
  binProblems,
  type PhysicalState,
} from "./bins";
import {
  defaultEmployment,
  type EmploymentFields,
  type WorkforceState,
} from "./workforce";
import type {
  BusinessState,
  Customer,
  Driver,
  BookingRecord,
  Location,
  Outcome,
  Vehicle,
} from "./index";

export interface CustomerFields {
  type: "Household" | "Business";
  email: string;
  phone: string;
  status: "Active sample" | "Inactive sample";
  primaryAddressId: string;
  notes: string;
}
export interface DriverFields {
  personId: string;
  employeeId: string;
  notes: string;
}
export interface ServiceAddress {
  id: string;
  customerId: string;
  label: string;
  areaId: string;
  location: Location;
}
export interface Person {
  id: string;
  name: string;
  email: string;
}
export interface EmployeeReference extends EmploymentFields {
  id: string;
  personId: string;
  status: "Active sample" | "Inactive sample" | "Left sample";
  payrollReference: string | null;
}
export interface AgreedTerms {
  planDefinitionId: string;
  planName: string;
  planType: string;
  collections: number | null;
  pricingReference: string | null;
  amountPesewas: number | null;
  weekday: number | null;
  services: readonly string[];
}
export interface Subscription {
  id: string;
  customerId: string;
  addressId: string;
  planDefinitionId: string;
  status: "Active sample" | "Coverage context" | "Draft" | "Expired sample";
  terms: AgreedTerms;
  note: string;
}
export interface EntitlementPeriod {
  id: string;
  subscriptionId: string;
  label: string;
  coverage: "Verified fixture" | "Imported verified coverage";
  paymentId: string | null;
  terms: AgreedTerms;
}
export interface Entitlement {
  id: string;
  periodId: string;
  slot: number;
  date: string | null;
  bookingId: string | null;
  allocation: "Reserved" | "Available" | "Unresolved";
}
export interface EntitlementEvent {
  id: string;
  entitlementId: string;
  bookingId: string;
  type: "Collection fulfilled";
  time: string;
  source: string;
}
export interface CustodyEvent {
  id: string;
  obligationId: string;
  binId: string;
  stage: "Original returned" | "Temporary retrieved";
  time: string;
  actor: string;
  note: string;
}
export interface DriverPeriod {
  id: string;
  driverId: string;
  date: string;
  start: number;
  end: number;
  available: boolean;
  reason: string;
}
export interface SubscriptionProposal {
  id: string;
  subscriptionId: string;
  note: string;
  requestedCollections: number | null;
  time: string;
}
export interface PeopleState {
  addresses: readonly ServiceAddress[];
  persons: readonly Person[];
  employees: readonly EmployeeReference[];
  subscriptions: readonly Subscription[];
  periods: readonly EntitlementPeriod[];
  entitlements: readonly Entitlement[];
  entitlementEvents: readonly EntitlementEvent[];
  custodyEvents: readonly CustodyEvent[];
  driverPeriods: readonly DriverPeriod[];
  subscriptionProposals: readonly SubscriptionProposal[];
}
export type PeopleIntermediate = Omit<
  BusinessState,
  | keyof WorkforceState
  | keyof PhysicalState
  | keyof import("./purchasing").PurchasingState
  | keyof import("./treasury").TreasuryState | keyof import("./inventory").InventoryState | keyof import("./fuel").FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState
  | keyof FinanceState
  | "vehicles"
> & {
  vehicles: readonly Pick<
    Vehicle,
    "id" | "registration" | "name" | "companyOwned" | "available"
  >[];
};
type Source = Omit<
  PeopleIntermediate,
  keyof PeopleState | "customers" | "drivers"
> & {
  customers: readonly Pick<Customer, "id" | "name" | "areaId" | "location">[];
  drivers: readonly Pick<Driver, "id" | "name" | "authorised" | "available">[];
};
export function extendPeopleState(old: Source): PeopleIntermediate {
  const customers: Customer[] = old.customers.map((c) => ({
    ...c,
    type: /Clinic|Stores/i.test(c.name) ? "Business" : "Household",
    email: c.name.toLowerCase().replace(/[^a-z]+/g, ".") + "@example.test",
    phone: "",
    status: "Active sample",
    primaryAddressId: `ADDR-${c.id}-01`,
    notes: "Synthetic account · identity verification simulated.",
  }));
  const addresses: ServiceAddress[] = customers.map((c) => ({
    id: c.primaryAddressId,
    customerId: c.id,
    label: "Primary service location",
    areaId: c.areaId,
    location: { ...c.location },
  }));
  const mensah = customers.find((c) => c.id === "CUS-MENSAH");
  if (mensah)
    addresses.push({
      id: "ADDR-CUS-MENSAH-02",
      customerId: mensah.id,
      label: "Second service site · B04 fixture",
      areaId: mensah.areaId,
      location: { ...mensah.location, address: "12 Market Lane" },
    });
  const persons: Person[] = old.drivers.map((d) => ({
    id: `PERSON-${d.id.replace("DRV-", "")}`,
    name: d.name,
    email: d.name.toLowerCase().replace(/[^a-z]+/g, ".") + "@example.test",
  }));
  const employees: EmployeeReference[] = old.drivers.map((d, i) => ({
    ...defaultEmployment(),
    id: `EMP-${d.id.replace("DRV-", "")}`,
    personId: persons[i].id,
    status: "Active sample",
    payrollReference: null,
  }));
  const drivers: Driver[] = old.drivers.map((d, i) => ({
    ...d,
    personId: persons[i].id,
    employeeId: employees[i].id,
    notes: "Company driver fixture; no production access grant.",
  }));
  const terms = (weekday: number | null): AgreedTerms => ({
    planDefinitionId: "PLAN-MONTHLY-01",
    planName: "Monthly · four collections",
    planType: "Monthly",
    collections: 4,
    pricingReference: null,
    amountPesewas: null,
    weekday,
    services: ["SVC-COLLECTION"],
  });
  const subscriptions: Subscription[] = [],
    periods: EntitlementPeriod[] = [],
    entitlements: Entitlement[] = [],
    entitlementEvents: EntitlementEvent[] = [];
  const bookings = [...old.bookings],
    progress = [...old.progress],
    payments = [...old.payments];
  const ama = customers.find((c) => c.id === "CUS-AMA"),
    template = old.bookings.find((b) => b.coverageVerified);
  if (ama && template) {
    const snapshot = terms(5),
      sub: Subscription = {
        id: "SUB-FEB-AMA",
        customerId: ama.id,
        addressId: ama.primaryAddressId,
        planDefinitionId: snapshot.planDefinitionId,
        status: "Active sample",
        terms: snapshot,
        note: "B04 four reviewed Friday dates, not an approved billing boundary.",
      };
    subscriptions.push(sub);
    periods.push({
      id: "PP-FEB-AMA",
      subscriptionId: sub.id,
      label:
        "Four reviewed February Friday service dates · not billing boundaries",
      coverage: "Verified fixture",
      paymentId: "PAY-SUB-AMA01",
      terms: snapshot,
    });
    payments.push(
      {
        id: "PAY-SUB-AMA01",
        periodId: "PP-FEB-AMA",
        status: "Verified",
        amountPesewas: null,
        matchedReceipt: false,
      },
      {
        id: "PAY-REN-AMA01",
        subscriptionId: sub.id,
        status: "Pending",
        amountPesewas: null,
        matchedReceipt: false,
      },
    );
    ["2027-02-05", "2027-02-12", "2027-02-19", "2027-02-26"].forEach(
      (date, i) => {
        const id = `ENT-AMA-${i + 1}`,
          bookingId = i < 3 ? `COL-SUB-AMA0${i + 1}` : null;
        entitlements.push({
          id,
          periodId: "PP-FEB-AMA",
          slot: i + 1,
          date,
          bookingId,
          allocation: i < 3 ? "Reserved" : "Available",
        });
        if (bookingId) {
          const b: BookingRecord = {
            ...template,
            id: bookingId,
            customerId: ama.id,
            addressId: ama.primaryAddressId,
            subscriptionId: sub.id,
            entitlementId: id,
            date,
            areaId: ama.areaId,
            location: { ...ama.location },
            window: "09:00–12:00",
            configuration: "1 medium · General waste",
            listSummary: "Monthly included",
            charges: [],
            washing: null,
            coverageVerified: true,
            capacityValid: true,
            scheduleValid: true,
            pricingReference: undefined,
            planDefinitionId: snapshot.planDefinitionId,
            serviceDefinitionIds: ["SVC-COLLECTION", "BIN-M"],
            media:
              i < 2
                ? "Collection completion recorded (mock)"
                : "No pickup media",
          };
          bookings.push(b);
          progress.push({
            bookingId,
            state: i < 2 ? "Completed" : "Not started",
            phase: i < 2 ? "Completed" : "Planned",
            note: "B04 historical/scheduled fixture",
          });
          if (i < 2)
            entitlementEvents.push({
              id: `SEED-FULFILLED-${id}`,
              entitlementId: id,
              bookingId,
              type: "Collection fulfilled",
              time: date,
              source:
                "B04 accepted completion fixture; credit disposition unresolved",
            });
        }
      },
    );
  }
  for (const source of old.bookings.filter((b) => b.coverageVerified)) {
    const c = customers.find((c) => c.id === source.customerId)!;
    const snapshot = terms(null),
      subId = `SUB-COVERAGE-${source.id}`,
      periodId = `PP-COVERAGE-${source.id}`;
    subscriptions.push({
      id: subId,
      customerId: c.id,
      addressId: c.primaryAddressId,
      planDefinitionId: snapshot.planDefinitionId,
      status: "Coverage context",
      terms: snapshot,
      note: "Imported verified covered booking. Period boundaries, other dates and amount are unresolved.",
    });
    periods.push({
      id: periodId,
      subscriptionId: subId,
      label: "Imported coverage context · remaining dates unresolved",
      coverage: "Imported verified coverage",
      paymentId: null,
      terms: snapshot,
    });
    for (let i = 0; i < 4; i++) {
      const id = `ENT-${source.id}-${i + 1}`;
      entitlements.push({
        id,
        periodId,
        slot: i + 1,
        date: i === 0 ? source.date : null,
        bookingId: i === 0 ? source.id : null,
        allocation: i === 0 ? "Reserved" : "Unresolved",
      });
      if (
        i === 0 &&
        old.progress.find((p) => p.bookingId === source.id)?.state ===
          "Completed"
      )
        entitlementEvents.push({
          id: `SEED-FULFILLED-${id}`,
          entitlementId: id,
          bookingId: source.id,
          type: "Collection fulfilled",
          time: source.date,
          source: "Imported accepted completion; credit disposition unresolved",
        });
    }
    const index = bookings.findIndex((b) => b.id === source.id);
    bookings[index] = {
      ...source,
      subscriptionId: subId,
      entitlementId: `ENT-${source.id}-1`,
      addressId: c.primaryAddressId,
    };
  }
  for (let i = 0; i < bookings.length; i++)
    if (!bookings[i].addressId)
      bookings[i] = {
        ...bookings[i],
        addressId: customers.find((c) => c.id === bookings[i].customerId)
          ?.primaryAddressId,
      };
  const bins = old.bins.map((b) => {
    const c = customers.find((c) => c.id === b.customerId)!;
    return {
      ...b,
      areaId: b.areaId ?? c.areaId,
      addressId: b.addressId ?? c.primaryAddressId,
      locationSnapshot: b.locationSnapshot ?? { ...c.location },
      assignedDriverId:
        b.assignedDriverId ?? drivers.find((d) => d.name === b.owner)?.id,
    };
  });
  return {
    ...old,
    customers,
    drivers,
    bookings,
    progress,
    payments,
    bins,
    addresses,
    persons,
    employees,
    subscriptions,
    periods,
    entitlements,
    entitlementEvents,
    custodyEvents: [],
    driverPeriods: [],
    subscriptionProposals: [],
  };
}
export function subscriptionLedger(s: BusinessState, id: string) {
  const periods = s.periods.filter((p) => p.subscriptionId === id),
    entries = s.entitlements
      .filter((e) => periods.some((p) => p.id === e.periodId))
      .map((e) => ({
        ...e,
        fulfilled: s.entitlementEvents.some((x) => x.entitlementId === e.id),
        collection:
          s.progress.find((p) => p.bookingId === e.bookingId)?.state ?? null,
      }));
  return {
    periods,
    entries,
    fulfilled: entries.filter((e) => e.fulfilled).length,
    reserved: entries.filter((e) => !e.fulfilled && e.allocation === "Reserved")
      .length,
    available: entries.filter(
      (e) => !e.fulfilled && e.allocation === "Available",
    ).length,
    unresolved: entries.filter((e) => e.allocation === "Unresolved").length,
  };
}
function physicalNextAction(b: BusinessState["bins"][number]) {
  const owed: string[] = [];
  if (!b.originalReturned)
    owed.push(
      !b.originalTaken
        ? `Collect waste and confirm agreed washing for ${b.binId}`
        : b.washing === "Washed"
          ? `Return ${b.binId}`
          : `Wash and return ${b.binId}`,
    );
  if (b.temporaryId && (!b.temporaryRetrieved || !b.includedRubbishHandled))
    owed.push(
      b.temporaryRetrieved
        ? `Collect included rubbish from ${b.temporaryId}`
        : `Retrieve ${b.temporaryId} with included rubbish`,
    );
  return (
    owed.join("; ") || "Physical handovers recorded; no outstanding bin action"
  );
}
export function custodyProjection(s: BusinessState, customerId?: string) {
  return s.bins
    .filter((b) => !customerId || b.customerId === customerId)
    .map((b) => ({
      ...b,
      nextAction: physicalNextAction(b),
      originalLocation: b.originalReturned
        ? `With ${s.customers.find((c) => c.id === b.customerId)?.name ?? "customer"}`
        : !b.originalTaken
          ? "With customer · not taken"
          : b.washing === "Washed"
            ? "Ready at depot · return owed"
            : b.washing === "Washing"
              ? "Company washing · return owed"
              : "With company · processing pending",
      temporaryLocation: !b.temporaryId
        ? "Not selected"
        : b.temporaryRetrieved
          ? b.includedRubbishHandled
            ? "Retrieved · included rubbish handled"
            : "Retrieved · rubbish still owed"
          : "With customer · retrieval and included rubbish owed",
      ...(s.physicalBins
        ? {
            originalLocation:
              binView(s, b.binId)?.custody ?? "Physical identity unresolved",
            temporaryLocation: b.temporaryId
              ? `${b.temporaryRetrieved ? "Retrieved · " : ""}${b.includedRubbishHandled ? "included rubbish handled · " : ""}${binView(s, b.temporaryId)?.custody ?? "Physical identity unresolved"}${!b.temporaryRetrieved ? " · retrieval and included rubbish owed" : ""}`
              : "Not selected",
          }
        : {}),
    }));
}
const overlap = (a: number, b: number, c: number, d: number) => a < d && b > c;
export function driverAvailableAt(
  s: BusinessState,
  driverId: string,
  date: string,
  start: number,
  end: number,
) {
  return (
    !!s.drivers.find((d) => d.id === driverId)?.available &&
    !s.driverPeriods.some(
      (p) =>
        p.driverId === driverId &&
        p.date === date &&
        !p.available &&
        overlap(start, end, p.start, p.end),
    )
  );
}
export function driverWork(s: BusinessState, id: string) {
  return {
    assignments: currentAssignments(s).filter((a) => a.driverId === id),
    bins: s.bins.filter(
      (b) =>
        b.assignedDriverId === id &&
        (!b.originalReturned ||
          (b.temporaryId &&
            (!b.temporaryRetrieved || !b.includedRubbishHandled))),
    ),
    tasks: s.tasks.filter(
      (t) =>
        t.owner === s.drivers.find((d) => d.id === id)?.name &&
        t.state === "Planned",
    ),
  };
}
export type PeopleChange =
  | {
      kind: "customer";
      record: Customer;
      addresses: readonly ServiceAddress[];
      reason: string;
    }
  | { kind: "subscription"; record: Subscription; reason: string }
  | {
      kind: "subscription-proposal";
      subscriptionId: string;
      requestedCollections: number | null;
      note: string;
    }
  | {
      kind: "driver-access";
      driverId: string;
      authorised: boolean;
      reason: string;
    }
  | {
      kind: "driver-availability";
      driverId: string;
      available: boolean;
      date: string | null;
      start: number;
      end: number;
      periodId: string;
      reason: string;
    }
  | {
      kind: "custody";
      obligationId: string;
      stage: CustodyEvent["stage"];
      rubbishHandled: boolean;
      note: string;
    };
export function peopleProblems(s: BusinessState, c: PeopleChange) {
  const errors: string[] = [];
  if (c.kind === "customer") {
    const r = c.record;
    if (
      !r.id ||
      r.name.trim().length < 2 ||
      r.name.length > 120 ||
      !["Household", "Business"].includes(r.type)
    )
      errors.push("Provide a stable account identity, name and account type.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email))
      errors.push("Enter a valid synthetic email address.");
    if (r.phone && !/^\+?[0-9 ()-]{7,20}$/.test(r.phone))
      errors.push("Enter a valid synthetic phone number or leave it blank.");
    if (!c.reason.trim()) errors.push("Profile changes require a reason.");
    if (
      s.customers.some(
        (x) =>
          x.id !== r.id &&
          x.email.toLowerCase() === r.email.trim().toLowerCase(),
      )
    )
      errors.push("That contact email is already linked to another account.");
    if (
      !c.addresses.length ||
      !c.addresses.some((a) => a.id === r.primaryAddressId)
    )
      errors.push("Choose a primary service address.");
    if (new Set(c.addresses.map((a) => a.id)).size !== c.addresses.length)
      errors.push("Service address identities must be unique.");
    for (const a of c.addresses)
      if (
        !a.id ||
        a.customerId !== r.id ||
        a.location.address.trim().length < 3 ||
        !a.label.trim() ||
        !s.areas.some((x) => x.id === a.areaId)
      )
        errors.push(
          "Every address needs its own identity, account, label, entered address and known area.",
        );
    if (
      s.addresses.some(
        (a) => a.customerId === r.id && !c.addresses.some((x) => x.id === a.id),
      )
    )
      errors.push(
        "Existing service addresses cannot be deleted here; accepted work retains its location snapshots.",
      );
    if (
      c.addresses.some((a) =>
        s.addresses.some((x) => x.id === a.id && x.customerId !== r.id),
      )
    )
      errors.push("An address cannot be moved between customer identities.");
  }
  if (c.kind === "subscription") {
    const r = c.record,
      p = s.plans.find((p) => p.id === r.planDefinitionId);
    if (
      s.subscriptions.some((x) => x.id === r.id && x.status !== "Draft") ||
      r.status !== "Draft"
    )
      errors.push(
        "Accepted subscription terms are immutable; record a management proposal.",
      );
    if (
      !s.customers.some((x) => x.id === r.customerId) ||
      !s.addresses.some(
        (a) => a.id === r.addressId && a.customerId === r.customerId,
      ) ||
      !p
    )
      errors.push(
        "Choose a customer, their service address and an existing plan version.",
      );
    if (!c.reason.trim() || !r.note.trim())
      errors.push("A subscription draft needs a note and review reason.");
    if (
      p?.type === "Monthly" &&
      (r.terms.collections !== 4 || p.collections !== 4)
    )
      errors.push(
        "Monthly includes exactly four collections; a fifth is not approved.",
      );
    if (
      r.terms.planDefinitionId !== r.planDefinitionId ||
      r.terms.planName !== p?.name ||
      r.terms.collections !== p?.collections
    )
      errors.push(
        "Keep the selected plan version and proposed terms consistent.",
      );
  }
  if (c.kind === "subscription-proposal") {
    const sub = s.subscriptions.find((x) => x.id === c.subscriptionId);
    if (!sub || !c.note.trim())
      errors.push("Choose a subscription and enter a review note.");
    if (sub?.terms.planType === "Monthly" && c.requestedCollections !== 4)
      errors.push(
        "Monthly includes exactly four collections; a fifth included collection is not approved.",
      );
    if (sub?.terms.planType !== "Monthly" && c.requestedCollections !== null)
      errors.push("No other recurring quota is approved.");
  }
  if (c.kind === "driver-access" || c.kind === "driver-availability") {
    const d = s.drivers.find((x) => x.id === c.driverId);
    if (!d || !c.reason.trim())
      errors.push("Choose a linked company driver and provide a reason.");
    if (c.kind === "driver-availability") {
      if (
        c.date !== null &&
        (!validDate(c.date) ||
          !Number.isFinite(c.start) ||
          c.start < 0 ||
          c.end <= c.start ||
          c.end > 1440)
      )
        errors.push("Choose a valid synthetic date and work window.");
      const work = driverWork(s, c.driverId),
        conflict = work.assignments.some(
          (a) =>
            (!c.date || a.date === c.date) &&
            (!c.date || overlap(c.start, c.end, a.start, a.end)) &&
            a.bookingIds.some(
              (id) =>
                s.progress.find((p) => p.bookingId === id)?.state !==
                "Completed",
            ),
        );
      const physical =
        work.bins.some(
          (b) =>
            !c.date ||
            (b.returnDate === c.date &&
              (!b.returnWindow ||
                overlap(
                  c.start,
                  c.end,
                  timeMinutes(b.returnWindow.split("–")[0]),
                  timeMinutes(b.returnWindow.split("–")[1]),
                ))),
        ) || work.tasks.some((t) => !c.date || t.date === c.date);
      if (!c.available && (conflict || physical))
        errors.push(
          "Availability conflicts with retained active assignments or physical work. Review/reassignment is required; no work was changed.",
        );
      if (
        c.date &&
        s.driverPeriods.some(
          (p) =>
            p.id !== c.periodId &&
            p.driverId === c.driverId &&
            p.date === c.date &&
            overlap(c.start, c.end, p.start, p.end),
        )
      )
        errors.push(
          "An overlapping availability period already exists; edit that record instead.",
        );
    }
  }
  if (c.kind === "custody") {
    const b = s.bins.find((b) => b.id === c.obligationId);
    if (!b || !c.note.trim())
      errors.push(
        "Choose a current obligation and record the accepted handover reason.",
      );
    else if (
      c.stage === "Original returned" &&
      (!b.originalTaken ||
        b.washing !== "Washed" ||
        b.originalReturned ||
        binPosition(s, b.binId)?.stage !== "Released")
    )
      errors.push(
        "The same washed original needs physical depot release and must still be owed; duplicate returns are rejected.",
      );
    else if (
      c.stage === "Temporary retrieved" &&
      (!b.temporaryId || b.temporaryRetrieved || !c.rubbishHandled)
    )
      errors.push(
        "Confirm the outstanding temporary bin and its included rubbish together; no new waste charge applies.",
      );
    if (b && (c.stage === "Original returned" || b.temporaryId)) {
      const binId = c.stage === "Original returned" ? b.binId : b.temporaryId!;
      errors.push(
        ...binProblems(s, {
          kind: "bin-move",
          binId,
          expectedId: binId,
          quantity: 1,
          movement:
            c.stage === "Original returned"
              ? "Original handed back"
              : "Temporary collected",
          confirmed: true,
          condition: binPosition(s, binId)?.condition ?? "Unknown",
          rubbishHandled: c.rubbishHandled,
          note: c.note,
        }),
      );
    }
  }
  return [...new Set(errors)];
}
export function applyPeopleChange(
  s: BusinessState,
  c: PeopleChange,
  meta: { id: string; time: string },
  actor: string,
): BusinessState {
  if (c.kind === "customer") {
    const a = c.addresses.find((a) => a.id === c.record.primaryAddressId)!;
    return {
      ...s,
      customers: [
        ...s.customers.filter((x) => x.id !== c.record.id),
        {
          ...c.record,
          name: c.record.name.trim(),
          email: c.record.email.trim(),
          location: { ...a.location },
          areaId: a.areaId,
        },
      ],
      addresses: [
        ...s.addresses.filter((a) => a.customerId !== c.record.id),
        ...c.addresses,
      ],
    };
  }
  if (c.kind === "subscription")
    return {
      ...s,
      subscriptions: [
        ...s.subscriptions.filter((x) => x.id !== c.record.id),
        c.record,
      ],
    };
  if (c.kind === "subscription-proposal")
    return {
      ...s,
      subscriptionProposals: [
        ...s.subscriptionProposals,
        {
          id: meta.id,
          subscriptionId: c.subscriptionId,
          note: c.note,
          requestedCollections: c.requestedCollections,
          time: meta.time,
        },
      ],
    };
  if (c.kind === "driver-access")
    return {
      ...s,
      drivers: s.drivers.map((d) =>
        d.id === c.driverId ? { ...d, authorised: c.authorised } : d,
      ),
    };
  if (c.kind === "driver-availability")
    return c.date
      ? {
          ...s,
          driverPeriods: [
            ...s.driverPeriods.filter((p) => p.id !== c.periodId),
            {
              id: c.periodId,
              driverId: c.driverId,
              date: c.date,
              start: c.start,
              end: c.end,
              available: c.available,
              reason: c.reason,
            },
          ],
        }
      : {
          ...s,
          drivers: s.drivers.map((d) =>
            d.id === c.driverId ? { ...d, available: c.available } : d,
          ),
        };
  const b = s.bins.find((b) => b.id === c.obligationId)!;
  const binId = c.stage === "Original returned" ? b.binId : b.temporaryId!;
  return applyBinChange(
    s,
    {
      kind: "bin-move",
      binId,
      expectedId: binId,
      quantity: 1,
      movement:
        c.stage === "Original returned"
          ? "Original handed back"
          : "Temporary collected",
      confirmed: true,
      condition: "Serviceable",
      rubbishHandled: c.rubbishHandled,
      note: c.note,
    },
    meta,
    actor,
  );
}
export function observeFulfillment(
  s: BusinessState,
  bookingId: string,
  meta: { id: string; time: string },
): { state: BusinessState; result: Outcome } {
  const b = s.bookings.find((b) => b.id === bookingId),
    e = s.entitlements.find((e) => e.id === b?.entitlementId),
    p = s.periods.find((p) => p.id === e?.periodId);
  if (
    !b ||
    !e ||
    !p ||
    e.bookingId !== bookingId ||
    b.subscriptionId !== p.subscriptionId ||
    !b.coverageVerified ||
    b.charges.length !== 0 ||
    p.terms.collections !== 4 ||
    !Number.isInteger(e.slot) ||
    e.slot < 1 ||
    e.slot > 4 ||
    s.entitlements.filter((x) => x.periodId === p.id).length !== 4 ||
    new Set(
      s.entitlements.filter((x) => x.periodId === p.id).map((x) => x.slot),
    ).size !== 4 ||
    s.entitlements.some(
      (x) =>
        x.periodId === p.id &&
        (!Number.isInteger(x.slot) || x.slot < 1 || x.slot > 4),
    ) ||
    e.date !== b.date ||
    s.bookings.filter((x) => x.entitlementId === e.id).length !== 1 ||
    s.progress.find((p) => p.bookingId === bookingId)?.state !== "Completed"
  )
    return {
      state: s,
      result: {
        ok: false,
        message:
          "A bound, covered, accepted completed collection within the four-slot period is required.",
      },
    };
  if (s.entitlementEvents.some((x) => x.entitlementId === e.id))
    return {
      state: s,
      result: {
        ok: false,
        message:
          "Fulfilment already recorded; no duplicate entitlement movement.",
      },
    };
  return {
    state: {
      ...s,
      entitlementEvents: [
        ...s.entitlementEvents,
        {
          id: meta.id,
          entitlementId: e.id,
          bookingId,
          type: "Collection fulfilled",
          time: meta.time,
          source:
            "Accepted collection completion; commercial consumption/release remains O1",
        },
      ],
    },
    result: {
      ok: true,
      message:
        "Collection fulfilment recorded once; credit disposition remains unresolved.",
    },
  };
}
