import fs from 'node:fs';const all=JSON.parse(fs.readFileSync('design/automation/driver-acceptance/'+(process.argv[3]||'build')+'.json'));let i=Number(process.argv[2]||0),size=0,commands=[];while(i<all.length){const c=all[i],s=JSON.stringify(c);if(size+s.length>40000&&commands.length)break;size+=s.length;commands.push(c);i++}console.log(JSON.stringify({commands,next:i,total:all.length}));

