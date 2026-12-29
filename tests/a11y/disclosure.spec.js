import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { MATRIX, openHarness } from "../support/matrix.js";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const combo of MATRIX) {
  for (const state of ["closed", "open"]) {
    test(`${combo.brand} ${combo.scheme} ${state}: no axe violations`, async ({
      page,
    }) => {
      await openHarness(page, "disclosure", combo);
      if (state === "open") await page.locator("summary").click();
      const { violations } = await new AxeBuilder({ page })
        .withTags(TAGS)
        .analyze();
      expect(
        violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`),
      ).toEqual([]);
    });
  }
}
