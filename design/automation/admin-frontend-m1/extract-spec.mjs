import fs from 'node:fs';
import { readNative, sha } from '../admin-acceptance/archive.mjs';
const file = 'design/DumpIt-Admin-B01-A01-06-v0.2.figcraft';
const doc = readNative(file);
fs.writeFileSync('design/automation/admin-frontend-m1/source-summary.json', JSON.stringify({sha256:sha(fs.readFileSync(file)),keys:Object.keys(doc)},null,2));
console.log(Object.keys(doc));
