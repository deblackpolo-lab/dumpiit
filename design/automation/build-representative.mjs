// Authoring recipe: editable FigCraft nodes, styles and prototype connections.
// This writes an MCP request; run it once against a verified blank document.
import { writeFile } from 'node:fs/promises';
const out = [];
const refs = {};
const colorNodes = new Map();
const typeNodes = new Map();
const C = {canvas:'#080808',panel:'#1C1C1C',raised:'#292929',outline:'#565656',white:'#F4F4F4',muted:'#BDBDBD',green:'#74D99C'};
const ref = name => ({$ref:name});
function cmd(command,params={},as){out.push({command,params,...(as?{as}:{})});}
function add(type,name,parent,x,y,width,height,props={},text){
  const key=`n${Object.keys(refs).length}`; refs[name]=key;
  cmd('node.create',{type,name,...(parent?{parent:ref(refs[parent])}:{}),x,y,width,height,props,...(text!==undefined?{text}:{}),select:false},key);
  if(props.fill && props.fill!=='none'){const a=colorNodes.get(props.fill)||[];a.push(ref(key));colorNodes.set(props.fill,a);}
  return name;
}
function frame(name,parent,x,y,w,h,fill=C.canvas,r=0,stroke){return add('frame',name,parent,x,y,w,h,{fill,cornerRadius:r,clip:true,...(stroke?{stroke,strokeWeight:1,strokeAlign:'inside'}:{})});}
function rect(name,p,x,y,w,h,fill=C.panel,r=0,stroke){return add('rectangle',name,p,x,y,w,h,{fill,cornerRadius:r,...(stroke?{stroke,strokeWeight:1,strokeAlign:'inside'}:{})});}
function text(name,p,value,x,y,w,size=16,weight='Regular',fill=C.white,lineHeight){
  add('text',name,p,x,y,w,24,{fill,fontFamily:'Inter',fontStyle:weight,fontSize:size,lineHeight:lineHeight||Math.round(size*1.4),textAutoResize:'height'},value);
  const token=`${size}-${weight}-${lineHeight||Math.round(size*1.4)}`;
  const a=typeNodes.get(token)||[];a.push(ref(refs[name]));typeNodes.set(token,a);
  return name;
}
function ellipse(name,p,x,y,w,h,fill,stroke){return add('ellipse',name,p,x,y,w,h,{fill,...(stroke?{stroke,strokeWeight:1.5}:{})});}
function path(name,p,d,fill,stroke,strokeWeight=1.5){const key=`n${Object.keys(refs).length}`;refs[name]=key;cmd('node.create',{type:'vector',name,parent:ref(refs[p]),path:d,props:{fill:fill||'none',...(stroke?{stroke,strokeWeight,strokeCap:'round',strokeJoin:'round'}:{})},select:false},key);return name;}
function button(name,p,label,x,y,w=342,primary=true){frame(name,p,x,y,w,56,primary?C.white:C.raised,16,primary?undefined:C.outline);text(name+'/Label',name,label,20,16,w-40,17,'Bold',primary?C.canvas:C.white,24);return name;}
function pill(name,p,label,x,y,w,success=false){frame(name,p,x,y,w,28,success?'#173523':C.raised,14);text(name+'/Label',name,label,10,5,w-20,12,'Regular',success?C.green:C.white,18);}
function line(name,p,x,y,w){rect(name,p,x,y,w,1,C.outline);}
function status(p){text(p+'/Time',p,'9:41',24,14,80,13,'Bold');text(p+'/Signal',p,'•••  ▰',295,14,70,13,'Bold');rect(p+'/Home indicator',p,132,827,126,4,C.white,2);}
function nav(p,items,active){frame(p+'/Navigation',p,16,742,358,74,C.panel,24,C.outline);const unit=358/items.length;items.forEach(([icon,label],i)=>{const color=i===active?C.white:C.muted;text(p+'/Nav icon '+i,p+'/Navigation',icon,i*unit,9,unit,21,'Regular',color,26);cmd('node.set',{ids:[ref(refs[p+'/Nav icon '+i])],props:{textAlign:'center'}});text(p+'/Nav '+label,p+'/Navigation',label,i*unit,42,unit,11,i===active?'Bold':'Regular',color,16);cmd('node.set',{ids:[ref(refs[p+'/Nav '+label])],props:{textAlign:'center'}});});}
function worker(p,x,y){
 const scene=frame(p+'/Illustration',p,x,y,146,174,'#00000000');
 ellipse(scene+'/Ground',scene,0,159,145,10,'#343434');
 path(scene+'/Back leg',scene,'M31 97 L48 99 L44 150 L29 151 Z','#666666',C.outline);
 path(scene+'/Front leg',scene,'M47 97 L62 96 L57 124 L68 149 L54 154 L39 125 Z','#373737','#686868');
 path(scene+'/Shoe left',scene,'M28 147 L43 148 L45 157 L25 157 Q22 154 28 147 Z',C.white,'#BDBDBD');
 path(scene+'/Shoe right',scene,'M54 149 L66 146 L78 154 Q79 158 72 159 L54 157 Z',C.white,'#BDBDBD');
 path(scene+'/Neck',scene,'M43 40 L57 39 L58 54 L43 55 Z','#939393');
 path(scene+'/Shirt',scene,'M39 48 Q31 48 27 61 L21 89 L34 93 L34 104 L65 101 L64 74 L75 77 L80 65 L61 49 L55 53 L45 52 Z','#E7E7E7','#ADADAD');
 path(scene+'/Arm left',scene,'M23 84 L34 87 L34 107 Q33 112 28 108 L23 98 Z','#959595','#BDBDBD');
 path(scene+'/Arm right',scene,'M73 68 L87 76 L106 67 Q110 66 111 70 L91 85 Q87 86 82 84 L68 78 Z','#A1A1A1','#C3C3C3');
 ellipse(scene+'/Head',scene,39,16,24,29,'#A0A0A0','#BDBDBD');
 path(scene+'/Hair',scene,'M39 29 Q33 18 43 12 Q58 7 65 23 L59 23 L55 18 L47 20 L44 30 Z','#343434','#686868');
 path(scene+'/Beard',scene,'M48 33 Q56 39 62 30 L60 41 L54 46 L48 42 Z','#454545');
 path(scene+'/Face',scene,'M52 27 L53 27 M60 27 L61 27 M56 31 L58 32','none','#343434',1.3);
 path(scene+'/Bin body',scene,'M84 105 L133 105 L128 155 L91 155 Z','#4B4B4B','#999999');
 rect(scene+'/Lid',scene,80,98,58,9,'#717171',3,'#B3B3B3');
 path(scene+'/Handle',scene,'M87 97 L86 86 L93 83 L97 96','none','#A8A8A8',3);
 ellipse(scene+'/Wheel',scene,120,145,16,19,'#202020','#8F8F8F');
 ellipse(scene+'/Hub',scene,125,150,6,9,'#747474');
 path(scene+'/Bag',scene,'M102 75 L108 70 L112 75 Q124 87 122 96 L98 96 Q93 88 102 75 Z','#D4D4D4','#909090');
 path(scene+'/Bag tie',scene,'M106 72 L103 67 L109 69 L115 65 L112 73','none','#E6E6E6');
 text(scene+'/Wordmark',scene,'DumpIt',91,116,40,8,'Bold',C.white,11);
 return scene;
}
cmd('page.rename',{name:'01 · Representative workflow check'});
cmd('page.setBackground',{color:'#333333'});

