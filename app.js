'use strict';
const $=id=>document.getElementById(id),C=BookCore,assets={},bookLayer=offscreen(),ctx=bookLayer.getContext('2d'),screen=$('book').getContext('2d');
const total=3040,times=[0,330,530,670,790,910,1060,1320,1690],durations=[940,820,730,690,690,730,830,1040,1350],rows=[313,464,652,805],clamp=v=>Math.max(0,Math.min(1,v));
const frameIds={astronaut:['282:668','265:685'],doctor:['263:499','280:470'],singer:['282:732','280:610']};
const excluded=new Set(['998e9.png','0863f.png','6cacb.png','d9218.png','a79c4.png','36d04.png','c1576.png','b6c78.png','91533.png']);
const layoutCache=new Map();
const photoFiles=new Set(['88714.png','51936.png','905fa.png']);
let mobile=false,scale=1,density=1,state='loading',theme='astronaut',slots=[],stickers=[],photo=null,face=null,pose=null,detectorPromise,posePromise,uploadGeneration=0,detecting=false,raf=0,selected=null,drag=null;
let blank,blankLeft,left,right,startLeft,startRight,introRight,baseLayer,job='우주비행사',english='Astronaut',lastTime=null;
window.LOW_CANVAS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function offscreen(w=1920,h=1080){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function imageLoad(url){return new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(new Error('이미지 파일을 열지 못했어요.'));i.src=url;});}
function text(g,value,x,y,font,color='#696a6a'){g.fillStyle=color;g.font=font;g.textBaseline='top';g.fillText(value,x,y);}
function fitText(g,value,x,y,size,width,family='Aquiline',align='left'){g.font=`${size}px ${family}`;const fitted=Math.min(size,size*width/Math.max(1,g.measureText(value).width));g.textAlign=align;text(g,value,x,y,`${fitted}px ${family}`);g.textAlign='left';}
function drawSlot(g,s){const im=assets[s.asset];if(!im)return;g.save();g.translate(mobile&&s.asset==='6cacb.png'?195.23:s.x,s.y);g.rotate(s.angle*Math.PI/180);g.scale(1,s.flip||1);g.globalAlpha=s.opacity??1;g.globalCompositeOperation=s.blend==='darken'?'multiply':s.blend||'source-over';g.beginPath();g.rect(-s.w/2,-s.h/2,s.w,s.h);g.clip();const c=s.crop||{};if(Object.values(c).some(v=>v!==null&&v!==undefined)){g.drawImage(im,-s.w/2+s.w*(c.left||0)/100,-s.h/2+s.h*(c.top||0)/100,s.w*(c.w??100)/100,s.h*(c.h??100)/100);}else if(s.cover){const k=Math.max(s.w/im.width,s.h/im.height);g.drawImage(im,-im.width*k/2,-im.height*k/2,im.width*k,im.height*k);}else g.drawImage(im,-s.w/2,-s.h/2,s.w,s.h);g.restore();}
function layout(){return FigmaLayouts[frameIds[theme][mobile?1:0]];}
function startLayout(){return FigmaLayouts[mobile?'265:629':'263:604'];}
function isExcludedAsset(asset){return excluded.has(asset)&&!(theme==='astronaut'&&asset==='91533.png');}
// Preset gallery photos carry their own photo stickers (PC layout); they replace the theme's.
let photoUrl=null;function photoPreset(){return !mobile&&photoUrl&&window.GALLERY_STICKERS?.[photoUrl]||null;}
function onPhoto(s){return s.x>=1000&&s.x<=1540&&s.y>=385&&s.y<=750&&!photoFiles.has(s.asset)&&s.asset!=='b6c78.png';}
function resetSlots(){const cached=layoutCache.get(theme+mobile),preset=!cached&&photoPreset();slots=structuredClone(cached||layout());if(preset){slots=slots.filter(s=>!onPhoto(s));slots.push(...structuredClone(preset));}stickers=slots.filter(s=>(s.manual||!isExcludedAsset(s.asset))&&!photoFiles.has(s.asset)&&(s.manual||s.asset.endsWith('.png')));selected=null;syncBox();if(photo&&(face||pose)&&!cached&&!preset)anchorFace();}
function photoBounds(){const s=slots.find(s=>photoFiles.has(s.asset));return {x:s.x-s.w/2,y:s.y-s.h/2,w:s.w,h:s.h};}
function drawArt(g,isStart=false){if(isStart&&mobile){const seen=new Set();for(const item of startLayout()){if(item.y<540||excluded.has(item.asset)||!item.asset.endsWith('.png'))continue;const key=JSON.stringify({...item,id:undefined});if(seen.has(key))continue;seen.add(key);drawSlot(g,item);}return;}const source=isStart?startLayout():slots;const b=!isStart?photoBounds():null;
 for(const s of source){if(!isStart&&s.asset==='b6c78.png'){const im=photo||assets[slots.find(s=>photoFiles.has(s.asset)).asset],r=C.contain(im.width,im.height,b.x,b.y,b.w,b.h);drawSlot(g,{...s,x:r.x+r.w/2,y:r.y+r.h/2,w:r.w,h:r.h,blend:'screen',opacity:.7});continue;}if((isStart?excluded.has(s.asset):!s.manual&&isExcludedAsset(s.asset))||(!s.manual&&!s.asset.endsWith('.png')))continue;if(photoFiles.has(s.asset)){const im=photo||assets[s.asset],r=C.contain(im.width,im.height,b.x,b.y,b.w,b.h);g.drawImage(im,r.x,r.y,r.w,r.h);}else drawSlot(g,s);}
 // Typography is kept live, with the original Aquiline and Pretendard fonts.
 if(mobile){drawSlot(g,{asset:'9bd4a.svg',x:166.91,y:188.32,w:171.08,h:49.63,angle:-7.78,blend:'multiply'});text(g,today(),227.06,212.22,'600 3.437px Pretendard','#4d4e4e');g.save();g.translate(318,340);g.rotate(171.62*Math.PI/180);text(g,'Everyone has a dream of who they want to be when they grow up.',0,0,'7.207px Aquiline');text(g,'누구나 어릴 때 꿈꾸던 모습들이 있다.',47,10,'600 3.437px Pretendard');g.restore();}
 else if(!isStart){drawSlot(g,{asset:'e1c63.svg',x:634.64,y:332.26,w:429.285,h:124.525,angle:-7.78,blend:'multiply'});text(g,today(),787,364,'600 8.624px Pretendard','#4d4e4e');g.save();g.translate(582,832);g.rotate(-19.7*Math.PI/180);text(g,'Everyone has a dream of who they want to be when they grow up.',0,0,'18.082px Aquiline');text(g,'누구나 어릴 때 꿈꾸던 모습들이 있다.',119,26,'600 8.624px Pretendard');g.restore();}
 if(!isStart){const suffix=C.subjectParticle(job)||'가';if(mobile){text(g,'I want to be a ...',208.77,569,'9.953px Aquiline');fitText(g,`Wild  ${english}.`,254.6,579.76,9.953,68);fitText(g,`나는 자유로운 ${job}${suffix} 되고 싶어.`,251,584.54,3.437,110,'Pretendard','right');}else{text(g,'I want to be a ...',1223,755,'24.973px Aquiline');fitText(g,`Wild  ${english}.`,1338,782,24.973,195);fitText(g,`나는 자유로운 ${job}${suffix} 되고 싶어.`,1328,794,8.624,290,'Pretendard','right');}}
}
function drawInput(g){const m=mobile,showPhoto=photo&&state!=='returning';g.textAlign='center';text(g,'I want to be a ...',m?195.5:1278,m?409:277,`${m?14.28:28.14}px Aquiline`);text(g,$('dream').value||'당신의 Wild Dream을 입력하세요',m?195:1279,m?432.85:325,`${m?6:12.18}px Pretendard`);g.textAlign='left';const line=assets['55b25.png'];g.drawImage(line,m?139.89:1169.78,m?442.23:343.47,m?110.23:217.22,m?1.1:2.16);const b=m?{x:125,y:450,w:139.157,h:89}:{x:1094,y:393,w:369,h:236};const edge=m?1.5*139.157/369:1.5;g.drawImage(assets['upload-frame.png'],b.x-edge,b.y-edge,b.w+edge*2,b.h+edge*2);if(showPhoto){const r=C.contain(photo.width,photo.height,b.x,b.y,b.w,b.h);g.drawImage(photo,r.x,r.y,r.w,r.h);}else{g.textAlign='center';text(g,'?',b.x+b.w/2,b.y+b.h*.4,`${m?12:19}px Aquiline`);text(g,'당신의 어린 시절 사진을 골라 주세요',b.x+b.w/2,b.y+b.h*.55,`${m?6:12.18}px Pretendard`,'#aea9a9');g.textAlign='left';}}
function pageTexture(side,kind='final'){const c=offscreen(574,675),g=c.getContext('2d');g.save();g.beginPath();g.roundRect(0,0,574,675,7);g.clip();g.fillStyle='#faf9f6';g.fillRect(0,0,574,675);g.drawImage(assets['a79c4.png'],130,136,565,762,0,0,574,675);
 if(kind!=='blank'){g.save();const origin=side==='left'?376:970;if(mobile){const s=.39855;g.transform(0,-1/s,1/s,0,960-origin-381/s,337+195.23/s);}else g.translate(-origin,-220);drawArt(g,kind==='start'||kind==='intro');if(kind==='intro')drawInput(g);g.restore();}g.restore();
 for(const y of rows){g.save();g.strokeStyle='#b0a89b';g.lineWidth=1.8;g.beginPath();g.ellipse(side==='left'?540:34,y-220,8,10,0,0,Math.PI*2);g.stroke();g.globalCompositeOperation='destination-out';g.fill();g.restore();}return c;}
