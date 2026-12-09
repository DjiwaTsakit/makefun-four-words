// Four Words, One Room: The Line You Said Out Loud.
// Deterministic: no network, no clock, no randomness.
// Writes one line (<=140 chars) to /output/entry.txt.
//
// Why this line: the title says four words, and the line is exactly four:
// "I deleted the database." It is the sentence that leaves your mouth
// before the thought finishes — the one blurt every engineer has rehearsed
// in nightmares and nobody has ever said on purpose. The context is one
// short clause, no names, no company: an all-hands, a dashboard on the big
// screen, a room full of people watching it go blank.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  'All-hands, dashboard on the big screen: "I deleted the database."';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