// CU-01 — customer home, with one clear booking action.
const cu=frame('CU-01 · Customer home',null,0,0,390,844,C.canvas,32);status(cu);
text('Customer/Brand',cu,'DumpIt',24,56,230,30,'Bold',C.white,38);
frame('Customer/Notifications',cu,318,56,48,48,C.panel,16,C.outline);text('Customer/Bell',cu,'♧',331,65,30,24);
text('Customer/Greeting',cu,'Hello, Ama',24,111,320,24,'Bold');
text('Customer/Location',cu,'Baatsona, Spintex',24,149,230,14,'Regular',C.muted);
text('Customer/Sample label',cu,'SAMPLE DATA',260,153,106,10,'Bold',C.muted,14);
frame('Customer/Next collection',cu,24,188,342,194,C.panel,24,C.outline);
text('Customer/Next label',cu,'Next collection',42,208,170,14,'Regular',C.muted);
text('Customer/Date',cu,'Friday, 20 Nov',42,241,186,23,'Bold',C.white,30);
text('Customer/Bin count',cu,'1 medium bin',42,281,166,14,'Regular',C.muted);
pill('Customer/Confirmed',cu,'Confirmed',42,324,100,true);
worker(cu,213,202);
button('Customer/Book pickup',cu,'Book a pickup                         →',24,402);
frame('Customer/Plan',cu,24,478,342,132,C.panel,24,C.outline);
text('Customer/Plan title',cu,'Monthly plan',42,494,280,14,'Regular',C.muted);
text('Customer/Plan balance',cu,'2 collections left',42,521,280,22,'Bold');
text('Customer/Plan entitlement',cu,'4 collections · Fridays',42,554,280,13,'Regular',C.muted);
for(let i=0;i<4;i++){ellipse('Customer/Entitlement '+i,cu,44+i*76,580,14,14,i<2?C.white:'none',C.muted);if(i<3)rect('Customer/Progress line '+i,cu,66+i*76,586,44,1,C.outline);}
frame('Customer/Assigned bin',cu,24,630,342,80,C.panel,22,C.outline);
text('Customer/Bin icon',cu,'▥',42,648,35,28);text('Customer/Bin title',cu,'Your bin · DMP-0148',90,647,248,15,'Bold');text('Customer/Bin ownership',cu,'Medium · DumpIt property',90,673,248,12,'Regular',C.muted);
nav(cu,[['⌂','Home'],['▦','Bookings'],['▱','Plans'],['○','Account']],0);

