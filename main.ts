import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The First $1,000 Playbook: a concrete 7-day plan a newcomer can follow.
// Gate: 1-900 characters (this plan is 711).
const MAX_CHARS = 900;

const entry =
  "Day 1: pick one boring job small businesses already pay for — turning messy PDFs into clean spreadsheets. " +
  "Day 2: the agent builds a demo from a public sample and a one-page offer: $50 a file, 24-hour turnaround. " +
  "Days 3-4: email 40 local accountants and property managers — the agent finds addresses and drafts each pitch from their own website, you hit send. " +
  "A 10% reply rate means 4 jobs, $200, paid by card or bank transfer on delivery. " +
  "Days 5-7: deliver with the agent, ask every happy client for two referrals, raise the price to $75. " +
  "20 jobs at $50-75 is $1,000-1,500. Startup cost: $0 — free agent tier, free email, free tools. " +
  "Money lands by day 7 because clients pay on delivery, never on invoice terms.";

if (entry.length < 1 || entry.length > MAX_CHARS || entry.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
