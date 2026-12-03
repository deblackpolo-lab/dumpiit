import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
import { seedBusiness } from "../src/data/seed";
import { encodeDemo } from "../src/data/persistence";
import { legacySnapshot } from "../src/test/legacy";
import { supportMigrationFixture } from "../src/test/supportFixtures";
import { existingAction } from "../src/test/administrationFixtures";
import {
  sampleImport,
  staffDirectory,
  staffGrant,
  currentSettings,
  backgroundJobs,
  mediaTasks,
  type BusinessState,
} from "@dumpiit/domain";
const key = "dumpiit.admin.synthetic.v1",
  out = path.resolve(evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ?? "../../docs/evidence/admin-frontend-acceptance-v02");
test.use({ storageState: { cookies: [], origins: [] } });
const external = new WeakMap<Page, string[]>(),
  faults = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const requests: string[] = [],
    errors: string[] = [];
  external.set(page, requests);
  faults.set(page, errors);
  page.on("request", (r) => {
    if (
      !r.url().startsWith("http://127.0.0.1:5173/") &&
      !r.url().startsWith("data:") &&
      !r.url().startsWith("blob:")
    )
      requests.push(r.url());
  });
  page.on("pageerror", (e) => errors.push(e.message));
});
test.afterEach(({ page }) => {
  expect(external.get(page)).toEqual([]);
  expect(faults.get(page)).toEqual([]);
});
async function rawLoad(page: Page, raw: string) {
  await page.addInitScript(
    ({ key, raw }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    { key, raw },
  );
}
async function load(page: Page, s = seedBusiness()) {
  await rawLoad(page, encodeDemo(s));
}
async function state(page: Page): Promise<BusinessState> {
  return page.evaluate(
    (k) => JSON.parse(localStorage.getItem(k)!).business,
    key,
  );
}
function protectedSources(s: BusinessState) {
  const {
    administrationEvents,
    auditSnapshots,
    activity,
    acceptedIds,
    revision,
    ...sources
  } = s;
  void administrationEvents;
  void auditSnapshots;
  void activity;
  void acceptedIds;
  void revision;
  return sources;
}
function card(page: Page, title: string) {
  return page
    .locator(".card")
    .filter({ has: page.getByRole("heading", { name: title, exact: true }) });
}
const review = (page: Page) =>
  page.getByRole("dialog", {
    name: "Review administration action",
    exact: true,
  });
async function accept(page: Page) {
  const code = review(page).getByLabel("Mock owner re-authentication code", {
    exact: true,
  });
  if (await code.count()) await code.fill("246810");
  await review(page)
    .getByRole("checkbox", {
      name: "I reviewed the source, scope and synthetic consequences",
      exact: true,
    })
    .check();
  await review(page)
    .getByRole("button", { name: "Accept administration action", exact: true })
    .click();
  await expect(review(page)).toHaveCount(0);
}
async function back(page: Page) {
  await review(page)
    .getByRole("button", { name: "Back to administration draft", exact: true })
    .click();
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
  await capture(page, { path: path.join(out, name), fullPage: !modal });
}
async function profile(page: Page, value: string) {
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption(value);
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
}
async function signIn(page: Page, email: string) {
  await page.goto("/access");
  await page.getByLabel("Staff email address").fill(email);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByLabel("Email code").fill("246810");
  await page
    .getByRole("button", { name: "Verify and sign in", exact: true })
    .click();
  await expect(page).not.toHaveURL(/\/access$/);
}
async function contactProposal(
  page: Page,
  id = "CFG-M15-UI",
  keyName = "Support email",
) {
  await page
    .getByRole("button", { name: "Propose configuration change", exact: true })
    .click();
  await page.getByLabel("Configuration proposal reference").fill(id);
  await page.getByLabel("Setting to propose").selectOption(keyName);
  await page
    .getByLabel("Configuration proposal reason")
    .fill(
      "Review synthetic contact/policy impact; preserve all accepted source obligations",
    );
  await page
    .getByRole("button", { name: "Review configuration proposal", exact: true })
    .click();
}
async function filePreview(
  page: Page,
  category = "Company bins",
  batch = "IMP-M15-UI",
  csv?: string,
) {
  await page
    .getByLabel("Import category", { exact: true })
    .selectOption(category);
  await page.getByLabel("Import batch reference", { exact: true }).fill(batch);
  await page
    .getByLabel("Choose synthetic CSV file", { exact: true })
    .setInputFiles({
      name: "synthetic-m15.csv",
      mimeType: "text/csv",
      buffer: Buffer.from(
        csv ?? sampleImport(category as Parameters<typeof sampleImport>[0]),
      ),
    });
  await expect(page.getByLabel("CSV source filename")).toHaveValue(
    "synthetic-m15.csv",
  );
  await page
    .getByRole("button", { name: "Validate CSV dry run", exact: true })
    .click();
}
async function importReview(page: Page) {
  await page
    .getByRole("checkbox", {
      name: "I reviewed accepted, skipped, rejected and unposted rows",
      exact: true,
    })
    .check();
  await page
    .getByLabel("Import review reason")
    .fill(
      "Explicitly accept eligible synthetic rows and retain skipped/rejected/unposted source evidence",
    );
  await page
    .getByRole("button", { name: "Review canonical import", exact: true })
    .click();
}
async function jobReason(page: Page) {
  await page
    .getByLabel("Recovery attempt reason")
    .fill(
      "Reconcile the same synthetic source identity; no new service, payment, credit or movement",
    );
}
async function retryJob(page: Page, attempt = "ATT-M15-UI") {
  await page.getByLabel("Recovery attempt reference").fill(attempt);
  await jobReason(page);
  await page
    .getByRole("button", { name: "Review correlated retry", exact: true })
    .click();
  await accept(page);
}
async function jobResult(
  page: Page,
  value: string,
  evidence = "TEST-JOB:UI-READBACK",
) {
  await page.getByLabel("Synthetic job evidence").fill(evidence);
  await page
    .getByRole("button", { name: "Review job " + value, exact: true })
    .click();
  await accept(page);
}
async function cleanupReason(page: Page) {
  await page
    .getByLabel("Cleanup action reason")
    .fill(
      "Record isolated synthetic cleanup evidence; preserve completed collection and separate bin obligations",
    );
}
async function startCleanup(page: Page, attempt = "CLEAN-ATT-M15-UI") {
  await cleanupReason(page);
  await page.getByLabel("Cleanup attempt reference").fill(attempt);
  await page
    .getByRole("button", { name: "Review start cleanup", exact: true })
    .click();
  await accept(page);
}
async function ackCleanup(
  page: Page,
  target: string,
  outcome = "Acknowledged",
) {
  await page.getByLabel("Cleanup acknowledgement target").selectOption(target);
  await page
    .getByLabel("Cleanup acknowledgement evidence")
    .fill("TEST-CLEANUP:UI-" + target.replace(/ /g, "-"));
  await page
    .getByRole("button", {
      name: "Review " + outcome + " acknowledgement",
      exact: true,
    })
    .click();
  await accept(page);
}

test("A/C: reviewed employee capabilities survive sign-in, refresh and direct URLs without approval/payroll escalation", async ({
  page,
  context,
}) => {
  await load(page);
  await page.goto("/roles");
  const before = await state(page),
    email = staffDirectory(before).find(
      (p) => p.employeeId === "EMP-DEMO-011",
    )!.id;
  await page
    .getByRole("button", { name: "Open access EMP-DEMO-011", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Propose capability assignment", exact: true })
    .click();
  await page
    .getByLabel("Capability assignment reason")
    .fill(
      "TEST existing employee may enter expenses only; no approval or payroll grant",
    );
  await page
    .getByRole("button", { name: "Review capability assignment", exact: true })
    .click();
  await expect(review(page)).toContainText("purchasing-write");
  await expect(review(page)).not.toContainText("payroll-pay");
  await accept(page);
  expect(staffGrant(await state(page), email).permissions).toEqual([
    "read",
    "finance-read",
    "purchasing-write",
  ]);
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await shot(page, "A70-reviewed-expense-capabilities-no-payroll.png");
  await signIn(page, email);
  await page.goto("/expenses");
  await expect(
    page.getByRole("heading", { name: "Expenses", exact: true }),
  ).toBeVisible();
  await page.goto("/salary-periods/SAL-FEB-DEMO-01");
  await expect(
    page.getByRole("heading", { name: "Restricted access", exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Restricted access", exact: true }),
  ).toBeVisible();
  await page.goto("/financial-adjustments");
  await expect(page.getByRole("alert")).toContainText("report-read");
  await shot(page, "A70-scoped-identity-direct-route-denied-after-refresh.png");
  const other = await context.newPage();
  await other.goto("/salary-periods");
  await expect(
    other.getByRole("heading", { name: "Restricted access", exact: true }),
  ).toBeVisible();
  await other.close();
});
test("B: actual Yaw Driver revocation retains employee/pay/assignments/custody and the canonical unavailable workspace", async ({
  page,
}) => {
  await load(page);
  await page.goto("/roles");
  const before = await state(page);
  await page
    .getByRole("button", { name: "Open access EMP-007", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Review Driver revocation", exact: true })
    .click();
  await page
    .getByLabel("Driver revocation reason")
    .fill(
      "Review EMP-007 / DRV-007 as one person; retain current work and salary obligations",
    );
  await page
    .getByLabel("Mock owner re-authentication code", { exact: true })
    .fill("246810");
  await page
    .getByRole("checkbox", {
      name: "I reviewed access and retained obligations",
      exact: true,
    })
    .check();
  await page
    .getByRole("button", { name: "Confirm Driver revocation", exact: true })
    .click();
  await expect(card(page, "Existing Driver work retained")).toContainText(
    "Driver workspace unavailable",
  );
  const after = await state(page);
  expect(after.drivers.find((d) => d.id === "DRV-007")?.authorised).toBe(false);
  for (const k of [
    "employees",
    "persons",
    "bookings",
    "assignments",
    "progress",
    "bins",
    "treasuryBase",
    "treasuryEvents",
  ] as const)
    expect(after[k], k).toEqual(before[k]);
  await shot(page, "A70-Yaw-revoked-employment-and-work-retained.png");
  await page
    .getByRole("link", { name: "Open Driver source", exact: true })
    .click();
  await expect(page).toHaveURL(/drivers\/DRV-007/);
  await page
    .getByRole("link", { name: "Return to administration", exact: true })
    .click();
  await expect(page).toHaveURL(/roles\?staff=/);
  await page.reload();
  await expect(card(page, "Existing Driver work retained")).toContainText(
    "Driver workspace unavailable",
  );
});
test("C: Support scope cannot bypass direct finance, salary, access or cleanup routes after reload", async ({
  page,
}) => {
  await load(page);
  await page.goto("/support");
  const before = await state(page);
  await profile(page, "support");
  for (const route of [
    "/refunds/RF-DEMO-01",
    "/salary-periods/SAL-FEB-DEMO-01",
    "/financial-adjustments",
    "/roles",
    "/media-cleanup",
  ]) {
    await page.goto(route);
    await expect(
      page.getByRole("heading", { name: "Restricted access", exact: true }),
    ).toBeVisible();
  }
  expect(await state(page)).toEqual(before);
  await shot(page, "A70-support-direct-restricted-routes.png");
  await page.goto("/support");
  await expect(
    page.getByRole("heading", { name: "Support cases", exact: true }),
  ).toBeVisible();
});
test("D: actual accepted financial correction has immutable actor/source/original/current snapshots and owning-source navigation", async ({
  page,
}) => {
  const fixture = supportMigrationFixture(),
    a = fixture.auditSnapshots.find(
      (a) => a.action === "reporting:adjustment-approve",
    )!;
  await load(page, fixture);
  await page.goto("/audit?event=" + a.id);
  const details = card(page, "Read-only audit event");
  await expect(details).toContainText("EXP-NET-DEMO-01");
  await expect(details).toContainText("20000");
  await expect(details).toContainText("18000");
  await expect(details).toContainText("Software and communication");
  await expect(details.locator("input,textarea,select")).toHaveCount(0);
  await shot(page, "A71-financial-correction-immutable-before-after.png");
  await page
    .getByRole("link", { name: "Open owning source", exact: true })
    .click();
  await expect(page).toHaveURL(/financial-adjustments/);
  await page
    .getByRole("link", { name: "Return to administration", exact: true })
    .click();
  expect(await state(page)).toEqual(fixture);
  const download = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Download scoped audit CSV", exact: true })
    .click();
  const file = await download;
  await file.saveAs(path.join(out, "A71-scoped-audit.csv"));
  expect(await file.failure()).toBeNull();
  const salary = fixture.auditSnapshots.find(
    (event) => event.action === "treasury:salary-confirm",
  )!;
  await page.goto("/audit?event=" + salary.id);
  await expect(card(page, "Read-only audit event")).toContainText(
    "SALPAY-YAW-500",
  );
  await expect(card(page, "Read-only audit event")).toContainText("confirm");
  await shot(page, "A71-salary-canonical-payment-before-after.png");
  await page
    .getByRole("link", { name: "Open owning source", exact: true })
    .click();
  await expect(page).toHaveURL(/salary-periods\/SAL-FEB-DEMO-01/);
  expect(await state(page)).toEqual(fixture);
});
test("D: audit search/outcome filters and read-only sensitive-source denial expose no payroll values", async ({
  page,
}) => {
  const fixture = supportMigrationFixture(),
    a = fixture.auditSnapshots.find(
      (a) => a.action === "treasury:salary-confirm",
    )!;
  await load(page, fixture);
  await page.goto("/audit");
  await page.getByLabel("Find actor, action or source").fill("not-a-source");
  await expect(
    page.getByText("No matching audit events.", { exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Clear audit filters", exact: true })
    .click();
  await profile(page, "read-only");
  await page.goto("/audit?event=" + a.id);
  await expect(card(page, "Read-only audit event")).toContainText(
    "Restricted source evidence",
  );
  await expect(card(page, "Read-only audit event")).not.toContainText(
    "sourceCurrentPesewas",
  );
  await shot(page, "A71-payroll-source-restricted.png");
  expect(await state(page)).toEqual(fixture);
});
test("E: contact proposal/acceptance preserve source prices, four slots and immutable prior contact", async ({
  page,
}) => {
  await load(page);
  await page.goto("/settings");
  const before = await state(page);
  await contactProposal(page);
  await expect(review(page)).toContainText("Contact display only");
  await shot(page, "A72-contact-impact-review.png");
  await accept(page);
  await expect(card(page, "Business configuration")).toContainText(
    "support@example.test",
  );
  await page
    .getByRole("button", { name: "Review acceptance CFG-M15-UI", exact: true })
    .click();
  await accept(page);
  await expect(card(page, "Business configuration")).toContainText(
    "office.support@example.test",
  );
  await expect(card(page, "Configuration revision history")).toContainText(
    "v1 · support@example.test",
  );
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await page.reload();
  expect(currentSettings(await state(page)).version).toBe(2);
  await shot(page, "A72-safe-contact-v2-original-v1-preserved.png");
});
test("E: proposed O3 policy impact remains unresolved and cannot be activated through contact fixture authority", async ({
  page,
}) => {
  await load(page);
  await page.goto("/settings");
  const before = await state(page);
  await contactProposal(page, "POL-M15-UI", "Policy proposal");
  await expect(
    page.getByRole("region", { name: "Configuration impact table" }),
  ).toContainText("COL-B01-03");
  await accept(page);
  await page
    .getByRole("button", { name: "Review acceptance POL-M15-UI", exact: true })
    .click();
  await expect(review(page).getByRole("alert")).toContainText("unresolved");
  await expect(
    review(page).getByRole("button", { name: "Accept administration action" }),
  ).toBeDisabled();
  await shot(page, "A72-policy-publication-held.png");
  await back(page);
  await page
    .getByRole("button", { name: "Review rejection POL-M15-UI", exact: true })
    .click();
  await accept(page);
  await expect(card(page, "Configuration revision history")).toContainText(
    "Rejected",
  );
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
});
test("F: actual local CSV maps/parses new, duplicate and invalid bin rows and atomically imports one canonical identity", async ({
  page,
}) => {
  await load(page);
  await page.goto("/imports");
  const before = await state(page);
  await filePreview(page);
  await expect(card(page, "Parsed row review")).toContainText("1 new eligible");
  await expect(
    page.getByRole("region", { name: "Import preview rows table" }),
  ).toContainText("Duplicate skipped");
  await expect(
    page.getByRole("region", { name: "Import preview rows table" }),
  ).toContainText("Invalid rejected");
  await shot(page, "A73-real-local-CSV-preview-partial.png");
  await importReview(page);
  await accept(page);
  await expect(card(page, "Import result · IMP-M15-UI")).toContainText(
    "Accepted in canonical source",
  );
  const after = await state(page);
  expect(after.physicalBins).toHaveLength(before.physicalBins.length + 1);
  expect(after.physicalBins.filter((b) => b.id === "DMP-M15-001")).toHaveLength(
    1,
  );
  expect(after.bins).toEqual(before.bins);
  expect(after.financialEvents).toEqual(before.financialEvents);
  await page.reload();
  await expect(card(page, "Import result · IMP-M15-UI")).toContainText(
    "DMP-M15-001",
  );
  await shot(page, "A73-canonical-import-result-source-retained.png");
});
test("F: malformed/oversize files and invalid field mappings retain accepted sources", async ({
  page,
}) => {
  await load(page);
  await page.goto("/imports");
  const before = await state(page);
  await page.getByLabel("Choose synthetic CSV file").setInputFiles({
    name: "invalid.csv",
    mimeType: "text/csv",
    buffer: Buffer.from("id,id\nA,B"),
  });
  await expect(page.getByRole("alert")).toContainText("headers");
  await page.getByLabel("Choose synthetic CSV file").setInputFiles({
    name: "too-large.csv",
    mimeType: "text/csv",
    buffer: Buffer.from("x".repeat(70000)),
  });
  await expect(page.getByRole("alert")).toContainText("64KiB");
  await filePreview(page, "Company bins", "IMP-MAP-UI");
  await page.getByLabel("Map size", { exact: true }).selectOption("id");
  await page
    .getByRole("button", { name: "Validate CSV dry run", exact: true })
    .click();
  await expect(
    card(page, "Parsed row review").getByRole("alert"),
  ).toContainText("Map every required");
  expect(await state(page)).toEqual(before);
  await shot(page, "A73-invalid-mapping-no-import.png");
});
test("F: a repeated accepted file cannot recreate its canonical company bin", async ({
  page,
}) => {
  await load(page);
  await page.goto("/imports");
  await filePreview(page);
  await importReview(page);
  await accept(page);
  const before = await state(page);
  await filePreview(page, "Company bins", "IMP-M15-REPEAT");
  await importReview(page);
  await expect(review(page).getByRole("alert")).toContainText(
    "No new eligible source rows",
  );
  await expect(
    review(page).getByRole("button", { name: "Accept administration action" }),
  ).toBeDisabled();
  expect(await state(page)).toEqual(before);
  await shot(page, "A73-repeat-import-no-second-asset.png");
});
test("G: real parsed opening worksheet stays unposted and cannot create sales, costs, payables or another balance", async ({
  page,
}) => {
  await load(page);
  await page.goto("/imports");
  const before = await state(page);
  await filePreview(page, "Opening balances", "IMP-OPENING-UI");
  await expect(card(page, "Parsed row review")).toContainText(
    "1 unposted/review required",
  );
  await importReview(page);
  await accept(page);
  await expect(card(page, "Import result · IMP-OPENING-UI")).toContainText(
    "O7 basis/approval unresolved",
  );
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await shot(page, "A73-opening-worksheet-unposted-not-revenue.png");
  await filePreview(
    page,
    "Opening balances",
    "IMP-OPENING-REPEAT",
    sampleImport("Opening balances").replace("OB-M15-TEST", "OB-RENAMED"),
  );
  await expect(card(page, "Parsed row review")).toContainText(
    "Invalid rejected",
  );
  expect((await state(page)).treasuryBase).toEqual(before.treasuryBase);
});
test("H: correlated scheduling metadata retry remains pending until explicit processing/outcome; existing slot is not recreated", async ({
  page,
}) => {
  await load(page);
  await page.goto("/system-recovery?job=JOB-SCHEDULE-M15");
  const before = await state(page);
  await retryJob(page);
  await expect(card(page, "Job details · JOB-SCHEDULE-M15")).toContainText(
    "Retry pending",
  );
  await shot(page, "A74-retry-pending-no-success.png");
  await jobResult(page, "Processing", "");
  await jobResult(page, "Completed with evidence");
  const job = backgroundJobs(await state(page)).find(
    (j) => j.id === "JOB-SCHEDULE-M15",
  )!;
  expect(job.attempts.map((a) => a.state)).toEqual([
    "Failed",
    "Completed with evidence",
  ]);
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await page
    .getByRole("link", { name: "Open recovery source", exact: true })
    .click();
  await expect(page).toHaveURL(/bookings\/COL-SUB-AMA03/);
  await page
    .getByRole("link", { name: "Return to administration", exact: true })
    .click();
  await shot(page, "A74-correlation-preserved-evidenced-metadata-only.png");
});
test("I: unknown financial outcome and conflicted physical work cannot be blindly retried", async ({
  page,
}) => {
  await load(page);
  const jobs = backgroundJobs(seedBusiness()),
    unknown = jobs.find((j) => j.state === "Unknown outcome")!;
  await page.goto("/system-recovery?job=" + encodeURIComponent(unknown.id));
  const before = await state(page);
  await jobReason(page);
  await page
    .getByRole("button", { name: "Review retry eligibility", exact: true })
    .click();
  await expect(review(page).getByRole("alert")).toContainText(
    "cannot be blindly repeated",
  );
  await expect(
    review(page).getByRole("button", { name: "Accept administration action" }),
  ).toBeDisabled();
  await shot(page, "A74-unknown-outcome-blind-retry-blocked.png");
  expect(await state(page)).toEqual(before);
});
test("H/I: failed retry remains failed; a later uncertain result cannot turn successful merely by another request", async ({
  page,
}) => {
  await load(page);
  await page.goto("/system-recovery?job=JOB-CSV-M15");
  const before = await state(page);
  await retryJob(page, "ATT-CSV-UI-1");
  await jobResult(page, "Processing", "");
  await jobResult(page, "Failed", "TEST-JOB:CSV-FAILED");
  await retryJob(page, "ATT-CSV-UI-2");
  await jobResult(page, "Processing", "");
  await jobResult(page, "Unknown outcome", "TEST-JOB:CSV-UNKNOWN");
  await page
    .getByRole("button", { name: "Review retry eligibility", exact: true })
    .click();
  await expect(review(page).getByRole("alert")).toContainText(
    "Unknown/conflict",
  );
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await shot(page, "A74-failed-and-unknown-attempt-history.png");
});
test("H: backup metadata and restore-test evidence are separate and no production restore is exposed", async ({
  page,
}) => {
  await load(page);
  await page.goto("/system-recovery");
  const before = await state(page);
  await page
    .getByLabel("Synthetic backup metadata evidence")
    .fill("TEST-BACKUP:UI-METADATA");
  await page
    .getByLabel("Backup metadata reason")
    .fill(
      "Record synthetic backup verification metadata; no restore test performed",
    );
  await page
    .getByRole("button", { name: "Review metadata evidence", exact: true })
    .click();
  await accept(page);
  await expect(card(page, "Backup and restore-test metadata")).toContainText(
    "Not performed / unavailable",
  );
  await expect(
    page.getByRole("button", { name: /restore backup|restore database/i }),
  ).toHaveCount(0);
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await shot(page, "A74-backup-metadata-no-restore-proof.png");
});
test("J: actual UI collection completion triggers cleanup immediately while original return stays owed", async ({
  page,
}) => {
  let fixture = seedBusiness();
  fixture = existingAction(fixture, {
    type: "assign",
    bookingIds: ["COL-B01-03"],
    driverId: "DRV-007",
    vehicleId: "GA-2418-24",
  });
  for (const phase of ["En route", "Arrived", "Waste emptied"] as const)
    fixture = existingAction(fixture, {
      type: "progress",
      bookingId: "COL-B01-03",
      phase,
      note: "Accepted canonical progress setup",
    });
  await load(page, fixture);
  await page.goto("/routes");
  await page
    .getByRole("button", { name: "Monitor Adjoa Asare", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Record Completed", exact: true })
    .click();
  await page
    .getByRole("checkbox", { name: "Agreed waste was emptied", exact: true })
    .check();
  await page.getByRole("checkbox", { name: /was taken for washing/ }).check();
  await page
    .getByRole("button", { name: "Accept completed collection", exact: true })
    .click();
  await page.goto(
    "/media-cleanup?task=" + encodeURIComponent("CLEANUP:COL-B01-03"),
  );
  await expect(
    card(page, "Cleanup details · CLEANUP:COL-B01-03"),
  ).toContainText("independently owed");
  const s = await state(page),
    task = mediaTasks(s).find((t) => t.id === "CLEANUP:COL-B01-03")!;
  expect(task.completionId).toBe(s.auditSnapshots.at(-1)!.id);
  expect(task.state).toBe("Queued");
  expect(s.bins.find((b) => b.binId === "DMP-M04")?.originalReturned).toBe(
    false,
  );
  await shot(page, "A75-actual-collection-completion-trigger-return-owed.png");
});
test("J: partial storage acknowledgements and failed cache remain incomplete through correlated retry", async ({
  page,
}) => {
  await load(page);
  await page.goto(
    "/media-cleanup?task=" + encodeURIComponent("CLEANUP:COL-M5-01"),
  );
  const before = await state(page);
  await startCleanup(page);
  await ackCleanup(page, "Original storage");
  await ackCleanup(page, "Derivative copies");
  expect(
    mediaTasks(await state(page)).find((t) => t.id === "CLEANUP:COL-M5-01")
      ?.state,
  ).toBe("Processing");
  await shot(page, "A75-storage-acknowledged-cache-pending-incomplete.png");
  await ackCleanup(page, "Device cache", "Failed");
  await page.getByLabel("Cleanup attempt reference").fill("CLEAN-ATT-M15-UI-2");
  await page
    .getByRole("button", { name: "Review cleanup retry", exact: true })
    .click();
  await accept(page);
  expect(
    mediaTasks(await state(page)).find((t) => t.id === "CLEANUP:COL-M5-01")
      ?.state,
  ).toBe("Retry pending");
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await shot(page, "A75-failed-cache-retry-request-not-complete.png");
});
test("J/K: isolated all-acknowledgements fixture completes only after all targets; rejected/quarantined late uploads never restore media", async ({
  page,
}) => {
  await load(page);
  await page.goto(
    "/media-cleanup?task=" + encodeURIComponent("CLEANUP:COL-M5-01"),
  );
  const before = await state(page);
  await cleanupReason(page);
  await page
    .getByRole("button", {
      name: "Load isolated all-acknowledgements study",
      exact: true,
    })
    .click();
  await accept(page);
  await expect(page).toHaveURL(/TEST-ALL-ACKS/);
  await startCleanup(page);
  for (const target of [
    "Original storage",
    "Derivative copies",
    "Device cache",
  ])
    await ackCleanup(page, target);
  expect(mediaTasks(await state(page)).find((t) => t.study)?.state).toBe(
    "Completed with evidence",
  );
  expect(
    mediaTasks(await state(page)).find((t) => t.id === "CLEANUP:COL-M5-01")
      ?.state,
  ).toBe("Queued");
  await shot(page, "A75-isolated-all-acknowledgements-complete.png");
  await page.getByLabel("Late media reference only").fill("LATE-UI-REJECTED");
  await page
    .getByRole("button", { name: "Review synthetic late upload", exact: true })
    .click();
  await accept(page);
  await page.getByLabel("Late media reference only").fill("LATE-UI-QUARANTINE");
  await page.getByLabel("Late upload disposition").selectOption("Quarantined");
  await page
    .getByRole("button", { name: "Review synthetic late upload", exact: true })
    .click();
  await accept(page);
  expect(mediaTasks(await state(page)).find((t) => t.study)?.state).toBe(
    "Conflict requiring review",
  );
  await shot(page, "A75-late-upload-quarantine-no-visible-asset.png");
  await page
    .getByLabel("Cleanup acknowledgement evidence")
    .fill("TEST-CLEANUP:UI-QUARANTINE");
  await page
    .getByRole("button", {
      name: "Review quarantine cleanup LATE-UI-QUARANTINE",
      exact: true,
    })
    .click();
  await accept(page);
  await expect(
    page.locator("main img,main video,main audio,main a[download]"),
  ).toHaveCount(0);
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
});
test("K: read-only cleanup can inspect metadata but cannot start, retry, acknowledge or load successful fixtures", async ({
  page,
}) => {
  await load(page);
  await page.goto("/media-cleanup");
  const before = await state(page);
  await profile(page, "read-only");
  await page.reload();
  for (const name of [
    "Review start cleanup",
    "Review cleanup retry",
    "Review Acknowledged acknowledgement",
    "Load isolated all-acknowledgements study",
  ])
    await expect(
      page.getByRole("button", { name, exact: true }),
    ).toBeDisabled();
  expect(await state(page)).toEqual(before);
  await shot(page, "A75-read-only-sensitive-cleanup-disabled.png");
});
test("L: schema12 rich sources hydrate without write, accepted configuration saves13 and confirmed reset restores all75 seed relationships", async ({
  page,
}) => {
  const fixture = supportMigrationFixture(),
    old = legacySnapshot(fixture, 12),
    raw = JSON.stringify({
      version: 12,
      dataset: "dumpiit-synthetic-demo",
      business: old,
    });
  await rawLoad(page, raw);
  await page.goto("/settings");
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  await contactProposal(page, "CFG-MIGRATION-UI");
  await accept(page);
  const saved = await state(page);
  for (const k of Object.keys(old) as (keyof BusinessState)[])
    if (!["revision", "acceptedIds", "activity"].includes(k))
      expect(saved[k], k).toEqual(old[k]);
  expect(
    await page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k)!).version,
      key,
    ),
  ).toBe(14);
  await page.reload();
  await expect(card(page, "Configuration revision history")).toContainText(
    "CFG-MIGRATION-UI",
  );
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Keep local work", exact: true })
    .click();
  expect(await state(page)).toEqual(saved);
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  expect(await state(page)).toEqual(seedBusiness());
  await shot(page, "A72-schema12-migration-and-confirmed-reset.png");
});
test("stale cross-tab administration review cannot overwrite an accepted contact source", async ({
  page,
  context,
}) => {
  await load(page);
  await page.goto("/settings");
  await contactProposal(page, "CFG-STALE-UI");
  const other = await context.newPage();
  await other.goto("/settings");
  await contactProposal(other, "CFG-OTHER-UI");
  await accept(other);
  const accepted = await state(other);
  await review(page).getByRole("checkbox").check();
  await review(page)
    .getByRole("button", { name: "Accept administration action", exact: true })
    .click();
  await expect(review(page).getByRole("alert")).toContainText(
    "save unavailable",
  );
  expect(await state(page)).toEqual(accepted);
  await shot(page, "A72-concurrent-review-no-overwrite.png");
  await other.close();
});
test("registered expired invitation draft is retained without creating a person, grant or message", async ({
  page,
}) => {
  await load(page);
  await page.goto("/roles");
  const before = await state(page);
  await page
    .getByRole("button", { name: "Open access EMP-DEMO-011", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Prepare invitation draft", exact: true })
    .click();
  await page
    .getByLabel("Invitation draft reference")
    .fill("INVITE-M15-EXPIRED");
  await page
    .getByRole("checkbox", {
      name: "Expired invitation test state",
      exact: true,
    })
    .check();
  await page
    .getByLabel("Invitation draft reason")
    .fill(
      "Retain expired synthetic invitation metadata; no new grant or email",
    );
  await page
    .getByRole("button", { name: "Review invitation draft", exact: true })
    .click();
  await accept(page);
  await expect(card(page, "Invitation drafts")).toContainText(
    "Expired synthetic invitation; no active grant",
  );
  expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  await shot(page, "A70-expired-invitation-no-access-or-message.png");
});
test("A68 and A74 share the same notification attempts during processing and unknown delivery", async ({
  page,
}) => {
  await load(page);
  await page.goto("/notifications?notification=NOT-SUP-DEMO-02");
  const before = await state(page);
  const supportAccept = async () => {
    const d = page.getByRole("dialog", {
      name: "Review support action",
      exact: true,
    });
    await d
      .getByRole("checkbox", {
        name: "I reviewed this support action and its source",
        exact: true,
      })
      .check();
    await d
      .getByRole("button", { name: "Accept support action", exact: true })
      .click();
    await expect(d).toHaveCount(0);
  };
  await page
    .getByLabel("Notification action reason", { exact: true })
    .fill(
      "Retry the original failed reminder; A74 must project this same attempt",
    );
  await page.getByLabel("Retry attempt reference").fill("ATT-M15-SOURCE-UI");
  await page
    .getByRole("button", { name: "Review synthetic retry", exact: true })
    .click();
  await supportAccept();
  await page.getByRole("button", { name: "Review Start", exact: true }).click();
  await supportAccept();
  await page.goto(
    "/system-recovery?job=" + encodeURIComponent("JOB-NOTIFY:NOT-SUP-DEMO-02"),
  );
  await expect(
    card(page, "Job details · JOB-NOTIFY:NOT-SUP-DEMO-02"),
  ).toContainText("Processing");
  await expect(
    page.getByRole("region", { name: "Job attempts table", exact: true }),
  ).toContainText("ATT-M15-SOURCE-UI");
  await page
    .getByRole("link", { name: "Open recovery source", exact: true })
    .click();
  await page
    .getByLabel("Notification action reason", { exact: true })
    .fill(
      "Record only synthetic transport evidence; delivery remains unverified",
    );
  await page
    .getByLabel("Outcome evidence (TEST- transport / TEST-DELIVERY: receipt)", {
      exact: true,
    })
    .fill("TEST-TRANSPORT:M15-SOURCE");
  await page.getByRole("button", { name: "Review Sent", exact: true }).click();
  await supportAccept();
  await page.goto(
    "/system-recovery?job=" + encodeURIComponent("JOB-NOTIFY:NOT-SUP-DEMO-02"),
  );
  await expect(
    card(page, "Job details · JOB-NOTIFY:NOT-SUP-DEMO-02"),
  ).toContainText("Unknown outcome");
  for (const k of [
    "bookings",
    "payments",
    "financialEvents",
    "entitlements",
    "bins",
    "treasuryEvents",
  ] as const)
    expect((await state(page))[k], k).toEqual(before[k]);
  await shot(page, "A74-live-A68-attempts-projected-no-second-send.png");
});
test("six final primaries at1024/390 keep actions readable and contain/scroll every wide source table", async ({
  page,
}) => {
  await load(page);
  for (const width of [1024, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [route, id, title, table] of [
      ["/roles", "A70", "Roles and permissions", "Staff access table"],
      ["/audit", "A71", "Audit history", "Audit events table"],
      ["/settings", "A72", "Settings and policy configuration", ""],
      ["/imports", "A73", "Imports and opening balances", ""],
      [
        "/system-recovery",
        "A74",
        "System recovery and background jobs",
        "Background jobs table",
      ],
      [
        "/media-cleanup",
        "A75",
        "Pickup-media deletion monitor",
        "Pickup cleanup table",
      ],
    ]) {
      await page.goto(route);
      await expect(
        page.getByRole("heading", { name: title, exact: true }),
      ).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
      await shot(page, id + "-" + width + ".png");
      if (width === 390 && table) {
        const region = page.getByRole("region", { name: table, exact: true });
        await region.focus();
        await region.press("ArrowRight");
        await expect
          .poll(() => region.evaluate((e) => e.scrollLeft))
          .toBeGreaterThan(0);
        await region.evaluate((e) => (e.scrollLeft = e.scrollWidth));
        const box = await region.evaluate((e) => ({
          right: e.getBoundingClientRect().right,
          last: e
            .querySelector("tr:last-child td:last-child")!
            .getBoundingClientRect().right,
        }));
        expect(box.last).toBeLessThanOrEqual(box.right + 1);
        await capture(page, {
          path: path.join(out, id + "-390-scrolled.png"),
        });
      }
    }
  }
});



