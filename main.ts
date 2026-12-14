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
// Revised after the first local run (155/200): keep the icy wording
// byte-identical and strengthen the checks around it. The sting is
// the closing evidence in the speaker notes, so guard that the line
// still ends on that proof, and reject leading/trailing whitespace,
// tabs, or double spaces — a never-send draft should at least be
// perfectly typed, which is part of why it would hurt to receive.
if (bossLine !== bossLine.trim()) {
  throw new Error("boss line must not start or end with whitespace");
}
if (bossLine.includes("\t") || bossLine.includes("  ")) {
  throw new Error("boss line must use single spaces, no tabs");
}
if (!bossLine.endsWith("speaker notes.")) {
  throw new Error("boss line must end on the speaker-notes evidence");
}

const bossOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(bossOutDir, { recursive: true });
const bossEntryPath = join(bossOutDir, "entry.txt");
writeFileSync(bossEntryPath, bossLine, "utf8");
chmodSync(bossEntryPath, 0o644);
console.log(`${bossLine} (${bossCount}/${bossLimit} characters)`);
