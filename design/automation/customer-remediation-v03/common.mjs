import fs from 'node:fs';
export const dir='design/automation/customer-remediation-v03/',doc='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M4-43-45-v0.3.figcraft';
export const d=JSON.parse(fs.readFileSync(dir+'native-current.json','utf8'));
export const vars=Object.values(d.variables.variables),byName=Object.fromEntries(vars.map(v=>[v.name,v.id])),names=Object.fromEntries(vars.map(v=>[v.id,v.name]));
export const walk=id=>[d.nodes[id],...(d.nodes[id]?.children||[]).flatMap(walk)].filter(Boolean);
export const C={bg:'#070707',panel:'#191919',text:'#F6F6F6',quiet:'#B9B9B9',border:'#6F6F6F',line:'#424242',green:'#67D578'};
export const cs=[],screens=[],V={};let seq=0;
export const ref=x=>typeof x==='string'&&x.startsWith('r12')?{$ref:x}:x;
export const run=(command,params,as)=>{cs.push({command,params,...as?{as}:{}});return as};
export const set=(id,props)=>run('node.set',{ids:[ref(id)],props});
export const node=(type,name,parent,x,y,width,height,props={},text)=>{const a='r12n'+seq++;run('node.create',{type,name,parent:ref(parent),x,y,width,height,props,select:false,...text===undefined?{}:{text}},a);return a};
export const frame=(p,n,w,h=1,pr={},x=0,y=0)=>node('frame',n,p,x,y,w,h,{fill:'none',...pr});
export const txt=(p,n,t,w,size=16,line=24,weight='Regular',fill=C.text,x=0,y=0)=>node('text',n,p,x,y,w,line,{fontFamily:'Poppins',fontStyle:weight,fontSize:size,lineHeight:line,fill,textAutoResize:'height',sizingH:'fixed',sizingV:'hug'},t);
export const col=(p,n,w,gap=8,pad=0)=>frame(p,n,w,1,{layout:'vertical',gap,padding:pad,sizingV:'hug',clip:false});
export const inst=(p,n,comp,x,y,w,h,props)=>{const a='r12n'+seq++;run('instance.create',{component:comp,parent:ref(p),x,y},a);set(a,{name:n,width:w,height:h});if(props)run('instance.setProperties',{ids:[ref(a)],properties:props});return a};
export const btn=(p,t,w,large=false,kind='Primary',h=large?64:56)=>inst(p,t,large?{Primary:8697,Secondary:8699,Text:4245}[kind]:{Primary:394,Secondary:402,Text:404}[kind],0,0,w,h,{Label:t});
export const on=(id,actions,trigger)=>{run('proto.interaction.clear',{ids:[ref(id)]});if(actions.length)run('proto.interaction.add',{id:ref(id),actions,...trigger?{trigger}:{}})};
export const addOn=(id,actions,trigger)=>run('proto.interaction.add',{id:ref(id),actions,trigger});
export const nav=dest=>({type:'navigate',dest:ref(dest)}),close=()=>({type:'closeOverlay'}),overlay=dest=>({type:'openOverlay',dest:ref(dest),position:'bottomCenter',background:'#00000099',close_on_outside:false});
export const a=(name,value)=>({type:'setVariable',variable:V[name]?ref(V[name]):byName[name]||name,value});
export const e=(name,expression)=>({type:'setVariable',variable:V[name]?ref(V[name]):byName[name]||name,expression});
export const when=(expression,yes,no=[])=>({type:'conditional',blocks:[{expression,actions:yes},...(no.length?[{actions:no}]:[])]});
export function variable(name,value){const id='r12v'+name;V[name]=id;run('variable.create',{collection:'M4 · Deletion request · synthetic only',name,type:typeof value==='boolean'?'boolean':typeof value==='number'?'number':'string',value,description:'Synthetic Customer acceptance fixture; not server authentication or approved business policy.'},id);return id}
export function bind(id,field,name){run('variable.bind',{ids:[ref(id)],field,variable:V[name]?ref(V[name]):byName[name]||name})}
export function expr(x){if(x.value)return x.value.type==='alias'?names[x.value.value]:JSON.stringify(x.value.value);const {op,args}=x.op,p=args.map(expr),ops={equals:'==',notEqual:'!=',and:'&&',or:'||',greater:'>',less:'<',greaterOrEqual:'>=',lessOrEqual:'<=',add:'+',subtract:'-',multiply:'*',divide:'/'};return op==='not'?'!('+p[0]+')':'('+p.join(' '+ops[op]+' ')+')'}
export function convert(a){const z={...a};if(z.expr){delete z.expr;delete z.value;z.expression=expr(a.expr)}if(z.type==='conditional')z.blocks=z.blocks.map(b=>{const v={...b,actions:b.actions.map(convert)};delete v.condition;if(b.condition)v.expression=expr(b.condition);return v});return z}
export const old=id=>d.nodes[id]?.interactions?.find(i=>i.trigger.type==='onClick')?.actions.map(convert)||[];
export function transform(actions,f){return actions.map(x=>{let z={...x};if(z.type==='conditional')z.blocks=z.blocks.map(b=>({...b,actions:transform(b.actions,f)}));return f(z)})}
export function page(name,alias){run('page.add',{name},alias);run('page.setBackground',{color:'#303030'});return alias}
export function shell(page,title,index,{large=false,compact=false,home=false,label=''}={}){const w=compact?375:390,h=compact?667:844,g=compact?20:24,c=w-2*g,x=index%4*454,y=Math.floor(index/4)*1060;
 const root=frame(page,label||title,w,h,{fill:C.bg,cornerRadius:30,clip:true,pluginData:{'dumpit.primary':'false','dumpit.review':'Customer acceptance remediation; synthetic only'}},x,y);
 txt(page,'Review label',label||title,w,14,20,'Medium',C.text,x,y-46);
 txt(root,'System time','9:41',74,14,20,'Medium',C.text,g,14);for(const[i,v]of[5,8,11].entries())node('rectangle','Signal',root,w-91+i*5,28-v,3,v,{fill:C.text,cornerRadius:1});frame(root,'Battery',24,11,{stroke:C.text,strokeWeight:1,cornerRadius:3},w-62,17);frame(root,'Battery fill',17,5,{fill:C.text,cornerRadius:1},w-59,20);frame(root,'Gesture indicator',120,4,{fill:C.text,cornerRadius:2},w/2-60,h-14);
 let back;if(!home){back=inst(root,'Back',406,12,52,48,48)}
 txt(root,'Heading',title,home?c-64:c,large?32:home?30:28,large?44:home?40:36,'Bold',C.text,g,home?56:104);
 const top=home?(large?120:112):large?164:152,end=home?h-114:h-36;
 const viewport=frame(root,'Scrollable content',c,end-top,{clip:true,overflow:'vertical'},g,top),body=col(viewport,'Content',c,large?24:20,[0,0,40,0]);
 const s={root,body,viewport,back,w,h,g,c,large,compact,top,end,label};screens.push(s);return s}
export function write(name='build'){fs.writeFileSync(dir+name+'.json',JSON.stringify([{name:'batch',arguments:{document:doc,label:'Customer blocker remediation · '+name,commands:cs}},{name:'save_file',arguments:{document:doc}}]));fs.writeFileSync(dir+name+'-registry.json',JSON.stringify({screens,V},null,2));console.log(JSON.stringify({commands:cs.length,screens:screens.length,file:dir+name+'.json'}))}
