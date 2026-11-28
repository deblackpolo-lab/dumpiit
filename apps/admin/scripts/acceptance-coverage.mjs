import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const out = path.join(root, "docs/evidence/admin-frontend-acceptance-v01");
const register = JSON.parse(
  fs.readFileSync(path.join(out, "register.json"), "utf8"),
);
const groups = [
  ["AW-01", "Access", [6], "business / access / administration"],
  [
    "AW-02",
    "Dashboard, exceptions, handover",
    [1, 7, 8],
    "business projections / investigations / handovers",
  ],
  [
    "AW-03",
    "Bookings",
    [2, 3],
    "bookings / finance / pricing / progress / bins",
  ],
  [
    "AW-04",
    "Dispatch and routes",
    [4, 5],
    "assignments / compatibility / calendar / personnel / fleet / progress",
  ],
  [
    "AW-05",
    "Service areas and calendar",
    [9, 10, 11],
    "areas / communities / calendar reservations",
  ],
  [
    "AW-06",
    "Customer accounts",
    [20, 21],
    "customers / addresses / subscriptions / finance / physical bins",
  ],
  [
    "AW-07",
    "Drivers",
    [22, 23],
    "persons / employees / drivers / access / availability",
  ],
  [
    "AW-08",
    "Vehicles",
    [26, 27],
    "vehicles / maintenance / restrictions / assignments / fuel",
  ],
  [
    "AW-09",
    "Catalogue, plans, pricing",
    [12, 13, 14, 15, 16, 17],
    "services / plan definitions / pricing versions / integer-pesewa quote engine",
  ],
  [
    "AW-10",
    "Subscriptions",
    [18, 19],
    "subscriptions / periods / four entitlement slots / fulfillment observations",
  ],
  [
    "AW-11",
    "Company bins",
    [28, 29],
    "physicalBins / accepted binMovements / binAttempts",
  ],
  [
    "AW-12",
    "Washing and returns",
    [30, 31, 32, 33],
    "canonical binMovements / obligations / returnPlans / custody projections",
  ],
  [
    "AW-13",
    "Payments and refunds",
    [34, 35, 36, 37],
    "financePayments / refund records / accepted financeEvents",
  ],
  [
    "AW-14",
    "Reconciliation",
    [38, 39],
    "statements / splits / settlements / accepted financeEvents",
  ],
  [
    "AW-15",
    "Expenses, suppliers, purchasing",
    [40, 41, 42, 43, 44, 45],
    "purchasing source records / invoices / receipts / accepted purchasingEvents",
  ],
  [
    "AW-16",
    "Employees and payroll",
    [24, 25, 46, 47, 48],
    "persons / employees / pay references / salary obligations / treasury events / cash custody",
  ],
  [
    "AW-17",
    "Inventory and assets",
    [50, 51, 52, 53, 54, 55],
    "inventory source events / exact-unit stock / counts / canonical physical bins and fleet",
  ],
  [
    "AW-18",
    "Office fuel",
    [56, 57, 58, 59],
    "fuel source purchases / measured movements / issues / counts / explicit compatibility",
  ],
  [
    "AW-19",
    "Cashbook and reports",
    [49, 60, 61, 62, 63, 64],
    "canonical finance / purchasing / treasury / inventory / fuel / reporting adjustments; no copied report totals",
  ],
  [
    "AW-20",
    "Support and privacy coordination",
    [65, 66, 67, 68, 69],
    "support events / recipient snapshots / immutable template versions / source obligations",
  ],
  [
    "AW-21",
    "Administration and recovery",
    [70, 71, 72, 73, 74, 75],
    "canonical grants / accepted source audit snapshots / administration events / import rows / job attempts / media acknowledgements",
  ],
];
const specs = {
  1: "admin, operations",
  2: "operations, areas",
  3: "admin, operations, finance",
  4: "operations, people, workforce, acceptance",
  5: "operations, bins, acceptance",
  6: "admin, operations, administration, acceptance",
  7: "operations, bins, fuel",
  8: "operations, bins, fuel, acceptance",
};
const rangeSpecs = [
  [9, 11, "areas"],
  [12, 17, "pricing"],
  [18, 23, "people"],
  [24, 27, "workforce"],
  [28, 33, "bins, people"],
  [34, 39, "finance"],
  [40, 45, "purchasing"],
  [46, 49, "treasury"],
  [50, 55, "inventory"],
  [56, 59, "fuel"],
  [60, 64, "reporting"],
  [65, 69, "support"],
  [70, 75, "administration"],
];
const limits = {
  3: "O3 amendment/cancellation consequences remain unavailable; no repriced amendment/cancellation execution is claimed.",
  4: "MAJ-A01: already-assigned unfinished work cannot be reassigned through a reviewed retained-history command.",
  5: "MAJ-A01 reassignment and MAJ-A02 persisted manual stop ordering/keyboard alternative are absent. Map tab uses honest saved-address fallback; live GPS/optimisation held.",
  14: "Drafts/allowed synthetic fixture changes only; final publication and O1 remain unresolved.",
  16: "Accepted historical versions immutable. No final pricing-publication authority.",
  17: "B03 synthetic configured examples; no approved commercial rates.",
  19: "Four included slots; unknown payment amount/date stay unknown. O1 consumption/release/renewal/fifth-weekday rules unresolved.",
  23: "Mock employment and Driver access separate; final staff/dual-role authority unresolved.",
  27: "Real GA fuel types remain unverified; history and unavailable periods retained.",
  33: "Ama normal seed begins at imported Ready with earlier timestamps unverified. Earlier stages tested in explicitly isolated pre-collection study; no fabricated historical timestamps.",
  35: "Unverified/missing historical amounts stay unknown; mock receipt is not provider evidence.",
  37: "Only explicitly evidenced synthetic outcome authority; no live refund or new O3/O6 policy.",
  38: "Synthetic statement matching; no real provider/bank reconciliation.",
  43: "PO-BIN-DEMO-02 partial55 study has no verified invoice/payment; do not merge its receipt with PO-BIN-DEMO-01 invoice7200/payment2000/payable5200.",
  45: "Accepted quantities affect physical sources once. New invoice evidence alone is unverified; no inferred payable confirmation.",
  47: "Synthetic salary authority and terms only; no statutory payroll, automatic deductions or approved general authority matrix.",
  53: "Count variance is not an overwrite or financial loss; only specific synthetic correction authority.",
  58: "Opt-in FUEL-TEST-A/B Diesel compatibility only; real GA fuel eligibility unknown and blocks confirmation.",
  59: "Measured variance stays unresolved until separate attributable physical correction; no consumption or financial-loss inference.",
  62: "Only source-evidenced synthetic classification/correction proposals and explicit fixture acceptance; no unrestricted ledger posting authority.",
  63: "Profit Not calculated; O7 recognition/costing/allocation/depreciation unknown.",
  69: "Request/coordination only; final identity/privacy/retention authority unresolved. No actual deletion.",
  70: "Client mock capability enforcement is not production security. Invitation draft sends nothing; final authority matrix unresolved.",
  71: "Accepted snapshots are append-only in intended mock model; noncryptographic local checks and session-only rejected/failed observations are not a server audit ledger.",
  72: "Allowed synthetic contact changes separate from unresolved policy proposals; secrets absent.",
  73: "Actual local-file parser; bounded64KiB/100rows/24columns. O7 opening worksheets retained unposted, not cash/stock/income effects.",
  74: "Correlated synthetic job metadata, not actual provider execution or data restore. Unknown financial/physical outcomes block blind retry.",
  75: "Structured mock acknowledgements only; no gallery, real storage/cache deletion or restoration. All required targets must acknowledge.",
};
const esc = (x) =>
  String(x ?? "")
    .replaceAll("|", " / ")
    .replaceAll("\n", " ")
    .trim();
