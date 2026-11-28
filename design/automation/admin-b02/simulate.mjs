import fs from 'node:fs';
export const p='design/automation/admin-b02/',d=JSON.parse(fs.readFileSync(p+'saved.json')),vars=Object.values(d.variables.variables),byName=Object.fromEntries(vars.map(v=>[v.name,v.id])),names=Object.fromEntries(vars.map(v=>[v.id,v.name]));
export const walk=id=>[d.nodes[id],...(d.nodes[id]?.children||[]).flatMap(walk)].filter(Boolean);
const parents=Object.fromEntries(Object.values(d.nodes).flatMap(n=>(n.children||[]).map(id=>[id,n.id])));
export class Sim{
 constructor(root,overrides={}){this.v=Object.fromEntries(vars.map(v=>[v.id,Object.values(v.values)[0].value]));for(const[k,v]of Object.entries(overrides))this.v[byName[k]||k]=v;this.root=root;this.overlays=[];this.history=[];this.trace=[];}
 get(k){return this.v[byName[k]||k]} set(k,v){this.v[byName[k]||k]=v;return this}
 ev(x){if(x==null)return null;if(x.value)return x.value.type==='alias'?this.v[x.value.value]:x.value.value;const a=x.op.args.map(t=>this.ev(t));switch(x.op.op){case'equals':return a[0]===a[1];case'notEqual':return a[0]!==a[1];case'and':return a.every(Boolean);case'or':return a.some(Boolean);case'not':return!a[0];case'greater':return a[0]>a[1];case'greaterOrEqual':return a[0]>=a[1];case'less':return a[0]<a[1];case'lessOrEqual':return a[0]<=a[1];case'add':return a.reduce((x,y)=>x+y);case'subtract':return a[0]-a[1];case'multiply':return a.reduce((x,y)=>x*y);default:throw Error('Unsupported AST '+x.op.op)}}
 actions(actions){for(const a of actions||[])switch(a.type){case'setVariable':this.v[a.variable]=a.expr?this.ev(a.expr):a.value;break;case'conditional':{const b=a.blocks.find(b=>!b.condition||this.ev(b.condition));if(b&&this.actions(b.actions))return true;break}case'navigate':this.history.push(this.root);this.root=a.dest;this.overlays=[];this.trace.push({navigate:a.dest,name:d.nodes[a.dest]?.name});return true;case'openOverlay':this.overlays.push(a.dest);this.trace.push({overlay:a.dest,name:d.nodes[a.dest]?.name});return true;case'closeOverlay':this.overlays.pop();break;case'back':this.root=this.history.pop()||this.root;break;case'scrollTo':break;case'changeTo':break;case'swapOverlay':this.overlays[this.overlays.length-1]=a.dest;break;case'openUrl':this.trace.push({external:a.url});break;default:throw Error('Unsupported action '+a.type)}}
 tick(){let count=0,prior;while(count++<20){const target=this.overlays.at(-1)||this.root;if(prior===target)break;prior=target;const timers=(d.nodes[target]?.interactions||[]).filter(i=>i.trigger.type==='afterDelay').sort((a,b)=>(a.trigger.ms||0)-(b.trigger.ms||0));if(!timers.length)break;for(const timer of timers){this.actions(timer.actions);if((this.overlays.at(-1)||this.root)!==target)break;}}return this}
 click(id){if(!walk(this.overlays.at(-1)||this.root).some(n=>n.id===id)||!this.visible(id))throw Error('Not an available control '+id+' on '+this.root);const n=d.nodes[id];if(!n?.interactions?.length)throw Error('No action '+id+' '+n?.name);this.trace.push({click:id,name:n.name});this.actions(n.interactions.find(i=>i.trigger.type==='onClick')?.actions||[]);return this.tick()}
 visible(id){let n=d.nodes[id];while(n){if(n.bound?.visible? !this.v[n.bound.visible]:n.visible===false)return false;n=d.nodes[parents[n.id]]}return true}
 text(id){const n=d.nodes[id];return n?.bound?.characters?this.v[n.bound.characters]:n?.characters}
 buttons(){return walk(this.overlays.at(-1)||this.root).filter(n=>n.interactions?.some(i=>i.trigger.type==='onClick')&&this.visible(n.id)).map(n=>({id:n.id,name:n.name}));}
 find(text){const b=this.buttons().filter(n=>n.name===text||n.name.endsWith('/'+text));if(b.length!==1)throw Error('Expected one '+text+', got '+JSON.stringify(b));return b[0].id}
 press(text){return this.click(this.find(text))}
 summary(){return{root:this.root,name:d.nodes[this.root]?.name,overlay:this.overlays.at(-1),buttons:this.buttons()}}
}
if(process.argv[1]?.endsWith('simulate.mjs')){const s=new Sim(441).tick();s.press('Get started').press('Email field').press('Send code');console.log(JSON.stringify({firstUse:s.summary(),vars:Object.fromEntries(['m3HistoryExamples','m3HasConfirmedBooking','m7PlanState','m7HasBins'].map(k=>[k,s.get(k)]))}));}




