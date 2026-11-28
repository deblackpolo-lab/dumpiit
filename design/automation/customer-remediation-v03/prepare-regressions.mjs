import fs from 'node:fs';import{Sim,d,byName}from'./simulate.mjs';import{fixture}from'../mobile-m3-31-36/model.mjs';
const dir='design/automation/customer-remediation-v03/',ep=JSON.parse(fs.readFileSync(dir+'export-plan.json')),base=ep.baseline;
const cases={};function add(name,root,overrides={}){const values={...base};for(const[k,v]of Object.entries(overrides))values[byName[k]||k]=v;cases[name]={root,values}}
const complete=Object.fromEntries(Object.entries(fixture({PlanState:3,BinMode:1,BinStage:3})).filter(([k])=>byName['m7'+k]).map(([k,v])=>['m7'+k,v]));add('home-none',44051,complete);
for(const p of ep.plans.filter(x=>/^Home-06-none-/.test(x.key)))p.values=cases['home-none'].values;
fs.writeFileSync(dir+'export-plan.json',JSON.stringify(ep));
const shop=JSON.parse(fs.readFileSync('design/automation/mobile-m4-43-45-v02/fixture-shop.json'))[0].arguments.commands;const shopVars=Object.fromEntries(shop.filter(x=>x.command==='variable.set').map(x=>[x.params.variable,x.params.value]));add('C1-shop',8751,{...shopVars,m2Location:2,bkLocation:2,m9Business:true,m9Household:false});
add('C2-C3-booking',8998,{m3HasConfirmedBooking:true,m3HistoryExamples:true,m3PayState:3});
const paid=JSON.parse(fs.readFileSync('design/automation/mobile-m4-43-45-v02/fixture-plan-paid.json'))[0].arguments.commands;add('C5-paid-plan',15280,Object.fromEntries(paid.map(x=>[x.params.variable,x.params.value])));
add('C6-notice',21785);add('44-deletion',37578);add('enlarged-expired',44792);
fs.writeFileSync(dir+'regression-fixtures.json',JSON.stringify(cases));console.log({cases:Object.keys(cases)});
let oldTests=fs.readFileSync('design/automation/mobile-m4-43-45-v02/static-journeys.mjs','utf8').replace("dir='design/automation/mobile-m4-43-45-v02/'","dir='design/automation/customer-remediation-v03/'").replace("dir+'primary-register.json'","'design/automation/mobile-m4-43-45-v02/primary-register.json'");
fs.writeFileSync(dir+'static-journeys.mjs',oldTests);
