// A small stdio MCP client for verifying this installed FigCraft copy.
// Uses attached mode only; the visible editor owns the document.
import { spawn } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { createInterface } from 'node:readline';

const executable = 'C:\\Users\\Nana Kwadwo\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe';
const child = spawn(executable, ['mcp', '--attach', '7979'], { windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] });
const waiting = new Map();
let sequence = 0;
let errors = '';
child.stderr.on('data', chunk => { errors += chunk; });
createInterface({ input: child.stdout }).on('line', line => {
  try {
    const response = JSON.parse(line);
    const pending = waiting.get(response.id);
    if (pending) {
      waiting.delete(response.id);
      clearTimeout(pending.timer);
      response.error ? pending.reject(new Error(JSON.stringify(response.error))) : pending.resolve(response.result);
    }
  } catch { process.stderr.write(`Non-JSON server output: ${line.slice(0,500)}\n`); }
});
child.on('error', error => { for (const p of waiting.values()) p.reject(error); });
child.on('exit', code => { for (const p of waiting.values()) p.reject(new Error(`MCP exited ${code}: ${errors}`)); });
function rpc(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    const timer = setTimeout(() => { waiting.delete(id); reject(new Error(`Timed out: ${method}. Inspect document before retrying edits.`)); }, 65000);
    waiting.set(id, { resolve, reject, timer });
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
  });
}
try {
  const initialized = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'DumpIt-workflow-check', version: '1.0.0' } });
  child.stdin.write(JSON.stringify({ jsonrpc:'2.0', method:'notifications/initialized' })+'\n');
  if (!process.argv[2]) {
    const listed = await rpc('tools/list');
    await writeFile(new URL('./mcp-tools.json', import.meta.url), JSON.stringify({ initialized, ...listed }, null, 2));
    console.log(JSON.stringify({ initialized, tools: listed.tools.map(t=>({name:t.name,description:t.description.slice(0,180)})) }, null, 2));
  } else {
    const requests = JSON.parse(await readFile(process.argv[2], 'utf8'));
    const results = [];
    for (const request of (Array.isArray(requests) ? requests : [requests])) {
      const result = await rpc(request.method ?? 'tools/call', request.params ?? request);
      for (const [index, content] of (result.content ?? []).entries()) {
        if (content.type === 'image' && process.argv[3]) {
          const path = `${process.argv[3]}.image-${results.length}-${index}.png`;
          await writeFile(path, Buffer.from(content.data, 'base64'));
          result.content[index] = { type:'text',text:`Rendered image saved at ${path}` };
        }
      }
      results.push(result);
      if (process.argv[3]) await writeFile(process.argv[3], JSON.stringify(results,null,2));
      console.log(JSON.stringify({request:request.params?.name ?? request.name, isError:result.isError, content:result.content?.map(c => c.type === 'text' ? {type:'text',text:c.text.slice(0,2400)} : {type:c.type})}));
      if (result.isError) throw new Error('FigCraft tool returned an error; inspect before repeating an edit.');
    }
    if (process.argv[3]) await writeFile(process.argv[3], JSON.stringify(results,null,2));
  }
} finally {
  child.stdin.end();
  child.kill();
}
