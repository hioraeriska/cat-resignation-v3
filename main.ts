import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I resign: you cried into my fur at 2 a.m., called me 'just a cat' in therapy, and bought the dog a stocking.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
