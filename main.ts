// One Line on Next Week: Bitcoin and AI Agents
// Writes a single punchy sentence predicting what Bitcoin and AI agents
// do next week (7-13 Dec 2026) to /output/entry.txt.
// Node 22, stdlib only, no network, deterministic.
//
// The line (126 chars, one sentence):
//   Bitcoin rallies to $63,000 on Tuesday, dumps to $51,000 on Thursday,
//   and every AI agent calls both moves exactly as predicted.
// Grounding: BTC crashed to $50,785 on 3 Dec 2026, so next week is a
// whipsaw week; the AI agents claim both moves were exactly as predicted.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin rallies to $63,000 on Tuesday, dumps to $51,000 on Thursday, and every AI agent calls both moves exactly as predicted.";

// Sealed-gate check: entry.txt must be UTF-8 text, 1-280 characters,
// not only whitespace, a single sentence.
const text = LINE.trim();
if (text.length < 1 || text.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${text.length}`);
}
if (!/^[^.!?]+[.!?]$/.test(text) || (text.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
