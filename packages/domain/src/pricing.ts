import { dayAvailability, validDate, configAt } from "./areas";
import type { BusinessState } from "./business";

export const binSizes = ["Small", "Medium", "Large"] as const;
export type BinSize = (typeof binSizes)[number];
export type Component =
  | "collection"
  | "washing"
  | "temporary"
  | "special"
  | "loose"
  | "garden"
  | "bulky"
  | "long"
  | "vehicle";
export const componentNames: Record<Component, string> = {
  collection: "Collection",
  washing: "Selected washing",
  temporary: "Optional temporary (retrieval + rubbish included)",
  special: "Special date",
  loose: "Loose items",
  garden: "Garden load extra",
  bulky: "Bulky load extra",
  long: "Long-item extra",
  vehicle: "Transport upgrade difference",
};
export const componentServices: Record<Component, string> = {
  collection: "SVC-COLLECTION",
  washing: "SVC-WASH",
  temporary: "SVC-TEMP",
  special: "SVC-SPECIAL",
  loose: "SVC-LOOSE",
  garden: "SVC-COLLECTION",
  bulky: "SVC-LOOSE",
  long: "SVC-LOOSE",
  vehicle: "SVC-VEHICLE",
};
export function historicalDefinitionRefs(b: {
  id: string;
  arrangement: string;
  configuration: string;
  washing: unknown;
  charges: readonly { label: string }[];
}) {
  return {
    ...(b.id === "COL-B01-03" ? { pricingReference: "SAMPLE-PRICE-01" } : {}),
    planDefinitionId:
      b.arrangement === "Monthly included" ? "PLAN-MONTHLY-01" : "PLAN-PAYG-01",
    serviceDefinitionIds: [
      "SVC-COLLECTION",
      ...(b.washing ? ["SVC-WASH"] : []),
      ...(b.charges.some((c) => c.label === "Special date")
        ? ["SVC-SPECIAL"]
        : []),
      ...binSizes
        .filter((k) => b.configuration.toLowerCase().includes(k.toLowerCase()))
        .map((k) => `BIN-${k[0]}`),
    ],
  };
}
export interface CatalogueItem {
  id: string;
  code: string;
  name: string;
  description: string;
  kind: "Service" | "Bin" | "Waste" | "Vehicle";
  status: "Configured sample" | "Draft";
  availability: "Available" | "Unavailable";
  eligibility: "Sample supported" | "Unresolved" | "Unsupported";
  sourceId: string | null;
  image: string | null;
}
export interface PlanDefinition {
  id: string;
  name: string;
  type: "Pay as you go" | "Monthly" | "Weekly" | "Future proposal";
  description: string;
  services: readonly string[];
  collections: number | null;
  pricingVersionId: string;
  areaId: string;
  weekday: number | null;
  status: "Configured sample" | "Policy incomplete" | "Draft";
  effectiveFrom: string | null;
  sourceId: string | null;
}
export interface PriceRule {
  id: string;
  component: Component;
  size: BinSize | "Any";
  amountPesewas: number | null;
  enabled: boolean;
  serviceId: string;
}
export interface PricingVersion {
  id: string;
  name: string;
  status: "Current sample" | "Historical" | "Draft" | "Proposed";
  effectiveFrom: string;
  effectiveTo: string | null;
  areaId: string;
  currency: "GHS";
  sourceId: string | null;
  reason: string;
  author: string;
  rules: readonly PriceRule[];
  // Explicit B03 simulation limits and compatibility only. Never physical vehicle capacities.
  eligibility: {
    binsEach: number;
    looseItems: number;
    longestCm: number;
    longThresholdCm: number;
    wasteIds: readonly string[];
    vehicles: readonly {
      id: string;
      scoreLimit: number;
      wasteIds: readonly string[];
    }[];
  };
}
export interface CommerceState {
  catalogue: readonly CatalogueItem[];
  plans: readonly PlanDefinition[];
  pricingVersions: readonly PricingVersion[];
}
export type CommerceChange =
  | { kind: "catalogue"; record: CatalogueItem }
  | { kind: "plan"; record: PlanDefinition }
  | { kind: "pricing"; record: PricingVersion };
