import {
  reduceBusiness,
  type Actor,
  type BusinessState,
  type Command,
} from "./business";
import { defaultEmployment } from "./workforce";
import { projectPurchasing } from "./purchasing";
import { inventoryRecords } from "./inventory";
import { adminId, adminSeal, adminText } from "./adminUtil";

export const importCategories = [
  "Customers",
  "Service addresses",
  "Employees",
  "Drivers",
  "Vehicles",
  "Company bins",
  "Suppliers",
  "Consumable stock",
  "Reusable equipment",
  "Opening balances",
] as const;
export type ImportCategory = (typeof importCategories)[number];
export const importFields: Record<ImportCategory, readonly string[]> = {
  Customers: ["id", "name", "email", "areaId", "address"],
  "Service addresses": ["id", "customerId", "label", "areaId", "address"],
  Employees: ["id", "personId", "name", "email"],
  Drivers: ["id", "employeeId"],
  Vehicles: ["id", "registration", "name"],
  "Company bins": ["id", "size", "unit"],
  Suppliers: ["id", "name", "email", "reference"],
  "Consumable stock": ["id", "name", "unit"],
  "Reusable equipment": ["id", "name"],
  "Opening balances": [
    "id",
    "kind",
    "accountId",
    "amountPesewas",
    "quantity",
    "unit",
    "sourceReference",
  ],
};
export interface ImportInput {
  batchId: string;
  category: ImportCategory;
  filename: string;
  content: string;
  mapping: Record<string, string>;
  acknowledged: boolean;
  note: string;
  fingerprint: string;
}
export interface ParsedCsv {
  headers: string[];
  rows: string[][];
}
export function parseSyntheticCsv(content: string): ParsedCsv {
  if (
    typeof content !== "string" ||
    new TextEncoder().encode(content).length > 65536 ||
    !content.trim()
  )
    throw Error("Use a nonempty UTF-8 CSV of at most64KiB.");
  const source = content.replace(/^\uFEFF/, "");
  const records: string[][] = [];
  let row: string[] = [],
    field = "",
    quoted = false,
    closed = false;
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (quoted) {
      if (c === '"') {
        if (source[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          quoted = false;
          closed = true;
        }
      } else field += c;
    } else if (c === '"') {
      if (field || closed) throw Error("Malformed CSV quote.");
      quoted = true;
    } else if (c === "," || c === "\r" || c === "\n") {
      row.push(field);
      field = "";
      closed = false;
      if (c !== ",") {
        if (c === "\r" && source[i + 1] === "\n") i++;
        if (row.some((v) => v.length)) records.push(row);
        row = [];
      }
    } else {
      if (closed) throw Error("Unexpected text after a closing CSV quote.");
      field += c;
    }
    if (field.length > 1500 || row.length > 24 || records.length > 101)
      throw Error("CSV limit:100 rows,24 columns,1500 characters per field.");
  }
  if (quoted) throw Error("Unclosed CSV quote.");
  row.push(field);
  if (row.some((v) => v.length)) records.push(row);
  const headers = records.shift()?.map((h) => h.trim()) ?? [];
  if (
    !headers.length ||
    headers.length > 24 ||
    new Set(headers).size !== headers.length ||
    headers.some(
      (h) =>
        !adminId("H-" + h) ||
        ["__proto__", "constructor", "prototype"].includes(h),
    )
  )
    throw Error("CSV headers must be unique, nonempty safe field names.");
  if (
    records.length > 100 ||
    !records.length ||
    records.some((r) => r.length !== headers.length)
  )
    throw Error(
      "Use1–100 CSV rows with the same number of columns as the header.",
    );
  return { headers, rows: records };
}
export interface ImportRow {
  index: number;
  id: string;
  status:
    | "Accepted candidate"
    | "Duplicate skipped"
    | "Invalid rejected"
    | "Review required";
  message: string;
  fields: Record<string, string>;
  target: string;
}
export const importFingerprint = (s: BusinessState, category: ImportCategory) =>
  adminSeal({
    revision: s.revision,
    category,
    customers: s.customers.map((x) => x.id),
    employees: s.employees.map((x) => x.id),
    vehicles: s.vehicles.map((x) => x.registration),
    bins: s.physicalBins.map((x) => x.id),
  });
