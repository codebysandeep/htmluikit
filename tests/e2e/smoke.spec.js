import { expect, test } from "@playwright/test";

test("native details opens with the keyboard", async ({ page }) => {
  await page.setContent(
    "<details><summary>Shipping</summary><p>Ships in two days.</p></details>",
  );
  await page.getByText("Shipping").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("details")).toHaveAttribute("open", "");
});
