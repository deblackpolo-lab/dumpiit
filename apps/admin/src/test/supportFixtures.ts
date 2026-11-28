import {
  reduceBusiness,
  adjustmentSource,
  supportFixtureClock,
  type Actor,
  type BusinessState,
  type SupportChange,
  type Command,
  type BinChange,
} from "@dumpiit/domain";
import { fixtureAction, reportingFixture } from "./reportingFixtures";

// Preserve a nonempty accepted reporting journal as well as financial, fuel,
// payroll and physical sources across schema11 ->12, without importing it at run time.
export function supportMigrationFixture() {
  let s = reportingFixture();
  s = fixtureAction(s, {
    type: "reporting",
    reviewed: true,
    change: {
      kind: "adjustment-propose",
      record: {
        id: "ADJ-M14-MIGRATION",
        sourceType: "Expense",
        sourceId: "EXP-NET-DEMO-01",
        kind: "Category mapping",
        category: "Software and communication",
        proposedPesewas: 18000,
        fingerprint: adjustmentSource(s, "Expense", "EXP-NET-DEMO-01")
          .fingerprint,
        evidence: "M14-EXISTING-CLASSIFICATION-SOURCE",
        reason:
          "Preserved prior B12 classification, no change to amount/payment",
      },
      note: "Prior accepted source mapping for migration verification",
    },
  });
  return fixtureAction(s, {
    type: "reporting",
    reviewed: true,
    change: {
      kind: "adjustment-approve",
      adjustmentId: "ADJ-M14-MIGRATION",
      authority: "APP-B12-NET-CATEGORY",
      evidence: "B12-NET-CATEGORY-EVIDENCE",
      note: "Specific original B12 approval fixture, no new authority",
    },
  });
}
export const ordinarySupport: Actor = {
  id: "support@example.test",
  active: true,
  permissions: [
    "read",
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
  ],
};
export const supportActor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: [
    ...ordinarySupport.permissions,
    "privacy-evidence",
    "notification-delivery",
    "finance-read",
    "custody",
    "wash",
    "bin-plan",
    "people",
  ],
};
let sequence = 0;
export function supportCommand(
  s: BusinessState,
  change: SupportChange,
): Extract<Command, { type: "support" }> {
  return {
    type: "support",
    id: "SUPPORT-TEST-" + ++sequence,
    time: new Date(
      Date.parse(supportFixtureClock) + s.revision * 1000,
    ).toISOString(),
    expectedRevision: s.revision,
    reviewed: true,
    change,
  };
}
export function supportApply(
  s: BusinessState,
  change: SupportChange,
  actor = supportActor,
) {
  const out = reduceBusiness(s, supportCommand(s, change), actor);
  if (!out.result.ok) throw Error(out.result.message);
  return out.state;
}
export function supportPhysical(
  s: BusinessState,
  binId: string,
  movement: Extract<BinChange, { kind: "bin-move" }>["movement"],
) {
  const out = reduceBusiness(
    s,
    {
      type: "bin",
      id: "SUPPORT-PHYSICAL-" + ++sequence,
      expectedRevision: s.revision,
      time: supportFixtureClock,
      reviewed: true,
      change: {
        kind: "bin-move",
        binId,
        expectedId: binId,
        quantity: 1,
        movement,
        note: "TEST-M14 actual physical source evidence; support reply is separate",
        confirmed: true,
        condition: "Serviceable",
        rubbishHandled: movement === "Included rubbish handled",
      },
    },
    supportActor,
  );
  if (!out.result.ok) throw Error(out.result.message);
  return out.state;
}
