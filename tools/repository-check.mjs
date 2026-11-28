// Repository/documentation verification only; does not modify application data.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import zlib from 'node:zlib';
import {StringDecoder} from 'node:string_decoder';

const root=process.cwd(), out='docs/evidence/repository-baseline-2026-11-28';
const write=(name,value)=>{fs.mkdirSync(out,{recursive:true});fs.writeFileSync(`${out}/${name}`,JSON.stringify(value,null,2)+'\n');};
function walk(dir){return fs.existsSync(dir)?fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{
  if(e.isDirectory()&&['.git','node_modules','dist','.codex'].includes(e.name))return [];
  const p=path.join(dir,e.name).replaceAll('\\','/');return e.isDirectory()?walk(p):[p];
}):[];}
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:30*1024*1024});
const names=s=>s.split('\0').filter(Boolean);
const source=()=>[...walk('apps'),...walk('packages')].filter(p=>!p.includes('/.impeccable/')&&!p.endsWith('.tsbuildinfo'));
const originals=()=>walk('design').filter(p=>p.endsWith('.figcraft')||p.startsWith('design/assets/')||p.startsWith('design/references/')||p.startsWith('design/exports/'));
const fingerprint=files=>Object.fromEntries(files.sort().map(p=>[p,sha(p)]));
const mode=process.argv[2];
if(mode==='snapshot'){
  write('preservation-before.json',{time:new Date().toISOString(),source:fingerprint(source()),design:fingerprint(originals())});
  console.log('Captured source and native/assets/references/export hashes.');
}else if(mode==='archive-policy'){
  const files=walk('design/automation').filter(p=>p.endsWith('.json')&&fs.statSync(p).size>5*1024*1024);
  const exclusions=files.map(p=>({path:p,bytes:fs.statSync(p).size,sha256:sha(p),reason:'Generated native inspection, command payload or transport dump; native .figcraft files and authoring scripts retained.'}));
  const text=`# Dependencies and compiled outputs\nnode_modules/\n**/dist/\ncoverage/\n*.tsbuildinfo\n# Credentials and machine settings (local originals preserved)\n.codex/\n.env\n.env.*\n!.env.example\n!.env.*.example\n*.pem\n*.key\n*.pfx\n*.p12\n# Tool caches / temporary browser profiles\n.cache/\n.vite/\n.playwright/\nplaywright-report/\ntest-results/\n**/.playwright-artifacts-*/\n**/.last-run.json\n**/trace.zip\n*.trace\n*.network\n*.log\n!docs/evidence/**/*.log\n.impeccable/*\n!.impeccable/design.json\napps/*/.impeccable/\n# OS / editor temporary files\n.DS_Store\nThumbs.db\nDesktop.ini\n*.tmp\n*.bak\n*.swp\n# Explicit reviewed generated dumps >5 MiB; see baseline archive manifest\n`;
  fs.writeFileSync('.gitignore',text+files.sort().map(p=>'/'+p).join('\n')+'\n');
  write('local-generated-archive.json',{time:new Date().toISOString(),policy:'No local files deleted. Exact large generated JSON paths excluded; smaller manifests/registers and authoring scripts retained. Other cache/trace/log exclusions are defined by .gitignore.',files:exclusions});
  console.log(JSON.stringify({excludedGeneratedJson:files.length,bytes:exclusions.reduce((s,f)=>s+f.bytes,0)}));
}else if(mode==='preservation'){
  const before=JSON.parse(fs.readFileSync(`${out}/preservation-before.json`));
  const compare=obj=>Object.entries(obj).filter(([p,h])=>!fs.existsSync(p)||sha(p)!==h).map(([p])=>p);
  const result={time:new Date().toISOString(),sourceChecked:Object.keys(before.source).length,sourceChanged:compare(before.source),designChecked:Object.keys(before.design).length,designChanged:compare(before.design)};
  write('preservation-after.json',result);console.log(JSON.stringify(result));if(result.sourceChanged.length||result.designChanged.length)process.exitCode=1;
}else if(mode==='inventory'){
  const files=names(git('ls-files','--cached','-z'));
  const groups={};let regularOver100=[],native=[],nonLfsBytes=0;
  for(const p of files){const bytes=fs.statSync(p).size;let group=p.endsWith('.figcraft')?'Native FigCraft':p.startsWith('design/assets/')||p.startsWith('design/references/')?'Original artwork/references':p.startsWith('design/exports/')?'Design review exports':p.startsWith('design/automation/')?'Design authoring/review evidence':p.startsWith('design/checkpoints/')?'Historical design checkpoints':p.startsWith('docs/evidence/')?'Acceptance/repository evidence':p.startsWith('apps/')||p.startsWith('packages/')?'Application/domain/test/config source':'Documentation/tooling/root configuration';groups[group]??={files:0,bytes:0};groups[group].files++;groups[group].bytes+=bytes;
    if(p.endsWith('.figcraft'))native.push({path:p,bytes,sha256:sha(p)});else{nonLfsBytes+=bytes;if(bytes>=100*1024*1024)regularOver100.push({path:p,bytes});}
  }
  const result={time:new Date().toISOString(),files:files.length,groups,nonLfsBytes,regularOver100,nativeCount:native.length,nativeBytes:native.reduce((s,f)=>s+f.bytes,0),native};
  write('staged-inventory.json',result);console.log(JSON.stringify({...result,native:undefined}));if(regularOver100.length||native.length!==80)process.exitCode=1;
}else if(mode==='links'||mode==='links-index'){
  const staged=mode==='links-index'?new Set(names(git('ls-files','--cached','-z'))):null;
  const docs=['README.md','engineering.md','AGENTS.md',...['PRODUCT','ARCHITECTURE','BUSINESS_RULES','DECISIONS','ROADMAP','OPEN_QUESTIONS','TESTING','WORKFLOW'].map(n=>`docs/${n}.md`),...walk('docs/engineering').filter(p=>p.endsWith('.md')&&(!staged||staged.has(p)))];
  const failures=[];let checked=0;
  for(const p of docs){const txt=(staged?git('show',':'+p):fs.readFileSync(p,'utf8')).replace(/```[\s\S]*?```/g,'');for(const m of txt.matchAll(/!?\[[^\]]*\]\((<[^>]*>|[^)\s]+)(?:\s+[^)]*)?\)/g)){
    let target=m[1].replace(/^<|>$/g,'');if(/^[a-z][a-z0-9+.-]*:/i.test(target)||target.startsWith('#'))continue;
    target=decodeURIComponent(target.split('#')[0]);if(!target)continue;checked++;
    const resolved=path.resolve(path.dirname(p),target);if(!resolved.startsWith(root+path.sep)||!fs.existsSync(resolved))failures.push({file:p,target,reason:'Missing or outside repository'});
    else{const rel=path.relative(root,resolved).replaceAll('\\','/');let ignored=false;if(staged){if(fs.statSync(resolved).isFile()?!staged.has(rel):![...staged].some(p=>p.startsWith(rel+'/')))failures.push({file:p,target,reason:'Not present in staged snapshot'});}else if(fs.statSync(resolved).isFile()){try{ignored=!!git('check-ignore','--no-index',rel).trim();}catch(e){if(e.status!==1)throw e;}}if(ignored)failures.push({file:p,target,reason:'Ignored in clone'});}
  }}
  write('documentation-links.json',{time:new Date().toISOString(),snapshot:staged?'Git index':'working files',documents:docs.length,checked,failures});console.log(JSON.stringify({documents:docs.length,checked,failures}));if(failures.length)process.exitCode=1;
}else if(mode==='security'||mode==='security-text'){
  // Never print matched values. Streaming ZIP scan includes editable native JSON.
  const rules=[['private-key',/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],['github-token',/\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b/],['provider-secret',/\b(?:sk_live_[A-Za-z0-9]{16,}|sk_test_[A-Za-z0-9]{16,}|re_[A-Za-z0-9]{24,}|sb_secret_[A-Za-z0-9_-]{20,})\b/],['database-url',/\bpostgres(?:ql)?:\/\/[^\s:'"<>]+:[^\s@'"<>]{8,}@[^\s'"<>]+/],['secret-assignment',/(?:SUPABASE_SERVICE_ROLE_KEY|CLERK_SECRET_KEY|PAYSTACK_SECRET_KEY|RESEND_API_KEY|CLOUDFLARE_API_TOKEN|GITHUB_TOKEN)\s*[:=]\s*["']?[A-Za-z0-9_./+-]{24,}/],['jwt',/\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\b/]];
  const files=[...new Set(names(git('ls-files','--cached','--others','--exclude-standard','-z')))];let hits=[],textFiles=0,zipEntries=0,bytes=0;
  const inspect=(txt,p,entry)=>{for(const [rule,re]of rules)if(re.test(txt)&&!hits.some(h=>h.path===p&&h.rule===rule&&h.entry===entry))hits.push({path:p,entry,rule});};
  async function scanStream(stream,p,entry){let tail='',decoder=new StringDecoder('utf8');for await(const chunk of stream){bytes+=chunk.length;let t=tail+decoder.write(chunk);inspect(t,p,entry);tail=t.slice(-4096);}inspect(tail+decoder.end(),p,entry);}
  for(const p of files){
    if(p.endsWith('.figcraft')){
      if(mode==='security-text')continue;
      const fd=fs.openSync(p,'r'),size=fs.statSync(p).size,n=Math.min(size,65557),tail=Buffer.alloc(n);fs.readSync(fd,tail,0,n,size-n);let pos=-1;for(let i=n-22;i>=0;i--)if(tail.readUInt32LE(i)===0x06054b50){pos=i;break;}if(pos<0)throw new Error('Unrecognised native ZIP: '+p);
      const csize=tail.readUInt32LE(pos+12),coff=tail.readUInt32LE(pos+16),central=Buffer.alloc(csize);fs.readSync(fd,central,0,csize,coff);let o=0;
      while(o<central.length&&central.readUInt32LE(o)===0x02014b50){const method=central.readUInt16LE(o+10),cs=central.readUInt32LE(o+20),nl=central.readUInt16LE(o+28),el=central.readUInt16LE(o+30),cl=central.readUInt16LE(o+32),lo=central.readUInt32LE(o+42),name=central.subarray(o+46,o+46+nl).toString('utf8');o+=46+nl+el+cl;
        if(/\.(json|txt|xml|svg|js|css|html)$/i.test(name)&&cs){let h=Buffer.alloc(30);fs.readSync(fd,h,0,30,lo);const start=lo+30+h.readUInt16LE(26)+h.readUInt16LE(28);let s=fs.createReadStream(p,{start,end:start+cs-1});if(method===8)s=s.pipe(zlib.createInflateRaw());else if(method!==0)throw new Error('Unsupported native compression: '+p);await scanStream(s,p,name);zipEntries++;}
      }fs.closeSync(fd);
    }else if(/\.(md|json|jsonl|mjs|cjs|js|ts|tsx|jsx|ps1|py|txt|log|csv|html|css|toml|svg)$/.test(p)||['.gitignore','.gitattributes'].includes(p)){await scanStream(fs.createReadStream(p),p);textFiles++;}
  }
  const result={time:new Date().toISOString(),proposedTrackedFiles:files.length,textFiles,nativeTextEntries:zipEntries,decodedBytesScanned:bytes,findings:hits,limits:'Pattern/provenance review, not a proof of absence. Binary artwork/review images assessed through existing synthetic evidence and original-asset provenance; no OCR or production-data audit claimed.'};write(mode==='security'?'secret-scan.json':'secret-scan-final-text.json',result);console.log(JSON.stringify(result));if(hits.length)process.exitCode=1;
}else{throw new Error('Use snapshot | archive-policy | preservation | inventory | links | links-index | security | security-text');}
