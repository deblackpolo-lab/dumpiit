import type { BusinessState } from "@dumpiit/domain";
import {
  financeKeys,
  purchasingKeys,
  treasuryKeys,
  inventoryKeys,
  fuelKeys,
  reportingKeys,
  supportKeys,
  administrationKeys,
} from "@dumpiit/domain";
// Real pre-B04 shapes for migration regression tests, never used by product code.
export function legacySnapshot(
  source: BusinessState,
  version: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13,
): BusinessState {
  const s = structuredClone(source),
    raw = s as unknown as Record<string, unknown>;
  delete raw.routeOrders;
  if(version===13)return s;
  for(const key of administrationKeys)delete raw[key];
  s.activity=s.activity.map(a=>{const {auditRequired,...old}=a;void auditRequired;return old;});
  if(version===12)return s;
  for (const key of supportKeys) delete raw[key];
  if (version === 11) return s;
  for (const key of reportingKeys) delete raw[key];
  if (version === 10) return s;
  for (const key of fuelKeys) delete raw[key];
  if (version === 9) return s;
  for (const key of inventoryKeys) delete raw[key];
  if (version === 8) return s;
  for (const key of treasuryKeys) delete raw[key];
  s.purchasingEvents = s.purchasingEvents.filter(
    (e) => e.id !== "PUR-B09-SPEND-120",
  );
  s.acceptedIds = s.acceptedIds.filter((id) => id !== "PUR-B09-SPEND-120");
  if (version === 7) return s;
  for (const key of purchasingKeys) delete raw[key];
  if (version === 6) return s;
  for (const key of financeKeys) delete raw[key];
  if (version === 5) return s;
  for (const key of [
    "physicalBins",
    "binMovements",
    "binAttempts",
    "returnPlans",
  ])
    delete raw[key];
  if (version === 4) return s;
  for (const key of [
    "payReferences",
    "maintenance",
    "vehicleRestrictions",
    "fuelReferences",
  ])
    delete raw[key];
  s.vehicles = s.vehicles
    .filter((v) => !v.id.startsWith("GA-DEMO-"))
    .map((v) => ({
      id: v.id,
      name: v.name,
      registration: v.registration,
      companyOwned: v.companyOwned,
      available: v.available,
    })) as unknown as BusinessState["vehicles"];
  s.employees = s.employees
    .filter((e) => !e.id.startsWith("EMP-DEMO-"))
    .map((e) => ({
      id: e.id,
      personId: e.personId,
      status: e.status,
      payrollReference: e.payrollReference,
    })) as unknown as BusinessState["employees"];
  s.persons = s.persons.filter((p) => !p.id.startsWith("PERSON-DEMO-"));
  if (version === 3) return s;
  for (const key of [
    "addresses",
    "persons",
    "employees",
    "subscriptions",
    "periods",
    "entitlements",
    "entitlementEvents",
    "custodyEvents",
    "driverPeriods",
    "subscriptionProposals",
  ])
    delete raw[key];
  s.bookings = s.bookings
    .filter((b) => !b.id.startsWith("COL-SUB-AMA"))
    .map((b) => {
      const r = { ...b };
      delete r.addressId;
      delete r.subscriptionId;
      delete r.entitlementId;
      if (version === 1) {
        delete r.pricingReference;
        delete r.planDefinitionId;
        delete r.serviceDefinitionIds;
      }
      return r;
    });
  s.progress = s.progress.filter((p) =>
    s.bookings.some((b) => b.id === p.bookingId),
  );
  s.payments = s.payments.filter((p) => !!p.bookingId);
  s.customers = s.customers.map((c) => ({
    id: c.id,
    name: c.name,
    areaId: c.areaId,
    location: c.location,
  })) as unknown as BusinessState["customers"];
  s.drivers = s.drivers.map((d) => ({
    id: d.id,
    name: d.name,
    authorised: d.authorised,
    available: d.available,
  })) as unknown as BusinessState["drivers"];
  s.bins = s.bins.map((b) => {
    const r = { ...b };
    delete r.areaId;
    delete r.addressId;
    delete r.locationSnapshot;
    delete r.assignedDriverId;
    return r;
  });
  if (version === 1)
    for (const key of ["catalogue", "plans", "pricingVersions"])
      delete raw[key];
  return s;
}
