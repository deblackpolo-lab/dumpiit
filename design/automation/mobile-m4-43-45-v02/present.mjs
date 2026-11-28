import fs from 'node:fs/promises';import {spawnSync} from 'node:child_process';
const p='design/automation/mobile-m4-43-45-v02/',start=Number(process.argv[2]);if(!Number.isInteger(start))throw Error('Frame id required');
const file=p+'present-'+start+'.json';await fs.writeFile(file,JSON.stringify({name:'run_command',arguments:{document:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M4-43-45-v0.2.figcraft',command:'proto.present',params:{start}}}));const r=spawnSync('node',[p+'mcp.mjs',file],{stdio:'inherit',windowsHide:true});process.exitCode=r.status||0;
