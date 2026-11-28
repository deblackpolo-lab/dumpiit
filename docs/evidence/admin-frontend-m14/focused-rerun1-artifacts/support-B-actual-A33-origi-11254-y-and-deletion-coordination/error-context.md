# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: support.spec.ts >> B: actual A33 original/temporary handovers agree across support, customer, custody, recovery and deletion coordination
- Location: e2e\support.spec.ts:305:1

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error: locator.check: Test timeout of 120000ms exceeded.
Call log:
  - waiting for getByLabel('Included rubbish was handled or the temporary bin was empty')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - link "Skip to content" [ref=e4] [cursor=pointer]:
    - /url: "#main"
  - complementary "Admin navigation" [ref=e5]:
    - generic [ref=e6]: Dumpiit
    - navigation [ref=e7]:
      - link "Dashboard" [ref=e8] [cursor=pointer]:
        - /url: /
      - generic [ref=e12]:
        - paragraph [ref=e13]: Operations
        - link "Bookings" [ref=e14] [cursor=pointer]:
          - /url: /bookings
        - link "Dispatch" [ref=e18] [cursor=pointer]:
          - /url: /dispatch
        - link "Routes & monitoring" [ref=e22] [cursor=pointer]:
          - /url: /routes
        - link "Attention" [ref=e26] [cursor=pointer]:
          - /url: /attention
        - link "Daily handover" [ref=e30] [cursor=pointer]:
          - /url: /handover
      - generic [ref=e34]:
        - paragraph [ref=e35]: Services
        - link "Areas & calendar" [ref=e36] [cursor=pointer]:
          - /url: /areas
        - link "Catalogue & pricing" [ref=e40] [cursor=pointer]:
          - /url: /catalogue
        - link "Subscriptions" [ref=e44] [cursor=pointer]:
          - /url: /subscriptions
      - generic [ref=e48]:
        - paragraph [ref=e49]: People & resources
        - link "Customers" [ref=e50] [cursor=pointer]:
          - /url: /customers
        - link "Employees" [ref=e54] [cursor=pointer]:
          - /url: /employees
        - link "Drivers & vehicles" [ref=e58] [cursor=pointer]:
          - /url: /drivers
        - link "Vehicles" [ref=e62] [cursor=pointer]:
          - /url: /vehicles
        - link "Bins & washing" [ref=e66] [cursor=pointer]:
          - /url: /bins
      - generic [ref=e70]:
        - paragraph [ref=e71]: Finance
        - link "Payments & reports" [ref=e72] [cursor=pointer]:
          - /url: /payments
        - link "Financial overview" [ref=e76] [cursor=pointer]:
          - /url: /financial-overview
        - link "Expenses & purchasing" [ref=e80] [cursor=pointer]:
          - /url: /expenses
        - link "Payroll & accounts" [ref=e84] [cursor=pointer]:
          - /url: /salary-periods
      - generic [ref=e88]:
        - paragraph [ref=e89]: Inventory & fuel
        - link "Stock & assets" [ref=e90] [cursor=pointer]:
          - /url: /stock
        - link "Office fuel" [ref=e94] [cursor=pointer]:
          - /url: /fuel
      - generic [ref=e98]:
        - paragraph [ref=e99]: Administration
        - link "Support" [ref=e100] [cursor=pointer]:
          - /url: /support
        - generic "Settings — not implemented in this milestone" [ref=e104]:
          - button "Settings" [disabled] [ref=e105]:
            - generic [aria-hidden] [ref=e107]: —
    - generic [ref=e108]:
      - paragraph [ref=e109]: Other modules unavailable
      - button "Super Admin" [ref=e110] [cursor=pointer]
  - banner [ref=e112]:
    - search [ref=e113]:
      - generic [ref=e114]: Search bookings
      - textbox "Search bookings" [ref=e115]:
        - /placeholder: Search bookings…
      - generic [ref=e116]: Ctrl K
    - generic [ref=e117]: Mock workspace
    - button "Notifications" [ref=e118] [cursor=pointer]
    - button "Super Admin" [ref=e121] [cursor=pointer]
  - main [ref=e122]:
    - link "Return to support" [ref=e123] [cursor=pointer]:
      - /url: /service-recovery
    - generic [ref=e125]:
      - heading "Return task details" [level=1] [ref=e126]
      - paragraph [ref=e127]: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
    - generic "Bin operations" [ref=e128]:
      - link "Company bins" [ref=e129] [cursor=pointer]:
        - /url: /bins
      - link "Washing" [ref=e130] [cursor=pointer]:
        - /url: /washing
      - link "Returns & retrievals" [ref=e131] [cursor=pointer]:
        - /url: /returns
    - generic [ref=e132]:
      - link "Back to planner" [ref=e133] [cursor=pointer]:
        - /url: /returns
      - button "Propose appointment / resources" [ref=e134] [cursor=pointer]
      - link "Open customer custody" [ref=e135] [cursor=pointer]:
        - /url: /customers/CUS-AMA?tab=Bins
      - link "Inspect Dispatch context" [ref=e136] [cursor=pointer]:
        - /url: /dispatch?return=RET-FEB-02
    - heading "RET-FEB-02 · Ama Mensah" [level=2] [ref=e137]
    - generic [ref=e138]:
      - heading "Planned handover" [level=2] [ref=e139]
      - paragraph [ref=e140]: 22 Baatsona Road · Spintex / Baatsona
      - paragraph [ref=e141]: 2027-02-15 · 09:00–12:00 · Imported appointment
      - paragraph [ref=e142]: Partial · work remains
      - generic [ref=e143]:
        - link "Driver DRV-007" [ref=e144] [cursor=pointer]:
          - /url: /drivers/DRV-007
        - link "Vehicle GA-2418-24" [ref=e145] [cursor=pointer]:
          - /url: /vehicles/GA-2418-24
    - generic [ref=e146]:
      - generic [ref=e147]:
        - heading "DMP-M01 — Original" [level=2] [ref=e148]
        - paragraph [ref=e149]: With Ama Mensah
        - paragraph [ref=e150]: Original return fulfilled
        - generic [ref=e151]:
          - link "Open original bin" [ref=e152] [cursor=pointer]:
            - /url: /bins/DMP-M01
          - button "Prepare depot release" [ref=e153] [cursor=pointer]
          - button "Confirm original handover" [ref=e154] [cursor=pointer]
      - generic [ref=e155]:
        - heading "TMP-M01 — Temporary" [level=2] [ref=e156]
        - paragraph [ref=e157]: With Yaw Owusu · depot intake pending
        - paragraph [ref=e158]: Retrieval fulfilled · Included rubbish owed
        - generic [ref=e159]:
          - link "Open temporary bin" [ref=e160] [cursor=pointer]:
            - /url: /bins/TMP-M01
          - button "Confirm temporary retrieval" [ref=e161] [cursor=pointer]
          - button "Record included rubbish" [ref=e162] [cursor=pointer]
          - button "Receive temporary at depot" [ref=e163] [cursor=pointer]
    - generic [ref=e164]:
      - heading "Included rubbish handled — TMP-M01" [level=2] [ref=e165]
      - generic [ref=e166]:
        - text: Observed physical bin ID
        - textbox "Observed physical bin ID" [ref=e167]: TMP-M01
      - button "Check typed identity" [ref=e168] [cursor=pointer]
      - generic [ref=e169]:
        - text: Physical quantity
        - spinbutton "Physical quantity" [ref=e170]: "1"
      - generic [ref=e171]:
        - text: Physical evidence or reason
        - textbox "Physical evidence or reason" [ref=e172]: Accepted synthetic physical action, same bin identity verified.
      - generic [ref=e173]:
        - checkbox "I confirm the stated physical action or observation" [checked] [active] [ref=e174]
        - text: I confirm the stated physical action or observation
      - generic [ref=e175]:
        - button "Cancel physical action" [ref=e176] [cursor=pointer]
        - button "Review physical action" [ref=e177] [cursor=pointer]
    - paragraph [ref=e178]: Included rubbish is still outstanding under the accepted temporary-bin service.
    - generic [ref=e179]:
      - heading "Appointment proposals" [level=2] [ref=e180]
      - paragraph [ref=e181]: No unconfirmed proposals.
    - generic [ref=e182]:
      - heading "Observations and recovery — DMP-M01" [level=2] [ref=e183]
      - generic [ref=e184]:
        - text: Observation outcome
        - combobox "Observation outcome DMP-M01" [ref=e185] [cursor=pointer]:
          - option "Failed" [selected]
          - option "Pending"
      - generic [ref=e186]:
        - text: Observation or recovery note
        - textbox "Observation note DMP-M01" [ref=e187]
      - button "Record observation DMP-M01" [ref=e188] [cursor=pointer]
    - generic [ref=e189]:
      - heading "Observations and recovery — TMP-M01" [level=2] [ref=e190]
      - generic [ref=e191]:
        - text: Observation outcome
        - combobox "Observation outcome TMP-M01" [ref=e192] [cursor=pointer]:
          - option "Failed" [selected]
          - option "Pending"
      - generic [ref=e193]:
        - text: Observation or recovery note
        - textbox "Observation note TMP-M01" [ref=e194]
      - button "Record observation TMP-M01" [ref=e195] [cursor=pointer]
    - generic [ref=e196]:
      - heading "Accepted physical history" [level=2] [ref=e197]
      - generic [ref=e198]:
        - strong [ref=e199]: Imported baseline
        - generic [ref=e200]: Imported accepted snapshot · source time unverified · Synthetic source import
        - generic [ref=e201]: Imported current accepted custody/washing snapshot. Earlier individual stage timestamps are not loaded. Legacy custody history remains preserved.
        - generic [ref=e202]: Depot · Ready · Serviceable
      - generic [ref=e203]:
        - strong [ref=e204]: Depot released
        - generic [ref=e205]: 2027-02-15T10:40:00.000Z · staff@example.test
        - generic [ref=e206]: Accepted synthetic physical action, same bin identity verified.
        - generic [ref=e207]: Driver · Released · Serviceable
      - generic [ref=e208]:
        - strong [ref=e209]: Original handed back
        - generic [ref=e210]: 2027-02-15T10:40:01.000Z · staff@example.test
        - generic [ref=e211]: Accepted synthetic physical action, same bin identity verified.
        - generic [ref=e212]: Customer · Returned · Serviceable
    - generic [ref=e213]:
      - heading "Accepted physical history" [level=2] [ref=e214]
      - generic [ref=e215]:
        - strong [ref=e216]: Imported baseline
        - generic [ref=e217]: Imported accepted snapshot · source time unverified · Synthetic source import
        - generic [ref=e218]: Imported accepted temporary-bin outcome; retrieval is not proof of depot intake.
        - generic [ref=e219]: Customer · With customer · Serviceable
      - generic [ref=e220]:
        - strong [ref=e221]: Temporary collected
        - generic [ref=e222]: 2027-02-15T10:40:02.000Z · staff@example.test
        - generic [ref=e223]: Accepted synthetic physical action, same bin identity verified.
        - generic [ref=e224]: Driver · Retrieved · Serviceable
