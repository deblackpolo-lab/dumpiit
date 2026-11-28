import fs from 'node:fs';
export const dir='design/automation/mobile-m5-58-60/', doc='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M5-58-60-v0.1.figcraft';
export const d=JSON.parse(fs.readFileSync('design/automation/mobile-m5-52-57/native-current.json'));
export const existing=Object.fromEntries(Object.values(d.variables.variables).map(x=>[x.name,x.id]));
export const cs=[],V={},screens=[],sheets=[];let seq=0;
export const C={bg:'#070707',panel:'#191919',raised:'#242424',text:'#F6F6F6',quiet:'#B9B9B9',line:'#424242',outline:'#6F6F6F',green:'#67D578'};
export const ref=x=>typeof x==='string'&&x.startsWith('z8')?{$ref:x}:x;
export const run=(command,params,as)=>{cs.push({command,params,...as?{as}:{}});return as};
export const set=(id,props)=>run('node.set',{ids:[ref(id)],props});
export const node=(type,name,parent,x,y,width,height,props={},text)=>{const id='z8n'+seq++;run('node.create',{type,name,parent:ref(parent),x,y,width,height,props,select:false,...text===undefined?{}:{text}},id);return id};
export const frame=(p,n,w,h=1,pr={},x=0,y=0)=>node('frame',n,p,x,y,w,h,{fill:'none',...pr});
export const txt=(p,n,t,w,size=16,line=24,weight='Regular',fill=C.text,x=0,y=0)=>node('text',n,p,x,y,w,line,{fontFamily:'Poppins',fontStyle:weight,fontSize:size,lineHeight:line,fill,textAutoResize:'height',sizingH:'fixed',sizingV:'hug'},t);
export const col=(p,n,w,gap=8,pad=0)=>frame(p,n,w,1,{layout:'vertical',gap,padding:pad,sizingV:'hug',clip:false});
export const row=(p,n,w,gap=8,pad=0)=>frame(p,n,w,1,{layout:'horizontal',gap,padding:pad,sizingV:'hug',clip:false,crossAlign:'center'});
export const inst=(p,n,comp,x,y,w,h,props)=>{const id='z8n'+seq++;run('instance.create',{component:comp,parent:ref(p),x,y},id);set(id,{name:n,width:w,height:h});if(props)run('instance.setProperties',{ids:[ref(id)],properties:props});return id};
export const btn=(p,t,w,large=false,kind='Primary')=>inst(p,t,large?{Primary:8697,Secondary:8699,Text:4245}[kind]:{Primary:394,Secondary:402,Text:404}[kind],0,0,w,large?64:56,{Label:t});
export const on=(id,actions,trigger)=>run('proto.interaction.add',{id:ref(id),actions,...trigger?{trigger}:{},transition:{type:'instant'}});
export const nav=dest=>({type:'navigate',dest:ref(dest)}),close=()=>({type:'closeOverlay'}),overlay=dest=>({type:'openOverlay',dest:ref(dest),position:'bottomCenter',background:'#000000AA',close_on_outside:false});
export const a=(name,value)=>({type:'setVariable',variable:V[name]?ref(V[name]):existing[name]||name,value});
export const e=(name,expression)=>({type:'setVariable',variable:V[name]?ref(V[name]):existing[name]||name,expression});
export const when=(expression,yes,no=[])=>({type:'conditional',blocks:[{expression,actions:yes},...(no.length?[{actions:no}]:[])]});
export function variable(name,value){const id='z8v'+name;V[name]=id;run('variable.create',{collection:'M5 · Driver history and account · synthetic only',name,type:typeof value==='boolean'?'boolean':typeof value==='number'?'number':'string',value,description:'Prototype-only assigned-driver fixture. Not real permissions, GPS, scanning, sync, billing or accepted completion.'},id);return id}
export const bind=(id,field,name)=>run('variable.bind',{ids:[ref(id)],field,variable:V[name]?ref(V[name]):existing[name]||name});
export function page(name,as){run('page.add',{name},as);run('page.setBackground',{color:'#303030'});return as}
export function text(s,p,t,{quiet=false,bold=false,size,w=s.c}={}){return txt(p,t,t,w,size|| (s.large?20:bold?22:16),s.large?30:bold?30:24,bold?'SemiBold':'Regular',quiet?C.quiet:C.text)}
export function panel(s,title,parent=s.body){const p=col(parent,title,s.c,12,[20,20,20,20]);set(p,{fill:C.panel,stroke:C.line,strokeWeight:1,cornerRadius:20});return{p,w:s.c-40}}
export function action(s,parent,label,actions,kind='Primary',w=s.c){const id=btn(parent,label,w,s.large,kind);on(id,actions);s.actions??={};s.actions[label]=id;return id}
export function shell(pg,title,num,index,{size='normal',state='main',tabs=false,footer=false}={}){
 const large=size.includes('large'),compact=size.includes('compact'),android=size==='android',w=android?412:compact?375:390,h=android?915:compact?667:844,g=compact?20:24,c=w-2*g,x=index%4*450+32,y=Math.floor(index/4)*1120+64;
 const label=num+' · '+title+' · '+size+' · '+state;
 const root=frame(pg,label,w,h,{fill:C.bg,cornerRadius:30,clip:true,pluginData:{'dumpit.primary':state==='main'&&size==='normal'?'true':'false','dumpit.screen':String(num),'dumpit.role':'Driver','dumpit.fixture':'Synthetic assigned work only'}},x,y);
 txt(pg,'Review label',label,w,14,20,'Medium',C.text,x,y-48);
 txt(root,'System time','9:41',74,14,20,'Medium',C.text,g,android?14:16);
 for(const[i,v]of[5,8,11].entries())node('rectangle','Signal',root,w-91+i*5,30-v,3,v,{fill:C.text,cornerRadius:1});
 frame(root,'Battery',24,11,{stroke:C.text,strokeWeight:1,cornerRadius:3},w-62,19);frame(root,'Battery fill',17,5,{fill:C.text,cornerRadius:1},w-59,22);
 frame(root,'Gesture reserve',120,4,{fill:C.text,cornerRadius:2},w/2-60,h-14);
 const top=tabs?56:104;const back=tabs?null:inst(root,'Back',406,12,48,48,48);
 txt(root,'Heading',title,c,large?32:30,large?44:40,'Bold',C.text,g,top);
 const start=top+(large?60:56),end=h-(tabs?116:footer?(large?140:128):36);
 const view=frame(root,'Scroll region',c,end-start,{clip:true,overflow:'vertical'},g,start);
 const body=col(view,'Content',c,large?24:20,[0,0,48,0]);
 const f=footer?col(root,'Fixed actions',c,8,0):null;if(f)set(f,{x:g,y:end+16,fill:C.bg});
 const s={root,body,view,back,footer:f,w,h,g,c,size,large,compact,android,num,state,label,tabs,actions:{}};screens.push(s);return s;
}
export function sheet(pg,title,index,{large=false}={}){const w=390,c=342,x=index%4*460,y=Math.floor(index/4)*1040;const root=col(pg,title,w,16,[24,24,32,24]);set(root,{x,y,fill:C.panel,stroke:C.line,strokeWeight:1,cornerRadius:24});txt(root,'Heading',title,c,large?28:24,large?38:32,'SemiBold');const s={root,body:root,c,w,large,title,actions:{}};sheets.push(s);return s}
export function write(name){fs.writeFileSync(dir+name+'.json',JSON.stringify(cs));fs.writeFileSync(dir+'registry-aliases.json',JSON.stringify({screens,sheets,V},null,2));console.log(JSON.stringify({commands:cs.length,screens:screens.length,sheets:sheets.length,file:dir+name+'.json'}))}


