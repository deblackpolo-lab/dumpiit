import fs from 'node:fs';
for(const f of ['AGENTS.md','PRODUCT.md','docs/DumpIt-decisions.md','docs/DumpIt-mobile-design-order.md']){
 let t=fs.readFileSync(f,'utf8');
 t=t.replace(/On19 November2026 the owner accepted43–45 v0\.1 visual direction[^\r\n]*/,x=>x.replace('On19 November2026','On 19 November 2026').replace('accepted43–45','accepted 43–45').replace('after45','after 45').replace('Driver46–60','Driver 46–60').replace('remain60','remain 60').replace('and22','and 22').replace('enlarged02/04/05','enlarged-text studies for 02/04/05').replace("in40's","in frame 40's"));
 fs.writeFileSync(f,t);
}
const a=JSON.parse(fs.readFileSync('design/automation/mobile-m4-43-45-v02/final-audit.json'));
console.log({nativeBytes:a.nativeBytes,preserved:a.preserved.every(x=>x.unchanged),previews:a.previews.length,status:a.status,reportBytes:fs.statSync('docs/DumpIt-Customer-Prototype-Acceptance-v0.1.md').size});
