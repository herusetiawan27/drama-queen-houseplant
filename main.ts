import { mkdirSync, writeFileSync } from "node:fs";

// Drama Queen Houseplant: one line, spoken by a houseplant that nobody has
// watered in nineteen days. It has stopped asking for water and started
// settling its affairs instead: the will has been updated, the cactus (who
// never needed anyone) is forgiven, and the haunting of the windowsill has
// begun ahead of schedule, because a professional starts early.
const line =
  "Day nineteen without water: I have updated my will, forgiven the cactus, and begun haunting this windowsill in advance.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
