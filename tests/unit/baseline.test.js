import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { buildBaseline } from "../../scripts/baseline.mjs";

test("data/baseline.json matches the installed web-features", () => {
  const committed = JSON.parse(readFileSync("data/baseline.json", "utf8"));
  assert.deepEqual(
    committed,
    buildBaseline(),
    "A Baseline status changed. Run `pnpm data:baseline`, review the diff, and update fallbacks in data/components.json.",
  );
});
