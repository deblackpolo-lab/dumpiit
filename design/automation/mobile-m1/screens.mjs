import {readFile,writeFile} from 'node:fs/promises';
const base=new URL('./',import.meta.url);
const foundation=JSON.parse(await readFile(new URL('foundation-aliases.json',base),'utf8'));
const fRequest=JSON.parse(await readFile(new URL('foundations-request.json',base),'utf8'));
const fResults=JSON.parse(JSON.parse(await readFile(new URL('foundations-results.json',base),'utf8'))[0].content[0].text);
const values={};fRequest.arguments.commands.forEach((c,i)=>{if(c.as)values[c.as]=fResults[i].id;});
function actual(x){if(typeof x==='string'&&values[x]!==undefined)return values[x];if(Array.isArray(x))return x.map(actual);if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,actual(v)]));return x;}
const lib=actual(foundation.inventory);const commands=[];const names={};const screens=[];const notes=[];let serial=0;
const C={bg:'#070707',surface:'#191919',raised:'#242424',text:'#F6F6F6',muted:'#B9B9B9',placeholder:'#A3A3A3',outline:'#6F6F6F',divider:'#424242',green:'#67D578'};
const ref=n=>({$ref:n});const cmd=(command,params={},as)=>commands.push({command,params,...(as?{as}:{})});
function node(type,name,parent,x,y,width,height,props={},characters){const a='s'+serial++;names[name]=a;cmd('node.create',{type,name,...(parent?{parent:ref(parent)}:{}),x,y,width,height,props,select:false,...(characters===undefined?{}:{text:characters})},a);return a;}
function text(p,name,value,x,y,w,role='Body',color=C.text,size,lh,align='left'){
 const r=lib.roles[role];const a=node('text',p+'/'+name,p,x,y,w,lh||r[2],{fill:color,fontFamily:'Poppins',fontStyle:r[1],fontSize:size||r[0],lineHeight:lh||r[2],textAlign:align,textAutoResize:'height',...(role==='Heading'?{letterSpacing:-0.4}:{})},value);
 if(!size&&!lh)cmd('style.apply',{ids:[ref(a)],style:values['type_'+role]});return a;
}
function frame(p,name,x,y,w,h,fill=C.surface,r=0,stroke){return node('frame',name,p,x,y,w,h,{fill,cornerRadius:r,clip:true,...(stroke?{stroke,strokeWeight:1}:{})});}
function rect(p,name,x,y,w,h,fill,r=0){return node('rectangle',name,p,x,y,w,h,{fill,cornerRadius:r});}
function inst(p,name,c,x,y,w,h,properties,metadata={}){const a='s'+serial++;names[name]=a;cmd('instance.create',{component:c,parent:ref(p),x,y},a);cmd('node.set',{ids:[ref(a)],props:{name,width:w,height:h,pluginData:metadata}});if(properties)cmd('instance.setProperties',{ids:[ref(a)],properties});return a;}
function icon(p,name,type,x,y,size=24){return inst(p,name,lib.icons[type],x,y,size,size,null,{'dumpit.iconSource':'Tabler outline; consistent 2-point stroke'});}
function button(p,name,label,x,y,w,type='Primary',h=56){return inst(p,name,lib.buttons[type],x,y,w,h,{Label:label},{'dumpit.accessibilityLabel':label,'dumpit.role':'button','dumpit.minHitTarget':'48','dumpit.state':type});}
function link(p,name,label,x,y,w=160){return button(p,name,label,x,y,w,'Text',48);}
function art(p,x,y,size){return inst(p,p+'/Illustration',lib.art,x,y,size,size,null,{'dumpit.imageDescription':'Friendly man with a company rubbish bin; monochrome illustration. Decorative beside equivalent welcome text.'});}
function bag(p,x,y,visible=true){const a=inst(p,p+'/Rubbish bag',lib.bag,x,y,28,34);if(!visible)cmd('node.set',{ids:[ref(a)],props:{visible:false}});return a;}
function annotate(id,data){cmd('node.set',{ids:[ref(id)],props:{pluginData:data}});}
function screen(number,id,title,x,y,w=390,h=844,group='main',suffix=''){
 const name=`${number} · ${id} · ${title}${suffix?' / '+suffix:''}`;const root=frame(null,name,x,y,w,h,C.bg,30);const gutter=w<390?20:24;
 const s={root,number,id,title,w,h,g:gutter,c:w-2*gutter,compact:h<750,group,suffix,actions:{}};screens.push(s);
 const label=node('text',name+'/Canvas label',null,x,y-42,w,28,{fill:C.text,fontFamily:'Poppins',fontStyle:'Medium',fontSize:14,lineHeight:22,textAutoResize:'height'},`${number} / ${id}${suffix?' · '+suffix:''}`);notes.push(label);
 text(root,'System time','9:41',gutter,14,74,'Label');
 [5,8,11].forEach((v,i)=>rect(root,'System signal '+i,w-91+i*5,28-v,3,v,C.text,1));
 node('rectangle',root+'/System battery',root,w-62,17,24,11,{fill:'none',stroke:C.text,strokeWeight:1.2,cornerRadius:3});rect(root,'Battery fill',w-59,20,17,5,C.text,1);rect(root,'Battery terminal',w-37,20,2,5,C.text,1);
 rect(root,'System gesture area',w/2-60,h-14,120,4,C.text,2);
 annotate(root,{'dumpit.number':number,'dumpit.canonicalId':id,'dumpit.status':'Ready for owner review; not approved','dumpit.variant':suffix||'base','dumpit.platformStudy':group==='compact'?'Compact-phone static layout':group==='large'?'Enlarged-text static layout':'Shared cross-platform visual prototype','dumpit.boundaries':'No live authentication, permission grant, booking, subscription or provider call. Android/iOS runtime behaviour remains untested.'});
 return s;
}
function appbar(s){s.actions.back=inst(s.root,s.root+'/Back',lib.buttons.Back,12,52,48,48,null,{'dumpit.accessibilityLabel':'Back','dumpit.role':'button'});text(s.root,'Small wordmark','DumpIt',s.w-122,61,98,'Section',C.text,20,30,'right');}
function brand(s){text(s.root,'Wordmark','DumpIt',s.g,56,s.c,'Brand');}
function note(s,value,y,role='Supporting',center=false){return text(s.root,'Feedback '+y,value,s.g,y,s.c,role,C.muted,undefined,undefined,center?'center':'left');}
function splash(s,state='loading'){
 const y=s.compact?248:326;text(s.root,'Splash wordmark','DumpIt',s.g,y,s.c,'Brand',C.text,44,60,'center');
 text(s.root,'Purpose','Waste collection, made simple.',s.g,y+78,s.c,'Body',C.muted,undefined,undefined,'center');
 if(state==='error'){note(s,"We couldn't restore your session.\nCheck your connection and try again.",s.compact?420:558,'Supporting',true);s.actions.retry=button(s.root,s.root+'/Retry','Try again',s.g,s.compact?500:656,s.c);}
 else{rect(s.root,'Session progress track',s.w/2-48,s.compact?484:646,96,3,C.raised,2);rect(s.root,'Session progress',s.w/2-48,s.compact?484:646,36,3,C.text,2);note(s,'Restoring your session…',s.compact?512:674,'Supporting',true);}
}
function welcome(s){brand(s);text(s.root,'Heading','Waste collection,\nmade simple.',s.g,s.compact?118:128,s.c,'Heading',C.text,s.compact?28:30,s.compact?36:40);note(s,'Book a pickup around Spintex.',s.compact?204:224,'Body');const size=s.compact?174:282;art(s.root,(s.w-size)/2,s.compact?238:272,size);s.actions.customer=button(s.root,s.root+'/Get started','Get started',s.g,s.compact?428:594,s.c);s.actions.signin=link(s.root,s.root+'/Customer sign in','Already a customer? Sign in',s.g,s.compact?492:658,s.c);const row=frame(s.root,s.root+'/Driver entry',s.g,s.compact?556:722,s.c,64,C.surface,16,C.outline);icon(row,row+'/Shield','shield-lock',16,20);text(row,'Title','Driver sign in',56,10,s.c-72,'Action');text(row,'Context','Authorised DumpIt staff only',56,35,s.c-72,'Supporting',C.muted,12,18);s.actions.driver=row;annotate(s.actions.signin,{'dumpit.destination':'07 · SH-03 · Shared sign-in, Customer context. Planned next batch; no destination fabricated in M1.'});}
function registration(s,state='empty',large=false){appbar(s);const headY=s.compact?120:136;const heading=large?'Create your\naccount':'Create your account';text(s.root,'Heading',heading,s.g,headY,s.c,'Heading',C.text,large?32:undefined,large?42:undefined);note(s,'Start with your email address.',headY+(large?102:52),'Body');const fy=large?314:s.compact?242:264;const email=state==='empty'||state==='required'?'name@example.com':state==='invalid'?'ama@':'ama@example.com';s.actions.email=inst(s.root,s.root+'/Email field',lib.fields[state==='empty'?'Default':state==='filled'||state==='sending'?'Focused':'Error'],s.g,fy,s.c,84,{Value:email},{'dumpit.role':'text-input','dumpit.accessibilityLabel':'Email address','dumpit.keyboard':'email-address; no auto-capitalisation; preserve value after error; next/submit; allow paste','dumpit.prototypeInput':'Tap field to load a synthetic filled-state scene. No text validation engine is claimed.'});
 const msgY=fy+104;let msg="We'll send you a verification code.";if(state==='required')msg='Enter your email address.';if(state==='invalid')msg='Enter an email like name@example.com.';if(state==='failure')msg="Couldn't send a code. Your email is saved.\nCheck your connection and try again.";
 if(['required','invalid','failure'].includes(state)){icon(s.root,s.root+'/Error icon','exclamation-circle',s.g,msgY,18);text(s.root,'Inline error',msg,s.g+28,msgY,s.c-28,'Supporting',C.text);}
 else note(s,msg,msgY,large?'Body':'Supporting');
 const cy=msgY+(state==='failure'?72:large?76:60);s.actions.continue=button(s.root,s.root+'/Send code',state==='failure'?'Try again':state==='sending'?'Sending code…':'Send verification code',s.g,cy,s.c,state==='sending'?'Loading':'Primary',large?64:56);
 s.actions.signin=link(s.root,s.root+'/Customer sign in','Already a customer? Sign in',s.g,cy+76,s.c);annotate(s.actions.signin,{'dumpit.destination':'07 · SH-03 · Shared sign-in. Next numbered batch, not an Admin/Driver route.'});
}
function verification(s,state='empty',reduced=false){appbar(s);const hy=s.compact?120:136;text(s.root,'Heading','Check your email',s.g,hy,s.c,'Heading');note(s,'Enter the 6-digit code sent to',hy+52,'Body');text(s.root,'Email','ama@example.com',s.g,hy+82,s.c,'Action');s.actions.change=link(s.root,s.root+'/Change email','Change email',s.g-8,hy+112,160);
 const iy=s.compact?316:344;text(s.root,'Code label','Verification code',s.g,iy-32,s.c,'Label');
 const hasCode=['filled','verifying','network','reduced'].includes(state);const digits=Object.fromEntries([1,2,3,4,5,6].map(n=>['Digit'+n,hasCode?String(n):'–']));s.actions.code=inst(s.root,s.root+'/Verification code',lib.code,s.g,iy,s.c,56,digits,{'dumpit.role':'single text-input','dumpit.accessibilityLabel':'Six-digit verification code','dumpit.keyboard':'numeric; one-time-code autofill; full-code paste; single focus stop'});
 let msg='You can paste the full code.';if(state==='wrong')msg="That code doesn't match. Try again\nor request a new code.";if(state==='expired')msg='This code has expired. Request a new code.';if(state==='network')msg="Couldn't check your code. Check your\nconnection, then try again.";if(state==='resent')msg='New code sent. Check your inbox.';if(state==='resending')msg='Requesting a new code…';
 const error=['wrong','expired','network'].includes(state);if(error){icon(s.root,s.root+'/Error icon','exclamation-circle',s.g,iy+76,18);text(s.root,'Inline error',msg,s.g+28,iy+76,s.c-28,'Supporting');}else note(s,msg,iy+76,'Supporting');
 s.actions.verify=button(s.root,s.root+'/Verify',state==='verifying'?'Verifying email…':state==='network'?'Try again':'Verify email',s.g,iy+152,s.c,state==='verifying'?'Loading':hasCode?'Primary':'Disabled');
 s.actions.paste=link(s.root,s.root+'/Paste code','Paste code',s.g,iy+216,(s.c-12)/2);s.actions.resend=link(s.root,s.root+'/Resend code',state==='resending'?'Sending…':'Resend code',s.g+(s.c+12)/2,iy+216,(s.c-12)/2);if(state==='resending')annotate(s.actions.resend,{'dumpit.state':'disabled while sending; no invented resend countdown'});
 if(reduced)annotate(s.root,{'dumpit.motion':'Reduced-motion branch: verification success opens static result with a manual Home action. No animation.'});
}
function celebration(s,state='success'){
 brand(s);const size=s.compact?242:342;const ay=s.compact?136:172;const ax=(s.w-size)/2;art(s.root,ax,ay,size);
 const scale=size/342;bag(s.root,ax+214*scale,ay+(state==='drop'?166:110)*scale,state==='release'||state==='drop');
 if(!['release','drop'].includes(state)){const check=frame(s.root,s.root+'/Success check',ax+232*scale,ay+112*scale,40,40,C.green,20);const glyph=icon(check,check+'/Check','check',8,8);cmd('node.set',{ids:[ref(glyph)],props:{opacity:1}});/* monochrome check stroke is refined after inspection if needed */}
 const ty=s.compact?418:548;text(s.root,'Heading','Email verified',s.g,ty,s.c,'Heading',C.text,undefined,undefined,'center');text(s.root,'Welcome','Welcome to DumpIt.',s.g,ty+52,s.c,'Body',C.muted,undefined,undefined,'center');
 if(state==='static'||state==='fallback'){s.actions.home=button(s.root,s.root+'/Open Home','Open Home',s.g,s.compact?550:710,s.c);}
 else{text(s.root,'Opening','Opening your Home…',s.g,s.compact?576:748,s.c,'Supporting',C.muted,undefined,undefined,'center');}
}
function home(s,large=false){brand(s);s.actions.notification=frame(s.root,s.root+'/Notifications',s.w-s.g-48,52,48,48,C.surface,16,C.outline);icon(s.actions.notification,s.actions.notification+'/Bell','bell',12,12);const hy=s.compact?120:132;const heading=large?'Welcome to\nDumpIt':'Welcome to DumpIt';text(s.root,'Heading',heading,s.g,hy,s.c,'Heading',C.text,large?30:s.compact?24:26,large?40:34);text(s.root,'Intro',"You're ready for your first pickup.",s.g,hy+(large?96:48),s.c,'Body',C.muted,large?20:undefined,large?30:undefined);
 const size=large?170:s.compact?170:242;const ay=large?310:s.compact?212:238;art(s.root,(s.w-size)/2,ay,size);
 const ey=large?506:s.compact?390:510;text(s.root,'Empty title','No pickups yet',s.g,ey,s.c,'Section',C.text,large?24:s.compact?20:22,large?34:30,'center');
 const body=large?'Your first collection starts here.':"Book a collection when you're ready.\nYour bookings will appear here.";text(s.root,'Empty explanation',body,s.g,ey+44,s.c,'Body',C.muted,large?20:undefined,large?30:undefined,'center');
 const by=large?650:s.compact?488:636;s.actions.book=button(s.root,s.root+'/Book first pickup','Book your first pickup',s.g,by,s.c,'Primary',large?64:56);annotate(s.actions.book,{'dumpit.destination':'12 · BK-01 · Start pickup, after visual approval and preceding numbered Customer screens. No subscription or booking is created in this Home state.'});
 const ny=s.h-114;frame(s.root,s.root+'/Native tab bar',0,ny,s.w,114,'#151515');rect(s.root,'Tab divider',0,ny,s.w,1,C.divider);
 const tabs=[['home','Home'],['calendar','Bookings'],['stack-2','Plans'],['user','Account']];tabs.forEach(([ic,label],i)=>{const tw=s.w/4;const target=frame(s.root,s.root+'/Tab '+label,i*tw,ny+4,tw,72,'none');const v=icon(target,target+'/Icon',ic,(tw-24)/2,10);if(i)cmd('node.set',{ids:[ref(v)],props:{opacity:0.72}});text(target,'Label',label,0,42,tw,'Tab',i?C.muted:C.text,undefined,undefined,'center');annotate(target,{'dumpit.role':'tab','dumpit.accessibilityLabel':label,'dumpit.selected':String(i===0),'dumpit.destination':i===0?'06 · CU-01':i===1?'23 · HI-01':i===2?'28 · PL-01':'37 · AC-01'});});
 rect(s.root,'Selected tab marker',s.w/8-18,ny,36,3,C.text,1.5);rect(s.root,'Gesture indicator foreground',s.w/2-60,s.h-14,120,4,C.text,2);
}
function page(name,as){cmd('page.add',{name},as);cmd('page.setBackground',{color:'#303030'});}
page('M1 · 01–06 · First-use review','mainPage');
const mains=[];const builders=[s=>splash(s),welcome,s=>registration(s),s=>verification(s),s=>celebration(s),s=>home(s)];
const titles=[['01','SH-01','Splash and session restoration'],['02','SH-02','Welcome'],['03','SH-03','Customer registration'],['04','SH-04','Email-code verification'],['05','SH-05','Verification celebration'],['06','CU-01','Empty Customer Home']];
titles.forEach(([n,id,title],i)=>{const s=screen(n,id,title,(i%3)*454,Math.floor(i/3)*944);builders[i](s);mains.push(s);});
page('M1 · Required states · entry and verification','statePage');
const variants={};let vi=0;
function variant(key,index,suffix,state,builder,opts={}){const [n,id,title]=titles[index];const s=screen(n,id,title,(vi%4)*454,Math.floor(vi/4)*944,390,844,'state',suffix);vi++;builder(s,state,opts.reduced);variants[key]=s;return s;}
variant('sessionError',0,'session unavailable','error',splash);
variant('regFilled',2,'email entered','filled',registration);
variant('regRequired',2,'required field','required',registration);
variant('regInvalid',2,'invalid email','invalid',registration);
variant('regFailure',2,'recoverable send failure','failure',registration);
variant('regSending',2,'sending code','sending',registration);
variant('codeFilled',3,'code entered','filled',verification);
variant('codeWrong',3,'wrong code','wrong',verification);
variant('codeExpired',3,'expired code','expired',verification);
variant('codeNetwork',3,'connection failure','network',verification);
variant('codeResending',3,'resending','resending',verification);
variant('codeResent',3,'new code sent','resent',verification);
variant('codeVerifying',3,'verification accepted simulation','verifying',verification);
variant('release',4,'animation 1 - release','release',celebration);
variant('drop',4,'animation 2 - drop','drop',celebration);
variant('static',4,'reduced motion static','static',celebration);
variant('reducedCode',3,'code entered - reduced motion','reduced',verification,{reduced:true});
variant('fallback',4,'artwork unavailable static fallback','fallback',celebration);
// The fallback intentionally retains the success message/action but no character.
cmd('node.set',{ids:[ref(names[variants.fallback.root+'/Illustration'])],props:{visible:false}});
const staffRoot=frame(null,'02 · SH-07 · Authorised staff entry context',1816,0,342,348,C.surface,24,C.outline);text(staffRoot,'Heading','Company access',24,28,294,'Section');text(staffRoot,'Explanation','Driver accounts are authorised by DumpIt.\nUse the email your company approved.',24,84,294,'Body');text(staffRoot,'Recovery','Need access? Contact your office.',24,170,294,'Supporting',C.muted);const staffClose=button(staffRoot,staffRoot+'/Close','Back to Welcome',24,244,294);annotate(staffRoot,{'dumpit.destination':'07 · SH-03 · Shared sign-in, authorised staff context, next numbered batch','dumpit.permission':'Entry choice grants no role. No link to existing Driver or Admin designs.'});
page('M1 · Compact and enlarged-text studies','compactPage');const compact=[];
titles.forEach(([n,id,title],i)=>{const s=screen(n,id,title,(i%3)*439,Math.floor(i/3)*767,375,667,'compact','compact 375 × 667');builders[i](s);compact.push(s);});
const largeReg=screen('03','SH-03','Customer registration',0,1640,390,844,'large','enlarged text study');registration(largeReg,'filled',true);
const largeHome=screen('06','CU-01','Empty Customer Home',454,1640,390,844,'large','enlarged text study');home(largeHome,true);
// One accepted first-use path; empty/default controls don't simulate validation success.
function go(control,dest,options={}){cmd('proto.interaction.add',{id:ref(control),dest:ref(dest),transition:{type:options.type||'dissolve'},durationMs:options.duration??180,...(options.after?{trigger:{type:'afterDelay',ms:options.after}}:{})});}
function close(control){cmd('proto.interaction.add',{id:ref(control),action:{type:'closeOverlay'},transition:{type:'instant'}});}
go(mains[0].root,mains[1].root,{after:800});go(mains[1].actions.customer,mains[2].root);go(variants.sessionError.actions.retry,mains[0].root);
for(const s of [mains[2],variants.regRequired,variants.regInvalid,variants.regFailure]){go(s.actions.email,variants.regFilled.root);go(s.actions.back,mains[1].root);if(s!==variants.regFailure)go(s.actions.continue,variants.regRequired.root);else go(s.actions.continue,variants.regSending.root);}
go(variants.regFilled.actions.continue,variants.regSending.root);go(variants.regFilled.actions.back,mains[1].root);go(variants.regSending.root,mains[3].root,{after:650});
const allCode=[mains[3],variants.codeFilled,variants.codeWrong,variants.codeExpired,variants.codeNetwork,variants.codeResending,variants.codeResent,variants.codeVerifying];
for(const s of allCode){go(s.actions.back,variants.regFilled.root);go(s.actions.change,variants.regFilled.root);if(s!==variants.codeVerifying&&s!==variants.codeResending){go(s.actions.paste,variants.codeFilled.root);go(s.actions.code,variants.codeFilled.root);go(s.actions.resend,variants.codeResending.root);}}
go(variants.codeFilled.actions.verify,variants.codeVerifying.root);go(variants.codeNetwork.actions.verify,variants.codeVerifying.root);go(variants.codeResending.root,variants.codeResent.root,{after:700});go(variants.codeVerifying.root,variants.release.root,{after:650});go(variants.release.root,variants.drop.root,{after:550,type:'smartAnimate',duration:450});go(variants.drop.root,mains[4].root,{after:260,duration:160});go(mains[4].root,mains[5].root,{after:1200,duration:200});go(variants.static.actions.home,mains[5].root,{type:'instant'});go(variants.fallback.actions.home,mains[5].root,{type:'instant'});
go(variants.reducedCode.actions.verify,variants.static.root,{type:'instant'});go(variants.reducedCode.actions.back,variants.regFilled.root,{type:'instant'});go(variants.reducedCode.actions.change,variants.regFilled.root,{type:'instant'});go(variants.reducedCode.actions.paste,variants.reducedCode.root,{type:'instant'});go(variants.reducedCode.actions.resend,variants.codeResending.root,{type:'instant'});
for(const s of [mains[1],compact[1]])cmd('proto.interaction.add',{id:ref(s.actions.driver),action:{type:'openOverlay',dest:ref(staffRoot),position:'center',background:'#000000AA',close_on_outside:true},transition:{type:'dissolve'},durationMs:160});close(staffClose);
// Compact is a layout review, with a linked equivalent first-use entry.
go(compact[0].root,compact[1].root,{after:800});go(compact[1].actions.customer,compact[2].root);go(compact[2].actions.email,variants.regFilled.root);go(compact[2].actions.back,compact[1].root);go(compact[3].actions.paste,variants.codeFilled.root);go(compact[3].actions.back,compact[2].root);go(compact[4].root,compact[5].root,{after:1600});
cmd('page.select',{id:ref('mainPage')});cmd('proto.settings',{device:'None',background:'#242424'});cmd('proto.flow.add',{start:ref(mains[0].root),name:'M1 · First use · 01–06'});
cmd('page.select',{id:ref('statePage')});for(const [name,s]of Object.entries(variants)){if(['regRequired','regInvalid','regFailure','codeWrong','codeExpired','codeNetwork','static','reducedCode','fallback','sessionError'].includes(name))cmd('proto.flow.add',{start:ref(s.root),name:'M1 state · '+s.suffix});}
cmd('page.select',{id:ref('compactPage')});cmd('proto.flow.add',{start:ref(compact[0].root),name:'M1 · Compact layout study'});cmd('page.select',{id:ref('mainPage')});cmd('view.zoomFit',{});
await writeFile(new URL('screens-request.json',base),JSON.stringify({name:'batch',arguments:{label:'M1 six main screens, required states and compact studies',document:2,commands}},null,2));
await writeFile(new URL('screen-aliases.json',base),JSON.stringify({screens,variants,names,mains,compact,large:[largeReg,largeHome],staffRoot,notes,library:lib},null,2));
console.log(`Prepared ${commands.length} commands: six main frames; ${Object.keys(variants).length} required state variants; six compact and two enlarged-text studies.`);
