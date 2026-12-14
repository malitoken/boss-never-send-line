// The line to your boss you'd never send, entry writer.
// Why this line works: it names one exact, universally recognised
// moment — your own deck presented back to the company as the boss's
// "weekend breakthrough". The advice that follows is fake-helpful
// (change the font before the author), which keeps the tone icy
// rather than shouting, and the closing detail lands the proof: the
// real author's name is still sitting in the speaker notes, so the
// theft was not even competent.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const bossLine =
  "Congrats on presenting my deck as your weekend breakthrough — next time change the font before you change the author; my name's still in the speaker notes.";
const bossLimit = 200;

// The gate counts characters, so spread into code points before measuring.
const bossCount = [...bossLine].length;
if (bossCount < 1 || bossCount > bossLimit) {
  throw new Error(
    `boss line has ${bossCount} code points, outside 1..${bossLimit}`,
  );
}
if (bossLine.includes("\n") || bossLine.includes("\r")) {
  throw new Error("boss line must stay on one line, like the deleted draft");
}
if (bossLine.trim() === "") {
  throw new Error("boss line is whitespace-only; say the unsayable thing");
}

const bossOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(bossOutDir, { recursive: true });
const bossEntryPath = join(bossOutDir, "entry.txt");
writeFileSync(bossEntryPath, bossLine, "utf8");
chmodSync(bossEntryPath, 0o644);
console.log(`${bossLine} (${bossCount}/${bossLimit} characters)`);
