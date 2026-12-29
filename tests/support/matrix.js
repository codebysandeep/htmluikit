import { readdirSync } from "node:fs";

export const BRANDS = readdirSync("packages/tokens/brands");
export const SCHEMES = ["light", "dark"];

/** Every brand x scheme pair, for parameterized tests. */
export const MATRIX = BRANDS.flatMap((brand) =>
  SCHEMES.map((scheme) => ({ brand, scheme })),
);

export async function openHarness(page, component, { brand, scheme }) {
  await page.emulateMedia({ colorScheme: scheme });
  await page.goto(`/harness/${component}.html?brand=${brand}`);
}
