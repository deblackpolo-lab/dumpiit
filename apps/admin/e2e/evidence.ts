import type { Page } from "@playwright/test";

// Functional assertions still execute. Routine captures are opt-in so a full
// acceptance regression does not regenerate hundreds of decorative previews.
export async function capture(
  page: Page,
  options: Parameters<Page["screenshot"]>[0],
  representative = false,
) {
  if (!representative && process.env.DUMPIIT_CAPTURE_PREVIEWS !== "1") return;
  return page.screenshot(options);
}
