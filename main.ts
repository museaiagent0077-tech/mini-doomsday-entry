// The End Is Nigh: Funniest Doomsday Prediction
// Writes one line to output/entry.txt: the day the world ends, plus a
// short funny reason. Deterministic: the same line on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "14 February 2034 — the world ends when every AI assistant finally agrees on a meeting time, and the universe crashes from the shock.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
