import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
const output = path.resolve(
  evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ??
    "../../docs/evidence/admin-frontend-acceptance-v02",
);
test("an interrupted collection stays unfinished through investigation and handover", async ({
  page,
}) => {
  await page.goto("/routes?booking=COL-B01-04");
  await page
    .getByLabel("Progress / issue note")
    .fill("Vehicle issue; collection not completed.");
  await page.getByRole("button", { name: "Flag collection issue" }).click();
  await expect(page.getByRole("status")).toContainText("Needs attention");
  await page.getByRole("link", { name: "Dashboard", exact: true }).click();
  await expect(
    page.getByRole("meter", { name: "Needs attention collections" }),
  ).toHaveAttribute("aria-valuenow", "1");
  await page.getByRole("link", { name: "Bookings", exact: true }).click();
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page
    .getByLabel("Collection", { exact: true })
    .selectOption("Needs attention");
  await page.getByRole("button", { name: "Show results" }).click();
  await expect(page.locator(".booking-row")).toHaveCount(1);
  await expect(page.locator(".booking-row").last()).toContainText(
    "Kwesi Appiah",
  );
  await page.getByRole("link", { name: "Daily handover", exact: true }).click();
  await page
    .getByLabel("Handover note (required)")
    .fill(
      "Keep Kwesi collection issue, unassigned work and owed bin work open.",
    );
  await page
    .getByRole("button", { name: "Review and record handover" })
    .click();
  await page
    .getByRole("checkbox", { name: /I reviewed the listed unfinished work/ })
    .check();
  await page
    .getByRole("button", { name: "Record handover", exact: true })
    .click();
  await expect(page.getByText(/Recorded snapshot:/)).toContainText(
    "3 unfinished collections",
  );
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Attention", exact: true })
    .click();
  await expect(
    page.getByRole("row").filter({ hasText: "COLLECTION-COL-B01-04" }),
  ).toContainText("Needs attention");
});
const externalRequests = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const requests: string[] = [];
  externalRequests.set(page, requests);
  page.on("request", (request) => {
    const url = request.url();
    if (
      !url.startsWith("http://127.0.0.1:5173/") &&
      !url.startsWith("data:") &&
      !url.startsWith("blob:")
    )
      requests.push(url);
  });
});
test.afterEach(({ page }) => {
  expect(externalRequests.get(page)).toEqual([]);
});
test("source inspection and recovery retain notes with the correct record", async ({
  page,
}) => {
  await page.goto("/attention?q=Kojo");
  await page.getByRole("button", { name: "Inspect issue EXC-B01-06" }).click();
  await page
    .getByLabel("Investigation note")
    .fill("Keep this source-specific draft.");
  await page.getByRole("link", { name: "Open source booking" }).click();
  await page.getByRole("button", { name: "Back to attention" }).click();
  await expect(page.getByLabel("Investigation note")).toHaveValue(
    "Keep this source-specific draft.",
  );
  await page.keyboard.press("Escape");
  await page
    .getByRole("link", { name: "Routes & monitoring", exact: true })
    .click();
  await page.getByRole("button", { name: "Monitor Kwesi Appiah" }).click();
  await page
    .getByLabel("Progress / issue note")
    .fill("Kwesi-specific progress note.");
  await page.getByRole("button", { name: "Monitor Kofi Owusu" }).click();
  await expect(page.getByLabel("Progress / issue note")).toHaveCount(0);
  await page.getByRole("button", { name: "Monitor Kwesi Appiah" }).click();
  await expect(page.getByLabel("Progress / issue note")).toHaveValue(
    "Kwesi-specific progress note.",
  );
  await page.locator(".account-button").click();
  await page.getByRole("button", { name: "Expire sample session" }).click();
  await page.getByRole("button", { name: "Resume sample session" }).click();
  await signIn(page);
  await expect(page).toHaveURL(/booking=COL-B01-04/);
  await expect(page.getByLabel("Progress / issue note")).toHaveValue(
    "Kwesi-specific progress note.",
  );
});
async function resources(page: Page) {
  await page
    .getByLabel("Company driver", { exact: true })
    .selectOption("DRV-007");
  await page
    .getByLabel("Company vehicle", { exact: true })
    .selectOption("GA-2418-24");
}
async function assignOne(page: Page) {
  await page.goto("/");
  await page.getByRole("link", { name: "Bookings", exact: true }).click();
  await page.getByRole("link", { name: "Open Adjoa Asare booking" }).click();
  await page.getByRole("link", { name: "Assign work", exact: true }).click();
  await resources(page);
  await page
    .getByRole("button", { name: "Review assignment", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm assignment", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText(
    "Internal assignment accepted",
  );
}
async function signIn(page: Page, email = "staff@example.test") {
  await page.getByLabel("Staff email address").fill(email);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByLabel("Email code").fill("246810");
  await page.getByRole("button", { name: "Verify and sign in" }).click();
}
async function complete(
  page: Page,
  name: string,
  washing = false,
  inProgress = false,
) {
  await page
    .getByRole("button", { name: `Monitor ${name}`, exact: true })
    .click();
  for (const phase of inProgress
    ? ["Arrived", "Waste emptied", "Completed"]
    : ["En route", "Arrived", "Waste emptied", "Completed"])
    await page
      .getByRole("button", { name: `Record ${phase}`, exact: true })
      .click();
  await page
    .getByRole("checkbox", { name: "Agreed waste was emptied" })
    .check();
  if (washing)
    await page.getByRole("checkbox", { name: /was taken for washing/ }).check();
  await page
    .getByRole("button", { name: "Accept completed collection" })
    .click();
  await expect(page.getByRole("status")).toContainText("Collection: Completed");
}
test("Journey A: assignment updates details, list, dashboard and history", async ({
  page,
}) => {
  await assignOne(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await capture(page, {
    path: path.join(output, "A04-assignment-accepted.png"),
    fullPage: true,
  });
  await page
    .getByRole("link", { name: "Open Adjoa Asare", exact: true })
    .click();
  await expect(page.getByRole("tabpanel")).toContainText(
    "Yaw Owusu · GA-2418-24",
  );
  await expect(page.getByRole("tabpanel")).toContainText("Not started");
  await expect(page.getByText("GH₵42.00")).toBeVisible();
  await page.getByRole("tab", { name: "History", exact: true }).click();
  await expect(page.getByRole("tabpanel")).toContainText(
    "Internal assignment accepted",
  );
  await page.getByRole("link", { name: "Bookings", exact: true }).click();
  await expect(
    page.locator(".booking-row").filter({ hasText: "COL-B01-03" }),
  ).toContainText("Yaw Owusu");
  await page.getByRole("link", { name: "Dashboard", exact: true }).click();
  await expect(
    page.locator(".metric").filter({ hasText: "Unassigned" }),
  ).toContainText("1");
});
test("Journey B: accepted collection progress updates all projections and keeps bin work owed", async ({
  page,
}) => {
  await assignOne(page);
  await page
    .getByRole("link", { name: "Routes & monitoring", exact: true })
    .click();
  await page.getByRole("button", { name: "Monitor Adjoa Asare" }).click();
  for (const phase of ["En route", "Arrived", "Waste emptied", "Completed"])
    await page
      .getByRole("button", { name: `Record ${phase}`, exact: true })
      .click();
  await page
    .getByRole("button", { name: "Accept completed collection" })
    .click();
  await expect(page.getByRole("alert")).toContainText("checklist");
  await page
    .getByRole("checkbox", { name: "Agreed waste was emptied" })
    .check();
  await page
    .getByRole("button", { name: "Accept completed collection" })
    .click();
  await expect(page.getByRole("alert")).toContainText("original bin");
  await page.getByRole("checkbox", { name: /was taken for washing/ }).check();
  await page
    .getByRole("button", { name: "Accept completed collection" })
    .click();
  await expect(page.getByRole("status")).toContainText("Collection: Completed");
  await page.evaluate(() => window.scrollTo(0, 0));
  await capture(page, {
    path: path.join(output, "A05-collection-completed.png"),
    fullPage: true,
  });
  await page
    .getByRole("link", { name: "Open booking details", exact: true })
    .click();
  await expect(page.getByRole("tabpanel")).toContainText("Completed");
  await expect(page.getByRole("tabpanel")).toContainText("Bin taken");
  await expect(page.getByRole("tabpanel")).toContainText("19 Feb");
  await expect(page.getByRole("tabpanel")).toContainText("Deletion scheduled");
  await page.getByRole("link", { name: "Dashboard", exact: true }).click();
  await expect(
    page.locator(".metric").filter({ hasText: "Completed" }),
  ).toContainText("3");
  await expect(page.locator(".dashboard-bin-count dd")).toHaveText("3");
});
test("Journey C: unresolved paid booking cannot be assigned and its source stays unchanged", async ({
  page,
}) => {
  await page.goto("/bookings");
  await page.getByRole("link", { name: "Open Kojo Addy booking" }).click();
  await page.getByRole("link", { name: "Assign work", exact: true }).click();
  await resources(page);
  await page
    .getByRole("button", { name: "Review assignment", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "does not permit dispatch",
  );
  await expect(
    page.getByRole("heading", { name: "Assignment attempts" }),
  ).toBeVisible();
  await expect(
    page.locator(".record-row").filter({ hasText: "Rejected" }),
  ).toContainText("PAY-B01-06");
  await page.evaluate(() => window.scrollTo(0, 0));
  await capture(page, {
    path: path.join(output, "A04-ineligible-rejected.png"),
    fullPage: true,
  });
  await page.locator('a[href="/bookings/PAY-B01-06"]').first().click();
  await expect(page.getByRole("region", { name: "Booking identity" })).toContainText(
    "Needs resolution",
  );
  await expect(page.getByRole("tabpanel")).toContainText("Not confirmed");
  await expect(page.getByText("GH₵20.00")).toHaveCount(2);
});
test("Journey D: sign-in recovery preserves the dispatch destination and resource draft", async ({
  page,
}) => {
  await page.goto("/dispatch?booking=COL-B01-03");
  await resources(page);
  await page.locator(".account-button").click();
  await page.getByRole("button", { name: "Expire sample session" }).click();
  await page.getByRole("button", { name: "Resume sample session" }).click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await capture(page, {
    path: path.join(output, "A06-mock-sign-in.png"),
    fullPage: true,
  });
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByLabel("Email code").fill("000000");
  await page.getByRole("button", { name: "Verify and sign in" }).click();
  await expect(page.getByRole("alert")).toContainText("incorrect");
  await page.getByRole("button", { name: "Expire sample code" }).click();
  await page.getByRole("button", { name: "Request another code" }).click();
  await page.getByLabel("Email code").fill("246810");
  await page.getByRole("button", { name: "Verify and sign in" }).click();
  await expect(page).toHaveURL(/\/dispatch\?booking=COL-B01-03$/);
  await expect(page.getByLabel("Company driver", { exact: true })).toHaveValue(
    "DRV-007",
  );
  await expect(page.getByLabel("Company vehicle", { exact: true })).toHaveValue(
    "GA-2418-24",
  );
  await expect(
    page.getByRole("checkbox", { name: "Adjoa Asare", exact: true }),
  ).toBeChecked();
});
test("Journey E: daily review retains owed originals, temporary retrieval and pending actions", async ({
  page,
}) => {
  await page.goto("/dispatch");
  await page.getByRole("button", { name: "Select eligible group" }).click();
  await resources(page);
  await page
    .getByRole("button", { name: "Review assignment", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm assignment", exact: true })
    .click();
  await page
    .getByRole("link", { name: "Routes & monitoring", exact: true })
    .click();
  await complete(page, "Adjoa Asare", true);
  await complete(page, "Abena Addo");
  await complete(page, "Kwesi Appiah", false, true);
  await page.locator(".account-button").click();
  await page
    .getByRole("checkbox", { name: "Two pending driver actions fixture" })
    .check();
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: "Daily handover", exact: true }).click();
  await expect(
    page.getByText("0 outstanding collections", { exact: true }),
  ).toBeVisible();
  await page
    .getByLabel("Handover note (required)")
    .fill(
      "Office operations retains the three original returns, temporary retrieval and pending actions.",
    );
  await page
    .getByRole("button", { name: "Review and record handover" })
    .click();
  await page
    .getByRole("button", { name: "Record handover", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("acknowledge");
  await page
    .getByRole("checkbox", { name: /I reviewed the listed unfinished work/ })
    .check();
  await page
    .getByRole("button", { name: "Record handover", exact: true })
    .click();
  await expect(
    page.getByText("Review recorded", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText(/Recorded snapshot:/)).toContainText(
    "0 unfinished collections, 3 originals owed, 1 temporary retrievals, 2 pending actions",
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await capture(page, {
    path: path.join(output, "A08-handover-recorded.png"),
    fullPage: true,
  });
  await page.getByRole("link", { name: "Inspect bin work" }).first().click();
  await expect(
    page.getByRole("button", { name: "Bin work", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.locator(".record-row").filter({ hasText: "DMP-M01" }),
  ).toContainText("Original still owed");
  await expect(
    page.locator(".record-row").filter({ hasText: "DMP-M01" }),
  ).toContainText("retrieval owed");
});
test("conflicts and failed saves retain the draft and accepted assignments", async ({
  page,
}) => {
  await page.goto("/dispatch?booking=COL-B01-03");
  await resources(page);
  await page.locator(".account-button").click();
  await page.getByRole("checkbox", { name: "Fail next mock save" }).check();
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", { name: "Review assignment", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm assignment", exact: true })
    .click();
  await expect(page.getByRole("dialog").getByRole("alert")).toContainText(
    "Simulated save failed",
  );
  await page
    .getByRole("button", { name: "Refresh review", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm assignment", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText(
    "Internal assignment accepted",
  );
  await page.getByRole("checkbox", { name: "Abena Addo", exact: true }).check();
  await page
    .getByRole("button", { name: "Review assignment", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("Driver conflict");
  await expect(page.getByRole("alert")).toContainText("Vehicle conflict");
  await expect(
    page
      .getByRole("heading", { name: "Assignment attempts", exact: true })
      .locator("..")
      .locator(".record-row")
      .filter({ hasText: "Accepted" }),
  ).toHaveCount(1);
  const stored = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem("dumpiit.admin.synthetic.v1")!).business,
  );
  expect(
    stored.assignments.filter((a: { bookingIds: string[] }) =>
      a.bookingIds.includes("COL-B01-03"),
    ),
  ).toHaveLength(1);
  expect(
    stored.assignments.some((a: { bookingIds: string[] }) =>
      a.bookingIds.includes("COL-B01-05"),
    ),
  ).toBe(false);
});
test("investigation updates shared history without resolving payment, capacity or custody", async ({
  page,
}) => {
  await page.goto("/attention");
  await page
    .getByRole("textbox", { name: "Search issue, customer or source" })
    .fill("Kojo");
  await page
    .getByRole("button", { name: "Inspect issue EXC-B01-06", exact: true })
    .click();
  await page.getByLabel("Follow-up owner").fill("Office operations");
  await page.getByLabel("Next action").fill("Review configured capacity");
  await page
    .getByLabel("Investigation note")
    .fill("Receipt retained; no service promise or refund made.");
  await page.getByRole("button", { name: "Record investigation" }).click();
  await expect(
    page.getByRole("row").filter({ hasText: "EXC-B01-06" }),
  ).toContainText("Under review");
  await page.evaluate(() => window.scrollTo(0, 0));
  await capture(page, {
    path: path.join(output, "A07-investigation-recorded.png"),
    fullPage: true,
  });
  await page.getByRole("link", { name: "Bookings", exact: true }).click();
  await page.getByRole("link", { name: "Open Kojo Addy booking" }).click();
  await expect(page.getByRole("region", { name: "Booking identity" })).toContainText(
    "Needs resolution",
  );
  await page.getByRole("tab", { name: "History", exact: true }).click();
  await expect(page.getByRole("tabpanel")).toContainText(
    "Receipt retained; no service promise or refund made.",
  );
});
test("mock sign-out denies unknown staff and restores the exact record with read-only permissions", async ({
  page,
}) => {
  await page.goto("/routes?booking=COL-B01-04");
  await page.locator(".account-button").click();
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await page.getByLabel("Staff email address").fill("stranger@example.test");
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("not authorised");
  await signIn(page, "readonly@example.test");
  await expect(page).toHaveURL(/\/routes\?booking=COL-B01-04$/);
  await expect(
    page.getByRole("button", { name: "Record Arrived" }),
  ).toBeDisabled();
  await expect(
    page.getByText("Restricted action: read-only mock profile."),
  ).toBeVisible();
});
test("reset is explicit and representative new screens remain operable at 1024px", async ({
  page,
}) => {
  await assignOne(page);
  await page.locator(".account-button").click();
  await page.getByRole("button", { name: "Reset Demo Data" }).click();
  await page.getByRole("button", { name: "Keep local work" }).click();
  await page
    .getByRole("link", { name: "Routes & monitoring", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Monitor Adjoa Asare" }),
  ).toBeVisible();
  await page.locator(".account-button").click();
  await page.getByRole("button", { name: "Reset Demo Data" }).click();
  await page.getByRole("button", { name: "Confirm Reset Demo Data" }).click();
  await expect(
    page.locator(".metric").filter({ hasText: "Unassigned" }),
  ).toContainText("2");
  await page.setViewportSize({ width: 1024, height: 900 });
  for (const [id, url, heading] of [
    ["A04", "/dispatch", "Dispatch and assignment"],
    ["A05", "/routes", "Routes & monitoring"],
    ["A06", "/access", "Sign in"],
    ["A07", "/attention", "Attention and exceptions"],
    ["A08", "/handover", "Daily close and handover"],
  ]) {
    await page.goto(url);
    await expect(
      page.getByRole("heading", { level: 1, name: heading, exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(1024);
    await page.evaluate(() => window.scrollTo(0, 0));
    await capture(page, {
      path: path.join(output, `${id}-1024.png`),
      fullPage: true,
    });
  }
});
