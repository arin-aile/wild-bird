(()=>{
'use strict';
if('scrollRestoration' in history)history.scrollRestoration='manual';
addEventListener('pageshow',()=>scrollTo(0,0));
scrollTo(0,0);
// Section heights of the Figma deck (frame 1592:2466, 1942px wide), exported to assets/about/NN.webp.
const H=[1156,374,1096,1080,1080,374,1080,1080,1080,954,826,1080,1043,1032,347,1080,1080,360,1080,1080,1080,1080,1080,891,1031,347,1080,1080,1080,1080,1080,347,1080,1131,1080,1080,978,1080,347,1080,1080,1080,1080,1080,1080,1080,1080,1080,1172,350,1080,1080,1080,1080,1080,1080,1080,1080,1080,1080,1080,347,1177,632];
const CHAPTERS={0:'Cover',1:'Background',5:'About IVE',14:'Concept',25:'Wild Bird',31:'Design Plan',38:'Main Story',49:'Promotion',61:'Credit'};
const CARD=[32,33];                 // Figma 88 → 89: the left card moves to the centre and gets the sticker
const BOOK=[40,48];                 // Figma 96 → 104: the storybook, turned page by page
const SPREADS=BOOK[1]-BOOK[0]+1;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s),deck=$('#deck'),bar=$('#bar'),fill=$('#progress b');
const V='15'; // bump when assets/about is rebuilt
const src=i=>`assets/about/${String(i).padStart(2,'0')}.webp?v=${V}`;
const clamp=v=>Math.max(0,Math.min(1,v));
const seg=(p,a,b)=>clamp((p-a)/(b-a));
const inOut=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
const smooth=t=>t*t*(3-2*t);
const backOut=t=>{const c=1.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2;};

// Page background designed in Figma (1597:1056): one slice per frame, centred behind it at
// 3040/1942 x the column width (assets/about/bg, colours in assets/about/edges.js).
const BG=window.ABOUT_BG||[];
const pad=i=>String(i).padStart(2,'0');
const col=(i,k)=>BG[i]?'#'+BG[i][k]:'#eceef1';
const bgOf=(i,h='100%',w='var(--col)')=>`url(assets/about/bg/${pad(i)}.webp?v=14) center/max(100%, ${w} * 3040 / 1942) ${h} no-repeat`;

const VIDEOS=window.ABOUT_VIDEOS||[],videoEls=[];
const marks={};
function slide(i){
 const s=document.createElement('section');
 s.className='slide'+(H[i]<400?' title':'')+(i===0?' first':'');
 s.style.background=`${bgOf(i)},${col(i,0)}`;
 const img=new Image();img.alt='';img.decoding='async';img.style.aspectRatio=`1942/${H[i]}`;
 if(i<3)img.src=src(i);else img.dataset.src=src(i);
 const frame=document.createElement('div');frame.className='frame';frame.append(img);
 const vids=VIDEOS.filter(v=>v.sec===i);
 if(vids.length&&!reduced){
   const media=document.createElement('div');media.className='media';media.style.height=`${H[i]}px`;
   for(const v of vids){
     const clip=document.createElement('div');clip.className='clip';
     clip.style.clipPath=`polygon(${v.clip.map(([x,y])=>`${x}px ${y}px`).join(',')})`;
     const vid=document.createElement('video');
     vid.muted=true;vid.loop=true;vid.playsInline=true;vid.preload='none';
     vid.setAttribute('muted','');vid.setAttribute('playsinline','');vid.setAttribute('aria-hidden','true');
     vid.dataset.src=v.src;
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
 const s=document.createElement('section');s.className='scene';s.id='cardScene';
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
 `<div class="pager"><span class="hint">스크롤하거나 페이지를 눌러 넘겨 보세요</span></div></div></div>`;
 return s;
}

for(let i=0;i<H.length;i++){
 const start=i;let el;
 if(!reduced&&i===CARD[0]){el=cardScene();i=CARD[1];}
 else if(!reduced&&i===BOOK[0]){el=bookScene();i=BOOK[1];}
 else el=slide(i);
 if(CHAPTERS[start])marks[start]=el;
 deck.append(el);
}
// Top and bottom margins of the designed background.
for(const [k,[c,h]] of Object.entries(window.ABOUT_BG_ENDS||{})){
 const b=document.createElement('div');b.className='band';b.style.setProperty('--h',h);
 b.style.background=k==='end'?`linear-gradient(${col(H.length-1,2)},#${c})`:`url(assets/about/bg/${k}.webp?v=14) center/max(100%, var(--col) * 3040 / 1942) 100% no-repeat,#${c}`;
 k==='top'?deck.prepend(b):deck.append(b);
}

// Chapter navigation
const nav=$('#chapters'),buttons=[];
for(const [i,label] of Object.entries(CHAPTERS)){
 const b=document.createElement('button');b.type='button';b.textContent=label;
 b.onclick=()=>+i===0?scrollTo({top:0,behavior:reduced?'auto':'smooth'}):marks[i].scrollIntoView({behavior:reduced?'auto':'smooth'});
 nav.append(b);buttons.push([marks[i],b]);
}

// Pinned scenes: the frame's slice behind the stage; its top/bottom colours fill the rest.
function sceneBg(pin,i){pin.style.background=`${bgOf(i,'var(--sh)','var(--sw)')},linear-gradient(${col(i,1)} 50%,${col(i,2)} 50%)`;}
if($('#cardScene')){
 const pin=$('#cardScene .pin'),end=col(CARD[1],0);sceneBg(pin,CARD[0]);
 pin.querySelector('.glow').style.background=end;pin.querySelector('.flat').style.background=end;
}

// Images load a couple of screens ahead of the reader.
const loader=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const im=e.target.querySelector('img');if(im.dataset.src){im.src=im.dataset.src;delete im.dataset.src;}loader.unobserve(e.target);}},{rootMargin:'250% 0px'});
// Scroll-linked reveal: each slide's --p runs 0→1 while it rises from the bottom of the
// screen, and back again when scrolling up — so it repeats for every visitor, no reload.
const onScreen=new Set();
const io=new IntersectionObserver(es=>{for(const e of es){
 if(e.isIntersecting)onScreen.add(e.target);else{onScreen.delete(e.target);e.target.style.setProperty('--p',e.boundingClientRect.top>0?0:1);}
}request();});
document.querySelectorAll('.slide').forEach(s=>{loader.observe(s);if(!s.classList.contains('first')){s.style.setProperty('--p',0);io.observe(s);}});
function reveal(){
 const vh=innerHeight,atEnd=scrollY>=document.documentElement.scrollHeight-vh-2;
 for(const s of onScreen){
   const top=s.getBoundingClientRect().top;
   // Slides drift up over the lower ~half of the screen; title cards write out a bit later.
   const p=s.classList.contains('title')?seg(vh-top,vh*.12,vh*.62):seg(vh-top,0,vh*.5);
   s.style.setProperty('--p',atEnd?1:p.toFixed(3));
 }
}

