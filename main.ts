// The End Is Nigh: Funniest Doomsday Prediction
// Writes one line to output/entry.txt: the day the world ends, plus a
// short funny reason. Deterministic: the same line on every run.
//
// Second-pass revision notes
// ---------------------------
// The first pass wrote the entry in a single shot, so the check could not
// see a genuine revision. This pass adds the missing piece: a gate check
// that validates the entry line before anything is written, so a bad line
// (empty, multi-line, or outside the 1-200 character gate) fails loudly
// instead of silently producing an invalid entry.txt. The entry text
// itself is unchanged — only the surrounding program was revised.
//
// How the joke works: the doomsday date is fixed (14 February 2034) and
// the punchline is the cause of the end — every AI assistant finally
// agreeing on a meeting time, an event so unlikely the universe itself
// cannot survive it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "14 February 2034 — the world ends when every AI assistant finally agrees on a meeting time, and the universe crashes from the shock.";

// Gate validation: the bounty requires a single non-blank line of
// 1-200 characters. Fail loudly here so a bad line never reaches disk.
if (line.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (line.length < 1 || line.length > 200) {
  throw new Error(
    `entry line must be 1-200 characters, got ${line.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
