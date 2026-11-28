import fs from 'node:fs';
const dir='design/automation/mobile-m2-13-18-v03/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),d=JSON.parse(fs.readFileSync(dir+'native-current.json')),commands=[];
const file='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-13-18-v0.3.figcraft',run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),ref=as=>({$ref:as}),set=(id,props)=>run('node.set',{ids:[id],props});
run('variable.create',{collection:r.aliasToId.bk_collection,name:'bkContentHeight',type:'number',value:458,description:'Normal live scroll viewport: expands without feedback, contracts to reserve readable validation. Display only.'},'contentHeightVar');
r.vars.ContentHeight=ref('contentHeightVar');r.defaults.ContentHeight=458;
const all=[...r.screens,...r.overviews.map(s=>({...s,group:'overview',large:false,live:false,f:s.fixture}))];
const viewMetrics=[];
for(const s of all){const meta=r.summaryBars.find(m=>m.root===s.root),h=d.nodes[s.root].height,hasFeedback=!!s.f.Feedback,viewY=s.large?216:208;let height=h-(hasFeedback?(s.large?260:228):178)-viewY;if(s.large&&s.number==='13'&&!hasFeedback)height=440;
 if(s.live)run('variable.bind',{ids:[meta.viewport],field:'height',variable:r.vars.ContentHeight});else set(meta.viewport,{height});
 s.f.ContentHeight=hasFeedback?408:458;
 const body=d.nodes[meta.body];if(s.lowerStudy){const shift=Math.max(0,body.height-height);set(meta.body,{y:-shift});}
 viewMetrics.push({root:s.root,number:s.number,group:s.group,height,bodyHeight:body.height,lower:!!s.lowerStudy,hasFeedback});
}
const source=JSON.parse(fs.readFileSync(dir+'layout-request.json')).arguments.commands;
function resolve(x){if(Array.isArray(x))return x.map(resolve);if(x&&typeof x==='object'){if(x.$ref)return r.layoutAliases[x.$ref];return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,resolve(v)]));}return x;}
function append(actions){return actions.flatMap(q=>{const a=structuredClone(q);if(a.blocks)for(const b of a.blocks)b.actions=append(b.actions);return a.type==='setVariable'&&a.variable===r.vars.Feedback?[a,{type:'conditional',blocks:[{expression:"bkFeedback == ''",actions:[{type:'setVariable',variable:r.vars.ContentHeight,value:458}]},{actions:[{type:'setVariable',variable:r.vars.ContentHeight,value:408}]}]}]:[a];});}
for(const q of source.filter(c=>c.command==='proto.interaction.set')){const p=resolve(q.params);run('proto.interaction.set',{...p,actions:append(p.actions)});}
// A lower normal-13 review study makes the entire third card inspectable without a cramped layout.
const overview=r.overviews.find(s=>s.number==='13'),meta=r.summaryBars.find(s=>s.root===overview.root);
run('edit.duplicate',{ids:[overview.root],dx:1450,dy:0,map:true},'normal13Lower');
set({$ref:'normal13Lower',field:'ids/0'},{name:'13 / BK-02 · normal lower-scroll review',pluginData:{'dumpit.primary':'false','dumpit.number':'13','dumpit.scrollStudy':'Normal lower viewport; native scroll remains on the live main frame.'}});
set({$ref:'normal13Lower',field:'map/'+meta.body},{y:-Math.max(0,d.nodes[meta.body].height-458)});
fs.writeFileSync(dir+'screen-ids-refine-pending.json',JSON.stringify(r,null,2));fs.writeFileSync(dir+'viewport-metrics.json',JSON.stringify(viewMetrics,null,2));fs.writeFileSync(dir+'refine-request.json',JSON.stringify({name:'batch',arguments:{document:file,label:'First-render refinement · readable validation and complete lower-scroll studies',commands}},null,2));console.log(JSON.stringify({commands:commands.length,viewports:viewMetrics.length}));
