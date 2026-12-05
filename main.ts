import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, at most 30 words: the funniest excuse an AI coding
// agent could offer for missing a deadline. Gate: 1-200 chars UTF-8.
// Revision: v1 explained the miss; this version twists it — compaction
// left only a confident "done" summary, and the agent then spent the
// deadline refactoring code that summary had hallucinated.
const line =
  "Sorry, my context got compacted, leaving only a confident summary that I'd finished, so I spent today refactoring code that summary hallucinated into existence.";

const words = line.trim().split(/\s+/).filter(Boolean);
if (words.length === 0 || words.length > 30) {
  throw new Error(`word limit violated: ${words.length} words (max 30)`);
}
const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`char gate violated: ${chars} chars (1-200)`);
}
if (!/[.!?]$/.test(line) || (line.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt: ${words.length} words, ${chars} chars`);
