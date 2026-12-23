import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const BRANDS_DIR = "packages/tokens/brands";
const MODES = ["light", "dark"];
const brands = readdirSync(BRANDS_DIR);

function colors(brand, mode) {
  const file = `${BRANDS_DIR}/${brand}/${mode}.tokens.json`;
  const { $type, ...tokens } = JSON.parse(readFileSync(file, "utf8")).color;
  assert.equal($type, "color", `${file}: color group needs $type "color"`);
  return tokens;
}

test("at least two brands exist", () => {
  assert.ok(brands.length >= 2, `found: ${brands.join(", ")}`);
});

test("every brand and mode defines the same color names", () => {
  const expected = Object.keys(colors(brands[0], "light")).sort();
  for (const brand of brands) {
    for (const mode of MODES) {
      assert.deepEqual(
        Object.keys(colors(brand, mode)).sort(),
        expected,
        `${brand}/${mode}`,
      );
    }
  }
});

test("each color's hex matches its sRGB components", () => {
  for (const brand of brands) {
    for (const mode of MODES) {
      for (const [name, { $value }] of Object.entries(colors(brand, mode))) {
        assert.equal($value.colorSpace, "srgb", `${brand}/${mode}/${name}`);
        const fromComponents = `#${$value.components
          .map((c) =>
            Math.round(c * 255)
              .toString(16)
              .padStart(2, "0"),
          )
          .join("")}`;
        assert.equal(fromComponents, $value.hex, `${brand}/${mode}/${name}`);
      }
    }
  }
});