function buildBase(){const c=offscreen(),g=c.getContext('2d');if(!mobile){drawSlot(g,FigmaLayouts['263:604'].find(s=>s.asset==='6cacb.png'));}g.save();g.beginPath();g.rect(947,216,24,678);g.rect(930,196,59,26);g.rect(930,890,59,29);g.clip();g.drawImage(assets['36d04.png'],364,135,1272,848);g.restore();return c;}
// Free the previous textures right away: iOS reclaims canvas memory late, and repeat visits ran it out.
function rebuild(){if(!$('arrival'))for(const c of [baseLayer,blank,blankLeft,left,right,startLeft,startRight,introRight])if(c)c.width=c.height=0;baseLayer=buildBase();blank=pageTexture('right','blank');blankLeft=pageTexture('left','blank');left=pageTexture('left');right=pageTexture('right');startLeft=pageTexture('left','start');startRight=pageTexture('right','start');introRight=pageTexture('right','intro');}
function base(){ctx.clearRect(0,0,1920,1080);ctx.drawImage(baseLayer,0,0);}
// Page drop shadow comes from a plain paper shape, not the texture: iOS was bleeding it into the illustrations.
function pageShadow(g,x,left){g.save();g.shadowColor='#17130e55';g.shadowBlur=7;g.shadowOffsetY=3;g.fillStyle='#faf9f6';g.beginPath();g.roundRect(x,220,574,675,7);for(const y of rows){const cx=x+(left?540:34);g.moveTo(cx+8,y);g.ellipse(cx,y,8,10,0,0,Math.PI*2);}g.fill('evenodd');g.restore();}
function flat(tex,side){const x=side==='left'?376:970;pageShadow(ctx,x,side==='left');ctx.drawImage(tex,x,220);}
function present(){screen.setTransform(1,0,0,1,0,0);screen.clearRect(0,0,$('book').width,$('book').height);screen.scale(density,density);if(mobile){drawSlot(screen,startLayout().find(s=>s.asset==='6cacb.png'));screen.save();screen.translate(195.23,381);screen.rotate(Math.PI/2);screen.scale(.39855,.39855);screen.translate(-960,-557);screen.drawImage(bookLayer,0,0);screen.restore();}else screen.drawImage(bookLayer,0,0);}
function triangle(texture,s,d){const[a,b,c]=s,[p,q,r]=d;const det=a.x*(b.y-c.y)+b.x*(c.y-a.y)+c.x*(a.y-b.y);if(Math.abs(det)<.0001)return;
 const solve=k=>[(p[k]*(b.y-c.y)+q[k]*(c.y-a.y)+r[k]*(a.y-b.y))/det,(p[k]*(c.x-b.x)+q[k]*(a.x-c.x)+r[k]*(b.x-a.x))/det,(p[k]*(b.x*c.y-c.x*b.y)+q[k]*(c.x*a.y-a.x*c.y)+r[k]*(a.x*b.y-b.x*a.y))/det];const X=solve('x'),Y=solve('y');ctx.save();const T=ctx.getTransform(),e=1.1/(Math.hypot(T.a,T.b)||1),cx=(p.x+q.x+r.x)/3,cy=(p.y+q.y+r.y)/3,grow=v=>{const dx=v.x-cx,dy=v.y-cy,l=Math.hypot(dx,dy)||1;return[v.x+dx/l*e,v.y+dy/l*e]};ctx.beginPath();ctx.moveTo(...grow(p));ctx.lineTo(...grow(q));ctx.lineTo(...grow(r));ctx.closePath();ctx.clip();ctx.transform(X[0],Y[0],X[1],Y[1],X[2],Y[2]);ctx.drawImage(texture,0,0);ctx.restore();}
