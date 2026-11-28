import {readFile,writeFile} from 'node:fs/promises';
const ids=JSON.parse(await readFile(new URL('./design-ids.json',import.meta.url),'utf8'));
const commands=[];const cmd=(command,params,as)=>commands.push({command,params,...(as?{as}:{})});
// Replace placeholder glyphs with real, editable icon geometry.
cmd('node.set',{ids:[ids['Customer/Bell'],ids['Customer/Bin icon']],props:{visible:false}});
cmd('node.create',{type:'vector',name:'Customer/Notification bell icon',parent:ids['Customer/Notifications'],path:'M13 5 C8 5 6 9 6 14 L6 19 L3 22 L23 22 L20 19 L20 14 C20 9 18 5 13 5 Z M10 26 Q13 29 16 26 M12 1 L14 1',x:11,y:10,props:{fill:'none',stroke:'#F4F4F4',strokeWeight:1.6,strokeCap:'round',strokeJoin:'round'}},'bell');
cmd('node.create',{type:'vector',name:'Customer/Company bin icon',parent:ids['CU-01 · Customer home'],path:'M2 8 L29 8 M7 8 L9 31 L24 31 L26 8 M10 8 L10 4 L22 4 L22 8 M12 13 L13 25 M20 13 L19 25',x:43,y:652,props:{fill:'none',stroke:'#F4F4F4',strokeWeight:1.6,strokeCap:'round',strokeJoin:'round'}},'bin_icon');
// Capture an actual changed assignment as a native prototype destination.
cmd('edit.duplicate',{ids:[ids['AW-03 · Bookings and internal assignment']],dx:102,dy:1080,map:true},'assigned');
cmd('node.set',{ids:[{$ref:'assigned',field:'ids/0'}],props:{name:'AW-04 · Assignment saved — sample state'}});
cmd('node.set',{ids:[{$ref:'assigned',field:`map/${ids['Admin/Assignee 1']}`}],props:{characters:'Kojo Asare',fontStyle:'Bold',fill:'#F4F4F4'}});
cmd('node.set',{ids:[{$ref:'assigned',field:`map/${ids['Admin/Assign button']}`}],props:{visible:false}});
cmd('node.set',{ids:[{$ref:'assigned',field:`map/${ids['Admin/Stat number 1']}`}],props:{characters:'0'}});
cmd('node.create',{type:'text',name:'Admin/Assigned vehicle 1',parent:{$ref:'assigned',field:'ids/0'},x:1130,y:588,width:240,text:'DT-02 · assigned in prototype',props:{fontFamily:'Inter',fontStyle:'Regular',fontSize:12,lineHeight:18,fill:'#BDBDBD'}});
cmd('proto.interaction.add',{id:ids['Assignment/Confirm'],dest:{$ref:'assigned',field:'ids/0'},transition:{type:'instant'}});
// Meaningful labels and handoff notes are native node descriptions.
for(const name of ['Customer/Book pickup','Booking/Back','Admin/Assign button','Assignment/Cancel','Assignment/Confirm','Driver/Navigate'])
 cmd('node.set',{ids:[ids[name]],props:{description:name==='Driver/Navigate'?'Opens external navigation in the later frontend; static entry in this representative check.':`Accessible action: ${name.split('/').at(-1)}. Sample prototype only.`}});
cmd('node.set',{ids:[ids['CU-01 · Customer home']],props:{description:'CU-01. Synthetic paid subscriber scenario, not a newly verified account. Exactly four monthly entitlements. Internal driver allocation is never customer-facing. Android/iOS, enlarged text and full interaction coverage remain later prototype work.'}});
cmd('node.set',{ids:[ids['DR-04 · Assigned collection task']],props:{description:'DR-04. Authorised company driver. DI-1042 is the same synthetic booking as the customer home. Onsite emptying without washing; ordinary bin remains. Driver finalisation/offline policy O8 remains unresolved.'}});
cmd('node.set',{ids:[ids['AW-04 · Assign booking dialog']],props:{description:'AW-04. Preselected synthetic company driver and vehicle; dropdown alternatives are not part of this small check. Confirm navigates to an assigned-table sample state; no service is actually dispatched.'}});
cmd('node.set',{ids:[ids['Foundations · Review tokens and reusable controls']],props:{description:'Proposed foundational measurements for review. Named native paint and typography styles are linked to screen layers. Green is reserved for success. Full scalable components, device variants and verification animation/reduced-motion states follow in all-prototype work.'}});
// In installed 0.18.1, descriptions are component-only. Frame/action notes
// belong in the supported per-node pluginData metadata instead.
for(const step of commands){if(step.params?.props?.description){step.params.props.pluginData={'dumpit.handoff':step.params.props.description};delete step.params.props.description;}}
await writeFile(new URL('./refine-requests.json',import.meta.url),JSON.stringify({name:'batch',arguments:{label:'Refine icons and link internal assignment outcome',commands}},null,2));
