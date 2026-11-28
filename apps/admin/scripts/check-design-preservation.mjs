import fs from "node:fs";
import crypto from "node:crypto";
const baseline = JSON.parse(
  fs.readFileSync(
    "design/automation/admin-remediation-v02/preservation-before.json",
    "utf8",
  ),
);
const originals = baseline.filter(
  (row) =>
    /^design\/(?:assets\/|references\/|exports\/)/.test(row.path) ||
    (row.path.startsWith("design/") && row.path.endsWith(".figcraft")),
);
const changed = [];
for (const row of originals) {
  if (!fs.existsSync(row.path)) {
    changed.push({ path: row.path, reason: "Missing" });
    continue;
  }
  const bytes = fs.readFileSync(row.path);
  const hash = crypto.createHash("sha256").update(bytes).digest("hex");
  if (bytes.length !== row.bytes || hash !== row.sha256)
    changed.push({ path: row.path, reason: "Hash differs" });
}
const result = {
  checked: originals.length,
  changed,
  time: new Date().toISOString(),
  scope:
    "Original native documents, references, assets and exports from the preserved baseline; new frontend evidence is separate.",
};
fs.mkdirSync("docs/evidence/admin-frontend-m11", { recursive: true });
fs.writeFileSync(
  "docs/evidence/admin-frontend-m11/preservation.json",
  JSON.stringify(result, null, 2),
);
console.log(JSON.stringify(result));
if (changed.length) process.exitCode = 1;