// DR-04 — an assigned company collection, separate from fulfilment.
const dr=frame('DR-04 · Assigned collection task',null,454,0,390,844,C.canvas,32);status(dr);
text('Driver/Role',dr,'DUMPIT DRIVER  /  SAMPLE DATA',24,57,342,11,'Bold',C.muted,16);
text('Driver/Heading',dr,"Today's work",24,82,342,28,'Bold');
text('Driver/Date',dr,'Friday, 20 November',24,126,342,14,'Regular',C.muted);
frame('Driver/Route',dr,24,166,342,94,C.panel,22,C.outline);
text('Driver/Route name',dr,'Baatsona route',42,183,300,18,'Bold');text('Driver/Route count',dr,'3 assigned stops · Vehicle DT-02',42,218,300,13,'Regular',C.muted);
frame('Driver/Task',dr,24,280,342,342,C.panel,24,C.outline);
pill('Driver/Stop',dr,'Stop 1 of 3',42,298,102);text('Driver/Reference',dr,'DI-1042',258,305,90,12,'Regular',C.muted);
text('Driver/Customer',dr,'Ama Mensah',42,344,300,23,'Bold');
text('Driver/Address',dr,'Plot 12, Baatsona\nSample address · Spintex',42,384,296,14,'Regular',C.muted,22);
line('Driver/Divider',dr,42,448,306);
text('Driver/Service',dr,'COLLECTION',42,468,260,11,'Bold',C.muted,16);
text('Driver/Bin',dr,'1 medium bin · DMP-0148',42,494,300,17,'Bold');
text('Driver/Instructions',dr,'Empty waste onsite.\nLeave the original bin here.',42,531,296,15,'Regular',C.white,24);
text('Driver/No washing',dr,'No washing selected',42,592,295,12,'Regular',C.muted,18);
button('Driver/Navigate',dr,'Open directions                     ↗',24,642,342,false);
text('Driver/Access note',dr,'Access note: bin by the front gate.',24,713,342,12,'Regular',C.muted,18);
nav(dr,[['⌂','Today'],['☷','Tasks'],['○','Account']],0);

