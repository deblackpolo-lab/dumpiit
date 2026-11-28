import { expect, type Page } from "@playwright/test";
export async function physicalAction(
  page: Page,
  button: string,
  binId: string,
  rubbish = false,
) {
  await page.getByRole("button", { name: button, exact: true }).click();
  await page
    .getByLabel("Observed physical bin ID", { exact: true })
    .fill(binId);
  await page
    .getByLabel("Physical evidence or reason")
    .fill("Accepted synthetic physical action, same bin identity verified.");
  await page
    .getByLabel("I confirm the stated physical action or observation")
    .check();
  if (rubbish)
    await page
      .getByLabel("Included rubbish was handled or the temporary bin was empty")
      .check();
  await page
    .getByRole("button", { name: "Review physical action", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Accept bin operation", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
export async function returnAma(page: Page) {
  await page.goto("/returns/RET-FEB-02");
  await physicalAction(page, "Prepare depot release", "DMP-M01");
  await physicalAction(page, "Confirm original handover", "DMP-M01");
}
