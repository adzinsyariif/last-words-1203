import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Died doing flashlight duty under your couch. Tell the remote I said hi.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