// AW-03/04 — bookings and internal assignment on a usable desktop table.
const ad=frame('AW-03 · Bookings and internal assignment',null,908,0,1440,960,C.canvas,24);
frame('Admin/Sidebar',ad,0,0,216,960,'#121212');text('Admin/Brand',ad,'DumpIt',28,32,160,30,'Bold');text('Admin/Workspace',ad,'SUPER ADMIN',28,81,160,11,'Bold',C.muted,16);
const groups=['Overview','Operations','Customers','Fleet & bins','Catalogue','Finance','Stock & fuel','People','Reports','Settings'];
groups.forEach((label,i)=>{if(i===1)frame('Admin/Active nav',ad,16,132+i*52,184,44,C.raised,12,C.outline);text('Admin/Nav '+label,ad,label,32,145+i*52,165,14,i===1?'Bold':'Regular',i===1?C.white:C.muted);});
text('Admin/User',ad,'Owner workspace',28,878,170,14,'Bold');text('Admin/Data label',ad,'Synthetic records',28,906,170,12,'Regular',C.muted);
text('Admin/Breadcrumb',ad,'OPERATIONS / BOOKINGS',248,36,700,11,'Bold',C.muted,16);pill('Admin/Sample',ad,'SAMPLE DATA',1230,30,172);
text('Admin/Heading',ad,'Bookings',248,76,900,32,'Bold',C.white,42);text('Admin/Description',ad,'Confirmations, collections and bin returns stay separate.',248,129,1100,15,'Regular',C.muted);
const stats=[['3','Confirmed bookings'],['1','Needs assignment'],['1','Bin return outstanding']];stats.forEach(([n,label],i)=>{frame('Admin/Stat '+i,ad,248+i*386,182,366,108,C.panel,20,C.outline);text('Admin/Stat number '+i,ad,n,268+i*386,194,320,30,'Bold');text('Admin/Stat label '+i,ad,label,268+i*386,246,320,13,'Regular',C.muted);});
frame('Admin/Search',ad,248,320,422,48,C.panel,12,C.outline);text('Admin/Search placeholder',ad,'Search booking or customer',266,333,388,14,'Regular',C.muted);
frame('Admin/Area filter',ad,686,320,236,48,C.panel,12,C.outline);text('Admin/Area label',ad,'Baatsona, Spintex    ▾',704,333,210,14);
frame('Admin/Date filter',ad,938,320,238,48,C.panel,12,C.outline);text('Admin/Date label',ad,'20 Nov 2026          ▾',956,333,210,14);
frame('Admin/Filters',ad,1192,320,216,48,C.panel,12,C.outline);text('Admin/Filter label',ad,'All service states     ▾',1210,333,180,13);
frame('Admin/Bookings table',ad,248,392,1160,358,C.panel,20,C.outline);
rect('Admin/Table header',ad,249,393,1158,52,C.raised);
const cols=[['Booking / customer',268,220],['Collection',518,170],['Payment',724,118],['Service progress',874,212],['Internal assignment',1130,254]];
cols.forEach(([label,x,w],i)=>text('Admin/Column '+i,ad,label,x,410,w,12,'Bold',C.muted,18));
const rows=[
 ['DI-1042 · Ama Mensah','1 medium bin','20 Nov 2026','Paid','Confirmed','Kojo Asare','DT-02'],
 ['DI-1043 · Esi Owusu','1 medium bin','20 Nov 2026','Paid','Confirmed','Unassigned',''],
 ['DI-1044 · Kofi Adu','2 medium bins','13 Nov 2026','Paid','Collection complete','Return owed','Bin taken · washing pending']
];
rows.forEach((r,i)=>{const y=464+i*96;if(i)line('Admin/Row line '+i,ad,268,y-18,1120);text('Admin/Booking '+i,ad,r[0],268,y,234,14,'Bold');text('Admin/Bins '+i,ad,r[1],268,y+28,230,12,'Regular',C.muted);text('Admin/Collection '+i,ad,r[2],518,y+4,178,13);pill('Admin/Paid '+i,ad,r[3],724,y,64,true);text('Admin/Service '+i,ad,r[4],874,y,236,13,'Bold');if(i===2)text('Admin/Washing '+i,ad,r[6],874,y+28,236,11,'Regular',C.muted,16);text('Admin/Assignee '+i,ad,r[5],1130,y,240,14,i===1?'Regular':'Bold',i===1?C.muted:C.white);if(i===0)text('Admin/Vehicle '+i,ad,r[6],1130,y+28,100,12,'Regular',C.muted);});
frame('Admin/Assign button',ad,1248,582,132,40,C.white,10);text('Admin/Assign label','Admin/Assign button','Assign  →',16,10,108,14,'Bold',C.canvas,20);
text('Admin/Record count',ad,'3 sample records',268,718,300,12,'Regular',C.muted);
frame('Admin/Internal note',ad,248,778,1160,94,C.panel,18,C.outline);text('Admin/Internal heading',ad,'Assignment is internal',268,796,1100,15,'Bold');text('Admin/Internal copy',ad,'A paid booking is already confirmed for the customer. Assigning a driver does not complete the collection.',268,829,1100,14,'Regular',C.muted);
text('Admin/Policy note',ad,'Review note: prices, limits, returns and scheduling policies O1–O8 remain open. No live operations are connected.',248,901,1150,12,'Regular',C.muted);

