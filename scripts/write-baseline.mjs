import { writeFileSync } from "node:fs";
import { buildBaseline } from "./baseline.mjs";

const baseline = buildBaseline();
writeFileSync("data/baseline.json", `${JSON.stringify(baseline, null, 2)}\n`);
console.log(
  `Wrote data/baseline.json (${Object.keys(baseline).length} features)`,
);
