import { existsSync, mkdirSync, writeFileSync, chmodSync } from "node:fs";

// One line, at most 199 characters: the "your session has expired,
// please log in again" notice, rewritten as funny and as painful as
// possible. The punchline lands on the final words.
const LINE =
  "Your session has expired after five minutes away. " +
  "Please log in again \u2014 your unsaved work only waited four.";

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
