import type { BusinessState, BookingRecord } from "./business";

export interface Community {
  id: string;
  name: string;
  origin: "Configured sample" | "Synthetic draft";
}
export interface ServiceArea {
  id: string;
  communityId: string;
  name: string;
  origin: Community["origin"];
}
export interface Limits {
  collections: number | null;
  washing: number | null;
  returns: number | null;
}
export interface AreaConfig {
  id: string;
  areaId: string;
  effectiveFrom: string;
  coverage: "Active" | "Paused" | "Unresolved";
  weekdays: readonly number[];
  start: string;
  end: string;
  limits: Limits;
  restrictions: string;
  reason: string;
}
export interface DayConfig {
  id: string;
  areaId: string;
  date: string;
  mode: "Open" | "Closed" | "Special date";
  start: string;
  end: string;
  limits: Limits;
  reason: string;
}
export interface Geography {
  communities: readonly Community[];
  areas: readonly ServiceArea[];
  areaConfigs: readonly AreaConfig[];
  dayConfigs: readonly DayConfig[];
}
export type AreaChange =
  | { kind: "community"; record: Community }
  | { kind: "area"; record: ServiceArea }
  | { kind: "coverage"; record: AreaConfig }
  | { kind: "day"; record: DayConfig };
export const weekdayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
export const validDate = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value)) &&
  new Date(value + "T12:00:00Z").toISOString().slice(0, 10) === value;
export const timeMinutes = (value: string) =>
  /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
    ? Number(value.slice(0, 2)) * 60 + Number(value.slice(3))
    : NaN;