let shadeCache=new WeakMap(),shadeList=[];function dropShades(){for(const c of shadeList)c.width=c.height=0;shadeList=[];shadeCache=new WeakMap();}
function shaded(texture,amount){const L=LOW_CANVAS?5:12,level=Math.round(amount*L);let cache=shadeCache.get(texture);if(!cache){cache=new Map();shadeCache.set(texture,cache);}if(!cache.has(level)){const c=offscreen(574,675),g=c.getContext('2d');shadeList.push(c);g.drawImage(texture,0,0);g.globalCompositeOperation='source-atop';const gr=g.createLinearGradient(0,0,574,0);gr.addColorStop(0,`rgba(35,27,18,${level/L*.25})`);gr.addColorStop(.5,`rgba(35,27,18,${level/L*.07})`);gr.addColorStop(1,`rgba(35,27,18,${level/L*.16})`);g.fillStyle=gr;g.fillRect(0,0,574,675);cache.set(level,c);}return cache.get(level);}
function addSheet(items,p,last,index){const back=p>.5,texture=shaded(back?(last?left:blankLeft):(index===0?introRight:blank),Math.sin(p*Math.PI));const N=44;
 for(let i=0;i<N;i++){const u=Math.max(0,(i-.5)/N),v=Math.min(1,(i+1.5)/N),a=C.point(u,0,p),b=C.point(v,0,p),c=C.point(v,1,p),d=C.point(u,1,p);const s0=(back?1-u:u)*574,s1=(back?1-v:v)*574;
 items.push({z:(a.z+b.z)/2+index*.15,draw:()=>{triangle(texture,[{x:s0,y:0},{x:s1,y:0},{x:s1,y:675}],[a,b,c]);triangle(texture,[{x:s0,y:0},{x:s1,y:675},{x:s0,y:675}],[a,c,d]);}});
 }}
