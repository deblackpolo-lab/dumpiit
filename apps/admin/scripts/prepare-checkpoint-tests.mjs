// Reproduce isolated browser tests without committing generated copies.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const port = process.argv[2] ?? "5188";
if (!/^\d+$/.test(port) || Number(port) < 1024 || Number(port) > 65535) throw new Error("Use a local port from 1024 to 65535");
const root = fileURLToPath(new URL("../../../", import.meta.url));
const source = path.join(root, "apps/admin/e2e");
const target = path.join(root, "apps/admin/.checkpoint-browser-suite");
const files = fs.readdirSync(source).filter((f) => f.endsWith(".ts")).sort();
fs.mkdirSync(target, { recursive: true });
const extra = fs.readdirSync(target).filter((f) => f.endsWith(".ts") && !files.includes(f));
if (extra.length) throw new Error("Unexpected generated test files; preserve and inspect: " + extra.join(", "));
let replacements = 0;
for (const file of files) {
  const original = fs.readFileSync(path.join(source, file), "utf8");
  replacements += original.split(":5173").length - 1;
  const prepared = original.replaceAll(":5173", ":" + port);
  const destination = path.join(target, file);
  if (fs.existsSync(destination)) {
    if (fs.readFileSync(destination, "utf8") !== prepared) throw new Error("Generated file differs; use a fresh isolated checkout rather than overwrite: " + file);
  } else fs.writeFileSync(destination, prepared, { flag: "wx" });
}
console.log(JSON.stringify({ files: files.length, replacements, port: Number(port) }));
