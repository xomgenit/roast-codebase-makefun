import { mkdirSync, writeFileSync } from "node:fs";

// Roast: utils.js is 4,000 lines, 37 TODOs — doStuff2 is the only honest name in the repo.
const mess = "utils.js is 4,000 lines, 37 TODOs, and one function called doStuff2 —";
const turn = "the only honest name in the repo, because nobody knows what doStuff1 did either.";
const entry = [mess, turn].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