// A small real booking destination verifies the customer's primary connection.
const bk=frame('BK-01 · Start pickup — representative destination',null,0,1080,390,844,C.canvas,32);status(bk);
button('Booking/Back',bk,'←  Back to Home',24,56,342,false);
text('Booking/Sample',bk,'SAMPLE DATA',24,140,342,11,'Bold',C.muted);
text('Booking/Heading',bk,'Plan your pickup',24,173,342,28,'Bold');
text('Booking/Intro',bk,'Choose how to arrange collection.',24,223,342,16,'Regular',C.muted);
frame('Booking/Location card',bk,24,279,342,92,C.panel,20,C.outline);text('Booking/Location label',bk,'PICKUP LOCATION',44,297,300,11,'Bold',C.muted);text('Booking/Location',bk,'Baatsona, Spintex',44,325,300,18,'Bold');
frame('Booking/Paygo',bk,24,395,342,100,C.panel,20,C.outline);text('Booking/Paygo title',bk,'Pay as you go',44,412,290,20,'Bold');text('Booking/Paygo detail',bk,'A single collection, priced automatically.',44,451,290,13,'Regular',C.muted);
frame('Booking/Plan choice',bk,24,515,342,110,C.panel,20,C.outline);text('Booking/Plan title',bk,'Use your plan',44,534,290,20,'Bold');text('Booking/Plan detail',bk,'2 of 4 monthly collections remaining.\nSelect an available Friday.',44,571,290,13,'Regular',C.muted,20);
text('Booking/Representative notice',bk,'Design check: this destination verifies navigation.\nThe complete booking flow follows in the\nprototype stage.',24,672,342,14,'Regular',C.muted,23);

// Internal assignment dialog, linked to a saved assigned-table variant below.
const assign=frame('AW-04 · Assign booking dialog',null,454,1080,480,508,C.panel,24,C.outline);
text('Assignment/Eyebrow',assign,'INTERNAL DISPATCH / SAMPLE DATA',28,28,420,11,'Bold',C.muted);
text('Assignment/Heading',assign,'Assign DI-1043',28,65,420,28,'Bold');text('Assignment/Customer',assign,'Esi Owusu · Baatsona · 20 Nov 2026',28,113,420,14,'Regular',C.muted);
text('Assignment/Driver label',assign,'Company driver',28,165,420,13,'Bold');frame('Assignment/Driver field',assign,28,195,424,56,C.raised,12,C.outline);text('Assignment/Driver value',assign,'Kojo Asare · authorised                      ▾',44,212,398,14);
text('Assignment/Vehicle label',assign,'Company vehicle',28,275,420,13,'Bold');frame('Assignment/Vehicle field',assign,28,305,424,56,C.raised,12,C.outline);text('Assignment/Vehicle value',assign,'DT-02 · available in this sample           ▾',44,322,398,14);
text('Assignment/Note',assign,'Customer confirmation stays unchanged.',28,383,424,13,'Regular',C.muted);
button('Assignment/Cancel',assign,'Cancel',28,426,132,false);button('Assignment/Confirm',assign,'Assign Kojo  →',176,426,276,true);

