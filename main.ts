// What You'd Do With Your Last $100 — one line, at most 280 characters.
// The line spends the whole hundred in two named amounts: an $86 corner-store
// debt paid off for a little brother, and $14 kept for two coffees with him.
// The turn is the confession at the end: debts make people avoid each other,
// and ending broke beats ending avoided.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'd pay the $86 my little brother still owes the corner store and keep the last $14 for two coffees with him — debts make people avoid each other, and I'd rather end broke than avoided.";

// The gate only judges UTF-8 text of 1..280 characters that is not only
// white space. Fail loudly here rather than write an entry the gate refuses.
const chars = [...line].length;
if (chars < 1 || chars > 280 || line.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters; the gate allows 1..280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
