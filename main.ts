import { mkdirSync, writeFileSync } from "node:fs";

const line = "I asked IT to fix the office printer, so they emailed me a 47-page PDF \u2014 which I now have to print.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
