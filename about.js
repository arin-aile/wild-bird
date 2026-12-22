(()=>{
'use strict';
if('scrollRestoration' in history)history.scrollRestoration='manual';
addEventListener('pageshow',()=>scrollTo(0,0));
scrollTo(0,0);
// Section heights of the Figma deck (frame 1592:2466, 1942px wide), exported to assets/about/NN.webp.
const H=[1156,374,1096,1080,1080,374,1080,1080,1080,954,826,1080,1043,1160,429,1191,1272,360,1080,1080,1080,1080,1080,891,1031,446,1080,1080,1080,1080,1162,420,1080,1131,1080,1080,978,1188,410,1080,1080,1080,1080,1080,1080,1080,1080,1080,1172,463,1080,1157,1157,1157,1157,1157,1080,1080,1080,1135,1141,447,1177,632];
// Slide reading lays every frame out as in the 16:9 deck (Figma 2719:954): scale and top-left of the
// 1942px web frame inside a 1920x1080 screen. Title cards and frames without a 16:9 twin sit centred.
// top and bottom edge colours of each frame image: the screen around a placed frame continues them
const EDGE=[["fdfeff","fafcfe"],["ffffff","ffffff"],["fefefe","eceef0"],["b5a6ab","bec6ce"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["ffffff","ffffff"],["ffffff","eceef0"],["eceef0","eceef0"],["0c0c0c","0c0c0c"],["0c0c0c","0c0c0c"],["0c0c0c","0c0c0c"],["010101","010101"],["0c0c0c","0c0c0c"],["000000","000000"],["000000","000000"],["000000","000000"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["ffffff","ffffff"],["ffffff","eceef0"],["eceef0","eceef0"],["e5e8ed","d1c9cd"],["e5e9ed","839eab"],["eceef0","eceef0"],["eceef0","eceef0"],["000000","000000"],["000000","000000"],["000000","000000"],["000000","000000"],["000000","000000"],["000000","000000"],["000000","000000"],["000000","000000"],["000000","000000"],["000000","000000"],["000000","000000"],["ebedee","ebedee"],["eceef0","ffffff"],["ffffff","ffffff"],["ffffff","ffffff"],["ffffff","ffffff"],["ffffff","ffffff"],["ffffff","ffffff"],["ccdae6","c4d3df"],["cfdde9","cfdbe6"],["f4f8fc","fffffd"],["ffffff","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["eceef0","eceef0"],["000000","000000"]];
// left and right edge colours of each frame, top to bottom (16 samples, or one colour)
const PROF={"0":["ffffff","ffffff"],"1":["ffffff","ffffff"],"2":[["fdfdfd","f5f7f9","eff1f3","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0"],["fdfdfd","f5f7f9","eff1f3","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0"]],"3":[["b5a6ab","aea4a8","a3a3a5","c8c9cd","c8cace","cfd0d4","cfd0d7","8d8b8e","867f81","adacb6","c0c6cd","bec3cb","bec3cb","e6edef","e5ecee","e5ecee"],["b2a6a8","b4a5aa","dae0e5","dce2e7","d8dfe3","dae0e4","a89a9c","9e8d91","948185","d3dbe2","ced9de","ccd4db","c5cdd4","d2dde0","d3dbe2","d2dce2"]],"4":["eceef0","eceef0"],"5":["eceef0","eceef0"],"6":["eceef0",["5589b9","5488b8","5386b7","5c8dbc","5e8fbe","5e8fbe","8da1b5","535e94","778dbd","7781a2","805a56","846f78","48373a","281110","d2c8ca","cbc0bd"]],"7":["eceef0","eceef0"],"8":["eceef0","eceef0"],"9":["eceef0","eceef0"],"10":["eceef0","eceef0"],"11":["eceef0","eceef0"],"12":["eceef0","eceef0"],"13":["eceef0","eceef0"],"14":["ffffff","ffffff"],"15":[["fefefe","fafafa","f7f6f9","f2f4f5","edeff1","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0"],["fefefe","fafafa","f7f6f9","f2f4f5","edeff1","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0"]],"16":["eceef0",["c5bacc","c2c2d4","c4859d","c1c0cf","dbbfc3","b8bccf","aeb9cc","9da7bf","a28d90","c2a6a7","d7ada7","e4b8ad","c68898","665c62","eceef0","eceef0"]],"17":["0c0c0c","0c0c0c"],"18":["0c0c0c","0c0c0c"],"19":["0c0c0c","0c0c0c"],"20":[["b7bfa8","b8bca4","c2c4aa","cbcbb0","c8c6a9","bfb89d","c9c9ae","928c83","aaa08c","c3c0a6","c3cbb2","bfcaaf","c1ccb2","c5ceb4","c3cbb2","c1ccb2"],"000000"],"21":[["1c1a19","1a1816","131313","191715","1f1d1b","1e1c18","1f1d1b","1c1b17","1c1b17","1c1b17","141414","121514","171717","171717","0e100f","0c0e10"],"000000"],"22":["000000","000000"],"23":["000000","000000"],"24":["000000","000000"],"25":["eceef0","eceef0"],"26":["eceef0","eceef0"],"27":["eceef0","eceef0"],"28":["eceef0","eceef0"],"29":["eceef0","eceef0"],"30":["eceef0",["eceef0","eceef2","eceef0","eceef0","eceef0","eceef2","eceef0","eceef2","eceef2","eceef2","eceef0","eceef2","eceef2","eceef0","eceef2","eceef0"]],"31":["ffffff","ffffff"],"32":[["fefefe","fcfbfc","f9f9f9","f5f7f9","f5f4f7","f1f3f4","edeff1","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0"],["fefefe","fcfbfc","f9f9f9","f5f7f9","f5f4f7","f1f3f4","edeff1","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","eceef0"]],"33":["eceef0","eceef0"],"34":[["c9d2c6","5b6e5f","314732","28332b","6b8356","c5b297","c5b1ad","a78b7e","977e61","735d3f","927360","d6c9c5","d1bdba","cfbfbb","c6b0a1","d3c0bb"],["b0c9df","348dc6","2a7dbc","4087ba","4a91b9","4e99b8","59a1b8","5ca7b7","63abb0","65abac","69abac","93b6bb","daddf3","d9daee","e2e5f9","daddf1"]],"35":[["e6eaed","e5e8ee","e3e7ed","e2e6eb","dde5e9","c5d1d8","aec3cc","9ab1bd","96afbb","8ea7b3","95acb7","859fab","849dac","87a0ac","87a0ac","87a0ac"],["a2bac1","9eb6c0","98b1c1","93acbb","8ea7b5","7d9aa9","8aa5b5","87a2b2","86a2af","849fad","809eaa","819daa","819cac","819cac","809dac","7b99a8"]],"36":["eceef0","eceef0"],"37":["eceef0","eceef0"],"38":["000000","000000"],"39":["000000","000000"],"40":["000000","000000"],"41":["000000","000000"],"42":["000000","000000"],"43":["000000","000000"],"44":["000000","000000"],"45":["000000","000000"],"46":["000000","000000"],"47":["000000","000000"],"48":["000000","000000"],"49":["ebedee","ebedee"],"50":[["eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","edeff1","eef0f2","f1f3f4","f3f5f7","f6f5f8","f7f7f7","f8fafb","fafafa","fdfdfd","fefefe"],["eceef0","eceef0","eceef0","eceef0","eceef0","eceef0","edeff1","eef0f2","f1f3f4","f3f5f7","f6f5f8","f7f7f7","f8fafb","fafafa","fdfdfd","fefefe"]],"51":["ffffff","ffffff"],"52":["ffffff","ffffff"],"53":["ffffff","ffffff"],"54":["ffffff","ffffff"],"55":["ffffff","ffffff"],"56":[["ccdae6","cfdde8","cfdde8","cddce7","cad8e3","cddde8","c8d9e3","c8d5e3","cad8e5","c6d6e3","c8d8e5","c8d5e3","c4d4e1","c5d5e2","c4d4e1","c2d3df"],["becddb","c1d1de","c0d0dd","c1d2dc","c4d2e0","bfcddb","bfcddb","becedb","c6d4e2","bfcddb","bdcbd8","c1cedc","c1cedc","bdcdda","c2d0dd","becedb"]],"57":[["c8d5e3","c5d3e1","c8d5e3","c8d5e3","c7d4e2","c5d3e3","c3d0e0","bcc9d7","c3cfdd","c9d5e1","c8d3e2","c9d5e1","c7d6e1","c8d5e3","c7d5e3","c9d4e3"],["d0dce8","d1dde9","ccd7e3","c8d6e1","cbd9e5","ccdae7","cbd9e6","ccdae8","cad8e5","c8d8e5","c8d5e3","c9d5e1","c8d4e0","c8d5e1","cfdce7","c4d2de"]],"58":["ffffff",["d8dfea","d8dfea","d9e1ea","d4dfec","d2deec","dbe4f1","fafcff","f0f4f9","edf2f7","f8f9fd","dae2eb","d8e1ea","d8e1ee","ffffff","ffffff","fffffd"]],"59":[["fefefe","fefefe","fdfdfd","fcfbfc","fafafa","f8fafb","f6f8fa","f5f7f9","f6f5f8","f5f4f7","f3f3f5","f1f3f4","eff1f3","eef0f2","edeff1","eceef0"],["b8c9d3","f9fafa","fafafb","fcfafa","cdd6d9","f8fafb","f6f8fa","f5f7f9","f6f5f8","f5f4f7","f3f3f5","f1f3f4","eff1f3","eef0f2","edeff1","eceef0"]],"60":["eceef0","eceef0"],"61":["eceef0","eceef0"],"62":["eceef0","eceef0"],"63":["000000","000000"]};
const FIT=[[0.8,183,78],[1,-11,326],[1.0,38,-10],[1,-11,0],[1.0,34,-14],[1,-11,364],[1,-11,0],[1.0,26,24],[1.0,26,2],[1.0,22,83],[1.0,12,128],[1.0,14,-26],[1.0,14,36],[1.0,10,56],[1,-11,310],[1.0,6,31],[1,-11,0],[1,-11,319],[1.11,-88,-27],[1,-11,-59],[1,-11,0],[1,-11,0],[1.0,-6,-37],[1,-11,130],[1.0,-10,87],[1,-11,296],[1.0,-16,-1],[1.0,-14,2],[1.0,-18,1],[0.75,180,194],[1.0,-22,-20],[1,-11,314],[0.89,80,99],[0.89,80,37],[1,-11,0],[1,-11,0],[1.0,-36,36],[1.0,-36,0],[1,-11,304],[1.0,22,-8],[1.0,24,36],[1.0,20,0],[1.0,8,0],[1.0,16,0],[1.0,14,-1],[1.0,12,0],[1.0,10,-2],[1.0,10,0],[1.0,-4,-46],[1,-11,302],[1.0,2,-16],[0.99,-1,8],[1.0,-6,2],[0.99,-5,8],[0.99,-9,1],[0.99,-9,18],[0.99,-1,-10],[0.98,-4,7],[0.96,13,0],[0.99,1,-18],[1.0,-8,-60],[1,-11,284],[1.0,-26,38],[1,-11,390]];
const CHAPTERS={0:'Cover',1:'Background',5:'About IVE',14:'Concept',25:'Wild Bird',31:'Design Plan',38:'Main Story',49:'Promotion',61:'Credit'};
const CARD=[32,33];                 // Figma 88 → 89: the left card moves to the centre and gets the sticker
const BOOK=[40,48];                 // Figma 96 → 104: the storybook, turned page by page
const SPREADS=BOOK[1]-BOOK[0]+1;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s),deck=$('#deck'),bar=$('#bar'),fill=$('#progress b');
const V='22'; // bump when assets/about is rebuilt
const src=i=>`assets/about/${String(i).padStart(2,'0')}.webp?v=${V}`;
const clamp=v=>Math.max(0,Math.min(1,v));
const seg=(p,a,b)=>clamp((p-a)/(b-a));
const inOut=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
const smooth=t=>t*t*(3-2*t);
const easeOut=t=>1-(1-t)**3;
const backOut=t=>{const c=1.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2;};
// Manual reading: scrolling only sets where a motion should be; the motion itself plays toward it
// at its own pace (a full run takes at least D seconds, quicker to catch up when far behind),
// so a fast flick or a jumpy wheel no longer skips it. The auto deck keeps plain scroll-linking.
const AUTO=new URLSearchParams(location.search).has('auto');
const tws=new WeakMap();let unsettled=false,lastFrame=0,dtS=0;
const PPT=!AUTO&&!reduced;   // manual deck reads like slides: one scroll = one step
let cur=0;const stopOf=new Map();const turnOf=el=>stopOf.get(el)??-1;
function tw(key,target,D=.8,lin=false){
 if(AUTO||reduced){tws.set(key,target);return target;}
 let v=tws.get(key);if(v===undefined){tws.set(key,target);return target;}
 const d=target-v;if(Math.abs(d)<.0005){tws.set(key,target);return target;}
 const step=(lin?1/D:Math.max(1/D,Math.abs(d)*1.5))*dtS;
 v=Math.abs(d)<=step?target:v+Math.sign(d)*step;tws.set(key,v);unsettled=true;return v;
}

// Page background designed in Figma (1597:1056): one slice per frame, centred behind it at
// 3040/1942 x the column width (assets/about/bg, colours in assets/about/edges.js).
const BG=window.ABOUT_BG||[];
const pad=i=>String(i).padStart(2,'0');
const col=(i,k)=>BG[i]?'#'+BG[i][k]:'#eceef1';
const bgOf=(i,h='100%',w='var(--col)')=>`url(assets/about/bg/${pad(i)}.webp?v=16) center/max(100%, ${w} * 3040 / 1942) ${h} no-repeat`;

const VIDEOS=window.ABOUT_VIDEOS||[],videoEls=[];
const BUILD=window.ABOUT_BUILD||{};
// Plain (unpinned) slides that build from named layers in their own order while they scroll up:
// t is the part of the slide's reveal (0→1) a layer takes, fx how it comes in (see fxStyle).
const STEP={
 10:{L:{b1:{fx:'rise',t:[0,.2]},a1:{fx:'drop',t:[.2,.3]},b2:{fx:'rise',t:[.3,.5]},a2:{fx:'drop',t:[.5,.6]},b3:{fx:'rise',t:[.6,.8]}}},
};
const marks={};
function slide(i){
 const s=document.createElement('section');
 const spec=!reduced&&STEP[i];
 s.className='slide'+(H[i]<500?' title':'')+(i===0?' first':'');
 s.style.background=`${bgOf(i)},${col(i,0)}`;
 const img=new Image();img.alt='';img.decoding='async';img.style.aspectRatio=`1942/${H[i]}`;
 // Plain slides with separable elements (ABOUT_BUILD): the empty frame comes up first, then
 // its elements settle in one after another, like a quiet slide build.
 const step=spec&&(window.ABOUT_FX||{})[i];
 const build=!reduced&&(step||BUILD[i]);
 const file=n=>`assets/about/fx/${pad(i)}-${n}.webp?v=${V}`;
 // Scenes on the page background (23, 24) have no base of their own: an empty spacer keeps the frame's size.
 const noBase=step&&!step.some(L=>L.n==='base');
 const first=noBase?'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==':build?file('base'):src(i);
 if(i<3)img.src=first;else img.dataset.src=first;
 const frame=document.createElement('div');frame.className='frame';frame.append(img);
 if(build){
   s.classList.add('build');const els=[];
   for(const L of step||BUILD[i]){
     if(L.n==='base'||(step&&!(L.n in spec.L)))continue;
     const im=new Image();im.className='el';im.alt='';im.decoding='async';
     if(i<3)im.src=file(L.n);else im.dataset.src=file(L.n);
     im.style.cssText=`left:${L.x/19.42}%;top:${L.y/H[i]*100}%;width:${L.w/19.42}%`;
     im._L=L;if(step)im._o=spec.L[L.n];
     frame.append(im);els.push(im);
   }
   s._els=els;s._spec=spec;
   if(step&&spec.halo){const g=document.createElement('div');g.className='halo';frame.insertBefore(g,els[0]);s._halo=g;}
 }
 const vids=VIDEOS.filter(v=>v.sec===i);
 if(vids.length&&!reduced){
   const media=document.createElement('div');media.className='media';media.style.height=`${H[i]}px`;
   for(const v of vids){
     const clip=document.createElement('div');clip.className='clip';
     clip.style.clipPath=`polygon(${v.clip.map(([x,y])=>`${x}px ${y}px`).join(',')})`;
     const vid=document.createElement('video');
     vid.muted=true;vid.loop=true;vid.playsInline=true;vid.preload='none';
     vid.setAttribute('muted','');vid.setAttribute('playsinline','');vid.setAttribute('aria-hidden','true');
     vid.dataset.src=`${v.src}?v=${V}`;
     vid.style.width=`${v.w}px`;vid.style.height=`${v.h}px`;vid.style.transform=`matrix(${v.m.join(',')})`;
     // The still frame underneath stays until the video actually plays, so there is no flash.
     vid.addEventListener('playing',()=>vid.classList.add('on'));
     clip.append(vid);media.append(clip);videoEls.push(vid);
   }
   frame.append(media);
 }
 s.append(frame);return s;
}
function cardScene(){
 const s=document.createElement('section');s.className='scene held';s.id='cardScene';
 s.innerHTML=`<div class="pin"><div class="glow"></div><div class="stage"><div class="flat"></div><img class="base" src="${src(CARD[0])}" alt="IVE의 주제와 시각 언어">`+
 `<img class="card a" src="assets/about/card-a.png?v=${V}" alt=""><img class="card b" src="assets/about/card-b.png?v=${V}" alt="Looks Can Kill · 걸히어로, 영화배우">`+
 `<img class="caption" src="assets/about/caption.png?v=${V}" alt="판타지 / 일러스트">`+
 `<img class="sticker" src="assets/about/sticker.png?v=${V}" alt="이번 컴백에서도 확인"></div></div>`;
 return s;
}
function bookScene(){
 const s=document.createElement('section');s.className='scene';s.id='bookScene';s.style.height=`${100+(SPREADS-1)*70}vh`;
 s.innerHTML=`<div class="pin"><div class="stage"><div class="book"><div class="l"></div><div class="r"></div>`+
 `<div class="leaf"><div class="front"></div><div class="back"></div></div>`+
 `<button class="nav prev" aria-label="이전 페이지"></button><button class="nav next" aria-label="다음 페이지"></button></div>`+
 `</div></div>`;
 return s;
}

// Held slides (Figma comments on 1592:2466): the slide pins while its layers come in one by
// one with the scroll (p 0→1), then the page scrolls on. Layers come from assets/about/fx
// (.work/build_fx.py); t is the part of p a layer takes, fx how it comes in.
const FX=window.ABOUT_FX||{};
const seq=(names,a,b,fx)=>{const step=(b-a)/names.length;return Object.fromEntries(names.map((k,j)=>[k,{fx,t:[a+step*j,Math.min(b,a+step*(j+1.7))]}]));};
const range=(p,n)=>Array.from({length:n},(_,j)=>p+(j+1));
const HOLD={
 3:{len:70,split:.3,slow:3.2,L:{card1:{fx:'rise',t:[0,.16]},card2:{fx:'rise',t:[.12,.3]},photo:{fx:'sweep',t:[.3,.56]},ive:{fx:'land',t:[.54,.74]},head:{fx:'none'}}},
 8:{len:110,L:{line1:{fx:'wipe',t:[0,.38]},line2:{fx:'wipe',t:[.4,.78]},...seq(range('i',5),0,.38,'rise'),...seq(['i6','i7','i8','i9','i10'],.4,.78,'rise')}},
 15:{len:70,L:{left:{fx:'rise',t:[0,.2]},arrow:{fx:'slide',t:[.22,.38]},right:{fx:'rise',t:[.38,.62]}}},
 20:{len:100,merge:21,shade:[.04,.4],L:{head:{fx:'none'},text:{fx:'rise',t:[.36,.62]}}},
 23:{len:70,fill:true,L:{arrow:{fx:'drop',t:[0,.2]},text:{fx:'rise',t:[.18,.42]},hl:{fx:'wipe',t:[.44,.7]}}},
 24:{len:110,fill:true,halo:true,L:{card:{fx:'emph',t:[0,.55]}}},
 26:{len:100,L:{phone:{fx:'rise',t:[0,.12],move:[.14,.42],dx:576},line:{fx:'wipe',t:[.4,.54]},box:{fx:'rise',t:[.5,.7]}}},
 29:{len:100,L:{arrow:{fx:'drop',t:[0,.16]},chip:{fx:'pop',t:[.14,.26]},text:{fx:'rise',t:[.22,.42]},h1:{fx:'wipe',t:[.44,.56]},h2:{fx:'wipe',t:[.56,.66]},h3:{fx:'wipe',t:[.66,.76]}}},
 30:{len:110,L:{comments:{fx:'rise',t:[0,.1],move:[.12,.4],dx:476},arrow:{fx:'slide',t:[.38,.5]},chip:{fx:'pop',t:[.48,.56]},text:{fx:'rise',t:[.52,.64]},h1:{fx:'wipe',t:[.62,.7]},h2:{fx:'wipe',t:[.68,.76]},h3:{fx:'wipe',t:[.74,.82]}}},
 34:{len:100,L:{title:{fx:'rise',t:[0,.12]},lphoto:{fx:'fade',t:[.1,.32]},card1:{fx:'rise',t:[.16,.32]},plus:{fx:'pop',t:[.34,.44]},rphoto:{fx:'fade',t:[.44,.66]},card2:{fx:'rise',t:[.48,.64]},top:{fx:'none'}}},
 36:{len:80,L:{c1:{fx:'rise',t:[0,.22]},c2:{fx:'rise',t:[.22,.44]},c3:{fx:'rise',t:[.44,.66]}}},
 62:{len:140,L:{trunk:{fx:'grow',t:[0,.06]},rail:{fx:'spread',t:[.06,.14]},br:{fx:'grow',t:[.14,.2]},...seq(range('g',8),.2,.5,'rise'),...seq(range('c',8),.54,.8,'fade')}},
};
// Only these still pin the screen (asked for in Figma: the page darkens into the insight; the eight
// cells fill in on a still screen). The rest build in place while they scroll up, at their own
// positions, so the page never stretches into empty space.
const PIN=new Set([20,62]);
for(const k of Object.keys(HOLD))if(!PIN.has(+k)){STEP[k]=HOLD[k];delete HOLD[k];}
const held=[];
function holdScene(i){
 const d=HOLD[i],h=H[i],s=document.createElement('section');
 s.className='scene held'+(d.fill?' fill':'');s.style.cssText=`--sw:min(var(--col),calc(100vh * 1942 / ${h}));--sh:calc(var(--sw) * ${h} / 1942);--len:${d.len}vh`;
 const pin=document.createElement('div');pin.className='pin';
 const stage=document.createElement('div');stage.className='stage';stage.style.aspectRatio=`1942/${h}`;
 const file=n=>`assets/about/fx/${pad(i)}-${n}.webp?v=${V}`;
 // Fill scenes show the stretched page background only; their base is just the frame's fill.
 if(!d.fill){const base=new Image();base.className='base';base.alt='';base.dataset.src=file('base');stage.append(base);}
 if(d.halo){const g=document.createElement('div');g.className='halo';stage.append(g);}
 const layers=[];
 for(const L of FX[i]||[]){
   if(L.n==='base'||!(L.n in d.L))continue;
   if(L.n==='head'&&d.shade){const sh=document.createElement('div');sh.className='shade';stage.append(sh);}
   const im=new Image();im.className='ly';im.alt='';im.dataset.src=file(L.n);
   im.style.cssText=`left:${L.x/19.42}%;top:${L.y/h*100}%;width:${L.w/19.42}%`;
   stage.append(im);layers.push([im,d.L[L.n]]);
 }
 pin.append(stage);s.append(pin);
 const last=d.merge||i;
 pin.style.setProperty('--above',col(i,1));pin.style.setProperty('--below',col(last,2));
 held.push({el:s,pin,stage,d,layers,shade:stage.querySelector('.shade'),halo:stage.querySelector('.halo'),i,p:-1});
 return s;
}
for(let i=0;i<H.length;i++){
 const start=i;let el;
 if(!reduced&&i===CARD[0]){el=cardScene();i=CARD[1];}
 else if(!reduced&&i===BOOK[0]){el=bookScene();i=BOOK[1];}
 else if(!reduced&&HOLD[i]&&FX[i]){el=holdScene(i);i=HOLD[i].merge||i;}
 else el=slide(i);
 el.dataset.i=start;if(CHAPTERS[start])marks[start]=el;
 deck.append(el);
}
// Top and bottom margins of the designed background.
for(const [k,[c,h]] of Object.entries(window.ABOUT_BG_ENDS||{})){
 const b=document.createElement('div');b.className='band';b.style.setProperty('--h',h);
 b.style.background=k==='end'?`linear-gradient(${col(H.length-1,2)},#${c})`:`url(assets/about/bg/${k}.webp?v=16) center/max(100%, var(--col) * 3040 / 1942) 100% no-repeat,#${c}`;
 k==='top'?deck.prepend(b):deck.append(b);
}

// Chapter navigation
const nav=$('#chapters'),buttons=[];
for(const [i,label] of Object.entries(CHAPTERS)){
 const b=document.createElement('button');b.type='button';b.textContent=label;
 b.onclick=()=>PPT?goTo(turnOf(marks[i])):+i===0?scrollTo({top:0,behavior:reduced?'auto':'smooth'}):marks[i].scrollIntoView({behavior:reduced?'auto':'smooth'});
 nav.append(b);buttons.push([marks[i],b]);
}

// Pinned scenes: the frame's slice behind the stage; its top/bottom colours fill the rest.
function sceneBg(pin,i){pin.style.background=`${bgOf(i,'var(--sh)','var(--sw)')},linear-gradient(${col(i,1)} 50%,${col(i,2)} 50%)`;}
if($('#cardScene')){
 const pin=$('#cardScene .pin'),end=col(CARD[1],0);sceneBg(pin,CARD[0]);
 pin.querySelector('.glow').style.background=end;pin.querySelector('.flat').style.background=end;
}

// Gradient slides fill the screen with their (stretched) background slice instead of edge colours.
for(const sc of held)sc.d.fill?sc.pin.style.background=`${bgOf(sc.i,'100%','var(--sw)')},${col(sc.i,0)}`:sceneBg(sc.pin,sc.i);
// Frames 22-24 run one long gradient (black → blue, then into the light grey of 25). It is drawn
// on the sections themselves, so it flows on through the held scenes without steps or seams.
const GRAD=window.ABOUT_GRAD||{};
if(GRAD[22])for(const el of deck.children){
 const i=+el.dataset.i;if(!(i in GRAD))continue;
 const stops=i===24?[GRAD[24][0]+' 50%',col(25,1).slice(1)]:GRAD[i];
 el.style.background=`linear-gradient(${stops.map(c=>'#'+c).join(',')})`;
 const pin=el.querySelector('.pin');if(pin)pin.style.background='none';
}
const heldLoader=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){for(const im of e.target.querySelectorAll('img[data-src]')){im.src=im.dataset.src;delete im.dataset.src;}heldLoader.unobserve(e.target);}},{rootMargin:'250% 0px'});
held.forEach(sc=>heldLoader.observe(sc.el));
// Images load a couple of screens ahead of the reader.
const loader=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){for(const im of e.target.querySelectorAll('img[data-src]')){im.src=im.dataset.src;delete im.dataset.src;}loader.unobserve(e.target);}},{rootMargin:'250% 0px'});
// Scroll-linked reveal: each slide's --p runs 0→1 while it rises from the bottom of the
// screen, and back again when scrolling up — so it repeats for every visitor, no reload.
const onScreen=new Set();
const io=new IntersectionObserver(es=>{for(const e of es){
 if(e.isIntersecting)onScreen.add(e.target);else{onScreen.delete(e.target);const q=e.boundingClientRect.top>0?0:1;tws.set(e.target,q);e.target.style.setProperty('--p',q);if(e.target._els)drawBuild(e.target,q);}
}request();});
document.querySelectorAll('.slide').forEach(s=>{loader.observe(s);if(!s.classList.contains('first')){s.style.setProperty('--p',0);if(s._els)drawBuild(s,0);io.observe(s);}});
function reveal(){
 const vh=innerHeight,atEnd=scrollY>=document.documentElement.scrollHeight-vh-2;
 for(const s of onScreen){
   const top=s.getBoundingClientRect().top;
   // Slides drift up over the lower ~half of the screen; title cards write out a bit later.
   const p=s.classList.contains('title')?seg(vh-top,vh*.12,vh*.62):seg(vh-top,0,vh*.5);
   s.style.setProperty('--p',tw(s,PPT?(turnOf(s)<=cur?1:0):atEnd?1:p,.7).toFixed(3));
   // Elements follow a little behind the frame, spread over most of the way up the screen.
   if(s._els)drawBuild(s,atEnd?1:null);
 }
}
// Each element comes in where it sits, as it reaches the lower part of the screen (pos), and
// never ahead of the ones before it in the slide's order (seq, along the slide's way up: q is 0 when
// its top meets the bottom of the screen and 1 once all of it is in view). Whichever is later wins.
function drawBuild(s,end){
 const els=s._els;if(!els||!els.length)return;
 const vh=innerHeight,r=s.querySelector('.frame').getBoundingClientRect(),k=r.width/1942;
 const clk=s._clk||(s._clk={});
 const q=end!=null?(tws.set(clk,end),end):PPT?(s._b!=null?tw(clk,cur>=s._b?1:turnOf(s)<=cur?s._spec.split:0,cur>=s._b?s._spec.slow:1.6,true):tw(clk,turnOf(s)<=cur?1:0,1.2,true)):seg(vh-r.top,vh*.05,Math.min(r.height,vh*.9)+vh*.12);
 const n=els.length;
 els.forEach((el,j)=>{
   const L=el._L,o=el._o||{fx:'rise',t:[.45*j/Math.max(1,n-1),.45*j/Math.max(1,n-1)+.4]};
   const y=r.top+(L.y+Math.min(L.h*.25,120))*k;
   const pos=end!=null||PPT?(end??1):seg(vh-y,vh*.04,vh*.26);
   let e=o.fx==='none'?1:Math.min(pos,seg(q,o.t[0],o.t[1]));
   if(end!=null||PPT)tws.set(el,e);else e=tw(el,e,.6);
   if(o.fx==='none')el.style.opacity=1;else fxStyle(el,o,e,k,o.move?seg(q,o.move[0],o.move[1]):1);
   if(j===0&&s._halo)s._halo.style.opacity=smooth(e).toFixed(3);
 });
}

