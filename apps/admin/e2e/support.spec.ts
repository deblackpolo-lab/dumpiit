import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
import { seedBusiness } from "../src/data/seed";
import { encodeDemo } from "../src/data/persistence";
import { legacySnapshot } from "../src/test/legacy";
import {
  supportApply,
  supportPhysical,
  supportMigrationFixture,
} from "../src/test/supportFixtures";
import { physicalAction } from "./bin-helpers";
import {
  supportCases,
  notifications,
  supportTemplates,
  templateId,
  deletionRequests,
  type BusinessState,
} from "@dumpiit/domain";
const key = "dumpiit.admin.synthetic.v1",
  output = path.resolve(evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ?? "../../docs/evidence/admin-frontend-acceptance-v02"),
  amaCase = "SUP-B13-DEMO-01",
  reminder = "NOT-SUP-DEMO-02";
test.use({ storageState: { cookies: [], origins: [] } });
const requests = new WeakMap<Page, string[]>(),
  errors = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const list: string[] = [],
    faults: string[] = [];
  requests.set(page, list);
  errors.set(page, faults);
  page.on("pageerror", (e) => faults.push(e.message));
  page.on("request", (r) => {
    if (
      !r.url().startsWith("http://127.0.0.1:5173/") &&
      !r.url().startsWith("data:") &&
      !r.url().startsWith("blob:")
    )
      list.push(r.url());
  });
});
test.afterEach(({ page }) => {
  expect(requests.get(page)).toEqual([]);
  expect(errors.get(page)).toEqual([]);
});
async function load(page: Page, s = seedBusiness()) {
  await rawLoad(page, encodeDemo(s));
}
async function rawLoad(page: Page, raw: string) {
  await page.addInitScript(
    ({ key, raw }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    { key, raw },
  );
}
async function state(page: Page): Promise<BusinessState> {
  return page.evaluate(
    (k) => JSON.parse(localStorage.getItem(k)!).business,
    key,
  );
}
function protectedSources(s: BusinessState) {
  const {
    supportEvents,
    revision,
    activity,
    acceptedIds,
    auditSnapshots,
    ...sources
  } = s;
  void auditSnapshots;
  void supportEvents;
  void revision;
  void activity;
  void acceptedIds;
  return sources;
}
async function shot(page: Page, name: string) {
  const modal = await page.getByRole("dialog").count();
  if (!modal)
    await page.evaluate(() => {
      document
        .querySelector<HTMLElement>("main")
        ?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  await capture(page, { path: path.join(output, name), fullPage: !modal });
}
const review = (page: Page) =>
  page.getByRole("dialog", { name: "Review support action", exact: true });
async function accept(page: Page) {
  await review(page)
    .getByLabel("I reviewed this support action and its source")
    .check();
  await review(page)
    .getByRole("button", { name: "Accept support action", exact: true })
    .click();
  await expect(review(page)).toHaveCount(0);
}
async function back(page: Page) {
  await review(page)
    .getByRole("button", { name: "Back to support draft", exact: true })
    .click();
}
async function newCase(page: Page, id = "SUP-M14-UI", customer?: string) {
  await page
    .getByRole("button", { name: "New support case", exact: true })
    .click();
  await page.getByLabel("Case reference", { exact: true }).fill(id);
  if (customer)
    await page
      .getByLabel("Support customer", { exact: true })
      .selectOption(customer);
  await page
    .getByLabel("Case subject", { exact: true })
    .fill("Synthetic collection question");
  await page
    .getByLabel("Issue description", { exact: true })
    .fill(
      "Review the existing customer/source without changing paid service records",
    );
  await page
    .getByRole("button", { name: "Review new case", exact: true })
    .click();
}
async function reply(page: Page) {
  await page
    .getByRole("button", { name: "Customer update", exact: true })
    .click();
  await page.getByLabel("Public update content").selectOption("return");
  await page
    .getByLabel("Coordination reason", { exact: true })
    .fill(
      "Record a public return follow-up; original and temporary handovers remain separate",
    );
  await page
    .getByRole("button", { name: "Review case action", exact: true })
    .click();
}
async function profile(page: Page, value: string) {
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption(value);
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
}
function card(page: Page, title: string) {
  return page
    .locator(".card")
    .filter({ has: page.getByRole("heading", { name: title, exact: true }) });
}
async function notificationAction(
  page: Page,
  action: string,
  evidence = "TEST-TRANSPORT:M14-UI",
) {
  await page
    .getByLabel("Notification action reason", { exact: true })
    .fill(
      "Separate synthetic attempt/outcome; no booking, payment or service side effect",
    );
  await page
    .getByLabel("Outcome evidence (TEST- transport / TEST-DELIVERY: receipt)", {
      exact: true,
    })
    .fill(evidence);
  await page
    .getByRole("button", { name: "Review " + action, exact: true })
    .click();
  await accept(page);
}
async function deletionRequest(page: Page, id = "DEL-M14-UI") {
  await page
    .getByRole("button", { name: "Record deletion request", exact: true })
    .click();
  await page.getByLabel("Deletion request reference").fill(id);
  await page.getByLabel("Deletion request customer").selectOption("CUS-B01-3");
  await page
    .getByLabel("Deletion request reason")
    .fill(
      "Customer requests coordination while the paid collection and company-bin work remain",
    );
  await page
    .getByRole("button", { name: "Review deletion request", exact: true })
    .click();
  await accept(page);
}

test("A: validate, save, reopen and refresh a canonical customer/booking case", async ({
  page,
}) => {
  await load(page);
  await page.goto("/support");
  const before = await state(page);
  await page
    .getByRole("button", { name: "New support case", exact: true })
    .click();
  await page.getByLabel("Case reference").fill("SUP-M14-UI");
  await page
    .getByRole("button", { name: "Review new case", exact: true })
    .click();
  await expect(review(page).getByRole("alert")).toContainText("subject");
  await expect(
    review(page).getByRole("button", { name: "Accept support action" }),
  ).toBeDisabled();
  await shot(page, "A65-invalid-case-required-fields.png");
  await back(page);
  await page.getByLabel("Case subject").fill("Synthetic collection question");
  await page
    .getByLabel("Issue description")
    .fill("Use the accepted Adjoa booking and price, without another sale");
  await page
    .getByRole("button", { name: "Review new case", exact: true })
    .click();
  await accept(page);
  await expect(page).toHaveURL(/support\/SUP-M14-UI$/);
  await expect(card(page, "Synthetic collection question")).toContainText(
    "GH₵42.00",
  );
  await page.reload();
  await expect(card(page, "Synthetic collection question")).toContainText(
    "COL-B01-03",
  );
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await shot(page, "A66-created-case-refresh.png");
});

test("A: filters and a no-service customer do not inherit another customer's sources", async ({
  page,
}) => {
  await load(page);
  await page.goto("/support");
  const table = page.getByRole("region", {
    name: "Support cases table",
    exact: true,
  });
  await page.getByLabel("Find case, customer or source").fill(amaCase);
  await expect(table.getByRole("row")).toHaveCount(2);
  await page
    .getByRole("button", { name: "Clear case filters", exact: true })
    .click();
  await page.getByLabel("Case category filter").selectOption("Washing delay");
  await expect(table).toContainText("COL-M5-01");
  await expect(table).not.toContainText("RET-FEB-02");
  await page.getByLabel("Case status filter").selectOption("Resolved");
  await expect(
    page.getByText("No matching support cases.", { exact: true }),
  ).toBeVisible();
  await page.goto("/support?customer=CUS-ESI");
  await newCase(page, "SUP-M14-EMPTY", "CUS-ESI");
  await accept(page);
  await expect(card(page, "Current source obligations")).toContainText(
    "No linked operational obligation",
  );
  expect(
    supportCases(await state(page)).find((c) => c.id === "SUP-M14-EMPTY")
      ?.source,
  ).toEqual({ type: "Customer", id: "CUS-ESI" });
  await shot(page, "A66-no-service-customer-no-inherited-records.png");
});

test("C: private investigation and customer-visible update stay separate and cannot complete bin work", async ({
  page,
}) => {
  await load(page);
  await page.goto("/support/" + amaCase);
  const before = await state(page);
  await page
    .getByRole("button", { name: "Add internal note", exact: true })
    .click();
  await page
    .getByLabel("Internal note", { exact: true })
    .fill(
      "PRIVATE-M14 Yaw Owusu / GA-2418-24 financial approval investigation",
    );
  await page
    .getByRole("button", { name: "Review case action", exact: true })
    .click();
  await accept(page);
  await reply(page);
  const preview = review(page).getByRole("region", {
    name: "Customer recipient preview",
    exact: true,
  });
  await expect(preview).toContainText("ama.mensah@example.test");
  for (const privateText of [
    "PRIVATE-M14",
    "Yaw",
    "GA-2418",
    "financial approval",
  ])
    await expect(preview).not.toContainText(privateText);
  await shot(page, "A66-safe-recipient-preview-private-note-excluded.png");
  await accept(page);
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await expect(card(page, "Customer-visible updates")).toContainText("Queued");
  await expect(card(page, "Current source obligations")).toContainText(
    "return owed",
  );
  await page
    .getByRole("button", { name: "Owner, follow-up and status", exact: true })
    .click();
  await page
    .getByLabel("Case status", { exact: true })
    .selectOption("Resolved");
  await page.getByLabel("Resolution/source evidence").fill("TEST-REPLY-ONLY");
  await page
    .getByLabel("Coordination reason", { exact: true })
    .fill("Reply alone must not complete outstanding handovers");
  await page
    .getByRole("button", { name: "Review case action", exact: true })
    .click();
  await expect(review(page).getByRole("alert")).toContainText(
    "source obligations",
  );
  await shot(page, "A66-reply-does-not-resolve-owed-handover.png");
});

test("B: actual A33 original/temporary handovers agree across support, customer, custody, recovery and deletion coordination", async ({
  page,
}) => {
  await load(page);
  await page.goto("/support/" + amaCase);
  const before = await state(page);
  await page
    .getByRole("link", { name: "Inspect DMP-M01 custody", exact: true })
    .click();
  await expect(page).toHaveURL(/bins\/DMP-M01/);
  await expect(page.locator("main")).toContainText(
    "Ready at depot · return owed",
  );
  await page
    .getByRole("link", { name: "Return to support", exact: true })
    .click();
  await page
    .getByRole("link", { name: "Return · RET-FEB-02", exact: true })
    .click();
  await physicalAction(page, "Prepare depot release", "DMP-M01");
  await physicalAction(page, "Confirm original handover", "DMP-M01");
  await page
    .getByRole("link", { name: "Return to support", exact: true })
    .click();
  const obligations = card(page, "Current source obligations");
  const original = obligations.getByRole("row").filter({ hasText: "DMP-M01" }),
    temporary = obligations
      .getByRole("row")
      .filter({ hasText: "TMP-M01" })
      .filter({ hasText: "Temporary retrieval" });
  await expect(original).toContainText("Fulfilled by accepted source");
  await expect(temporary).toContainText("Yes");
  await shot(page, "A66-original-returned-temporary-still-owed.png");
  await page.getByRole("link", { name: "Ama Mensah", exact: true }).click();
  await expect(page.locator("main")).toContainText("With Ama Mensah");
  await page
    .getByRole("link", { name: "Return to support", exact: true })
    .click();
  await page.getByRole("link", { name: "Recovery", exact: true }).click();
  const row = page
    .getByRole("region", { name: "Service recovery table", exact: true })
    .getByRole("row")
    .filter({ hasText: amaCase });
  await expect(row).toContainText("DMP-M01 · Original return · Fulfilled");
  await expect(row).toContainText("TMP-M01 · Temporary retrieval · Owed");
  await shot(page, "A67-original-fulfilled-temporary-owed.png");
  await row
    .getByRole("link", { name: "Return · RET-FEB-02", exact: true })
    .click();
  await physicalAction(page, "Confirm temporary retrieval", "TMP-M01");
  await physicalAction(page, "Record included rubbish", "TMP-M01");
  await page
    .getByRole("link", { name: "Return to support", exact: true })
    .click();
  await expect(row).toContainText("TMP-M01 · Temporary retrieval · Fulfilled");
  await page
    .getByRole("link", { name: "Deletion requests", exact: true })
    .click();
  await expect(
    card(page, "Customer services and company property"),
  ).toContainText("retrieval Fulfilled");
  await shot(page, "A69-physical-outcomes-shared-custody-retained.png");
  const s = await state(page);
  for (const k of [
    "financialPayments",
    "financialEvents",
    "payments",
    "bookings",
    "entitlements",
    "entitlementEvents",
    "purchasingEvents",
    "treasuryEvents",
    "reportingEvents",
  ] as const)
    expect(s[k], k).toEqual(before[k]);
});

test("B: support resolution requires the actual completed linked handovers and creates no operation", async ({
  page,
}) => {
  let s = seedBusiness();
  for (const [bin, move] of [
    ["DMP-M01", "Depot released"],
    ["DMP-M01", "Original handed back"],
    ["TMP-M01", "Temporary collected"],
    ["TMP-M01", "Included rubbish handled"],
  ] as const)
    s = supportPhysical(s, bin, move);
  await load(page, s);
  await page.goto("/support/" + amaCase);
  await page
    .getByRole("button", { name: "Owner, follow-up and status", exact: true })
    .click();
  await page
    .getByLabel("Case status", { exact: true })
    .selectOption("Resolved");
  await page
    .getByLabel("Resolution/source evidence")
    .fill("TEST-ACCEPTED-HANDOVERS");
  await page
    .getByLabel("Coordination reason", { exact: true })
    .fill(
      "Resolve support record after source-confirmed original and temporary outcomes",
    );
  await page
    .getByRole("button", { name: "Review case action", exact: true })
    .click();
  await accept(page);
  expect(supportCases(await state(page))[0].status).toBe("Resolved");
  expect(protectedSources(await state(page))).toEqual(protectedSources(s));
  await shot(page, "A66-resolved-after-actual-source-handovers.png");
});

test("D: recovery rejects unavailable dates/resources and records only a guarded unbooked proposal", async ({
  page,
}) => {
  await load(page);
  await page.goto("/service-recovery?case=SUP-B13-DEMO-02");
  const before = await state(page);
  await page
    .getByRole("button", {
      name: "Propose follow-up SUP-B13-DEMO-02",
      exact: true,
    })
    .click();
  await page.getByLabel("Recovery reference").fill("REC-M14-UI");
  await page
    .getByLabel("Recovery action", { exact: true })
    .selectOption("Propose visit");
  await page.getByLabel("Proposed recovery date").fill("2027-02-22");
  await page
    .getByLabel("Customer arrangement context")
    .fill(
      "Proposed access arrangement; approval and compatibility remain pending",
    );
  await page
    .getByLabel("Recovery reason")
    .fill(
      "Investigate reported missed collection without replacing the original booking",
    );
  await page
    .getByRole("button", { name: "Review recovery follow-up", exact: true })
    .click();
  await expect(review(page).getByRole("alert")).toContainText(
    "Coverage/date/window",
  );
  await shot(page, "A67-unconfigured-Monday-proposal-blocked.png");
  await back(page);
  await page.getByLabel("Proposed recovery date").fill("2027-02-26");
  await page
    .getByLabel("Recovery vehicle", { exact: true })
    .selectOption("GA-3260-24");
  await page
    .getByRole("button", { name: "Review recovery follow-up", exact: true })
    .click();
  await expect(review(page).getByRole("alert")).toContainText("unavailable");
  await back(page);
  await page
    .getByLabel("Recovery vehicle", { exact: true })
    .selectOption("GA-2418-24");
  await page
    .getByRole("button", { name: "Review recovery follow-up", exact: true })
    .click();
  await accept(page);
  await expect(card(page, "Recorded recovery proposals")).toContainText(
    "owning workflow pending",
  );
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await shot(page, "A67-Friday-proposal-unbooked-no-duplicate-charge.png");
});

test("E: failed reminder retains its original snapshot through correlated retry, failure, sent/unknown and explicit synthetic delivery", async ({
  page,
}) => {
  await load(page);
  await page.goto("/notifications?notification=" + reminder);
  const before = await state(page),
    snapshot = structuredClone(
      notifications(before).find((n) => n.id === reminder)!.snapshot,
    );
  await page
    .getByRole("dialog", { name: "Notification " + reminder, exact: true })
    .getByRole("link", { name: "Booking · COL-SUB-AMA03", exact: true })
    .click();
  await expect(page).toHaveURL(/bookings\/COL-SUB-AMA03/);
  await page
    .getByRole("link", { name: "Return to support", exact: true })
    .click();
  await page
    .getByLabel("Notification action reason")
    .fill(
      "Retry original failed reminder without another accepted business event",
    );
  await page.getByLabel("Retry attempt reference").fill("ATT-M14-UI-R1");
  await page
    .getByRole("button", { name: "Review synthetic retry", exact: true })
    .click();
  await accept(page);
  await shot(page, "A68-correlated-retry-pending-original-failed.png");
  await notificationAction(page, "Start");
  await notificationAction(page, "Failed", "TEST-FAILURE:UI-R1");
  await page.getByLabel("Retry attempt reference").fill("ATT-M14-UI-R2");
  await page
    .getByRole("button", { name: "Review synthetic retry", exact: true })
    .click();
  await accept(page);
  await notificationAction(page, "Start");
  await notificationAction(page, "Sent");
  await expect(
    page.getByRole("dialog", { name: "Notification " + reminder, exact: true }),
  ).toContainText("Transport sent; delivery unknown");
  await shot(page, "A68-sent-is-delivery-unknown.png");
  await page
    .getByRole("button", { name: "Recheck recorded outcome", exact: true })
    .click();
  await expect(review(page).getByRole("alert")).toContainText(
    "already changed",
  );
  await expect(
    review(page).getByRole("button", { name: "Accept support action" }),
  ).toBeDisabled();
  await shot(page, "A68-duplicate-outcome-blocked.png");
  await back(page);
  await notificationAction(
    page,
    "Delivery confirmed",
    "TEST-DELIVERY:UI-R2-RECEIPT",
  );
  const n = notifications(await state(page)).find((n) => n.id === reminder)!;
  expect(n.snapshot).toEqual(snapshot);
  expect(n.attempts.map((a) => a.state)).toEqual([
    "Failed",
    "Failed",
    "Delivery confirmed",
  ]);
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await shot(page, "A68-explicit-synthetic-delivery-only.png");
});

test("F: template drafts reject private variables, preserve prior versions/messages and propose publication without activation", async ({
  page,
}) => {
  await load(page);
  const baseId = templateId("Collection reminder"),
    before = seedBusiness(),
    original = notifications(before).find((n) => n.id === reminder)!.snapshot;
  await page.goto("/notifications?view=templates");
  await page
    .getByRole("button", { name: "New template draft", exact: true })
    .click();
  await page
    .getByLabel("Template body", { exact: true })
    .fill("{{driver_name}} {{internal_note}}");
  await page
    .getByRole("button", { name: "Preview recipient content", exact: true })
    .click();
  await expect(
    page.getByRole("dialog", { name: "Template draft editor", exact: true }),
  ).toContainText("internal-only");
  await expect(
    page.getByRole("region", { name: "Customer recipient preview" }),
  ).toHaveCount(0);
  await shot(page, "A68-private-template-variables-rejected.png");
  await page
    .getByLabel("Template subject")
    .fill("Reminder update · {{service_reference}}");
  await page
    .getByLabel("Template body")
    .fill(
      "Hello {{customer_name}}, check collection {{service_reference}} on {{service_date}}. M14 draft wording.",
    );
  await page
    .getByLabel("Template change reason")
    .fill("Save a separate draft version; retain v1 sent content");
  await page
    .getByRole("button", { name: "Preview recipient content", exact: true })
    .click();
  await expect(
    page.getByRole("region", { name: "Customer recipient preview" }),
  ).toContainText("Ama Mensah");
  await shot(page, "A68-draft-recipient-preview.png");
  await page
    .getByRole("button", { name: "Review template version", exact: true })
    .click();
  await accept(page);
  const v2 = supportTemplates(await state(page)).find(
    (t) => t.id === baseId && t.version === 2,
  )!;
  await page
    .getByRole("button", {
      name: "Revise draft " + baseId + "-v2",
      exact: true,
    })
    .click();
  await page.getByLabel("Template body").fill(v2.body + " Second revision.");
  await page
    .getByLabel("Template change reason")
    .fill("Retain v2 and save revision3");
  await page
    .getByRole("button", { name: "Review template version", exact: true })
    .click();
  await accept(page);
  await page
    .getByLabel("Publication proposal reason")
    .fill(
      "Publication decision pending; no general communication authority granted",
    );
  await page
    .getByRole("button", {
      name: "Review publication " + baseId + "-v3",
      exact: true,
    })
    .click();
  await accept(page);
  const s = await state(page);
  expect(
    supportTemplates(s).find((t) => t.id === baseId && t.version === 2)?.body,
  ).toBe(v2.body);
  expect(
    supportTemplates(s).find((t) => t.id === baseId && t.version === 3)?.status,
  ).toBe("Publication proposed");
  expect(notifications(s).find((n) => n.id === reminder)?.snapshot).toEqual(
    original,
  );
  await shot(page, "A68-version-history-publication-proposal.png");
  await page
    .getByRole("link", {
      name: "Messages using " + baseId + "-v1",
      exact: true,
    })
    .click();
  await page.getByRole("button", { name: reminder, exact: true }).click();
  await expect(
    page.getByRole("region", { name: "Customer recipient preview" }),
  ).not.toContainText("M14 draft wording");
  await shot(page, "A68-historical-v1-message-unchanged.png");
});

test("notification draft, queue and cancellation are distinct and do not alter the booking", async ({
  page,
}) => {
  await load(page);
  await page.goto("/notifications");
  const before = await state(page);
  await page
    .getByRole("button", { name: "New notification draft", exact: true })
    .click();
  await page.getByLabel("Notification reference").fill("NOT-M14-DRAFT");
  await page
    .getByLabel("Support customer", { exact: true })
    .selectOption("CUS-B01-5");
  await page
    .getByLabel("Support source", { exact: true })
    .selectOption(JSON.stringify({ type: "Booking", id: "COL-B01-05" }));
  await page
    .getByLabel("Notification template version")
    .selectOption(templateId("Booking confirmation") + "-v1");
  await page
    .getByLabel("Notification draft reason")
    .fill("Prepare synthetic source-linked booking acknowledgment");
  await page
    .getByRole("button", { name: "Review notification draft", exact: true })
    .click();
  await accept(page);
  await page
    .getByRole("button", { name: "NOT-M14-DRAFT", exact: true })
    .click();
  await notificationAction(page, "Queue");
  await notificationAction(page, "Cancel");
  const n = notifications(await state(page)).find(
    (n) => n.id === "NOT-M14-DRAFT",
  )!;
  expect(n.attempts[0].state).toBe("Cancelled");
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await shot(page, "A68-cancelled-queued-draft-no-business-effect.png");
});

test("G/H: deletion request is accepted with paid services; coordination and evidence never delete records", async ({
  page,
}) => {
  await load(page);
  await page.goto("/deletion-requests");
  const before = await state(page);
  await deletionRequest(page);
  await expect(card(page, "Request DEL-M14-UI")).toContainText(
    "Request received",
  );
  await expect(
    card(page, "Customer services and company property"),
  ).toContainText("GH₵42.00");
  await shot(page, "A69-request-received-with-active-services.png");
  await page
    .getByLabel("Coordination state", { exact: true })
    .selectOption("Service coordination pending");
  await page
    .getByLabel("Coordination evidence", { exact: true })
    .fill("TEST-SERVICE-REVIEW:M14");
  await page
    .getByLabel("Deletion coordination reason")
    .fill(
      "Keep paid services and company-property duties; review identity and retention separately",
    );
  await page
    .getByRole("button", { name: "Review coordination step", exact: true })
    .click();
  await accept(page);
  await page.reload();
  await expect(card(page, "Request DEL-M14-UI")).toContainText(
    "Service coordination pending",
  );
  await expect(
    page.getByRole("button", {
      name: "Permanent deletion unavailable",
      exact: true,
    }),
  ).toBeDisabled();
  await page
    .getByLabel("Coordination evidence", { exact: true })
    .fill("TEST-IDENTITY:M14-REQUEST");
  await page
    .getByLabel("Deletion coordination reason")
    .fill("Receive a test reference; actual identity remains unverified");
  await page
    .getByRole("button", {
      name: "Record synthetic identity evidence",
      exact: true,
    })
    .click();
  await accept(page);
  await expect(card(page, "Request DEL-M14-UI")).toContainText(
    "verification pending",
  );
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await shot(page, "A69-service-identity-coordination-no-deletion.png");
});

test("I: ordinary support has no refund, financial-adjustment, physical-handover or deletion authority", async ({
  page,
}) => {
  await load(page);
  await page.goto("/support/" + amaCase);
  const before = await state(page);
  await profile(page, "support");
  await page
    .getByRole("link", { name: "Return · RET-FEB-02", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Prepare depot release", exact: true })
    .click();
  await page
    .getByLabel("Observed physical bin ID", { exact: true })
    .fill("DMP-M01");
  await page
    .getByLabel("Physical evidence or reason")
    .fill("TEST-SUPPORT-ROLE must not accept physical release");
  await page
    .getByLabel("I confirm the stated physical action or observation")
    .check();
  await page
    .getByRole("button", { name: "Review physical action", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Accept bin operation", exact: true })
    .click();
  await expect(page.getByRole("dialog").getByRole("alert")).toContainText(
    /permission|authoris|permitted/i,
  );
  expect(await state(page)).toEqual(before);
  await shot(page, "A66-support-role-cannot-handover.png");
  await page.getByRole("button", { name: "Back to edit", exact: true }).click();
  await page
    .getByRole("link", { name: "Return to support", exact: true })
    .click();
  await page
    .getByRole("link", { name: "Financial overview", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "Required capability: report-read",
  );
  await page.goto("/financial-adjustments");
  await expect(page.locator("main")).toContainText("Restricted");
  await expect(
    page.getByRole("button", {
      name: "Prepare financial adjustment",
      exact: true,
    }),
  ).toHaveCount(0);
  expect(await state(page)).toEqual(before);
  await page
    .getByRole("link", { name: "Payments & reports", exact: true })
    .click();
  await expect(page.locator("main")).toContainText(/restricted|cannot access/i);
  await page.getByRole("link", { name: "Support", exact: true }).click();
  await page
    .getByRole("link", { name: "Deletion requests", exact: true })
    .click();
  await expect(
    page.getByRole("button", {
      name: "Record synthetic identity evidence",
      exact: true,
    }),
  ).toBeDisabled();
  await expect(
    page.getByRole("button", {
      name: "Permanent deletion unavailable",
      exact: true,
    }),
  ).toBeDisabled();
  expect(await state(page)).toEqual(before);
  await shot(page, "A69-support-role-no-administrative-deletion.png");
});

test("read-only support masks internal notes and disables record/template/coordination writes", async ({
  page,
}) => {
  const s = supportApply(seedBusiness(), {
    kind: "internal-note",
    caseId: amaCase,
    note: "PRIVATE-READONLY-M14 investigation",
  });
  await load(page, s);
  await page.goto("/support/" + amaCase);
  await profile(page, "read-only");
  await expect(card(page, "Internal investigation notes")).not.toContainText(
    "PRIVATE-READONLY-M14",
  );
  await expect(
    page.getByRole("button", { name: "Add internal note", exact: true }),
  ).toBeDisabled();
  await expect(
    page.getByRole("button", { name: "Customer update", exact: true }),
  ).toBeDisabled();
  await shot(page, "A66-read-only-private-notes-masked.png");
  await page.getByRole("link", { name: "Notifications", exact: true }).click();
  await page
    .getByRole("button", { name: "Template library", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "New template draft", exact: true }),
  ).toBeDisabled();
  await page
    .getByRole("link", { name: "Deletion requests", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Record deletion request", exact: true }),
  ).toBeDisabled();
  expect(await state(page)).toEqual(s);
});

test("failed mock save retains the reviewed draft and retries the same action once", async ({
  page,
}) => {
  await load(page);
  await page.goto("/support");
  const before = await state(page);
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await newCase(page, "SUP-M14-FAIL");
  await review(page)
    .getByLabel("I reviewed this support action and its source")
    .check();
  await review(page)
    .getByRole("button", { name: "Accept support action", exact: true })
    .click();
  await expect(review(page)).toContainText("Simulated save failed");
  expect(await state(page)).toEqual(before);
  await shot(page, "A66-failed-save-no-partial-case.png");
  await review(page)
    .getByRole("button", { name: "Accept support action", exact: true })
    .click();
  await expect(review(page)).toHaveCount(0);
  expect(
    supportCases(await state(page)).filter((c) => c.id === "SUP-M14-FAIL"),
  ).toHaveLength(1);
});

test("schema11 migration writes nothing on hydration and saves12 without changing earlier financial/physical journals", async ({
  page,
}) => {
  const s = supportMigrationFixture(),
    old = legacySnapshot(s, 11),
    raw = JSON.stringify({
      version: 11,
      dataset: "dumpiit-synthetic-demo",
      business: old,
    });
  await rawLoad(page, raw);
  await page.goto("/support/" + amaCase);
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  await reply(page);
  await accept(page);
  const saved = await state(page);
  expect(
    await page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k)!).version,
      key,
    ),
  ).toBe(14);
  for (const k of Object.keys(old) as (keyof BusinessState)[])
    if (!["acceptedIds", "activity", "revision"].includes(k))
      expect(saved[k], k).toEqual(old[k]);
  await page.reload();
  expect((await state(page)).supportEvents).toHaveLength(1);
  await shot(page, "A66-schema11-to12-retained-records.png");
});

test("K: support, template and deletion changes persist together and only confirmed reset restores all seed relationships", async ({
  page,
}) => {
  let s = seedBusiness();
  s = supportApply(s, {
    kind: "customer-update",
    caseId: amaCase,
    notificationId: "NOT-M14-PERSIST",
    update: "reviewing",
    channel: "Email",
    note: "Accepted typed support fixture; form exercised in JourneyC",
  });
  const base = supportTemplates(s).find(
    (t) => t.family === "Collection reminder",
  )!;
  s = supportApply(s, {
    kind: "template-save",
    record: {
      ...base,
      version: 2,
      status: "Draft",
      body: base.body + " Retained draft version.",
    },
    note: "Accepted template fixture; editor exercised in JourneyF",
  });
  s = supportApply(s, {
    kind: "deletion-request",
    record: {
      id: "DEL-M14-PERSIST",
      customerId: "CUS-B01-3",
      requestedAt: "2027-02-19T13:30:00Z",
      note: "Request with paid service",
      state: "Request received",
      identity: "Verification required",
      evidence: "",
    },
    note: "Accepted deletion fixture; form exercised in JourneyG",
  });
  await load(page, s);
  await page.goto("/deletion-requests?request=DEL-M14-PERSIST");
  await page.reload();
  expect(await state(page)).toEqual(s);
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Keep local work", exact: true })
    .click();
  expect(await state(page)).toEqual(s);
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  expect(await state(page)).toEqual(seedBusiness());
  expect(supportTemplates(await state(page))).toHaveLength(13);
  expect(deletionRequests(await state(page))).toHaveLength(1);
  expect(notifications(await state(page))).toHaveLength(2);
});

test("J: completed-pickup support keeps failed cleanup incomplete and exposes no gallery or media restore", async ({
  page,
}) => {
  await load(page);
  await page.goto("/support/SUP-B13-DEMO-03");
  const before = await state(page);
  await expect(card(page, "Pickup-media lifecycle")).toContainText(
    "technical outcome unverified",
  );
  await expect(page.locator("main img, main video")).toHaveCount(0);
  await page
    .getByRole("button", {
      name: "Record failed cleanup follow-up",
      exact: true,
    })
    .click();
  await accept(page);
  await expect(card(page, "Pickup-media lifecycle")).toContainText("Failed");
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await page.reload();
  await expect(card(page, "Pickup-media lifecycle")).toContainText("Failed");
  await shot(page, "A66-cleanup-failed-no-media-restore.png");
});

test("concurrent support ownership cannot overwrite another tab's accepted responsibility", async ({
  page,
  context,
}) => {
  await load(page);
  await page.goto("/support/" + amaCase);
  await page
    .getByRole("button", { name: "Owner, follow-up and status", exact: true })
    .click();
  await page.getByLabel("Responsible employee").selectOption("EMP-008");
  await page
    .getByLabel("Coordination reason", { exact: true })
    .fill("Older office draft must not overwrite accepted responsibility");
  const other = await context.newPage();
  await other.goto("/support/" + amaCase);
  await other
    .getByRole("button", { name: "Owner, follow-up and status", exact: true })
    .click();
  await other.getByLabel("Responsible employee").selectOption("EMP-007");
  await other
    .getByLabel("Coordination reason", { exact: true })
    .fill("Newer accepted staff responsibility");
  await other
    .getByRole("button", { name: "Review case action", exact: true })
    .click();
  await accept(other);
  await page
    .getByRole("button", { name: "Review case action", exact: true })
    .click();
  await review(page)
    .getByLabel("I reviewed this support action and its source")
    .check();
  await review(page)
    .getByRole("button", { name: "Accept support action", exact: true })
    .click();
  expect(supportCases(await state(page))[0].ownerEmployeeId).toBe("EMP-007");
  await expect(page.locator("body")).toContainText(
    /another tab|storage recovery/i,
  );
  await shot(page, "A66-concurrent-owner-overwrite-blocked.png");
  await page.reload();
  await expect(card(page, "Original bin return follow-up")).toContainText(
    "EMP-007",
  );
  await other.close();
});

test("missing case references show an honest unavailable state without another customer's data", async ({
  page,
}) => {
  await load(page);
  await page.goto("/support/NOT-A-CASE");
  await expect(page.getByRole("alert")).toContainText("Case unavailable");
  await expect(page.locator("main")).not.toContainText("Ama Mensah");
  await shot(page, "A66-missing-case-no-unrelated-record.png");
});

test("five primaries at1024 and390 keep labels/actions readable and all source columns reachable", async ({
  page,
}) => {
  await load(page);
  for (const width of [1024, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [route, id, title, table] of [
      ["/support", "A65", "Support cases", "Support cases table"],
      [
        "/support/" + amaCase,
        "A66",
        "Support case details",
        "Case obligation table",
      ],
      [
        "/service-recovery",
        "A67",
        "Service recovery queue",
        "Service recovery table",
      ],
      [
        "/notifications",
        "A68",
        "Notifications and templates",
        "Notification history table",
      ],
      [
        "/deletion-requests",
        "A69",
        "Account deletion requests",
        "Deletion requests table",
      ],
    ]) {
      await page.goto(route);
      await expect(
        page.getByRole("heading", { name: title, exact: true }),
      ).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
      ).toBe(true);
      await shot(page, id + "-" + width + ".png");
      if (width === 390) {
        const region = page.getByRole("region", { name: table, exact: true });
        await region.focus();
        await region.press("ArrowRight");
        await expect
          .poll(() => region.evaluate((e) => e.scrollLeft))
          .toBeGreaterThan(0);
        await region.evaluate((e) => {
          e.scrollLeft = e.scrollWidth;
        });
        const bounds = await region.evaluate((e) => ({
          r: e.getBoundingClientRect().right,
          c: e
            .querySelector("tr:last-child td:last-child")!
            .getBoundingClientRect().right,
        }));
        expect(bounds.c).toBeLessThanOrEqual(bounds.r + 1);
        await capture(page, {
          path: path.join(output, id + "-390-scrolled.png"),
        });
      }
    }
  }
});



