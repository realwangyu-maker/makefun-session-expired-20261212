import { existsSync, mkdirSync, writeFileSync, chmodSync } from "node:fs";

// One line, at most 199 characters: the "your session has expired,
// please log in again" notice, rewritten as funny and as painful as
// possible. The punchline lands on the final words.
const LINE =
  "Your session has expired after five minutes away. " +
  "Please log in again \u2014 your unsaved work only waited four.";

// The gate only accepts 1 to 199 characters of non-blank text, so check
// the line before writing it instead of silently shipping a bad entry.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error("entry line must be 1 to 199 characters, not only white space");
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  if (existsSync("/output")) return "/output";
  return "out";
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const file = dir + "/entry.txt";
writeFileSync(file, LINE + "\n", "utf8");
chmodSync(file, 0o644);
