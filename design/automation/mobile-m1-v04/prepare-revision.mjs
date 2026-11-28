import fs from 'node:fs';
import path from 'node:path';
const base='C:/Users/Nana Kwadwo/Documents/DumpiiT';
const before=JSON.parse(JSON.parse(fs.readFileSync('design/automation/mobile-m1-v04/inspect-before-results.json','utf8'))[1].content[0].text);
const registry=JSON.parse(fs.readFileSync('design/automation/mobile-m1-v03/screen-ids.json','utf8').replaceAll('mobile-M1-v0.3','mobile-M1-v0.4'));
const nodes=new Map();
function walk(n){nodes.set(n.id,n);for(const c of n.children??[])walk(c)}
before.pages.forEach(walk);
const edits=new Map();
function set(n,props){if(!n)throw Error('Missing intended node');edits.set(n.id,{...edits.get(n.id),...props})}
function suffix(r,s){return r.children.find(n=>n.name.endsWith('/'+s)||n.name===s)}
const norm=s=>(s??'').replaceAll('’',"'").replaceAll(/\s+/g,' ').trim().toLowerCase();
const banned=["You're ready for your first pickup.",'Start with your email address.','Book a pickup around Spintex.','Waste collection, made simple.',"Book a collection when you're ready.",'Your bookings will appear here.','You can paste the full code.',"We'll send you a verification code.",'Your first collection starts here.','Welcome to DumpIt','Enter the 6-digit code sent to'].map(norm);
const removed=[];
for(const p of before.pages.filter(p=>[322,440,623,1220].includes(p.id))){
 function clean(n){
  if(n.type==='TEXT'&&(banned.some(t=>norm(n.characters).includes(t))||norm(n.characters)==='dumpit')){
   set(n,{characters:'',visible:false});removed.push({id:n.id,name:n.name,text:n.characters});
  }
  for(const c of n.children??[])clean(c);
 }clean(p);
}
for(const s of registry.screens){
 const r=nodes.get(s.root),compact=s.compact,large=s.group==='large';
 if(s.number==='01')continue;
 if(s.number==='02'){
  set(suffix(r,'Heading'),{characters:'Welcome',visible:true,height:compact?36:40,y:compact?72:80});
  const art=compact?198:306;set(suffix(r,'Illustration'),{x:(s.w-art)/2,y:compact?164:184,width:art,height:art});
  set(suffix(r,'Get started'),{y:compact?400:552});set(suffix(r,'Customer sign in'),{y:compact?464:616});set(suffix(r,'Driver entry'),{y:compact?528:680});
 }
 if(s.number==='03'){
  const field=suffix(r,'Email field'),fy=large?244:204,bottom=fy+field.height;
  set(field,{y:fy});
  const error=suffix(r,'Inline error'),icon=suffix(r,'Error icon');
  if(error)set(error,{y:bottom+20});if(icon)set(icon,{y:bottom+18});
  const cy=error?bottom+20+error.height+28:bottom+40;
  set(suffix(r,'Send code'),{y:cy});set(suffix(r,'Customer sign in'),{y:cy+(large?88:76)});
 }
 if(s.number==='04'){
  set(suffix(r,'Heading'),{characters:'Verify your email'});
  const email=suffix(r,'Email');if(email){set(email,{characters:'',visible:false});removed.push({id:email.id,name:email.name,text:email.characters,reason:'standalone verification fixture; entered field values retained'});}
  set(suffix(r,'Code label'),{y:204});set(suffix(r,'Verification code'),{y:236});
  const feedback=r.children.find(n=>/\/(Inline error|Feedback [0-9]+)$/.test(n.name)&&n.characters&&!edits.get(n.id)?.characters?.includes('Welcome')&&edits.get(n.id)?.visible!==false);
  if(feedback)set(feedback,{y:312});const icon=suffix(r,'Error icon');if(icon)set(icon,{y:310});
  const cy=feedback?312+feedback.height+28:332;
  set(suffix(r,'Verify'),{y:cy});set(suffix(r,'Paste code'),{y:cy+64});set(suffix(r,'Resend code'),{y:cy+64});
  set(suffix(r,'Change email'),{x:(s.w-160)/2,y:cy+128});
 }
 if(s.number==='06'){
  set(suffix(r,'Illustration'),{y:compact?172:large?248:212});
  set(suffix(r,'Empty title'),{y:compact?366:large?450:486});
  set(suffix(r,'Book first pickup'),{y:compact?420:large?520:548});
 }
}
const commands=[];
for(const [id,props] of edits)commands.push({command:'node.set',params:{ids:[id],props}});
commands.push({command:'node.create',as:'officialLogo',params:{type:'component',parent:322,name:'M1/Brand/Official dumpiit logo',x:1180,y:680,width:342,height:114,props:{fill:'none',clip:true,description:'Owner-approved supplied dumpiit logo: upright white lettering with green dustbin forming u. Preserve supplied proportions and colours. Full mobile logo on Splash only; approval is for logo direction, not M1 screens.'},select:false}});
commands.push({command:'image.place',as:'officialLogoImage',params:{path:base+'/design/assets/dumpiit-official-logo-source.png',parent:{$ref:'officialLogo'},x:0,y:0,width:342,height:114,name:'Official logo · supplied artwork',mode:'fit'}});
commands.push({command:'node.set',params:{ids:[{$ref:'officialLogoImage'}],props:{constraints:{horizontal:'scale',vertical:'scale'}}}});
for(const s of registry.screens.filter(s=>s.number==='01')){
 const alias='logo-'+s.root;
 commands.push({command:'instance.create',as:alias,params:{component:{$ref:'officialLogo'},parent:s.root,x:s.g,y:s.compact?220:300}});
 commands.push({command:'node.set',params:{ids:[{$ref:alias}],props:{name:'Official dumpiit logo',width:s.c,height:s.c/3,pluginData:{'dumpit.imageDescription':'Official dumpiit wordmark: white upright letters; green dustbin forms the u. Decorative Splash branding.','dumpit.approval':'Logo direction approved. M1 visual approval pending.'}}}});
}
fs.writeFileSync('design/automation/mobile-m1-v04/revision-request.json',JSON.stringify({name:'batch',arguments:{document:3,label:'M1 official logo and essential copy cleanup',commands}},null,2));
fs.writeFileSync('design/automation/mobile-m1-v04/change-log.json',JSON.stringify({removed,edits:[...edits].map(([id,props])=>({id,name:nodes.get(id).name,props})),newCommands:commands.slice(edits.size)},null,2));
fs.writeFileSync('design/automation/mobile-m1-v04/screen-ids.json',JSON.stringify(registry,null,2));
const exports=JSON.parse(fs.readFileSync('design/automation/mobile-m1-v03/export-request.json','utf8').replaceAll('mobile-M1-v0.3','mobile-M1-v0.4'));
for(const r of exports)fs.mkdirSync(path.dirname(r.arguments.path),{recursive:true});
fs.writeFileSync('design/automation/mobile-m1-v04/export-request.json',JSON.stringify(exports,null,2));
console.log(JSON.stringify({editedLayers:edits.size,removedCopyLayers:removed.length,newNativeLogoInstances:3,exportCount:exports.length}));