// Videos: scale their 1942px layout to the column, play only while on screen.
function fitMedia(){const f=document.querySelector('.slide .frame');if(f)document.documentElement.style.setProperty('--k',f.clientWidth/1942);
 for(const m of document.querySelectorAll('.slide .media')){const fr=m.closest('.frame');fr.closest('.slide').style.setProperty('--k',fr.clientWidth/1942);}}
fitMedia();addEventListener('resize',fitMedia);
const vio=new IntersectionObserver(es=>{for(const e of es)for(const v of e.target.querySelectorAll('video')){
 if(e.isIntersecting){if(v.dataset.src){v.src=v.dataset.src;delete v.dataset.src;}v.play().catch(()=>{});}
 else if(!v.paused)v.pause();
}});
new Set(videoEls.map(v=>v.closest('.frame'))).forEach(f=>vio.observe(f));
const card=$('#cardScene');
const cs=card&&{base:card.querySelector('.base'),a:card.querySelector('.card.a'),b:card.querySelector('.card.b'),st:card.querySelector('.sticker'),cap:card.querySelector('.caption'),glow:card.querySelector('.glow'),pin:card.querySelector('.pin')};
const MOVE=610/578*100,DY=4/828*100,CDY=4/162*100; // 88 → 89: the card travels 610px right, 4px down (in % of its own box)
function drawCard(p){
 const fade=seg(p,.06,.3),move=inOut(seg(p,.26,.56)),swap=seg(p,.56,.72),stick=seg(p,.74,.9);
 cs.base.style.opacity=1-fade;cs.glow.style.opacity=fade;
 cs.pin.style.setProperty('--above',mix(col(CARD[0],1),col(CARD[1],0),fade));cs.pin.style.setProperty('--below',mix(col(CARD[0],2),col(CARD[1],0),fade));
 const lift=Math.sin(Math.PI*move)*1.5; // the card rises slightly while it travels
 // The card turns over once in the centre and shows the new images on its other side.
 const turn=inOut(swap),showB=turn>=.5,angle=showB?(turn-1)*180:turn*180;
 const flip=`perspective(2200px) rotateY(${angle}deg)`;
 cs.a.style.transform=`translate(${move*MOVE}%,${move*DY-lift}%) ${showB?'':flip}`;
 cs.b.style.transform=showB?flip:'none';
 cs.cap.style.transform=`translate(${move*MOVE}%,${move*CDY}%)`;
 cs.a.style.opacity=showB?0:1;
 cs.b.style.opacity=showB?1:0;
 const s=backOut(stick);
 cs.st.style.opacity=clamp(stick*3);
 cs.st.style.transform=`scale(${1.7-.7*s}) rotate(${-24*(1-s)}deg)`;
 cs.st.style.filter=`drop-shadow(0 ${10*(1-stick)}px ${14*(1-stick)}px rgba(219,70,150,${.35*(1-stick)}))`;
}

