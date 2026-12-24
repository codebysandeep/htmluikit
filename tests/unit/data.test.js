import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { features } from "web-features";

const { components } = JSON.parse(readFileSync("data/components.json", "utf8"));
const STATUSES = ["alpha", "beta", "stable"];

test("component names are unique kebab-case", () => {
  const names = components.map((c) => c.name);
  assert.deepEqual(names, [...new Set(names)]);
  for (const name of names) assert.match(name, /^[a-z]+(-[a-z]+)*$/);
});

for (const component of components) {
  test(`${component.name}: required fields`, () => {
    assert.ok(component.title, "title");
    assert.ok(component.summary, "summary");
    assert.ok(
      STATUSES.includes(component.status),
      `status ${component.status}`,
    );
    assert.ok(component.features.length > 0, "features");
    assert.ok(Array.isArray(component.limits), "limits");
  });

  test(`${component.name}: every feature is a current web-features ID`, () => {
    for (const id of component.features) {
      assert.equal(
        features[id]?.kind,
        "feature",
        `${id} is missing, moved or split`,
      );
    }
  });

  test(`${component.name}: features below Baseline Widely available need a fallback (ADR 3)`, () => {
    const notWidely = component.features.filter(
      (id) => features[id].status.baseline !== "high",
    );
    if (notWidely.length > 0) {
      assert.ok(
        typeof component.fallback === "string" && component.fallback.length > 0,
        `needs a fallback for: ${notWidely.join(", ")}`,
      );
    }
  });
}
