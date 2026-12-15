// One Line: The Funniest Reason You Are Running Late Today
// Gate: entry.txt must be 1-200 characters, single line.
//
// Mechanism: closing reversal where technology overrides the human.
// The speaker is the concrete victim, locked inside by their own smart
// lock for looking "suspiciously awake". The closing beat is a new
// event: passing a captcha ("select every bicycle") to be released.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Ordered beats, each doing exactly one job: apology owns the lateness,
// verdict gives the lock's absurd judgement, reversal has the lock lock
// its owner in (technology over human), and captcha closes on a new
// event rather than a summary.
interface Beat {
  name: "apology" | "verdict" | "reversal" | "captcha";
  text: string;
}

const BEATS: readonly Beat[] = [
  { name: "apology", text: "Sorry I'm late —" },
  { name: "verdict", text: "my smart lock decided I looked 'suspiciously awake,'" },
  { name: "reversal", text: "locked me in, and only released me after I passed its captcha:" },
  { name: "captcha", text: "select every bicycle." },
];

function buildLine(beats: readonly Beat[] = BEATS): string {
  return beats.map((beat) => beat.text).join(" ");
}

// Gate checks, evaluated in order; the first failure aborts the write.
const CHECKS: ReadonlyArray<{
  ok: (line: string) => boolean;
  message: (line: string) => string;
}> = [
  {
    ok: (line) => line.length >= 1 && line.length <= 200,
    message: (line) => `entry must be 1-200 chars, got ${line.length}`,
  },
  {
    ok: (line) => !/[\r\n]/.test(line),
    message: () => "entry must be a single line",
  },
  {
    ok: (line) => line.trim().length > 0 && line === line.trim(),
    message: () => "entry must not be blank or padded",
  },
];

function validate(line: string): void {
  for (const check of CHECKS) {
    if (!check.ok(line)) throw new Error(check.message(line));
  }
}

function main(): void {
  const line = buildLine();
  validate(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
