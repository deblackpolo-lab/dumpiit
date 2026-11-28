import fs from'node:fs';const p='design/automation/admin-b06/build.mjs';let t=fs.readFileSync(p,'utf8');
t=t.replace("note(s.body,'Update','',s.c,'b6InfoShow');const info=s.body; // concise retained status is bound on its own line",'// Retained action feedback uses one concise line.');
t=t.replace("const v='b6History'+i;defaults[v]=false;V[v]='bqv'+v;run('variable.create',{collection:'B06 synthetic bin custody',name:v,type:'boolean',value:i===0},V[v]);", "const v='b6History'+i;");
t=t.replace("defaults['b6WithTemp']=true;V.b6WithTemp=V.b6WithTemp||'bqvb6WithTemp';",'');
t=t.replace("run('variable.create',{collection:'B06 synthetic bin custody',name:'b6WithTemp',type:'boolean',value:true},'bqvb6WithTemp');V.b6WithTemp='bqvb6WithTemp';defaults.b6WithTemp=true;",'');
t=t.replace("sync.push(e('b6WithTemp','!b6NoTemp'),", "sync.push(e('b6HasWash','b6Bin == 0 || b6Bin == 2 || b6Bin == 3'),e('b6LinkedPair','b6Bin == 0 || b6Bin == 1'),e('b6HasReturn','b6Bin < 4'),e('b6WithTemp','!b6NoTemp'),");
t=t.replaceAll('COL-M3-AMA · Complete','Source reference not loaded · Complete');
fs.writeFileSync(p,t);