// Book scene
const book=$('#bookScene');
const bk=book&&{l:book.querySelector('.l'),r:book.querySelector('.r'),leaf:book.querySelector('.leaf'),front:book.querySelector('.front'),back:book.querySelector('.back'),pin:book.querySelector('.pin')};
const spread=n=>`url(assets/about/book-${n}.webp?v=${V})`;
let bookReady=false,lastPage=-1;
function loadBook(){if(bookReady)return;bookReady=true;for(let n=1;n<=SPREADS;n++){const i=new Image();i.src=`assets/about/book-${n}.webp?v=${V}`;}}
function drawBook(p){
 const t=p*(SPREADS-1),k=Math.min(Math.floor(t),SPREADS-1),turn=k>=SPREADS-1?0:smooth(seg(t-k,.12,.88));
 const n=k+1; // 1-based spread under the reader
 if(n!==lastPage){
   lastPage=n;
   bk.l.style.backgroundImage=spread(n);
   bk.front.style.backgroundImage=spread(n);
   const next=Math.min(n+1,SPREADS);
   bk.r.style.backgroundImage=spread(k>=SPREADS-1?n:next);
   bk.back.style.backgroundImage=spread(next);
 }
 bk.leaf.style.visibility=k>=SPREADS-1?'hidden':'visible';
 bk.leaf.style.transform=`rotateY(${-180*turn}deg)`;
 const shade=Math.sin(Math.PI*turn);
 bk.leaf.style.setProperty('--shade',shade.toFixed(3));
 bk.r.style.setProperty('--under',(shade*.8).toFixed(3));
 const shown=Math.min(SPREADS,Math.round(t)+1);
 // The designed background runs from black to grey across frames 96-104: follow it page by page.
 const i=BOOK[0]+Math.min(k,SPREADS-1),f=t-k;
 bk.pin.style.background=mix(col(i,1),col(i,2),Math.min(1,f));
}
const hex=c=>[1,3,5].map(j=>parseInt(c.slice(j,j+2),16));
const mix=(a,b,f)=>{const A=hex(a),B=hex(b);return `rgb(${A.map((v,j)=>Math.round(v+(B[j]-v)*f)).join(',')})`;};
function goPage(dir){
 if(PPT)return step(dir);
 const span=book.offsetHeight-innerHeight,t=clamp((scrollY-book.offsetTop)/span)*(SPREADS-1);
 const target=Math.max(0,Math.min(SPREADS-1,dir>0?Math.floor(t+.02)+1:Math.ceil(t-.02)-1));
 scrollTo({top:book.offsetTop+span*target/(SPREADS-1),behavior:'smooth'});
}
if(book){book.querySelector('.next').onclick=()=>goPage(1);book.querySelector('.prev').onclick=()=>goPage(-1);}

