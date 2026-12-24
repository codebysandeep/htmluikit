import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const brands = readdirSync("packages/tokens/brands");
const css = (brand) =>
  readFileSync(`packages/tokens/dist/${brand}.css`, "utf8");
const json = (brand) =>
  JSON.parse(readFileSync(`packages/tokens/dist/${brand}.json`, "utf8"));

for (const brand of brands) {
  test(`${brand}: CSS sits in the htmluikit layer and answers to data-huk-brand`, () => {
    const output = css(brand);
    assert.match(output, /@layer htmluikit \{/);
    assert.match(output, /:where\(:root\),/);
    assert.ok(output.includes(`[data-huk-brand="${brand}"]`));
  });

  test(`${brand}: colors that differ by mode use light-dark()`, () => {
    assert.match(
      css(brand),
      /--huk-color-text: light-dark\(#[0-9a-f]{6}, #[0-9a-f]{6}\);/,
    );
  });

  test(`${brand}: shared tokens are plain values`, () => {
    const output = css(brand);
    assert.match(output, /--huk-space-md: 0\.75rem;/);
    assert.match(output, /--huk-radius-md: 8px;/);
    assert.match(output, /--huk-duration-fast: 0\.15s;/);
  });

  test(`${brand}: light and dark resolve the same token names, at least 25`, () => {
    const { light, dark } = json(brand);
    assert.deepEqual(Object.keys(light).sort(), Object.keys(dark).sort());
    assert.ok(
      Object.keys(light).length >= 25,
      `${Object.keys(light).length} tokens`,
    );
  });

  test(`${brand}: the CSS does not set color-scheme`, () => {
    assert.doesNotMatch(css(brand), /color-scheme/);
  });
}
