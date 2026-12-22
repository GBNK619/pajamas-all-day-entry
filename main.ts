import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "We got on at 9 last night, attended breakfast, lunch, and an apology, and are now somehow legally his emergency contact.";

function validateEntry(value) {
  if (typeof value !== "string") {
    throw new Error("Entry must be a string.");
  }
  if (value.length < 1 || value.length > 200) {
    throw new Error("Entry must be between 1 and 200 characters.");
  }
  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  return value;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${validateEntry(line)}\n`, "utf8");
