import {readFile,readdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
const root='C:/Users/Nana Kwadwo/Documents/DumpiiT';const checkpoint=`${root}/design/checkpoints/2026-11-16-before-mobile-correction`;
const hash=async p=>createHash('sha256').update(await readFile(p)).digest('hex').toUpperCase();
async function compareFolder(kind){let checked=0;const changed=[];async function walk(p,rel=''){for(const e of await readdir(p,{withFileTypes:true})){const next=path.join(rel,e.name);if(e.isDirectory())await walk(path.join(p,e.name),next);else{checked++;if(await hash(path.join(p,e.name))!==await hash(path.join(root,'design',kind,next)))changed.push(next);}}}await walk(path.join(checkpoint,kind));return{checked,changed};}
const native=await hash(`${root}/design/DumpIt-representative-v0.1.figcraft`);const nativeCheckpoint=await hash(`${checkpoint}/DumpIt-representative-v0.1.figcraft`);
function luminance(hex){const v=hex.replace('#','').match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);return v[0]*0.2126+v[1]*0.7152+v[2]*0.0722;}
function contrast(a,b){const x=luminance(a),y=luminance(b);return Number(((Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)).toFixed(2));}
const result={originalNativeUnchanged:native===nativeCheckpoint,originalNativeSHA256:native,originalAssets:await compareFolder('assets'),originalExports:await compareFolder('exports'),nominalPaletteContrast:{primaryTextOnCanvas:contrast('#F6F6F6','#070707'),supportingTextOnCanvas:contrast('#B9B9B9','#070707'),placeholderOnField:contrast('#A3A3A3','#191919'),controlOutlineOnField:contrast('#6F6F6F','#191919'),darkCheckOnSuccess:contrast('#070707','#67D578')},limits:'Palette calculations and file preservation checks only; not WCAG certification or runtime tests.'};
await writeFile(new URL('./preservation-and-contrast.json',import.meta.url),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
