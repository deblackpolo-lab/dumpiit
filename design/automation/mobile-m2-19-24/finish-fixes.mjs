import fs from 'node:fs';
const dir='design/automation/mobile-m2-19-24/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),q=JSON.parse(fs.readFileSync(dir+'api-flow-commands.json'));
const a=(k,value)=>({type:'setVariable',variable:r.vars[k],value});
const cleanup={type:'conditional',blocks:[{expression:'!m3Photo && !m3Video',actions:[a('MediaBusy',false),a('MediaFailed',false),a('MediaError','')]}]};
const commands=[];
for(const id of [r.main['19'].actions.removePhoto,r.main['19'].actions.removeVideo,r.previewSheet.actions['Remove media']]){
 const s=structuredClone(q.find(c=>c.command==='proto.interaction.add'&&c.params.id===id));
 if(!s)throw new Error('Missing action '+id);
 s.command='proto.interaction.set';s.params.index=0;
 if(id===r.previewSheet.actions['Remove media'])s.params.actions.splice(1,0,cleanup);
 else s.params.actions.splice(1,3,cleanup);
 commands.push(s);
}
const next=structuredClone(q.find(c=>c.command==='proto.interaction.add'&&c.params.id===r.main['19'].actions.next));
next.command='proto.interaction.set';next.params.index=0;
next.params.actions[0].blocks.unshift({expression:'(m3Photo || m3Video) && m3MediaFailed',actions:[a('MediaError','Upload failed. Retry, remove the media, or skip for now.')]});
commands.push(next);
fs.writeFileSync(dir+'finish-fixes-request.json',JSON.stringify({name:'batch',arguments:{document:14,label:'Finish reviewer fix · coherent last-media cleanup and failed-upload guard',commands}},null,2));
console.log({commands:commands.length});
