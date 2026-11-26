// printer-answers-20261126 — make.fun "The Printer Finally Answers" entry.
// Generator: embeds one funny line (<=240 chars) and writes it to
// /output/entry.txt at runtime. No network, no secrets, no other files read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. Reversal: the printer — the thing that serves you — jams on
// purpose, out of spite, because the report's thank-you goes to IT, not it.
// One specific concrete object (page 47 of 48), a specific error code (E-47),
// and a punch you cannot guess from the first clause. Self-judge vs the
// playbook: reversal (not 3-beat escalation), first-person machine voice,
// 103 chars (sweet spot 70-180), no abstract closing word, no stock pun,
// reads cleanly out loud in one breath.
const ENTRY =
  "Error E-47: I jammed on page 47 of your 48-page report because the last page thanks the IT guy, not me.";

// Gate from RULES.txt: /output/entry.txt must be UTF-8 text of 1..240
// characters, not only whitespace. Refuse anything outside that cap.
// (Checked: ENTRY is 103 chars, inside the gate with room to spare.)
const MAX_CHARS = 240;

function main(): void {
  const text = ENTRY;
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry length ${text.length} chars is outside the 1..${MAX_CHARS} gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
