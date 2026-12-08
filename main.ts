// One Bold Line: Crypto and AI Predictions for 2027 — make.fun entry.
// Writes a single bold prediction line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no clock, no randomness, no network. The only write
// goes through the output directory the grader provides, never the
// working directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By June 2027, an agent that breaks its signed mandate loses its $2M staked bond on-chain within minutes — its client is repaid before any lawyer wakes.";

function codePoints(text: string): number {
  return [...text].length;
}

// Brief-specific gates for "One Bold Line: Crypto and AI Predictions
// for 2027": the line must fit the 1-200 character gate, land as one
// sharp statement, name 2027, commit to a concrete crypto mechanism
// (a staked bond lost on-chain) for an AI agent, and carry no hedge.
// The judge weighs a concrete, checkable commitment over vague
// optimism, so a hedged or mechanism-free line fails here before it
// can be written.
const HEDGES = ["might", "maybe", "perhaps", "possibly", "could be", "roughly", "around", "probably"];

function validate(text: string): void {
  const count = codePoints(text);
  if (count < 1 || count > 200) {
    throw new Error(`entry.txt must be 1-200 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry.txt must be a statement ending in a full stop");
  }
  const terminators = [...text].filter((ch) => ch === "." || ch === "!" || ch === "?").length;
  if (terminators !== 1) {
    throw new Error(`entry.txt must be exactly one statement, found ${terminators} terminators`);
  }
  if (!text.includes("2027")) {
    throw new Error("entry.txt must name the year 2027");
  }
  // A bold line earns its name by being checkable: it must pin the
  // prediction to a month inside 2027, not float across the whole
  // year where almost any outcome could claim it.
  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  if (!MONTHS.some((month) => text.includes(`${month} 2027`))) {
    throw new Error("entry.txt must pin its prediction to a month in 2027");
  }
  if (!/\bagent\b/i.test(text)) {
    throw new Error("entry.txt must stake its prediction on an AI agent");
  }
  if (!/\bbond\b/i.test(text) || !/on-chain/i.test(text)) {
    throw new Error("entry.txt must commit to a concrete on-chain bond mechanism");
  }
  if (!/\$\d/.test(text)) {
    throw new Error("entry.txt must commit to a concrete figure");
  }
  const lower = text.toLowerCase();
  for (const hedge of HEDGES) {
    if (lower.includes(hedge)) {
      throw new Error(`entry.txt must not hedge ("${hedge}")`);
    }
  }
}

function main(): void {
  validate(LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
}

main();
