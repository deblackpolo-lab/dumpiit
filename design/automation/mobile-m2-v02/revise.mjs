import fs from 'node:fs';
const dir='design/automation/mobile-m2-v02/';
const d=JSON.parse(fs.readFileSync(dir+'screen-ids.json'));
const n=JSON.parse(fs.readFileSync('design/automation/mobile-m2-07-12/native-inspection.json'));
const S=d.state, commands=[],changes=[];
const set=(id,props)=>commands.push({command:'node.set',params:{ids:[id],props}});
const root=as=>({$ref:as,field:'ids/0'}),ref=(as,id)=>({$ref:as,field:'map/'+id});
const va=(name,value)=>({type:'setVariable',variable:d.vars[name]??{$ref:name},value});
const nav=dest=>({type:'navigate',dest});
const link=(id,actions,trigger={type:'onClick'})=>commands.push({command:'proto.interaction.clear',params:{ids:[id]}},{command:'proto.interaction.add',params:{id,trigger,actions,transition:{type:'dissolve'},durationMs:160}});
function descendants(id){return[n.nodes[id],...(n.nodes[id]?.children??[]).flatMap(descendants)]}
function pageOf(id){let q=n.nodes[id];while(q?.parent)q=n.nodes[q.parent];return q?.id;}
const m2pages=new Set([1497,1549,1550,1551,1552]);
// Correct fixture content at its native source and overrides, without touching held pages.
for(const q of Object.values(n.nodes).filter(q=>m2pages.has(pageOf(q.id)))){
  if(q.characters!==undefined){
    let text=q.characters.replaceAll('Baatsona / Sector B','Spintex / Baatsona').replaceAll('Baatsona / Sector C','Spintex / Baatsona').replaceAll('Baatsona/Sector B','Spintex/Baatsona').replaceAll('Home · Baatsona','Home · Spintex / Baatsona');
    if(text==='Sector B')text='Baatsona';
    if(text==='Sector C')text='';
    if(q.id===3710)text='Community: Spintex';
    if(q.id===3724)text='Spintex';
    if([2828,4658].includes(q.id)||q.name.endsWith('/Area value')&&text==='Other area')text='Spintex / Baatsona';
    if(q.id===3276)text='8 Market Lane · Mensah Stores\nSpintex / Baatsona';
    if(q.id===4234)text='11 / CU-04 and CU-05: Editable schematic map and mock GPS/coverage. Community: Spintex; subarea: Baatsona. Address roads are fixture details, not service subareas or published coverage boundaries. Selecting a subarea cannot overrule contradictory coverage. OS permissions/settings are external review boundaries. Contact, landmark and access fields remain in the focused sheet.';
    if(q.characters==='Price not calculated yet'){text='';set(q.id,{characters:'',visible:false});changes.push({id:q.id,before:q.characters,after:'[removed]'});continue;}
    if(text!==q.characters){set(q.id,{characters:text});changes.push({id:q.id,before:q.characters,after:text});}
  }
  // Keep reusable property values consistent with the rendered child layers.
  if(q.type==='instance'&&q.props){const props={};for(const [k,v]of Object.entries(q.props)){if(typeof v==='string'){let value=v.replaceAll('Baatsona / Sector B','Spintex / Baatsona').replaceAll('Baatsona / Sector C','Spintex / Baatsona');if(q.id===3709&&k==='Label')value='Community: Spintex';if(q.id===3711&&k==='Label')value='Baatsona';if(q.id===3713&&k==='Label')value='';if(q.id===3723&&k==='Label')value='Spintex';if(value!==v)props[k]=value;}}if(Object.keys(props).length)commands.push({command:'instance.setProperties',params:{ids:[q.id],properties:props}});}
}
set(3709,{name:'Community: Spintex'});set(3711,{name:'Baatsona'});set(3723,{name:'Spintex'});
// The unsupported Sector C was only a mismatch fixture. It is not a configured option.
set(3713,{name:'Retired unsupported sector fixture',visible:false});commands.push({command:'proto.interaction.clear',params:{ids:[3713]}});set(3701,{height:288});
for(const s of [S.location_ambiguous,S.shopAmbiguous]){const label=descendants(s.root).find(q=>q.characters==='Sector B');set(label.id,{characters:'Outside'});}
for(const s of [S.location_outside,S.shopOutside]){const label=descendants(s.root).find(q=>q.characters==='Sector B');set(label.id,{characters:'Outside'});const area=descendants(s.root).find(q=>q.name.endsWith('/Area value'));set(area.id,{characters:'Spintex / Baatsona'});}
// Single eligible service is information, not a radio with nowhere else to go.
const summaryRoots=[];
for(const s of d.screens.filter(q=>q.number==='12')){
  const enabled=(n.nodes[s.root].children??[]).map(id=>n.nodes[id]).filter(q=>['Pay as you go','Included collection'].includes(q.name)&&q.interactions?.length);
  if(enabled.length!==1)continue;
  for(const row of n.nodes[s.root].children.map(id=>n.nodes[id]).filter(q=>['Pay as you go','Included collection'].includes(q.name))){
    commands.push({command:'proto.interaction.clear',params:{ids:[row.id]}});
    set(row.id,{name:row.name==='Pay as you go'?'Service summary · Pay as you go':'Plan eligibility summary',stroke:'#424242',pluginData:{'dumpit.semantics':'Noninteractive service/eligibility summary; not a selection control'}});
    for(const id of row.children??[]){const q=n.nodes[id];if(q.type==='ellipse')set(id,{visible:false});else if(q.type==='text')set(id,{x:16,width:row.width-32});}
    if(row.name==='Pay as you go'){const label=row.children.map(id=>n.nodes[id]).find(q=>q.type==='text');if(row.height===64)set(label.id,{y:20});}
  }
  summaryRoots.push(s.root);
}
for(const [name,type,value]of [['m2HomeAddressFilled','boolean',false],['m2AddressMethod','number',0],['m2LocationValidation','number',0],['m2EditingHome','boolean',false]])commands.push({command:'variable.create',as:name,params:{collection:d.aliasToId.contextCollection,name,type,value,description:'Prototype fixture only: retain current address/method/coverage through local navigation; no real geolocation or stored customer data.'}});
const extra=[['homeManualMismatch',S.location_manual_filled,2,454,13216,'Pickup point and subarea do not match.'],['homeManualOutside',S.location_manual_filled,3,908,13216,'Outside the service area.'],['shopManualMismatch',S.shopManual,2,0,14160,'Pickup point and subarea do not match.'],['shopManualOutside',S.shopManual,3,454,14160,'Outside the service area.']];
for(const [as,source,code,x,y,msg]of extra){commands.push({command:'edit.duplicate',as,params:{ids:[source.root],dx:0,dy:0,map:true}});set(root(as),{name:'11 · CU-04 · '+as,x,y,pluginData:{'dumpit.number':'11','dumpit.canonicalId':'CU-04','dumpit.primary':'false','dumpit.variant':as,'dumpit.fixture':'Retains address and Spintex/Baatsona selection while coverage remains blocked.'}});const cov=descendants(source.root).find(q=>q.name.endsWith('/Coverage'));set(ref(as,cov.id),{characters:msg});commands.push({command:'instance.swap',params:{ids:[ref(as,source.actions.save)],component:d.m1.library.buttons.Disabled}},{command:'proto.interaction.clear',params:{ids:[ref(as,source.actions.save)]}});}
// Add one enlarged pay-as-you-go study using the same summary, not an extra main screen.
commands.push({command:'edit.duplicate',as:'largePaygo',params:{ids:[S.pickup.root],dx:0,dy:0,map:true}});
commands.push({command:'node.reparent',params:{ids:[root('largePaygo')],parent:d.pages.studiesPage}});
set(root('largePaygo'),{name:'12 · BK-01 · enlarged pay-as-you-go summary',x:0,y:3488,pluginData:{'dumpit.number':'12','dumpit.canonicalId':'BK-01','dumpit.primary':'false','dumpit.variant':'enlarged pay-as-you-go summary'}});
for(const id of [1744,1750])set(ref('largePaygo',id),{fontSize:20,lineHeight:28,height:28});
set(ref('largePaygo',1745),{height:132});set(ref('largePaygo',1746),{fontSize:22,lineHeight:30,height:30});set(ref('largePaygo',1747),{fontSize:20,lineHeight:28,height:56});
set(ref('largePaygo',1750),{y:392});set(ref('largePaygo',1751),{y:436,height:72});set(ref('largePaygo',1754),{fontSize:20,lineHeight:28,height:28,y:22});
commands.push({command:'instance.swap',params:{ids:[ref('largePaygo',S.pickup.actions.next)],component:d.largeComponents['M2/Button/Large Primary']}});set(ref('largePaygo',S.pickup.actions.next),{y:704});
function mapRoute(){return {type:'conditional',blocks:[{expression:'m2Location == 2',actions:[{type:'conditional',blocks:[{expression:'m2ShopValidation == 2',actions:[nav(S.shopAmbiguous.root)]},{expression:'m2ShopValidation == 3',actions:[nav(S.shopOutside.root)]},{expression:'m2ShopValidation == 1',actions:[nav(S.shopDenied.root)]},{actions:[nav(S.shopEdit.root)]}]}]},{expression:'m2LocationValidation == 2',actions:[nav(S.location_ambiguous.root)]},{expression:'m2LocationValidation == 3',actions:[nav(S.location_outside.root)]},{expression:'m2EditingHome',actions:[nav(S.location_edit.root)]},{expression:'m2AccessComplete',actions:[nav(S.location_ready.root)]},{actions:[nav(S.location.root)]}]};}
function manualRoute(){return {type:'conditional',blocks:[{expression:'m2Location == 2',actions:[{type:'conditional',blocks:[{expression:'m2ShopValidation == 2',actions:[nav(root('shopManualMismatch'))]},{expression:'m2ShopValidation == 3',actions:[nav(root('shopManualOutside'))]},{actions:[nav(S.shopManual.root)]}]}]},{expression:'m2LocationValidation == 2',actions:[nav(root('homeManualMismatch'))]},{expression:'m2LocationValidation == 3',actions:[nav(root('homeManualOutside'))]},{expression:'m2HomeAddressFilled',actions:[nav(S.location_manual_filled.root)]},{expression:'m2EditingHome',actions:[nav(S.location_manual_filled.root)]},{expression:'m2AccessComplete',actions:[nav(S.location_manual_filled.root)]},{actions:[nav(S.location_manual.root)]}]};}
const editorReturn=()=>({type:'conditional',blocks:[{expression:'m2AddressMethod == 1',actions:[manualRoute()]},{actions:[mapRoute()]}]});
for(const s of d.screens.filter(s=>s.number==='11')){
 if(s.actions.map)link(s.actions.map,[va('m2AddressMethod',0),mapRoute()]);
 if(s.actions.manual)link(s.actions.manual,[va('m2AddressMethod',1),manualRoute()]);
}
for(const [as,source,code]of extra){link(ref(as,source.actions.map),[va('m2AddressMethod',0),mapRoute()]);link(ref(as,source.actions.manual),[va('m2AddressMethod',1),nav(root(as))]);if(source.actions.address)link(ref(as,source.actions.address),[nav(root(as))]);}
link(S.location_manual.actions.address,[va('m2HomeAddressFilled',true),nav(S.location_manual_filled.root)]);
link(S.location_manual_filled.actions.address,[va('m2HomeAddressFilled',true),nav(S.location_manual_filled.root)]);
link(S.location_manual_invalid.actions.address,[va('m2HomeAddressFilled',true),nav(S.location_manual_filled.root)]);
for(const q of Object.values(d.sheets).filter(q=>[3839,3876,4398,4434].includes(q.root)))link(q.done,[va('m2AccessComplete',true),editorReturn()]);
link(d.sheets.area.b,[editorReturn()]);
link(d.sheets.community.other,[va('m2LocationValidation',3),va('m2ShopValidation',3),editorReturn()]);
link(d.sheets.permission.secondary,[va('m2AddressMethod',1),manualRoute()]);
for(const s of d.screens.filter(s=>s.number==='11'&&s.actions.pin))link(s.actions.pin,[va('m2LocationValidation',0),va('m2ShopValidation',0),mapRoute()]);
for(const s of d.screens.filter(s=>s.number==='10')){
 if(s.actions.edit1)link(s.actions.edit1,[va('m2Location',1),va('m2EditingHome',true),va('m2HomeAddressFilled',true),va('m2AddressMethod',0),va('m2LocationValidation',0),va('m2AccessComplete',true),nav(S.location_edit.root)]);
 if(s.actions.edit2)link(s.actions.edit2,[va('m2Location',2),va('m2EditingHome',false),va('m2AddressMethod',0),va('m2ShopValidation',0),va('m2AccessComplete',true),nav(S.shopEdit.root)]);
 if(s.actions.add)link(s.actions.add,[va('m2Location',1),va('m2EditingHome',false),va('m2HomeAddressFilled',false),va('m2AddressMethod',0),va('m2LocationValidation',0),va('m2AccessComplete',false),nav(S.location.root)]);
}
// Existing outside-phone state starts set the corresponding retained context.
for(const q of Object.values(n.nodes).filter(q=>q.parent===d.gallery&&q.interactions?.length)){
 const actions=q.interactions[0].actions, dest=actions.find(a=>a.type==='navigate')?.dest;
 const matches=[[S.location_ambiguous.root,1,2],[S.location_outside.root,1,3],[S.shopAmbiguous.root,2,2],[S.shopOutside.root,2,3],[S.location_manual_filled.root,1,0],[S.shopManual.root,2,0]];
 const m=matches.find(v=>v[0]===dest);if(m)link(q.id,[...actions.filter(a=>a.type!=='navigate'),va('m2Location',m[1]),va('m2AddressMethod',dest===S.location_manual_filled.root||dest===S.shopManual.root?1:0),va('m2LocationValidation',m[2]),va('m2ShopValidation',m[2]),va('m2HomeAddressFilled',true),nav(dest)]);
}
fs.writeFileSync(dir+'revise-request.json',JSON.stringify({name:'batch',arguments:{document:5,label:'M2 v0.2 · Spintex/Baatsona hierarchy, service summary and retained editor context',commands}},null,2));
fs.writeFileSync(dir+'revision-plan.json',JSON.stringify({changes,summaryRoots,extra:extra.map(([as,source,code])=>({as,source:source.root,code})),newVariables:['m2HomeAddressFilled','m2AddressMethod','m2LocationValidation','m2EditingHome']},null,2));
console.log(JSON.stringify({commands:commands.length,textChanges:changes.length,summaryRoots}));

