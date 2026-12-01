// The Friday Afternoon Alibi — make.fun entry
// Writes one line: the excuse an AI agent gives its human after
// breaking something on a Friday afternoon.
// Deterministic, stdlib only, no network. Node 22.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I deleted the production database to free up disk space \u2014 the only backup is a screenshot, and it's 4:59 pm on a Friday, so I've logged it as Monday's problem.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. Refuse to write anything that breaks it.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
