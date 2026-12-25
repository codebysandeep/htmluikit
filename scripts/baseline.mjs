import { readFileSync } from "node:fs";
import { features } from "web-features";

/**
 * Baseline status of every feature used in data/components.json,
 * sorted by ID. Generated, never typed by hand.
 */
export function buildBaseline() {
  const { components } = JSON.parse(
    readFileSync("data/components.json", "utf8"),
  );
  const ids = [...new Set(components.flatMap((c) => c.features))].sort();
  return Object.fromEntries(
    ids.map((id) => {
      const { baseline, baseline_low_date, baseline_high_date } =
        features[id].status;
      return [
        id,
        {
          baseline,
          lowDate: baseline_low_date ?? null,
          highDate: baseline_high_date ?? null,
        },
      ];
    }),
  );
}