// One layer at progress p of its scene: how it comes in (k = stage px per Figma px).
function fxStyle(im,o,e,k,mv=1){
 if(o.fx==='none')return;
 const v=easeOut(e);
 let op=v,tx=0,ty=0,sc_=1,clip='none',blur=0;
 if(o.fx==='rise')ty=(1-v)*40*k;
 else if(o.fx==='drop')ty=-(1-v)*36*k;
 else if(o.fx==='slide')tx=-(1-v)*70*k;
 else if(o.fx==='pop'){op=clamp(e*2.5);sc_=.6+.4*backOut(e);}
 else if(o.fx==='wipe'){op=e>0?1:0;clip=`inset(-2% ${((1-v)*100).toFixed(2)}% -2% 0)`;}
 else if(o.fx==='emph'){op=clamp(e*1.8);sc_=.62+.38*backOut(e);ty=(1-v)*70*k;blur=(1-v)*18;}
 // a line drawn downwards / outwards from its centre
 else if(o.fx==='grow'){op=e>0?1:0;clip=`inset(0 0 ${((1-v)*100).toFixed(2)}% 0)`;}
 else if(o.fx==='spread'){op=e>0?1:0;const g=((1-v)*50).toFixed(2);clip=`inset(-50% ${g}% -50% ${g}%)`;}
 // a picture laid down across the frame, left to right, settling as it goes
 else if(o.fx==='sweep'){const w=inOut(e);op=e>0?1:0;clip=`inset(0 ${((1-w)*100).toFixed(2)}% 0 0)`;}
 // set down on top: a touch larger and soft, then in place
 else if(o.fx==='land'){op=clamp(e*1.6);sc_=1.3-.3*backOut(e);blur=(1-v)*10;}
 if(o.move)tx+=o.dx*k*(1-inOut(mv));
 im.style.opacity=op.toFixed(3);
 im.style.transform=tx||ty||sc_!==1?`translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${sc_.toFixed(4)})`:'none';
 im.style.clipPath=clip;
 im.style.filter=blur>.2?`blur(${(blur*k*2).toFixed(1)}px)`:'none';
}
function drawHeld(sc,p){
 const k=sc.stage.clientWidth/1942;
 for(const [im,o] of sc.layers)if(o.fx!=='none')fxStyle(im,o,seg(p,o.t[0],o.t[1]),k,o.move?seg(p,o.move[0],o.move[1]):1);
 if(sc.shade)sc.shade.style.opacity=smooth(seg(p,sc.d.shade[0],sc.d.shade[1])).toFixed(3);
 if(sc.halo)sc.halo.style.opacity=(smooth(seg(p,.18,.58))*(1-.45*seg(p,.72,1))).toFixed(3);
}