export interface QuoteInput {
  areaId: string;
  date: string;
  versionId: string;
  planId: string;
  funding: "Pay as you go" | "Existing included fixture";
  branch: "Bins" | "Loose load";
  bins: Record<BinSize, number>;
  washing: Record<BinSize, number>;
  temporary: Record<BinSize, number>;
  wasteIds: readonly string[];
  vehicleId: string;
  looseItems: number;
  longestCm: number;
}
export interface QuoteLine {
  label: string;
  quantity: number;
  unitPesewas: number;
  pesewas: number;
}
export interface QuoteResult {
  status: "Calculated sample" | "Blocked";
  versionId: string | null;
  lines: readonly QuoteLine[];
  totalPesewas: number | null;
  errors: readonly string[];
  notices: readonly string[];
}
export const whole = (n: number) => Number.isSafeInteger(n) && n >= 0;
export function parsePesewas(text: string): number | null {
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(text.trim());
  if (!match) return null;
  const n = Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
  return whole(n) ? n : null;
}
export function seedCommerce(): CommerceState {
  const item = (
    id: string,
    name: string,
    kind: CatalogueItem["kind"],
    description: string,
    eligibility: CatalogueItem["eligibility"] = "Sample supported",
    image: string | null = null,
  ): CatalogueItem => ({
    id,
    code: id,
    name,
    kind,
    description,
    eligibility,
    image,
    status: "Configured sample",
    availability: eligibility === "Unsupported" ? "Unavailable" : "Available",
    sourceId: null,
  });
  const catalogue = [
    item(
      "SVC-COLLECTION",
      "Standard waste collection",
      "Service",
      "Company bins emptied onsite; included transport for the eligible binned fixture.",
    ),
    item(
      "SVC-WASH",
      "Bin washing",
      "Service",
      "Separate selected-bin service. Return the same originals.",
    ),
    item(
      "SVC-TEMP",
      "Temporary replacement bin",
      "Service",
      "Optional paid replacement; retrieval includes ANY new rubbish inside. Company property.",
    ),
    item(
      "SVC-SPECIAL",
      "Special-date collection",
      "Service",
      "Available date and configured surcharge required. No availability override.",
    ),
    item(
      "SVC-LOOSE",
      "Additional / loose-load collection",
      "Service",
      "Separate sample load branch; no subscription move/additional policy inferred.",
    ),
    item(
      "SVC-VEHICLE",
      "Compatible optional vehicle service",
      "Service",
      "A configured upgrade difference; actual fleet assignment stays internal.",
    ),
    ...binSizes.map((s) =>
      item(
        `BIN-${s[0]}`,
        `${s} bin`,
        "Bin",
        "Company property; collection / selected washing / same-size optional replacement.",
        "Sample supported",
        s.toLowerCase() + ".png",
      ),
    ),
    item(
      "WASTE-GEN",
      "General household waste",
      "Waste",
      "Binned or explicitly compatible loose sample load.",
    ),
    item(
      "WASTE-GARDEN",
      "Garden waste",
      "Waste",
      "General + garden may combine with one shared-load surcharge.",
    ),
    item(
      "WASTE-BULKY",
      "Bulky items",
      "Waste",
      "Loose-load branch only; not with garden waste.",
    ),
    item(
      "WASTE-UNSUPPORTED",
      "Hazardous materials",
      "Waste",
      "Unsupported; no vehicle or licensing claim.",
      "Unsupported",
    ),
    ...["Rubber/plastic", "Food remains", "Metals", "Wood", "Liquid waste"].map(
      (n, i) =>
        item(
          `WASTE-DETAIL-${i + 1}`,
          n,
          "Waste",
          "O4 classification / vehicle compatibility unresolved; no confirmed price.",
          "Unresolved",
        ),
    ),
    item(
      "VEH-OPEN",
      "Open-bed truck",
      "Vehicle",
      "B03 loose-load simulation score ≤8, not physical capacity.",
      "Sample supported",
      "open-bed-truck.png",
    ),
    item(
      "VEH-BOX",
      "Box truck",
      "Vehicle",
      "B03 loose-load simulation score ≤16; configured upgrade difference.",
      "Sample supported",
      "box-truck.png",
    ),
  ];
  const services = ["SVC-COLLECTION"];
  const plan = (
    id: string,
    name: string,
    type: PlanDefinition["type"],
    collections: number | null,
    status: PlanDefinition["status"],
  ): PlanDefinition => ({
    id,
    name,
    type,
    collections,
    status,
    description:
      type === "Monthly"
        ? "Exactly four collections on a selected available weekday. O1/O6 publication decisions remain open."
        : type === "Weekly"
          ? "In launch scope; entitlement count, billing and renewal remain unresolved."
          : "Per eligible selected load; no recurring entitlement.",
    services,
    pricingVersionId: "SAMPLE-PRICE-01",
    areaId: "SUB-BA01",
    weekday: type === "Pay as you go" ? null : 5,
    effectiveFrom: null,
    sourceId: null,
  });
  const rules: PriceRule[] = [];
  for (const [component, amounts, serviceId] of [
    ["collection", [1200, 2000, 3200], "SVC-COLLECTION"],
    ["washing", [400, 700, 1000], "SVC-WASH"],
    ["temporary", [500, 800, 1200], "SVC-TEMP"],
  ] as const)
    binSizes.forEach((size, i) =>
      rules.push({
        id: `${component}-${size}`,
        component,
        size,
        amountPesewas: amounts[i],
        enabled: true,
        serviceId,
      }),
    );
  for (const [component, amountPesewas, serviceId] of [
    ["special", 1500, "SVC-SPECIAL"],
    ["loose", 1000, "SVC-LOOSE"],
    ["garden", 1000, "SVC-COLLECTION"],
    ["bulky", 3000, "SVC-LOOSE"],
    ["long", 2000, "SVC-LOOSE"],
    ["vehicle", 2400, "SVC-VEHICLE"],
  ] as const)
    rules.push({
      id: component,
      component,
      size: "Any",
      amountPesewas,
      enabled: true,
      serviceId,
    });
  const eligibility = {
    binsEach: 2,
    looseItems: 12,
    longestCm: 180,
    longThresholdCm: 120,
    wasteIds: ["WASTE-GEN", "WASTE-GARDEN", "WASTE-BULKY"],
    vehicles: [
      {
        id: "VEH-OPEN",
        scoreLimit: 8,
        wasteIds: ["WASTE-GEN", "WASTE-GARDEN", "WASTE-BULKY"],
      },
      {
        id: "VEH-BOX",
        scoreLimit: 16,
        wasteIds: ["WASTE-GEN", "WASTE-GARDEN", "WASTE-BULKY"],
      },
    ],
  };
  const current: PricingVersion = {
    id: "SAMPLE-PRICE-01",
    name: "B03 current synthetic configuration",
    status: "Current sample",
    effectiveFrom: "2027-02-01",
    effectiveTo: null,
    areaId: "SUB-BA01",
    currency: "GHS",
    sourceId: null,
    reason:
      "Inherited B03 development rates only; not approved commercial terms.",
    author: "Office Admin · fixture",
    rules,
    eligibility,
  };
  return {
    catalogue,
    plans: [
      plan(
        "PLAN-PAYG-01",
        "Pay as you go",
        "Pay as you go",
        null,
        "Configured sample",
      ),
      plan(
        "PLAN-MONTHLY-01",
        "Monthly · four collections",
        "Monthly",
        4,
        "Policy incomplete",
      ),
      plan(
        "PLAN-WEEKLY-01",
        "Weekly plan",
        "Weekly",
        null,
        "Policy incomplete",
      ),
    ],
    pricingVersions: [
      {
        ...current,
        id: "SAMPLE-PRICE-00",
        name: "Historical sample · rates not recorded",
        status: "Historical",
        effectiveFrom: "2027-01-01",
        effectiveTo: "2027-01-31",
        rules: [],
      },
      current,
      {
        ...current,
        id: "SAMPLE-PRICE-02",
        name: "B03 successor draft",
        status: "Draft",
        sourceId: current.id,
        effectiveFrom: "2027-02-22",
        author: "Super Admin · fixture",
        reason: "Proposed medium collection 20 →22; current version unchanged.",
        rules: rules.map((r) =>
          r.component === "collection" && r.size === "Medium"
            ? { ...r, amountPesewas: 2200 }
            : r,
        ),
      },
    ],
  };
}
export function pricingVersionProblems(s: BusinessState, v: PricingVersion) {
  const errors: string[] = [];
  if (!v.id || !v.name.trim() || !v.reason.trim())
    errors.push("Keep a version identity, name and change reason.");
  if (v.currency !== "GHS") errors.push("Only GHS is configured.");
  if (
    !validDate(v.effectiveFrom) ||
    (v.effectiveTo !== null &&
      (!validDate(v.effectiveTo) || v.effectiveTo < v.effectiveFrom))
  )
    errors.push("Use a valid, ordered effective date period.");
  if (
    !s.areas.some((a) => a.id === v.areaId && a.origin === "Configured sample")
  )
    errors.push("Use a configured sample service area.");
  if (!v.rules.length) errors.push("No price components are configured.");
  const signatures = new Set<string>(),
    ids = new Set<string>();
  for (const r of v.rules) {
    if (!r.id || ids.has(r.id)) errors.push("Duplicate price-rule identity.");
    ids.add(r.id);
    if (!Object.keys(componentNames).includes(r.component))
      errors.push("Unknown price component.");
    if (
      !["Small", "Medium", "Large", "Any"].includes(r.size) ||
      (["collection", "washing", "temporary"].includes(r.component)
        ? r.size === "Any"
        : r.size !== "Any")
    )
      errors.push(
        "Use a specific bin size for collection/washing/temporary and Any for visit/load rules.",
      );
    if (r.enabled) {
      const key = r.component + ":" + r.size;
      if (signatures.has(key))
        errors.push(`Conflicting enabled rules: ${key}.`);
      signatures.add(key);
      if (r.amountPesewas === null || !whole(r.amountPesewas))
        errors.push(
          `${componentNames[r.component]}: enter a nonnegative amount with at most two decimal places.`,
        );
      if (
        !s.catalogue.some((c) => c.id === r.serviceId && c.kind === "Service")
      )
        errors.push("A rule references an unknown service.");
      if (r.serviceId !== componentServices[r.component])
        errors.push(
          "The price component must reference its configured service family.",
        );
    }
  }
  return [...new Set(errors)];
}
export function commerceProblems(s: BusinessState, change: CommerceChange) {
  const errors: string[] = [],
    r = change.record;
  if (r.sourceId === r.id)
    errors.push("A revision cannot reference itself as its original.");
  if (!r.id || !r.name.trim() || r.name.length > 120)
    errors.push("Keep a stable identity and a name of 1–120 characters.");
  if (change.kind === "catalogue") {
    const c = change.record,
      old = s.catalogue.find((x) => x.id === c.id);
    if (old?.status === "Configured sample" || c.status !== "Draft")
      errors.push(
        "Original configured catalogue definitions are immutable. Create a separate draft revision.",
      );
    if (!c.code.trim() || !c.description.trim())
      errors.push("A service needs a code and description.");
    if (
      s.catalogue.some(
        (x) =>
          x.id !== c.id &&
          x.code.toLowerCase() === c.code.trim().toLowerCase() &&
          x.id !== c.sourceId &&
          x.sourceId !== c.sourceId,
      )
    )
      errors.push("That catalogue code is already used.");
    if (
      !c.sourceId &&
      s.catalogue.some(
        (x) =>
          x.id !== c.id && x.code.toLowerCase() === c.code.trim().toLowerCase(),
      )
    )
      errors.push("That catalogue code is already used.");
    if (
      c.sourceId &&
      !s.catalogue.some((x) => x.id === c.sourceId && x.kind === c.kind)
    )
      errors.push(
        "The original catalogue definition must exist with the same type.",
      );
  }
  if (change.kind === "plan") {
    const p = change.record,
      old = s.plans.find((x) => x.id === p.id);
    if (p.status !== "Draft" || (old && old.status !== "Draft"))
      errors.push(
        "Original plan terms are immutable. Create a separate draft revision.",
      );
    if (
      !p.description.trim() ||
      !p.services.length ||
      p.services.some(
        (id) => !s.catalogue.some((c) => c.id === id && c.kind === "Service"),
      )
    )
      errors.push("Describe the plan and select known service inclusions.");
    if (p.type === "Monthly" ? p.collections !== 4 : p.collections !== null)
      errors.push(
        p.type === "Monthly"
          ? "The monthly package must include exactly four collections."
          : "No recurring quota is approved for this plan type; leave it unresolved.",
      );
    if (
      !s.pricingVersions.some((v) => v.id === p.pricingVersionId) ||
      !s.areas.some((a) => a.id === p.areaId)
    )
      errors.push("Select an existing pricing version and area.");
    const linked = s.pricingVersions.find((v) => v.id === p.pricingVersionId);
    if (linked && linked.areaId !== p.areaId)
      errors.push(
        "The plan and pricing version must use the same configured area.",
      );
    if (
      linked &&
      p.effectiveFrom &&
      (p.effectiveFrom < linked.effectiveFrom ||
        (linked.effectiveTo && p.effectiveFrom > linked.effectiveTo))
    )
      errors.push(
        "The proposed plan date is outside its linked pricing period.",
      );
    if (new Set(p.services).size !== p.services.length)
      errors.push("Select each included service once.");
    if (p.effectiveFrom !== null && !validDate(p.effectiveFrom))
      errors.push("Use a valid optional effective date.");
    if (
      p.weekday !== null &&
      (!Number.isInteger(p.weekday) ||
        !configAt(
          s,
          p.areaId,
          p.effectiveFrom ?? "2027-02-15",
        )?.weekdays.includes(p.weekday))
    )
      errors.push("Choose a configured available weekday.");
    if (p.type === "Monthly" && p.weekday === null)
      errors.push("Select an available monthly collection weekday.");
    if (p.sourceId && !s.plans.some((x) => x.id === p.sourceId))
      errors.push("Original plan reference is unavailable.");
  }
  if (change.kind === "pricing") {
    const v = change.record,
      old = s.pricingVersions.find((x) => x.id === v.id);
    if (
      (old && old.status !== "Draft" && old.status !== "Proposed") ||
      !["Draft", "Proposed"].includes(v.status)
    )
      errors.push(
        "Published/historical prices are read-only; save a separate draft successor.",
      );
    if (v.sourceId && !s.pricingVersions.some((x) => x.id === v.sourceId))
      errors.push("Original pricing version is unavailable.");
    errors.push(...pricingVersionProblems(s, v));
  }
  return [...new Set(errors)];
}
export function applyCommerceChange(
  s: BusinessState,
  c: CommerceChange,
): BusinessState {
  if (c.kind === "catalogue")
    return {
      ...s,
      catalogue: [...s.catalogue.filter((x) => x.id !== c.record.id), c.record],
    };
  if (c.kind === "plan")
    return {
      ...s,
      plans: [...s.plans.filter((x) => x.id !== c.record.id), c.record],
    };
  return {
    ...s,
    pricingVersions: [
      ...s.pricingVersions.filter((x) => x.id !== c.record.id),
      c.record,
    ],
  };
}
export function calculatePrice(
  s: BusinessState,
  input: QuoteInput,
): QuoteResult {
  const errors: string[] = [],
    lines: QuoteLine[] = [],
    notices = [
      "Synthetic development calculation only. No booking, payment, reservation or entitlement is created.",
    ];
  const blocked = (versionId: string | null): QuoteResult => ({
    status: "Blocked",
    versionId,
    lines: [],
    totalPesewas: null,
    errors: [...new Set(errors)],
    notices,
  });
  if (!validDate(input.date)) {
    errors.push("Choose a valid collection date.");
    return blocked(null);
  }
  const applicable = s.pricingVersions.filter(
    (v) =>
      v.status === "Current sample" &&
      v.areaId === input.areaId &&
      v.effectiveFrom <= input.date &&
      (!v.effectiveTo || v.effectiveTo >= input.date),
  );
  const selectedPlan = s.plans.find((p) => p.id === input.planId);
  const selectedVersion =
    input.versionId ||
    (selectedPlan?.status === "Draft" ? selectedPlan.pricingVersionId : "");
  const v = selectedVersion
    ? s.pricingVersions.find((x) => x.id === selectedVersion)
    : applicable[0];
  if (!selectedVersion && applicable.length !== 1) {
    errors.push(
      applicable.length
        ? "Overlapping active pricing versions; no unique configuration."
        : "No applicable active pricing version.",
    );
    return blocked(null);
  }
  if (!v) {
    errors.push("Pricing version unavailable.");
    return blocked(null);
  }
  if (
    (v.status === "Current sample" || v.status === "Historical") &&
    applicable.length > 1
  ) {
    errors.push(
      "Overlapping active pricing versions; no unique configuration.",
    );
  }
  if (
    v.areaId !== input.areaId ||
    v.effectiveFrom > input.date ||
    (v.effectiveTo !== null && v.effectiveTo < input.date)
  )
    errors.push("Pricing version does not apply to this area/date.");
  if (v.status === "Draft" || v.status === "Proposed")
    notices.push(
      "Draft/proposed version simulation; this version is not active.",
    );
  errors.push(...pricingVersionProblems(s, v));
  if (
    input.versionId &&
    selectedPlan &&
    input.versionId !== selectedPlan.pricingVersionId
  )
    notices.push(
      "Explicit version comparison overrides the plan link for this simulation only.",
    );
  for (const size of binSizes) {
    const q = input.bins[size],
      w = input.washing[size],
      t = input.temporary[size];
    if (!whole(q) || !whole(w) || !whole(t))
      errors.push(
        "Use nonnegative whole bin, washing and temporary quantities.",
      );
    if (q > v.eligibility.binsEach)
      errors.push(
        `${size}: exceeds the explicitly configured synthetic quantity fixture.`,
      );
    if (w > q) errors.push(`${size}: washing quantity exceeds selected bins.`);
    if (t > w)
      errors.push(
        `${size}: optional replacements require eligible washed originals of the same size.`,
      );
    if (
      q > 0 &&
      !s.catalogue.some(
        (c) =>
          c.id === `BIN-${size[0]}` &&
          c.availability === "Available" &&
          c.eligibility === "Sample supported" &&
          c.status === "Configured sample",
      )
    )
      errors.push(`${size} bin is unavailable or unresolved.`);
  }
  const count = binSizes.reduce((n, k) => n + input.bins[k], 0),
    washing = binSizes.reduce((n, k) => n + input.washing[k], 0);
  if (input.branch === "Bins" && count === 0)
    errors.push("Select at least one bin size and quantity.");
  if (!whole(input.looseItems) || !whole(input.longestCm))
    errors.push(
      "Loose quantities and measurements must be nonnegative whole numbers.",
    );
  if (
    input.branch === "Loose load" &&
    (count > 0 || washing > 0 || binSizes.some((k) => input.temporary[k] > 0))
  )
    errors.push(
      "Loose-load and binned collection are separate branches; remove bin/washing/replacement quantities.",
    );
  if (
    input.branch === "Loose load" &&
    (!input.looseItems ||
      input.looseItems > v.eligibility.looseItems ||
      !input.longestCm ||
      input.longestCm > v.eligibility.longestCm)
  )
    errors.push(
      "Loose load is outside the configured synthetic item/measurement fixture.",
    );
  if (
    !input.wasteIds.length ||
    new Set(input.wasteIds).size !== input.wasteIds.length
  )
    errors.push("Select unique waste categories.");
  for (const id of input.wasteIds)
    if (
      !v.eligibility.wasteIds.includes(id) ||
      !s.catalogue.some(
        (c) =>
          c.id === id &&
          c.kind === "Waste" &&
          c.status === "Configured sample" &&
          c.availability === "Available" &&
          c.eligibility === "Sample supported",
      )
    )
      errors.push(
        "Waste classification or vehicle compatibility is unsupported/unresolved.",
      );
  const garden = input.wasteIds.includes("WASTE-GARDEN"),
    bulky = input.wasteIds.includes("WASTE-BULKY");
  if (garden && bulky)
    errors.push("Garden and bulky waste are incompatible in this fixture.");
  if (bulky && input.branch !== "Loose load")
    errors.push("Bulky items require the separate loose-load branch.");
  if (input.branch === "Bins" && input.vehicleId !== "included")
    errors.push(
      "Binned fixture includes transport; optional vehicle choice requires a compatible loose load.",
    );
  if (input.branch === "Loose load") {
    const vehicle = v.eligibility.vehicles.find(
      (x) => x.id === input.vehicleId,
    );
    const score =
      input.looseItems +
      (input.longestCm > v.eligibility.longThresholdCm ? 4 : 0) +
      (bulky ? 4 : 0);
    if (
      !vehicle ||
      !s.catalogue.some(
        (c) =>
          c.id === input.vehicleId &&
          c.kind === "Vehicle" &&
          c.availability === "Available" &&
          c.eligibility === "Sample supported",
      ) ||
      input.wasteIds.some((id) => !vehicle.wasteIds.includes(id)) ||
      score > vehicle.scoreLimit
    )
      errors.push(
        "Vehicle/waste/load compatibility is unknown or outside this explicit synthetic fixture.",
      );
  }
  const day = dayAvailability(s, input.areaId, input.date);
  if (!day.open)
    errors.push(
      "Collection date is unavailable; a surcharge cannot enable it.",
    );
  if (day.remaining === null) errors.push("Collection capacity is unresolved.");
  else if (day.remaining < 1)
    errors.push("No remaining configured collection reservation capacity.");
  if (
    washing > 0 &&
    (day.limits.washing === null ||
      day.limits.washing - day.reserved.washing! < washing)
  )
    errors.push(
      "Selected washing exceeds available configured washing bins, or capacity is unresolved.",
    );
  errors.push(...day.issues);
  const plan = selectedPlan;
  if (plan?.status === "Draft")
    errors.push(...commerceProblems(s, { kind: "plan", record: plan }));
  if (!plan || plan.areaId !== input.areaId)
    errors.push("Select an applicable plan definition.");
  if (input.funding === "Existing included fixture") {
    if (
      plan?.type !== "Monthly" ||
      plan.collections !== 4 ||
      input.branch !== "Bins" ||
      plan.services.length !== 1 ||
      plan.services[0] !== "SVC-COLLECTION"
    )
      errors.push(
        "Included fixture covers monthly base bin collection only; other benefits are unresolved.",
      );
    if (day.override?.mode === "Special date")
      errors.push(
        "Included-plan special-date treatment remains unresolved (O1/O3).",
      );
    if (plan?.weekday !== new Date(input.date + "T12:00:00Z").getUTCDay())
      errors.push(
        "Included fixture requires the selected available monthly weekday.",
      );
  } else if (plan?.type !== "Pay as you go")
    errors.push(
      "Subscription package sale/renewal pricing remains unresolved; use pay-as-you-go or the existing included-collection fixture.",
    );
  if (errors.length) return blocked(v.id);
  function add(
    component: Component,
    size: BinSize | "Any",
    quantity: number,
    label?: string,
  ) {
    if (!quantity) return;
    const rules = v!.rules.filter(
      (r) => r.enabled && r.component === component && r.size === size,
    );
    if (rules.length !== 1 || rules[0].amountPesewas === null) {
      errors.push(
        `Missing or conflicting ${componentNames[component]} pricing (${size}).`,
      );
      return;
    }
    const r = rules[0],
      service = s.catalogue.find((c) => c.id === r.serviceId);
    if (
      !service ||
      service.status !== "Configured sample" ||
      service.availability !== "Available" ||
      service.eligibility !== "Sample supported"
    ) {
      errors.push(
        `${componentNames[component]} service eligibility is unresolved/unavailable.`,
      );
      return;
    }
    const amount = r.amountPesewas!,
      value = amount * quantity;
    if (!whole(value)) {
      errors.push("Calculation exceeds safe integer currency range.");
      return;
    }
    lines.push({
      label:
        label ??
        `${componentNames[component]}${size === "Any" ? "" : ` · ${size}`}`,
      quantity,
      unitPesewas: amount,
      pesewas: value,
    });
  }
  if (input.branch === "Bins")
    for (const size of binSizes) add("collection", size, input.bins[size]);
  else add("loose", "Any", input.looseItems);
  const base = lines.reduce((n, l) => n + l.pesewas, 0);
  if (!whole(base))
    errors.push("Collection components exceed safe integer currency range.");
  for (const size of binSizes) {
    add("washing", size, input.washing[size]);
    add("temporary", size, input.temporary[size]);
  }
  if (day.override?.mode === "Special date") add("special", "Any", 1);
  if (garden) add("garden", "Any", 1);
  if (bulky) add("bulky", "Any", 1);
  if (
    input.branch === "Loose load" &&
    input.longestCm > v.eligibility.longThresholdCm
  )
    add("long", "Any", 1);
  if (input.branch === "Loose load" && input.vehicleId === "VEH-BOX")
    add("vehicle", "Any", 1);
  if (input.funding === "Existing included fixture")
    lines.push({
      label: "Existing included collection fixture · base only",
      quantity: 1,
      unitPesewas: -base,
      pesewas: -base,
    });
  const total = lines.reduce((sum, l) => {
    const next = sum + l.pesewas;
    if (!Number.isSafeInteger(next))
      errors.push("Calculation exceeds safe integer currency range.");
    return next;
  }, 0);
  if (!whole(total)) errors.push("Total exceeds safe integer currency range.");
  return errors.length
    ? blocked(v.id)
    : {
        status: "Calculated sample",
        versionId: v.id,
        lines,
        totalPesewas: total,
        errors: [],
        notices,
      };
}
export function fourDateProposal(
  s: BusinessState,
  p: PlanDefinition,
  month: string,
) {
  if (
    p.type !== "Monthly" ||
    p.collections !== 4 ||
    p.weekday === null ||
    !validDate(month + "-01")
  )
    return [];
  const dates: string[] = [];
  for (let n = 1; n <= 31; n++) {
    const d = `${month}-${String(n).padStart(2, "0")}`;
    if (
      validDate(d) &&
      new Date(d + "T12:00:00Z").getUTCDay() === p.weekday &&
      dayAvailability(s, p.areaId, d).open
    )
      dates.push(d);
  }
  return dates.slice(0, 4);
}
