import type { BusinessState, BookingRecord } from "@dumpiit/domain";
import {
  seedCommerce,
  historicalDefinitionRefs,
  extendPeopleState,
  extendWorkforceState,
  extendPhysicalState,
  extendFinanceState,
  extendPurchasingState,
  extendTreasuryState,
  extendInventoryState,
  extendFuelState,
  extendReportingState,
  extendSupportState,
  type SupportState,
  type AdministrationState, extendAdministrationState,
} from "@dumpiit/domain";
import { bookings, workspace } from "./fixtures";
function seedThroughReporting(): Omit<BusinessState, keyof SupportState | keyof AdministrationState> {
  const customers = bookings.map((b, index) => ({
    id: `CUS-B01-${index + 1}`,
    areaId: "SUB-BA01",
    name: b.customer,
    location: b.location,
  }));
  customers.push(
    {
      id: "CUS-AMA",
      areaId: "SUB-BA01",
      name: "Ama Mensah",
      location: {
        address: "22 Baatsona Road",
        community: "Spintex",
        subarea: "Baatsona",
      },
    },
    {
      id: "CUS-MENSAH",
      areaId: "SUB-BA01",
      name: "Mensah Stores",
      location: {
        address: "8 Market Lane",
        community: "Spintex",
        subarea: "Baatsona",
      },
    },
    {
      id: "CUS-ESI",
      areaId: "SUB-BA01",
      name: "Esi Addo",
      location: {
        address: "6 Baatsona Road",
        community: "Spintex",
        subarea: "Baatsona",
      },
    },
  );
  const commercial = bookings.map((b, index) => {
    const {
      customer: _customer,
      assignment: _assignment,
      collection: _collection,
      payment: _payment,
      paidPesewas: _paid,
      history: _history,
      ...snapshot
    } = b;
    void _customer;
    void _assignment;
    void _collection;
    void _payment;
    void _paid;
    void _history;
    return {
      ...snapshot,
      ...historicalDefinitionRefs(b),
      customerId: customers[index].id,
      areaId: "SUB-BA01",
      capacityValid: b.id !== "PAY-B01-06",
      scheduleValid: b.id !== "PAY-B01-06",
      coverageVerified: b.arrangement === "Monthly included",
    } satisfies BookingRecord;
  });
  return extendReportingState(
    extendFuelState(
      extendInventoryState(
        extendTreasuryState(
          extendPurchasingState(
            extendFinanceState(
              extendPhysicalState(
                extendWorkforceState(
                  extendPeopleState({
                    ...seedCommerce(),
                    revision: 0,
                    communities: [
                      {
                        id: "COM-SP01",
                        name: "Spintex",
                        origin: "Configured sample",
                      },
                    ],
                    areas: [
                      {
                        id: "SUB-BA01",
                        communityId: "COM-SP01",
                        name: "Baatsona",
                        origin: "Configured sample",
                      },
                    ],
                    areaConfigs: [
                      {
                        id: "SCHED-SAMPLE-01",
                        areaId: "SUB-BA01",
                        effectiveFrom: "2027-01-01",
                        coverage: "Active",
                        weekdays: [5],
                        start: "09:00",
                        end: "12:00",
                        limits: { collections: 2, washing: 2, returns: 2 },
                        restrictions:
                          "General waste example only; other eligibility unresolved (O4).",
                        reason:
                          "Approved B02 synthetic Friday pattern; no permanent operating limits.",
                      },
                    ],
                    dayConfigs: [
                      {
                        id: "DAY-15",
                        areaId: "SUB-BA01",
                        date: "2027-02-15",
                        mode: "Open",
                        start: "09:00",
                        end: "12:00",
                        limits: { collections: 5, washing: 2, returns: 2 },
                        reason:
                          "Five accepted B02 collection reservations; dated exception to Friday pattern.",
                      },
                      {
                        id: "DAY-16",
                        areaId: "SUB-BA01",
                        date: "2027-02-16",
                        mode: "Special date",
                        start: "09:00",
                        end: "12:00",
                        limits: { collections: 2, washing: 2, returns: 2 },
                        reason:
                          "B02 special-date example. Price rule unresolved; no sale or surcharge configured.",
                      },
                      {
                        id: "DAY-18",
                        areaId: "SUB-BA01",
                        date: "2027-02-18",
                        mode: "Closed",
                        start: "09:00",
                        end: "12:00",
                        limits: { collections: 0, washing: 0, returns: 0 },
                        reason: "B02 sample closure.",
                      },
                    ],
                    customers,
                    bookings: commercial,
                    drivers: [
                      {
                        id: "DRV-007",
                        name: "Yaw Owusu",
                        authorised: true,
                        available: true,
                      },
                      {
                        id: "DRV-008",
                        name: "Kwame Adu",
                        authorised: true,
                        available: true,
                      },
                    ],
                    vehicles: [
                      {
                        id: "GA-2418-24",
                        registration: "GA-2418-24",
                        name: "Open-bed truck",
                        companyOwned: true,
                        available: true,
                      },
                      {
                        id: "GA-3260-24",
                        registration: "GA-3260-24",
                        name: "Company vehicle · Unavailable for new work",
                        companyOwned: true,
                        available: false,
                      },
                    ],
                    payments: bookings
                      .filter((b) => b.payment !== "Covered")
                      .map((b) => ({
                        id: b.receiptId ?? "HISTORICAL-COL-M5-01",
                        bookingId: b.id,
                        status: "Verified",
                        amountPesewas: b.paidPesewas,
                        matchedReceipt: !!b.receiptId,
                      })),
                    assignments: [
                      {
                        id: "ASG-M5-COMPLETED",
                        bookingIds: ["COL-M5-01", "COL-M5-04"],
                        driverId: "DRV-007",
                        vehicleId: "GA-2418-24",
                        date: workspace.date,
                        start: 480,
                        end: 720,
                        routeId: "SPF-01",
                      },
                      {
                        id: "ASG-B01-KWESI",
                        bookingIds: ["COL-B01-04"],
                        driverId: "DRV-008",
                        vehicleId: "GA-3260-24",
                        date: workspace.date,
                        start: 540,
                        end: 720,
                        routeId: "SPF-02",
                      },
                    ],
                    progress: bookings.map((b) => ({
                      bookingId: b.id,
                      state: b.collection,
                      phase:
                        b.collection === "Completed"
                          ? "Completed"
                          : b.collection === "In progress"
                            ? "En route"
                            : "Planned",
                      note: "",
                    })),
                    bins: [
                      {
                        id: "WASH-KOFI",
                        customerId: customers[0].id,
                        bookingId: "COL-M5-01",
                        sourceId: "COL-M5-01",
                        binId: "DMP-M02",
                        originalTaken: true,
                        washing: "Washing",
                        originalReturned: false,
                        temporaryRetrieved: false,
                        includedRubbishHandled: false,
                        due: "Unscheduled",
                        owner: "Office operations",
                        nextAction:
                          "Review washing and arrange original return",
                      },
                      {
                        id: "RET-FEB-02",
                        customerId: "CUS-AMA",
                        sourceId: "RET-FEB-02",
                        binId: "DMP-M01",
                        originalTaken: true,
                        washing: "Washed",
                        originalReturned: false,
                        temporaryId: "TMP-M01",
                        temporaryRetrieved: false,
                        includedRubbishHandled: false,
                        due: "15 Feb · 09:00–12:00",
                        returnDate: "2027-02-15",
                        returnWindow: "09:00–12:00",
                        owner: "Yaw Owusu",
                        nextAction:
                          "Return same original; retrieve temporary and its included rubbish",
                      },
                      {
                        id: "WASH-ADJOA",
                        customerId: customers[2].id,
                        bookingId: "COL-B01-03",
                        sourceId: "COL-B01-03",
                        binId: "DMP-M04",
                        originalTaken: false,
                        washing: "Requested",
                        originalReturned: false,
                        temporaryRetrieved: false,
                        includedRubbishHandled: false,
                        due: "19 Feb · 09:00–12:00",
                        returnDate: "2027-02-19",
                        returnWindow: "09:00–12:00",
                        owner: "Office operations",
                        nextAction:
                          "Take selected original during accepted pickup; return remains scheduled",
                      },
                    ],
                    tasks: [
                      {
                        id: "DEL-M5-01",
                        customerId: "CUS-MENSAH",
                        type: "Bin delivery",
                        binId: "DMP-L01",
                        date: workspace.date,
                        window: "12:00–15:00",
                        state: "Planned",
                        owner: "Yaw Owusu",
                      },
                      {
                        id: "RET-M5-05",
                        customerId: "CUS-ESI",
                        type: "Original returned",
                        binId: "Recorded source original",
                        date: workspace.date,
                        window: "Recorded 08:35",
                        state: "Completed",
                        owner: "Yaw Owusu",
                      },
                    ],
                    investigations: [],
                    attempts: [],
                    handovers: [],
                    pendingSync: 0,
                    routeOrders: [],
                    acceptedIds: [],
                    activity: bookings.flatMap((b) =>
                      b.history.map((h, index) => ({
                        id: `SEED-${b.id}-${index}`,
                        time: h.time,
                        actor: "Recorded sample",
                        bookingIds: [b.id],
                        sourceId: b.id,
                        event: h.event,
                      })),
                    ),
                    // Approved B01 simulation: one medium bin per eligible selected job. No general fleet-capacity policy.
                    compatibility: [
                      {
                        bookingId: "COL-B01-03",
                        vehicleId: "GA-2418-24",
                        configuration: "1 medium · General waste",
                      },
                      {
                        bookingId: "COL-B01-05",
                        vehicleId: "GA-2418-24",
                        configuration: "1 medium",
                      },
                    ],
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

export function seedBusiness(): BusinessState { return extendAdministrationState(extendSupportState(seedThroughReporting())); }