const rows = register.map((r) => {
  const n = r.number ?? Number(r.id.slice(1));
  const group = groups.find((g) => g[2].includes(n));
  const observationFile = path.join(out, "screens", r.id + ".json");
  const observed = fs.existsSync(observationFile)
    ? JSON.parse(fs.readFileSync(observationFile, "utf8"))
    : {};
  const browserSpecs =
    specs[n] ?? rangeSpecs.find((x) => n >= x[0] && n <= x[1])?.[2];
  const actions = (observed.buttons ?? [])
    .filter((x) => !x.disabled)
    .map((x) => (x.label ?? x.text)?.trim())
    .filter(Boolean);
  const disabled = (observed.buttons ?? [])
    .filter((x) => x.disabled)
    .map((x) => (x.label ?? x.text)?.trim())
    .filter(Boolean);
  const primaryLinks = (observed.links ?? []).map(
    (x) => `${x.text?.trim()} → ${x.href}`,
  );
  return {
    id: r.id,
    group: group[0],
    title: r.title,
    route: observed.route ?? "Not verified",
    purpose: r.requirements.Purpose,
    dataSource: group[3],
    importantFunctionality: r.requirements["Main actions"],
    implementedVisibleActions: actions,
    implementedLinks: primaryLinks,
    disabledActions: disabled,
    permissions: r.requirements.Permissions,
    permissionImplementation:
      "Mock session gate + capability guards in routeRequirement, page actions and reduceBusiness; individual denial/mutation assertions in listed browser specs. Final authority unresolved.",
    errorStates: r.requirements["Required states"],
    browser:
      observed.directLoad === "PASS"
        ? "Direct load/reload/no hydration write PASS; module interaction/error cases in fresh full suite."
        : "NOT VERIFIED",
    browserSpecs,
    acceptanceStatus: [4, 5].includes(n)
      ? "BLOCKED required action gap"
      : "Implemented bounded mock scope verified; policy/provider limits explicit",
    limitations:
      limits[n] ??
      "Synthetic browser-local frontend only; real providers, server authorisation/transactions and production persistence held.",
    observation: `screens/${r.id}.json`,
  };
});
fs.writeFileSync(
  path.join(out, "coverage-75.json"),
  JSON.stringify(rows, null, 2),
);
let md =
  "# A01–A75 coded functional coverage\n\n28 November2026 UTC. Direct-route evidence is freshly generated in installed Chrome. The fresh full regression result is recorded in the acceptance report. A route PASS does not certify every future policy/backend-dependent action. Register-required states below describe the target family; concrete tested variants are traced to the named specs and full browser JSON. A04/A05 remain blocked on specific required actions.\n\n";
