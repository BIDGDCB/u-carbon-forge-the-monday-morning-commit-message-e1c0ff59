// The Monday Morning Commit Message — one line, at most 200 characters,
// in the voice of a git commit message explaining why production broke on
// Monday morning. The program checks the line against the gate (single line,
// 1-200 characters, not only whitespace) and writes it to entry.txt under
// $MAKEFUN_OUTPUT_DIR (or /output when unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

// The joke: the health check only ever pings the server that serves the
// health check page, so production can be dead all weekend and the monitor
// still reports green — until someone actually looks on Monday morning.
const ENTRY =
  "fix: prod died Monday morning because the health check only ever pings the server that serves the health check page";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate the entry against the competition gate: a single line, within
// the character limit, non-blank, and with no tab characters (a tab would
// break the one-line display the judge reads).
function validateEntry(line: string): void {
  if (line.length > MAX_CHARS) {
    fail(`entry is ${line.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (/[\r\n\t]/.test(line)) {
    fail("entry must be a single line with no tabs");
  }
  if (line.length === 0) {
    fail("entry is blank");
  }
}

const line = ENTRY.trim();
validateEntry(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} characters to ${outPath}`);
