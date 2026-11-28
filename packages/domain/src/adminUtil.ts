export const adminId = (s: unknown): s is string =>
  typeof s === "string" && /^[A-Za-z0-9][A-Za-z0-9_.:@/-]{1,149}$/.test(s);
export const adminText = (s: unknown, max = 1500): s is string =>
  typeof s === "string" &&
  s.trim().length > 0 &&
  s.length <= max &&
  !/(?:data:|blob:|https?:\/\/|bearer\s|password\s*[:=]|api[_-]?key\s*[:=]|secret\s*[:=]|token\s*[:=])/i.test(
    s,
  );
export const adminInstant = (s: unknown): s is string =>
  typeof s === "string" &&
  /^\d{4}-\d\d-\d\dT/.test(s) &&
  Number.isFinite(Date.parse(s));
export function stableAdmin(v: unknown): string {
  return v === undefined
    ? "undefined"
    : v === null || typeof v !== "object"
      ? JSON.stringify(v)
      : Array.isArray(v)
        ? "[" + v.map(stableAdmin).join(",") + "]"
        : "{" +
          Object.keys(v)
            .sort()
            .map(
              (k) =>
                JSON.stringify(k) +
                ":" +
                stableAdmin((v as Record<string, unknown>)[k]),
            )
            .join(",") +
          "}";
}
// Deterministic corruption/source-change check, not a security signature.
export function adminSeal(v: unknown) {
  let n = 2166136261;
  for (const c of stableAdmin(v)) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return "ADM-" + (n >>> 0).toString(16);
}
export const exactAdminKeys = (v: unknown, keys: readonly string[]) =>
  !!v &&
  typeof v === "object" &&
  !Array.isArray(v) &&
  Object.keys(v).length === keys.length &&
  keys.every((k) => Object.hasOwn(v, k));
