import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { projectBookings } from "@dumpiit/domain";
import { createWorkspaceStore, MOCK_SESSION_KEY } from "./store";
export type { Scenario } from "./store";
const Context = createContext<ReturnType<typeof createWorkspaceStore> | null>(
  null,
);
export function MockWorkspace({ children }: { children: ReactNode }) {
  const [store] = useState(() =>
    createWorkspaceStore(
      {
        getItem: (key) => window.localStorage.getItem(key),
        setItem: (key, value) => window.localStorage.setItem(key, value),
      },
      {
        getItem: (key) => window.localStorage.getItem(key),
        setItem: (key, value) => window.localStorage.setItem(key, value),
      },
    ),
  );
  useEffect(() => {
    const listener = (e: StorageEvent) => {
      if (e.key === MOCK_SESSION_KEY) store.refreshSession();
    };
    window.addEventListener("storage", listener);
    return () => window.removeEventListener("storage", listener);
  }, [store]);
  return <Context value={store}>{children}</Context>;
}
// eslint-disable-next-line react-refresh/only-export-components
export function useWorkspace() {
  const store = useContext(Context);
  if (!store) throw new Error("MockWorkspace missing");
  const snapshot = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot,
  );
  return {
    ...snapshot,
    loading: snapshot.loading || snapshot.scenario === "loading",
    records: projectBookings(snapshot.business),
    actor: store.actor(),
    execute: store.execute,
    reset: store.reset,
    refresh: store.refresh,
    signIn: store.signIn,
    setScenario: (scenario: typeof snapshot.scenario) =>
      store.update({ scenario }),
    setSession: (session: typeof snapshot.session) => store.update({ session }),
    setAllowed: (allowed: boolean) => store.update({ allowed }),
    setProfile: (profile: typeof snapshot.profile) => store.update({ profile }),
    setNextWriteFailure: (nextWriteFailure: boolean) =>
      store.update({ nextWriteFailure }),
    setDraft: (draft: typeof snapshot.draft) => store.update({ draft }),
    setAreaDraft: (areaDraft: typeof snapshot.areaDraft) =>
      store.update({ areaDraft }),
    setCommerceDraft: (
      key: string,
      draft: (typeof snapshot.commerceDrafts)[string] | null,
    ) => {
      const drafts = { ...store.getSnapshot().commerceDrafts };
      if (draft) drafts[key] = draft;
      else delete drafts[key];
      store.update({ commerceDrafts: drafts });
    },
    setPreviewInput: (previewInput: typeof snapshot.previewInput) =>
      store.update({ previewInput }),
    setInvestigationDraft: (
      investigationDraft: typeof snapshot.investigationDraft,
    ) => store.update({ investigationDraft }),
    setHandoverNote: (handoverNote: string) => store.update({ handoverNote }),
    setProgressNote: (id: string, note: string) =>
      store.update({
        progressNotes: { ...store.getSnapshot().progressNotes, [id]: note },
      }),
    setPendingSyncFixture: (pendingSync: number) =>
      store.update({
        business: {
          ...snapshot.business,
          revision: snapshot.business.revision + 1,
          pendingSync,
        },
      }),
  };
}
