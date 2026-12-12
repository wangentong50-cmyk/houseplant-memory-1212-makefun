import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Polite on the surface, cutting underneath: the plant has had days of
// neglect to make arrangements, and the sunny spot is already spoken for.
const courtesy = "No rush at all";
const grievance = "I've been rehearsing my funeral since Tuesday";
const sting = "the spider plant has already claimed my sunny spot in the will";
const entry = `${courtesy}: ${grievance}, and ${sting}.`;

// Structural check: courtesy first, then a concrete plant-life detail
// (the sunny spot) carrying the sting; never an explicit complaint.
if (!entry.startsWith("No rush at all")) throw new Error("gate: must stay polite");
if (!/sunny spot/.test(entry) || !/spider plant/.test(entry)) {
  throw new Error("gate: concrete plant detail missing");
}
if (/\b(water|thirsty|please)\b/i.test(entry)) throw new Error("gate: explains itself");

// Gate: one line, 1-200 characters.
if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`gate: ${entry.length} chars outside 1-200 or multiline`);
}
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
