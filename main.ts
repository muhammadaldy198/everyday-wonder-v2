import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pick =
  "The photo strip in my wallet faces the cashier whenever I pay, introducing four strangers I used to be.";
// v2: one image (wallet strip at the till) + one turn (past selves introduced as strangers).

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, pick, "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${target} (${pick.length} chars)`);