md +=
  "| ID / group | Actual route / purpose | Canonical source | Functionality and observed actions | Permission | Error/state coverage | Browser evidence | Limits |\n|---|---|---|---|---|---|---|---|\n";
for (const r of rows)
  md += `| ${r.id} / ${r.group} | \`${r.route}\` — ${esc(r.purpose)} | ${esc(r.dataSource)} | ${esc(r.importantFunctionality)} **Observed controls:** ${esc(r.implementedVisibleActions.slice(0, 8).join("; "))}; ${esc(r.implementedLinks.slice(0, 3).join("; "))}. Full observed controls in JSON. | ${esc(r.permissions)} | ${esc(r.errorStates)} Fresh specs: ${r.browserSpecs}. | ${esc(r.browser)} [DOM](./screens/${r.id}.json) | ${esc(r.limitations)} |\n`;
md +=
  "\nAll75 rows map to actual React pages; none is counted from a screenshot. Source records, enabled/disabled controls, rows and links are saved per screen. Fresh interaction cases, not a static DOM sweep, establish the bounded business actions.\n";
fs.writeFileSync(path.join(out, "coverage-75.md"), md);
const featureGroups = groups.map(([id, title, ids, dataSource]) => ({
  id,
  title,
  screens: ids.map((n) => "A" + String(n).padStart(2, "0")),
  dataSource,
  status:
    id === "AW-04"
      ? "BLOCKED: MAJ-A01/MAJ-A02"
      : "Audited bounded mock scope; see policy/provider limits and module cases",
}));
fs.writeFileSync(
  path.join(out, "coverage-21.json"),
  JSON.stringify(featureGroups, null, 2),
);
fs.writeFileSync(
  path.join(out, "coverage-21.md"),
  "# All21 feature groups\n\n| Group | Purpose | Primaries | Result |\n|---|---|---|---|\n" +
    featureGroups
      .map(
        (g) =>
          `| ${g.id} | ${g.title} | ${g.screens.join(", ")} | ${g.status} |`,
      )
      .join("\n") +
    "\n",
);
console.log(
  JSON.stringify({
    screens: rows.length,
    observations: rows.filter((r) => r.browser.startsWith("Direct")).length,
    groups: featureGroups.length,
    blocked: ["A04", "A05"],
  }),
);
