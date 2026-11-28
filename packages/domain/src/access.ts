import type {
  Actor,
  BusinessState,
  Permission,
  WorkforcePermission,
} from "./business";

// These are the incumbent frontend fixture scopes, not permanent company roles.
export const capabilityKeys = [
  "read",
  "customer-read",
  "dispatch",
  "progress",
  "investigate",
  "close",
  "configure",
  "people",
  "subscriptions",
  "driver-access",
  "custody",
  "bin-register",
  "wash",
  "bin-plan",
  "personnel-read",
  "personnel-write",
  "pay-read",
  "fleet",
  "fuel-read",
  "fuel-write",
  "fuel-confirm",
  "fuel-adjust",
  "inventory-read",
  "inventory-write",
  "inventory-approve",
  "finance-read",
  "finance-verify",
  "refund-request",
  "refund-approve",
  "refund-process",
  "reconcile",
  "purchasing-write",
  "purchasing-approve",
  "supplier-pay",
  "payroll-read",
  "payroll-write",
  "payroll-pay",
  "money-read",
  "money-write",
  "report-read",
  "report-export",
  "report-adjust",
  "report-approve",
  "support-read",
  "support-write",
  "support-note",
  "support-message",
  "support-recovery",
  "notification-read",
  "notification-send",
  "notification-delivery",
  "template-write",
  "privacy-read",
  "privacy-coordinate",
  "privacy-evidence",
  "admin-read",
  "access-manage",
  "audit-read",
  "settings-read",
  "settings-write",
  "import-read",
  "import-write",
  "recovery-read",
  "recovery-write",
  "media-read",
  "media-write",
  "media-ack",
] as const;
export type Capability = (typeof capabilityKeys)[number];
export type MockProfile =
  "full" | "read-only" | "support" | "revoked" | "assigned";
export function profilePermissions(
  profile: MockProfile,
): readonly (Permission | WorkforcePermission)[] {
  if (profile === "full" || profile === "assigned") return capabilityKeys;
  if (profile === "revoked") return [];
  if (profile === "support")
    return [
      "read",
      "customer-read",
      "support-read",
      "support-write",
      "support-note",
      "support-message",
      "support-recovery",
      "notification-read",
      "notification-send",
      "template-write",
      "privacy-read",
      "privacy-coordinate",
    ];
  return [
    "read",
    "customer-read",
    "finance-read",
    "money-read",
    "inventory-read",
    "report-read",
    "report-export",
    "support-read",
    "notification-read",
    "privacy-read",
    "admin-read",
    "audit-read",
    "settings-read",
    "import-read",
    "recovery-read",
    "media-read",
  ];
}
export function staffDirectory(s: BusinessState) {
  const fixed = [
    {
      id: "staff@example.test",
      name: "Existing Super Admin test identity",
      employeeId: null as string | null,
      driverId: null as string | null,
      personId: null as string | null,
      preset: "Full mock fixture",
    },
    {
      id: "readonly@example.test",
      name: "Existing read-only test identity",
      employeeId: null as string | null,
      driverId: null as string | null,
      personId: null as string | null,
      preset: "Read-only mock fixture",
    },
  ];
  return [
    ...fixed,
    ...s.employees
      .map((e) => {
        const person = s.persons.find((p) => p.id === e.personId)!;
        return {
          id: person.email,
          name: person.name,
          employeeId: e.id,
          personId: person.id,
          driverId: s.drivers.find((d) => d.employeeId === e.id)?.id ?? null,
          preset: "No Admin grant from employment",
        };
      })
      .filter((p) => !fixed.some((f) => f.id === p.id)),
  ];
}
export function staffGrant(s: BusinessState, staffId: string) {
  const e = [...s.administrationEvents]
    .reverse()
    .find(
      (e) =>
        (e.change.kind === "staff-grant" || e.change.kind === "staff-revoke") &&
        e.change.staffId === staffId,
    );
  if (e?.change.kind === "staff-grant")
    return {
      permissions: e.change.capabilities as readonly Capability[],
      active: true,
      source: e.id,
    };
  if (e)
    return {
      permissions: [] as readonly Capability[],
      active: false,
      source: e.id,
    };
  return {
    permissions: (staffId === "staff@example.test"
      ? capabilityKeys
      : staffId === "readonly@example.test"
        ? profilePermissions("read-only")
        : []) as readonly Capability[],
    active: ["staff@example.test", "readonly@example.test"].includes(staffId),
    source: "Retained mock fixture",
  };
}
export function effectiveActor(s: BusinessState, actor: Actor): Actor {
  if (!s.administrationEvents)
    return actor.assignmentRequired
      ? { ...actor, active: false, permissions: [] }
      : actor;
  const staff = staffDirectory(s).find((x) => x.id === actor.id);
  if (!staff)
    return actor.assignmentRequired
      ? { ...actor, active: false, permissions: [] }
      : actor;
  if (
    !staff.employeeId &&
    staff.id !== "readonly@example.test" &&
    !actor.assignmentRequired &&
    !s.administrationEvents.some(
      (e) =>
        (e.change.kind === "staff-grant" || e.change.kind === "staff-revoke") &&
        e.change.staffId === actor.id,
    )
  )
    return actor;
  const grant = staffGrant(s, actor.id),
    employee = s.employees.find((e) => e.id === staff.employeeId);
  return {
    ...actor,
    active:
      actor.active &&
      grant.active &&
      (!employee || employee.status === "Active sample"),
    permissions: actor.permissions.filter((p) => grant.permissions.includes(p)),
  };
}
export function driverWorkspaceAccess(s: BusinessState, id: string) {
  const d = s.drivers.find((d) => d.id === id);
  return (
    !!d?.authorised &&
    s.employees.some(
      (e) => e.id === d.employeeId && e.status === "Active sample",
    )
  );
}
export const permissionPresets = {
  "Expense entry fixture": ["read", "finance-read", "purchasing-write"],
  "Support coordination fixture": profilePermissions("support"),
  "View bookings fixture": ["read"],
} satisfies Record<string, readonly Capability[]>;

export function routeRequirement(path: string): Permission | null {
  if (
    /^\/(payments|refunds|reconciliation|settlements|expenses|suppliers|purchases)(\/|$)/.test(
      path,
    )
  )
    return "finance-read";
  if (/^\/(salary-periods|staff-funds)(\/|$)/.test(path)) return "payroll-read";
  if (path === "/money-accounts") return "money-read";
  if (
    /^\/(financial-overview|income-ledger|financial-adjustments|profit-loss|reports)(\/|$)/.test(
      path,
    )
  )
    return "report-read";
  if (/^\/customers(\/|$)/.test(path)) return "customer-read";
  const protectedRoutes: Record<string, Permission> = {
    "/roles": "admin-read",
    "/audit": "audit-read",
    "/settings": "settings-read",
    "/imports": "import-read",
    "/system-recovery": "recovery-read",
    "/media-cleanup": "media-read",
  };
  return protectedRoutes[path] ?? null;
}
