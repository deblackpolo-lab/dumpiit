import { describe, it, expect } from "vitest";
import {
  calculatePrice,
  parsePesewas,
  money,
  decimalAmount,
  reduceBusiness,
  commerceProblems,
  fourDateProposal,
  seedCommerce,
  projectBookings,
  type QuoteInput,
  type BusinessState,
  type CommerceChange,
  type Actor,
} from "@dumpiit/domain";
import { seedBusiness } from "../data/seed";
import {
  decodeDemo,
  encodeDemo,
  validBusiness,
  DEMO_KEY,
  type StoragePort,
} from "../data/persistence";
import { createWorkspaceStore } from "../data/store";
import { dashboard } from "../data/selectors";
import { legacySnapshot } from "./legacy";
const input = (patch: Partial<QuoteInput> = {}): QuoteInput => ({
  areaId: "SUB-BA01",
  date: "2027-02-16",
  versionId: "",
  planId: "PLAN-PAYG-01",
  funding: "Pay as you go",
  branch: "Bins",
  bins: { Small: 0, Medium: 1, Large: 0 },
  washing: { Small: 0, Medium: 1, Large: 0 },
  temporary: { Small: 0, Medium: 0, Large: 0 },
  wasteIds: ["WASTE-GEN"],
  vehicleId: "included",
  looseItems: 0,
  longestCm: 0,
  ...patch,
});
const actor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: ["read", "configure"],
};
let serial = 0;
function save(s: BusinessState, change: CommerceChange) {
  return reduceBusiness(
    s,
    {
      id: `PRICE-TEST-${++serial}`,
      time: "2027-02-15T10:42:00Z",
      expectedRevision: s.revision,
      type: "commerce",
      change,
      reviewed: true,
    },
    actor,
  );
}
describe("shared integer pricing engine", () => {
  it("computes 20 +15 +7 =42 from the applicable configuration without changing business state", () => {
    const s = seedBusiness(),
      before = JSON.stringify(s),
      q = calculatePrice(s, input());
    expect(q.status).toBe("Calculated sample");
    expect(q.versionId).toBe("SAMPLE-PRICE-01");
    expect(q.lines.map((l) => l.pesewas)).toEqual([2000, 700, 1500]);
    expect(q.totalPesewas).toBe(4200);
    expect(JSON.stringify(s)).toBe(before);
  });
  it("multiplies bin quantities and charges a mixed-load extra only once", () => {
    const s = seedBusiness();
    expect(
      calculatePrice(s, input({ bins: { Small: 0, Medium: 2, Large: 0 } }))
        .totalPesewas,
    ).toBe(6200);
    const q = calculatePrice(
      s,
      input({ wasteIds: ["WASTE-GEN", "WASTE-GARDEN"] }),
    );
    expect(q.totalPesewas).toBe(5200);
    expect(q.lines.filter((l) => l.label === "Garden load extra")).toHaveLength(
      1,
    );
  });
  it("separates washing and optional replacement without a second temporary rubbish charge", () => {
    const q = calculatePrice(
      seedBusiness(),
      input({ temporary: { Small: 0, Medium: 1, Large: 0 } }),
    );
    expect(q.totalPesewas).toBe(5000);
    expect(
      q.lines.filter((l) => l.label.includes("retrieval + rubbish included")),
    ).toHaveLength(1);
    const noWash = calculatePrice(
      seedBusiness(),
      input({ washing: { Small: 0, Medium: 0, Large: 0 } }),
    );
    expect(noWash.totalPesewas).toBe(3500);
    expect(noWash.lines.some((l) => /washing|temporary/i.test(l.label))).toBe(
      false,
    );
  });
  it("prices size-specific subsets: 84 +15 +11 +5 =115", () => {
    expect(
      calculatePrice(
        seedBusiness(),
        input({
          bins: { Small: 1, Medium: 2, Large: 1 },
          washing: { Small: 1, Medium: 1, Large: 0 },
          temporary: { Small: 1, Medium: 0, Large: 0 },
        }),
      ).totalPesewas,
    ).toBe(11500);
  });
  it.each([
    { bins: { Small: 0, Medium: 0, Large: 0 } },
    { bins: { Small: 0, Medium: -1, Large: 0 } },
    { bins: { Small: 0, Medium: 1.5, Large: 0 } },
    { bins: { Small: 0, Medium: 3, Large: 0 } },
    { washing: { Small: 1, Medium: 1, Large: 0 } },
    { temporary: { Small: 0, Medium: 2, Large: 0 } },
    { wasteIds: ["WASTE-DETAIL-1"] },
    { wasteIds: ["WASTE-GARDEN", "WASTE-BULKY"] },
    { vehicleId: "VEH-BOX" },
    { date: "2027-02-18" },
    { date: "2027-02-15" },
    { areaId: "UNKNOWN" },
  ] as Partial<QuoteInput>[])(
    "blocks invalid input with no fabricated total: %j",
    (patch) => {
      const q = calculatePrice(seedBusiness(), input(patch));
      expect(q.status).toBe("Blocked");
      expect(q.totalPesewas).toBeNull();
      expect(q.lines).toEqual([]);
      expect(q.errors.length).toBeGreaterThan(0);
    },
  );
  it("checks washing capacity independently from collection slots", () => {
    const q = calculatePrice(
      seedBusiness(),
      input({
        bins: { Small: 1, Medium: 2, Large: 0 },
        washing: { Small: 1, Medium: 2, Large: 0 },
      }),
    );
    expect(q.errors.join()).toMatch(/washing exceeds/);
    expect(q.totalPesewas).toBeNull();
  });
  it("requires the selected surcharge and rejects duplicate/conflicting rules", () => {
    const s = seedBusiness(),
      v = s.pricingVersions[1];
    const missing = {
      ...s,
      pricingVersions: s.pricingVersions.map((x) =>
        x.id === v.id
          ? { ...x, rules: x.rules.filter((r) => r.component !== "special") }
          : x,
      ),
    };
    expect(calculatePrice(missing, input()).errors.join()).toMatch(
      /Missing.*Special date/,
    );
    const duplicate = {
      ...s,
      pricingVersions: s.pricingVersions.map((x) =>
        x.id === v.id
          ? { ...x, rules: [...x.rules, { ...x.rules[1], id: "DUPLICATE" }] }
          : x,
      ),
    };
    expect(calculatePrice(duplicate, input()).errors.join()).toMatch(
      /Conflicting enabled/,
    );
    expect(calculatePrice(duplicate, input()).totalPesewas).toBeNull();
  });
  it("uses only explicit loose-load compatibility and one upgrade difference", () => {
    const loose = input({
        date: "2027-02-19",
        branch: "Loose load",
        bins: { Small: 0, Medium: 0, Large: 0 },
        washing: { Small: 0, Medium: 0, Large: 0 },
        looseItems: 6,
        longestCm: 60,
        wasteIds: ["WASTE-BULKY"],
        vehicleId: "VEH-BOX",
      }),
      q = calculatePrice(seedBusiness(), loose);
    expect(q.totalPesewas).toBe(11400);
    expect(q.lines.map((l) => l.pesewas)).toEqual([6000, 3000, 2400]);
    expect(
      calculatePrice(seedBusiness(), { ...loose, vehicleId: "VEH-OPEN" })
        .totalPesewas,
    ).toBeNull();
  });
  it("previews existing monthly base coverage without changing entitlements", () => {
    const s = seedBusiness(),
      before = JSON.stringify(s),
      q = calculatePrice(
        s,
        input({
          date: "2027-02-19",
          planId: "PLAN-MONTHLY-01",
          funding: "Existing included fixture",
        }),
      );
    expect(q.totalPesewas).toBe(700);
    expect(q.lines.map((l) => l.pesewas)).toEqual([2000, 700, -2000]);
    expect(JSON.stringify(s)).toBe(before);
    expect(
      calculatePrice(
        s,
        input({
          planId: "PLAN-MONTHLY-01",
          funding: "Existing included fixture",
        }),
      ).errors.join(),
    ).toMatch(/O1\/O3/);
    expect(
      calculatePrice(s, input({ planId: "PLAN-WEEKLY-01" })).totalPesewas,
    ).toBeNull();
  });
  it("selects applicable versions, permits explicit draft simulations and blocks active overlaps", () => {
    const s = seedBusiness();
    expect(
      calculatePrice(s, input({ versionId: "SAMPLE-PRICE-02" })).totalPesewas,
    ).toBeNull();
    const q = calculatePrice(
      s,
      input({ versionId: "SAMPLE-PRICE-02", date: "2027-02-26" }),
    );
    expect(q.totalPesewas).toBe(2900);
    expect(q.notices.join()).toMatch(/not active/);
    const overlap = {
      ...s,
      pricingVersions: [
        ...s.pricingVersions,
        { ...s.pricingVersions[1], id: "OVERLAP" },
      ],
    };
    expect(calculatePrice(overlap, input()).errors.join()).toMatch(
      /Overlapping active/,
    );
    expect(
      calculatePrice(overlap, input({ versionId: "SAMPLE-PRICE-01" }))
        .totalPesewas,
    ).toBeNull();
  });
  it("uses the linked pricing version for a draft plan and never falls back outside its effective dates", () => {
    const s = seedBusiness(),
      p = {
        ...s.plans[0],
        id: "DRAFT-PLAN-LINK",
        sourceId: s.plans[0].id,
        status: "Draft" as const,
        pricingVersionId: "SAMPLE-PRICE-02",
      };
    const state = { ...s, plans: [...s.plans, p] },
      q = calculatePrice(state, input({ planId: p.id, date: "2027-02-26" }));
    expect(q.versionId).toBe("SAMPLE-PRICE-02");
    expect(q.totalPesewas).toBe(2900);
    expect(
      calculatePrice(state, input({ planId: p.id })).totalPesewas,
    ).toBeNull();
  });
  it("parses integer cents exactly and rejects fractional pesewas, negative or unsafe amounts", () => {
    expect(parsePesewas("0.29")).toBe(29);
    expect(parsePesewas("12.3")).toBe(1230);
    expect(parsePesewas("0002.09")).toBe(209);
    for (const text of ["1.005", "-1", "NaN", "1e3", "", "90071992547409.92"])
      expect(parsePesewas(text)).toBeNull();
    expect(parsePesewas("90071992547409.91")).toBe(Number.MAX_SAFE_INTEGER);
    expect(decimalAmount(Number.MAX_SAFE_INTEGER)).toBe("90071992547409.91");
    expect(money(Number.MAX_SAFE_INTEGER)).toBe("GH₵90,071,992,547,409.91");
  });
  it("rejects unsafe intermediate sums even if an included credit could cancel them", () => {
    const s = seedBusiness(),
      huge = {
        ...s,
        pricingVersions: s.pricingVersions.map((v) =>
          v.id === "SAMPLE-PRICE-01"
            ? {
                ...v,
                rules: v.rules.map((r) =>
                  r.component === "collection"
                    ? { ...r, amountPesewas: Number.MAX_SAFE_INTEGER }
                    : r,
                ),
              }
            : v,
        ),
      };
    expect(
      calculatePrice(
        huge,
        input({
          date: "2027-02-19",
          funding: "Existing included fixture",
          planId: "PLAN-MONTHLY-01",
          bins: { Small: 1, Medium: 1, Large: 0 },
        }),
      ).totalPesewas,
    ).toBeNull();
  });
});
describe("configuration integrity and persistence", () => {
  it("saves proposals without changing original prices, bookings, payments or obligations", () => {
    const s = seedBusiness(),
      v = s.pricingVersions[1],
      draft = {
        ...v,
        id: "NEW-VERSION",
        status: "Draft" as const,
        sourceId: v.id,
        name: "New synthetic price",
        rules: v.rules.map((r) =>
          r.component === "collection" && r.size === "Medium"
            ? { ...r, amountPesewas: 2500 }
            : r,
        ),
      },
      saved = save(s, { kind: "pricing", record: draft });
    expect(saved.result.ok).toBe(true);
    for (const key of ["bookings", "payments", "bins", "plans"] as const)
      expect(saved.state[key]).toBe(s[key]);
    expect(saved.state.pricingVersions.find((x) => x.id === v.id)).toBe(v);
    expect(
      projectBookings(saved.state)
        .find((b) => b.id === "COL-B01-03")
        ?.charges.map((c) => c.pesewas),
    ).toEqual([2000, 1500, 700]);
    expect(dashboard(projectBookings(saved.state), saved.state).received).toBe(
      8200,
    );
    const proposed = save(saved.state, {
      kind: "pricing",
      record: { ...draft, status: "Proposed" },
    });
    expect(proposed.result.ok).toBe(true);
    expect(calculatePrice(proposed.state, input()).totalPesewas).toBe(4200);
    expect(
      save(s, { kind: "pricing", record: { ...v, name: "Mutated" } }).result.ok,
    ).toBe(false);
  });
  it("allows exactly four monthly collections with no inferred weekly quota", () => {
    const s = seedBusiness(),
      original = s.plans.find((p) => p.type === "Monthly")!,
      p = {
        ...original,
        id: "MONTHLY-DRAFT",
        sourceId: original.id,
        status: "Draft" as const,
      };
    expect(
      save(s, { kind: "plan", record: { ...p, collections: 5 } }).result.ok,
    ).toBe(false);
    expect(save(s, { kind: "plan", record: p }).result.ok).toBe(true);
    expect(
      save(s, {
        kind: "plan",
        record: { ...p, type: "Weekly", collections: 4 },
      }).result.ok,
    ).toBe(false);
    expect(fourDateProposal(s, p, "2027-04")).toEqual([
      "2027-04-02",
      "2027-04-09",
      "2027-04-16",
      "2027-04-23",
    ]);
    expect(s.plans.find((x) => x.id === original.id)).toBe(original);
  });
  it("validates service drafts without mutating configured definitions", () => {
    const s = seedBusiness(),
      original = s.catalogue[0],
      c = {
        ...original,
        id: "NEW",
        status: "Draft" as const,
        sourceId: original.id,
        availability: "Unavailable" as const,
      };
    expect(save(s, { kind: "catalogue", record: c }).result.ok).toBe(true);
    expect(
      save(s, {
        kind: "catalogue",
        record: { ...original, availability: "Unavailable" },
      }).result.ok,
    ).toBe(false);
    expect(
      commerceProblems(s, {
        kind: "catalogue",
        record: { ...c, id: "OTHER", sourceId: null, description: "" },
      }).length,
    ).toBeGreaterThan(0);
  });
  it("migrates v1 without reset/repricing and writes v4 only on a later accepted action", () => {
    const s = seedBusiness(),
      legacy = legacySnapshot(s, 1) as Partial<BusinessState>;
    delete legacy.catalogue;
    delete legacy.plans;
    delete legacy.pricingVersions;
    legacy.revision = 9;
    legacy.pendingSync = 2;
    legacy.bookings = legacy.bookings!.map((b) => {
      const row = { ...b };
      delete row.pricingReference;
      delete row.planDefinitionId;
      delete row.serviceDefinitionIds;
      return row;
    });
    let raw = JSON.stringify({
        version: 1,
        dataset: "dumpiit-synthetic-demo",
        business: legacy,
      }),
      writes = 0;
    const before = raw,
      storage: StoragePort = {
        getItem: () => raw,
        setItem: (_key, v) => {
          raw = v;
          writes++;
        },
      },
      store = createWorkspaceStore(storage),
      migrated = store.getSnapshot().business;
    expect(store.getSnapshot().storageIssue).toBeNull();
    expect(migrated.revision).toBe(9);
    expect(migrated.pendingSync).toBe(2);
    expect(raw).toBe(before);
    expect(writes).toBe(0);
    expect(migrated.assignments).toEqual(legacy.assignments);
    for (const p of legacy.payments!)
      expect(migrated.payments.find((x) => x.id === p.id)).toEqual(p);
    for (const b of legacy.bins!)
      expect(migrated.bins.find((x) => x.id === b.id)).toMatchObject(b);
    expect(migrated.catalogue).toEqual(seedCommerce().catalogue);
    const v = {
      ...migrated.pricingVersions[1],
      id: "MIGRATED-DRAFT",
      status: "Draft" as const,
      sourceId: "SAMPLE-PRICE-01",
    };
    expect(
      store.execute({
        id: "MIGRATION-SAVE",
        expectedRevision: 9,
        time: "2027-02-15T10:44:00Z",
        type: "commerce",
        change: { kind: "pricing", record: v },
        reviewed: true,
      }).ok,
    ).toBe(true);
    expect(writes).toBe(1);
    expect(JSON.parse(raw).version).toBe(14);
    expect(decodeDemo(raw).pendingSync).toBe(2);
    expect(store.reset().ok).toBe(true);
    expect(decodeDemo(raw)).toEqual(seedBusiness());
  });
  it("rejects corrupted v2 pricing data and retains deterministic reset", () => {
    const s = seedBusiness();
    expect(validBusiness(s)).toBe(true);
    expect(
      validBusiness({
        ...s,
        plans: s.plans.map((p) =>
          p.type === "Monthly" ? { ...p, collections: 5 } : p,
        ),
      }),
    ).toBe(false);
    expect(() =>
      decodeDemo(
        JSON.stringify({
          version: 2,
          dataset: "dumpiit-synthetic-demo",
          business: { ...s, pricingVersions: [] },
        }),
      ),
    ).toThrow();
    expect(JSON.parse(encodeDemo(s)).version).toBe(14);
    expect(DEMO_KEY).toBe("dumpiit.admin.synthetic.v1");
  });
  it("rechecks permission, revision, review and idempotency for draft commands", () => {
    const s = seedBusiness(),
      change: CommerceChange = {
        kind: "pricing",
        record: { ...s.pricingVersions[2], name: "Reviewed synthetic draft" },
      },
      cmd = {
        id: "GUARD",
        expectedRevision: 0,
        time: "2027-02-15",
        type: "commerce" as const,
        change,
        reviewed: true,
      };
    expect(
      reduceBusiness(s, cmd, { ...actor, permissions: ["read"] }).result.ok,
    ).toBe(false);
    expect(
      reduceBusiness(s, { ...cmd, reviewed: false }, actor).result.ok,
    ).toBe(false);
    const accepted = reduceBusiness(s, cmd, actor);
    expect(accepted.result.ok).toBe(true);
    expect(reduceBusiness(accepted.state, cmd, actor).result.duplicate).toBe(
      true,
    );
    expect(
      reduceBusiness(accepted.state, { ...cmd, id: "STALE" }, actor).result.ok,
    ).toBe(false);
  });
});