```

# Test source

```ts
  1  | import { expect, type Page } from "@playwright/test";
  2  | export async function physicalAction(
  3  |   page: Page,
  4  |   button: string,
  5  |   binId: string,
  6  |   rubbish = false,
  7  | ) {
  8  |   await page.getByRole("button", { name: button, exact: true }).click();
  9  |   await page
  10 |     .getByLabel("Observed physical bin ID", { exact: true })
  11 |     .fill(binId);
  12 |   await page
  13 |     .getByLabel("Physical evidence or reason")
  14 |     .fill("Accepted synthetic physical action, same bin identity verified.");
  15 |   await page
  16 |     .getByLabel("I confirm the stated physical action or observation")
  17 |     .check();
  18 |   if (rubbish)
  19 |     await page
  20 |       .getByLabel("Included rubbish was handled or the temporary bin was empty")
> 21 |       .check();
     |        ^ Error: locator.check: Test timeout of 120000ms exceeded.
  22 |   await page
  23 |     .getByRole("button", { name: "Review physical action", exact: true })
  24 |     .click();
  25 |   await page
  26 |     .getByRole("button", { name: "Accept bin operation", exact: true })
  27 |     .click();
  28 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  29 | }
  30 | export async function returnAma(page: Page) {
  31 |   await page.goto("/returns/RET-FEB-02");
  32 |   await physicalAction(page, "Prepare depot release", "DMP-M01");
  33 |   await physicalAction(page, "Confirm original handover", "DMP-M01");
  34 | }
  35 | 
```