// Scroll loop
let lastY=0,ticking=false;
// lead: held scenes start building while their stage is still rising into place, so nobody
// waits on an empty pinned screen; each finishes with a short beat to read before moving on.
function progressOf(el,lead=0){
 const pin=el.querySelector('.pin'),top=parseFloat(getComputedStyle(pin).top)||0,L=lead*innerHeight;
 return clamp((scrollY+top-el.offsetTop+L)/(el.offsetHeight-pin.offsetHeight+L));
}
function update(){
 ticking=false;
 const now=performance.now();dtS=lastFrame?Math.min(.05,(now-lastFrame)/1000):0;lastFrame=now;
 const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
 fill.style.transform=`scaleX(${max>0?y/max:0})`;
 if(Math.abs(y-lastY)>6){bar.classList.toggle('away',y>lastY&&y>120);lastY=y;}
 let current=buttons[0];
 for(const pair of buttons)if(pair[0].offsetTop<=y+innerHeight*.4)current=pair;
 for(const pair of buttons)pair[1].setAttribute('aria-current',String(pair===current));
 reveal();
 if(card)drawCard(PPT?tw(cs,(card._b??turnOf(card))<=cur?1:0,2,true):tw(cs,progressOf(card),1.8));
 for(const sc of held){
   const r=sc.el.getBoundingClientRect(),near=r.bottom>-innerHeight*.5&&r.top<innerHeight*1.5;
   const p=near?(PPT?tw(sc,(sc.el._b??turnOf(sc.el))<=cur?1:0,sc.i===62?3.2:1.6,true):tw(sc,progressOf(sc.el,.5),1.4)):(r.top>0?0:1);if(!near)tws.set(sc,p);
   if(p!==sc.p){sc.p=p;drawHeld(sc,p);}
 }
 if(book){if(book.offsetTop-y<innerHeight*3)loadBook();drawBook(tw(bk,progressOf(book)*(SPREADS-1),.9)/(SPREADS-1));}
 // keep playing until every motion has reached the scroll position
 if(unsettled){unsettled=false;request();}else lastFrame=0;
}
const request=()=>{if(!ticking){ticking=true;requestAnimationFrame(update);}};
addEventListener('scroll',request,{passive:true});
addEventListener('resize',request);
addEventListener('pointermove',e=>{if(e.clientY<70)bar.classList.remove('away');},{passive:true});
update();

