# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin.spec.ts >> renders A01–A03 without page overflow at 1440px
- Location: e2e\admin.spec.ts:261:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 8
Received: 7
```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - link "Skip to content" [ref=f1e4] [cursor=pointer]:
    - /url: "#main"
  - complementary "Admin navigation" [ref=f1e5]:
    - generic [ref=f1e6]: Dumpiit
    - navigation [ref=f1e7]:
      - link "Dashboard" [ref=f1e8] [cursor=pointer]:
        - /url: /
      - generic [ref=f1e12]:
        - paragraph [ref=f1e13]: Operations
        - link "Bookings" [ref=f1e14] [cursor=pointer]:
          - /url: /bookings
        - link "Dispatch" [ref=f1e18] [cursor=pointer]:
          - /url: /dispatch
        - link "Routes & monitoring" [ref=f1e22] [cursor=pointer]:
          - /url: /routes
        - link "Attention" [ref=f1e26] [cursor=pointer]:
          - /url: /attention
        - link "Daily handover" [ref=f1e30] [cursor=pointer]:
          - /url: /handover
      - generic [ref=f1e34]:
        - paragraph [ref=f1e35]: Services
        - link "Areas & calendar" [ref=f1e36] [cursor=pointer]:
          - /url: /areas
        - link "Catalogue & pricing" [ref=f1e40] [cursor=pointer]:
          - /url: /catalogue
        - link "Subscriptions" [ref=f1e44] [cursor=pointer]:
          - /url: /subscriptions
      - generic [ref=f1e48]:
        - paragraph [ref=f1e49]: People & resources
        - link "Customers" [ref=f1e50] [cursor=pointer]:
          - /url: /customers
        - link "Employees" [ref=f1e54] [cursor=pointer]:
          - /url: /employees
        - link "Drivers & vehicles" [ref=f1e58] [cursor=pointer]:
          - /url: /drivers
        - link "Vehicles" [ref=f1e62] [cursor=pointer]:
          - /url: /vehicles
        - link "Bins & washing" [ref=f1e66] [cursor=pointer]:
          - /url: /bins
      - generic [ref=f1e70]:
        - paragraph [ref=f1e71]: Finance
        - link "Payments & reports" [ref=f1e72] [cursor=pointer]:
          - /url: /payments
        - link "Expenses & purchasing" [ref=f1e76] [cursor=pointer]:
          - /url: /expenses
        - link "Payroll & accounts" [ref=f1e80] [cursor=pointer]:
          - /url: /salary-periods
      - generic [ref=f1e84]:
        - paragraph [ref=f1e85]: Inventory & fuel
        - link "Stock & suppliers" [ref=f1e86] [cursor=pointer]:
          - /url: /suppliers
        - generic "Office fuel — not implemented in this milestone" [ref=f1e90]:
          - button "Office fuel" [disabled] [ref=f1e91]:
            - generic [aria-hidden] [ref=f1e93]: —
      - generic [ref=f1e94]:
        - paragraph [ref=f1e95]: Administration
        - generic "Support & settings — not implemented in this milestone" [ref=f1e96]:
          - button "Support & settings" [disabled] [ref=f1e97]:
            - generic [aria-hidden] [ref=f1e99]: —
    - generic [ref=f1e100]:
      - paragraph [ref=f1e101]: Other modules unavailable
      - button "Super Admin" [ref=f1e102] [cursor=pointer]
  - banner [ref=f1e104]:
    - search [ref=f1e105]:
      - generic [ref=f1e106]: Search bookings
      - textbox "Search bookings" [ref=f1e107]:
        - /placeholder: Search bookings…
      - generic [ref=f1e108]: Ctrl K
    - generic [ref=f1e109]: Mock workspace
    - button "Notifications" [ref=f1e110] [cursor=pointer]
    - button "Super Admin" [ref=f1e113] [cursor=pointer]
  - main [ref=f1e114]:
    - generic [ref=f1e115]:
      - generic [ref=f1e116]:
        - heading "Bookings" [level=1] [ref=f1e117]
        - paragraph [ref=f1e118]: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
      - generic [ref=f1e119]: 15 Feb · Spintex / Baatsona
    - generic [ref=f1e120]:
      - generic [ref=f1e121]:
        - generic [ref=f1e122]: Search name or reference
        - textbox "Search name or reference" [ref=f1e123]
      - button "Filters" [ref=f1e124] [cursor=pointer]
      - button "Clear" [ref=f1e125] [cursor=pointer]
      - button "Review eligible work" [ref=f1e126] [cursor=pointer]
      - button "Sort A–Z" [ref=f1e127] [cursor=pointer]
    - status [ref=f1e128]: All bookings
    - region "Bookings table" [ref=f1e129]:
      - table "Sample bookings for 15 Feb 2027, Spintex / Baatsona" [ref=f1e130]:
        - caption [ref=f1e131]: Sample bookings for 15 Feb 2027, Spintex / Baatsona
        - rowgroup [ref=f1e132]:
          - row [ref=f1e133]:
            - columnheader "Customer / reference" [ref=f1e134]:
              - button "Customer / reference" [ref=f1e135] [cursor=pointer]
            - columnheader "Location" [ref=f1e136]
            - columnheader "Service" [ref=f1e137]
            - columnheader "Date / window" [ref=f1e138]
            - columnheader "Booking" [ref=f1e139]
            - columnheader "Payment" [ref=f1e140]
            - columnheader "Collection" [ref=f1e141]
            - columnheader "Assignment" [ref=f1e142]
            - columnheader "Action" [ref=f1e143]
        - rowgroup [ref=f1e144]:
          - row [ref=f1e145]:
            - cell "Kofi Owusu COL-M5-01" [ref=f1e146]:
              - text: Kofi Owusu
              - generic [ref=f1e147]: COL-M5-01
            - cell "18 Baatsona Road Spintex / Baatsona" [ref=f1e148]:
              - text: 18 Baatsona Road
              - generic [ref=f1e149]: Spintex / Baatsona
            - cell "Collection 2 medium · wash Wash DMP-M02 · Return owed" [ref=f1e150]:
              - text: Collection
              - generic [ref=f1e151]: 2 medium · wash
              - generic [ref=f1e152]:
                - link "Wash DMP-M02" [ref=f1e153] [cursor=pointer]:
                  - /url: /washing/DMP-M02
                - text: ·
                - link "Return owed" [ref=f1e154] [cursor=pointer]:
                  - /url: /returns/WASH-KOFI
            - cell "15 Feb 2027 09:00–12:00" [ref=f1e155]:
              - text: 15 Feb 2027
              - generic [ref=f1e156]: 09:00–12:00
            - cell [ref=f1e157]:
              - strong [ref=f1e158]: Confirmed
            - cell [ref=f1e159]:
              - strong [ref=f1e160]: Verified
            - cell [ref=f1e161]:
              - strong [ref=f1e162]: Completed
            - cell "Yaw Owusu GA-2418-24" [ref=f1e163]:
              - text: Yaw Owusu
              - generic [ref=f1e164]: GA-2418-24
            - cell [ref=f1e165]:
              - link "Open Kofi Owusu booking" [ref=f1e166] [cursor=pointer]:
                - /url: /bookings/COL-M5-01
                - text: Open
                - generic [ref=f1e167]: Kofi Owusu booking
          - row [ref=f1e168]:
            - cell "Baatsona Clinic COL-M5-04" [ref=f1e169]:
              - text: Baatsona Clinic
              - generic [ref=f1e170]: COL-M5-04
            - cell "4 Clinic Road Spintex / Baatsona" [ref=f1e171]:
              - text: 4 Clinic Road
              - generic [ref=f1e172]: Spintex / Baatsona
            - cell "Collection 1 medium" [ref=f1e173]:
              - text: Collection
              - generic [ref=f1e174]: 1 medium
            - cell "15 Feb 2027 Completed 08:10" [ref=f1e175]:
              - text: 15 Feb 2027
              - generic [ref=f1e176]: Completed 08:10
            - cell [ref=f1e177]:
              - strong [ref=f1e178]: Confirmed
            - cell [ref=f1e179]:
              - strong [ref=f1e180]: Covered
            - cell [ref=f1e181]:
              - strong [ref=f1e182]: Completed
            - cell "Yaw Owusu GA-2418-24" [ref=f1e183]:
              - text: Yaw Owusu
              - generic [ref=f1e184]: GA-2418-24
            - cell [ref=f1e185]:
              - link "Open Baatsona Clinic booking" [ref=f1e186] [cursor=pointer]:
                - /url: /bookings/COL-M5-04
                - text: Open
                - generic [ref=f1e187]: Baatsona Clinic booking
          - row [ref=f1e188]:
            - cell "Adjoa Asare COL-B01-03" [ref=f1e189]:
              - text: Adjoa Asare
              - generic [ref=f1e190]: COL-B01-03
            - cell "16 Community Road Spintex / Baatsona" [ref=f1e191]:
              - text: 16 Community Road
              - generic [ref=f1e192]: Spintex / Baatsona
            - cell "Collection 1 medium · wash Wash DMP-M04 · Return owed" [ref=f1e193]:
              - text: Collection
              - generic [ref=f1e194]: 1 medium · wash
              - generic [ref=f1e195]:
                - link "Wash DMP-M04" [ref=f1e196] [cursor=pointer]:
                  - /url: /washing/DMP-M04
                - text: ·
                - link "Return owed" [ref=f1e197] [cursor=pointer]:
                  - /url: /returns/WASH-ADJOA
            - cell "15 Feb 2027 09:00–12:00" [ref=f1e198]:
              - text: 15 Feb 2027
              - generic [ref=f1e199]: 09:00–12:00
            - cell [ref=f1e200]:
              - strong [ref=f1e201]: Confirmed
            - cell "Paid GH₵42.00 Payment record" [ref=f1e202]:
              - strong [ref=f1e203]: Paid
              - generic [ref=f1e204]: GH₵42.00
              - link "Payment record" [ref=f1e206] [cursor=pointer]:
                - /url: /payments/PAY-B01-03
            - cell [ref=f1e207]:
              - strong [ref=f1e208]: Not started
            - cell "Unassigned" [ref=f1e209]
            - cell [ref=f1e210]:
              - link "Open Adjoa Asare booking" [ref=f1e211] [cursor=pointer]:
                - /url: /bookings/COL-B01-03
                - text: Open
                - generic [ref=f1e212]: Adjoa Asare booking
          - row [ref=f1e213]:
            - cell "Kwesi Appiah COL-B01-04" [ref=f1e214]:
              - text: Kwesi Appiah
              - generic [ref=f1e215]: COL-B01-04
            - cell "6 Community Road Spintex / Baatsona" [ref=f1e216]:
              - text: 6 Community Road
              - generic [ref=f1e217]: Spintex / Baatsona
            - cell "Collection 1 medium" [ref=f1e218]:
              - text: Collection
              - generic [ref=f1e219]: 1 medium
            - cell "15 Feb 2027 09:00–12:00" [ref=f1e220]:
              - text: 15 Feb 2027
              - generic [ref=f1e221]: 09:00–12:00
            - cell [ref=f1e222]:
              - strong [ref=f1e223]: Confirmed
            - cell "Paid GH₵20.00 Payment record" [ref=f1e224]:
              - strong [ref=f1e225]: Paid
              - generic [ref=f1e226]: GH₵20.00
              - link "Payment record" [ref=f1e228] [cursor=pointer]:
                - /url: /payments/PAY-B01-04
            - cell [ref=f1e229]:
              - strong [ref=f1e230]: In progress
            - cell "Kwame Adu GA-3260-24" [ref=f1e231]:
              - text: Kwame Adu
              - generic [ref=f1e232]: GA-3260-24
            - cell [ref=f1e233]:
              - link "Open Kwesi Appiah booking" [ref=f1e234] [cursor=pointer]:
                - /url: /bookings/COL-B01-04
                - text: Open
                - generic [ref=f1e235]: Kwesi Appiah booking
          - row [ref=f1e236]:
            - cell "Abena Addo COL-B01-05" [ref=f1e237]:
              - text: Abena Addo
              - generic [ref=f1e238]: COL-B01-05
            - cell "10 Baatsona Road Spintex / Baatsona" [ref=f1e239]:
              - text: 10 Baatsona Road
              - generic [ref=f1e240]: Spintex / Baatsona
            - cell "Collection Monthly included" [ref=f1e241]:
              - text: Collection
              - generic [ref=f1e242]: Monthly included
            - cell "15 Feb 2027 09:00–12:00" [ref=f1e243]:
              - text: 15 Feb 2027
              - generic [ref=f1e244]: 09:00–12:00
            - cell [ref=f1e245]:
              - strong [ref=f1e246]: Confirmed
            - cell [ref=f1e247]:
              - strong [ref=f1e248]: Covered
            - cell [ref=f1e249]:
              - strong [ref=f1e250]: Not started
            - cell "Unassigned" [ref=f1e251]
            - cell [ref=f1e252]:
              - link "Open Abena Addo booking" [ref=f1e253] [cursor=pointer]:
                - /url: /bookings/COL-B01-05
                - text: Open
                - generic [ref=f1e254]: Abena Addo booking
          - row [ref=f1e255]:
            - cell "Kojo Addy PAY-B01-06" [ref=f1e256]:
              - text: Kojo Addy
              - generic [ref=f1e257]: PAY-B01-06
            - cell "3 Market Lane Spintex / Baatsona" [ref=f1e258]:
              - text: 3 Market Lane
              - generic [ref=f1e259]: Spintex / Baatsona
            - cell "Collection Capacity unresolved" [ref=f1e260]:
              - text: Collection
              - generic [ref=f1e261]: Capacity unresolved
            - cell "15 Feb 2027 Requested 11:00" [ref=f1e262]:
              - text: 15 Feb 2027
              - generic [ref=f1e263]: Requested 11:00
            - cell [ref=f1e264]:
              - strong [ref=f1e265]: Needs resolution
            - cell "Paid GH₵20.00 Payment record" [ref=f1e266]:
              - strong [ref=f1e267]: Paid
              - generic [ref=f1e268]: GH₵20.00
              - link "Payment record" [ref=f1e270] [cursor=pointer]:
                - /url: /payments/PAY-B01-06
            - cell [ref=f1e271]:
              - strong [ref=f1e272]: Not confirmed
            - cell "Not eligible" [ref=f1e273]
            - cell [ref=f1e274]:
              - link "Open Kojo Addy booking" [ref=f1e275] [cursor=pointer]:
                - /url: /bookings/PAY-B01-06
                - text: Open
                - generic [ref=f1e276]: Kojo Addy booking
    - paragraph [ref=f1e277]: 6 sample records · Booking and payment are separate
```

