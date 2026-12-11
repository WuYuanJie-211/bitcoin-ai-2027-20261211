import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "By 31 December 2027, under 5% of consumer AI agents will hold their own on-chain Bitcoin wallets; stablecoin rails will settle most API bills instead.";

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

const length = [...entry].length;
if (length < 1 || length > 200) {
  throw new Error(`entry length ${length} outside 1-200 gate`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);

if (readFileSync(outputPath, "utf8") !== entry) {
  throw new Error("read-back mismatch");
}
if ((statSync(outputPath).mode & 0o777) !== 0o644) {
  throw new Error("output mode is not 0644");
}