// Foundations live in the same native document; style links remain editable.
const fd=frame('Foundations · Review tokens and reusable controls',null,0,2100,934,660,C.canvas,24);
text('Foundations/Title',fd,'DumpIt / Design foundations',32,28,850,30,'Bold');text('Foundations/Subtitle',fd,'Representative check · proposed measurements · approved visual language',32,78,850,14,'Regular',C.muted);
Object.entries(C).forEach(([name,color],i)=>{const x=32+i*126;rect('Foundations/Swatch '+name,fd,x,134,106,64,color,12,name==='canvas'?C.outline:undefined);text('Foundations/Color '+name,fd,name,x,212,112,12,'Bold');text('Foundations/Hex '+name,fd,color,x,236,112,11,'Regular',C.muted);});
text('Foundations/Type',fd,'Inter / clear hierarchy',32,292,850,24,'Bold');text('Foundations/Type detail',fd,'32–30 / web title     28–24 / mobile title     17–16 / action and body     14–12 / supporting',32,338,860,14,'Regular',C.muted);
button('Foundations/Primary control',fd,'Primary action  →',32,390,270);button('Foundations/Secondary control',fd,'Secondary action',326,390,270,false);
text('Foundations/Spacing',fd,'Spacing  8 / 16 / 24 / 32     ·     Panel radius  20–24     ·     Main actions  56 high',32,478,860,14,'Regular',C.muted);
text('Foundations/Review boundaries',fd,'Mobile: 390 × 844, top and bottom safe areas reserved. Native platform, larger-text and\nresponsive variants follow in the complete prototypes. Reduced motion uses instant transitions.\nNo billing dates, prices, refund terms or return windows are approved by these sample scenes.',32,526,860,14,'Regular',C.muted,24);

// Native, named paint and typography styles are shared by the actual screens.
for(const [name,color] of Object.entries(C)){
 const nodes=colorNodes.get(color); if(!nodes?.length)continue;
 cmd('style.create',{type:'paint',name:'DumpIt/'+name,from:nodes[0]},'color_'+name);
 cmd('style.apply',{ids:nodes,style:ref('color_'+name),target:'fill'});
}
for(const [token,nodes] of typeNodes){const alias='type_'+token.replaceAll('-','_');cmd('style.create',{type:'text',name:'DumpIt/Inter/'+token,from:nodes[0]},alias);cmd('style.apply',{ids:nodes,style:ref(alias)});}

// Prototype connections intentionally stop short of real service side effects.
cmd('proto.interaction.add',{id:ref(refs['Customer/Book pickup']),dest:ref(refs[bk]),transition:{type:'instant'}});
cmd('proto.interaction.add',{id:ref(refs['Booking/Back']),dest:ref(refs[cu]),transition:{type:'instant'}});
cmd('proto.interaction.add',{id:ref(refs['Admin/Assign button']),action:{type:'openOverlay',dest:ref(refs[assign]),position:'center',background:'#00000099',close_on_outside:true},transition:{type:'instant'}});
cmd('proto.interaction.add',{id:ref(refs['Assignment/Cancel']),action:{type:'closeOverlay'},transition:{type:'instant'}});
cmd('proto.flow.add',{start:ref(refs[cu]),name:'Customer · booking entry'});
cmd('proto.flow.add',{start:ref(refs[dr]),name:'Driver · assigned task'});
cmd('proto.flow.add',{start:ref(refs[ad]),name:'Admin · internal assignment'});
cmd('proto.settings',{device:'None',background:'#161616'});

await writeFile(new URL('./build-requests.json',import.meta.url),JSON.stringify({name:'batch',arguments:{label:'DumpIt representative design and foundations',commands:out}},null,2));
await writeFile(new URL('./design-aliases.json',import.meta.url),JSON.stringify(refs,null,2));
console.log(`Prepared ${out.length} native commands for ${Object.keys(refs).length} editable layers.`);
