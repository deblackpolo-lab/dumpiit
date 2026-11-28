import { workspace } from "./fixtures";
export const commandMeta = (
  revision: number,
  date: string = workspace.date,
) => ({
  id: crypto.randomUUID(),
  expectedRevision: revision,
  time: new Date(
    Date.parse(`${date}T${workspace.updated}:00Z`) + revision * 1000,
  ).toISOString(),
});
export function safeDestination(value: unknown) {
  return typeof value === "string" &&
    /^\/(?:roles|audit|settings|imports|system-recovery|media-cleanup|support(?:\/[^/?#]+)?|service-recovery|notifications|deletion-requests|bookings(?:\/[^/?#]+)?|areas(?:\/[^/?#]+)?|plans(?:\/[^/?#]+)?|pricing(?:\/[^/?#]+)?|subscriptions(?:\/[^/?#]+)?|customers(?:\/[^/?#]+)?|drivers(?:\/[^/?#]+)?|employees(?:\/[^/?#]+)?|vehicles(?:\/[^/?#]+)?|bins(?:\/[^/?#]+)?|washing(?:\/[^/?#]+)?|returns(?:\/[^/?#]+)?|payments(?:\/[^/?#]+)?|refunds(?:\/[^/?#]+)?|expenses(?:\/[^/?#]+)?|suppliers(?:\/[^/?#]+)?|purchases(?:\/[^/?#]+)?|salary-periods(?:\/[^/?#]+)?|stock(?:\/[^/?#]+)?|fuel|fuel-purchases|fuel-issues|fuel-counts|financial-overview|income-ledger|financial-adjustments|profit-loss|reports|stock-movements|stock-counts|assets|incidents|staff-funds|money-accounts|reconciliation|settlements(?:\/[^/?#]+)?|catalogue|price-preview|calendar|dispatch|routes|attention|handover)?(?:\?[^#]*)?$/.test(
      value,
    )
    ? value
    : "/";
}
export function validSupportReturn(value: unknown) {
  return typeof value === "string" && ["/support", "/service-recovery", "/notifications", "/deletion-requests"].some(p => value === p || value.startsWith(p + "?") || p === "/support" && value.startsWith(p + "/")) && safeDestination(value) === value ? value : null;
}
export function validAdminReturn(value:unknown) {return typeof value==='string'&&['/roles','/audit','/settings','/imports','/system-recovery','/media-cleanup'].some(p=>value===p||value.startsWith(p+'?'))&&safeDestination(value)===value?value:null;}
export function validReportReturn(value: unknown) {
  return typeof value === "string" &&
    [
      "/financial-overview",
      "/income-ledger",
      "/financial-adjustments",
      "/profit-loss",
      "/reports",
    ].some((p) => value === p || value.startsWith(p + "?")) &&
    safeDestination(value) === value
    ? value
    : null;
}