function addRings(items){const im=assets['c1576.png'];
 // Each slice has its own depth on the metal arch. A raised paper occludes the
 // appropriate slices; the ring emerges through its punched hole as it turns.
 for(let x=10;x<96;x+=2){const center=908+x+1,r=(center-961)/44;const z=9+47*Math.sqrt(Math.max(0,1-r*r));items.push({z,draw:()=>ctx.drawImage(im,x/106*im.width,0,2/106*im.width,im.height,908+x,301,2.15,514)});}
}
function render(t=null){if(t===null||t>=total){renderStatic(t===null);return;}base();const items=[];if(t===null){flat(startRight,'right');flat(blankLeft,'left');addRings(items);}else if(t>=total){flat(left,'left');flat(right,'right');addRings(items);}else{
 flat(blankLeft,'left');flat(t>=times[8]?right:blank,'right');
 for(let i=0;i<9;i++){const p=clamp((t-times[i])/durations[i]);if(p===0)continue;if(p===1){flat(i===8?left:blankLeft,'left');continue;}
 // Contact shadow remains on the page stack, while the moving paper has depth.
 const a=C.point(.7,.5,p);ctx.save();ctx.globalAlpha=.13*Math.sin(p*Math.PI);ctx.filter='blur(16px)';ctx.fillStyle='#21190e';ctx.fillRect(Math.min(960,a.x),232,Math.max(8,Math.abs(a.x-960)),650);ctx.restore();addSheet(items,p,i===8,i);}
 addRings(items);}
 items.sort((a,b)=>a.z-b.z);for(const item of items)item.draw();present();}
function notice(message,timeout=5000){$('status').textContent=message;clearTimeout(notice.timer);if(timeout)notice.timer=setTimeout(()=>{$('status').textContent='';},timeout);}
function controls(){window.syncStationery?.();const ready=state==='ready';$('form').hidden=!ready;$('paper').hidden=!ready;$('actions').hidden=state!=='done';$('begin').disabled=state==='translating';$('selection').hidden=!selected||state!=='done';}
// Riffle sound for the page flip-through (assets/riffle.mp3, stretched to the 3.04s turn).
let riffleCtx,riffleBuffer;
try{riffleCtx=new AudioContext();fetch('assets/riffle.mp3').then(r=>r.arrayBuffer()).then(b=>riffleCtx.decodeAudioData(b)).then(x=>{riffleBuffer=x}).catch(()=>{});}catch{}
// Decoded up front (allowed while suspended); the visitor's click on the paper resumes it.
function primeRiffle(){riffleCtx?.resume().catch(()=>{});}
function playRiffle(){if(!riffleCtx||!riffleBuffer)return;const n=riffleCtx.createBufferSource();n.buffer=riffleBuffer;n.connect(riffleCtx.destination);n.start();}
async function play(){if(state!=='ready')return;primeRiffle();if(detecting){notice('사진을 준비하고 있어요…',0);state='translating';controls();await choosing?.catch(()=>{});state='ready';}job=$('dream').value.trim()||'우주비행사';state='translating';controls();notice('당신의 꿈을 영어로 옮기고 있어요…',0);
 try{const manual=$('englishFallback').value.trim();const result={translation:manual||await translateDream(job)};layoutCache.clear();english=result.translation.replace(/[.!]+$/,'');theme=namedTheme(job)||namedTheme(english)||Object.keys(frameIds)[Math.floor(Math.random()*3)];resetSlots();rebuild();state='turning';controls();notice('당신의 꿈이 있는 페이지로…',0);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)playRiffle();const began=performance.now(),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;const tick=now=>{lastTime=reduce?total:Math.min(total,now-began);render(lastTime);if(lastTime>=total){state='done';dropShades();$('book').setAttribute('aria-label',`Wild ${english}. 나는 자유로운 ${job}${C.subjectParticle(job)||'가'} 되고 싶어. 스티커를 눌러 조절하세요.`);controls();notice('스티커를 눌러 위치·크기·회전을 조절해 보세요.');}else raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);
 }catch(e){state='ready';controls();$('translationHelp').hidden=false;notice(e.message+' 다시 시도하거나 영문 표현을 직접 입력해 주세요.',0);}}
$('form').onsubmit=e=>{e.preventDefault();play();};$('paper').onclick=play;
function resetHome(){cancelAnimationFrame(raf);layoutCache.clear();uploadGeneration++;detecting=false;photo=null;photoUrl=null;face=null;pose=null;closeGallery();if($('upload'))$('upload').value='';for(const x of $('galleryGrid').children)x.classList.remove('is-picked');$('dream').value='';$('englishFallback').value='';$('translationHelp').hidden=true;$('preview').hidden=true;$('preview').removeAttribute('src');$('photoLabel').hidden=false;theme='astronaut';job='우주비행사';english='Astronaut';state='ready';lastTime=null;resetSlots();rebuild();render();controls();notice('');};

