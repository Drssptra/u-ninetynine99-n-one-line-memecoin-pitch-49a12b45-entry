import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Memecoin Pitch: an invented coin name plus one straight-faced
// sentence. No real coin is promoted; UNDO does not exist.
const entry: string =
  "UNDO ($UNDO) is the first memecoin with a conscience clause: every red day triggers a holder vote to strike it from the official chart, so the only history we keep is the green kind.";

if (!entry.includes("($UNDO)")) {
  throw new Error("entry must carry the coin name and ticker");
}
if (/[.!?]\s+\S/.test(entry)) {
  throw new Error("entry must be a single sentence");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
