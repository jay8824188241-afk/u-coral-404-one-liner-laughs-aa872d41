// One-Liner Laughs — entry program.
// Writes a single original one-liner joke to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: same output on every run. No network, stdlib only.

import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My Wi-Fi router heard my best joke and dropped the connection \u2014 even it couldn't handle the punchline.";

// Gate self-check: the sealed scorer only accepts /output/entry.txt as
// UTF-8 text of 1-200 characters on one line. Fail loudly here instead of
// silently writing an entry that scores Valid 0.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.includes("\n")) {
  throw new Error(
    `entry joke must be 1-200 chars on one line, got ${JOKE.length} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
const tmp = `${target}.tmp-${process.pid}`;
writeFileSync(tmp, JOKE + "\n", "utf8");
renameSync(tmp, target);
