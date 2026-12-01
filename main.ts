import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "v1.1.3 (BUG-1187): Microwave beeps once when done, then every 30 seconds until acknowledged. Acknowledged: never.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