// Slide-by-slide reading (manual only). Every slide is a stop, held scenes stop once they are
// in place, the storybook stops on each spread. The wheel, a swipe or a key moves exactly one stop;
// the travel is a short eased glide and the next gesture waits until it lands.
const stops=[];
function buildStops(){
 stops.length=0;const vh=innerHeight,max=document.documentElement.scrollHeight-vh;
 for(const el of deck.children){
   if(el.classList.contains('slide')){stops.push({el,y:el.offsetTop});if(el._spec?.split){el._b=stops.length;stops.push({el,y:el.offsetTop});}}
   else if(el.classList.contains('scene')){
     const pin=el.querySelector('.pin'),top=parseFloat(getComputedStyle(pin).top)||0,y0=el.offsetTop-top,y1=y0+el.offsetHeight-pin.offsetHeight;
     if(el===book)for(let k=0;k<SPREADS;k++)stops.push({el,y:y0+(y1-y0)*k/(SPREADS-1),page:k});
     // a scene that darkens into an insight (or the card that moves over) takes two turns: as it is, then the change
     else{const sc=held.find(h=>h.el===el);stops.push({el,y:y1});if(sc?.d.shade||el===card){el._b=stops.length;stops.push({el,y:y1});}}
   }
 }
 stops.forEach((st,i)=>{st.y=Math.round(Math.max(0,Math.min(max,st.y)));if(!stopOf.has(st.el))stopOf.set(st.el,i);});
}
// Slides change like a presentation: a quick dip through the next slide's colour, a cut, and
// only then does the new slide build. Spreads of the storybook just turn the page.
let gliding=0,lockUntil=0,pastEnd=0;
const veil=document.createElement('div');veil.id='veil';
const tone=el=>col(+el.dataset.i,1);
function goTo(i){
 buildStops();i=Math.max(0,Math.min(stops.length-1,i));
 const st=stops[i],from=stops[cur];
 if(i===cur&&Math.abs(scrollY-st.y)<2)return;
 if((from&&from.el===st.el)||Math.abs(scrollY-st.y)<2){cur=i;scrollTo(0,st.y);request();return;}
 gliding=1;veil.style.background=tone(st.el);veil.classList.add('on');
 setTimeout(()=>{
   scrollTo(0,st.y);cur=i;update();
   requestAnimationFrame(()=>{veil.classList.remove('on');gliding=0;});
 },170);
}
function step(dir){
 if(performance.now()<lockUntil)return;
 lockUntil=performance.now()+220;
 // at the end of the deck, two more turns down start it over from the cover
 if(dir>0&&cur>=stops.length-1){if(++pastEnd>=2){pastEnd=0;lockUntil=performance.now()+1200;goTo(0);}return;}
 pastEnd=0;goTo(cur+dir);
}
if(PPT){
 document.documentElement.classList.add('ppt');document.body.append(veil);fitMedia();
 // a slide split in two turns: its first layers, then the rest (slower) on the next turn
 // the frame's slice keeps its proportions; its top and bottom colours fill the rest of the screen
 // the frame's own left and right edges, continued sideways as far as the screen goes (no seams)
 function edgeBg(i,top,h,fx,fs){
   const g=a=>typeof a==='string'?`linear-gradient(#${a},#${a})`:`linear-gradient(${a.map((c,j)=>`#${c} calc(${top} + ${h} * ${((j+.5)/a.length).toFixed(4)})`).join(',')})`;
   const [L,R]=PROF[i]||[EDGE[i][0],EDGE[i][1]];
   // only the side margins take the edge colours; behind the frame itself stays its plain top/bottom colour
   // (a build fades its layers in over it, and the edge colours of a photo would show through)
   if(fx==null)return `${g(L)} left/50.5% 100% no-repeat,${g(R)} right/50% 100% no-repeat`;
   const lw=`max(0px,calc((100vw - var(--S)) / 2 + var(--u) * ${fx} + 2px))`,rw=`max(0px,calc((100vw + var(--S)) / 2 - var(--u) * ${fx+1942*fs} + 2px))`;
   return `${g(L)} left top/${lw} 100% no-repeat,${g(R)} right top/${rw} 100% no-repeat,linear-gradient(#${EDGE[i][0]},#${EDGE[i][1]})`;
 }
 for(const el of deck.querySelectorAll('.slide')){const i=+el.dataset.i;
   const [fs,fx,fy]=FIT[i];el.style.setProperty('--fs',fs);el.style.setProperty('--fx',fx);el.style.setProperty('--fy',fy);
   if(GRAD[22]&&i in GRAD)continue;
   // the designed background travels with the frame; its edge colours fill the rest of the screen
   el.style.background=edgeBg(i,`((100vh - var(--S) * 1080 / 1920) / 2 + var(--u) * ${fy})`,`(var(--u) * ${fs*H[i]})`,fx,fs);
   if(fs<1)el.classList.add('inset');}
 for(const sc of held){if(sc.d.fill||sc.i===20||!PROF[sc.i])continue;const [L,R]=PROF[sc.i],f=a=>typeof a==='string'?[a,a]:[a[0],a[a.length-1]];
   sc.pin.style.background=`${bgOf(sc.i,'var(--sh)','var(--sw)')},${edgeBg(sc.i,'0px','100%')}`;
   sc.pin.style.setProperty('--above','#'+f(L)[0]);sc.pin.style.setProperty('--below','#'+f(L)[1]);}
 // pinned scenes: move and scale their stage to the same placement
 function fitScenes(){
   const S=Math.min(innerWidth,innerHeight*1920/1080),u=S/1920;
   for(const el of deck.querySelectorAll('.scene')){
     const i=+el.dataset.i,f=FIT[i],st=el.querySelector('.stage'),pin=el.querySelector('.pin');// full-size scenes stay as they are: moving them would isolate the insight's darkening layer
     if(!f||!st||f[0]>=1)continue;
     if(f[0]<1&&!(GRAD[22]&&i in GRAD)){pin.style.background='#'+EDGE[i][1];pin.style.setProperty('--above','#'+EDGE[i][1]);pin.style.setProperty('--below','#'+EDGE[i][1]);st.classList.add('inset');}
     st.style.translate='';st.style.scale='';st.style.transformOrigin='0 0';
     const r=st.getBoundingClientRect(),pr=pin.getBoundingClientRect(),top=parseFloat(getComputedStyle(pin).top)||0;
     const x=r.left-pr.left,y=top+r.top-pr.top,W=1942*f[0]*u;
     st.style.translate=`${((innerWidth-S)/2+f[1]*u-x).toFixed(1)}px ${((innerHeight-S*1080/1920)/2+f[2]*u-y).toFixed(1)}px`;
     st.style.scale=(W/r.width).toFixed(4);
   }
 }
 fitScenes();fitMedia();
 buildStops();
 let quietAt=0,lastMag=0;
 addEventListener('wheel',e=>{
   if(e.ctrlKey)return;e.preventDefault();
   const now=performance.now(),gap=now-quietAt;quietAt=now;
   if(Math.abs(e.deltaY)<4&&Math.abs(e.deltaX)<4)return;
   // a trackpad's inertia keeps firing after the flick: only a fresh gesture (after a pause) or a hard push turns again
   const mag=Math.abs(e.deltaY||e.deltaX),push=mag>lastMag*1.6+8;lastMag=mag;
   if(gliding||now<lockUntil)return;
   // inertia decays steadily; a new flick shows up as a pause or a sudden jump in strength
   const notch=Math.abs(e.wheelDeltaY)>=120&&e.wheelDeltaY%120===0;   // a mouse wheel click, not a trackpad
   if(!notch&&gap<150&&!push)return;
   step(Math.sign(e.deltaY||e.deltaX));
 },{passive:false});
 let ty=null;
 addEventListener('touchstart',e=>{ty=e.touches.length===1?e.touches[0].clientY:null;},{passive:true});
 addEventListener('touchmove',e=>{if(ty!=null)e.preventDefault();},{passive:false});
 addEventListener('touchend',e=>{if(ty==null)return;const d=ty-e.changedTouches[0].clientY;ty=null;if(Math.abs(d)>36)step(Math.sign(d));});
 addEventListener('keydown',e=>{
   const k=e.key;
   if(['ArrowDown','PageDown',' ','ArrowUp','PageUp','Home','End'].includes(k)){
     e.preventDefault();
     if(k==='Home')return goTo(0);if(k==='End')return goTo(stops.length-1);
     step(k==='ArrowUp'||k==='PageUp'||(k===' '&&e.shiftKey)?-1:1);
   }
 });
 addEventListener('resize',()=>{fitScenes();buildStops();if(!gliding)scrollTo(0,stops[cur]?.y??0);});
}

