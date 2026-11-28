import fs from 'node:fs';
export const dir='design/automation/admin-b01/';
export const cs=[],links=[],V={},screens=[],components={};let seq=0;
export const C={bg:'#080808',side:'#141414',surface:'#121212',raised:'#1C1C1C',hover:'#262626',selected:'#3D3D3D',text:'#F5F5F5',quiet:'#B8B8B8',muted:'#969696',line:'#303030',outline:'#737373'};
export const icons={home:7,calendar:18,stack:32,user:43,bell:51,back:59,forward:70,shield:81,check:92,alert:97,close:108,pin:116,chevron:124};
export const ref=x=>typeof x==='string'&&x.startsWith('bq')?{$ref:x}:x;
export function run(command,params,as){cs.push({command,params,...as?{as}:{}});return as}
export const set=(id,props)=>run('node.set',{ids:[ref(id)],props});
export function node(type,name,parent,x,y,width,height,props={},text){const id='bqn'+seq++;run('node.create',{type,name,parent:ref(parent),x,y,width,height,props,select:false,...text===undefined?{}:{text}},id);return id}
export const frame=(p,n,w,h=1,pr={},x=0,y=0)=>node('frame',n,p,x,y,w,h,{fill:'none',...pr});
export const col=(p,n,w,gap=16,pad=0)=>frame(p,n,w,1,{layout:'vertical',gap,padding:pad,sizingV:'hug',clip:false});
export const row=(p,n,w,gap=12,pad=0)=>frame(p,n,w,1,{layout:'horizontal',gap,padding:pad,sizingV:'hug',crossAlign:'center',clip:false});
export function txt(p,n,t,w,size=14,line=20,weight='Regular',fill=C.text,x=0,y=0){return node('text',n,p,x,y,w,line,{fontFamily:'Segoe UI',fontStyle:weight,fontSize:size,lineHeight:line,fill,textAutoResize:'height',sizingH:'fixed',sizingV:'hug',features:{tnum:true}},t)}
export const copy=(p,t,w,size=14,quiet=false)=>txt(p,t,t,w,size,size===12?18:size===20?28:size===28?36:20,'Regular',quiet?C.quiet:C.text);
export function inst(p,n,comp,w,h,props={},x=0,y=0){const id='bqn'+seq++;run('instance.create',{component:ref(comp),parent:ref(p),x,y},id);set(id,{name:n,width:w,height:h});if(Object.keys(props).length)run('instance.setProperties',{ids:[ref(id)],properties:props});return id}
export function icon(p,name,x=0,y=0,size=20){return inst(p,'Icon/'+name,icons[name]||icons.stack,size,size,{},x,y)}
export const nav=dest=>({type:'navigate',dest:ref(dest)}),close=()=>({type:'closeOverlay'});
export const overlay=(dest,position='center')=>({type:'openOverlay',dest:ref(dest),position:position==='rightCenter'?'topRight':position==='leftCenter'?'topLeft':position,background:'#000000B3',close_on_outside:false});
export const a=(n,value)=>({type:'setVariable',variable:ref(V[n]||n),value});
export const e=(n,expression)=>({type:'setVariable',variable:ref(V[n]||n),expression});
export const when=(expression,yes,no=[])=>({type:'conditional',blocks:[{expression,actions:yes},...no.length?[{actions:no}]:[]]});
export function on(id,actions,trigger={type:'onClick'}){links.push({command:'proto.interaction.add',params:{id:ref(id),trigger,actions,transition:{type:'instant'}}})}
export const bind=(id,field,n)=>run('variable.bind',{ids:[ref(id)],field,variable:ref(V[n]||n)});
export function variable(n,value){const id='bqv'+n;V[n]=id;run('variable.create',{collection:'B01 synthetic workspace',name:n,type:typeof value==='boolean'?'boolean':typeof value==='number'?'number':'string',value,description:'Prototype fixture only; no real authentication, dispatch, payments, collection, GPS or backend effect.'},id)}
export function labelProperty(comp,layer,name='Label',value='Button'){run('component.addProperty',{id:ref(comp),name,type:'text',layer:ref(layer),default:value})}
export function makeButton(name,fill,stroke,textcolor){const b=node('component','B01/Button/'+name,1,0,160+Object.keys(components).length*56,160,40,{fill,stroke,strokeWeight:1,cornerRadius:8,layout:'horizontal',mainAlign:'center',crossAlign:'center',padding:[10,16,10,16]});const t=txt(b,'Label','Button',120,14,20,'Semibold',textcolor);set(t,{textAlign:'center',sizingH:'hug'});labelProperty(b,t);components[name]=b;return b}
export const btn=(p,label,w=160,kind='secondary',x=0,y=0)=>inst(p,label,components[kind],w,40,{Label:label},x,y);
export function field(p,label,w,value,labelSize=12){const c=col(p,label,w,8);txt(c,'Field label',label,w,labelSize,18,'Semibold',C.quiet);const b=inst(c,'Field/'+label,components.field,w,40,{Label:value});return{root:c,button:b}}
export function panel(p,title,w,{pad=24,gap=16}={}){const f=col(p,title,w,gap,pad);set(f,{fill:C.surface,stroke:C.line,strokeWeight:1,cornerRadius:12});if(title)txt(f,'Section heading',title,w-2*pad,20,28,'Semibold');return{root:f,w:w-2*pad}}
export const line=(p,w)=>frame(p,'Divider',w,1,{fill:C.line});
export function status(p,text,w=126){return inst(p,'Status/'+text,components.status,w,28,{Label:text})}
export function stateMessage(p,title,text,w,actionLabel){const q=panel(p,'',w,{pad:32});icon(q.root,'alert');txt(q.root,'State heading',title,w-64,20,28,'Semibold');copy(q.root,text,w-64,16,true);if(actionLabel){const b=btn(q.root,actionLabel,180);return{...q,action:b}}return q}
export function write(model){cs.push(...links);fs.writeFileSync(dir+'build.json',JSON.stringify(cs));fs.writeFileSync(dir+'model-aliases.json',JSON.stringify({...model,V,components,screens},null,2));console.log(JSON.stringify({commands:cs.length,links:links.length,screens:screens.length,variables:Object.keys(V).length}))}
