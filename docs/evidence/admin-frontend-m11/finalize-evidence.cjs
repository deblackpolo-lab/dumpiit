// Rebuild this milestone's evidence indexes from the saved test/capture files.
// Visual inspection and command outcomes are human-readable observations below.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '../../..');
const read = (name) => JSON.parse(fs.readFileSync(path.join(__dirname, name), 'utf8'));
const write = (name, value) => fs.writeFileSync(path.join(__dirname, name), JSON.stringify(value, null, 2) + '\n');
const hash = (data) => crypto.createHash('sha256').update(data).digest('hex');
const stats = (name) => ({ file: name, ...read(name).stats });
const selected = new Set([
  ...[50, 51, 52, 53, 54, 55].flatMap((id) => [`A${id}-1024.png`, `A${id}-390.png`]),
  ...[50, 51, 52, 54].map((id) => `A${id}-390-scrolled.png`),
  'A52-accepted55-rejected5-undelivered40.png',
  'A51-pending-issue-keeps20.png',
  'A51-issued4-recorded16-available14.png',
  'A51-returned2-recorded18.png',
  'A51-transfer3-office17-depot3-total20.png',
  'A53-count40-physical38-variance-only.png',
  'A53-accepted-correction-recorded38.png',
  'A53-stale-count-keeps-later39.png',
  'A55-count-linked-no-second-shortage.png',
  'A54-damaged-equipment-retained-custody.png',
  'A54-separate-repair-available.png',
  'A52-uncertain-transfer-no-blind-retry.png',
]);
const previews = fs.readdirSync(__dirname).filter((name) => /^A5[0-5].*\.png$/.test(name)).sort().map((name) => {
  const data = fs.readFileSync(path.join(__dirname, name));
  if (data.subarray(1, 4).toString() !== 'PNG') throw new Error(`Not a PNG: ${name}`);
  return { file: name, bytes: data.length, width: data.readUInt32BE(16), height: data.readUInt32BE(20), sha256: hash(data), selectedForVisualInspection: selected.has(name) };
});
if (previews.length !== 40 || previews.filter((entry) => entry.selectedForVisualInspection).length !== 28) throw new Error('Unexpected preview count');
write('preview-inspection.json', {
  milestone: 'Admin A50–A55', date: '2026-11-27', captured: previews.length,
  selectedOpenedAndInspected: selected.size,
  scope: '12 main desktop/compact, four compact horizontally scrolled tables and 12 selected state previews opened with the local image viewer across the task. The other 12 saved state images have browser assertions but were not independently visually inspected.',
  timing: 'All 40 hashes identify final saved captures. Some desktop main views were first inspected before the final local spacing/disclosure and fuel-copy refinements; compact final views and affected state/count views were inspected after their refinements. This is not a claim that every final hashed image was independently re-opened.',
  observedAndCorrected: [
    'Separated adjacent action/card groups with scoped 16px vertical spacing.',
    'Kept wide inventory tables in focusable horizontal scroll containers; removed sticky last-data-column overlap. Keyboard ArrowRight and last-cell bounds were tested.',
    'Placed retained source notes in operable disclosures instead of repeating expanded ledger rows.',
    'Linked pending requests/counts/incidents from item detail without moving accepted stock.',
    'Removed duplicate editable count capture after its snapshot was saved; final count/conflict cases rerun.',
    'Kept count-linked shortage from holding the same two units again after correction.',
    'Replaced the future screen-number fuel label with the meaningful separate Office fuel boundary.',
  ],
  remaining: 'Purposeful long forms/tables scroll. Broad visual polishing is deferred. No unresolved clipping or displaced-control issue was observed in the selected previews; this is bounded static inspection, not comprehensive accessibility certification.',
  previews,
});
const unit = read('unit-results.json');
const preservation = read('preservation.json');
const artwork = read('artwork-copy-hashes.json');
const sourceFiles = [
  'packages/domain/src/inventory.ts', 'apps/admin/src/pages/Inventory.tsx',
  'apps/admin/src/data/persistence.ts', 'apps/admin/src/test/inventory.test.ts',
  'apps/admin/e2e/inventory.spec.ts',
].map((file) => ({ file, sha256: hash(fs.readFileSync(path.join(root, file))) }));
const buildDir = path.join(root, 'apps/admin/dist/assets');
write('verification-summary.json', {
  milestone: 'Admin A50–A55', date: '2026-11-27', ownerStatus: 'Pending functional review',
  scope: ['A50 Consumable stock', 'A51 Stock item details', 'A52 Stock movement ledger', 'A53 Physical stock count', 'A54 Company equipment/assets', 'A55 Losses/damage'],
  routes: ['/stock', '/stock/:id', '/stock-movements', '/stock-counts', '/assets', '/incidents'],
  commands: {
    typecheck: { command: 'npm run typecheck', result: 'PASS' },
    lint: { command: 'npm run lint', result: 'PASS' },
    build: { command: 'npm run build', result: 'PASS', viteReportedJavaScriptKB: 819.59, viteReportedJavaScriptGzipKB: 213.91, viteReportedCssKB: 20.18, advisory: 'Existing Vite 500kB chunk advisory remains; bundle splitting/profiling is deferred.', files: fs.readdirSync(buildDir).filter((name) => /\.(js|css)$/.test(name)).map((name) => ({ name, bytes: fs.statSync(path.join(buildDir, name)).size })) },
    unit: { file: 'unit-results.json', total: unit.numTotalTests, passed: unit.numPassedTests, failed: unit.numFailedTests, success: unit.success, newInventoryCases: 22, priorCases: 190 },
  },
  installedChrome: {
    executable: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    fullRegression: stats('browser-full-regression-results.json'),
    finalInventory: stats('browser-final-inventory-results.json'),
    finalCapture: stats('browser-final-capture-results.json'),
    finalSavedCountEditorAndStaleConflict: stats('browser-final-count-results.json'),
    interpretation: '132 distinct full-suite cases (116 prior +16 inventory). The final16, capture1 and count2 are focused repeats/refinements, not additional distinct cases. Earlier modules were not rerun after final local inventory UI/copy refinements; affected checks were repeated.',
    initialFailure: 'Initial inventory run15/16: the test selected readonly instead of the existing read-only option. Test selector corrected; all later runs passed. Original initial report/artifacts preserved.',
  },
  persistence: { key: 'dumpiit.admin.synthetic.v1', fromVersion: 8, version: 9, noHydrationWrite: true, validatedLegacyRecoveryAndConfirmedReset: true },
  sourcePreservation: preservation, artworkCopies: artwork,
  previews: { index: 'preview-inspection.json', captured: previews.length, selectedOpenedAndInspected: selected.size },
  policies: { unresolved: ['O1', 'O2', 'O3', 'O4', 'O5', 'O6', 'O7', 'O8'], emphasis: ['O2', 'O7', 'O8'], figcraftHistoricalAcceptance: 'BLOCKED' },
  limits: ['Synthetic browser-local records only', 'No native mobile, OS-keyboard, screen-reader or FigCraft playback claim', 'No real warehouse/physical measurement, accounting compliance, payroll enforcement or backend-authorisation testing', 'No new financial posting or provider integration'],
  stop: 'A55 for owner functional review. A56 onward, broad visual polish, mobile/public, backend/database/providers, real operations and deployment remain held.',
  sourceFiles,
});
console.log(JSON.stringify({ captured: previews.length, visuallySelected: selected.size, unitPassed: unit.numPassedTests, fullBrowser: read('browser-full-regression-results.json').stats.expected, finalInventory: read('browser-final-inventory-results.json').stats.expected, finalCount: read('browser-final-count-results.json').stats.expected, preservationChecked: preservation.checked, changed: preservation.changed.length }));
