import { expect, test } from "@playwright/test";
import { MATRIX, openHarness } from "../support/matrix.js";

for (const combo of MATRIX) {
  for (const state of ["closed", "open"]) {
    test(`disclosure ${combo.brand} ${combo.scheme} ${state}`, async ({
      page,
    }) => {
      await openHarness(page, "disclosure", combo);
      if (state === "open") await page.locator("summary").click();
      await page.mouse.move(0, 0);
      await expect(page.locator("main")).toHaveScreenshot(
        `disclosure-${combo.brand}-${combo.scheme}-${state}.png`,
        { maxDiffPixelRatio: 0.01 },
      );
    });
  }
}
