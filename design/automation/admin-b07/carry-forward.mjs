import fs from 'node:fs';
import assert from 'node:assert/strict';
import {Sim,walk} from '../admin-b06/simulate.mjs';
const d='design/automation/admin-b07/',m=JSON.parse(fs.readFileSync('design/automation/admin-b06/model.json')),result=[];
fs.mkdirSync(d,{recursive:true});
for(const s of m.screens.filter(s=>s.num===33)){
 const init=()=>new Sim(s.root,m.defaults).tick();
 for(const label of ['Confirm original return','Confirm temporary retrieval']){
  const p=init().press(label).press('Submit handover for confirmation');
  assert.equal(p.get('b6EventCount'),0);assert.equal(p.get('b6OriginalReturned'),false);assert.equal(p.get('b6TempRetrieved'),false);assert.equal(p.get('b6Error'),true);
  const q=init().press(label).press('Field/Identify bin').press('Submit handover for confirmation');
  assert.equal(q.get('b6EventCount'),0);assert.equal(q.get('b6Physical'),false);assert.equal(q.get('b6OriginalReturned'),false);assert.equal(q.get('b6TempRetrieved'),false);
 }
 const nodes=walk(s.root),content=nodes.find(n=>n.id===s.content),body=nodes.find(n=>n.id===s.body),actions=nodes.filter(n=>n.interactions?.some(i=>i.trigger.type==='onClick'));
 assert.equal(body.layout.padding[2],48);assert.equal(content.clip,false);assert.equal(nodes.find(n=>n.id===s.view).clip,true);
 result.push({width:s.w,assignedTaskAlreadyExists:true,assignmentAloneCannotAcceptOriginalOrTemporary:true,identityAloneCannotAccept:true,originalCustody:init().get('b6OriginalCustody'),temporaryCustody:init().get('b6TempCustody'),eventCount:init().get('b6EventCount'),contentHeight:body.height,scrollViewportHeight:nodes.find(n=>n.id===s.view).height,bottomInset:48,actions:actions.map(n=>({id:n.id,name:n.name,bounds:n.absoluteBounds})),source:'Inspected B06 native graph; B06 playback log independently confirms actual physical confirmations and vertical scrolling at1440. Current narrow playback recorded separately.'});
}
fs.writeFileSync(d+'carry-forward-checks.json',JSON.stringify({scope:'Only the two owner-requested A33 carry-forward checks; no B06 re-audit or design change',result},null,2));
console.log(JSON.stringify({widths:result.map(x=>x.width),assignmentAndIdentityGuard:'pass',scrollStructure:'48px inset and clipped viewport over unclipped content',B06Changes:0}));
