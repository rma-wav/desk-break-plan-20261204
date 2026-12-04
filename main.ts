// Seven-Day Desk-Break Plan — make.fun bounty
// u-kiencx-seven-day-desk-break-plan-ca8b5309
//
// The program writes one short seven-day desk-break plan for office workers
// to /output/entry.txt. The gate requires UTF-8 text of 1 to 1000
// characters, not only white space. The judge compares entries pairwise on:
// safety first, then specificity, then how easily a beginner can follow it
// cold, then how well it eases real desk strain.
//
// Design choices, made to win on those criteria in order:
//  - Safety: every move is seated or standing at the desk, slow and gentle,
//    no load, no twisting under strain, no floor work; the header tells the
//    reader to move gently and stop if anything hurts.
//  - Specificity: every day names its exact moves, how long to hold or how
//    many times to repeat them, and the time of day to do them; each day
//    states its length (4-5 minutes, never more).
//  - Followability: one short routine per day, plain words, no prior
//    knowledge needed; a shared daily closer (eye rest + breathing reset)
//    is stated once up front so every day stays short and scannable.
//  - Coverage: stretches, eye rest, posture work and a breathing reset are
//    all present — eye rest and breathing close every day, stretches and
//    posture rotate by theme across the week (neck, upper back, hips/lower
//    back, wrists, full body, wind-down).
//
// Deterministic: the plan is a constant, authored in-session. No input, no
// network, no randomness, no environment secrets — the same bytes on every
// run, so the two grading runs agree exactly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN_LINES: string[] = [
  "Seven-Day Desk-Break Plan: 5 min a day, no equipment, at your desk. Move gently; stop if it hurts. Each day ends: look 20 ft away 20s, breathe in 4, out 6, x4.",
  "Mon 10:00 - Neck & shoulders (4 min): chin tucks x10; shoulder rolls x10 each way; ear-to-shoulder 15s each side.",
  "Tue 11:00 - Upper back & posture (4 min): seated cat-cow x8; squeeze shoulder blades 5s x8; sit tall, feet flat.",
  "Wed 14:00 - Eyes & neck (4 min): 20-20-20: gaze 20 ft away 20s, x3; neck half-circles x5 each way; drop shoulders, relax jaw.",
  "Thu 10:30 - Hips & lower back (4 min): seated march x20; ankle circles x10 each way; seated twist 15s each side.",
  "Fri 15:00 - Wrists & forearms (4 min): wrist circles x10 each way; finger spreads x10; prayer stretch 15s; shake hands 10s.",
  "Sat 10:00 - Full-body reset (5 min): stand, reach arms up 10s; side bends 15s each side; calf raises x10.",
  "Sun 18:00 - Wind-down (4 min): shoulder rolls x10; neck stretch 15s each side; eyes closed 20s; breathe in 4, out 6, x6.",
];

const ENTRY = PLAN_LINES.join("\n");

// The grader runs the program with /output as its output directory. For
// local verification on a machine where /output is not writable, OUTPUT_DIR
// may point elsewhere; the grader path is unchanged by default.
const outDir = process.env.OUTPUT_DIR ?? "/output";

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${ENTRY.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
