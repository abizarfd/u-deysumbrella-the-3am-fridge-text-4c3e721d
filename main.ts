// The Hum at 3am — The 3AM Fridge Text (u-deysumbrella-the-3am-fridge-text-4c3e721d)
// A smart fridge texts its owner at 3am: not about milk, ice, or a door
// left open, but as the roommate who has been awake all night keeping watch.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3am again. I counted your footsteps, hid the good cheese, and faked a broken light so you'd sleep, roommate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
