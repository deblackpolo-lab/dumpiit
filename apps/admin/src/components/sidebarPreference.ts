export const sidebarPreferenceKey = "dumpiit.admin.sidebar.v1";
export type SidebarMode = "expanded" | "collapsed";

export function parseSidebarPreference(raw: string | null): SidebarMode | null {
  try {
    const value = raw ? JSON.parse(raw) : null;
    return value?.version === 1 &&
      (value.mode === "expanded" || value.mode === "collapsed")
      ? value.mode
      : null;
  } catch {
    return null;
  }
}

export function readSidebarPreference(): SidebarMode | null {
  try {
    return parseSidebarPreference(localStorage.getItem(sidebarPreferenceKey));
  } catch {
    return null;
  }
}

export function saveSidebarPreference(mode: SidebarMode): void {
  try {
    localStorage.setItem(
      sidebarPreferenceKey,
      JSON.stringify({ version: 1, mode }),
    );
  } catch {
    // Navigation remains usable when browser preference storage is unavailable.
  }
}
