import fs from 'node:fs';
import {spawn} from 'node:child_process';
const p='design/automation/admin-recovery-v03/',exe='C:/Users/Nana Kwadwo/AppData/Local/Programs/ArtCraft/FigCraft/figcraft-cli.exe',args=['run',p+'bounded-render-commands.json','--in','design/DumpIt-Admin-Acceptance-v0.2.figcraft','--automation-read-root','C:/Users/Nana Kwadwo/Documents/DumpiiT','--automation-write-root','C:/Users/Nana Kwadwo/Documents/DumpiiT/design'];
const start=Date.now(),child=spawn(exe,args,{windowsHide:true,stdio:['ignore','pipe','pipe']});let stdout='',stderr='',timedOut=false;
child.stdout.on('data',b=>{stdout+=b;process.stdout.write(b)});child.stderr.on('data',b=>{stderr+=b;process.stderr.write(b)});
// Only this newly spawned headless, read-only renderer is bounded. Never signal native editor processes.
const timer=setTimeout(()=>{timedOut=true;child.kill()},120000);
const exit=await new Promise((resolve,reject)=>{child.once('error',reject);child.once('exit',(code,signal)=>resolve({code,signal}))});clearTimeout(timer);
fs.writeFileSync(p+'bounded-render-result.json',JSON.stringify({exe,args,pid:child.pid,durationMs:Date.now()-start,timedOut,...exit,stdout,stderr,sourceSaved:false,nativeEditorsSignalled:false},null,2));
console.log(JSON.stringify({durationMs:Date.now()-start,timedOut,...exit}));if(exit.code!==0)process.exitCode=1;
