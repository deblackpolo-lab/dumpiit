import { useState } from "react";
import type { CommerceChange } from "@dumpiit/domain";
import { useWorkspace } from "./MockWorkspace";
export function useCommerceDraft(factory: () => CommerceChange) {
  const mock = useWorkspace(),
    [initial] = useState(factory),
    key = initial.kind + ":" + initial.record.id;
  const draft = mock.commerceDrafts[key] ?? {
    change: initial,
    revision: mock.business.revision,
  };
  return {
    mock,
    key,
    change: draft.change,
    revision: draft.revision,
    update: (change: CommerceChange) =>
      mock.setCommerceDraft(key, { ...draft, change }),
    refreshReview: () =>
      mock.setCommerceDraft(key, {
        ...draft,
        revision: mock.business.revision,
      }),
    clear: () => mock.setCommerceDraft(key, null),
  };
}