const email = (s: string) => /^[^\s@]+@(?:[\w.-]+\.)?example\.test$/.test(s);
const existing = (s: BusinessState, c: ImportCategory, id: string) =>
  c === "Customers"
    ? s.customers.some((x) => x.id === id)
    : c === "Service addresses"
      ? s.addresses.some((x) => x.id === id)
      : c === "Employees"
        ? s.employees.some((x) => x.id === id)
        : c === "Drivers"
          ? s.drivers.some((x) => x.id === id)
          : c === "Vehicles"
            ? s.vehicles.some((x) => x.id === id)
            : c === "Company bins"
              ? s.physicalBins.some((x) => x.id === id)
              : c === "Suppliers"
                ? projectPurchasing(s).suppliers.some((x) => x.id === id)
                : c === "Consumable stock"
                  ? inventoryRecords(s).items.some((x) => x.id === id)
                  : c === "Reusable equipment"
                    ? inventoryRecords(s).equipment.some((x) => x.id === id)
                    : s.administrationEvents.some(
                        (e) =>
                          e.change.kind === "import-accept" &&
                          e.change.input.category === "Opening balances" &&
                          e.importRows?.some(
                            (r) =>
                              r.id === id && r.status === "Review required",
                          ),
                      );
type ImportCommand = Extract<
  Command,
  { type: "people" | "workforce" | "bin" | "purchasing" | "inventory" }
