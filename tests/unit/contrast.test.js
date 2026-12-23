import assert from "node:assert/strict";
import { test } from "node:test";
import { contrastRatio } from "../../packages/tokens/contrast.mjs";

test("black on white is 21:1", () => {
  assert.equal(contrastRatio("#000000", "#ffffff").toFixed(2), "21.00");
});

test("argument order does not change the ratio", () => {
  assert.equal(
    contrastRatio("#1f5fd1", "#ffffff"),
    contrastRatio("#ffffff", "#1f5fd1"),
  );
});

test("a color on itself is 1:1", () => {
  assert.equal(contrastRatio("#80889a", "#80889a"), 1);
});

test("known pair: #1f5fd1 on white is 5.81:1", () => {
  assert.equal(contrastRatio("#1f5fd1", "#ffffff").toFixed(2), "5.81");
});

test("rejects values that are not #rrggbb", () => {
  assert.throws(() => contrastRatio("red", "#ffffff"), /Expected #rrggbb/);
});
