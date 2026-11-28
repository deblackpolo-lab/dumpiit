import {
  reduceBusiness,
  effectiveActor,
  profilePermissions,
  staffGrant,
  type MockProfile,
  type Actor,
  type BusinessState,
  type Command,
  type Outcome,
  type AreaChange,
  type CommerceChange,
  type QuoteInput,
} from "@dumpiit/domain";
import { seedBusiness } from "./seed";
import {
  DEMO_KEY,
  decodeDemo,
  encodeDemo,
  type StoragePort,
} from "./persistence";
export type Scenario = "normal" | "loading" | "empty" | "error" | "crash";
export type Profile = MockProfile;
export interface DispatchDraft {
  bookingIds: string[];
  driverId: string;
  vehicleId: string;
  source?: string;
}
export interface WorkspaceSnapshot {
  auditObservations: readonly {
    id: string;
    time: string;
    actor: string;
    action: string;
    sourceId: string;
    outcome: "Failed" | "Rejected";
    reason: string;
  }[];
  previewInput: QuoteInput | null;
  commerceDrafts: Readonly<
    Record<string, { change: CommerceChange; revision: number }>
  >;
  storageIssue: string | null;
  areaDraft: {
    change: AreaChange;
    revision: number;
    stage: "edit" | "review";
  } | null;
  business: BusinessState;
  scenario: Scenario;
  session: "active" | "expired" | "signed-out";
  allowed: boolean;
  profile: Profile;
  identity: string;
  loading: boolean;
  nextWriteFailure: boolean;
  draft: DispatchDraft;
  refreshToken: number;
  investigationDraft: {
    id: string;
    owner: string;
    nextAction: string;
    note: string;
    revision: number;
  } | null;
  handoverNote: string;
  progressNotes: Readonly<Record<string, string>>;
}
export const MOCK_SESSION_KEY = "dumpiit.admin.mock-session.v1";
export function createWorkspaceStore(
  storage?: StoragePort,
  sessionMetadata?: StoragePort,
) {
  let storedRaw: string | null = null;
  let business = seedBusiness(),
    storageIssue: string | null = null;
  try {
    if (storage) {
      storedRaw = storage.getItem(DEMO_KEY);
      if (storedRaw !== null) business = decodeDemo(storedRaw);
    }
  } catch (e) {
    storageIssue = `${e instanceof Error ? e.message : "Demo storage unavailable."} Stored data has not been replaced. Reload after fixing storage, or explicitly Reset Demo Data.`;
  }
  let snapshot: WorkspaceSnapshot = {
    auditObservations: [],
    business,
    storageIssue,
    areaDraft: null,
    commerceDrafts: {},
    previewInput: null,
    scenario: "normal",
    session: "active",
    allowed: true,
    profile: "full",
    identity: "staff@example.test",
    loading: false,
    nextWriteFailure: false,
    draft: { bookingIds: [], driverId: "", vehicleId: "" },
    refreshToken: 0,
    investigationDraft: null,
    handoverNote: "",
    progressNotes: {},
  };
  if (sessionMetadata) {
    try {
      const raw = sessionMetadata.getItem(MOCK_SESSION_KEY);
      if (raw) {
        const current = JSON.parse(raw);
        if (
          !current ||
          typeof current.identity !== "string" ||
          !["full", "read-only", "support", "revoked", "assigned"].includes(
            current.profile,
          ) ||
          !["active", "expired", "signed-out"].includes(current.session) ||
          typeof current.allowed !== "boolean"
        )
          throw Error("Invalid mock session metadata");
        snapshot = {
          ...snapshot,
          identity: current.identity,
          profile: current.profile,
          session: current.session,
          allowed: current.allowed,
        };
      }
    } catch {
      snapshot = {
        ...snapshot,
        session: "signed-out",
        profile: "revoked",
        allowed: false,
      };
    }
  }
  const listeners = new Set<() => void>();
  const publish = (patch: Partial<WorkspaceSnapshot>) => {
    snapshot = { ...snapshot, ...patch };
    if (
      sessionMetadata &&
      ["identity", "profile", "session", "allowed"].some((k) => k in patch)
    ) {
      try {
        sessionMetadata.setItem(
          MOCK_SESSION_KEY,
          JSON.stringify({
            identity: snapshot.identity,
            profile: snapshot.profile,
            session: snapshot.session,
            allowed: snapshot.allowed,
          }),
        );
      } catch {
        snapshot = { ...snapshot, session: "expired", allowed: false };
      }
    }
    listeners.forEach((fn) => fn());
  };
  const actor = (): Actor =>
    effectiveActor(snapshot.business, {
      id: snapshot.identity,
      assignmentRequired: snapshot.profile === "assigned",
      active:
        snapshot.session === "active" &&
        snapshot.allowed &&
        snapshot.profile !== "revoked",
      permissions: profilePermissions(snapshot.profile),
    });
  function persist(next: BusinessState, reset = false): boolean {
    if (!storage) return true;
    try {
      if (
        !reset &&
        (snapshot.storageIssue || storage.getItem(DEMO_KEY) !== storedRaw)
      )
        throw new Error(
          snapshot.storageIssue ??
            "Demo data changed in another tab. Reload to load its current records; no action was applied.",
        );
      const raw = encodeDemo(next);
      storage.setItem(DEMO_KEY, raw);
      storedRaw = raw;
      return true;
    } catch (e) {
      publish({
        storageIssue:
          e instanceof Error ? e.message : "Demo could not be saved.",
      });
      return false;
    }
  }
  function update(patch: Partial<WorkspaceSnapshot>) {
    if (patch.business && !persist(patch.business)) return;
    publish(patch);
  }
  return {
    refreshSession() {
      if (!sessionMetadata) return;
      try {
        const raw = sessionMetadata.getItem(MOCK_SESSION_KEY),
          current = raw ? JSON.parse(raw) : null;
        if (
          !current ||
          typeof current.identity !== "string" ||
          !["full", "read-only", "support", "revoked", "assigned"].includes(
            current.profile,
          ) ||
          !["active", "expired", "signed-out"].includes(current.session) ||
          typeof current.allowed !== "boolean"
        )
          throw Error("Invalid mock session metadata");
        snapshot = {
          ...snapshot,
          identity: current.identity,
          profile: current.profile,
          session: current.session,
          allowed: current.allowed,
        };
      } catch {
        snapshot = {
          ...snapshot,
          session: "signed-out",
          profile: "revoked",
          allowed: false,
        };
      }
      listeners.forEach((fn) => fn());
    },
    getSnapshot: () => snapshot,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    actor,
    update,
    execute(command: Command): Outcome {
      if (snapshot.storageIssue)
        return { ok: false, message: snapshot.storageIssue };
      const result = reduceBusiness(
        snapshot.business,
        command,
        actor(),
        snapshot.nextWriteFailure,
      );
      if (result.state !== snapshot.business && !persist(result.state))
        return {
          ok: false,
          message:
            "Demo save unavailable. No business change accepted; the draft is retained. Check the storage recovery message.",
        };
      publish({
        business: result.state,
        nextWriteFailure: false,
        ...(!result.result.ok
          ? {
              auditObservations: [
                ...snapshot.auditObservations,
                {
                  id: "LOCAL-ATTEMPT-" + crypto.randomUUID(),
                  time: command.time,
                  actor: actor().id,
                  action: command.type,
                  sourceId:
                    "bookingId" in command
                      ? command.bookingId
                      : "change" in command && "staffId" in command.change
                        ? command.change.staffId
                        : "WORKSPACE",
                  outcome: snapshot.nextWriteFailure
                    ? ("Failed" as const)
                    : ("Rejected" as const),
                  reason:
                    "Session-local attempt; no accepted business effect. Full private drafts and credentials are excluded.",
                },
              ],
            }
          : {}),
      });
      return result.result;
    },
    reset() {
      if (
        !actor().active ||
        snapshot.profile !== "full" ||
        !actor().permissions.includes("access-manage")
      )
        return {
          ok: false,
          message: "Restricted action: reset requires the full mock profile.",
        };
      const business = seedBusiness();
      if (!persist(business, true))
        return {
          ok: false,
          message: "Reset could not be saved. Existing data was retained.",
        };
      publish({
        business,
        auditObservations: [],
        storageIssue: null,
        areaDraft: null,
        commerceDrafts: {},
        previewInput: null,
        draft: { bookingIds: [], driverId: "", vehicleId: "" },
        scenario: "normal",
        nextWriteFailure: false,
        investigationDraft: null,
        handoverNote: "",
        progressNotes: {},
      });
      return {
        ok: true,
        message:
          "Synthetic seed restored. All local business actions were cleared.",
      };
    },
    refresh() {
      const token = snapshot.refreshToken + 1;
      update({ loading: true, scenario: "normal", refreshToken: token });
      setTimeout(() => {
        if (snapshot.refreshToken === token) update({ loading: false });
      }, 450);
    },
    signIn(email: string) {
      const profile =
        email === "staff@example.test"
          ? "full"
          : email === "readonly@example.test"
            ? "read-only"
            : staffGrant(snapshot.business, email).active &&
                staffGrant(snapshot.business, email).permissions.length
              ? "assigned"
              : "revoked";
      if (profile === "revoked") return false;
      if (
        !effectiveActor(snapshot.business, {
          id: email,
          active: true,
          permissions: profilePermissions(profile as Profile),
          assignmentRequired: profile === "assigned",
        }).active
      )
        return false;
      update({ identity: email, profile, allowed: true, session: "active" });
      return true;
    },
  };
}
