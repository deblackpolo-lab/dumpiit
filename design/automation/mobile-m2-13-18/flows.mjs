import fs from 'node:fs';const dir='design/automation/mobile-m2-13-18/',d=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),S=d.state,V=d.vars,commands=[];
const ref=a=>typeof a==='number'?a:{$ref:a},run=(command,params,as)=>commands.push({command,params,...(as?{as}:{})});
const set=(id,props)=>run('node.set',{ids:[id],props});
const extras={Started:false,NoTemp:true,PickupDetail:'Included transport',BoxDetail:'Upgrade · +GH₵ 24',PickupOpacity:100,BoxOpacity:100,D1Detail:'Regular collection',D2Detail:'Regular collection',D3Detail:'Custom date · +GH₵ 15',D1Opacity:100,D2Opacity:100,D3Opacity:100,R1Detail:'09:00–12:00',R2Detail:'13:00–16:00',R1Opacity:100,R2Opacity:100};
for(const [k,v]of Object.entries(extras)){const as='bk_extra_'+k;run('variable.create',{collection:d.aliasToId.bk_collection,name:'bk'+k,type:typeof v==='string'?'string':typeof v==='boolean'?'boolean':'number',value:v,description:'Prototype display/revalidation state only.'},as);V[k]=ref(as);}
const a=(key,value)=>({type:'setVariable',variable:V[key],value}),e=(key,expression)=>({type:'setVariable',variable:V[key],expression}),nav=dest=>({type:'navigate',dest}),cond=blocks=>({type:'conditional',blocks});
const msg=text=>a('Feedback',text),when=(expression,actions)=>cond([{expression,actions}]);
const link=(id,actions,trigger={type:'onClick'})=>{run('proto.interaction.clear',{ids:[id]});run('proto.interaction.add',{id,trigger,actions,transition:{type:'dissolve'},durationMs:120});};
function appendSummary(key,amount,text){return when(amount+' > 0',[cond([{expression:'bk'+key+" == ''",actions:[e(key,"'' + "+amount+" + ' "+text+"'")]},{actions:[e(key,'bk'+key+" + ', ' + "+amount+" + ' "+text+"'")]}])]);}
function recalc(){const z=[];
 z.push(e('BinCount','bkSmall + bkMedium + bkLarge'),e('HasSmall','bkSmall > 0'),e('HasMedium','bkMedium > 0'),e('HasLarge','bkLarge > 0'),e('HasLoose','bkLoose'),e('HasLoad','bkBinCount > 0 || (bkLoose && bkItems > 0)'),e('NeedsVehicle','bkLoose || bkBulky'),e('Score','bkSmall + 2*bkMedium + 3*bkLarge'));
 z.push(when('bkLoose',[e('Score','bkScore + bkItems')]),when('bkLoose && bkLargestCm > 120',[e('Score','bkScore + 4')]),when('bkBulky',[e('Score','bkScore + 4')]));
 for(const [k,count]of [['S','Small'],['M','Medium'],['L','Large']]){
  z.push(when('bkWash'+k+' > bk'+count,[e('Wash'+k,'bk'+count),msg('Washing choices changed with the selected bins.')]));
  z.push(when('bkTemp'+k+' > bkWash'+k,[e('Temp'+k,'bkWash'+k),msg('Replacement quantity reduced. Review the fee.')]));
  z.push(when('bkTemp'+k+' > bkStock'+k,[e('Temp'+k,'bkStock'+k),msg('Replacement stock changed. Review the quantity.')]));
 }
 z.push(e('WashCount','bkWashS + bkWashM + bkWashL'),e('HasWash','bkWashCount > 0'),e('HasWashSmall','bkWashS > 0'),e('HasWashMedium','bkWashM > 0'),e('HasWashLarge','bkWashL > 0'),e('NoWashing','bkWashCount == 0'),e('AllWashing','bkWashCount > 0 && bkWashCount == bkBinCount'));
 z.push(when('bkWashCount == 0',[a('TempS',0),a('TempM',0),a('TempL',0),a('Return',0)]));
 z.push(e('TempCount','bkTempS + bkTempM + bkTempL'),e('HasTemp','bkTempCount > 0'),e('NoTemp','bkTempCount == 0'));
 z.push(e('PickupCompatible','bkScore <= 8'),e('BoxCompatible','bkScore <= 16'),e('AnyVehicle','bkScore <= 16'),e('NoVehicle','bkScore > 16'));
 z.push(when('bkNeedsVehicle && bkVehicle == 0 && bkScore > 8',[a('Vehicle',-1),msg('Pickup no longer fits. Choose compatible transport.')]));
 z.push(when('bkNeedsVehicle && bkScore > 16',[a('Vehicle',-1),msg('No compatible vehicle. Reduce the load.')]));
 z.push(when('!bkNeedsVehicle && bkVehicle != 0',[a('Vehicle',0),msg('Vehicle upgrade removed for ordinary collection.')]));
 z.push(e('PickupSelected','bkVehicle == 0'),e('BoxSelected','bkVehicle == 1'));
 z.push(cond([{expression:'bkPickupCompatible',actions:[a('PickupDetail','Included transport'),a('PickupOpacity',100)]},{actions:[a('PickupDetail','Unavailable for this load'),a('PickupOpacity',42)]}]),cond([{expression:'bkBoxCompatible',actions:[a('BoxDetail','Upgrade · +GH₵ 24'),a('BoxOpacity',100)]},{actions:[a('BoxDetail','Unavailable for this load'),a('BoxOpacity',42)]}]));
 z.push(e('D1Available','bkDatesAvailable && bkScore <= 12'),e('D2Available','bkDatesAvailable && bkScore <= 16'),e('D3Available','bkDatesAvailable && bkScore <= 10'));
 for(const[k,text]of [['D1','Regular collection'],['D2','Regular collection'],['D3','Custom date · +GH₵ 15']])z.push(cond([{expression:'bk'+k+'Available',actions:[a(k+'Detail',text),a(k+'Opacity',100)]},{actions:[a(k+'Detail','Unavailable'),a(k+'Opacity',42)]}]));
 z.push(when('(bkDate == 1 && !bkD1Available) || (bkDate == 2 && !bkD2Available) || (bkDate == 3 && !bkD3Available)',[a('Date',0),a('Return',0),msg('Your date no longer fits. Choose an available date.')]));
 z.push(e('Return2Available','bkReturnsAvailable && bkDate != 2'));
 z.push(when('(bkReturn == 1 && !bkReturnsAvailable) || (bkReturn == 2 && !bkReturn2Available)',[a('Return',0),msg('The return time changed. Choose another.')]));
 z.push(cond([{expression:'bkReturnsAvailable',actions:[a('R1Detail','09:00–12:00'),a('R1Opacity',100)]},{actions:[a('R1Detail','Unavailable'),a('R1Opacity',42)]}]),cond([{expression:'bkReturn2Available',actions:[a('R2Detail','13:00–16:00'),a('R2Opacity',100),a('Return2Detail','Available')]},{actions:[a('R2Detail','Unavailable'),a('R2Opacity',42),a('Return2Detail','Unavailable for this collection')]}]));
 z.push(cond([{expression:'bkFunding == 1',actions:[a('Collection',0)]},{actions:[e('Collection','12*bkSmall + 20*bkMedium + 32*bkLarge')]}]),when('bkLoose',[e('Collection','bkCollection + 10*bkItems')]),when('bkLoose && bkLargestCm > 120',[e('Collection','bkCollection + 20')]),when('bkGarden',[e('Collection','bkCollection + 10')]),when('bkBulky',[e('Collection','bkCollection + 30')]));
 z.push(cond([{expression:'bkVehicle == 1 && bkNeedsVehicle',actions:[a('VehicleFee',24)]},{actions:[a('VehicleFee',0)]}]),cond([{expression:'bkDate == 3',actions:[a('DateFee',15)]},{actions:[a('DateFee',0)]}]),e('WashFee','4*bkWashS + 7*bkWashM + 10*bkWashL'),e('TempFee','5*bkTempS + 8*bkTempM + 12*bkTempL'),e('Total','bkCollection + bkVehicleFee + bkDateFee + bkWashFee + bkTempFee'));
 z.push(cond([{expression:'bkFunding == 1 && bkTotal == 0',actions:[a('PriceText','Collection covered')]},{expression:'bkFunding == 1',actions:[e('PriceText',"'Extras · GH₵ ' + bkTotal")]},{actions:[e('PriceText',"'Draft subtotal · GH₵ ' + bkTotal")]}]));
 for(const k of ['Small','Medium','Large','Items','WashS','WashM','WashL','TempS','TempM','TempL'])z.push(e(k+'T',"'' + bk"+k));
 z.push(a('BinsText',''));for(const[size,label]of [['Small','small'],['Medium','medium'],['Large','large']])z.push(appendSummary('BinsText','bk'+size,label));z.push(when("bkBinsText == ''",[a('BinsText','No bins')]));
 z.push(cond([{expression:'bkLoose',actions:[e('LooseText',"'Loose load · ' + bkItems + ' items · ' + bkLargestCm + ' cm longest'")]},{actions:[a('LooseText','')]}]));
 z.push(a('OriginalsText',''));for(const[k,label]of [['S','Small'],['M','Medium'],['L','Large']])z.push(when('bkWash'+k+' > 0',[cond([{expression:"bkOriginalsText != ''",actions:[e('OriginalsText',"bkOriginalsText + '\\n'")]}]),cond([{expression:'bkWash'+k+' == 1',actions:[e('OriginalsText',"bkOriginalsText + '"+label+' · DMP-'+k+"01'")]},{actions:[e('OriginalsText',"bkOriginalsText + '"+label+' · DMP-'+k+'01 / '+k+"02'")]}])]));
 z.push(cond([{expression:'bkTempCount > 0',actions:[e('TempText',"'Temporary replacements · ' + bkTempCount")]},{actions:[a('TempText','No temporary replacements')]}]),e('WashPriceText',"'Washing · GH₵ ' + bkWashFee"),e('TempPriceText',"'Temporary bins · GH₵ ' + bkTempFee"));
 z.push(cond([{expression:'bkFunding == 1',actions:[a('Context','Included collection')]},{expression:'bkFunding == 2',actions:[a('Context','Additional service')]},{actions:[a('Context','Pay as you go')]}]),cond([{expression:'bkLocation == 2',actions:[e('Context',"'Shop · Spintex / Baatsona\\nMensah Stores · ' + bkContext")]},{actions:[e('Context',"'Home · Spintex / Baatsona\\n' + bkContext")]}]));
 z.push(cond([{expression:'bkDate == 1',actions:[a('DateText','Fri 20 Nov 2026')]},{expression:'bkDate == 2',actions:[a('DateText','Fri 27 Nov 2026')]},{expression:'bkDate == 3',actions:[a('DateText','Tue 24 Nov 2026 · custom')]},{actions:[a('DateText','Choose a collection date')]}]),cond([{expression:'bkReturn == 1',actions:[a('ReturnText','Mon 30 Nov · 09:00–12:00')]},{expression:'bkReturn == 2',actions:[a('ReturnText','Wed 2 Dec · 13:00–16:00')]},{actions:[a('ReturnText','Choose a return appointment')]}]));
 for(const[k,num]of [['D1',1],['D2',2],['D3',3]])z.push(e(k+'Selected','bkDate == '+num));z.push(e('R1Selected','bkReturn == 1'),e('R2Selected','bkReturn == 2'));
 return z;
}
function mutation(actions){const navigation=q=>['navigate','closeOverlay'].includes(q.type);return[msg(''),...actions.filter(q=>!navigation(q)),...recalc(),...actions.filter(navigation)];}
function core(num){return S['main'+num].root;}
function quantity(key,limit){return cond([{expression:'bk'+key+' < '+limit,actions:mutation([e(key,'bk'+key+' + 1')])},{actions:[msg(key.startsWith('Temp')?'Only the available washed-bin quantity can be replaced.':'Choose a whole quantity within the available range.')]}]);}
const bind=(id,field,key)=>run('variable.bind',{ids:[id],field,variable:V[key]});
const child=(parent,name)=>d.nodes.find(q=>q.parent===parent&&q.name===name)?.id;
for(const s of d.screens.filter(s=>s.live)){
 for(const key of ['Small','Medium','Large','Items','WashS','WashM','WashL','TempS','TempM','TempL']){
  if(s.actions[key+'Plus']){let limit=key==='Items'?'12':key.startsWith('Wash')?'bk'+({S:'Small',M:'Medium',L:'Large'}[key.at(-1)]):'2';link(s.actions[key+'Plus'],[quantity(key,limit)]);link(s.actions[key+'Minus'],[cond([{expression:'bk'+key+' > '+(key==='Items'?'1':'0'),actions:mutation([e(key,'bk'+key+' - 1')])},{actions:[msg('Choose a whole quantity within the available range.')]}])]);}
 }
 const k=s.number;
 if(k==='13'){
  link(s.actions.bins,[msg(''),nav(core(13))]);link(s.actions.loose,mutation([a('Loose',true),nav(S.loose.root)]));
  if(s.actions.looseOnly)link(s.actions.looseOnly,mutation([a('Small',0),a('Medium',0),a('Large',0),a('Loose',true)]));
  if(s.actions.removeLoose)link(s.actions.removeLoose,mutation([a('Loose',false),a('Bulky',false),nav(core(13))]));
  if(s.actions.largest)link(s.actions.largest,mutation([cond([{expression:'bkLargestCm == 60',actions:[a('LargestCm',180),a('LargestText','180 cm · sofa')]},{actions:[a('LargestCm',60),a('LargestText','60 cm · moving boxes')]}])]));
  link(s.actions.next,[cond([{expression:'bkSmall < 0 || bkMedium < 0 || bkLarge < 0 || bkSmall > 2 || bkMedium > 2 || bkLarge > 2',actions:[msg('Choose a whole quantity from 0 to 2.')]},{expression:'bkBinCount == 0 && !bkLoose',actions:[msg('Choose bins, a loose load, or both.')]},{actions:[msg(''),...recalc(),nav(core(14))]}])]);
  link(s.actions.back,[cond([{expression:'bkFunding == 1',actions:[nav(d.old.state.pickup_included.root)]},{expression:'bkFunding == 2',actions:[nav(d.old.state.pickup_additional.root)]},{expression:'bkLocation == 2',actions:[nav(d.old.state.pickup_shop.root)]},{actions:[nav(d.old.state.pickup.root)]}])]);
 }
 if(k==='14'){
  for(const key of ['General','Garden','Bulky'])link(s.actions[key.toLowerCase()],mutation([e(key,'!bk'+key)]));
  link(s.actions.unsupported,[msg('This material is not available. Choose supported contents.')]);link(s.actions.notes,[a('NotesText','Moving boxes and bags; longest item 60 cm'),msg('')]);
  link(s.actions.next,[cond([{expression:'!bkGeneral && !bkGarden && !bkBulky',actions:[msg('Select waste contents.')]},{expression:'bkGarden && bkBulky',actions:[msg('These contents need separate requests.')]},{expression:'bkBulky && !bkLoose',actions:[msg('Add a loose load to include bulky items.')]},{expression:"bkLoose && bkNotesText == ''",actions:[msg('Describe the loose load before continuing.')]},{expression:'bkFunding == 1 && bkLoose',actions:[msg('Choose a separate service for this load.')]},{actions:[msg(''),...recalc(),cond([{expression:'bkNeedsVehicle',actions:[nav(core(15))]},{actions:[nav(core(16))]}])]}])]);
  link(s.actions.back,[msg(''),cond([{expression:'bkLoose',actions:[nav(S.loose.root)]},{actions:[nav(core(13))]}])]);
 }
 if(k==='15'){
  link(s.actions.pickup,[cond([{expression:'bkPickupCompatible',actions:mutation([a('Vehicle',0)])},{actions:[msg('Pickup is not compatible with this load.')]}])]);link(s.actions.van,[cond([{expression:'bkBoxCompatible',actions:mutation([a('Vehicle',1)])},{actions:[msg('No compatible vehicle. Reduce the load.')]}])]);
  link(s.actions.next,[cond([{expression:'bkVehicle < 0 || !bkBoxCompatible || (bkVehicle == 0 && !bkPickupCompatible)',actions:[msg('Choose compatible transport or reduce the load.')]},{actions:[msg(''),nav(core(16))]}])]);link(s.actions.back,[msg(''),nav(core(14))]);
 }
 if(k==='16'){
  for(const[i,key]of [1,2,3].entries())link(s.actions['date'+key],[cond([{expression:'bkD'+key+'Available',actions:mutation([a('Date',key)])},{actions:[msg('This date is unavailable. Choose another.')]}])]);
  link(s.actions.dateUnavailable,[msg('This date is unavailable. A premium cannot reserve it.')]);
  link(s.actions.next,[cond([{expression:'bkDate == 0',actions:[msg('Choose an available collection date.')]},{expression:'bkDate == 3 && bkFunding == 1',actions:[msg('Choose a regular date for this service.')]},{expression:'bkBinCount == 0',actions:[msg(''),nav(d.boundary)]},{actions:[msg(''),nav(core(17))]}])]);link(s.actions.back,[msg(''),cond([{expression:'bkNeedsVehicle',actions:[nav(core(15))]},{actions:[nav(core(14))]}])]);
 }
 if(k==='17'){
  link(s.actions.none,mutation([a('WashS',0),a('WashM',0),a('WashL',0),a('TempS',0),a('TempM',0),a('TempL',0),a('Return',0),msg('Washing removed. Replacement and return cleared.')]));
  link(s.actions.all,mutation([e('WashS','bkSmall'),e('WashM','bkMedium'),e('WashL','bkLarge')]));
  link(s.actions.temporary,[msg(''),{type:'openOverlay',dest:d.temp.root,position:'center',close_on_outside:false,background:'#00000099'}]);
  link(s.actions.next,[msg(''),cond([{expression:'bkWashCount > 0',actions:[nav(core(18))]},{actions:[nav(d.boundary)]}])]);link(s.actions.back,[msg(''),nav(core(16))]);
 }
 if(k==='18'){
  link(s.actions.return1,[cond([{expression:'bkReturnsAvailable',actions:mutation([a('Return',1)])},{actions:[msg('No return appointments available. Change collection date.')]}])]);link(s.actions.return2,[cond([{expression:'bkReturn2Available',actions:mutation([a('Return',2)])},{actions:[msg('This return time is unavailable. Choose another.')]}])]);
  link(s.actions.next,[cond([{expression:'bkReturn == 0',actions:[msg('Choose an available return appointment.')]},{actions:[msg(''),nav(d.boundary)]}])]);link(s.actions.back,[msg(''),nav(core(17))]);
 }
}
const t=d.temp;
for(const[k,size]of [['S','Small'],['M','Medium'],['L','Large']]){
 link(t.actions['Temp'+k+'Plus'],[cond([{expression:'bkTemp'+k+' < bkWash'+k+' && bkTemp'+k+' < bkStock'+k,actions:mutation([e('Temp'+k,'bkTemp'+k+' + 1')])},{actions:[msg('Only the available washed-bin quantity can be replaced.')]}])]);
 link(t.actions['Temp'+k+'Minus'],[cond([{expression:'bkTemp'+k+' > 0',actions:mutation([e('Temp'+k,'bkTemp'+k+' - 1')])},{actions:[msg('No '+size.toLowerCase()+' replacements selected.')]}])]);
}
link(t.actions.use,[cond([{expression:'bkTempCount > 0',actions:[msg(''),{type:'closeOverlay'}]},{actions:[msg('Select replacements or continue without.')]}])]);link(t.actions.decline,mutation([a('TempS',0),a('TempM',0),a('TempL',0),{type:'closeOverlay'}]));
run('instance.create',{component:d.old.m1.library.buttons.Disabled,parent:t.root,x:t.g,y:572},'tempDisabled');set(ref('tempDisabled'),{width:t.c,height:56,name:'No replacements selected'});run('instance.setProperties',{ids:[ref('tempDisabled')],properties:{Label:'Use replacements'}});bind(ref('tempDisabled'),'visible','NoTemp');bind(t.actions.use,'visible','HasTemp');
// Display actual compatibility/availability rather than making an unavailable premium actionable.
for(const s of d.screens){if(s.number==='15')for(const[key,detail,opacity]of [['pickup','PickupDetail','PickupOpacity'],['van','BoxDetail','BoxOpacity']]){const row=s.actions[key],text=child(row,key==='pickup'?'Pickup detail':'Box vehicle detail');if(s.live){bind(text,'characters',detail);bind(row,'opacity',opacity);}else{const ok=key==='pickup'?s.f.PickupCompatible:s.f.BoxCompatible;if(!ok){set(text,{characters:'Unavailable for this load'});set(row,{opacity:0.42});}}}
 if(s.number==='16')for(const i of [1,2,3]){const row=s.actions['date'+i],text=d.nodes.find(q=>q.parent===row&&q.name.endsWith(' detail'))?.id;if(s.live){bind(text,'characters','D'+i+'Detail');bind(row,'opacity','D'+i+'Opacity');}else if(!s.f['D'+i+'Available']){set(text,{characters:'Unavailable'});set(row,{opacity:0.42});}}
 if(s.number==='18')for(const i of [1,2]){const row=s.actions['return'+i],text=d.nodes.find(q=>q.parent===row&&q.name.endsWith(' detail'))?.id;if(s.live){bind(text,'characters','R'+i+'Detail');bind(row,'opacity','R'+i+'Opacity');}else if(!(i===1?s.f.ReturnsAvailable:s.f.Return2Available)){set(text,{characters:'Unavailable'});set(row,{opacity:0.42});}}
 if(!s.live&&((s.number==='15'&&!s.f.AnyVehicle)||(s.number==='16'&&!s.f.DatesAvailable)||(s.number==='18'&&!s.f.ReturnsAvailable)))run('instance.swap',{ids:[s.actions.next],component:d.old.m1.library.buttons.Disabled});
 if(s.large)run('instance.swap',{ids:[s.actions.next],component:d.old.largeComponents['M2/Button/Large Primary']});
 if(s.number==='17'){
  run('instance.setProperties',{ids:[s.actions.all],properties:{Label:'All bins'}});
  const as='washContext'+s.root;run('node.create',{type:'text',name:'Selected collection bins',parent:s.body,index:0,x:0,y:0,width:s.c,height:s.large?28:24,text:s.f.BinsText,props:{fontFamily:'Poppins',fontStyle:'Medium',fontSize:s.large?20:16,lineHeight:s.large?28:24,fill:'#F6F6F6',textAutoResize:'height'},select:false},as);if(s.live)bind(ref(as),'characters','BinsText');
  const price=d.nodes.find(q=>q.parent===s.body&&q.name==='Washing charge')?.id;if(price){if(s.live)bind(price,'visible','HasWash');else set(price,{visible:s.f.HasWash});}
 }
}
// Present the unselected paid add-on as No washing; no charge is preselected.
const wash=S.main17;run('instance.swap',{ids:[wash.actions.none],component:d.old.m1.library.buttons.Primary});bind(wash.actions.none,'visible','NoWashing');run('instance.create',{component:d.old.m1.library.buttons.Secondary,parent:d.nodes.find(q=>q.id===wash.actions.none)?.parent??d.nodes.find(q=>q.name==='Washing selection'&&q.parent===wash.body)?.id,x:0,y:0},'washNoneSecondary');
set(ref('washNoneSecondary'),{width:wash.c/2-4,height:48,name:'No washing when paid washing selected'});run('instance.setProperties',{ids:[ref('washNoneSecondary')],properties:{Label:'No washing'}});bind(ref('washNoneSecondary'),'visible','HasWash');link(ref('washNoneSecondary'),mutation([a('WashS',0),a('WashM',0),a('WashL',0),msg('Washing removed. Replacement and return cleared.')]));
// Static state frames are editable inspection snapshots. Their Back returns to the live equivalent.
for(const s of d.screens.filter(s=>!s.live))link(s.actions.back,[nav(core(s.number))]);
const initialise=()=>Object.entries(d.defaults).filter(([k])=>!['Context','PriceText','OriginalsText'].includes(k)).map(([k,v])=>a(k,v));
for(const s of d.old.screens.filter(s=>s.number==='12'&&s.actions.next)){
 const funding=s.variant==='included'?1:s.variant==='additional'?2:null;
 const entry=[when('!bkStarted',[...initialise(),a('Small',0),a('Medium',0),a('Large',0),a('Started',true)]),...(funding===null?[e('Funding','m2ServiceMode')]:[a('Funding',funding)]),...(s.variant==='shop'?[a('Location',2)]:[e('Location','m2Location')]),msg(''),...recalc(),nav(core(13))];
 // Existing loading and weekly-unavailable variants keep their disabled continuation.
 if(!['loading','weekly'].includes(s.variant))link(s.actions.next,entry);
}
const scenarios=[{Medium:1},{Medium:1,WashM:1,Date:1},{Medium:1,WashM:1,Date:1},{Small:1,Medium:2,WashM:1,Date:1},{Medium:0,Loose:true,Items:6,NotesText:'6 moving boxes; longest side 60 cm'},{Medium:1,Date:3},{Medium:1,Feedback:'This date is unavailable. Choose another.'},{Medium:1,Funding:1},{Medium:1,Location:2},{Medium:2,Loose:true,Items:10,Vehicle:1,Date:1,WashM:2,TempM:1,Return:2},{Medium:2,WashM:2,StockM:1,Date:1},{Medium:1,WashM:1,Date:1,ReturnsAvailable:false}];
for(const[i,start]of d.starts.entries()){const f=scenarios[i],dest=[13,17,17,17,13,16,16,16,13,13,17,18][i];link(start.id,[...initialise(),...Object.entries(f).map(([k,v])=>a(k,v)),{type:'setVariable',variable:d.old.vars.m2Location,value:f.Location??1},{type:'setVariable',variable:d.old.vars.m2ServiceMode,value:f.Funding??0},a('Started',true),...recalc(),...(i===6?[msg('This date is unavailable. Choose another.')]:[]),nav(dest===13&&f.Loose?S.loose.root:core(dest))]);run('proto.flow.add',{start:core(dest),name:'13–18 · '+start.label});}
link(d.boundaryBack,[nav(d.gallery)]);
const note=JSON.stringify({sampleCharges:'S/M/L collection12/20/32, washing4/7/10, temp5/8/12; loose10/item; longest>120cm+20; garden10/shared load; bulky30; upgrade24; custom15 GHS',compatibility:'score=bins1/2/3+loose items+4 if longest>120cm+4 if bulky; pickup<=8 box<=16; proposed O4 only',policies:'O1–O8 unresolved. Included custom-date progression blocked for review; no entitlement consumed/cancelled/moved. Same-original return and all new rubbish in temp fee are confirmed.'},null,2);set(d.notes,{characters:note});
fs.writeFileSync(dir+'flows-request.json',JSON.stringify({name:'batch',arguments:{document:6,label:'13–18 · retained selections, conditional skips and automatic mock revalidation',commands}},null,2));
fs.writeFileSync(dir+'flow-plan.json',JSON.stringify({extraVars:extras,scenarioFixtures:scenarios,recalcActions:recalc(),vars:V},null,2));
console.log(JSON.stringify({commands:commands.length,links:commands.filter(q=>q.command==='proto.interaction.add').length}));
