import fs from 'node:fs';import{execFileSync}from'node:child_process';
const p='design/automation/admin-b13/',run=n=>execFileSync(process.execPath,[p+n],{stdio:'inherit',windowsHide:true});
for(const n of['checks.mjs','additional-checks.mjs','coverage-checks.mjs'])run(n);
const m=JSON.parse(fs.readFileSync(p+'model.json')),jobs=[];
for(const state of JSON.parse(fs.readFileSync(p+'coverage-captures.json')).filter(x=>x.name.startsWith('F1-'))){
  jobs.push({name:'batch',arguments:{document:m.document,label:'B13 final F1 native capture',onError:'abort',commands:Object.entries(m.V).map(([k,id])=>({command:'variable.set',params:{variable:id,value:state.values[id]??m.defaults[k]}}))}});
  const dir=/A65-(1366|1024)$/.test(state.name)?'.impeccable/review/admin-b13/':'design/exports/admin-B13-v0.1/';
  jobs.push({name:'export',arguments:{document:m.document,ids:[state.id],format:'png',path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/'+dir+state.name+'.png',scale:1,colorProfile:'srgb'}});
}
fs.writeFileSync(p+'final-coverage-export-job.json',JSON.stringify(jobs));
execFileSync(process.execPath,[p+'runner.mjs','final-coverage-export-job.json'],{stdio:'inherit',windowsHide:true});
execFileSync(process.execPath,[p+'runner.mjs','overview-export-job.json'],{stdio:'inherit',windowsHide:true});
run('reopen.mjs');
