import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { bench, describe } from "vitest";

import {
  dateToPrint,
  randomOffset,
  duringToPrint,
  parseWebsites,
} from "../lib/utils.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const websitesFs = readFileSync(
  join(__dirname, "..", "config", "websites.txt"),
  "utf8"
);

// A fixed date keeps the formatting benchmarks deterministic.
const fixedDate = new Date(2023, 0, 1, 9, 5, 0);

describe("utils", () => {
  bench("dateToPrint", () => {
    dateToPrint(fixedDate);
  });

  bench("randomOffset", () => {
    randomOffset();
  });

  bench("duringToPrint", () => {
    duringToPrint(3_600_000, 125_000);
  });

  bench("parseWebsites", () => {
    parseWebsites(websitesFs);
  });
});
