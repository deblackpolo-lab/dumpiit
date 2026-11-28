import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import path from 'node:path';
const base=new URL('./',import.meta.url);const data=JSON.parse(await readFile(new URL('screen-ids.json',base),'utf8'));const aliases=JSON.parse(await readFile(new URL('screen-aliases.json',base),'utf8'));const recipe=JSON.parse(await readFile(new URL('screens-request.json',base),'utf8'));const results=JSON.parse(JSON.parse(await readFile(new URL('screens-results.json',base),'utf8'))[0].content[0].text);const prior=JSON.parse(await readFile(new URL('review-results.json',base),'utf8'));
const values={};recipe.arguments.commands.forEach((c,i)=>{if(c.as)values[c.as]=results[i].id;});const commands=[];const cmd=(command,params,as)=>commands.push({command,params,...(as?{as}:{})});const set=(id,props)=>cmd('node.set',{ids:[id],props});
const exportRoot='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M1-v0.2';
for(const s of [...data.mains,...Object.values(data.variants),...data.compact,...data.large]){if(!s.exportPath)continue;const rel=path.relative(exportRoot,s.exportPath);const dest=path.join(exportRoot,'review-pass-1',rel);await mkdir(path.dirname(dest),{recursive:true});await copyFile(s.exportPath,dest);}
await copyFile('C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M1-v0.2.figcraft','C:/Users/Nana Kwadwo/Documents/DumpiiT/design/checkpoints/2026-11-16-mobile-M1-first-render.figcraft');
// 1. Restore unscaled source geometry of every alert icon; reflow copy with an 8-point gap.
for(const [name,a]of Object.entries(aliases.names)){
 if(!name.endsWith('/Error icon'))continue;
 const create=recipe.arguments.commands.find(c=>c.as===a&&c.command==='instance.create');
 set(values[a],{width:24,height:24,x:create.params.x,y:create.params.y-2});
 const prefix=name.slice(0,-'/Error icon'.length);const copy=data.nameToId[prefix+'/Inline error'];if(copy)set(copy,{x:56,width:310});
}
// 2. Preserve submitted values in code-error scenes. Verification remains disabled
// until an edit or a new code; the existing input/paste links lead to the corrected state.
for(const [key,digits]of [['codeWrong','120456'],['codeExpired','123456']])cmd('instance.setProperties',{ids:[data.variants[key].actions.code],properties:Object.fromEntries([...digits].map((v,i)=>['Digit'+(i+1),v]))});
set(data.nameToId[aliases.variants.codeWrong.root+'/Inline error'],{characters:"That code doesn't match. Edit the code\nor request a new one."});
set(data.nameToId[aliases.variants.codeExpired.root+'/Inline error'],{characters:'This code has expired.\nRequest a new code to continue.'});
// 3. Compact, centred artwork-unavailable success, without modifying illustrated success.
const fallback=aliases.variants.fallback.root;set(data.nameToId[fallback+'/Success check'],{x:175,y:322});set(data.nameToId[fallback+'/Heading'],{y:404});set(data.nameToId[fallback+'/Welcome'],{y:456});set(data.variants.fallback.actions.home,{y:572});
// 4. Enlarge actual instance descendants, rather than merely their outer frames.
const compactDoc=JSON.parse(prior[32].content[0].text);const page=compactDoc.pages.find(p=>p.id===data.pages.compact);const byId=new Map();function walk(n){byId.set(n.id,n);for(const ch of n.children||[])walk(ch);}walk(page);
function descendants(n){return [n,...(n.children||[]).flatMap(descendants)];}
const reg=data.large[0];const rawReg=aliases.large[0].root;const regTree=byId.get(reg.root);const regAll=descendants(regTree);
const field=byId.get(reg.actions.email);const fieldAll=descendants(field);const label=fieldAll.find(n=>n.name.endsWith('/Label'));const value=fieldAll.find(n=>n.name.endsWith('/Value'));const input=fieldAll.find(n=>n.name.endsWith('/Input'));
set(label.id,{fontSize:18,lineHeight:26});set(value.id,{fontSize:20,lineHeight:28});set(input.id,{height:64});set(field.id,{height:98});
const intro=regAll.find(n=>n.characters==='Start with your email address.');set(intro.id,{fontSize:20,lineHeight:30,y:238});
const hint=regAll.find(n=>n.characters==="We'll send you a verification code.");set(hint.id,{fontSize:20,lineHeight:30,y:436});
set(reg.actions.continue,{y:520,height:64});const btnText=descendants(byId.get(reg.actions.continue)).find(n=>n.type==='TEXT');set(btnText.id,{fontSize:20,lineHeight:28});
set(reg.actions.signin,{y:608,height:48});const signText=descendants(byId.get(reg.actions.signin)).find(n=>n.type==='TEXT');set(signText.id,{fontSize:18,lineHeight:26});
set(reg.root,{pluginData:{'dumpit.textScale':'Body, field value and actions 125%; field label approximately 129%. Reflowed static layout; OS Dynamic Type and keyboard not tested.'}});
const home=data.large[1];const homeTree=byId.get(home.root);const homeAll=descendants(homeTree);const homeAction=descendants(byId.get(home.actions.book)).find(n=>n.type==='TEXT');set(homeAction.id,{fontSize:20,lineHeight:28});
for(const n of homeAll.filter(n=>n.type==='TEXT'&&['Home','Bookings','Plans','Account'].includes(n.characters)))set(n.id,{fontSize:15,lineHeight:22});
set(homeAll.find(n=>n.characters==='Welcome to\nDumpIt').id,{fontSize:32,lineHeight:42});set(homeAll.find(n=>n.characters==='No pickups yet').id,{fontSize:28,lineHeight:38});set(home.root,{pluginData:{'dumpit.textScale':'Body/actions/tab labels 125% with explicit reflow; static layout, not a runtime text-scaling test.'}});
// 5. Put an exact source-image foreground slice over the editable falling bag.
// This is FigCraft clipping of the existing asset, not a new altered bitmap.
const drop=data.variants.drop;cmd('node.create',{type:'frame',name:'05 / bin front-rim occlusion',parent:drop.root,x:24+140,y:172+174,width:170,height:168,props:{fill:'none',clip:true},select:false},'rimMask');
cmd('image.place',{path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/assets/dumpit-verification-character-v2.png',parent:{$ref:'rimMask'},x:-140,y:-174,width:342,height:342,mode:'fit',name:'Exact foreground rim and bin body'});
await writeFile(new URL('refine-request.json',base),JSON.stringify({name:'batch',arguments:{document:2,label:'M1 five bounded visual corrections',commands}},null,2));
const final=JSON.parse(await readFile(new URL('review-requests.json',base),'utf8')).filter(r=>r.name!=='batch');await writeFile(new URL('confirmation-requests.json',base),JSON.stringify(final,null,2));console.log(`Prepared ${commands.length} corrections for the five material findings.`);
