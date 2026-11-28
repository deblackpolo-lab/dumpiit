import fs from 'node:fs';import {cs,run,set,txt,col,btn,frame,on,nav,close,overlay,a,e,when,variable,bind,page,action,shell,ref} from './common.mjs';
const dir='design/automation/mobile-m5-46-51/',d=JSON.parse(fs.readFileSync(dir+'native-current.json')),m=JSON.parse(fs.readFileSync(dir+'model-resolved.json')),r=JSON.parse(fs.readFileSync(dir+'registry.json'));
const vars=Object.values(d.variables.variables),names=Object.fromEntries(vars.map(v=>[v.id,v.name]));
const walk=id=>[d.nodes[id],...(d.nodes[id]?.children||[]).flatMap(walk)].filter(Boolean);
const ex=x=>{if(x.value)return x.value.type==='alias'?names[x.value.value]:JSON.stringify(x.value.value);const {op,args}=x.op,p=args.map(ex),ops={equals:'==',notEqual:'!=',and:'&&',or:'||',greater:'>',less:'<',greaterOrEqual:'>=',lessOrEqual:'<=',add:'+',subtract:'-',multiply:'*',divide:'/'};return op==='not'?'!('+p[0]+')':'('+p.join(' '+ops[op]+' ')+')'};
const convert=x=>{const z={...x};if(z.expr){delete z.expr;delete z.value;z.expression=ex(x.expr)}if(z.type==='conditional')z.blocks=z.blocks.map(b=>{const q={...b,actions:b.actions.map(convert)};delete q.condition;if(b.condition)q.expression=ex(b.condition);return q});return z};
variable('m5HandoverRequirements','Return DMP-M01. Retrieve TMP-M01 separately; its rubbish is included in the existing fee.');variable('m5NavigateFrom',49);
const handover=[when('m5JobType == "Temporary-bin retrieval"',[a('m5HandoverRequirements','Retrieve TMP-M01. DMP-M01 has already returned; its return is not being recorded again. Temporary-bin rubbish is included in the existing fee.')],[when('m5JobType == "Original-bin return"',[a('m5HandoverRequirements','Return the same original DMP-M01. No temporary bin is selected in this alternative scenario.')],[a('m5HandoverRequirements','Return DMP-M01. Retrieve TMP-M01 separately; its rubbish is included in the existing fee.')])])];
for(const s of r.screens){for(const n of walk(s.root)){
 if(n.name==='Selected stop ring')set(n.id,{width:40,height:40,x:4,y:4,cornerRadius:20,strokeWeight:3});
 if(s.num===49&&n.type==='text'&&n.characters?.startsWith('Return DMP-M01. Retrieve TMP-M01'))bind(n.id,'characters','m5HandoverRequirements');
 if(s.num===50&&s.state.startsWith('manual')&&n.name==='Enter bin ID'&&n.interactions?.length){set(n.id,{visible:false});run('proto.interaction.clear',{ids:[n.id]});}
 if(n.name==='Navigate'&&n.interactions?.length&&[48,49].includes(s.num)){const index=n.interactions.findIndex(i=>i.trigger.type==='onClick');if(index>=0)run('proto.interaction.set',{id:n.id,index,actions:[a('m5NavigateFrom',s.num),...n.interactions[index].actions.map(convert)]});}
 }
 const timed=d.nodes[s.root].interactions?.findIndex(i=>i.trigger.type==='afterDelay');if(timed>=0)run('proto.action.add',{id:s.root,index:timed,action:handover[0]});
}
const back=m.sh.Navigate.actions['Back to job'];run('proto.interaction.clear',{ids:[back]});on(back,[e('m5JobFrom','m5NavigateFrom'),close(),...m.refresh,nav(m.main[49].root)]);
// Every required state is reachable from a review index; these controls are outside the product.
const pg=page('M5 · Complete state and layout review index','z5tailPage');const idx=shell(pg,'M5 state review','Review',0,{state:'review-only'}),layout=shell(pg,'M5 layout review','Review',1,{state:'review-only'});
set(idx.root,{pluginData:{'dumpit.primary':'false','dumpit.review':'Authoring index only'}});set(layout.root,{pluginData:{'dumpit.primary':'false','dumpit.review':'Authoring index only'}});
const base=m.base;
const fixture=(key)=>{
 let arr=[...base];const [number,...stateParts]=key.split('-'),state=stateParts.join('-');
 if(number==='46'&&state==='revoked')arr.push(a('m5Authorised',false));
 if(state.includes('offline'))arr.push(a('m5Offline',true),a('m5Stale',true));
 if(number==='47'&&['collections','bin-movements','completed'].includes(state))arr.push(a('m5Filter',{'collections':'Collections','bin-movements':'Bin movements','completed':'Completed'}[state]));
 if(number==='49'&&['original-return','temporary-retrieval','combined-stop'].includes(state))arr.push(...m.job2);
 if(number==='49'&&state==='delivery')arr.push(...m.job3);
 if(number==='49'&&state==='temporary-retrieval')arr.push(a('m5JobType','Temporary-bin retrieval'),a('m5Bin1','TMP-M01'),a('m5Bin2',''),a('m5HasSecond',false),a('m5BinSummary','TMP-M01 · Temporary medium bin'),a('m5Notes','Original DMP-M01 is already returned. Temporary retrieval remains outstanding.'));
 if(number==='49'&&state==='original-return')arr.push(a('m5JobType','Original-bin return'),a('m5Temporary',false),a('m5Bin2',''),a('m5HasSecond',false),a('m5BinSummary','DMP-M01 · Original medium bin'),a('m5Notes','Alternative return-only assignment. Return of the same original remains owed without another paid collection.'));
 if(number==='49'&&state==='no-washing')arr.push(a('m5NeedsWash',false),a('m5NoWashing',true),a('m5JobType','Waste collection'),a('m5Notes','General household waste. Empty onsite and leave the bins at the premises. No washing purchased.'));
 if(number==='49'&&state==='completed-media-unavailable')arr.push(a('m5MediaAvailable',false),a('m5MediaLabel','Unavailable · Pickup completed'),a('m5JobStatus','Collection completed'),a('m5Collection',false),a('m5Notes','Completed collection; customer pickup media is unavailable. Washing and return remain independently tracked.'));
 if(number==='50'&&state==='manual-entered')arr.push(a('m5ScanValue','DMP-M02'));
 if(number==='50'&&state==='matched')arr.push(a('m5ScannedId','DMP-M02'));
 if(number==='50'&&state==='duplicate')arr.push(a('m5Matched1',true));
 if(number==='51'&&state!=='validation')arr.push(a('m5Arrived',true),a('m5Started',true),a('m5Matched1',true),a('m5Recorded1',true),a('m5Emptied1',true),a('m5Outcome1','Emptied onsite'));
 if(number==='51'&&state==='all-recorded')arr.push(a('m5Matched2',true),a('m5Recorded2',true),a('m5Emptied2',true),a('m5Outcome2','Emptied onsite'));
 const reason={partial:'One assigned bin missing','incorrect-quantity':'One assigned bin missing','changed-contents':'Contents changed · Automatic recalculation and customer acceptance required','unsafe-load':'Unsafe load · Do not service','access-problem':'Access blocked · Not serviced'}[state];if(number==='51'&&reason)arr.push(a('m5Recorded2',true),a('m5Outcome2',reason),a('m5Issue',reason),a('m5HasIssue',true));
 if(number==='51'&&state.includes('saved'))arr.push(a('m5Saved',true));if(number==='51'&&state==='save-failure')arr.push(a('m5FailSave',true));
 return arr;
};
const entries={};for(const[key,s]of Object.entries(m.states)){const actions=[...fixture(key),...m.refresh,...handover,nav(s.root)];entries[key]={id:s.root,actions,button:action(idx,idx.body,key,actions,'Secondary')};}
for(const[key,s]of Object.entries(m.sizes))action(layout,layout.body,key,[...base,...m.refresh,...handover,nav(s.root)],'Secondary');
run('proto.flow.add',{start:ref(idx.root),name:'M5 · all required states · review only'});run('proto.flow.add',{start:ref(layout.root),name:'M5 · all phone studies · review only'});
const aliases=new Set(cs.filter(x=>x.as).map(x=>x.as)),rename=x=>{if(typeof x==='string'&&aliases.has(x))return'z5tail'+x.slice(2);if(Array.isArray(x))return x.map(rename);if(!x||typeof x!=='object')return x;return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,rename(v)]));};
fs.writeFileSync(dir+'tail.json',JSON.stringify(rename(cs)));fs.writeFileSync(dir+'tail-registry.json',JSON.stringify(rename({idx,layout,entries,handover}),null,2));console.log(JSON.stringify({commands:cs.length,stateEntries:Object.keys(entries).length}));
