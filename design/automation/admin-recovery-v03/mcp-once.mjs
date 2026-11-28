import fs from 'node:fs';
import {connect} from '../admin-b02/transport.mjs';
const file=process.argv[2];if(!file)throw Error('Pass one reviewed MCP request file');
const q=JSON.parse(fs.readFileSync(file)),c=await connect();
try{const at=new Date().toISOString(),result=await c.rpc('tools/call',{name:q.name,arguments:q.arguments||{}});if(q.out)fs.writeFileSync(q.out,JSON.stringify({at,request:{name:q.name,arguments:q.arguments||{}},result},null,2));
if(q.name==='inspect_ui'&&!result.isError){const u=JSON.parse(result.content.find(x=>x.type==='text').text);console.log(JSON.stringify({at,status:u.status,presenting:u.presenting,presenter:u.presenter?{current:u.presenter.current,name:u.presenter.name,history:u.presenter.history,waiting:u.presenter.waiting,overlays:u.presenter.overlays,scroll:u.presenter.scroll,scrollRange:u.presenter.scrollRange}:null,frameTimes:u.frameTimes,windows:u.windows},null,2));}
else console.log(JSON.stringify(result));if(result.isError)process.exitCode=1;
}finally{c.close()}