export function areaLabel(s: Geography, id: string) {
  const a = s.areas.find((a) => a.id === id);
  return a
    ? `${s.communities.find((c) => c.id === a.communityId)?.name ?? "Unknown community"} / ${a.name}`
    : "Unknown area";
}
export function configAt(
  s: Geography,
  areaId: string,
  date: string,
): AreaConfig | undefined {
  return s.areaConfigs
    .filter((c) => c.areaId === areaId && c.effectiveFrom <= date)
    .sort(
      (a, b) =>
        b.effectiveFrom.localeCompare(a.effectiveFrom) ||
        s.areaConfigs.indexOf(b) - s.areaConfigs.indexOf(a),
    )[0];
}
export function dayConfigAt(s: Geography, areaId: string, date: string) {
  return [...s.dayConfigs]
    .reverse()
    .find((c) => c.areaId === areaId && c.date === date);
}
export function dayAvailability(
  s: BusinessState,
  areaId: string,
  date: string,
) {
  const a = s.areas.find((a) => a.id === areaId),
    config = configAt(s, areaId, date),
    override = dayConfigAt(s, areaId, date);
  const bookings = s.bookings.filter(
    (b) => b.areaId === areaId && b.date === date && b.booking === "Confirmed",
  );
  const ids = new Set(bookings.map((b) => b.id));
  const reserved: Limits = {
    collections: ids.size,
    washing: s.bins.filter((b) => !!b.bookingId && ids.has(b.bookingId)).length,
    returns: s.bins.filter(
      (b) =>
        b.returnDate === date &&
        (b.areaId ?? s.customers.find((c) => c.id === b.customerId)?.areaId) ===
          areaId,
    ).length,
  };
  const limits = override?.limits ??
    config?.limits ?? { collections: null, washing: null, returns: null };
  const open =
    !!a &&
    a.origin === "Configured sample" &&
    config?.coverage === "Active" &&
    (override
      ? override.mode !== "Closed"
      : config.weekdays.includes(new Date(date + "T12:00:00Z").getUTCDay()));
  const start = override?.start ?? config?.start ?? "",
    end = override?.end ?? config?.end ?? "";
  const issues: string[] = [];
  if (!open)
    issues.push(
      override?.mode === "Closed"
        ? "Closed date"
        : "Coverage or service day unavailable",
    );
  for (const key of ["collections", "washing", "returns"] as const) {
    if (limits[key] !== null && reserved[key]! > limits[key]!)
      issues.push(
        `${key}: ${reserved[key]} reservations exceed ${limits[key]} configured units`,
      );
  }
  const status = !open
    ? override?.mode === "Closed"
      ? "Closure"
      : "Unavailable"
    : limits.collections === null
      ? "Unresolved capacity"
      : reserved.collections! >= limits.collections
        ? "Full"
        : override?.mode === "Special date"
          ? "Special date"
          : "Available";
  return {
    areaId,
    date,
    config,
    override,
    bookings,
    reserved,
    limits,
    open,
    start,
    end,
    status,
    issues,
    remaining:
      limits.collections === null
        ? null
        : Math.max(0, limits.collections - reserved.collections!),
    assigned: new Set(
      s.assignments.flatMap((x) => x.bookingIds).filter((id) => ids.has(id)),
    ).size,
  };
}
export function bookingScheduleProblems(s: BusinessState, b: BookingRecord) {
  const day = dayAvailability(s, b.areaId, b.date),
    problems = [...day.issues];
  if (day.limits.collections === null)
    problems.push("Collection capacity is unresolved");
  if (s.bins.some((x) => x.bookingId === b.id) && day.limits.washing === null)
    problems.push("Washing capacity is unresolved");
  const window = /^(\d{2}:\d{2})–(\d{2}:\d{2})$/.exec(b.window);
  // Historical completed timestamps need no new dispatch window. Accepted future windows remain immutable.
  if (
    window &&
    (timeMinutes(window[1]) < timeMinutes(day.start) ||
      timeMinutes(window[2]) > timeMinutes(day.end))
  )
    problems.push("Accepted window falls outside configured service window");
  return problems;
}
export function applyAreaChange(
  s: BusinessState,
  change: AreaChange,
): BusinessState {
  if (change.kind === "community")
    return {
      ...s,
      communities: [
        ...s.communities.filter((c) => c.id !== change.record.id),
        { ...change.record, name: change.record.name.trim() },
      ],
    };
  if (change.kind === "area")
    return {
      ...s,
      areas: [
        ...s.areas.filter((c) => c.id !== change.record.id),
        { ...change.record, name: change.record.name.trim() },
      ],
    };
  if (change.kind === "coverage")
    return {
      ...s,
      areaConfigs: [
        ...s.areaConfigs,
        {
          ...change.record,
          weekdays: [...change.record.weekdays].sort((a, b) => a - b),
        },
      ],
    };
  return { ...s, dayConfigs: [...s.dayConfigs, change.record] };
}
export function areaChangeReview(s: BusinessState, change: AreaChange) {
  const errors: string[] = [];
  const r = change.record;
  if (!r.id.trim()) errors.push("A stable record identity is required.");
  if (
    (change.kind === "coverage" && s.areaConfigs.some((c) => c.id === r.id)) ||
    (change.kind === "day" && s.dayConfigs.some((c) => c.id === r.id))
  )
    errors.push("Use a new configuration version identity.");
  if (change.kind === "community" || change.kind === "area") {
    const record = change.record,
      name = record.name.trim();
    if (name.length < 2 || name.length > 80 || /[\u0000-\u001f]/.test(name))
      errors.push("Use a name of 2–80 readable characters.");
    const siblings =
      change.kind === "community"
        ? s.communities
        : s.areas.filter((a) => a.communityId === change.record.communityId);
    if (
      siblings.some(
        (x) =>
          x.id !== record.id &&
          x.name.trim().toLocaleLowerCase() === name.toLocaleLowerCase(),
      )
    )
      errors.push("That name already exists in this hierarchy.");
    const existing = (
      change.kind === "community" ? s.communities : s.areas
    ).find((x) => x.id === record.id);
    if (
      existing
        ? existing.origin !== record.origin
        : record.origin !== "Synthetic draft"
    )
      errors.push(
        "New locations stay unpublished synthetic drafts; origin cannot be promoted here.",
      );
    if (change.kind === "area") {
      if (!s.communities.some((c) => c.id === change.record.communityId))
        errors.push("Choose an existing community.");
      const old = s.areas.find((a) => a.id === record.id);
      if (
        old &&
        old.communityId !== change.record.communityId &&
        (s.bookings.some((b) => b.areaId === old.id) ||
          s.customers.some((c) => c.areaId === old.id))
      )
        errors.push(
          "An area with linked records cannot be moved to another community in this milestone.",
        );
    }
  } else {
    if (!s.areas.some((a) => a.id === change.record.areaId))
      errors.push("Area no longer exists.");
    const config = change.record;
    const date =
      change.kind === "coverage"
        ? change.record.effectiveFrom
        : change.record.date;
    if (!validDate(date) || date < "2027-02-15")
      errors.push(
        "Use a date on or after the synthetic operational date, 15 February 2027.",
      );
    if (
      !Number.isFinite(timeMinutes(config.start)) ||
      !Number.isFinite(timeMinutes(config.end)) ||
      timeMinutes(config.end) <= timeMinutes(config.start)
    )
      errors.push("Provide a valid start and later end time.");
    if (!config.reason.trim())
      errors.push("A configuration change needs a reason.");
    for (const key of ["collections", "washing", "returns"] as const)
      if (
        config.limits[key] !== null &&
        (!Number.isSafeInteger(config.limits[key]) ||
          config.limits[key]! < 0 ||
          config.limits[key]! > 10000)
      )
        errors.push(
          `${key}: use a nonnegative whole synthetic limit, or leave it unresolved.`,
        );
    if (
      change.kind === "coverage" &&
      (new Set(change.record.weekdays).size !== change.record.weekdays.length ||
        change.record.weekdays.some(
          (x) => !Number.isInteger(x) || x < 0 || x > 6,
        ))
    )
      errors.push("Choose unique weekdays.");
  }
  const next = applyAreaChange(s, change);
  const areaIds =
    change.kind === "community"
      ? s.areas.filter((a) => a.communityId === r.id).map((a) => a.id)
      : change.kind === "area"
        ? [r.id]
        : [change.record.areaId];
  const related = s.bookings.filter((b) => areaIds.includes(b.areaId));
  const affected = related.filter((b) =>
    change.kind === "day"
      ? b.date === change.record.date
      : change.kind === "coverage"
        ? b.date >= change.record.effectiveFrom
        : true,
  );
  if (change.kind === "day" || change.kind === "coverage") {
    const dates = new Set([
      ...affected.filter((b) => b.booking === "Confirmed").map((b) => b.date),
      ...s.bins
        .filter(
          (b) =>
            (b.areaId ??
              s.customers.find((c) => c.id === b.customerId)?.areaId) ===
              change.record.areaId &&
            !!b.returnDate &&
            (change.kind === "day"
              ? b.returnDate === change.record.date
              : b.returnDate! >= change.record.effectiveFrom),
        )
        .map((b) => b.returnDate!),
    ]);
    for (const date of dates) {
      const day = dayAvailability(next, change.record.areaId, date);
      if ((day.bookings.length || day.reserved.returns) && !day.open)
        errors.push(
          `${date}: accepted work exists; unavailable coverage cannot replace its arrangement.`,
        );
      errors.push(
        ...day.issues
          .filter((i) => !i.includes("unavailable") && !i.includes("Closed"))
          .map((i) => `${date}: ${i}`),
      );
      for (const b of day.bookings)
        errors.push(
          ...bookingScheduleProblems(next, b)
            .filter(
              (x) =>
                !day.issues.includes(x) &&
                !bookingScheduleProblems(s, b).includes(x),
            )
            .map((x) => `${b.id}: ${x}`),
        );
      for (const bin of s.bins.filter(
        (b) =>
          b.returnDate === date &&
          (b.areaId ??
            s.customers.find((c) => c.id === b.customerId)?.areaId) ===
            change.record.areaId,
      )) {
        const window = bin.returnWindow?.split("–");
        if (
          window &&
          (timeMinutes(window[0]) < timeMinutes(day.start) ||
            timeMinutes(window[1]) > timeMinutes(day.end))
        )
          errors.push(
            `${bin.binId}: accepted original-return window ${bin.returnWindow} must be retained.`,
          );
      }
      for (const key of ["collections", "washing", "returns"] as const)
        if (day.reserved[key]! > 0 && day.limits[key] === null)
          errors.push(
            `${date}: accepted ${key} reservations need their configured limit retained.`,
          );
    }
  }
  const bins = s.bins.filter(
    (b) =>
      areaIds.includes(
        b.areaId ??
          s.customers.find((c) => c.id === b.customerId)?.areaId ??
          "",
      ) &&
      (!b.originalReturned || (!!b.temporaryId && !b.temporaryRetrieved)),
  );
  return { errors: [...new Set(errors)], affected, bins, areaIds, next };
}
