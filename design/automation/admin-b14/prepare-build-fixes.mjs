import fs from 'node:fs';const p='design/automation/admin-b14/build.mjs';let s=fs.readFileSync(p,'utf8');
const replace=(a,b)=>{if(!s.includes(a))throw Error('Missing build anchor '+a.slice(0,70));s=s.replace(a,b)};
replace('const D={...raw};','Object.assign(raw,{binsUsed:false,employeesUsed:false,binsCount:0,employeesCount:0});const D={...raw};');
replace("run('variable.createCollection'","Object.assign(D,{yawAccess:'',scheduleState:'',rowReviewRef:'',rowReviewFacts:'',rowReviewState:'',rowInvalid:false,...Object.fromEntries(Array.from({length:6},(_,i)=>['eventRow'+i,true]))});\nrun('variable.createCollection'");
replace("null,'driverState'],['Assigned Driver work only'","null,'yawAccess'],['Assigned Driver work only'");
replace("['Device cache pending','Late upload rejected',null,'cacheState']","['Device cache pending','Late upload rejected','cacheState']");
replace("['Failed · 19 Feb 13:20','One existing reservation found']","['Failed · 19 Feb 13:20','One existing reservation found','scheduleState']");
replace("const permissionGuard='staff == 0 && driverActive && fresh && !concurrent && authorityKnown'","const permissionGuard='staff == 0 && driverActive && fresh && sourceAvailable && !concurrent && authorityKnown'");
replace("const importGuard='sourceChosen && mappingValid","const importGuard='sourceAvailable && sourceChosen && mappingValid");
// All settings review/result boundaries also recheck source availability.
s=s.replaceAll('settingValid && settingDraft != "" && fresh && !concurrent','settingValid && settingDraft != "" && fresh && sourceAvailable && !concurrent').replaceAll('settingValid && settingReauth && fresh && !concurrent','settingValid && settingReauth && fresh && sourceAvailable && !concurrent').replaceAll('fresh && !concurrent && settingValid && settingReauth','fresh && sourceAvailable && !concurrent && settingValid && settingReauth');
replace("[A('importUsed',true),A('importEffects',1),W('rowCorrected && importType == 0',[A('importedCount',2)],[A('importedCount',1)])]","[A('importEffects',1),W('importType == 0',[A('binsUsed',true),W('rowCorrected',[A('binsCount',2)],[A('binsCount',1)])],[A('employeesUsed',true),A('employeesCount',1)])]");
replace("const eventData=",`calc.push(A('importUsed',false),A('importedCount',0),W('importType == 0',[E('importUsed','binsUsed'),E('importedCount','binsCount')]),W('importType == 1',[E('importUsed','employeesUsed'),E('importedCount','employeesCount')]));
const eventData=`);
// Compute per-batch idempotence before the display group that depends on it.
const start=s.indexOf("calc.push(A('importUsed',false)"),end=s.indexOf('const eventData=',start),group=s.slice(start,end);s=s.slice(0,start)+s.slice(end);replace("for(const[k,x]of[['importBins'",group+"for(const[k,x]of[['importBins'");
replace("const d=dialogs['Import row review'];feedback(d);pair(d.body,'Source / existing record','DMP-M01 → existing DMP-M01; EMP-007 / DRV-007 → one person',d.w);","const d=dialogs['Import row review'];feedback(d);pair(d.body,'Selected source row','',d.w,'rowReviewRef');pair(d.body,'Row facts','',d.w,'rowReviewFacts');pair(d.body,'Current check','',d.w,'rowReviewState');");
replace("'primary','imports');B(d.body,'Inspect existing source identity'","'primary','imports','rowInvalid');B(d.body,'Inspect existing source identity'");
replace("B(d.body,'Inspect existing source identity',d.w,source(4))","B(d.body,'Inspect existing source identity',d.w,[O('Source record')])");
replace("// REVIEW FIXTURES AND INTERACTION COMPILATION",`calc.push(A('yawAccess','Driver workspace authorised'),W('!driverActive',[A('yawAccess','Driver workspace revoked · Work retained')]),A('scheduleState','Failed · Existing reservation retained'),W('jobStage == 2',[A('scheduleState','Retry pending · Not confirmed')]),W('jobStage == 3',[A('scheduleState','Retry processing')]),W('jobStage == 4',[A('scheduleState','Confirmed existing reservation')]),W('jobStage == 5',[A('scheduleState','Retry failed')]),W('jobStage == 6',[A('scheduleState','Conflict requiring review')]),E('rowInvalid','sourceKind == 6'),E('rowReviewRef','sourceRef'),E('rowReviewFacts','sourceFacts'),E('rowReviewState','sourceStatus'));
for(let i=0;i<6;i++)calc.push(E('eventRow'+i,'eventClass == 0 || eventClass == '+(i===0?1:i===1?2:3)));
for(const c of cs.filter(x=>x.command==='node.create')){const i=auditRows.findIndex(x=>c.params.name==='Row '+x[0]);if(i>=0)Y(c.as,'visible','eventRow'+i)}
// REVIEW FIXTURES AND INTERACTION COMPILATION`);
replace("[E('sourceKind','eventKind'),O('Source record')]","[W('eventKind == 0',source(0),[W('eventKind == 1',source(1),[W('eventKind == 2',source(7),[W('eventKind == 3',source(3),[W('eventKind == 4',source(11),source(12))])])])])]");
fs.writeFileSync(p,s);console.log('Pre-build source safeguards applied once');
