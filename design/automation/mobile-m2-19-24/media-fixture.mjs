import fs from 'node:fs';
const dir='design/automation/mobile-m2-19-24/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json'));
const failed=process.argv[2]==='failed';
const state={Photo:true,Video:!failed,MediaBusy:!failed,MediaFailed:failed,MediaError:failed?'Upload failed. Retry or remove the file.':'',PreviewVideo:false};
const commands=Object.entries(state).map(([k,value])=>({command:'variable.set',params:{variable:r.vars[k],value}}));
commands.push({command:'proto.present',params:{start:r.main['19'].root}});
fs.writeFileSync(dir+`media-${failed?'failed':'two'}-fixture-request.json`,JSON.stringify({name:'batch',arguments:{document:14,label:'Explicit local reviewer media fixture; no real upload',commands}},null,2));
console.log({fixture:failed?'failed':'two',values:state});