// Videos: scale their 1942px layout to the column, play only while on screen.
function fitMedia(){const f=document.querySelector('.slide .frame');if(f)document.documentElement.style.setProperty('--k',f.clientWidth/1942);}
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
const bk=book&&{l:book.querySelector('.l'),r:book.querySelector('.r'),leaf:book.querySelector('.leaf'),front:book.querySelector('.front'),back:book.querySelector('.back'),pin:book.querySelector('.pin'),hint:book.querySelector('.hint')};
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
 bk.hint.classList.toggle('gone',t>.35);
 // The designed background runs from black to grey across frames 96-104: follow it page by page.
 const i=BOOK[0]+Math.min(k,SPREADS-1),f=t-k;
 bk.pin.style.background=mix(col(i,1),col(i,2),Math.min(1,f));
}
const hex=c=>[1,3,5].map(j=>parseInt(c.slice(j,j+2),16));
const mix=(a,b,f)=>{const A=hex(a),B=hex(b);return `rgb(${A.map((v,j)=>Math.round(v+(B[j]-v)*f)).join(',')})`;};
function goPage(dir){
 const span=book.offsetHeight-innerHeight,t=clamp((scrollY-book.offsetTop)/span)*(SPREADS-1);
 const target=Math.max(0,Math.min(SPREADS-1,dir>0?Math.floor(t+.02)+1:Math.ceil(t-.02)-1));
 scrollTo({top:book.offsetTop+span*target/(SPREADS-1),behavior:'smooth'});
}
if(book){book.querySelector('.next').onclick=()=>goPage(1);book.querySelector('.prev').onclick=()=>goPage(-1);}

// Scroll loop
let lastY=0,ticking=false;
function progressOf(el){
 const pin=el.querySelector('.pin'),top=parseFloat(getComputedStyle(pin).top)||0;
 return clamp((scrollY+top-el.offsetTop)/(el.offsetHeight-pin.offsetHeight));
}
function update(){
 ticking=false;
 const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
 fill.style.transform=`scaleX(${max>0?y/max:0})`;
 if(Math.abs(y-lastY)>6){bar.classList.toggle('away',y>lastY&&y>120);lastY=y;}
 let current=buttons[0];
 for(const pair of buttons)if(pair[0].offsetTop<=y+innerHeight*.4)current=pair;
 for(const pair of buttons)pair[1].setAttribute('aria-current',String(pair===current));
 reveal();
 if(card)drawCard(progressOf(card));
 if(book){if(book.offsetTop-y<innerHeight*3)loadBook();drawBook(progressOf(book));}
}
const request=()=>{if(!ticking){ticking=true;requestAnimationFrame(update);}};
addEventListener('scroll',request,{passive:true});
addEventListener('resize',request);
addEventListener('pointermove',e=>{if(e.clientY<70)bar.classList.remove('away');},{passive:true});
update();

// Standalone page (reached only by URL, e.g. /about.html): no way back to the diary web.
addEventListener('keydown',e=>{
 if(book&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){
   const r=book.getBoundingClientRect();
   if(r.top<=1&&r.bottom>=innerHeight-1){e.preventDefault();goPage(e.key==='ArrowRight'?1:-1);}
 }
});
})();
