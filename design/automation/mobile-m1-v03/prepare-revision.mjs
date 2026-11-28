import fs from 'node:fs';
import path from 'node:path';
const base='C:/Users/Nana Kwadwo/Documents/DumpiiT';
const before=JSON.parse(JSON.parse(fs.readFileSync('design/automation/branding-inspect-results.json','utf8'))[3].content[0].text);
const registry=JSON.parse(fs.readFileSync('design/automation/mobile-m1/screen-ids.json','utf8'));
const nodes=new Map();
function walk(n){nodes.set(n.id,n);for(const c of n.children??[])walk(c)}
before.pages.forEach(walk);
const commands=[],log=[];
function set(n,props){if(!n)throw Error('Missing intended node');commands.push({command:'node.set',params:{ids:[n.id],props}});log.push({id:n.id,name:n.name,before:Object.fromEntries(Object.keys(props).map(k=>[k,n[k]])),after:props});}
function suffix(root,s){return root.children.find(n=>n.name.endsWith('/'+s)||n.name===s)}
function shift(n,dy){set(n,{y:n.y+dy})}
for(const s of registry.screens){
 const r=nodes.get(s.root); if(!r||s.number==='01')continue;
 const compact=s.compact,large=s.group==='large-text'||/enlarged text/.test(r.name);
 for(const n of r.children){
  if(/\/(Small wordmark|Wordmark)$/.test(n.name)){
   if(s.number==='06')set(n,{characters:'Home',name:n.name.replace('Wordmark','Page title'),...(large?{fontSize:32,lineHeight:44,height:44}:{})});
   else set(n,{visible:false});
  }
  if(/\/(Welcome)$/.test(n.name))set(n,{visible:false});
 }
 if(s.number==='02'){
  set(suffix(r,'Heading'),{y:compact?72:80});
  const copy=r.children.find(n=>n.characters==='Book a pickup around Spintex.'); set(copy,{y:compact?160:176});
  set(suffix(r,'Illustration'),{y:compact?208:240});
  set(suffix(r,'Get started'),{y:compact?416:568});
  set(suffix(r,'Customer sign in'),{y:compact?480:632});
  set(suffix(r,'Driver entry'),{y:compact?544:696});
 }
 if(s.number==='03'||s.number==='04'){
  const heading=suffix(r,'Heading'),dy=120-heading.y;
  for(const n of r.children)if(n.y>=heading.y&&n.name!=='System gesture area')shift(n,dy);
 }
 if(s.number==='05'){
  if(r.id===1192){
   set(suffix(r,'Success check'),{y:312});set(suffix(r,'Heading'),{y:376});set(suffix(r,'Open Home'),{y:480});
  }else{
   const art=suffix(r,'Illustration'),dy=(compact?128:160)-art.y;
   for(const name of ['Illustration','Rubbish bag','Success check','Bin foreground']){const n=suffix(r,name);if(n)shift(n,dy)}
   set(suffix(r,'Heading'),{y:compact?410:536});
   const opening=suffix(r,'Opening'),button=suffix(r,'Open Home');
   if(opening)set(opening,{y:compact?526:656});
   if(button)set(button,{y:compact?518:632});
  }
 }
 if(s.number==='06'){
  set(suffix(r,'Heading'),{visible:false});
  set(suffix(r,'Intro'),{y:large?120:112});
  set(suffix(r,'Illustration'),{y:compact?164:large?216:200});
  set(suffix(r,'Empty title'),{y:compact?354:large?418:474});
  set(suffix(r,'Empty explanation'),{y:compact?398:large?470:518});
  set(suffix(r,'Book first pickup'),{y:compact?470:large?600:610});
 }
}
for(const p of before.pages.filter(p=>[440,623,1220].includes(p.id))){
 function copy(n){
  if(n.characters==='Authorised DumpIt staff only')set(n,{characters:'Authorised staff only.'});
  if(n.id===1216)set(n,{characters:'Driver accounts require company authorisation.\nUse the email your company approved.'});
  for(const c of n.children??[])copy(c);
 }copy(p);
}
commands.push({command:'image.replace',params:{ids:[437,1486,1488],path:base+'/design/assets/dumpit-verification-character-unbranded-v1.png'}});
set(nodes.get(436),{description:'Monochrome unbranded character/bin illustration. Owner rule: decorative DumpIt wordmark appears only on Splash. Original branded artwork preserved on disk and in v0.2.'});
set(nodes.get(437),{name:'Unbranded character illustration · derivative v1'});
fs.writeFileSync('design/automation/mobile-m1-v03/revision-request.json',JSON.stringify({name:'batch',arguments:{document:2,label:'M1 owner correction · splash-only branding',commands}},null,2));
fs.writeFileSync('design/automation/mobile-m1-v03/change-log.json',JSON.stringify(log,null,2));
const out=base+'/design/exports/mobile-M1-v0.3';
const exports=[];
for(const s of registry.screens){
 const oldRequest=JSON.parse(fs.readFileSync('design/automation/mobile-m1/confirmation-requests.json','utf8')).find(x=>x.name==='export'&&x.arguments.ids?.includes(s.root));
 if(!oldRequest)throw Error('Missing export path for '+s.root);
 const relative=oldRequest.arguments.path.split(/mobile-M1-v0\.2[\\/]/).at(-1);
 const target=path.posix.join(out,relative.replaceAll('\\','/'));
 fs.mkdirSync(path.dirname(target),{recursive:true});
 exports.push({name:'export',arguments:{ids:[s.root],format:'png',scale:2,path:target}});
 s.exportPath=target;
}
// The already-existing staff entry overlay is included only to verify its corrected copy.
const staff=out+'/states/02-sh-07-authorised-staff-entry.png';
fs.mkdirSync(path.dirname(staff),{recursive:true});
exports.push({name:'export',arguments:{ids:[1214],format:'png',scale:2,path:staff}});
fs.writeFileSync('design/automation/mobile-m1-v03/export-request.json',JSON.stringify(exports,null,2));
fs.writeFileSync('design/automation/mobile-m1-v03/screen-ids.json',JSON.stringify(registry,null,2));
console.log(JSON.stringify({edits:commands.length,screenExports:exports.length,screens:registry.screens.length}));
