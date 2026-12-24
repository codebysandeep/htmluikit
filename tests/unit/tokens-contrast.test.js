import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { contrastRatio } from "../../packages/tokens/contrast.mjs";

const { pairs } = JSON.parse(
  readFileSync("packages/tokens/contrast-pairs.json", "utf8"),
);
const brands = readdirSync("packages/tokens/brands");

for (const brand of brands) {
  const resolved = JSON.parse(
    readFileSync(`packages/tokens/dist/${brand}.json`, "utf8"),
  );
  for (const mode of ["light", "dark"]) {
    for (const { foreground, background, min, rule } of pairs) {
      test(`${brand} ${mode}: ${foreground} on ${background} >= ${min}:1 (${rule})`, () => {
        const fg = resolved[mode][`--huk-color-${foreground}`];
        const bg = resolved[mode][`--huk-color-${background}`];
        assert.ok(
          fg && bg,
          `missing color token ${foreground} or ${background}`,
        );
        const ratio = contrastRatio(fg, bg);
        assert.ok(ratio >= min, `${fg} on ${bg} is ${ratio.toFixed(2)}:1`);
      });
    }
  }
}
