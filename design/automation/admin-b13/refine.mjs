import fs from'node:fs';
const p='design/automation/admin-b13/',m=JSON.parse(fs.readFileSync(p+'model.json')),trees=JSON.parse(fs.readFileSync(p+'bounded-trees.json')),walk=n=>[n,...(n.children||[]).flatMap(walk)],ns=[...new Map(Object.values(trees).flatMap(walk).map(n=>[n.id,n])).values()],V=m.V,commands=[],changed=[];
const alias=k=>({value:{type:'alias',value:V['b13'+k]}}),lit=v=>({value:{type:typeof v==='number'?'number':'string',value:v}}),eq=(k,v)=>({op:{op:'equals',args:[alias(k),lit(v)]}});
const bodies=[
 'Collection {booking_reference} is scheduled for {collection_date} at {service_location}.',
 'Booking {booking_reference} is confirmed for {collection_date} at {service_location}.',
 'Payment {payment_reference} is confirmed for {customer_name}.',
 'Payment {payment_reference} failed. Review the payment record in your account.',
 'Collection {booking_reference} is delayed. Review its current service status in your account.',
 'Collection {booking_reference} is complete.',
 'Original bin {bin_identifier} was taken for washing. Washing status: {washing_status}.',
 'Washing is complete for original bin {bin_identifier}. Return remains separately tracked.',
 'Original bin {bin_identifier} is ready for return. Appointment: {return_appointment}.',
 'Original bin {bin_identifier} has been returned under the recorded handover.',
 'Temporary bin {bin_identifier} has been retrieved under the recorded handover.',
 'Your subscription renewal reminder is available for {customer_name}. Review your existing subscription.',
 'Support case update for {customer_name}. Review the customer-visible update in your account.'
];
// Rewrite calculation constants, retaining every existing variable binding.
function fix(xs,case3=false){return xs.map(a=>{const z=structuredClone(a);if(z.blocks)z.blocks=z.blocks.map(b=>({...b,actions:fix(b.actions,case3||JSON.stringify(b.condition)===JSON.stringify(eq('caseKind',3)))}));if(z.type==='setVariable'&&z.variable===V.b13caseCategory&&case3){delete z.value;z.expr=alias('categoryText');}if(z.type==='setVariable'&&z.variable===V.b13templateBody&&typeof z.value==='string'){const i=m.templates.findIndex(t=>z.value.startsWith(t[0]+' for {customer_name}.'));if(i>=0)z.value=bodies[i];}return z;});}
for(const n of ns)for(let i=0;i<(n.interactions||[]).length;i++){let actions=fix(n.interactions[i].actions);if(n.name==='Field/Resolution reason (required)')actions.push({type:'setVariable',variable:V.b13dirty,value:true});if(JSON.stringify(actions)!==JSON.stringify(n.interactions[i].actions)){commands.push({command:'proto.interaction.set',params:{id:n.id,index:i,actions}});changed.push(n.id);}}
for(const[label,key]of[['Reason / proposed next step (required)','recoveryReason'],['Resolution reason (required)','resolutionReason']]){const field=ns.find(n=>n.name==='Field/'+label);commands.push({command:'variable.bind',params:{ids:[field.children.find(n=>n.name==='Field content').id],field:'characters',variable:V['b13'+key]}});}
for(const n of ns.filter(n=>n.name==='Customer update'||n.name==='Customer update · Read only'))commands.push({command:'variable.bind',params:{ids:[n.id],field:'visible',variable:V[n.name.endsWith('Read only')?'b13offNotify':'b13canNotify']}});
const dirty={type:'conditional',blocks:[{condition:{op:{op:'or',args:[alias('dirty'),alias('templateDirty')]}},actions:[{type:'openOverlay',dest:m.dialogs['Dirty draft'].root,position:'center',closeOnOutside:false}]},{actions:[{type:'closeOverlay'}]}]};
for(const name of['Owner and follow-up','Recovery arrangement','Resolution review']){const n=walk(trees[name]).find(n=>n.name==='Close');commands.push({command:'proto.interaction.set',params:{id:n.id,index:0,actions:[dirty]}});changed.push(n.id);}
for(const s of m.screens.filter(s=>s.num===65)){const row=walk(trees[s.num+'-'+s.w]).find(n=>n.name==='Row SUP-B13-NEW');if(row){const issue=walk(row).find(n=>n.characters==='Account help');if(issue)commands.push({command:'variable.bind',params:{ids:[issue.id],field:'characters',variable:V.b13categoryText}});}}
fs.writeFileSync(p+'refine-job.json',JSON.stringify({name:'batch',arguments:{document:m.document,label:'B13 retain form text, scoped categories, permitted template variables and dirty drafts',commands,onError:'abort'}}));fs.writeFileSync(p+'refine-meta.json',JSON.stringify({handlers:[...new Set(changed)],commands:commands.length,bodies},null,2));console.log(JSON.stringify({commands:commands.length}));
