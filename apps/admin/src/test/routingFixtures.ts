import { seedBusiness } from "../data/seed";
import {
  reduceBusiness,
  profilePermissions,
  type BusinessState,
  type Command,
  type Actor,
} from "@dumpiit/domain";
export const routingActor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: profilePermissions("full"),
};
export function routingStudy(): BusinessState {
  const s = seedBusiness();
  return {
    ...s,
    vehicles: s.vehicles.map((v) =>
      v.id === "GA-3260-24"
        ? { ...v, available: true, status: "Available" as const }
        : v,
    ),
    compatibility: [
      ...s.compatibility,
      ...["COL-B01-03", "COL-B01-05"].map((bookingId) => ({
        bookingId,
        vehicleId: "GA-3260-24",
        configuration: s.bookings.find((b) => b.id === bookingId)!
          .configuration,
      })),
    ],
  };
  // Isolated planning study only. Canonical IDs retained; GA fuel type stays unknown.
}
let seq = 0;
export function routingMeta(s: BusinessState, id = "ROUTING-TEST-" + ++seq) {
  return {
    id,
    expectedRevision: s.revision,
    time: new Date(
      Date.parse("2027-02-15T16:00:00Z") + seq * 1000,
    ).toISOString(),
    reviewedActorId: routingActor.id,
  };
}
export function routingApply(s: BusinessState, c: Command) {
  const r = reduceBusiness(s, c, routingActor);
  if (!r.result.ok) throw new Error(r.result.message);
  return r.state;
}
export function routingAssigned() {
  let s = routingStudy();
  for (const phase of ["Arrived", "Waste emptied", "Completed"] as const)
    s = routingApply(s, {
      ...routingMeta(s),
      type: "progress",
      bookingId: "COL-B01-04",
      phase,
      note: "Explicit synthetic completion before route planning study",
      wasteEmptied: true,
    });
  s = routingApply(s, {
    ...routingMeta(s),
    type: "assign",
    bookingIds: ["COL-B01-03", "COL-B01-05"],
    driverId: "DRV-007",
    vehicleId: "GA-2418-24",
  });
  return s;
}