>;
function commandFor(
  s: BusinessState,
  category: ImportCategory,
  f: Record<string, string>,
  meta: { id: string; time: string; expectedRevision: number },
): ImportCommand | null {
  const reason =
    "Synthetic CSV source import; existing identities and obligations retained.";
  const area = s.areas.find((a) => a.id === f.areaId),
    community = s.communities.find((c) => c.id === area?.communityId);
  const location = {
    address: f.address ?? "",
    community: community?.name ?? "",
    subarea: area?.name ?? "",
  };
  if (category === "Customers")
    return {
      ...meta,
      type: "people",
      reviewed: true,
      change: {
        kind: "customer",
        record: {
          id: f.id,
          name: f.name,
          email: f.email,
          phone: "",
          type: "Household",
          areaId: f.areaId,
          location,
          primaryAddressId: "ADDR-" + f.id,
          status: "Active sample",
          notes: reason,
        },
        addresses: [
          {
            id: "ADDR-" + f.id,
            customerId: f.id,
            label: "Imported service address",
            areaId: f.areaId,
            location,
          },
        ],
        reason,
      },
    };
  if (category === "Service addresses") {
    const customer = s.customers.find((c) => c.id === f.customerId);
    if (!customer) throw Error("Customer identity is unavailable.");
    return {
      ...meta,
      type: "people",
      reviewed: true,
      change: {
        kind: "customer",
        record: customer,
        addresses: [
          ...s.addresses.filter((a) => a.customerId === customer.id),
          {
            id: f.id,
            customerId: customer.id,
            label: f.label,
            areaId: f.areaId,
            location,
          },
        ],
        reason,
      },
    };
  }
  if (category === "Employees")
    return {
      ...meta,
      type: "workforce",
      reviewed: true,
      change: {
        kind: "employee",
        record: {
          ...defaultEmployment("Imported employee"),
          id: f.id,
          personId: f.personId,
          status: "Active sample",
          payrollReference: null,
        },
        person: { id: f.personId, name: f.name, email: f.email },
        reason,
      },
    };
  if (category === "Vehicles")
    return {
      ...meta,
      type: "workforce",
      reviewed: true,
      change: {
        kind: "vehicle",
        record: {
          id: f.id,
          registration: f.registration,
          name: f.name,
          companyOwned: true,
          available: false,
          status: "Draft",
          category: null,
          odometerKm: null,
          fuelType: null,
          fuelVerified: false,
          notes: reason,
        },
        reason,
      },
    };
  if (category === "Company bins")
    return {
      ...meta,
      type: "bin",
      reviewed: true,
      change: {
        kind: "bin-profile",
        record: {
          id: f.id,
          size: f.size as "Small" | "Medium" | "Large",
          purpose: "Original",
          companyOwned: true,
          category: "Company bin",
          notes: reason,
        },
        condition: "Unknown",
        reason,
        creating: true,
      },
    };
  if (category === "Suppliers")
    return {
      ...meta,
      type: "purchasing",
      reviewed: true,
      change: {
        kind: "supplier-save",
        record: {
          id: f.id,
          name: f.name,
          reference: f.reference,
          email: f.email,
          contact: "TEST-IMPORT",
          location: "Synthetic location unverified",
          category: "Unclassified",
          status: "Inactive",
        },
        note: reason,
      },
    };
  if (category === "Consumable stock")
    return {
      ...meta,
      type: "inventory",
      reviewed: true,
      change: {
        kind: "item-save",
        record: {
          id: f.id,
          name: f.name,
          description: reason,
          category: "Other configured supplies",
          unit: f.unit as "pieces",
          type: "Consumable",
          status: "Draft",
          threshold: null,
          supplierId: null,
          source: "Synthetic import " + meta.id,
        },
        note: reason,
      },
    };
  if (category === "Reusable equipment")
    return {
      ...meta,
      type: "inventory",
      reviewed: true,
      change: {
        kind: "equipment-save",
        record: {
          id: f.id,
          name: f.name,
          category: "Other equipment",
          source: "Synthetic import " + meta.id,
          purchaseId: null,
          locationId: null,
          employeeId: null,
          condition: "Unverified",
          received: false,
          acquisitionPesewas: null,
        },
        note: reason,
      },
    };
  return null;
}
function extraProblems(
  s: BusinessState,
  c: ImportCategory,
  f: Record<string, string>,
): string[] {
  const errors: string[] = [];
  if (
    !adminId(f.id) ||
    Object.values(f).some(
      (v) =>
        typeof v !== "string" ||
        v.length > 1500 ||
        /(?:https?:\/\/|data:|blob:|bearer\s|password\s*[:=]|secret\s*[:=]|token\s*[:=])/i.test(
          v,
        ),
    )
  )
    errors.push("Use safe synthetic IDs/text; no media links or secrets.");
  if (
    "email" in f &&
    (!email(f.email) ||
      s.customers.some(
        (x) => x.email.toLowerCase() === f.email.toLowerCase(),
      ) ||
      s.persons.some((x) => x.email.toLowerCase() === f.email.toLowerCase()) ||
      projectPurchasing(s).suppliers.some(
        (x) => x.email.toLowerCase() === f.email.toLowerCase(),
      ))
  )
    errors.push("Use a unique synthetic example.test email.");
  if ("areaId" in f && !s.areas.some((a) => a.id === f.areaId))
    errors.push("Select an existing service subarea ID.");
  if (
    c === "Employees" &&
    (!adminId(f.personId) || s.persons.some((p) => p.id === f.personId))
  )
    errors.push(
      "Existing person identities must not be recreated as unrelated employees.",
    );
  if (c === "Drivers") {
    const e = s.employees.find((e) => e.id === f.employeeId);
    if (
      !e ||
      s.drivers.some(
        (d) => d.employeeId === f.employeeId || d.personId === e?.personId,
      )
    )
      errors.push(
        "Use an existing employee with no Driver link; existing EMP/DRV identities stay one person.",
      );
  }
  if (
    c === "Vehicles" &&
    s.vehicles.some(
      (v) =>
        v.registration.replace(/[\s-]/g, "").toUpperCase() ===
        f.registration.replace(/[\s-]/g, "").toUpperCase(),
    )
  )
    errors.push("Vehicle registration already belongs to a canonical asset.");
  if (
    c === "Company bins" &&
    (!["Small", "Medium", "Large"].includes(f.size) || f.unit !== "bins")
  )
    errors.push("Company bins need Small/Medium/Large and exact unit bins.");
  if (
    c === "Consumable stock" &&
    !["containers", "rolls", "pairs", "packs", "pieces"].includes(f.unit)
  )
    errors.push(
      "Use a supported exact consumable unit; fuel/gallons are not stock units.",
    );
  if (c === "Opening balances") {
    if (
      !["Bank", "MoMo", "Cash", "Supplier payable", "Stock"].includes(f.kind) ||
      !adminId(f.accountId) ||
      !adminId(f.sourceReference)
    )
      errors.push(
        "Opening worksheet needs an explicit kind, existing source and source reference.",
      );
    if (
      !/^\d+$/.test(f.kind === "Stock" ? f.quantity : f.amountPesewas) ||
      !Number.isSafeInteger(
        Number(f.kind === "Stock" ? f.quantity : f.amountPesewas),
      ) ||
      (f.kind === "Stock" ? f.amountPesewas !== "" : f.quantity !== "")
    )
      errors.push(
        "Use separate safe integer pesewas for money or exact whole quantity for stock; leave the other field empty.",
      );
    if (
      f.kind === "Stock"
        ? !inventoryRecords(s).items.some(
            (i) => i.id === f.accountId && i.unit === f.unit,
          )
        : f.unit !== "GHS"
    )
      errors.push(
        "Opening unit/source does not match; money is integer pesewas with currency GHS.",
      );
    if (
      f.kind === "Supplier payable" &&
      !projectPurchasing(s).suppliers.some((x) => x.id === f.accountId)
    )
      errors.push("Supplier identity unavailable.");
    if (
      f.kind !== "Stock" &&
      f.kind !== "Supplier payable" &&
      !s.treasuryBase.accounts.some((x) => x.id === f.accountId)
    )
      errors.push("Use an existing business account ID.");
    if (
      projectPurchasing(s).invoices.some(
        (x) => x.id === f.sourceReference || x.reference === f.sourceReference,
      ) ||
      projectPurchasing(s).receipts.some((x) => x.id === f.sourceReference) ||
      s.inventoryBase.movements.some((x) => x.source === f.sourceReference) ||
      s.administrationEvents.some(
        (e) =>
          e.change.kind === "import-accept" &&
          e.change.input.category === "Opening balances" &&
          e.importRows?.some(
            (r) =>
              r.status === "Review required" &&
              r.fields.sourceReference === f.sourceReference,
          ),
      )
    )
      errors.push(
        "An existing invoice/receipt/movement cannot become another opening obligation.",
      );
  }
  return errors;
}
function applyDriverImport(
  s: BusinessState,
  f: Record<string, string>,
  meta: { id: string; time: string; expectedRevision: number },
  actor: Actor,
): BusinessState {
  if (!actor.active || !actor.permissions.includes("driver-access"))
    throw Error(
      "Driver-link import needs the existing driver-access capability.",
    );
  const e = s.employees.find((e) => e.id === f.employeeId)!;
  const p = s.persons.find((p) => p.id === e.personId)!;
  return {
    ...s,
    drivers: [
      ...s.drivers,
      {
        id: f.id,
        name: p.name,
        personId: p.id,
        employeeId: e.id,
        authorised: false,
        available: false,
        notes: "Imported synthetic link only; no Driver or Admin grant.",
      },
    ],
    revision: s.revision + 1,
    acceptedIds: [...s.acceptedIds, meta.id],
    activity: [
      ...s.activity,
      {
        id: meta.id,
        time: meta.time,
        actor: actor.id,
        sourceId: f.id,
        bookingIds: [],
        event: "Synthetic Driver identity link imported; no access granted.",
      },
    ],
  };
}
export function importPreview(
  s: BusinessState,
  input: ImportInput,
  actor: Actor,
  meta = { id: "PREVIEW-IMPORT", time: "2027-02-19T14:00:00Z" },
): { rows: ImportRow[]; staged: BusinessState; errors: string[] } {
  const errors: string[] = [];
  let staged = s;
  if (!importCategories.includes(input.category))
    return { rows: [], staged, errors: ["Unsupported import category."] };
  let parsed: ParsedCsv;
  try {
    parsed = parseSyntheticCsv(input.content);
  } catch (e) {
    return { rows: [], staged, errors: [(e as Error).message] };
  }
  const required = importFields[input.category];
  if (
    Object.keys(input.mapping).length !== required.length ||
    required.some((k) => !parsed.headers.includes(input.mapping[k])) ||
    new Set(Object.values(input.mapping)).size !== required.length
  )
    return {
      rows: [],
      staged,
      errors: ["Map every required field to a different existing CSV header."],
    };
  const seen = new Set<string>();
  const openingSources = new Set<string>();
  const rows = parsed.rows.map((values, index): ImportRow => {
    const fields = Object.fromEntries(
      required.map((k) => [
        k,
        values[parsed.headers.indexOf(input.mapping[k])].trim(),
      ]),
    );
    const row: ImportRow = {
      index: index + 1,
      id: fields.id,
      status: "Accepted candidate",
      message:
        "New canonical record; no work, access, charge or stock inferred.",
      fields,
      target: fields.id,
    };
    if (!fields.id || seen.has(fields.id))
      return {
        ...row,
        status: "Invalid rejected",
        message: "Missing ID or duplicate ID within the file.",
      };
    seen.add(fields.id);
    if (existing(staged, input.category, fields.id))
      return {
        ...row,
        status: "Duplicate skipped",
        message: "Existing source identity retained without overwrite.",
      };
    const problem = extraProblems(staged, input.category, fields);
    if (problem.length)
      return { ...row, status: "Invalid rejected", message: problem.join(" ") };
    if (input.category === "Opening balances") {
      if (openingSources.has(fields.sourceReference))
        return {
          ...row,
          status: "Invalid rejected",
          message: "Duplicate opening source reference within this file.",
        };
      openingSources.add(fields.sourceReference);
      return {
        ...row,
        status: "Review required",
        message:
          "Imported unposted opening worksheet. O7 basis/approval unresolved; no account, payable, stock, income or expense effect.",
      };
    }
    const commandMeta = {
      id: meta.id + ":ROW:" + (index + 1),
      time: meta.time,
      expectedRevision: staged.revision,
    };
    try {
      if (input.category === "Drivers")
        staged = applyDriverImport(staged, fields, commandMeta, actor);
      else {
        const cmd = commandFor(staged, input.category, fields, commandMeta);
        if (!cmd) throw Error("No safe source action is configured.");
        const result = reduceBusiness(staged, cmd, actor);
        if (!result.result.ok) throw Error(result.result.message);
        staged = result.state;
      }
    } catch (e) {
      return {
        ...row,
        status: "Invalid rejected",
        message: (e as Error).message,
      };
    }
    return row;
  });
  if (
    !adminId(input.batchId) ||
    !adminText(input.filename, 150) ||
    !input.filename.toLowerCase().endsWith(".csv")
  )
    errors.push("Use a safe batch ID and a .csv filename.");
  return { rows, staged, errors };
}
export function sampleImport(c: ImportCategory): string {
  const h = importFields[c].join(",");
  const data: Record<ImportCategory, string> = {
    Customers:
      "CUS-M15-TEST,Test import customer,import.customer@example.test,SUB-BA01,Test service address",
    "Service addresses":
      "ADDR-M15-TEST,CUS-AMA,Test shop,SUB-BA01,Test shop address",
    Employees:
      "EMP-M15-TEST,PERSON-M15-TEST,Test import employee,import.employee@example.test",
    Drivers: "DRV-M15-TEST,EMP-DEMO-011",
    Vehicles: "VEH-M15-TEST,TEST-915-27,Test draft vehicle",
    "Company bins": "DMP-M01,Medium,bins\nDMP-M15-001,Medium,bins\n,Large,",
    Suppliers:
      "SUP-M15-TEST,Test inactive supplier,import.supplier@example.test,REF-M15-SUP",
    "Consumable stock": "ITEM-M15-TEST,Test consumable,pieces",
    "Reusable equipment": "EQ-M15-TEST,Test unverified equipment",
    "Opening balances":
      "OB-M15-TEST,Bank,BANK-DEMO-A,500000,,GHS,SOURCE-M15-OPENING",
  };
  return h + "\n" + data[c] + "\n";
}
