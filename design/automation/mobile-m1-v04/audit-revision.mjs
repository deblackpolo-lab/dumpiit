import fs from 'node:fs';
import crypto from 'node:crypto';
const dir='design/automation/mobile-m1-v04/';
const old=JSON.parse(fs.readFileSync(dir+'v0.3-native-inspection.json'));
const now=JSON.parse(fs.readFileSync(dir+'v0.4-native-inspection.json'));
const reg=JSON.parse(fs.readFileSync(dir+'screen-ids.json'));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const norm=s=>(s??'').replaceAll('’',"'").replaceAll(/\s+/g,' ').trim().toLowerCase();
const phrases=["You're ready for your first pickup.",'Start with your email address.','Book a pickup around Spintex.','Waste collection, made simple.',"Book a collection when you're ready.",'Your bookings will appear here.','You can paste the full code.',"We'll send you a verification code.",'Your first collection starts here.','Welcome to DumpIt','Enter the 6-digit code sent to'].map(norm);
function descendants(d,id){return [id,...(d.nodes[id]?.children??[]).flatMap(i=>descendants(d,i))]}
function visible(n){return n.visible!==false&&(!n.parent||visible(now.nodes[n.parent]))}
const active=[322,440,623,1220].flatMap(id=>descendants(now,id));
const activeNodes=[...new Set(active)].map(id=>now.nodes[id]);
const banned=activeNodes.filter(n=>n.type==='text'&&phrases.some(p=>norm(n.characters).includes(p)));
const bannedComponentProps=activeNodes.filter(n=>Object.values(n.props??{}).some(v=>typeof v==='string'&&phrases.some(p=>norm(v).includes(p))));
function inEmailField(n){return [411,415,419].includes(n.id)||[411,415,419].includes(n.component)||(n.parent&&inEmailField(now.nodes[n.parent]))}
const sampleEmailNodes=activeNodes.filter(n=>(n.characters??'').includes('ama@example.com'));
const invalidSampleEmails=sampleEmailNodes.filter(n=>!inEmailField(n));
const splash=new Set([441,624,1221].flatMap(id=>descendants(now,id)));
const logoInstances=activeNodes.filter(n=>n.type==='instance'&&n.component===1489);
const wrongLogoUses=logoInstances.filter(n=>!splash.has(n.id));
const interactive=Object.keys(old.nodes).filter(id=>old.nodes[id].interactions?.length);
const unchangedControls=reg.screens.filter(s=>s.number==='06').flatMap(s=>(now.nodes[s.root].children??[]).filter(id=>/Notifications|Tab |Native tab bar|Tab divider|Selected tab|Gesture/.test(now.nodes[id].name)).flatMap(id=>descendants(now,id)));
const files=JSON.parse(fs.readFileSync(dir+'preservation-before.json','utf8').replace(/^\uFEFF/,''));
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex').toUpperCase();
const changedIds=Object.keys(now.nodes).filter(id=>!same(old.nodes[id],now.nodes[id])).map(Number);
const newIds=Object.keys(now.nodes).filter(id=>!old.nodes[id]);
const report={
 native:{nodes:Object.keys(now.nodes).length,styles:now.styles.length,pages:now.pages.length,embeddedImages:now.imageIndex.length},
 priorNativePreserved:hash('design/DumpIt-mobile-M1-v0.3.figcraft')===hash('design/checkpoints/2026-11-16-before-logo-copy-cleanup/DumpIt-mobile-M1-v0.3.figcraft'),
 preservedAssetAndExportFiles:files.length,modifiedPreservedFiles:files.filter(f=>hash(f.Path)!==f.Hash),
 officialLogoSourceByteIdentical:hash('design/assets/dumpiit-official-logo-source.png')===hash('C:/Users/Nana Kwadwo/Downloads/Modern dumpiit bin wordmark.png'),
 logoMaster:1489,logoInstances:logoInstances.map(n=>({id:n.id,parent:n.parent,width:n.width,height:n.height,aspectRatio:n.width/n.height})),wrongLogoUses:wrongLogoUses.map(n=>n.id),
 bannedCopyRemaining:banned.map(n=>({id:n.id,text:n.characters})),bannedComponentProps:bannedComponentProps.map(n=>n.id),
 sampleEmailsRetainedOnlyInEmailFields:invalidSampleEmails.length===0,sampleEmailFieldNodes:sampleEmailNodes.map(n=>n.id),
 oldTextWordmarksCleared:activeNodes.filter(n=>n.type==='text'&&norm(n.characters)==='dumpit').length===0,
 historicalPageUnchanged:descendants(old,1).every(id=>same(old.nodes[id],now.nodes[id])),stylesUnchanged:same(old.styles,now.styles),
 allExistingInteractionsUnchanged:interactive.every(id=>same(old.nodes[id].interactions,now.nodes[id].interactions)),
 homeNavigationAndNotificationsUnchanged:unchangedControls.every(id=>same(old.nodes[id],now.nodes[id])),
 onlyM1Changed:changedIds.every(id=>active.includes(id)),newMainScreens:newIds.filter(id=>now.nodes[id].type==='frame'),
 newNodes:newIds.map(id=>({id:Number(id),type:now.nodes[id].type,name:now.nodes[id].name})),
 inspection:'Six main PNGs, six compact layouts, two enlarged-text layouts and all 18 state/storyboard variants reviewed in actual FigCraft render exports. Empty verification-cell pixels match across base, resending and resent exports.',
 limits:['Static prototype inspection and native document comparison only.','Existing prototype interactions retained, not replayed in this revision. No native runtime, OS keyboard, screen-reader or provider tests.','Logo direction is approved; M1 visual approval is pending. Screen 07 onward, Driver and Admin are held. O1–O8 remain unresolved.']
};
fs.writeFileSync(dir+'preservation-and-copy-audit.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
if(report.modifiedPreservedFiles.length||!report.priorNativePreserved||!report.officialLogoSourceByteIdentical||wrongLogoUses.length||banned.length||bannedComponentProps.length||invalidSampleEmails.length||!report.oldTextWordmarksCleared||!report.historicalPageUnchanged||!report.stylesUnchanged||!report.allExistingInteractionsUnchanged||!report.homeNavigationAndNotificationsUnchanged||!report.onlyM1Changed||report.newMainScreens.length)process.exitCode=1;
