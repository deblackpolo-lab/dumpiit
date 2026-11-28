import fs from 'node:fs';
for(const path of ['AGENTS.md','PRODUCT.md','docs/DumpIt-decisions.md','docs/DumpIt-mobile-design-order.md']){
 let text=fs.readFileSync(path,'utf8');
 const old='Exactly B01 A01–A06 has been built in design/DumpIt-Admin-B01-A01-06-v0.1.figcraft and is PENDING OWNER VISUAL APPROVAL;';
 const current='Exactly B01 A01–A06 has been visually refined in design/DumpIt-Admin-B01-A01-06-v0.2.figcraft and is PENDING OWNER VISUAL APPROVAL; v0.1 is preserved;';
 if(!text.includes(old))throw Error('Expected current-status sentence missing: '+path);
 text=text.replace(old,current);
 const note='Owner review correction (21 November 2026; attachment `83b0b887-7118-4337-a462-653e1535e196/Pasted text.txt`): B01 v0.1 structure/workflows are an acceptable foundation, but its visual quality was not approved. v0.2 refines the same A01–A06 in monochrome and awaits owner review. Six primary screens, overview, full-resolution Dashboard/Bookings table/Dispatch and a 1024 study are in `design/exports/admin-B01-v0.2/`. A07/B02 and all later construction remain held.\n\n';
 if(path==='docs/DumpIt-decisions.md')text=text.replace('## Current owner approval and Admin B01 review\n\n','## Current owner approval and Admin B01 review\n\n'+note);
 if(path==='docs/DumpIt-mobile-design-order.md')text=text.replace('## Current owner acceptance and Admin B01 review\n\n','## Current owner acceptance and Admin B01 review\n\n'+note);
 fs.writeFileSync(path,text);
}
console.log('Updated four current-status records; unrelated decisions preserved.');
