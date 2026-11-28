import fs from'node:fs';import vm from'node:vm';import assert from'node:assert/strict';import{readNative,sources}from'./archive.mjs';import{NativeSim}from'./simulate-native.mjs';
const outDir='design/automation/admin-acceptance/',reports=[];
const selected={
 B06:/custody|handover|original|temporary|failure|authority|duplicate|washing|unchanged/i,
 B07:/payment|receipt|refund|payout|settlement|source money|inherited accepted/i,
 B08:/expense|approval alone|receipt|payment|invoice|fuel|read|authority/i,
 B09:/salary|transfer|float|advance|wage|ledger|restricted/i,
 B10:/count|receipt|issue|custody|loss|write.off|permission|unchanged/i,
 B11:/received|receipt|issue|shortage|adjustment|count|litres|Driver.only|unverified/i,
 B12:/receipts|recognition|settlement|cost|salary|supplier|fuel|cash|profit|correction|authority|permission|duplicate/i,
 B13:/source|permission|recovery|custody|resolution|media|deletion|private|duplicate|delivery/i,
 B14:/revocation|permission|authority|audit|import|retry|cleanup|deleted|recognition|denied|revoked|pending|payment|grant/i
};
for(const s of sources.filter(x=>selected[x.batch])){
 const doc=readNative(s.path),model=JSON.parse(fs.readFileSync(s.evidence+'model.json')),nodes=Object.fromEntries(Object.entries(doc.nodes).map(([id,n])=>[id,{...n,type:n.type.toUpperCase(),boundVariables:n.bound,layout:n.layout?{...n.layout}:undefined}])),native={nodes,variables:doc.variables},walk=id=>[nodes[id],...(nodes[id]?.children||[]).flatMap(walk)].filter(Boolean);
 class Sim extends NativeSim{constructor(root,over){super(doc,model,root,over)}}
 const script=s.evidence+'checks.mjs',writes=[],log=[];let code=fs.readFileSync(script,'utf8');
 code=code.replace(/import\s+fs\s+from\s*['"]node:fs['"];?/g,'').replace(/import\s+assert\s+from\s*['"]node:assert\/strict['"];?/g,'').replace(/import\s*\{[^}]*\}\s*from\s*['"]\.\/simulate\.mjs['"];?/g,'');
 const re=/((?:function check\([^)]*\)|check\s*=\s*\([^)]*\)\s*=>)\s*\{)/;if(!re.test(code))throw Error('Check wrapper not recognised '+s.batch);code=code.replace(re,'$1if(!auditInclude(name))return;');
 const fsProxy={...fs,writeFileSync:(file,data)=>{if(/(?:check-results|checks)\.json$/.test(file)){const payload=JSON.parse(data);writes.push(payload);fs.writeFileSync(outDir+'replay-'+s.batch+'.json',data)}},readFileSync:fs.readFileSync};
 const context=vm.createContext({fs:fsProxy,assert,Sim,walk,vars:doc.variables.variables,native,graph:native,d:native,auditInclude:n=>selected[s.batch].test(n),process:{exitCode:0},console:{log:(...a)=>log.push(a.join(' '))},structuredClone,Set,Map,JSON});
 try{new vm.Script(code,{filename:script+' (audit isolated; archive-backed)'}).runInContext(context,{timeout:60000});const q=writes.at(-1);if(!q)throw Error('No result output');const results=Array.isArray(q)?q:Array.isArray(q.checks)?q.checks:q.results||q.checksList;reports.push({batch:s.batch,native:s.path,sourceAssertions:script,passed:Array.isArray(results)?results.filter(x=>x.pass).length:q.passed,total:Array.isArray(results)?results.length:q.total??q.checks,failures:results?.filter(x=>!x.pass)||[],method:'Selected prior assertions executed anew against actual saved native archive actions; original evidence writes suppressed/remapped to audit folder'});console.log(JSON.stringify(reports.at(-1)));}catch(e){reports.push({batch:s.batch,error:e.message,log});console.log(JSON.stringify(reports.at(-1)))}
}
fs.writeFileSync(outDir+'critical-replay.json',JSON.stringify(reports,null,2));if(reports.some(x=>x.error||x.failures?.length))process.exitCode=1;
