import {
  reduceBusiness,
  profilePermissions,
  adminClock,
  importFields,
  importFingerprint,
  sampleImport,
  type Actor,
  type BusinessState,
  type AdministrationChange,
  type ImportCategory,
  type ImportInput,
  type Command,
} from "@dumpiit/domain";
export const administrationActor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: profilePermissions("full"),
};
let sequence = 0;
export const administrationCommand = (
  s: BusinessState,
  change: AdministrationChange,
): Extract<Command, { type: "administration" }> => ({
  type: "administration",
  id: "ADM-TEST-" + ++sequence,
  time: new Date(Date.parse(adminClock) + s.revision * 1000).toISOString(),
  expectedRevision: s.revision,
  reviewedActorId: administrationActor.id,
  reviewed: true,
  reauthenticated: true,
  change,
});
export function administrationApply(
  s: BusinessState,
  change: AdministrationChange,
  actor = administrationActor,
) {
  const out = reduceBusiness(s, administrationCommand(s, change), actor);
  if (!out.result.ok) throw Error(out.result.message);
  return out.state;
}
export function importInput(
  s: BusinessState,
  category: ImportCategory,
  batchId = "IMP-TEST-" + ++sequence,
): ImportInput {
  return {
    batchId,
    category,
    filename: "synthetic-test.csv",
    content: sampleImport(category),
    mapping: Object.fromEntries(importFields[category].map((k) => [k, k])),
    acknowledged: true,
    note: "Explicit synthetic local import; no overwrite or approved opening posting.",
    fingerprint: importFingerprint(s, category),
  };
}
export function existingAction(
  s: BusinessState,
  change:
    | Omit<
        Extract<Command, { type: "people" }>,
        "id" | "expectedRevision" | "time"
      >
    | Omit<
        Extract<Command, { type: "assign" }>,
        "id" | "expectedRevision" | "time"
      >
    | Omit<
        Extract<Command, { type: "progress" }>,
        "id" | "expectedRevision" | "time"
      >
    | Omit<
        Extract<Command, { type: "reporting" }>,
        "id" | "expectedRevision" | "time"
      >,
) {
  const result = reduceBusiness(
    s,
    {
      ...change,
      id: "ADM-SOURCE-" + ++sequence,
      expectedRevision: s.revision,
      time: new Date(Date.parse(adminClock) + s.revision * 1000).toISOString(),
    } as Command,
    administrationActor,
  );
  if (!result.result.ok) throw Error(result.result.message);
  return result.state;
}
