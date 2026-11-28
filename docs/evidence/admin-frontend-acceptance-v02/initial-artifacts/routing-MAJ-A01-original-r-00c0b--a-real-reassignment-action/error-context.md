# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: routing.spec.ts >> MAJ-A01 original reproduction must now expose a real reassignment action
- Location: e2e\routing.spec.ts:10:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'Reassign COL-B01-03', exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: 'Reassign COL-B01-03', exact: true }) with timeout 5000ms
  - waiting for getByRole('button', { name: 'Reassign COL-B01-03', exact: true })

```

```yaml
- link "Skip to content":
  - /url: "#main"
- complementary "Admin navigation":
  - text: Dumpiit
  - navigation:
    - link "Dashboard":
      - /url: /
    - paragraph: Operations
    - link "Bookings":
      - /url: /bookings
    - link "Dispatch":
      - /url: /dispatch
    - link "Routes & monitoring":
      - /url: /routes
    - link "Attention":
      - /url: /attention
    - link "Daily handover":
      - /url: /handover
    - paragraph: Services
    - link "Areas & calendar":
      - /url: /areas
    - link "Catalogue & pricing":
      - /url: /catalogue
    - link "Subscriptions":
      - /url: /subscriptions
    - paragraph: People & resources
    - link "Customers":
      - /url: /customers
    - link "Employees":
      - /url: /employees
    - link "Drivers & vehicles":
      - /url: /drivers
    - link "Vehicles":
      - /url: /vehicles
    - link "Bins & washing":
      - /url: /bins
    - paragraph: Finance
    - link "Payments & reports":
      - /url: /payments
    - link "Financial overview":
      - /url: /financial-overview
    - link "Expenses & purchasing":
      - /url: /expenses
    - link "Payroll & accounts":
      - /url: /salary-periods
    - paragraph: Inventory & fuel
    - link "Stock & assets":
      - /url: /stock
    - link "Office fuel":
      - /url: /fuel
    - paragraph: Administration
    - link "Support":
      - /url: /support
    - link "Settings":
      - /url: /settings
  - paragraph: Other modules unavailable
  - button "Super Admin"
- banner:
  - search:
    - text: Search bookings
    - textbox "Search bookings":
      - /placeholder: Search bookings…
    - text: Ctrl K
  - text: Mock workspace
  - button "Notifications"
  - button "Super Admin"
- main:
  - heading "Dispatch and assignment" [level=1]
  - paragraph: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
  - text: 15 Feb · Spintex / Baatsona
  - strong: 1 eligible unassigned collections
  - link "View assigned route":
    - /url: /routes
  - heading "Collections" [level=2]
  - checkbox "Abena Addo"
  - text: Abena Addo
  - paragraph: COL-B01-05 · 09:00–12:00 · Spintex / Baatsona
  - paragraph: 1 medium · Covered · Confirmed
  - link "Inspect booking":
    - /url: /bookings/COL-B01-05
  - checkbox "Kojo Addy"
  - text: Kojo Addy
  - paragraph: PAY-B01-06 · Requested 11:00 · Spintex / Baatsona
  - paragraph: Capacity unresolved · Paid · Needs resolution
  - paragraph: Needs eligibility review; no confirmed assignment permitted.
  - link "Inspect booking":
    - /url: /bookings/PAY-B01-06
  - button "Select eligible group"
  - button "Clear selection"
  - heading "Assignment review" [level=2]
  - paragraph: 0 selected
  - text: Company driver
  - combobox "Company driver":
    - option "Select company driver" [selected]
    - option "Yaw Owusu · DRV-007 · Busy"
    - option "Kwame Adu · DRV-008 · Busy"
  - text: Company vehicle
  - combobox "Company vehicle":
    - option "Select company vehicle" [selected]
    - option "GA-2418-24 · Open-bed truck · Conflict"
    - option "GA-3260-24 · Company vehicle · Unavailable for new work · Unavailable / restricted · Conflict"
    - option "GA-DEMO-10 · Open-bed truck · Unavailable / restricted"
    - option "GA-DEMO-11 · Box truck · Unavailable / restricted"
  - paragraph: "Test-only compatibility: one medium bin per selected eligible B01 job. No general vehicle-capacity policy is configured."
  - button "Review assignment"
  - button "Refresh availability"
  - heading "Assigned work" [level=2]
  - text: ASG-M5-COMPLETED · Yaw Owusu · GA-2418-24 Kofi Owusu, Baatsona Clinic
  - link "Inspect assignment":
    - /url: /routes?assignment=ASG-M5-COMPLETED
  - text: ASG-B01-KWESI · Kwame Adu · GA-3260-24 Kwesi Appiah
  - link "Inspect assignment":
    - /url: /routes?assignment=ASG-B01-KWESI
  - text: 092227a3-c607-423d-bfc2-0a60098e346c · Yaw Owusu · GA-2418-24 Adjoa Asare
  - link "Inspect assignment":
    - /url: /routes?assignment=092227a3-c607-423d-bfc2-0a60098e346c
  - heading "Assignment attempts" [level=2]
  - strong: Accepted
  - text: COL-B01-03 Internal assignment saved; collection is not completed.
```

# Test source

```ts
  1  | import { test, expect, type Page } from '@playwright/test';
  2  | async function assigned(page:Page){
  3  |  await page.goto('/dispatch?booking=COL-B01-03');
  4  |  await page.getByLabel('Company driver',{exact:true}).selectOption('DRV-007');
  5  |  await page.getByLabel('Company vehicle',{exact:true}).selectOption('GA-2418-24');
  6  |  await page.getByRole('button',{name:'Review assignment',exact:true}).click();
  7  |  await page.getByRole('button',{name:'Confirm assignment',exact:true}).click();
  8  |  await expect(page.getByRole('status')).toContainText('accepted');
  9  | }
  10 | test('MAJ-A01 original reproduction must now expose a real reassignment action',async({page})=>{
  11 |  await assigned(page);await page.goto('/dispatch?booking=COL-B01-03');
> 12 |  await expect(page.getByRole('button',{name:'Reassign COL-B01-03',exact:true})).toBeVisible();
     |                                                                                 ^ Error: expect(locator).toBeVisible() failed
  13 | });
  14 | test('MAJ-A02 original reproduction must now expose manual route order controls',async({page})=>{
  15 |  await assigned(page);await page.goto('/routes');
  16 |  await expect(page.getByLabel('Route to inspect', {exact:true})).toBeVisible();
  17 | });
  18 | 
  19 | 
```