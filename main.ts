// The 5 A.M. Alarm Clock Text-Off
// make.fun competition: u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192
//
// One short funny line: the text an alarm clock would send its owner at
// 5 A.M., ending with a period. The gate allows 1 to 140 characters of
// UTF-8 text in /output/entry.txt; this line is 106 characters.
//
// The voice is a cheerful, faintly smug appliance with receipts. Instead
// of arguing about the hour, the alarm points out that its owner is not
// being woken early at all — they are simply late to the personality
// they promised themselves at 11:58 the night before. No snooze-button
// material, and the joke explains nothing about itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "It's 5 a.m., I'm not early, you're just late to the personality you promised yourself at 11:58 last night.";

const outputPath = "/output/entry.txt";

// The grader provides /output, but creating it here keeps a local run
// identical to the graded one.
mkdirSync(dirname(outputPath), { recursive: true });

// Write the line exactly as judged: no trailing newline, so the file is
// precisely the one text message the alarm clock sends.
writeFileSync(outputPath, entry, "utf8");
