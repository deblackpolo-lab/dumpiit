import {readFile,writeFile} from 'node:fs/promises';
const commands=[];const names={};let serial=0;
const ref=n=>({$ref:n});
const cmd=(command,params={},as)=>commands.push({command,params,...(as?{as}:{})});
function node(type,name,parent,x,y,width,height,props={},characters){const a='m'+serial++;names[name]=a;cmd('node.create',{type,name,...(parent?{parent:ref(parent)}:{}),x,y,width,height,props,select:false,...(characters===undefined?{}:{text:characters})},a);return a;}
function text(name,p,value,x,y,w,size=16,weight='Regular',color='#F6F6F6',height=24){return node('text',name,p,x,y,w,height,{fill:color,fontFamily:'Poppins',fontStyle:weight,fontSize:size,lineHeight:height,textAutoResize:'height'},value);}
function component(name,x,y,w,h,fill='none',radius=0,extra={}){return node('component',name,null,x,y,w,h,{fill,cornerRadius:radius,...extra});}
function prop(c,name,layer,def){cmd('component.addProperty',{id:ref(c),name,type:'text',layer:ref(layer),default:def});}
cmd('page.add',{name:'M1 · Components · reference-led system'});
cmd('page.setBackground',{color:'#303030'});
text('M1/Library title',null,'DumpIt / mobile foundations',0,-120,1160,32,'Bold','#F6F6F6',42);
text('M1/Library note',null,'Proposed for review · 01–06 only · Poppins · 4/8 spacing · native controls · monochrome + success green',0,-62,1200,16,'Regular','#B9B9B9');
const palette={Canvas:'#070707',Surface:'#191919',Raised:'#242424',Text:'#F6F6F6',Supporting:'#B9B9B9',Placeholder:'#A3A3A3',ControlOutline:'#6F6F6F',Divider:'#424242',Success:'#67D578'};
let i=0;for(const [key,color]of Object.entries(palette)){const x=i++*134;const sw=node('rectangle','M1/Swatch/'+key,null,x,0,112,56,{fill:color,cornerRadius:12});text('M1/Swatch name/'+key,null,key,x,68,126,12,'Medium','#F6F6F6',18);cmd('style.create',{type:'paint',name:'M1/'+key,from:ref(sw)},'paint_'+key);}
const roles={Brand:[30,'Bold',40],Heading:[28,'Bold',36],Section:[22,'SemiBold',30],Body:[16,'Regular',24],Action:[16,'SemiBold',24],Label:[14,'Medium',20],Supporting:[14,'Regular',20],Tab:[12,'Medium',18]};
i=0;for(const [key,[size,weight,lh]]of Object.entries(roles)){const t=text('M1/Type/'+key,null,key,0,160+i*54,320,size,weight,'#F6F6F6',lh);cmd('style.create',{type:'text',name:'M1/'+key,from:ref(t)},'type_'+key);i++;}
// All glyph geometry is read from the official Tabler outline SVG assets.
const icons={};let ix=0;
for(const name of ['home','calendar','stack-2','user','bell','arrow-left','arrow-right','shield-lock','check','exclamation-circle','x','mail']){
 const c=component('M1/Icon/'+name,380+(ix%6)*92,620+Math.floor(ix/6)*100,24,24);ix++;icons[name]=c;
 const svg=await readFile(new URL(`../../assets/tabler-outline/${name}.svg`,import.meta.url),'utf8');
 let n=0;for(const match of svg.matchAll(/<(path|circle|rect|line|polyline|polygon)\b([^>]*?)\/?\s*>/g)){
  const tag=match[1],attrs=Object.fromEntries([...match[2].matchAll(/([\w-]+)="([^"]*)"/g)].map(m=>[m[1],m[2]]));if(attrs.stroke==='none')continue;
  const f=k=>Number(attrs[k]??0);let d=attrs.d;
  if(tag==='circle'){const cx=f('cx'),cy=f('cy'),r=f('r');d=`M${cx-r} ${cy} a${r} ${r} 0 1 0 ${r*2} 0 a${r} ${r} 0 1 0 ${-r*2} 0`;}
  if(tag==='line')d=`M${f('x1')} ${f('y1')} L${f('x2')} ${f('y2')}`;
  if(tag==='rect'){const x=f('x'),y=f('y'),w=f('width'),h=f('height'),r=f('rx');d=`M${x+r} ${y} H${x+w-r} Q${x+w} ${y} ${x+w} ${y+r} V${y+h-r} Q${x+w} ${y+h} ${x+w-r} ${y+h} H${x+r} Q${x} ${y+h} ${x} ${y+h-r} V${y+r} Q${x} ${y} ${x+r} ${y}`;}
  if(tag==='polyline'||tag==='polygon')d='M'+attrs.points.replaceAll(' ',' L')+(tag==='polygon'?' Z':'');
  if(d)cmd('node.create',{type:'vector',name:'Tabler/'+name+'/'+n++,parent:ref(c),path:d,props:{fill:'none',stroke:'#F6F6F6',strokeWeight:2,strokeCap:'round',strokeJoin:'round'},select:false});
 }
}
const buttons={};
for(const [index,[state,fill,fg,stroke]]of Object.entries([['Primary','#F6F6F6','#070707',null],['Pressed','#DADADA','#070707',null],['Loading','#3A3A3A','#B9B9B9',null],['Disabled','#242424','#A3A3A3','#424242'],['Secondary','#191919','#F6F6F6','#6F6F6F']])){
 const c=component('M1/Button/'+state,380,150+Number(index)*78,342,56,fill,16,{layout:'horizontal',padding:[16,20,16,20],gap:8,mainAlign:'center',crossAlign:'center',...(stroke?{stroke,strokeWeight:1}:{})});
 const label=text('M1/Button/'+state+'/Label',c,state==='Loading'?'Please wait…':'Continue',0,0,260,16,'SemiBold',fg,24);cmd('node.set',{ids:[ref(label)],props:{sizingH:'hug',textAutoResize:'widthAndHeight'}});prop(c,'Label',label,state==='Loading'?'Please wait…':'Continue');buttons[state]=c;
 cmd('node.set',{ids:[ref(c)],props:{description:`Shared ${state.toLowerCase()} action. 56-point control; stable bounds. State is conveyed with appearance and action semantics, not colour alone.`}});
}
const link=component('M1/Button/Text',760,150,180,48,'none',12,{layout:'horizontal',padding:[12,8,12,8],mainAlign:'center',crossAlign:'center'});const linkLabel=text('M1/Button/Text/Label',link,'Text action',0,0,160,14,'Medium','#F6F6F6',20);cmd('node.set',{ids:[ref(linkLabel)],props:{sizingH:'hug',textAutoResize:'widthAndHeight'}});prop(link,'Label',linkLabel,'Text action');buttons.Text=link;
const back=component('M1/Button/Back',760,228,48,48,'none',14);cmd('instance.create',{component:ref(icons['arrow-left']),parent:ref(back),x:12,y:12});buttons.Back=back;
const fields={};for(const [index,[name,stroke]]of Object.entries([['Default','#6F6F6F'],['Focused','#F6F6F6'],['Error','#F6F6F6']])){
 const c=component('M1/Field/Email/'+name,760,310+Number(index)*118,342,84,'none',0,{layout:'vertical',gap:8,crossAlign:'min'});
 text('M1/Field/'+name+'/Label',c,'Email address',0,0,342,14,'Medium','#F6F6F6',20);
 const input=node('frame','M1/Field/'+name+'/Input',c,0,0,342,56,{fill:'#191919',cornerRadius:14,stroke,strokeWeight:name==='Default'?1:2,layout:'horizontal',padding:[16,16,16,16],crossAlign:'center',sizingH:'fill'});
 const value=text('M1/Field/'+name+'/Value',input,'name@example.com',0,0,310,16,'Regular',name==='Default'?'#A3A3A3':'#F6F6F6',24);cmd('node.set',{ids:[ref(value)],props:{sizingH:'fill'}});prop(c,'Value',value,'name@example.com');fields[name]=c;
}
const code=component('M1/Field/VerificationCode',0,730,342,56,'none',0,{layout:'horizontal',gap:8});
for(let i=0;i<6;i++){const box=node('frame','M1/Code/Cell '+i,code,0,0,50.33,56,{fill:'#191919',stroke:'#6F6F6F',strokeWeight:1,cornerRadius:12,layout:'horizontal',crossAlign:'center',mainAlign:'center',sizingH:'fill'});const digit=text('M1/Code/Digit '+i,box,'–',0,0,30,22,'Medium','#F6F6F6',30);cmd('node.set',{ids:[ref(digit)],props:{sizingH:'hug',textAutoResize:'widthAndHeight'}});prop(code,'Digit'+(i+1),digit,'–');}
cmd('node.set',{ids:[ref(code)],props:{description:'One native verification-code input, visually segmented. Allow full-code paste, OS one-time-code autofill, numeric keyboard and a descriptive accessible label. Cells are not separate focus stops.'}});
const art=component('M1/Illustration/Verification character',1180,150,342,342,'none');cmd('image.place',{path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/assets/dumpit-verification-character-v2.png',parent:ref(art),x:0,y:0,width:342,height:342,name:'Approved-direction illustration',mode:'fit'},'artImage');cmd('node.set',{ids:[ref('artImage')],props:{constraints:{horizontal:'scale',vertical:'scale'}}});
const bag=component('M1/Illustration/Rubbish bag',1180,560,28,34,'none');cmd('node.create',{type:'vector',parent:ref(bag),name:'Bag',path:'M10 9 L8 3 L13 5 L19 1 L17 10 C21 14 28 23 26 30 C25 33 3 33 2 30 C0 23 6 15 10 9 Z',props:{fills:[{type:'linearGradient',stops:['#D5D5D5','#777777']}],stroke:'#C3C3C3',strokeWeight:1},select:false});
const inventory={icons,buttons,fields,code,art,bag,palette,roles};
await writeFile(new URL('./foundations-request.json',import.meta.url),JSON.stringify({name:'batch',arguments:{label:'M1 mobile foundations and reusable components',document:2,commands}},null,2));
await writeFile(new URL('./foundation-aliases.json',import.meta.url),JSON.stringify({inventory,names},null,2));
console.log(`Prepared ${commands.length} foundation commands. Existing page and styles are untouched.`);
