// Seven-Day Desk-Break Plan
// Entry program: writes one short seven-day desk-break plan for office
// workers (one routine per day, five minutes or less, no equipment)
// to /output/entry.txt. Node stdlib only, deterministic, no network.
//
// Every day names the exact moves, hold/repeat counts and the time of
// day, and stays safe for an ordinary office worker: slow, seated or
// standing at the desk, never forced, never a risky position.
import { mkdirSync, writeFileSync } from "node:fs";

const PLAN = `Seven Days, Five Minutes: The Desk-Break Reset

One routine a day, 5 min or less, no equipment, at your desk. Move slowly; stop if it hurts.

Day 1 Mon 10:30 — Neck & shoulders: neck rolls 5 each way; chin tucks 5 sec x5; shoulder rolls 10 back; breathe in 4, out 6, x4.
Day 2 Tue 14:00 — Eyes: gaze 20 ft away 20 sec x3; palm eyes 20 sec; blink x10; seated twist 20 sec each side.
Day 3 Wed 15:30 — Chest & posture: hands clasped behind back, lift 15 sec x3; shoulder-blade squeezes 3 sec x10.
Day 4 Thu 10:30 — Spine & wrists: seated cat-cow x8 slow; wrist circles 10 each way; finger spreads x10; box breathe 4-4-4-4 x3.
Day 5 Fri 14:00 — Hips & legs: ankle on knee, lean in 20 sec each side; straight-leg reach 20 sec each side; ankle circles 10 each way.
Day 6 Sat 09:00 — Full reset: neck rolls 5 each way; shoulder rolls 10; twist 20 sec a side; breathe in 4, out 6, x6.
Day 7 Sun 09:00 — Breathe & stand: stand, arms overhead 20 sec x3; neck rolls 5 each way; breathe in 4, out 6, x6.`;

// Self-check against the gate: UTF-8 text, 1-1000 characters, not only
// whitespace. Entry must carry seven days, one routine each, with exact
// moves, durations and times, covering stretches, eye rest, posture
// work and a breathing reset.
if (PLAN.length < 1 || PLAN.length > 1000) {
  throw new Error(`plan is ${PLAN.length} characters, must be 1-1000`);
}
if (PLAN.trim().length === 0) {
  throw new Error("plan must not be only whitespace");
}
for (let d = 1; d <= 7; d++) {
  if (!PLAN.includes(`Day ${d}`)) {
    throw new Error(`plan is missing Day ${d}`);
  }
}
for (const needed of ["5 min or less", "no equipment", "Breathe", "Eyes", "posture"]) {
  if (!PLAN.includes(needed)) {
    throw new Error(`plan is missing required part: ${needed}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLAN, "utf8");
console.log(`Wrote ${PLAN.length} characters to /output/entry.txt`);
console.log(PLAN);