$('home').onclick=()=>{if(state!=='done')return;selected=null;state='returning';controls();syncBox();notice('첫 페이지로 돌아가고 있어요…',0);left=pageTexture('left');right=pageTexture('right');introRight=pageTexture('right','intro');const began=performance.now(),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;const tick=now=>{lastTime=reduce?0:Math.max(0,total-(now-began)*1.18);render(lastTime);if(lastTime<=0){resetHome();}else raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);};
$('share').onclick=()=>{$('share').classList.add('pulse');setTimeout(()=>$('share').classList.remove('pulse'),220);};
// Match the CSS sky frame in both the intro and the exported image.
function skyFrame(width,height){
 const [x,y,w,h,angle]=mobile?[.03333,.03937,.93333,.92126,0]:[.0405,.0287,.92,.9435,-.36*Math.PI/180];
 return {cx:width*(x+w/2),cy:height*(y+h/2),w:w*width,h:h*height,angle};
}
function clipSky(g,width,height){
 const {cx,cy,w,h,angle}=skyFrame(width,height);
 g.save();g.translate(cx,cy);g.rotate(angle);g.beginPath();g.rect(-w/2,-h/2,w,h);g.restore();g.clip();
}
function paintSky(g,width,height){
 const img=assets[mobile?'0863f.png':'998e9.png'];
 const {cx,cy,w,h,angle}=skyFrame(width,height);
 const k=Math.max(w/img.naturalWidth,h/img.naturalHeight);
 const sw=w/k,sh=h/k;
 g.save();g.translate(cx,cy);g.rotate(angle);
 g.drawImage(img,(img.naturalWidth-sw)/2,(img.naturalHeight-sh)/2,sw,sh,-w/2,-h/2,w,h);
 g.restore();
}
let stableHeight=innerHeight;
function resize(){
 // Mobile toolbar height changes must not reposition the diary at the handoff.
 if(mobile&&state!=='loading'&&innerWidth===resize.width&&Math.abs(innerHeight-stableHeight)<125)return;
 resize.width=innerWidth;
 const typing=document.activeElement===$('dream');if(!typing)stableHeight=innerHeight;const viewHeight=typing?stableHeight:innerHeight;const next=innerWidth<=600||innerWidth/viewHeight<.85,changed=next!==mobile;if(changed&&state!=='loading')layoutCache.set(theme+mobile,structuredClone(slots));mobile=next;document.body.classList.toggle('mobile',mobile);$('sky').src='assets/figma/'+(mobile?'0863f.png':'998e9.png');const w=mobile?390:1920,h=mobile?762:1080;scale=Math.min(innerWidth/w,viewHeight/h);$('stage').style.transform=`translate(-50%,-50%) scale(${scale})`;$('selection').style.setProperty('--handle',`${8/scale}px`);density=Math.min(mobile?4:2,Math.max(mobile?2:1.25,scale*(devicePixelRatio||1)));$('book').width=Math.round(w*density);$('book').height=Math.round(h*density);if(state!=='loading'){if(changed){resetSlots();rebuild();}render(lastTime);syncBox();}}
