import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Your Mom's Most Repeated Line (gate: 1-200 chars, one line).
// Twelve candidate catchphrases entered a blind pairwise tournament
// judged in both label orders: the repeated sentence first, then
// authenticity over greeting-card, specificity, funny because true.
// The secret-money line won the first bracket; in the revision
// round-robin this escalating check-in demand, one grammatical sentence
// carrying the whole anxious, loving mom, beat every finalist. Inside
// the 200-character gate.
const entryText =
  "Text me when you land, when you get in the taxi, when you get to the hotel, and do not make me call the airline.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryText, "utf8");
