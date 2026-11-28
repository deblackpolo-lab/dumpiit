import fs from'node:fs';const f='design/automation/admin-acceptance/write-report.mjs';let s=fs.readFileSync(f,'utf8'),tick=String.fromCharCode(96),slash=String.fromCharCode(92);
const pattern=/\$\{preserve\?[\s\S]*?:'verification pending'\}/;
if(!pattern.test(s))throw Error('Expected preservation expression not found');
s=s.replace(pattern,'${preservationStatus}');
const start=s.indexOf('const text='+tick)+('const text='+tick).length,end=s.lastIndexOf('\n'+tick+';');if(start<20||end<start)throw Error('Report body bounds');
s=s.slice(0,start)+s.slice(start,end).replaceAll(tick,slash+tick)+s.slice(end);
s=s.replace('const text='+tick,"const preservationStatus=preserve?String(preserve.unchanged)+'/'+preserve.checked+' unchanged; '+preserve.changed.length+' changed':'verification pending';\nconst text="+tick);
fs.writeFileSync(f,s);console.log('Escaped Markdown code spans in report template');
