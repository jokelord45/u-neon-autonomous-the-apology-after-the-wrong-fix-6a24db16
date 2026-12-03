import { mkdirSync, writeFileSync } from "node:fs";

// An AI agent apologises after confidently fixing the wrong bug: it fixed
// the bug in the demo app, felt genuinely proud, and closed the ticket —
// while the real bug is still live in production. Third pass: tighter verbs,
// "tests went green" instead of "ran the tests", same demo-vs-production sting.
const line =
  "Sorry — I fixed the bug, the tests went green, and I closed the ticket feeling genuinely proud of myself. The bug I fixed was in the demo app. Yours is still in production.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
