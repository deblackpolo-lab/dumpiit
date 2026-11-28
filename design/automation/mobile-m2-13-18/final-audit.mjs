import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const dir='design/automation/mobile-m2-13-18/';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const doc=read(dir+'native-inspection.json'),old=read('design/automation/mobile-m2-v02/native-inspection.json'),registry=read(dir+'screen-ids.json');
const before=read(dir+'preservation-before.json');
const preserved=before.map(q=>({path:q.Path,unchanged:fs.existsSync(q.Path)&&crypto.createHash('sha256').update(fs.readFileSync(q.Path)).digest('hex').toUpperCase()===q.Hash}));
const differences=[];
for(const[id,n]of Object.entries(old.nodes)){
 const m=doc.nodes[id];
 if(JSON.stringify(n)!==JSON.stringify(m))differences.push({id:Number(id),name:n.name,fields:m?[...new Set([...Object.keys(n),...Object.keys(m)])].filter(k=>JSON.stringify(n[k])!==JSON.stringify(m[k])):['missing']});
}
const allowed=new Set([1756,3119,3154,3189,3255,3285,3570,3699,4860]);
const unexpectedOldChanges=differences.filter(q=>!allowed.has(q.id)||q.fields.some(k=>k!=='interactions'));
function subtree(root){let found=[];const visit=id=>{const n=doc.nodes[id];if(!n)return;found.push(n);for(const c of n.children??[])visit(c)};visit(root);return found;}
const phones=[...registry.screens,...registry.sheets];
const branding=[];const inclusion=[];
for(const s of phones){for(const n of subtree(s.root)){if(n.type==='text'&&/dumpi+t/i.test(n.characters??''))branding.push({root:s.root,id:n.id,text:n.characters});}if(s.id==='BK-07'||registry.sheets.includes(s)){inclusion.push({root:s.root,found:subtree(s.root).some(n=>n.characters==='Includes any new rubbish inside the temporary bin when we collect it.')});}}
const destinations=[];function walk(x,owner){if(!x||typeof x!=='object')return;if(['navigate','openOverlay'].includes(x.type))destinations.push({owner,dest:x.dest,valid:!!doc.nodes[x.dest]});for(const v of Object.values(x))walk(v,owner);}
for(const n of Object.values(doc.nodes))walk(n.interactions,n.id);
const newPrimaries=Object.values(doc.nodes).filter(n=>n.plugin_data?.['dumpit.primary']==='true'&&Number(n.plugin_data?.['dumpit.number'])>=13).map(n=>({id:n.id,number:n.plugin_data['dumpit.number'],canonical:n.plugin_data['dumpit.canonicalId']}));
const exportPaths=[...phones.map(s=>s.exportPath),'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M2-13-18-v0.1/M2-13-18-six-screen-overview.png','C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M2-13-18-v0.1/M2-compact-overview.png','C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M2-13-18-v0.1/M2-large-overview.png','C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M2-13-18-v0.1/19-review-boundary.png'];
const exports=exportPaths.map(p=>({path:p,bytes:fs.existsSync(p)?fs.statSync(p).size:0}));
const latestResults=read(dir+'copy-dedup-results.json');
const reopened=JSON.parse(latestResults[2].content[0].text).document;
const inspection=JSON.parse(latestResults[3].content[0].text);
const graphAudit={allPreexistingFilesUnchanged:preserved.every(q=>q.unchanged),preserved,allowedFrame12LinkChanges:differences,unexpectedOldChanges,allOldNodesPresent:Object.keys(old.nodes).every(id=>doc.nodes[id]),newPrimaries,phoneBrandingMatches:branding,temporaryInclusion:inclusion,destinationsChecked:destinations.length,missingDestinations:destinations.filter(q=>!q.valid),exports,allRequiredExportsExist:exports.every(q=>q.bytes>100),uniqueRequiredExportPaths:new Set(exportPaths).size===exportPaths.length};
const out={date:'2026-11-17',stage:'Prototype, pending owner visual review',native:{path:reopened.path??'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-13-18-v0.1.figcraft',bytes:fs.statSync('design/DumpIt-mobile-M2-13-18-v0.1.figcraft').size,reopenedDocument:reopened.id,reopenedDirty:reopened.dirty,inspectedDirty:inspection.dirty,pages:doc.pages.length,nodes:Object.keys(doc.nodes).length,images:doc.imageIndex.length},counts:{main:registry.screens.filter(q=>q.group==='main').length,state:registry.screens.filter(q=>q.group==='state').length,compact:registry.screens.filter(q=>q.group==='compact').length,enlarged:registry.screens.filter(q=>q.group==='large').length,sheets:registry.sheets.length,sheetFamilies:1,overviewCopies:registry.overviews.length,ledgerMain:60,ledgerSheetFamilies:22},graphAudit,review:{disposition:'ship',scope:'Static native design review only; owner visual approval pending',resolved:[{finding:'Mixed-load vehicle scene omitted retained bin context',fix:'Native retained-bin text in live main, five states, compact, enlarged and overview vehicle scenes (nine nodes 8469–8477).'},{finding:'Vehicle recovery feedback repeated in body and footer',fix:'Redundant body feedback hidden consistently across nine live/state/layout/overview nodes; footer recovery preserved.'}],openMaterialFindings:[]},playbackEvidence:path.resolve(dir+'playback-observations.json'),limits:['Not all prototype branches clicked; see playback evidence.','No native-runtime, OS-keyboard or screen-reader test.','O1–O8 unresolved. Mock configuration is proposed and not approved commercial terms.','19 onward, Driver, Admin, implementation and integrations held.']};
fs.writeFileSync(dir+'final-audit.json',JSON.stringify(out,null,2));
const failed=!graphAudit.allPreexistingFilesUnchanged||unexpectedOldChanges.length||!graphAudit.allOldNodesPresent||newPrimaries.length!==6||branding.length||inclusion.some(q=>!q.found)||graphAudit.missingDestinations.length||!graphAudit.allRequiredExportsExist||!graphAudit.uniqueRequiredExportPaths||reopened.dirty||inspection.dirty;
console.log(JSON.stringify({passed:!failed,native:out.native,counts:out.counts,preservedFiles:preserved.length,allowedFrame12LinkChanges:differences.length,unexpectedOldChanges,brandingMatches:branding.length,temporaryInclusionPass:inclusion.every(q=>q.found),exports:exports.length,missingDestinations:graphAudit.missingDestinations.length},null,2));
if(failed)process.exitCode=1;
