import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const binDir = join(projectRoot, "node_modules", ".bin");
const sanityBin = join(binDir, "sanity");
const localTarget = join("..", "sanity", "bin", "sanity");

const script = `#!/bin/sh\n\"$(dirname \"$0\")/${localTarget}\" \"$@\"\n`;

const isBroken = () => {
  if (!existsSync(sanityBin)) return true;
  try {
    const content = readFileSync(sanityBin, "utf8");
    if (content.includes("/node_modules/.pnpm/")) return true;
    return !content.includes(localTarget);
  } catch {
    return true;
  }
};

if (isBroken()) {
  mkdirSync(binDir, { recursive: true });
  writeFileSync(sanityBin, script, "utf8");
  chmodSync(sanityBin, 0o755);
  console.log("Repaired node_modules/.bin/sanity");
}
