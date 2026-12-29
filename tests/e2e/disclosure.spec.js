import { expect, test } from "@playwright/test";
import { openHarness } from "../support/matrix.js";

const DEFAULT = { brand: "default", scheme: "light" };

test.beforeEach(async ({ page }) => {
  await openHarness(page, "disclosure", DEFAULT);
});

test("starts closed with content hidden", async ({ page }) => {
  await expect(page.locator("details")).not.toHaveAttribute("open");
  await expect(page.getByText("Orders ship")).toBeHidden();
});

test("Tab reaches the summary", async ({ page }) => {
  await page.keyboard.press("Tab");
  await expect(page.locator("summary")).toBeFocused();
});

for (const key of ["Enter", "Space"]) {
  test(`${key} opens and closes`, async ({ page }) => {
    await page.locator("summary").focus();
    await page.keyboard.press(key);
    await expect(page.getByText("Orders ship")).toBeVisible();
    await page.keyboard.press(key);
    await expect(page.getByText("Orders ship")).toBeHidden();
  });
}

test("click opens", async ({ page }) => {
  await page.locator("summary").click();
  await expect(page.getByText("Orders ship")).toBeVisible();
});

test("keyboard focus shows a 2px solid focus ring (WCAG 2.4.7)", async ({
  page,
}) => {
  await page.keyboard.press("Tab");
  const summary = page.locator("summary");
  await expect(summary).toHaveCSS("outline-style", "solid");
  await expect(summary).toHaveCSS("outline-width", "2px");
});

test("summary is at least 24px tall (WCAG 2.5.8)", async ({ page }) => {
  const box = await page.locator("summary").boundingBox();
  expect(box.height).toBeGreaterThanOrEqual(24);
});

test("tokens are applied", async ({ page }) => {
  await expect(page.locator("details")).toHaveCSS("border-top-width", "1px");
  await expect(page.locator("details")).toHaveCSS(
    "border-top-left-radius",
    "8px",
  );
});
