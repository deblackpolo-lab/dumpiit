import fs from 'node:fs';
import {fixture,inputs} from './model.mjs';
export const base='design/automation/mobile-m3-25-30/';
export const previous=JSON.parse(fs.readFileSync(base+'previous-register.json'));
export const native=JSON.parse(fs.readFileSync(base+'native-before.json'));
export const C=previous.C,lib=previous.lib,commands=[],pages={},V={},screens=[],sheets=[],main={},aliasNames={};let seq=0;
export const ref=x=>typeof x==='number'||typeof x==='object'||String(x).startsWith('Variable')?x:{$ref:x};
export function run(command,params,as){commands.push({command,params,...as?{as}:{}});return as;}
export const set=(id,props)=>run('node.set',{ids:[ref(id)],props});
export function node(type,name,parent,x,y,width,height,props={},text){const as='m6n'+seq++;run('node.create',{type,name,parent:ref(parent),x,y,width,height,props,select:false,...text===undefined?{}:{text}},as);aliasNames[as]=name;return as;}
export const frame=(p,name,w,h=1,props={},x=0,y=0)=>node('frame',name,p,x,y,w,h,{fill:'none',...props});
export const column=(p,name,w,gap=8,padding=0)=>frame(p,name,w,1,{layout:'vertical',gap,padding,sizingV:'hug',clip:false});
export function txt(p,name,value,w,size=16,line=24,weight='Regular',fill=C.Text,x=0,y=0){return node('text',name,p,x,y,w,line,{fontFamily:'Poppins',fontStyle:weight,fontSize:size,lineHeight:line,fill,textAutoResize:'height',sizingH:'fixed',sizingV:'hug'},String(value));}
export function inst(p,name,component,x,y,w,h,properties){const as='m6n'+seq++;run('instance.create',{component:ref(component),parent:ref(p),x,y},as);set(as,{name,width:w,height:h});if(properties)run('instance.setProperties',{ids:[ref(as)],properties});return as;}
export function button(s,p,label,kind='Primary',height,x=0,y=0,width=s.c){const id=inst(p,label,s.large&&kind!=='Text'?(previous.components[kind]??lib.buttons[kind]):lib.buttons[kind],x,y,width,height??(s.large?64:56),{Label:label});return id;}
export const bind=(id,field,key)=>run('variable.bind',{ids:[ref(id)],field,variable:ref(V[key])});
export function val(s,p,name,key,w=s.c,size=s.large?20:16,line=s.large?28:24,weight='Regular',fill=C.Text){const id=txt(p,name,s.f[key],w,size,line,weight,fill);if(s.live)bind(id,'characters',key);return id;}
export function show(s,id,key){if(s.live)bind(id,'visible',key);else set(id,{visible:!!s.f[key]});}
export const divider=(p,w,name='Divider')=>frame(p,name,w,1,{fill:C.Divider,sizingH:'fill',sizingV:'fixed'});
export function section(s,p,title){return txt(p,title,title,s.c,s.large?20:16,s.large?28:24,'SemiBold');}
export function group(s,p,name,gap=8){return column(p,name,s.c,gap);}
export function price(s,p,label,key,{strong=false,visible,labelKey}={}){const row=frame(p,label+' row',s.c,s.large?56:40),labelWidth=s.c-132;const t=txt(row,label+' label',labelKey?s.f[labelKey]:label,labelWidth,s.large?(strong?20:18):(strong?16:14),s.large?30:24,strong?'SemiBold':'Regular',strong?C.Text:C.Supporting);if(labelKey&&s.live)bind(t,'characters',labelKey);const amount=val(s,row,label+' amount',key,124,s.large?(strong?22:18):(strong?20:16),s.large?32:28,strong?'SemiBold':'Medium');set(amount,{x:s.c-124,y:0,textAlign:'right'});if(visible)show(s,row,visible);return row;}
export function pair(s,p,label,key,{small=false,visible}={}){const g=group(s,p,label,4);txt(g,label+' label',label,s.c,s.large?18:14,s.large?26:20,'Regular',C.Supporting);val(s,g,label+' value',key,s.c,s.large?(small?18:20):(small?14:16),s.large?28:24,'Medium');if(visible)show(s,g,visible);return g;}
export function field(s,p,label,key,action){const g=group(s,p,label,4),heading=frame(g,label+' heading',s.c,48);txt(heading,label+' label',label,s.c-112,s.large?20:16,s.large?28:24,'SemiBold',C.Text,0,12);if(action)s.actions[action]=button(s,heading,'Change','Text',48,s.c-104,0,104);val(s,g,label+' value',key);return g;}
export function feedback(s,p,key='Feedback',visibility='ShowFeedback'){const t=val(s,p,'Feedback',key,s.c,s.large?18:14,s.large?26:20,'Medium');show(s,t,visibility);return t;}
export function choice(s,p,label,key,action){const row=frame(p,label+' choice',s.c,s.large?64:48);const off=button(s,row,label,'Secondary',s.large?64:48),on=button(s,row,label,'Primary',s.large?64:48);set(on,{absolute:true,x:0,y:0});show(s,on,key);s.actions[action]=off;s.actions[action+'Selected']=on;return row;}
export const descendants=id=>[native.nodes[id],...(native.nodes[id]?.children??[]).flatMap(descendants)].filter(Boolean);
export function init(){
 for(const [k,name]of Object.entries({main:'M3 · 25–30 · Customer review',states:'M3 · 25–30 · Required states',sheets:'M3 · 25–30 · Sheets and boundaries',studies:'M3 · 25–30 · Compact and enlarged',overview:'M3 · 25–30 · Six-screen overview'})){const as='m6Page_'+k;run('page.add',{name},as);pages[k]=as;run('page.setBackground',{color:'#303030'});}
 run('variable.createCollection',{name:'M3 · Receipt, custody, amendments and plan prototype'},'m6Collection');
 for(const [key,value]of Object.entries(fixture())){const as='m6v'+key;run('variable.create',{collection:ref('m6Collection'),name:'m6'+key,type:typeof value==='boolean'?'boolean':typeof value==='number'?'number':'string',value,description:'Synthetic prototype display/state only. O1/O3/O5/O6 remain unresolved; no live money, custody or entitlement effect.'},as);V[key]=as;}
}
const counts={};
const info={25:['HI-03','Payment details'],26:['HI-04','Bin washing'],27:['BK-14','Change booking'],28:['PL-01','Plans'],29:['PL-02','Configure plan'],30:['PL-03','Review plan']};
export function phone(number,groupName='state',variant='',input={},options={}){
 const compact=groupName==='compact',large=groupName==='large',w=compact?375:390,h=compact?667:844,g=compact?20:24,c=w-2*g,page=['main','overview'].includes(groupName)?pages[groupName]:['compact','large'].includes(groupName)?pages.studies:pages.states;
 const index=counts[groupName]??0;counts[groupName]=index+1;const x=(index%3)*454,y=Math.floor(index/3)*980+(large?2300:0);
 const [id,title]=info[number],root=frame(page,`${number} / ${id} · ${variant||title}`,w,h,{fill:C.Canvas,cornerRadius:30,clip:true,pluginData:{'dumpit.number':String(number),'dumpit.canonicalId':id,'dumpit.primary':String(groupName==='main'),'dumpit.status':'Pending owner review','dumpit.scope':'25–30 only;31+ and later roles/implementation held'}},x,y);
 const s={root,number:String(number),id,title,group:groupName,variant,w,h,g,c,large,compact,live:groupName==='main',f:fixture(input),input,actions:{},page};screens.push(s);if(s.live)main[number]=s;
 s.label=txt(page,'Review label',`${number} / ${id} · ${variant||title}`,w,14,20,'Medium',C.Text,x,y-88);
 s.annotation=txt(page,'Prototype review annotation',number===26?'Later service-state fixture; pickup media is unavailable.':number===27?'Automatic sample quote; O3/O6 remedies remain unresolved.':number>=28?'Illustrative package; O1/O4/O5/O6 assumptions in review notes.':'Synthetic records only; no provider connection.',w,12,16,'Regular',C.Supporting,x,y-64);set(s.annotation,{height:32,textAutoResize:'none',sizingV:'fixed'});
 txt(root,'System time','9:41',74,14,20,'Medium',C.Text,g,14);for(const[i,v]of[5,8,11].entries())node('rectangle','Signal',root,w-91+i*5,28-v,3,v,{fill:C.Text,cornerRadius:1});node('rectangle','Battery',root,w-62,17,24,11,{fill:'none',stroke:C.Text,strokeWeight:1,cornerRadius:3});node('rectangle','Battery fill',root,w-59,20,17,5,{fill:C.Text,cornerRadius:1});node('rectangle','Battery terminal',root,w-37,20,2,5,{fill:C.Text});node('rectangle','Gesture indicator',root,w/2-60,h-14,120,4,{fill:C.Text,cornerRadius:2});
 s.actions.back=inst(root,'Back',lib.buttons.Back,12,52,48,48);txt(root,'Heading',title,c,large?32:28,large?44:36,'Bold',C.Text,g,104);
 const top=large?164:152,nextH=large?64:56,secondH=large?56:48,summaryH=large?68:60;
 const end=options.nav?h-124:options.summary?h-(36+nextH+12+summaryH+14):options.two?h-(36+secondH+12+nextH+16):h-(36+nextH+16);
 s.viewport=frame(root,'Scrollable content',c,end-top,{clip:true,overflow:'vertical'},g,top);s.body=column(s.viewport,'Content',c,24,[0,0,32,0]);
 if(options.summary){s.summary=frame(root,'Contained total',c,summaryH,{fill:C.Surface,cornerRadius:16,stroke:C.Divider,strokeWeight:1},g,h-(36+nextH+12+summaryH));txt(s.summary,'Summary label',options.summaryLabel??'Package subtotal',144,large?18:14,large?26:20,'Medium',C.Supporting,16,20);s.amount=val(s,s.summary,'Summary amount',options.amountKey??'PlanTotalText',c-184,large?24:22,32,'SemiBold');set(s.amount,{x:168,y:large?18:14,textAlign:'right'});}
 if(!options.nav){const nextY=h-36-nextH-(options.two?secondH+12:0);s.actions.next=button(s,root,options.next??'Continue','Primary',nextH,g,nextY);if(options.actionKey){if(s.live)bind(s.actions.next,'componentProperties/Label',options.actionKey);else run('instance.setProperties',{ids:[ref(s.actions.next)],properties:{Label:s.f[options.actionKey]}});}if(options.two)s.actions.secondary=button(s,root,options.secondary??'Cancel','Text',secondH,g,h-36-secondH);}
 return s;
}
export function sheet(name,labels,family){const index=sheets.length,root=frame(pages.sheets,name,390,Math.max(300,100+labels.length*64),{fill:C.Surface,cornerRadius:24,stroke:C.ControlOutline,strokeWeight:1,clip:true},(index%3)*454,Math.floor(index/3)*820),s={root,name,family,actions:{}};sheets.push(s);txt(root,'Title',name,342,26,36,'Bold',C.Text,24,24);for(const [i,label]of labels.entries())s.actions[label]=button({large:false,c:342},root,label,'Secondary',56,24,88+i*64);return s;}
export function boundary(name,body,labels,x,y){const root=frame(pages.sheets,name,760,600,{fill:C.Surface,cornerRadius:24,stroke:C.ControlOutline,strokeWeight:1},x,y),actions={};txt(root,'Review boundary','REVIEW BOUNDARY · NOT APP UI',704,14,20,'Medium',C.Supporting,28,24);txt(root,'Title',name,704,28,38,'Bold',C.Text,28,64);txt(root,'Explanation',body,704,16,24,'Regular',C.Text,28,124);for(const [i,label]of labels.entries())actions[label]=button({large:false,c:704},root,label,'Secondary',56,28,224+i*68);return{root,actions};}
export function registry(extra={}){return{previous,lib,C,pages,vars:V,defaults:fixture(),inputs,screens,sheets,main,...extra};}
