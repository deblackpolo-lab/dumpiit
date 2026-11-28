import fs from 'node:fs';import{d,dir,cs,set,txt,on,addOn,a,e,when,nav,old,transform,variable,bind,write,walk,byName}from './common.mjs';
import {fixture} from '../mobile-m3-31-36/model.mjs';
const ar=JSON.parse(fs.readFileSync(dir+'home-entry-aliases.json')),resolved=JSON.parse(fs.readFileSync(dir+'home-resolved-final.json'));
const rid=x=>resolved[x]?.id??x,home=Object.fromEntries(Object.entries(ar.h).map(([k,v])=>[k,{...v,root:rid(v.root),body:rid(v.body),viewport:rid(v.viewport),actions:Object.fromEntries(Object.entries(v.actions).map(([k,v])=>[k,rid(v)]))}]));
const entry=Object.fromEntries(Object.entries(ar.entry).map(([k,v])=>[k,{...v,root:rid(v.root),body:rid(v.body),viewport:rid(v.viewport),back:rid(v.back),...Object.fromEntries(['code','verify','paste','resend'].filter(k=>v[k]).map(k=>[k,rid(v[k])]))}]));
variable('rHomeLocation','Home · Spintex / Baatsona');
const binScope='!m9Business && m2Location == 1';
const planScope='m7HasPlan && ((!m9Business && m2Location == 1 && m7Location == "Home · Spintex / Baatsona\\n22 Baatsona Road") || (m9Business && m2Location == 2 && m7Location == "Shop · Spintex / Baatsona\\nMensah Stores · 8 Market Lane"))';
const route=[when('auditFreshAccount && !m3HasConfirmedBooking && !m7HasPlan && !m7HasBins',[nav(572)],[when(`(${planScope}) && (m7RenewState == 5 || m7RenewState == 6)`,[nav(home['payment-normal'].root)],[when(`(${binScope}) && m7HasBins && m7NoFutureBooking && m7BinStage != 3`,[nav(home['noUpcomingReturn-normal'].root)],[when(`(${binScope}) && m7HasBins && (m7BinStage == 0 || m7BinStage == 7 || m7BinStage == 8)`,[nav(home['washing-normal'].root)],[when(`(${binScope}) && m7HasBins && (m7BinStage == 1 || m7BinStage == 4 || m7BinStage == 5 || m7BinStage == 6)`,[nav(home['return-normal'].root)],[when(`(${binScope}) && m7HasBins && m7BinStage == 2`,[nav(home['temporary-normal'].root)],[when(planScope,[nav(home['plan-normal'].root)],[when('m3HasConfirmedBooking && bkLocation == m2Location',[nav(12587)],[nav(home['none-normal'].root)])])])])])])])])];
for(const s of Object.values(home)){
 for(const n of walk(s.root))if(n.type==='text'&&['Home','Bookings','Plans','Account'].includes(n.characters)&&n.parent!==s.root)set(n.id,{textAlign:'center'});
 const loc=walk(s.body).find(n=>n.characters==='Home · Spintex / Baatsona');if(loc)bind(loc.id,'characters','rHomeLocation');
 // Existing root actions are native AST; replace the next-date portion with parser-safe expressions.
 on(s.root,[when('m9Business && m2Location == 2',[a('rHomeLocation','Shop · Spintex / Baatsona')],[a('rHomeLocation','Home · Spintex / Baatsona')]),when('!m7VisitDone1',[e('rHomeNextDate','m7Visit1')],[when('!m7VisitDone2',[e('rHomeNextDate','m7Visit2')],[when('!m7VisitDone3',[e('rHomeNextDate','m7Visit3')],[e('rHomeNextDate','m7Visit4')])])])],{type:'afterDelay',ms:1});
 if(s.kind==='plan')set(s.actions['View plan'],{visible:false});
 if(s.kind==='washing')on(s.actions['View washing'],[...old(s.actions['View washing']).slice(0,-1),a('m8WashFrom',6),nav(14990)]);
}
// Apply the scoped Home route to the existing live navigation and the review scenario launcher.
for(const n of Object.values(d.nodes))if(n.interactions?.some(i=>i.trigger.type==='onClick')&&((/Tab Home$/i.test(n.name)||[29844,8973].includes(n.id))||(n.parent===rid(ar.launcher.body)))){
 let acts=old(n.id);const hasHome=JSON.stringify(acts).includes('"dest":43217')||JSON.stringify(acts).includes('"dest":572')||/Tab Home$/i.test(n.name)||[29844,8973].includes(n.id);
 if(hasHome){if(n.parent===rid(ar.launcher.body)){const firstRoute=acts.findIndex(x=>JSON.stringify(x).includes('"dest":43217'));if(firstRoute>=0)acts=acts.slice(0,firstRoute);if(n.name==='noUpcomingReturn')acts=[a('auditFreshAccount',false),a('m3HasConfirmedBooking',false),a('m9Business',false),a('m2Location',1),...Object.entries(fixture({PlanState:6,BinStage:1})).filter(([k])=>byName['m7'+k]).map(([k,v])=>a('m7'+k,v)),a('m7NoFutureBooking',true)];on(n.id,[...acts,...route]);}else on(n.id,route);}
}
for(const[id,condition]of [[21534,'m7PlanFrom == 6'],[21748,'m7ReturnFrom == 6'],[21699,'m7DetailFrom == 6'],[21605,'m7RenewFrom == 6'],[15001,'m8WashFrom == 6'],[15009,'m8WashFrom == 6']])on(id,[when(condition,route,old(id))]);
// Parent Back owns the bin-detail action; remove the accidental duplicate on its decorative icon.
on(21700,[]);
for(const size of ['large','compact-large']){
 for(const state of ['empty','resent']){const s=entry['04-'+state+'-'+size];on(s.verify,[]);set(s.verify,{fill:'#242424',pluginData:{'a11y.disabled':'true','a11y.label':'Verify email; enter six-digit code first'}});for(const t of walk(s.verify))if(t.type==='text')set(t.id,{fill:'#B9B9B9'});runDigits(s.code,'––––––');}
 const wrong=entry['04-wrong-'+size],expired=entry['04-expired-'+size];runDigits(wrong.code,'482610');on(wrong.verify,[nav(wrong.root)]);on(expired.verify,[nav(expired.root)]);
 const welcome=entry['02-'+size],art=walk(welcome.body).find(n=>n.name==='Unbranded illustration');if(art)set(art.id,{width:260,height:260});
}
function runDigits(id,str){cs.push({command:'instance.setProperties',params:{ids:[id],properties:Object.fromEntries([...str].map((x,i)=>['Digit'+(i+1),x]))}})}
fs.writeFileSync(dir+'resolved-screens.json',JSON.stringify({home,entry,route,launcher:rid(ar.launcher.root),entryReview:rid(ar.reviewEntry.root)},null,2));write('refine');
