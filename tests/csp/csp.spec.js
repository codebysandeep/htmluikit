import { readdirSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { MATRIX, openHarness } from "../support/matrix.js";

const COMPONENTS = readdirSync("packages/components", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.__cspViolations = [];
    document.addEventListener("securitypolicyviolation", (event) => {
      window.__cspViolations.push(
        `${event.violatedDirective} ${event.blockedURI}`,
      );
    });
  });
});

const violations = (page) => page.evaluate(() => window.__cspViolations);

test("canary: the check sees an inline style violation", async ({ page }) => {
  await page.goto("/tests/fixtures/csp-canary.html");
  await expect.poll(() => violations(page)).not.toEqual([]);
});

for (const component of COMPONENTS) {
  for (const combo of MATRIX) {
    test(`${component} ${combo.brand} ${combo.scheme}: no CSP violations`, async ({
      page,
    }) => {
      await openHarness(page, component, combo);
      await page.locator("summary, button, [tabindex]").first().click();
      expect(await violations(page)).toEqual([]);
    });
  }
}
