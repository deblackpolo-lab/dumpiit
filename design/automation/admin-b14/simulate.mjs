import fs from'node:fs';
const dir='design/automation/admin-b14/',trees=JSON.parse(fs.readFileSync(dir+'bounded-trees.json')),q=JSON.parse(fs.readFileSync(dir+'native-vars.json'));export const d={nodes:{},variables:q},vars=q.variables,byName=Object.fromEntries(vars.map(v=>[v.name,v.id]));function add(n){d.nodes[n.id]={...n,bound:n.boundVariables,children:(n.children||[]).map(c=>c.id)};for(const c of n.children||[])add(c);}Object.values(trees).forEach(add);export const walk=id=>[d.nodes[id],...(d.nodes[id]?.children||[]).flatMap(walk)].filter(Boolean);const parents=Object.fromEntries(Object.values(d.nodes).flatMap(n=>(n.children||[]).map(id=>[id,n.id])));
export class Sim{
constructor(root,over={}){this.v=Object.fromEntries(vars.map(v=>[v.id,Object.values(v.values)[0].value]));for(const[k,v]of Object.entries(over))this.v[byName[k]||k]=v;this.root=root;this.overlays=[];this.history=[];this.trace=[];}
get(k){return this.v[byName[k]||k]}set(k,v){this.v[byName[k]||k]=v;return this}
ev(x){if(x==null)return null;if(x.value)return x.value.type==='alias'?this.v[x.value.value]:x.value.value;const a=x.op.args.map(t=>this.ev(t));switch(x.op.op){case'equals':return a[0]===a[1];case'notEqual':return a[0]!==a[1];case'and':return a.every(Boolean);case'or':return a.some(Boolean);case'not':return!a[0];case'greater':return a[0]>a[1];case'greaterOrEqual':return a[0]>=a[1];case'less':return a[0]<a[1];case'lessOrEqual':return a[0]<=a[1];case'add':return a.reduce((x,y)=>x+y);case'subtract':return a.slice(1).reduce((x,y)=>x-y,a[0]);case'multiply':return a.reduce((x,y)=>x*y);case'divide':return a.slice(1).reduce((x,y)=>x/y,a[0]);default:throw Error('AST '+x.op.op)}}
actions(actions){for(const a of actions||[])switch(a.type){case'setVariable':this.v[a.variable]=a.expr?this.ev(a.expr):a.value;break;case'conditional':{const b=a.blocks.find(b=>!b.condition||this.ev(b.condition));if(b&&this.actions(b.actions))return true;break}case'navigate':this.history.push(this.root);this.root=a.dest;this.overlays=[];return true;case'openOverlay':this.overlays.push(a.dest);return true;case'closeOverlay':this.overlays.pop();break;case'back':this.root=this.history.pop()||this.root;break;case'scrollTo':break;case'changeTo':break;case'swapOverlay':this.overlays[this.overlays.length-1]=a.dest;return true;default:throw Error('Action '+a.type)}}
tick(){let count=0,prior;while(count++<20){const target=this.overlays.at(-1)||this.root;if(prior===target)break;prior=target;for(const i of (d.nodes[target]?.interactions||[]).filter(i=>i.trigger.type==='afterDelay').sort((a,b)=>(a.trigger.ms||0)-(b.trigger.ms||0))){this.actions(i.actions);if((this.overlays.at(-1)||this.root)!==target)break;}}return this}
visible(id){let n=d.nodes[id];while(n){if(n.bound?.visible?!this.v[n.bound.visible]:n.visible===false)return false;n=d.nodes[parents[n.id]];}return true}
buttons(){return walk(this.overlays.at(-1)||this.root).filter(n=>this.visible(n.id)&&n.interactions?.some(i=>i.trigger.type==='onClick'));}
find(name){const a=this.buttons().filter(n=>n.name===name);if(a.length!==1)throw Error('Expected one '+name+' got '+a.map(n=>n.id));return a[0].id}
click(id){if(!this.buttons().some(n=>n.id===id))throw Error('Unavailable '+id);this.actions(d.nodes[id].interactions.find(i=>i.trigger.type==='onClick').actions);return this.tick()}
press(name){return this.click(this.find(name))}
}



