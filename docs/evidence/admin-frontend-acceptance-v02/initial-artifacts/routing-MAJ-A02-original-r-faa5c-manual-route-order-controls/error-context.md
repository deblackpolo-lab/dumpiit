# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: routing.spec.ts >> MAJ-A02 original reproduction must now expose manual route order controls
- Location: e2e\routing.spec.ts:14:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByLabel('Route to inspect', { exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByLabel('Route to inspect', { exact: true }) with timeout 5000ms
  - waiting for getByLabel('Route to inspect', { exact: true })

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
  - heading "Routes & monitoring" [level=1]
  - paragraph: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
  - text: 15 Feb · Spintex / Baatsona Driver
  - combobox "Filter driver":
    - option "All drivers" [selected]
    - option "Yaw Owusu"
    - option "Kwame Adu"
  - text: Vehicle
  - combobox "Filter vehicle":
    - option "All vehicles" [selected]
    - option "GA-2418-24"
    - option "GA-3260-24"
    - option "GA-DEMO-10"
    - option "GA-DEMO-11"
  - text: Date
  - textbox "Filter date"
  - text: Area
  - combobox "Filter area":
    - option "All areas" [selected]
    - option "Spintex / Baatsona"
  - button "Clear filters"
  - button "Stops" [pressed]
  - button "Bin work"
  - button "Map"
  - table:
    - rowgroup:
      - row "Customer / reference Driver / vehicle Date / window Collection Action":
        - columnheader "Customer / reference"
        - columnheader "Driver / vehicle"
        - columnheader "Date / window"
        - columnheader "Collection"
        - columnheader "Action"
    - rowgroup:
      - row "Kofi Owusu COL-M5-01 Yaw Owusu GA-2418-24 15 Feb 2027 09:00–12:00 Completed Washing / return tracked separately Monitor Kofi Owusu":
        - cell "Kofi Owusu COL-M5-01"
        - cell "Yaw Owusu GA-2418-24":
          - link "Yaw Owusu":
            - /url: /drivers/DRV-007
          - link "GA-2418-24":
            - /url: /vehicles/GA-2418-24
        - cell "15 Feb 2027 09:00–12:00"
        - cell "Completed Washing / return tracked separately"
        - cell "Monitor Kofi Owusu":
          - button "Monitor Kofi Owusu": Open
      - row "Baatsona Clinic COL-M5-04 Yaw Owusu GA-2418-24 15 Feb 2027 Completed 08:10 Completed Monitor Baatsona Clinic":
        - cell "Baatsona Clinic COL-M5-04"
        - cell "Yaw Owusu GA-2418-24":
          - link "Yaw Owusu":
            - /url: /drivers/DRV-007
          - link "GA-2418-24":
            - /url: /vehicles/GA-2418-24
        - cell "15 Feb 2027 Completed 08:10"
        - cell "Completed"
        - cell "Monitor Baatsona Clinic":
          - button "Monitor Baatsona Clinic": Open
      - row "Adjoa Asare COL-B01-03 Yaw Owusu GA-2418-24 15 Feb 2027 09:00–12:00 Not started Washing / return tracked separately Monitor Adjoa Asare":
        - cell "Adjoa Asare COL-B01-03"
        - cell "Yaw Owusu GA-2418-24":
          - link "Yaw Owusu":
            - /url: /drivers/DRV-007
          - link "GA-2418-24":
            - /url: /vehicles/GA-2418-24
        - cell "15 Feb 2027 09:00–12:00"
        - cell "Not started Washing / return tracked separately"
        - cell "Monitor Adjoa Asare":
          - button "Monitor Adjoa Asare": Open
      - row "Kwesi Appiah COL-B01-04 Kwame Adu GA-3260-24 15 Feb 2027 09:00–12:00 In progress Monitor Kwesi Appiah":
        - cell "Kwesi Appiah COL-B01-04"
        - cell "Kwame Adu GA-3260-24":
          - link "Kwame Adu":
            - /url: /drivers/DRV-008
          - link "GA-3260-24":
            - /url: /vehicles/GA-3260-24
        - cell "15 Feb 2027 09:00–12:00"
        - cell "In progress"
        - cell "Monitor Kwesi Appiah":
          - button "Monitor Kwesi Appiah": Open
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
  12 |  await expect(page.getByRole('button',{name:'Reassign COL-B01-03',exact:true})).toBeVisible();
  13 | });
  14 | test('MAJ-A02 original reproduction must now expose manual route order controls',async({page})=>{
  15 |  await assigned(page);await page.goto('/routes');
> 16 |  await expect(page.getByLabel('Route to inspect', {exact:true})).toBeVisible();
     |                                                                  ^ Error: expect(locator).toBeVisible() failed
  17 | });
  18 | 
  19 | 
```