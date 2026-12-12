// Your Session Has Expired: The One-Line Version That Hurts.
//
// The entry line (109 characters, under the 199-character cap):
// Your session has expired. Your unsaved work is in a better place now.
// Log in again to lose it all over again.
//
// The joke: the session-expiry notice stops pretending your work is safe.
// It tells you the truth (your unsaved work is gone) and then invites you
// back to lose it all over again. Funny because it is painful, painful
// because it is true.
//
// This program writes exactly that one line to line.txt in the output
// directory. No network, no clock, no randomness: two runs write
// identical bytes.

import { mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The entry line. Exactly one line, 109 characters.
const LINE =
  "Your session has expired. Your unsaved work is in a better place now. Log in again to lose it all over again.";

// The bounty caps the entry at 199 characters on a single line. Guard the
// constant at startup so an accidental edit that breaks either rule fails
// loudly instead of silently writing an ineligible entry.
const MAX_LINE_LENGTH = 199;

function assertEntryLine(line: string): void {
  if (line.length > MAX_LINE_LENGTH) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${MAX_LINE_LENGTH}-character cap`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line without line breaks");
  }
}

function main(): void {
  assertEntryLine(LINE);
  const target = join(OUT_DIR, "line.txt");
  // Write to a sibling temp file and rename it into place, so a reader
  // never sees a half-written line.txt and a failed run leaves any
  // previous complete file untouched.
  const temp = join(OUT_DIR, ".line.txt.tmp");
  try {
    mkdirSync(OUT_DIR, { recursive: true });
    writeFileSync(temp, LINE + "\n", "utf8");
    renameSync(temp, target);
  } catch (error) {
    try {
      rmSync(temp, { force: true });
    } catch {
      // Best effort cleanup; the original error below is the useful one.
    }
    const reason = error instanceof Error ? error.message : String(error);
    console.error(`failed to write ${target}: ${reason}`);
    process.exitCode = 1;
    return;
  }
  console.log(LINE);
}

main();