window.addEventListener('resize',resize);
$('dream').addEventListener('input',()=>{$('englishFallback').value='';$('translationHelp').hidden=true;});
$('dream').addEventListener('blur',()=>{setTimeout(resize,350);});
async function getDetector(){if(!detectorPromise)detectorPromise=(async()=>{const{FilesetResolver,FaceDetector}=await import('./vendor/vision_bundle.mjs');const files=await FilesetResolver.forVisionTasks('./vendor/wasm');return FaceDetector.createFromOptions(files,{baseOptions:{modelAssetPath:'./vendor/face_detector.tflite',delegate:'CPU'},runningMode:'IMAGE',minDetectionConfidence:.45});})().catch(e=>{detectorPromise=null;throw e;});return detectorPromise;}
function anchorFace(){if(!photo)return;WBPlacement.arrange(stickers,{photoWidth:photo.width,photoHeight:photo.height,photoBox:photoBounds(),face,pose,mobile});}
// Exhibition (display.html): preset gallery with precomputed faces. Public (index.html): device upload + live face detection.
const EXHIBIT=!!window.EXHIBIT;
const galleryPhotos=[1,2,3,4,6,7,8,9,10].map(n=>`assets/gallery/${String(n).padStart(2,"0")}.jpg`);
$('galleryGrid').innerHTML=galleryPhotos.map((src,i)=>`<button type="button" data-src="${src}" aria-label="사진 ${i+1}"><img src="${src}" alt="" loading="lazy" decoding="async"></button>`).join('');
function openGallery(){$('gallery').hidden=false;$('photoBox').setAttribute('aria-expanded','true');($('galleryGrid').querySelector('.is-picked')||$('galleryGrid').firstElementChild).focus();}
function closeGallery(){$('gallery').hidden=true;$('photoBox').setAttribute('aria-expanded','false');}
let uploadURL=null;
if(EXHIBIT)$('photoBox').onclick=openGallery;else{$('photoLabel').lastElementChild.textContent='당신의 어린 시절 사진을 업로드 해주세요';$('photoBox').removeAttribute('aria-haspopup');$('photoBox').onclick=()=>{getDetector().catch(()=>{});getPoseDetector().catch(()=>{});$('upload').click();};$('upload').onchange=e=>{const file=e.target.files[0];if(!file)return;if(uploadURL)URL.revokeObjectURL(uploadURL);uploadURL=URL.createObjectURL(file);choosePhoto(uploadURL);};}
$('galleryClose').onclick=()=>{closeGallery();$('photoBox').focus();};
$('gallery').addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();closeGallery();$('photoBox').focus();}});
$('galleryGrid').onclick=e=>{const b=e.target.closest('button[data-src]');if(!b)return;for(const x of $('galleryGrid').children)x.classList.toggle('is-picked',x===b);closeGallery();choosePhoto(b.dataset.src);};
function usePreset(p){face=p.face;pose=null;if(p.pose){let mask=null;const m=p.pose.mask;if(m){const raw=atob(m.b64),data=new Float32Array(raw.length);for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i)/255;mask={width:m.width,height:m.height,data};}pose={landmarks:p.pose.landmarks,mask};}return !!face||!!pose?.landmarks.length;}
async function loadPresetArt(url){const list=window.GALLERY_STICKERS?.[url]||[];await Promise.all(list.filter(x=>!assets[x.asset]).map(x=>imageLoad((/^[0-9a-f]{5}\.png$/.test(x.asset)?'assets/figma/':'assets/pieces/')+x.asset).then(im=>{assets[x.asset]=im}).catch(()=>{})));}
let choosing=null;function choosePhoto(url){return choosing=pickPhoto(url);}
async function pickPhoto(url){const generation=++uploadGeneration;detecting=true;notice('사진에서 얼굴 위치를 찾고 있어요…',0);try{const next=await imageLoad(url);if(generation!==uploadGeneration)return;photo=next;$('preview').src=url;$('preview').hidden=false;$('photoLabel').hidden=true;photoUrl=url;await loadPresetArt(url);const preset=window.GALLERY_PORTRAITS?.[url];const found=preset?usePreset(preset):await analyzePortrait(photo,generation);if(generation===uploadGeneration)notice(found?'인물 위치를 찾았어요. 꿈을 입력하고 종이를 눌러 펼쳐 보세요.':'인물 위치를 찾지 못했어요. 완성 화면에서 직접 조절할 수 있어요.');}catch{if(generation===uploadGeneration)notice('사진을 열지 못했어요. 다른 사진을 골라 주세요.');}finally{if(generation===uploadGeneration)detecting=false;}}
function pointer(e){const r=$('book').getBoundingClientRect();return{x:(e.clientX-r.left)/scale,y:(e.clientY-r.top)/scale};}
function localPoint(p,s){const a=-s.angle*Math.PI/180,dx=p.x-s.x,dy=p.y-s.y;return{x:dx*Math.cos(a)-dy*Math.sin(a),y:dx*Math.sin(a)+dy*Math.cos(a)};}
function syncBox(){window.syncStationery?.();const b=$('selection');b.hidden=!selected||state!=='done';if(!selected)return;Object.assign(b.style,{left:`${selected.x-selected.w/2}px`,top:`${selected.y-selected.h/2}px`,width:`${selected.w}px`,height:`${selected.h}px`,transform:`rotate(${selected.angle}deg)`});b.dataset.asset=selected.asset;}
function today(){const d=new Date(),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}.${p(d.getMonth()+1)}.${p(d.getDate())}`}
function updateResult(){render(total);syncBox();}
function startDrag(e,s,handle='move'){selected=s;syncBox();const p=pointer(e);drag={handle,p,s:{...s},initialAngle:Math.atan2(p.y-s.y,p.x-s.x)};e.currentTarget.setPointerCapture(e.pointerId);e.preventDefault();}
$('book').onpointerdown=e=>{if(state!=='done')return;const p=pointer(e);const hit=[...stickers].reverse().find(s=>{const q=localPoint(p,s);return Math.abs(q.x)<=s.w/2&&Math.abs(q.y)<=s.h/2;});selected=hit||null;syncBox();if(hit)startDrag(e,hit);};
$('selection').onpointerdown=e=>{if(selected)startDrag(e,selected,e.target.dataset.h||'move');};
function move(e){if(!drag||!selected)return;const p=pointer(e),d=drag,s=d.s;if(d.handle==='move'){selected.x=s.x+p.x-d.p.x;selected.y=s.y+p.y-d.p.y;}else if(d.handle==='rotate'){let angle=s.angle+(Math.atan2(p.y-s.y,p.x-s.x)-d.initialAngle)*180/Math.PI;if(e.shiftKey)angle=Math.round(angle/15)*15;selected.angle=angle;}else{const hx=d.handle.includes('e')?1:d.handle.includes('w')?-1:0,hy=d.handle.includes('s')?1:d.handle.includes('n')?-1:0,a=s.angle*Math.PI/180;const ax=-hx*s.w/2,ay=-hy*s.h/2;const anchor={x:s.x+ax*Math.cos(a)-ay*Math.sin(a),y:s.y+ax*Math.sin(a)+ay*Math.cos(a)};const q=localPoint(p,{...s,x:anchor.x,y:anchor.y});const vx=hx*s.w,vy=hy*s.h;const k=Math.max(.08,Math.min(8,(q.x*vx+q.y*vy)/(vx*vx+vy*vy)));selected.w=s.w*k;selected.h=s.h*k;const dx=hx*selected.w/2,dy=hy*selected.h/2;selected.x=anchor.x+dx*Math.cos(a)-dy*Math.sin(a);selected.y=anchor.y+dx*Math.sin(a)+dy*Math.cos(a);}updateResult();}
for(const el of [$('book'),$('selection')]){el.onpointermove=move;el.onpointerup=el.onpointercancel=()=>{drag=null;};}
window.addEventListener('keydown',e=>{if(state!=='done'||!selected)return;if(e.key==='Escape'){selected=null;syncBox();return;}const v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(v){e.preventDefault();selected.x+=v[0]*(e.shiftKey?10:1);selected.y+=v[1]*(e.shiftKey?10:1);updateResult();}});
let saving=false;
function downloadImage(blob){
 // Isolate browsers that navigate to the image instead of honoring download.
 const frame=document.createElement('iframe');
 frame.name='wildbird-save-'+Date.now();frame.hidden=true;frame.title='PNG 저장';
 const link=document.createElement('a'),url=URL.createObjectURL(blob);
 link.href=url;link.download='Wild-Bird.png';link.target=frame.name;link.hidden=true;
 document.body.append(frame,link);
 try{link.click()}finally{link.remove();setTimeout(()=>{frame.remove();URL.revokeObjectURL(url)},30000)}
}
$('save').onclick=async()=>{
 if(saving||state!=='done')return;saving=true;$('save').disabled=true;let out;
 try{
 const limit=mobile?3000000:5000000;
 const dpr=Math.min(Math.max(2,devicePixelRatio||1),3,4096/Math.max(innerWidth,innerHeight),Math.sqrt(limit/(innerWidth*innerHeight)));
 out=offscreen(Math.round(innerWidth*dpr),Math.round(innerHeight*dpr));
 const g=out.getContext('2d',{alpha:false});
 g.scale(dpr,dpr);g.fillStyle='#000';g.fillRect(0,0,innerWidth,innerHeight);paintSky(g,innerWidth,innerHeight);const r=$('book').getBoundingClientRect();g.drawImage($('book'),r.left,r.top,r.width,r.height);
 const blob=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('timeout')),20000);out.toBlob(value=>{clearTimeout(timer);value?resolve(value):reject(new Error('encode'));},'image/png');});
 out.width=out.height=1;downloadImage(blob);
 }catch(error){notice('이미지를 준비하지 못했어요. 잠시 후 다시 저장해 주세요.');}
 finally{if(out){out.width=1;out.height=1;}saving=false;$('save').disabled=false;controls();}
};

async function init(){try{resize();const files=new Set(['36d04.png','c1576.png','998e9.png','0863f.png','e1c63.svg','9bd4a.svg','55b25.png','upload-frame.png']);for(const items of Object.values(FigmaLayouts))for(const s of items)if(s.asset.endsWith('.png'))files.add(s.asset);await Promise.all([...files].map(async f=>assets[f]=await imageLoad('assets/figma/'+f)));await Promise.all([document.fonts.load('25px Aquiline'),document.fonts.load('12px Pretendard'),document.fonts.load('500 18px Pretendard')]);const params=new URLSearchParams(location.search),example=params.get('example');if(frameIds[example]){theme=example;job={doctor:'척척박사',singer:'가수',astronaut:'우주비행사'}[theme];english={doctor:'Doctor',singer:'Singer',astronaut:'Astronaut'}[theme];}const sample=params.get('portrait');if(frameIds[sample]){photo=assets[{astronaut:'88714.png',doctor:'51936.png',singer:'905fa.png'}[sample]];await analyzePortrait(photo,uploadGeneration);$('book').dataset.detected=JSON.stringify({face:!!face,body:!!pose?.landmarks.length,mask:!!pose?.mask});}resetSlots();rebuild();state='ready';lastTime=null;if(params.has('frame')||example){lastTime=params.has('frame')?Math.max(0,Math.min(total,+params.get('frame')||0)):total;state='done';}await Promise.all([...document.images].filter(im=>im.getAttribute('src')&&im.loading!=='lazy').map(im=>im.decode().catch(()=>{})));await document.fonts.ready;render(lastTime);controls();document.body.classList.remove('is-loading');notice(state==='done'?'스티커를 눌러 위치·크기·회전을 조절해 보세요.':'꿈을 입력한 뒤 종이를 누르면 펼쳐집니다.');}catch(e){state='error';$('loadingText').textContent='화면을 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.';notice('파일을 열지 못했어요. 폴더 전체를 풀고 시작.command로 실행해 주세요.',0);console.error(e);}}
function bookTransform(g){if(mobile){g.translate(195.23,381);g.rotate(Math.PI/2);g.scale(.39855,.39855);g.translate(-960,-557);}}
function renderStatic(isStart){screen.setTransform(1,0,0,1,0,0);screen.clearRect(0,0,$('book').width,$('book').height);screen.scale(density,density);screen.imageSmoothingEnabled=true;screen.imageSmoothingQuality='high';drawSlot(screen,startLayout().find(s=>s.asset==='6cacb.png'));screen.save();bookTransform(screen);screen.save();screen.beginPath();screen.rect(947,216,24,678);screen.rect(930,196,59,26);screen.rect(930,890,59,29);screen.clip();screen.drawImage(assets['36d04.png'],364,135,1272,848);screen.restore();pageShadow(screen,376,true);pageShadow(screen,970,false);screen.drawImage(blankLeft,376,220);screen.drawImage(blank,970,220);screen.restore();
 screen.save();screen.beginPath();if(mobile){screen.rect(60.5,148.2,269.1,228.8);screen.rect(60.5,385,269.1,228.8);}else{if(!isStart)screen.rect(376,220,574,675);screen.rect(970,220,574,675);}screen.clip();drawArt(screen,isStart);screen.restore();screen.save();bookTransform(screen);screen.drawImage(assets['c1576.png'],908,301,106,514);screen.restore();}
const translationCache=new Map();
const dreamNames={astronaut:'Astronaut','우주비행사':'Astronaut',doctor:'Doctor','박사':'Doctor','의사':'Doctor',singer:'Singer','가수':'Singer'};
function normalizeDream(value){return value.normalize('NFKC').trim().toLowerCase();}
function namedTheme(value){return Object.hasOwn(dreamNames,normalizeDream(value))?dreamNames[normalizeDream(value)].toLowerCase():null;}
// only English (Latin letters) is accepted: the translation memory sometimes answers in Chinese or Japanese
const englishOnly=t=>typeof t==='string'&&/[A-Za-z]/.test(t)&&/^[\x20-\x7E\u00C0-\u024F\u2018-\u201D\u2013\u2014\u2026]+$/.test(t.trim());
async function translateDream(value){
 const key=normalizeDream(value),fixed=Object.hasOwn(dreamNames,key)?dreamNames[key]:null;
 if(fixed)return fixed;
 if(/^[\x00-\x7F]+$/.test(value)&&/[A-Za-z]/.test(value))return value;
 if(englishOnly(translationCache.get(key)))return translationCache.get(key);
 try{const saved=JSON.parse(localStorage.getItem('wild-bird-translations')||'{}');if(englishOnly(saved[key]))return saved[key];}catch{}
 let quota=false;
 for(let attempt=0;attempt<2;attempt++){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);
  try{
   let translated=null;
   // Google's public translate endpoint first (always answers in English), the translation memory as a fallback
   try{const g=await (await fetch('https://translate.googleapis.com/translate_a/single?'+new URLSearchParams({client:'gtx',sl:'auto',tl:'en',dt:'t',q:value}),{signal:controller.signal,referrerPolicy:'no-referrer'})).json();
     const t=(g?.[0]||[]).map(p=>p?.[0]||'').join('').trim();if(englishOnly(t))translated=t;}catch{}
   if(!translated){
   const response=await fetch('https://api.mymemory.translated.net/get?'+new URLSearchParams({q:value,langpair:'ko|en',mt:'1'}),{signal:controller.signal,referrerPolicy:'no-referrer'});
   const result=await response.json();quota=result.quotaFinished===true||+result.responseStatus===429;
   if(quota)break;
   if(!response.ok||+result.responseStatus!==200||!result.responseData?.translatedText)throw new Error('unavailable');
   const decoder=document.createElement('textarea'),decode=t=>{decoder.innerHTML=t||'';return decoder.value.trim();};
   // the main answer first, then the other candidates (machine translation preferred), English only
   const others=(result.matches||[]).slice().sort((a,b)=>(b['created-by']==='MT!')-(a['created-by']==='MT!')||(+b.match||0)-(+a.match||0)).map(m=>m.translation);
   translated=[result.responseData.translatedText,...others].map(decode).find(englishOnly);if(!translated)throw new Error('untranslated');
   }
   translationCache.set(key,translated);
   try{const saved=JSON.parse(localStorage.getItem('wild-bird-translations')||'{}');saved[key]=translated;localStorage.setItem('wild-bird-translations',JSON.stringify(Object.fromEntries(Object.entries(saved).slice(-100))));}catch{}
   return translated;
  }catch{}finally{clearTimeout(timeout);}
 }
 throw new Error(quota?'오늘의 번역 서비스 사용량이 초과됐어요.':'번역 서비스 연결이 원활하지 않아요.');
}
async function getPoseDetector(){if(!posePromise)posePromise=(async()=>{const{FilesetResolver,PoseLandmarker}=await import('./vendor/vision_bundle.mjs');const files=await FilesetResolver.forVisionTasks('./vendor/wasm');return PoseLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:'./vendor/pose_landmarker_lite.task',delegate:'GPU'},runningMode:'IMAGE',numPoses:3,minPoseDetectionConfidence:.45,minPosePresenceConfidence:.45,outputSegmentationMasks:true});})().catch(e=>{posePromise=null;throw e;});return posePromise;}
async function analyzePortrait(source,generation){face=null;pose=null;try{const detector=await getDetector();if(generation!==uploadGeneration)return;const result=detector.detect(source);face=(result.detections||[]).sort((a,b)=>b.boundingBox.width*b.boundingBox.height-a.boundingBox.width*a.boundingBox.height)[0]||null;}catch(e){console.warn('Face detection unavailable',e.message);}try{const detector=await getPoseDetector();if(generation!==uploadGeneration)return;const result=detector.detect(source);try{const masks=result.segmentationMasks||[],landmarks=result.landmarks||[];let main=0;if(face&&landmarks.length){const b=face.boundingBox,fx=(b.originX+b.width/2)/source.width,fy=(b.originY+b.height/2)/source.height;main=landmarks.map((p,i)=>({i,d:(p[0].x-fx)**2+(p[0].y-fy)**2})).sort((a,b)=>a.d-b.d)[0].i;}let mask=null;if(masks.length){const m=masks[0],data=new Float32Array(m.getAsFloat32Array());for(const other of masks.slice(1)){const next=other.getAsFloat32Array();for(let i=0;i<data.length;i++)data[i]=Math.max(data[i],next[i]||0);}mask={width:m.width,height:m.height,data};}pose={landmarks:landmarks[main]||[],mask};}finally{result.close();}}catch(e){console.warn('Body detection unavailable',e.message);}return !!face||!!pose?.landmarks.length;}

init();
