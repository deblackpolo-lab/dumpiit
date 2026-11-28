import fs from 'node:fs';
import crypto from 'node:crypto';
const dir='design/automation/mobile-m1-v03/';
const old=JSON.parse(fs.readFileSync(dir+'v0.2-native-inspection.json'));
const now=JSON.parse(fs.readFileSync(dir+'v0.3-native-inspection.json'));
const registry=JSON.parse(fs.readFileSync(dir+'screen-ids.json'));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function descendants(doc,id){return [id,...(doc.nodes[id]?.children??[]).flatMap(i=>descendants(doc,i))]}
function visible(n){return n.visible!==false&&(!n.parent||visible(now.nodes[n.parent]))}
const active=registry.screens.flatMap(s=>descendants(now,s.root));
active.push(...descendants(now,1214));
const splash=new Set([441,624,1221].flatMap(id=>descendants(now,id)));
const visibleBrand=active.map(id=>now.nodes[id]).filter(n=>visible(n)&&/dumpit/i.test(n.characters??''));
const unexpectedBrand=visibleBrand.filter(n=>!splash.has(n.id));
const newImage=now.nodes[437].fills.find(f=>f.type==='image').image;
const activeImageNodes=[...new Set(active)].map(id=>now.nodes[id]).filter(n=>visible(n)&&n.fills?.some(f=>f.type==='image'));
const wrongImages=activeImageNodes.filter(n=>n.fills.some(f=>f.type==='image'&&f.image!==newImage));
const changed=Object.keys(now.nodes).filter(id=>!same(old.nodes[id],now.nodes[id])).map(Number);
const allowed=new Set([322,440,623,1220].flatMap(id=>descendants(now,id)));
const unchangedSubtree=id=>descendants(old,id).every(i=>same(old.nodes[i],now.nodes[i]));
const paths=JSON.parse(fs.readFileSync(dir+'preservation-before.json','utf8').replace(/^\uFEFF/,''));
const fileHash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex').toUpperCase();
const modifiedPreservedFiles=paths.filter(x=>fileHash(x.Path)!==x.Hash);
const controls=registry.screens.filter(s=>s.number==='06').flatMap(s=>(now.nodes[s.root].children??[]).map(id=>now.nodes[id]).filter(n=>/Notifications|Tab |Native tab bar|Tab divider|Selected tab|Gesture/.test(n.name)));
const report={
 native:{oldNodes:Object.keys(old.nodes).length,newNodes:Object.keys(now.nodes).length,styles:now.styles.length,pages:now.pages.length,embeddedImages:now.imageIndex.length},
 splashSubtreesUnchanged:[441,624,1221].every(unchangedSubtree),
 splashPngUnchanged:fileHash('design/exports/mobile-M1-v0.2/01-sh-01.png')===fileHash('design/exports/mobile-M1-v0.3/01-sh-01.png'),
 historicalPageUnchanged:unchangedSubtree(1),
 stylesUnchanged:same(old.styles,now.styles),
 interactionsUnchanged:Object.keys(old.nodes).every(id=>same(old.nodes[id].interactions,now.nodes[id]?.interactions)),
 homeNavigationAndNotificationNodesUnchanged:controls.every(n=>same(old.nodes[n.id],n)),
 allChangesWithinM1:changed.every(id=>allowed.has(id)),
 changedNodeCount:changed.length,
 visibleBrandNodes:visibleBrand.map(n=>({id:n.id,text:n.characters})),unexpectedBrand,
 activeImageNodes:activeImageNodes.length,unbrandedImageHash:newImage,wrongImages:wrongImages.map(n=>n.id),
 preservedFilesChecked:paths.length,modifiedPreservedFiles,
 priorNativePreserved:fileHash('design/DumpIt-mobile-M1-v0.2.figcraft')===fileHash('design/checkpoints/2026-11-16-before-branding-correction/DumpIt-mobile-M1-v0.2.figcraft'),
 newScreens: Object.keys(now.nodes).filter(id=>!old.nodes[id]),
 limitations:['Static prototype and native artifact inspection only. No browser, mobile runtime, screen reader, keyboard, OS permission or real provider tests.','Existing prototype links compared, not replayed in this branding-only revision.','Owner visual approval is pending; 07 onward, Driver and Admin remain held.']
};
fs.writeFileSync(dir+'preservation-and-branding-audit.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
if(unexpectedBrand.length||wrongImages.length||modifiedPreservedFiles.length||!report.splashSubtreesUnchanged||!report.stylesUnchanged||!report.interactionsUnchanged||!report.homeNavigationAndNotificationNodesUnchanged||!report.allChangesWithinM1||!report.priorNativePreserved)process.exitCode=1;
