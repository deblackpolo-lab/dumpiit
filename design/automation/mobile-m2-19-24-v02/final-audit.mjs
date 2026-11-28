import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';

const base='design/automation/mobile-m2-19-24-v02/';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const walk=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name)]);
const native=read(base+'native-inspection.json');
const registry=read(base+'screen-ids.json');
const results=read(base+'finalize-results.json');
const parseResult=x=>JSON.parse(x.content.filter(c=>c.type==='text').map(c=>c.text).join(''));
const finalInspection=parseResult(results.at(-1));
const originals=read(base+'preservation-before.json').map(x=>({path:x.path,unchanged:fs.existsSync(x.path)&&crypto.createHash('sha256').update(fs.readFileSync(x.path)).digest('hex')===x.sha256}));
const previews=walk('design/exports/mobile-M2-19-24-v0.2').filter(p=>p.endsWith('.png')).map(p=>{
  const d=fs.readFileSync(p);
  return {path:p.replaceAll('\\','/'),bytes:d.length,png:d.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),width:d.readUInt32BE(16),height:d.readUInt32BE(20)};
});
const csvRows=p=>fs.readFileSync(p,'utf8').trim().split(/\r?\n/).slice(1).map(l=>l.split('","').map(s=>s.replace(/^"|"$/g,'')));
const mainRows=csvRows('design/mobile-design-register.csv');
const roleCounts=Object.fromEntries(['Shared','Customer','Driver'].map(role=>[role,mainRows.filter(r=>r[3]===role).length]));
const sheetFamilies=csvRows('design/mobile-sheet-register.csv').length;
const numericLeaves=(o,p='',a={})=>{for(const [k,v] of Object.entries(o)){const q=p?`${p}.${k}`:k;if(typeof v==='number')a[q]=v;else if(v&&typeof v==='object')numericLeaves(v,q,a);}return a;};
const sampleValuesUnchanged=JSON.stringify(numericLeaves(read(base+'mock-config.json')))===JSON.stringify(numericLeaves(read('design/automation/mobile-m2-19-24/mock-config.json')));
const descendants=id=>{const n=native.nodes[id];return n?[n,...(n.children??[]).flatMap(descendants)]:[];};
const regions=['main','compact','large'].map(group=>{
  const screen=group==='main'?registry.main['20']:registry.screens.find(s=>s.number==='20'&&s.group===group);
  const viewport=native.nodes[screen.viewport],body=native.nodes[screen.body];
  const footer=descendants(screen.root).find(n=>n.name==='Contained subtotal');
  // Native node names vary across inherited summary instances; use the measured summary origin.
  const summary=footer??descendants(screen.root).filter(n=>n.parent===screen.root&&n.name?.includes('Amount due')).at(0);
  return {group,root:screen.root,viewport:screen.viewport,body:screen.body,scroll:viewport.overflow,viewportTop:viewport.transform?.[5]??0,viewportHeight:viewport.height,bodyHeight:body.height,bottomPadding:body.layout?.padding?.[2],summaryNode:summary?.id,summaryTop:summary?.transform?.[5]};
});
const mediaGreenStrokes=descendants(registry.main['19'].root).filter(n=>n.visible!==false&&(n.strokes??[]).some(s=>s.visible!==false&&s.color?.g>.5&&s.color.g>s.color.r*1.4&&s.color.g>s.color.b*1.15)).map(n=>n.id);
const currentReview=fs.readFileSync('design/M2-19-24-review.md','utf8').split('## Preserved v0.1 review')[0];
const links=[...currentReview.matchAll(/\]\(([^)]+)\)/g)].map(m=>m[1].replace(/^<|>$/g,'')).filter(p=>!p.includes('://')&&!p.startsWith('#'));
const missingReviewLinks=links.filter(p=>!fs.existsSync(path.resolve('design',decodeURI(p.split('#')[0]))));
const report={
  date:'2026-11-17',native:{path:finalInspection.path,bytes:fs.statSync(finalInspection.path).size,reopenedDocumentId:finalInspection.id,dirty:finalInspection.dirty,pages:native.pages.length,nodes:Object.keys(native.nodes).length,images:native.imageIndex.length,variables:native.variables.variables.length},
  finalizedToolCalls:results.length,toolErrors:results.filter(x=>x.isError).length,originalFileCount:originals.length,allOriginalsUnchanged:originals.every(x=>x.unchanged),originals,
  previewCount:previews.length,allPreviewHeadersValid:previews.every(x=>x.png&&x.width>0&&x.height>0&&x.bytes>1000),previews,
  mainScreenCount:mainRows.length,roleCounts,sheetFamilies,sampleNumericValuesUnchanged:sampleValuesUnchanged,reviewRegions:regions,main19GreenStrokeNodes:mediaGreenStrokes,missingReviewLinks,
  connectedPlayback:{success:'B05–B17: quantity change to 62, restore 42, payment handoff/check, DEMO-0042 confirmation/details, Back to populated history, reopen same details',failure:'D01–D03: failed checkout, no confirmation, draft retained',included:'E01–E02: covered collection confirms without payment handoff',scroll:'Compact and enlarged Review top/bottom; return and itemised 20/15/7 above contained 42 action',media:'Sample thumbnail/progress, individual preview/removal, last removal returns to single Skip',evidence:base+'playback/'},
  notPerformed:['Android/iOS product runtime','OS keyboard/picker/camera','platform Dynamic Type','TalkBack/VoiceOver','real payments, uploads, storage or deletion','backend/provider integration'],
  approval:'Owner visual review pending. 25 onward, Driver, Admin and implementation remain held.'
};
fs.writeFileSync(base+'final-audit.json',JSON.stringify(report,null,2));
assert.equal(results.length,103);assert.equal(report.toolErrors,0);assert.equal(report.native.dirty,false);assert.equal(originals.length,47);assert(report.allOriginalsUnchanged);assert.equal(previews.length,98);assert(report.allPreviewHeadersValid);assert.equal(mainRows.length,60);assert.deepEqual(roleCounts,{Shared:7,Customer:38,Driver:15});assert.equal(sheetFamilies,22);assert(sampleValuesUnchanged);assert.equal(mediaGreenStrokes.length,0);assert.equal(missingReviewLinks.length,0);
for(const x of regions){assert.equal(x.scroll,'vertical');assert.equal(x.bottomPadding,32);assert.equal(x.summaryTop-x.viewportTop-x.viewportHeight,14);}
console.log(JSON.stringify({native:report.native,toolCalls:results.length,originals:originals.length,allOriginalsUnchanged:report.allOriginalsUnchanged,PNGs:previews.length,register:roleCounts,sheetFamilies,reviewLinks:links.length,reviewRegions:regions},null,2));
