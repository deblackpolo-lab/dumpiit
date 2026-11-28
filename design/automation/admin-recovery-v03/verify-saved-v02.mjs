import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readNative,sha} from '../admin-acceptance/archive.mjs';
import {NativeSim} from '../admin-acceptance/simulate-native.mjs';
const out='design/automation/admin-recovery-v03/',prior='design/automation/admin-remediation-v02/';
if(fs.existsSync(out+'v02-checks.json'))throw Error('The requested once-only saved revision check has already run.');
const m=JSON.parse(fs.readFileSync(prior+'model.json')),d=readNative(m.path),original=fs.readFileSync(prior+'checks.mjs','utf8');
const code=original.replace(/import[^;]+;/g,'');
const proxy={...fs,writeFileSync:(file,data)=>{const name=file===prior+'checks.json'?'v02-checks.json':file===prior+'capture-scenarios.json'?'v02-capture-scenarios.json':null;if(!name)throw Error('Unexpected original-evidence write: '+file);fs.writeFileSync(out+name,data)}};
const context=vm.createContext({fs:proxy,assert,readNative:file=>{assert.equal(file,m.path);return d},NativeSim,console,Set,Map,JSON});
new vm.Script(code,{filename:'Original checks.mjs, read-only saved-v0.2 replay; outputs redirected'}).runInContext(context,{timeout:60000});
let actions=0,expressions=0,maxTopLevel=0,interactions=0,bindings=0;
function scan(xs){for(const a of xs||[]){actions++;if(a.expr)expressions++;for(const b of a.blocks||[])scan(b.actions)}}
for(const n of Object.values(d.nodes)){bindings+=Object.keys(n.bound||{}).length;for(const i of n.interactions||[]){interactions++;maxTopLevel=Math.max(maxTopLevel,i.actions.length);scan(i.actions)}}
const result={savedRevision:m.path,sha256:sha(fs.readFileSync(m.path)),originalChecksSha256:sha(Buffer.from(original)),sourceEvidenceUnmodified:true,nodes:Object.keys(d.nodes).length,pages:d.pages.length,variables:d.variables.variables.length,bindings,interactions,actions,expressions,maxTopLevel,launcher:{id:m.acceptanceLauncher,operationsControl:m.journeys[0].id,actions:d.nodes[m.journeys[0].id].interactions[0].actions.length},method:'One existing saved-action check run, without rewriting previous evidence. This is not visible FigCraft playback.'};
fs.writeFileSync(out+'v02-structure-and-complexity.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result));
