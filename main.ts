// The One-Liner Room: Funniest Programmer Joke
// Writes a single one-line programmer joke (<=140 chars) to entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked the AI to fix my bug. Now I have two bugs and a confident explanation.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

function clearChildren(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(JOKE);
  clearChildren(outputDir);
  writeFileSync(join(outputDir, "entry.txt"), JOKE + "\n", "utf8");
}

main();
