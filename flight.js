(()=>{
 if(/[?&](example|portrait|frame)=/.test(location.search))return;
 const spreads=[[3269,89,79,250,178],[3270,96,82,248,173],[3272,94,76,248,173],[3273,93,76,254,182],[3274,84,70,270,190],[3275,84,74,264,188],[3276,92,74,256,184],[3277,97,81,240,168],[3278,102,80,238,170]];
 const framing=[[[39,22,497,631,[[-350,-354,1737,1299,0]]],[38,22,489,631,[[-836,-348,1715,1284,0]]]],[[7,23.72,255,181.56,[[-90.78,-80.58,448.8,335.6476,0]]]],[[36,22,500,631,[[-385.8711,-313.3599,1710,1278,1.634]]],[38,22,501,631,[[-936,-382,1834,1372,0]]]],[[7,25.5585,255,177.8831,[[-98.7097,-84.3145,452.4193,338.3544,0]]]],[[38,22,498,631,[[-387,-371,1773,1326,0]]],[38,22,498,631,[[-903,-399,1817,1360,0]]]],[[7,25.5585,255,177.8831,[[-96.6532,-78.1452,452.4193,338.3544,0]]]],[[35,22,501,631,[[-261.7461,-263.4945,1525.4945,1140.8834,0],[-378,-396,1758,1315,0]]],[38,22,503,631,[[-876,-387,1740,1302,0]]]],[[7,23.1417,255,182.7165,[[-93.3661,-76.2992,441.7323,330.3618,0]]]],[[26,26,510,631,[[-320.9661,-350.2068,1672,1250,0.1807]]],[38,26,510,631,[[-812,-281,1640,1226,0]]]],[[7,24.7778,255,179.4444,[[-79.332,-66.1111,415.5555,310.7848,0]]]],[[20,26,531,631,[[-337,-413,1775,1376,0]]],[29,28,521,632,[[-828.8047,-404.5016,1698.4929,1270.2651,-1.5662]]]],[[7,23.7045,255,181.5909,[[-81.1367,-71.4773,425,317.8481,0]]]],[[27,26,517,631,[[-339,-316.6853,1666,1246,2.178]]],[38,26,509,631,[[-888.1738,-372.779,1754,1311,0.9881]]]],[[7,22.8594,255,183.2813,[[-91.6406,-73.7109,438.2813,327.7808,0]]]],[[32,22,504,631,[[-393,-390,1823,1363,0]]],[38,22,503,631,[[-900,-359,1799,1345,0]]]],[[7,25.25,255,178.5,[[-103.0625,-86.0625,467.5,349.6328,0]]]],[[30,26,506,631,[[-365,-347,1741,1302,0]]],[38,26,509,631,[[-925.6523,-444,1879,1406,-1.5492]]]],[[7,23.4286,255,182.1429,[[-109.2852,-85.7143,471.4286,352.571,0]]]]];
 const options=new URLSearchParams(location.search);
 const paper=options.get('style')!=='original';
 const preview=Number(options.get('spread'));
 const still=Number.isInteger(preview)&&preview>=1&&preview<=spreads.length;

 const stage=$('stage'),root=document.createElement('section');
 root.id='arrival';
 root.innerHTML='<canvas></canvas><button id="openBook" hidden>다이어리 펼치기</button><button id="skipBook"><span>SKIP</span><img src="assets/skip.png?v=13" alt=""></button>';
 document.body.classList.add('opening');stage.inert=true;document.body.append(root);
 const canvas=root.firstChild,g=canvas.getContext('2d'),open=$('openBook'),skip=$('skipBook');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let ended=false,turn=-1,clock=0,ac,art,mode,rafId,prev=-1;
 // the song starts as the diary opens (in display.html it plays in the page around this one)
 const songOn=()=>{try{(window.wbBookOpened||(parent!==window&&parent.wbBookOpened))?.();}catch{}};
 function finish(){
 songOn();ended=true;cancelAnimationFrame(rafId);root.remove();stage.inert=false;
 document.body.classList.remove('opening','landing');ac?.close();canvas.width=1;
 window.removeEventListener('resize',resizeFlight);
 const zap=v=>{if(!v||v===blankLeft)return;if(v instanceof HTMLCanvasElement){v.width=v.height=0;return}if(Array.isArray(v))v.forEach(zap);else if(typeof v==='object'&&!(v instanceof HTMLImageElement))Object.values(v).forEach(zap)};zap(art);zap(banks);
 images?.forEach(im=>{if(im instanceof HTMLImageElement)im.src=''});
 art=images=banks=null;
 }
 skip.hidden=still;
 skip.onclick=finish;
 // Page-turn sound (assets/page-turn.mp3), decoded once the visitor opens the diary.
 const turnSound=fetch('assets/page-turn.mp3').then(r=>r.arrayBuffer()).catch(()=>null);
 let turnBuffer;
 function rustle(){
 if(!ac||!turnBuffer)return;
 const n=ac.createBufferSource();n.buffer=turnBuffer;n.connect(ac.destination);n.start();
 }
 open.onclick=()=>{
 songOn();
 if(reduced)return finish();
 try{ac=new AudioContext()}catch{}
 turnSound.then(b=>b&&ac?.decodeAudioData(b.slice(0))).then(x=>{if(x)turnBuffer=x}).catch(()=>{});
 open.hidden=true;turn=performance.now();rafId=requestAnimationFrame(frame);
 };
 const smooth=t=>clamp(t)**2*(3-2*clamp(t));
 function surface(w,h,paint){
 const c=offscreen(w,h);paint(c.getContext('2d'));return c;
 }
 function makeCover(bird,logo){
 return surface(1392,1448,c=>{
 c.scale(2,2);
 c.beginPath();c.roundRect(0,0,696,724,26);c.clip();
 const im=assets['6cacb.png'];c.fillStyle='#1b1a18';c.fillRect(0,0,696,724);
 c.drawImage(im,im.width*.57,im.height*.12,im.width*.255,im.height*.75,0,0,696,724);
 const grad=c.createLinearGradient(0,0,696,0);
 for(const [x,color] of [[0,'#08080a'],[.036,'#72737155'],[.06,'#090909dd'],[.07,'#070a1355'],[.95,'#11152744'],[1,'#000b']])grad.addColorStop(x,color);
 c.fillStyle=grad;c.fillRect(0,0,696,724);
 c.strokeStyle='#a7977f99';c.lineWidth=1.5;c.setLineDash([5,4]);c.beginPath();c.roundRect(10,10,676,704,23);c.stroke();c.setLineDash([]);
 if(mobile){c.translate(348,362);c.rotate(-Math.PI/2);c.scale(1/.39855,1/.39855);c.translate(-144.25,-138.7)}
 function print(im,x,y,w,h){
 c.save();c.translate(x,y);c.rotate(-7.45*Math.PI/180);c.drawImage(im,-w/2,-h/2,w,h);c.restore();
 }
 if(mobile){print(logo,144.25,148.7,237.1,68.8);print(bird,172.5,85.1,51.8,43.8)}
 else{print(logo,362.7,347.7,578.5,167.8);print(bird,411.3,176.3,165.8,140.3)}
 });
 }
 function prepare([bird,logo,edgeL,edgeR,edgeMobile,...rest]){
 const photos=rest.slice(0,spreads.length),pcSpreads=rest.slice(spreads.length);
 mode=mobile;
 // Capture the real input spread, including the original binding and leather.
 const base=surface(1920,1080,c=>{
 if(mobile){c.translate(960,557);c.scale(1/.39855,1/.39855);c.rotate(-Math.PI/2);c.translate(-195.23,-381)}
 c.drawImage($('book'),0,0,mobile?390:1920,mobile?762:1080);
 });

 // Per-frame Figma crop, with independent transforms on the two facing pages.
 // PC: the left and right pages exactly as designed in Figma (2x renders, story/pc). Mobile: Figma crop of the photo.
 const pages=!mobile?pcSpreads:photos.map((im,i)=>surface(mobile?675:1148,mobile?574:675,c=>{
 c.fillStyle='#faf9f6';c.fillRect(0,0,c.canvas.width,c.canvas.height);
 if(mobile)c.scale(675/269,574/229);
 framing[2*i+Number(mobile)].forEach(([x,y,w,h,layers],side)=>{
 c.save();c.translate(x+574*side,y);c.beginPath();c.rect(0,0,w,h);c.clip();
 for(const [tx,ty,width,height,angle] of layers){
 c.save();c.translate(tx,ty);c.rotate(-angle*Math.PI/180);
 c.drawImage(im,0,0,width,height);c.restore();
 }
 if(paper)c.drawImage(mobile?edgeMobile:side?edgeR:edgeL,0,0,w,h);
 c.restore();
 });
 }));
 // iOS caps total canvas memory (~224MB); over it, canvases silently go blank.
 const k=mobile?1:(window.LOW_CANVAS?1.5:2);
 const half=(page,l)=>surface(574*k,675*k,c=>{
 c.scale(k,k);c.beginPath();c.roundRect(0,0,574,675,7);c.clip();
 if(mobile){c.save();c.translate(0,675);c.rotate(-Math.PI/2);c.drawImage(page,0,0);c.restore()}
 else c.drawImage(page,l?0:-574,0,1148,675);
 for(const y of rows){
 c.globalCompositeOperation='destination-out';c.beginPath();
 c.arc(l?540:34,y-220,9,0,7);
 c.fill()
 }
 });
 const right=pages.map(p=>half(p,false)),left=pages.map(p=>mobile?blankLeft:half(p,true));
 return {base,right,left,cover:makeCover(bird,logo),bird};
 }
 // Project narrow strips around the fixed spine, with a flexible trailing edge.
 function flip(front,back,x,y,w,h,t,rigid){
 const angle=Math.PI*t,arc=rigid?0:Math.sin(angle)*(.32+.16*Math.sin(angle));
 const n=rigid?90:140;
 const point=u=>{
 const a=angle-arc*u*u,z=w*u*Math.sin(a),k=3200/(3200-z);
 return [960+((x-960)*Math.cos(angle)+w*u*Math.cos(a))*k,k];
 };
 g.save();g.globalAlpha=Math.sin(angle);g.shadowBlur=12+38*Math.sin(angle);g.shadowOffsetX=20*Math.sin(angle);g.shadowColor='#09070877';g.fillStyle='#1e150f44';
 const edge=point(1)[0];const projected=edge+65*Math.sin(angle);
 g.fillRect(Math.min(960,projected),y+5,Math.abs(projected-960),h);g.restore();
 const T=g.getTransform(),pad=Math.max(.65,1.6/(Math.hypot(T.a,T.b)||1));
 for(let j=0;j<n;j++){
 const u=j/n,v=(j+1)/n,[a,k]=point(u),[b,m]=point(v),rev=b<a,im=rev?back:front;
 const xx=Math.min(a,b),ww=Math.abs(b-a)+pad,hh=h*(k+m)/2,yy=y+(h-hh)/2;
 g.drawImage(im,(rev?1-v:u)*im.width,0,im.width/n,im.height,xx,yy,ww,hh);
 }
 g.save();g.beginPath();
 for(let j=0;j<=n;j++){const [a,k]=point(j/n);g.lineTo(a,y+h*(1-k)/2)}
 for(let j=n;j>=0;j--){const [a,k]=point(j/n);g.lineTo(a,y+h*(1+k)/2)}
 const tint=g.createLinearGradient(960,0,edge||1,0);
 tint.addColorStop(0,'rgba(26,18,10,.28)');tint.addColorStop(.7,'rgba(26,18,10,.055)');tint.addColorStop(1,'rgba(26,18,10,.14)');
 g.globalAlpha=Math.sin(angle);g.fillStyle=tint;g.fill();g.restore();

 }
 function paint(t){
 const {base,right,left,cover}=art;
 const i=Math.min(right.length,Math.floor(t)),u=t-i,p=smooth(u+.07*Math.sin(Math.PI*u)**2);
 if(still){
 g.drawImage(base,0,0);
 g.drawImage(left[preview-1],376,220,574,675);g.drawImage(right[preview-1],970,220,574,675);
 g.drawImage(assets['c1576.png'],908,301,106,514);return;
 }
 if(t<=0){
 g.save();g.shadowColor='#19141788';g.shadowBlur=44;g.shadowOffsetY=23;g.drawImage(cover,960,205,696,724);g.restore();
 g.fillStyle='#d5cfc4';g.fillRect(980,910,645,11);g.drawImage(cover,960,197,696,724);return;
 }
 // Reveal the actual form beneath the last sheet, at the same stage coordinates.
 document.body.classList.toggle('landing',mobile?i>0:i===right.length);
 if(i===right.length){

 g.drawImage(left[i-1],376,220,574,675);
 flip(right[i-1],art.end,970,220,574,675,p,false);
 }else{
 g.save();if(i===0){g.beginPath();g.rect(959,0,961,1080);g.clip()}
 if(!mobile||i===0)g.drawImage(base,0,0);g.restore();
 if(i>0)g.drawImage(left[i-1],376,220,574,675);

 g.drawImage(right[i],970,220,574,675);
 if(i===0&&p>.35){g.save();g.beginPath();g.rect(960,220,80,675);g.clip();g.drawImage(assets["c1576.png"],908,301,106,514);g.restore()}
 if(i===0){
flip(cover,art.inside,960,197,696,724,p,true);
 }else{
 const back=left[i];
 flip(right[i-1],back,970,220,574,675,p,false);
 }
 }
 if(mobile&&i===right.length&&p>.99)return;
 if(i>0||p>.84){
 const ring=assets['c1576.png'];
 const cut=i===0?0:Math.sin(p*Math.PI)**2*7;
 const center=53+Math.cos(p*Math.PI)*33;
 for(const [x,w] of [[0,center-cut],[center+cut,106-center-cut]]){
 g.drawImage(ring,x*ring.width/106,0,w*ring.width/106,ring.height,908+x,301,w,514);
 }
 }
 }

 let images;
 function layout(){
 const w=mobile?390:1920,h=mobile?762:1080;
 const d=Math.min(2,devicePixelRatio||1);
 canvas.width=Math.round(innerWidth*d);canvas.height=Math.round(innerHeight*d);
 canvas.style.width='100%';canvas.style.height='100%';
 g.setTransform(d,0,0,d,0,0);
 const s=scale*(mobile?.39855:1);
 open.style.left=(innerWidth/2+(mobile?0:348*s))+'px';
 open.style.top=(innerHeight/2+(mobile?0:-343*s))+'px';
 open.style.width=(mobile?724:696)*s+'px';open.style.height=((mobile?696:724)*s+(mobile?21:46)*scale)+'px';
 open.style.fontSize=Math.max(mobile?10:12,(mobile?9.934:18.38)*scale)+'px';
 art=prepare(images);
 art.end=blankLeft;
 art.inside=surface(696,724,c=>{c.drawImage(art.base,264,197,696,724,0,0,696,724);c.drawImage(art.left[0],112,23,574,675)});
 }
 // Two banks of backlit vapor, with a separate wisp layer at a different depth.
 function cloudBank(seed,thin){
 let rngState=seed;
 const rand=()=>((rngState=Math.imul(rngState,1664525)+1013904223>>>0)/4294967296);
 const grid=Float32Array.from({length:65536},rand);
 function noise(x,y){
 const i=Math.floor(x),j=Math.floor(y),a=smooth(x-i),b=smooth(y-j),k=i+256*j;
 return (grid[k]*(1-a)+grid[k+1]*a)*(1-b)+(grid[k+256]*(1-a)+grid[k+257]*a)*b;
 }
 const w=680,h=540;
 return surface(w,h,c=>{
 const pixels=c.createImageData(w,h),data=pixels.data;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const u=x/w,v=y/h;
 let n=0,weight=.51;
 for(let freq=4;freq<=128;freq*=2){
 n+=noise(u*freq,v*freq)*weight;weight*=.53
 }
 const edge=1.19-u*1.23+(n-.55)*1.28+.075*Math.cos(v*16+seed%8);
 const alpha=thin?.59*smooth((edge-.08)*2)*smooth((n-.28)*3):smooth(edge*3.7);
 const light=smooth((n-.28)*1.6+.24*(1-v)+.12*Math.sin(10*u+6*v));
 const i=(x+w*y)*4,grain=(rand()-.5)*9;
 data[i]=146+107*light+grain;data[i+1]=175+74*light+grain;data[i+2]=209+37*light+grain;data[i+3]=255*alpha*smooth((1-u)*8);
 }
 c.putImageData(pixels,0,0);
 });
 }
 let banks;
 function clouds(t){
 const W=innerWidth,H=innerHeight;
 g.save();clipSky(g,W,H);
 for(let j=0;j<4;j++){
 const side=j%2,near=j>1;
 const p=smooth((t-(near?0:300)-side*110)/(near?2930:2370));
 const bank=banks[j],k=Math.max(W*(near?1.2:1.05)/bank.width,H*1.32/bank.height);
 const w=bank.width*k,h=bank.height*k;
 // Keep the feathered edges near the centre on narrow displays.
 const start=Math.min(w,W*(near?1.2:1.05)+Math.max(0,w-W*(near?1.2:1.05))*.22);
 g.save();if(side){g.translate(W,0);g.scale(-1,1)}
 g.drawImage(bank,start*(1-p)-w,(H-h)/2+H*(.08-p*(near?.22:.12)),w,h);
 g.restore()
 }
 g.restore()
 }
 function frame(now){
 if(ended)return;
 const t=still||reduced?5000:Math.max(0,now-clock);
 g.clearRect(0,0,innerWidth,innerHeight);
 g.save();
 const settle=1-smooth((t-500)/2300);
 // Anchor the animated leaves to the same stage and binding as the live form.
 const bounds=stage.getBoundingClientRect();
 g.translate(bounds.left,bounds.top);g.scale(scale,scale);bookTransform(g);
 g.translate(1308,557);g.translate(0,32*settle);g.rotate(.023*settle);g.scale(1+.055*settle,1+.055*settle);g.translate(-1308,-557);
 let step=0;
 if(turn>=0){
 const elapsed=Math.max(0,now-turn);
 const starts=[0,1366,2383,3319,4226,5130,6034,6972,7969,9103],lengths=[1056,792,736,712,704,704,728,752,824,1048];
 let i=starts.findLastIndex(v=>elapsed>=v);
 if(i!==prev){rustle();prev=i}
 const p=clamp((elapsed-starts[i])/lengths[i]);
 step=i+Math.min(.99999,p);
 if(i===spreads.length&&p===1){g.restore();finish();return}
 }
 paint(step);g.restore();
 if(still)return;
 if(t<3050&&!reduced)clouds(t);
 if(turn<0&&t>=3050){open.hidden=false;return}
 rafId=requestAnimationFrame(frame);
 }
 const ready=new MutationObserver(()=>{
 if(document.body.classList.contains('is-loading'))return;
 ready.disconnect();
 if(!ended){layout();clock=performance.now();rafId=requestAnimationFrame(frame)}
 });
 Promise.all(['cover-bird.png','cover-logo.svg','story/edge0.png','story/edge1.png','story/edge2.png',...spreads.map(([id])=>'story/'+id+'.png'),...spreads.map(([id])=>'story/pc/'+id+'.webp')].map(f=>imageLoad('assets/'+f))).then(result=>{
 if(ended)return;images=result;
 if(!ended&&!reduced&&!still)banks=[53,81,96,121].map((seed,i)=>cloudBank(seed,i>1));
 if(ended)return;
 if(document.body.classList.contains('is-loading'))ready.observe(document.body,{attributes:true,attributeFilter:['class']});
 else {layout();clock=performance.now();rafId=requestAnimationFrame(frame)}
 }).catch(finish);
 function resizeFlight(){if(ended||!art)return;cancelAnimationFrame(rafId);layout();rafId=requestAnimationFrame(frame)}
 window.addEventListener('resize',resizeFlight);
})();