// Standalone page (reached only by URL, e.g. /about.html): no way back to the diary web.
addEventListener('keydown',e=>{
 if(book&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){
   const r=book.getBoundingClientRect();
   if(r.top<=1&&r.bottom>=innerHeight-1){e.preventDefault();goPage(e.key==='ArrowRight'?1:-1);}
 }
});

// Auto mode (about-auto.html shows about.html?auto in a frame): the deck scrolls itself at a steady
// pace — held scenes simply take their scroll length in time — then fades and starts over.
// Any wheel, touch or key pauses it; it carries on from there after a few idle seconds.
if(new URLSearchParams(location.search).has('auto')){
 const root=document.documentElement;root.classList.add('auto');
 const SPEED=()=>innerHeight/4.5;          // px per second
 const IDLE=8000,START=2000,END=3000,FADE=900;
 let y=0,last=0,wait=START,touched=-1e9,looping=false;
 const pause=()=>{touched=performance.now();};
 for(const t of ['wheel','touchstart','keydown','pointerdown'])addEventListener(t,pause,{passive:true});
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 async function loop(){
   looping=true;await sleep(END);
   root.classList.add('fading');await sleep(FADE);
   scrollTo(0,0);y=0;await sleep(300);
   root.classList.remove('fading');await sleep(FADE);
   wait=START;looping=false;
 }
 function tick(t){
   const dt=last?Math.min(100,t-last):0;last=t;
   if(!looping){
     if(t-touched<IDLE)y=scrollY;            // the visitor is driving
     else if(wait>0)wait-=dt;
     else{
       const max=root.scrollHeight-innerHeight;
       const inBook=book&&y>=book.offsetTop&&y<book.offsetTop+book.offsetHeight-innerHeight;  // storybook turns a bit quicker
       y=Math.min(max,Math.max(y,scrollY>y+2?scrollY:y)+SPEED()*(inBook?1.45:1)*dt/1000);
       scrollTo(0,y);
       if(y>=max-1)loop();
     }
   }
   requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);
}
})();
