// Release notes from real life — a 3 a.m. habit patched, a chair that
// became a wardrobe, and a fix scheduled for never.
// This program writes the entry text for this competition into the output
// folder. It only uses the Node standard library: it resolves the output
// directory from MAKEFUN_OUTPUT_DIR (falling back to /output), makes sure
// the directory exists, and writes entry.txt with the exact text.
// The text is kept as one string literal so the written file matches the entry byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const ENTRY_TEXT = "v2.0.1 — Fixed: waking up at 3 a.m. to 'just check one thing.' Known issue: the chair is now a wardrobe. Fix scheduled: never.\n";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY_TEXT, "utf8");
