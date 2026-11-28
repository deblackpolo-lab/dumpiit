import fs from 'node:fs';const p='design/automation/mobile-m5-58-60/',d=JSON.parse(fs.readFileSync(p+'native-current.json')),m=JSON.parse(fs.readFileSync(p+'model.json')),cs=[];
const push=(command,params,as)=>cs.push({command,params,...as?{as}:{}}),ref=x=>({$ref:x}),copy=(a,id)=>({$ref:a,field:'map/'+id});
// Tighten the new account's identity and list grouping after the first actual render.
for(const s of [m.main[60],m.states['60-dual-authorised'],m.layouts[60]]){
 const children=d.nodes[s.body].children,identity=children.slice(0,5),rest=children.slice(5),a='d60Identity'+s.root,b='d60Rows'+s.root;
 push('node.create',{type:'frame',name:'Staff identity',parent:s.body,width:s.c,height:1,props:{fill:'none',layout:'vertical',gap:4,sizingV:'hug'}},a);
 push('node.reparent',{ids:identity,parent:ref(a)});push('node.reparent',{ids:[ref(a)],parent:s.body,index:0});
 push('node.create',{type:'frame',name:'Account list',parent:s.body,width:s.c,height:1,props:{fill:'none',layout:'vertical',gap:0,sizingV:'hug'}},b);push('node.reparent',{ids:rest,parent:ref(b)});
}
const values=Object.fromEntries(d.variables.variables.map(v=>[v.id,Object.values(v.values)[0].value]));
const walk=id=>[d.nodes[id],...(d.nodes[id]?.children||[]).flatMap(walk)].filter(Boolean);
function duplicate(s,parent,index,tag){const a=tag+s.num;push('edit.duplicate',{ids:[s.root],dx:0,dy:0,map:true},a);push('node.reparent',{ids:[copy(a,s.root)],parent});push('node.set',{ids:[copy(a,s.root)],props:{x:32+index*450,y:64,name:tag+' '+s.num,pluginData:{'dumpit.primary':'false','dumpit.review':'Editable frozen export copy'}}});push('proto.interaction.clear',{ids:walk(s.root).map(n=>copy(a,n.id))});for(const n of walk(s.root))for(const [field,v]of Object.entries(n.bound||{})){if(!['characters','visible'].includes(field))continue;push('variable.bind',{ids:[copy(a,n.id)],field,variable:null});push('node.set',{ids:[copy(a,n.id)],props:{[field]:values[v]}})}push('node.create',{type:'text',parent,name:'Numbered label',text:s.num+' / '+({58:'DR-19 · Work history',59:'DR-21 · Vehicle & fuel',60:'DR-20 · Account'}[s.num]),x:32+index*450,y:20,width:390,height:24,props:{fontFamily:'Poppins',fontStyle:'Medium',fontSize:16,lineHeight:24,fill:'#F6F6F6'}})}
Object.values(m.main).forEach((s,i)=>duplicate(s,m.board,i,'d60Overview'));
push('node.create',{type:'frame',name:'58–60 compact enlarged overview',parent:d.nodes[m.board].parent,x:1800,y:1120,width:1354,height:770,props:{fill:'#303030',clip:true}},'d60CompactBoard');Object.values(m.layouts).forEach((s,i)=>duplicate(s,ref('d60CompactBoard'),i,'d60Compact'));
fs.writeFileSync(p+'refine.json',JSON.stringify(cs));console.log(JSON.stringify({commands:cs.length}));
