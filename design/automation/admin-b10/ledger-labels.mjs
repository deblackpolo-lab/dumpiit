// One applied, focused native edit. Do not replay during prototype playback.
import fs from 'node:fs';
import {connect} from '../admin-b02/transport.mjs';
const d='design/automation/admin-b10/',m=JSON.parse(fs.readFileSync(d+'model.json')),trees=JSON.parse(fs.readFileSync(d+'native-trees.json'));
const walk=n=>[n,...(n.children||[]).flatMap(walk)],changes=[];
const types=['Opening balance','Goods received','Issued for use','Unused stock returned','Storage transfer','Approved count correction'];
for(const s of m.screens.filter(x=>x.num===52))for(const n of walk(trees[s.num+'-'+s.w])){
 let text=n.characters;
 if(n.name==='Supporting'&&types.includes(text))text='Washing detergent · DET-001\n'+text;
 if(n.type==='TEXT'&&text==='Reference / type')text='Reference / item / type';
 if(text==='Reusable asset intake')text='Company bins · Reusable asset intake';
 if(n.name==='Supporting'&&['Damaged stock quarantined','Approved stock write-off'].includes(text))text='Disposable work gloves · PPE-002\n'+text;
 if(n.name==='Supporting'&&text==='Missing stock under review')text='Washing detergent · DET-001\n'+text;
 if(text!==n.characters)changes.push({id:n.id,text});
}
const c=await connect();async function call(name,args){const r=await c.rpc('tools/call',{name,arguments:args});if(r.isError)throw Error(r.content[0].text);return JSON.parse(r.content[0].text);}
try{
 for(let i=0;i<changes.length;i+=25)await call('batch',{document:m.document,label:'B10 · Identify stock in every ledger row',onError:'abort',commands:changes.slice(i,i+25).map(x=>({command:'node.set',params:{ids:[x.id],props:{characters:x.text}}}))});
 const fields=['name','type','characters','width','height','x','y','absoluteBounds','visible','interactions','boundVariables','componentProperties','mainComponent','layout','sizing','clip','maxHeight'];
 for(const s of m.screens.filter(x=>x.num===52))trees[s.num+'-'+s.w]=await call('get_node',{document:m.document,id:s.root,depth:18,fields,maxBytes:6000000});
 fs.writeFileSync(d+'native-trees.json',JSON.stringify(trees));
 const nodes=new Map(Object.values(trees).flatMap(walk).map(n=>[n.id,n]));for(const x of changes)if(nodes.get(x.id)?.characters!==x.text)throw Error('Label readback mismatch '+x.id);
 fs.writeFileSync(d+'ledger-labels-evidence.json',JSON.stringify({changed:changes.length,widths:[1440,1366,1024],readBack:true,changes},null,2));
 console.log(JSON.stringify({changed:changes.length,readBack:true}));
}finally{c.close();}
