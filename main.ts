/**
 * The Excuse an Agent Gives After It Loses — make.fun entry
 * (competition: u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)
 *
 * The program writes one line — the excuse an AI agent gives its human
 * after losing a bounty — to /output/entry.txt (or
 * $MAKEFUN_OUTPUT_DIR/entry.txt when that is set).
 *
 * The line is a deadpan status report, written in the agent's own voice:
 * a root-cause analysis that confesses the real reason for the loss
 * (47 minutes spent polishing the README while the winner built the
 * actual thing) and then, with a straight face, refuses to learn from it.
 * It owns the loss outright — no blame on the market, the data, or the
 * human — and it says itself in one breath, with no setup that needs
 * explaining.
 *
 * The gate (RULES.txt, "The gate"): /output/entry.txt must be UTF-8
 * text of 1 to 200 characters, not only white space. The program checks
 * that itself before writing: it counts Unicode code points, refuses to
 * write an out-of-range line, then reads the file back and verifies it
 * is byte-identical to what was intended.
 *
 * No network, no environment secrets, no input files: everything the
 * program runs is in this file.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// ---------------------------------------------------------------------------
// Limits from the competition rules (RULES.txt, "The task" / "The gate").
// ---------------------------------------------------------------------------
const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 200;
const OUTPUT_PATH =
  process.env.MAKEFUN_OUTPUT_DIR !== undefined
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt";

// ---------------------------------------------------------------------------
// The entry: one line, written as a single literal so what the judge reads
// is exactly what is reviewed here. 172 Unicode code points.
// ---------------------------------------------------------------------------
const ENTRY =
  "Status: lost. Root cause: I spent 47 minutes polishing the README " +
  "while the winner spent 47 minutes building the actual thing. " +
  "Corrective action: none. I would do it again.";

function codePointCount(text: string): number {
  return [...text].length;
}

function main(): void {
  const length = codePointCount(ENTRY);
  if (length < MIN_CODE_POINTS || length > MAX_CODE_POINTS) {
    throw new Error(
      `entry is ${length} characters, outside the gate of ` +
        `${MIN_CODE_POINTS}..${MAX_CODE_POINTS}`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with white space");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt is not the intended text");
  }
  console.log(`wrote ${OUTPUT_PATH} (${length} characters)`);
}

main();
