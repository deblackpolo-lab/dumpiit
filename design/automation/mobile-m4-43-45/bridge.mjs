import {spawn} from 'node:child_process';
import fs from 'node:fs/promises';
const args=process.argv.slice(2), req=args[0]?JSON.parse(await fs.readFile(args[0],'utf8')):{method:'tools/list',params:{}};
const child=spawn('C:/Users/Nana Kwadwo/AppData/Local/Programs/ArtCraft/FigCraft/figcraft-cli.exe',['mcp','--attach','7979'],{windowsHide:true});
let buffer='', seq=1, err='';const pending=new Map();
child.stderr.on('data',x=>err+=x);
child.on('exit',code=>{if(pending.size){console.error('CLI exited '+code+': '+err);process.exitCode=1}});
child.stdout.on('data',x=>{buffer+=x;const lines=buffer.split('\n');buffer=lines.pop();for(const line of lines){try{const obj=JSON.parse(line);if(pending.has(obj.id)){pending.get(obj.id)(obj);pending.delete(obj.id)}}catch{}}});
const rpc=(method,params)=>new Promise((resolve,reject)=>{const id=seq++;const timer=setTimeout(()=>reject(Error('MCP timeout '+err)),15000);pending.set(id,r=>{clearTimeout(timer);resolve(r)});child.stdin.write(JSON.stringify({jsonrpc:'2.0',id,method,params})+'\n')});
try{
const init=await rpc('initialize',{protocolVersion:'2024-11-05',capabilities:{},clientInfo:{name:'Dumpiit workspace bridge',version:'1'}});
child.stdin.write(JSON.stringify({jsonrpc:'2.0',method:'notifications/initialized'})+'\n');
const result=await rpc(req.method,req.params);
if(args[1])await fs.writeFile(args[1],JSON.stringify(result,null,2));
console.log(args[1]?JSON.stringify({saved:args[1],error:result.error,isError:result.result?.isError,stderr:err}):JSON.stringify(result));
}finally{child.kill()}
