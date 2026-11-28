import type { Assignment, BusinessState } from "./business";
import { adminSeal, adminInstant, adminText } from "./adminUtil";

/** Assignments remain append-only. A current projection never rewrites an old group. */
export function assignmentForBooking(
  s: BusinessState,
  id: string,
): Assignment | undefined {
  return [...s.assignments].reverse().find((a) => a.bookingIds.includes(id));
}
export function assignmentBookingIds(s: BusinessState, a: Assignment) {
  return a.bookingIds.filter((id) => assignmentForBooking(s, id)?.id === a.id);
}
export function currentAssignments(s: BusinessState): Assignment[] {
  return s.assignments
    .map((a) => ({ ...a, bookingIds: assignmentBookingIds(s, a) }))
    .filter((a) => a.bookingIds.length > 0);
}
export function routeKey(
  a: Pick<Assignment, "routeId" | "date" | "driverId" | "vehicleId">,
) {
  return [a.routeId, a.date, a.driverId, a.vehicleId]
    .map(encodeURIComponent)
    .join("|");
}
export function routeMembership(s: BusinessState, key: string) {
  return currentAssignments(s)
    .filter((a) => routeKey(a) === key)
    .flatMap((a) => a.bookingIds);
}
export function routeKeys(s: BusinessState) {
  return [...new Set(currentAssignments(s).map(routeKey))];
}
export interface RouteOrder {
  id: string;
  routeKey: string;
  bookingIds: readonly string[];
  assignmentIds: readonly string[];
  previousOrderId: string | null;
  actor: string;
  time: string;
  reason: string;
  outcome: "Accepted";
  auditId: string;
  seal: string;
}
export function routeStopOrder(s: BusinessState, key: string) {
  const members = routeMembership(s, key),
    last = [...(s.routeOrders ?? [])].reverse().find((o) => o.routeKey === key);
  const retained =
    last?.bookingIds.filter(
      (id, i) =>
        members.includes(id) &&
        assignmentForBooking(s, id)?.id === last.assignmentIds[i],
    ) ?? [];
  return [...retained, ...members.filter((id) => !retained.includes(id))];
}
export function routingLock(s: BusinessState, id: string) {
  const p = s.progress.find((p) => p.bookingId === id);
  if (!p || p.phase !== "Planned" || p.state !== "Not started")
    return p?.phase === "Completed"
      ? "Completed — locked"
      : "In progress or uncertain — investigation required (O8)";
  if (s.pendingSync > 0)
    return "Unresolved offline updates — investigate before planning (O8)";
  if (
    s.bins.some(
      (b) => b.bookingId === id && b.originalTaken && !b.originalReturned,
    )
  )
    return "Physical work already accepted — investigate before transfer";
  return null;
}
/** Only the same contiguous planned booked-window segment may be permuted. */
export function routeOrderProblems(
  s: BusinessState,
  key: string,
  ids: readonly string[],
  reason: string,
) {
  const old = routeStopOrder(s, key),
    errors: string[] = [];
  if (!adminText(reason))
    errors.push("Record a bounded reason for the route order.");
  if (!old.length) errors.push("Select a current route.");
  if (
    ids.length !== old.length ||
    new Set(ids).size !== ids.length ||
    ids.some((id) => !old.includes(id))
  )
    errors.push(
      "Route membership changed or the order contains duplicate/foreign stops. Open a fresh review.",
    );
  if (s.pendingSync > 0)
    errors.push(
      "Offline outcomes are unresolved; investigate before changing route order (O8).",
    );
  if (errors.length) return errors;
  let start = 0;
  while (start < old.length) {
    const id = old[start],
      lock = routingLock(s, id),
      window = s.bookings.find((b) => b.id === id)?.window;
    let end = start + 1;
    if (!lock)
      while (
        end < old.length &&
        !routingLock(s, old[end]) &&
        s.bookings.find((b) => b.id === old[end])?.window === window
      )
        end++;
    const block = old.slice(start, end);
    if (ids.slice(start, end).some((x) => !block.includes(x)))
      errors.push(
        "Completed/in-progress stops and booked-window boundaries are locked; investigate unsafe changes (O8).",
      );
    start = end;
  }
  if (ids.every((id, i) => id === old[i]))
    errors.push("The proposed sequence is unchanged.");
  return [...new Set(errors)];
}
export function validRoutingHistory(s: BusinessState): boolean {
  try {
    if (!Array.isArray(s.routeOrders)) return false;
    const owners = new Map<string, Assignment>();
    for (const a of s.assignments) {
      if (new Set(a.bookingIds).size !== a.bookingIds.length) return false;
      const previous = a.bookingIds.map((id) => owners.get(id));
      if (previous.some(Boolean)) {
        const p = previous[0];
        if (
          a.bookingIds.length !== 1 ||
          !p ||
          a.previousAssignmentId !== p.id ||
          a.date !== p.date ||
          a.start !== p.start ||
          a.end !== p.end ||
          (a.driverId === p.driverId && a.vehicleId === p.vehicleId) ||
          !adminText(a.reason) ||
          !adminInstant(a.time) ||
          !a.actor ||
          a.outcome !== "Accepted" ||
          a.auditId !== a.id ||
          !s.acceptedIds.includes(a.id)
        )
          return false;
        const activity = s.activity.find((x) => x.id === a.id),
          audit = s.auditSnapshots.find((x) => x.id === a.id);
        if (
          activity?.sourceId !== a.bookingIds[0] ||
          activity.actor !== a.actor ||
          activity.time !== a.time ||
          audit?.action !== "reassign" ||
          audit.reason !== a.reason ||
          audit.before.assignment !== p.id ||
          audit.after.assignment !== a.id ||
          audit.before.driverId !== p.driverId ||
          audit.before.vehicleId !== p.vehicleId ||
          audit.after.driverId !== a.driverId ||
          audit.after.vehicleId !== a.vehicleId ||
          audit.before.date !== p.date ||
          audit.after.date !== a.date ||
          audit.before.window !== audit.after.window ||
          audit.after.window !==
            [a.start, a.end]
              .map(
                (n) =>
                  `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`,
              )
              .join("–")
        )
          return false;
      } else if (
        a.previousAssignmentId ||
        a.reason ||
        a.actor ||
        a.time ||
        a.auditId ||
        a.outcome
      )
        return false;
      for (const id of a.bookingIds) owners.set(id, a);
    }
    const latest = new Map<string, string>(),
      seen = new Set<string>();
    for (const o of s.routeOrders) {
      const { seal, ...record } = o;
      if (
        !o.id ||
        seen.has(o.id) ||
        seal !== adminSeal(record) ||
        !adminText(o.reason) ||
        !adminInstant(o.time) ||
        !o.actor ||
        o.auditId !== o.id ||
        o.outcome !== "Accepted" ||
        !s.acceptedIds.includes(o.id) ||
        o.previousOrderId !== (latest.get(o.routeKey) ?? null) ||
        !o.bookingIds.length ||
        o.bookingIds.length !== o.assignmentIds.length ||
        new Set(o.bookingIds).size !== o.bookingIds.length
      )
        return false;
      for (let i = 0; i < o.bookingIds.length; i++) {
        const a = s.assignments.find((a) => a.id === o.assignmentIds[i]);
        if (
          !a ||
          !a.bookingIds.includes(o.bookingIds[i]) ||
          routeKey(a) !== o.routeKey
        )
          return false;
        if (
          a.previousAssignmentId &&
          s.acceptedIds.indexOf(a.id) >= s.acceptedIds.indexOf(o.id)
        )
          return false;
      }
      const activity = s.activity.find((a) => a.id === o.id),
        audit = s.auditSnapshots.find((a) => a.id === o.id);
      if (
        !activity ||
        activity.actor !== o.actor ||
        activity.time !== o.time ||
        activity.sourceId !== o.routeKey ||
        audit?.action !== "route-order" ||
        audit.reason !== o.reason ||
        audit.after.stopOrder !== o.bookingIds.join(", ")
      )
        return false;
      seen.add(o.id);
      latest.set(o.routeKey, o.id);
    }
    if (
      s.auditSnapshots.some(
        (a) =>
          ((a.action === "assign" || a.action === "reassign") &&
            !s.assignments.some((x) => x.id === a.id)) ||
          (a.action === "route-order" &&
            !s.routeOrders!.some((o) => o.id === a.id)),
      )
    )
      return false;
    return true;
  } catch {
    return false;
  }
}
