import fs from 'node:fs';import{C,cs,V,run,set,bind,a,e,when,overlay,close}from'../admin-b01/core.mjs';
const d='design/automation/admin-b07/',m=JSON.parse(fs.readFileSync(d+'model.json')),t=JSON.parse(fs.readFileSync(d+'native-trees.json')),walk=n=>[n,...(n.children||[]).flatMap(walk)];Object.assign(V,m.V);
const defaults={b7HistRef:'PAY-B01-03',b7HistEvidence:'PS-DEMO-03',b7HistOutcome:'Verified · Original receipt retained',b7HistOverride:false};
for(const[n,value]of Object.entries(defaults)){V[n]='bqv'+n;run('variable.create',{collection:'B07 synthetic financial review',name:n,type:typeof value==='boolean'?'boolean':'string',value},V[n]);}
for(const s of m.screens){const nodes=walk(t[s.num+'-'+s.w]);if(s.side===240)run('instance.swap',{ids:[s.sidebar],component:37306});else{const menu=nodes.find(n=>n.name==='Menu');run('proto.interaction.set',{id:menu.id,index:0,trigger:{type:'onClick'},actions:[overlay(37306,'leftCenter')]});}
 set(s.content,{fill:C.bg});
 if(s.num===35){const bar=nodes.find(n=>n.name==='Payment review actions');run('node.reparent',{ids:[bar.id],parent:s.content,index:1});}
 if(s.num===38){const own=nodes.find(n=>n.name==='Row XFER-DEMO-07');run('proto.interaction.set',{id:own.id,index:0,trigger:{type:'onClick'},actions:[a('b7HistOverride',true),a('b7HistRef','XFER-DEMO-07'),a('b7HistEvidence','Business bank→MoMo · GH₵50.00'),a('b7HistOutcome','Own-account transfer · Not a customer sale'),overlay(m.dialogs['Financial history'].root)]});}
}
set(37225,{characters:'Source reference'});set(37228,{characters:'Source evidence'});set(37232,{characters:'Recorded outcome'});
bind(37226,'characters','b7HistRef');bind(37229,'characters','b7HistEvidence');bind(37233,'characters','b7HistOutcome');
set(37230,{characters:'Source records are retained. Repeated events append history without duplicating a financial effect.'});
for(const id of [37234,37237,37240])set(id,{visible:false});
run('proto.interaction.add',{id:m.dialogs['Financial history'].root,trigger:{type:'afterDelay',ms:1},actions:[when('!b7HistOverride',[when('b7Screen <= 35',[e('b7HistRef','b7PaymentRef'),e('b7HistEvidence','b7Provider'),e('b7HistOutcome','b7PaymentStatus'),when('b7P == 0 && b7Refunded0 > 0',[a('b7HistOutcome','Partial refund RF-DEMO-01 ·7.00 confirmed once')]),when('b7P == 4 && b7Refunded1 > 0',[a('b7HistOutcome','Full refund RF-DEMO-02 ·100.00 confirmed once')])],[when('b7Screen <= 37',[e('b7HistRef','b7RfRef'),e('b7HistEvidence','b7RfPaymentRef'),e('b7HistOutcome','b7RfStatus')],[e('b7HistRef','b7SetRef'),e('b7HistEvidence','b7SetProvider'),e('b7HistOutcome','b7SetStatus')])])])]});
run('proto.interaction.set',{id:m.dialogs['Financial history'].close,index:0,trigger:{type:'onClick'},actions:[a('b7HistOverride',false),close()]});
fs.writeFileSync(d+'polish-job.json',JSON.stringify({name:'batch',arguments:{document:m.document,label:'B07 · Finance navigation, accessible actions and scoped history',onError:'abort',commands:cs},out:d+'polish-result.json'}));
fs.writeFileSync(d+'polish-aliases.json',JSON.stringify({V,defaults}));console.log(JSON.stringify({commands:cs.length}));
