import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const { criteria } = JSON.parse(readFileSync("data/wcag22.json", "utf8"));
// VPAT 2.5 conformance terms. "Not Evaluated" is allowed only for AAA, so not here.
const LEVELS = [
  "Supports",
  "Partially Supports",
  "Does Not Support",
  "Not Applicable",
];
const NEEDS_REMARKS = [
  "Partially Supports",
  "Does Not Support",
  "Not Applicable",
];

const components = readdirSync("packages/components", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

test("WCAG 2.2 list has 31 A and 24 AA criteria", () => {
  assert.equal(criteria.filter((c) => c.level === "A").length, 31);
  assert.equal(criteria.filter((c) => c.level === "AA").length, 24);
  assert.equal(new Set(criteria.map((c) => c.id)).size, criteria.length);
});

for (const component of components) {
  const file = `packages/components/${component}/acr.json`;

  test(`${component}: has acr.json`, () => {
    assert.ok(existsSync(file), file);
  });

  test(`${component}: acr.json covers every WCAG 2.2 A and AA criterion`, () => {
    const acr = JSON.parse(readFileSync(file, "utf8"));
    assert.equal(acr.component, component);
    assert.equal(acr.standard, "WCAG 2.2");
    assert.match(acr.evaluated, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(acr.methods.length > 0, "methods");

    const ids = Object.keys(acr.criteria);
    const missing = criteria.map((c) => c.id).filter((id) => !ids.includes(id));
    const unknown = ids.filter((id) => !criteria.some((c) => c.id === id));
    assert.deepEqual(missing, [], "missing criteria");
    assert.deepEqual(unknown, [], "unknown criteria");

    for (const [id, { level, remarks }] of Object.entries(acr.criteria)) {
      assert.ok(LEVELS.includes(level), `${id}: level "${level}"`);
      if (NEEDS_REMARKS.includes(level)) {
        assert.ok(remarks?.length > 0, `${id}: "${level}" needs remarks`);
      }
    }
  });
}