# Test source

```ts
  186 |   ).toBeVisible();
  187 |   await page.screenshot({
  188 |     path: path.join(output, "A02-loading.png"),
  189 |     fullPage: true,
  190 |   });
  191 |   await page.locator(".account-button").click();
  192 |   await page.getByLabel("Preview state").selectOption("error");
  193 |   await page.keyboard.press("Escape");
  194 |   await expect(page.getByRole("alert")).toContainText(
  195 |     "last loaded sample records",
  196 |   );
  197 |   await expect(page.getByRole("row")).toHaveCount(7);
  198 |   await page.screenshot({
  199 |     path: path.join(output, "A02-refresh-error.png"),
  200 |     fullPage: true,
  201 |   });
  202 |   await page.getByRole("button", { name: "Retry" }).click();
  203 |   await expect(page.getByRole("table")).toBeVisible();
  204 |   await expect(page.getByRole("alert")).toHaveCount(0);
  205 |   await page.locator(".account-button").click();
  206 |   await page.getByLabel("Preview state").selectOption("crash");
  207 |   await page.keyboard.press("Escape");
  208 |   await expect(
  209 |     page.getByRole("heading", { name: "This view could not be displayed" }),
  210 |   ).toBeVisible();
  211 |   await page.screenshot({
  212 |     path: path.join(output, "render-error.png"),
  213 |     fullPage: true,
  214 |   });
  215 |   await page.getByRole("button", { name: "Reload view" }).click();
  216 |   await expect(page.getByRole("row")).toHaveCount(7);
  217 | });
  218 | test("detail tabs, saved location dialog and unimplemented modules have honest behaviour", async ({
  219 |   page,
  220 | }) => {
  221 |   await page.goto("/bookings/COL-B01-03");
  222 |   await page.getByRole("tab", { name: "Service", exact: true }).focus();
  223 |   await page.keyboard.press("ArrowRight");
  224 |   await expect(
  225 |     page.getByRole("tab", { name: "Payment", exact: true }),
  226 |   ).toBeFocused();
  227 |   await expect(page.getByRole("tabpanel")).toContainText("PAY-B01-03");
  228 |   await page.screenshot({
  229 |     path: path.join(output, "A03-payment.png"),
  230 |     fullPage: true,
  231 |   });
  232 |   await page.getByRole("tab", { name: "Service", exact: true }).click();
  233 |   await page.getByRole("button", { name: "View saved location" }).click();
  234 |   await expect(page.getByRole("dialog")).toContainText("Baatsona");
  235 |   await page.keyboard.press("Tab");
  236 |   await page.keyboard.press("Tab");
  237 |   await expect(
  238 |     page.getByRole("button", { name: "Close dialog" }),
  239 |   ).toBeFocused();
  240 |   await page.keyboard.press("Escape");
  241 |   await expect(
  242 |     page.getByRole("button", { name: "View saved location" }),
  243 |   ).toBeFocused();
  244 |   await expect(
  245 |     page.getByRole("link", { name: "Assign work", exact: true }),
  246 |   ).toHaveAttribute("href", "/dispatch?booking=COL-B01-03");
  247 |   await expect(
  248 |     page.getByRole("link", { name: "Areas & calendar", exact: true }),
  249 |   ).toHaveAttribute("href", "/areas");
  250 |   await expect(
  251 |     page.getByRole("link", { name: "Catalogue & pricing", exact: true }),
  252 |   ).toHaveAttribute("href", "/catalogue");
  253 |   await expect(
  254 |     page.getByRole("link", { name: "Subscriptions", exact: true }),
  255 |   ).toHaveAttribute("href", "/subscriptions");
  256 |   await expect(
  257 |     page.getByRole("link", { name: "Bins & washing", exact: true }),
  258 |   ).toHaveAttribute('href','/bins');
  259 | });
  260 | for (const width of [1440, 1366, 1024, 390])
  261 |   test(`renders A01–A03 without page overflow at ${width}px`, async ({
  262 |     page,
  263 |   }) => {
  264 |     await page.setViewportSize({ width, height: 900 });
  265 |     const errors: string[] = [];
  266 |     page.on("pageerror", (error) => errors.push(error.message));
  267 |     for (const [id, url, heading] of [
  268 |       ["A01", "/", "Dashboard"],
  269 |       ["A02", "/bookings", "Bookings"],
  270 |       ["A03", "/bookings/COL-B01-03", "Booking details"],
  271 |     ]) {
  272 |       await page.goto(url);
  273 |       await expect(
  274 |         page.getByRole("heading", { name: heading, exact: true, level: 1 }),
  275 |       ).toBeVisible();
  276 |       await page.screenshot({
  277 |         path: path.join(output, `${id}-${width}.png`),
  278 |         fullPage: true,
  279 |       });
  280 |       const sizes = await page.evaluate(() => ({
  281 |         viewport: innerWidth,
  282 |         document: document.documentElement.scrollWidth,
  283 |       }));
  284 |       expect(sizes.document).toBeLessThanOrEqual(sizes.viewport);
  285 |       if (id === "A02")
> 286 |         expect(await page.getByRole("table").getByRole("row").count()).toBe(8);
      |                                                                        ^ Error: expect(received).toBe(expected) // Object.is equality
  287 |     }
  288 |     expect(errors).toEqual([]);
  289 |   });
  290 | 
```