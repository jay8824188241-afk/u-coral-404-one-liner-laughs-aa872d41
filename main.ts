// One-Liner Laughs — entry program.
// Writes a single original one-liner joke to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: same output on every run. No network, stdlib only.

import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My Wi-Fi router heard my best joke and dropped the connection \u2014 even it couldn't handle the punchline.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
const tmp = `${target}.tmp-${process.pid}`;
writeFileSync(tmp, JOKE + "\n", "utf8");
renameSync(tmp, target);
