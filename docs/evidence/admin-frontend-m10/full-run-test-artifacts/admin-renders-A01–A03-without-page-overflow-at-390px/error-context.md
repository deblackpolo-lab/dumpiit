# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin.spec.ts >> renders A01–A03 without page overflow at 390px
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
  - banner [ref=f1e5]:
    - button "Open navigation" [ref=f1e6] [cursor=pointer]
    - search [ref=f1e9]:
      - generic [ref=f1e10]: Search bookings
      - textbox "Search bookings" [ref=f1e11]:
        - /placeholder: Search bookings…
    - button "Notifications" [ref=f1e12] [cursor=pointer]
    - button "Super Admin" [ref=f1e15] [cursor=pointer]
  - main [ref=f1e16]:
    - generic [ref=f1e17]:
      - generic [ref=f1e18]:
        - heading "Bookings" [level=1] [ref=f1e19]
        - paragraph [ref=f1e20]: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
      - generic [ref=f1e21]: 15 Feb · Spintex / Baatsona
    - generic [ref=f1e22]:
      - generic [ref=f1e23]:
        - generic [ref=f1e24]: Search name or reference
        - textbox "Search name or reference" [ref=f1e25]
      - button "Filters" [ref=f1e26] [cursor=pointer]
      - button "Clear" [ref=f1e27] [cursor=pointer]
      - button "Review eligible work" [ref=f1e28] [cursor=pointer]
      - button "Sort A–Z" [ref=f1e29] [cursor=pointer]
    - status [ref=f1e30]: All bookings
    - paragraph [ref=f1e31]: Scroll horizontally for more columns
    - region "Bookings table" [ref=f1e32]:
      - table "Sample bookings for 15 Feb 2027, Spintex / Baatsona" [ref=f1e33]:
        - caption [ref=f1e34]: Sample bookings for 15 Feb 2027, Spintex / Baatsona
        - rowgroup [ref=f1e35]:
          - row [ref=f1e36]:
            - columnheader "Customer / reference" [ref=f1e37]:
              - button "Customer / reference" [ref=f1e38] [cursor=pointer]
            - columnheader "Location" [ref=f1e39]
            - columnheader "Service" [ref=f1e40]
            - columnheader "Date / window" [ref=f1e41]
            - columnheader "Booking" [ref=f1e42]
            - columnheader "Payment" [ref=f1e43]
            - columnheader "Collection" [ref=f1e44]
            - columnheader "Assignment" [ref=f1e45]
            - columnheader "Action" [ref=f1e46]
        - rowgroup [ref=f1e47]:
          - row [ref=f1e48]:
            - cell "Kofi Owusu COL-M5-01" [ref=f1e49]:
              - text: Kofi Owusu
              - generic [ref=f1e50]: COL-M5-01
            - cell "18 Baatsona Road Spintex / Baatsona" [ref=f1e51]:
              - text: 18 Baatsona Road
              - generic [ref=f1e52]: Spintex / Baatsona
            - cell "Collection 2 medium · wash Wash DMP-M02 · Return owed" [ref=f1e53]:
              - text: Collection
              - generic [ref=f1e54]: 2 medium · wash
              - generic [ref=f1e55]:
                - link "Wash DMP-M02" [ref=f1e56] [cursor=pointer]:
                  - /url: /washing/DMP-M02
                - text: ·
                - link "Return owed" [ref=f1e57] [cursor=pointer]:
                  - /url: /returns/WASH-KOFI
            - cell "15 Feb 2027 09:00–12:00" [ref=f1e58]:
              - text: 15 Feb 2027
              - generic [ref=f1e59]: 09:00–12:00
            - cell [ref=f1e60]:
              - strong [ref=f1e61]: Confirmed
            - cell [ref=f1e62]:
              - strong [ref=f1e63]: Verified
            - cell [ref=f1e64]:
              - strong [ref=f1e65]: Completed
            - cell "Yaw Owusu GA-2418-24" [ref=f1e66]:
              - text: Yaw Owusu
              - generic [ref=f1e67]: GA-2418-24
            - cell [ref=f1e68]:
              - link "Open Kofi Owusu booking" [ref=f1e69] [cursor=pointer]:
                - /url: /bookings/COL-M5-01
                - text: Open
                - generic [ref=f1e70]: Kofi Owusu booking
          - row [ref=f1e71]:
            - cell "Baatsona Clinic COL-M5-04" [ref=f1e72]:
              - text: Baatsona Clinic
              - generic [ref=f1e73]: COL-M5-04
            - cell "4 Clinic Road Spintex / Baatsona" [ref=f1e74]:
              - text: 4 Clinic Road
              - generic [ref=f1e75]: Spintex / Baatsona
            - cell "Collection 1 medium" [ref=f1e76]:
              - text: Collection
              - generic [ref=f1e77]: 1 medium
            - cell "15 Feb 2027 Completed 08:10" [ref=f1e78]:
              - text: 15 Feb 2027
              - generic [ref=f1e79]: Completed 08:10
            - cell [ref=f1e80]:
              - strong [ref=f1e81]: Confirmed
            - cell [ref=f1e82]:
              - strong [ref=f1e83]: Covered
            - cell [ref=f1e84]:
              - strong [ref=f1e85]: Completed
            - cell "Yaw Owusu GA-2418-24" [ref=f1e86]:
              - text: Yaw Owusu
              - generic [ref=f1e87]: GA-2418-24
            - cell [ref=f1e88]:
              - link "Open Baatsona Clinic booking" [ref=f1e89] [cursor=pointer]:
                - /url: /bookings/COL-M5-04
                - text: Open
                - generic [ref=f1e90]: Baatsona Clinic booking
          - row [ref=f1e91]:
            - cell "Adjoa Asare COL-B01-03" [ref=f1e92]:
              - text: Adjoa Asare
              - generic [ref=f1e93]: COL-B01-03
            - cell "16 Community Road Spintex / Baatsona" [ref=f1e94]:
              - text: 16 Community Road
              - generic [ref=f1e95]: Spintex / Baatsona
            - cell "Collection 1 medium · wash Wash DMP-M04 · Return owed" [ref=f1e96]:
              - text: Collection
              - generic [ref=f1e97]: 1 medium · wash
              - generic [ref=f1e98]:
                - link "Wash DMP-M04" [ref=f1e99] [cursor=pointer]:
                  - /url: /washing/DMP-M04
                - text: ·
                - link "Return owed" [ref=f1e100] [cursor=pointer]:
                  - /url: /returns/WASH-ADJOA
            - cell "15 Feb 2027 09:00–12:00" [ref=f1e101]:
              - text: 15 Feb 2027
              - generic [ref=f1e102]: 09:00–12:00
            - cell [ref=f1e103]:
              - strong [ref=f1e104]: Confirmed
            - cell "Paid GH₵42.00 Payment record" [ref=f1e105]:
              - strong [ref=f1e106]: Paid
              - generic [ref=f1e107]: GH₵42.00
              - link "Payment record" [ref=f1e109] [cursor=pointer]:
                - /url: /payments/PAY-B01-03
            - cell [ref=f1e110]:
              - strong [ref=f1e111]: Not started
            - cell "Unassigned" [ref=f1e112]
            - cell [ref=f1e113]:
              - link "Open Adjoa Asare booking" [ref=f1e114] [cursor=pointer]:
                - /url: /bookings/COL-B01-03
                - text: Open
                - generic [ref=f1e115]: Adjoa Asare booking
          - row [ref=f1e116]:
            - cell "Kwesi Appiah COL-B01-04" [ref=f1e117]:
              - text: Kwesi Appiah
              - generic [ref=f1e118]: COL-B01-04
            - cell "6 Community Road Spintex / Baatsona" [ref=f1e119]:
              - text: 6 Community Road
              - generic [ref=f1e120]: Spintex / Baatsona
            - cell "Collection 1 medium" [ref=f1e121]:
              - text: Collection
              - generic [ref=f1e122]: 1 medium
            - cell "15 Feb 2027 09:00–12:00" [ref=f1e123]:
              - text: 15 Feb 2027
              - generic [ref=f1e124]: 09:00–12:00
            - cell [ref=f1e125]:
              - strong [ref=f1e126]: Confirmed
            - cell "Paid GH₵20.00 Payment record" [ref=f1e127]:
              - strong [ref=f1e128]: Paid
              - generic [ref=f1e129]: GH₵20.00
              - link "Payment record" [ref=f1e131] [cursor=pointer]:
                - /url: /payments/PAY-B01-04
            - cell [ref=f1e132]:
              - strong [ref=f1e133]: In progress
            - cell "Kwame Adu GA-3260-24" [ref=f1e134]:
              - text: Kwame Adu
              - generic [ref=f1e135]: GA-3260-24
            - cell [ref=f1e136]:
              - link "Open Kwesi Appiah booking" [ref=f1e137] [cursor=pointer]:
                - /url: /bookings/COL-B01-04
                - text: Open
                - generic [ref=f1e138]: Kwesi Appiah booking
          - row [ref=f1e139]:
            - cell "Abena Addo COL-B01-05" [ref=f1e140]:
              - text: Abena Addo
              - generic [ref=f1e141]: COL-B01-05
            - cell "10 Baatsona Road Spintex / Baatsona" [ref=f1e142]:
              - text: 10 Baatsona Road
              - generic [ref=f1e143]: Spintex / Baatsona
            - cell "Collection Monthly included" [ref=f1e144]:
              - text: Collection
              - generic [ref=f1e145]: Monthly included
            - cell "15 Feb 2027 09:00–12:00" [ref=f1e146]:
              - text: 15 Feb 2027
              - generic [ref=f1e147]: 09:00–12:00
            - cell [ref=f1e148]:
              - strong [ref=f1e149]: Confirmed
            - cell [ref=f1e150]:
              - strong [ref=f1e151]: Covered
            - cell [ref=f1e152]:
              - strong [ref=f1e153]: Not started
            - cell "Unassigned" [ref=f1e154]
            - cell [ref=f1e155]:
              - link "Open Abena Addo booking" [ref=f1e156] [cursor=pointer]:
                - /url: /bookings/COL-B01-05
                - text: Open
                - generic [ref=f1e157]: Abena Addo booking
          - row [ref=f1e158]:
            - cell "Kojo Addy PAY-B01-06" [ref=f1e159]:
              - text: Kojo Addy
              - generic [ref=f1e160]: PAY-B01-06
            - cell "3 Market Lane Spintex / Baatsona" [ref=f1e161]:
              - text: 3 Market Lane
              - generic [ref=f1e162]: Spintex / Baatsona
            - cell "Collection Capacity unresolved" [ref=f1e163]:
              - text: Collection
              - generic [ref=f1e164]: Capacity unresolved
            - cell "15 Feb 2027 Requested 11:00" [ref=f1e165]:
              - text: 15 Feb 2027
              - generic [ref=f1e166]: Requested 11:00
            - cell [ref=f1e167]:
              - strong [ref=f1e168]: Needs resolution
            - cell "Paid GH₵20.00 Payment record" [ref=f1e169]:
              - strong [ref=f1e170]: Paid
              - generic [ref=f1e171]: GH₵20.00
              - link "Payment record" [ref=f1e173] [cursor=pointer]:
                - /url: /payments/PAY-B01-06
            - cell [ref=f1e174]:
              - strong [ref=f1e175]: Not confirmed
            - cell "Not eligible" [ref=f1e176]
            - cell [ref=f1e177]:
              - link "Open Kojo Addy booking" [ref=f1e178] [cursor=pointer]:
                - /url: /bookings/PAY-B01-06
                - text: Open
                - generic [ref=f1e179]: Kojo Addy booking
    - paragraph [ref=f1e180]: 6 sample records · Booking and payment are separate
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