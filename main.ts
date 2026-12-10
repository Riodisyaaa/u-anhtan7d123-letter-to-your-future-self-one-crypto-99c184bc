import { mkdirSync, writeFileSync } from "node:fs";

const letter = `Dear future me,

Remember the night you sold all 40 of your SOL at 2 a.m. because a stranger in a group chat said the crash was coming? It bounced by morning, and you watched the green candles from the sidelines, too proud to buy back in. The lesson was not the price. It was that you let a stranger's panic spend your money. Now you wait a night, check your own reasons, and only then decide.

Hold on to that.

— Me`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
