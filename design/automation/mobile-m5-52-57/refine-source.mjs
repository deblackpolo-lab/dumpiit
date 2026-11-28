import fs from 'node:fs';
const p='design/automation/mobile-m5-52-57/build.mjs';let s=fs.readFileSync(p,'utf8');
const replace=(a,b)=>{if(!s.includes(a))throw Error('Missing source: '+a.slice(0,80));s=s.replace(a,b)};
replace("const b=act(bins,bins.body,label,[a('m6ReportBin',label),close(),nav(main[55].root)]);if(context){const expr=context===1?'m6ReportContext == 1':'m6ReportContext == 2';on(b,[when(expr,[a('m6ReportBin',label),close(),nav(main[55].root)])]);}","act(bins,bins.body,label,[when(context===0?'m6ReportContext > 0':'m6ReportContext == '+context,[a('m6ReportBin',label),close(),nav(main[55].root)])]);");
replace("div(s.body,s.c);return p;","div(p,s.c);return p;");
replace("m5Selected == 2 || m5Selected == 5","m5Selected == 2");
replace("a('m6TempDelivered',true),a('m6TmpRetrieved',true));if(st==='open-exception')","a('m6TempDelivered',false),a('m6TmpRetrieved',true));if(st==='open-exception')");
replace("when('m6MockResponse == \"accept\"',[...acceptedPickup","when('m6PickupReady && m6MockResponse == \"accept\"',[...acceptedPickup");
replace("[a('m6MockResponse','accept'),a('m6PickupFailed',false),a('m6PickupPending',true),nav(states['52-pending'].root)])])],'Primary');}","[a('m6MockResponse','accept'),when('m6ReturnDraft || m6ReturnPending || m6ReturnFailed',[when('m6ReturnReady',[a('m6ReturnFailed',false),a('m6ReturnPending',true),nav(states['54-pending-sync'].root)],[nav(main[54].root)])],[when('m6PickupReady',[a('m6PickupFailed',false),a('m6PickupPending',true),nav(states['52-pending'].root)],[nav(main[52].root)])])])])],'Primary');}");
// Real line breaks inside text values; no literal escape lettering in the UI.
s=s.replaceAll('\\\\n','\\n');
fs.writeFileSync(p,s);
