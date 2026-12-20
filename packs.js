(()=>{
 const packs=[
 ['Wear','착용',{'crown':'종이 왕관','bow':'별 리본','cap':'제복 모자','phones':'별 헤드폰','medal':'별 메달','c3d8f':'우주 헬멧','ebb0c':'학사모','f8d12':'넥타이'}],
 ['Things','소품',{'bandage':'하트 반창고','whisk':'거품기','house':'종이집','quill':'깃펜','flask':'삼각 플라스크','jar':'둥근 별 유리병','bf7ee':'곰인형','b10d0':'마이크'}],
 ['Sky','하늘',{'swing':'초승달 그네','bottle':'별이 든 병','23aee':'로켓','0ae43':'행성','70da9':'별을 단 새','35326':'날아가는 새'}],
 ['Words','글씨',{'91533':'Wild Bird 손글씨','6a078':'Like the girls on wings','adf59':'Wild Bird 레터링'}]
 ];
 const names=Object.assign({},...packs.map(p=>p[2]),{letter:'Wild Bird 로고',music:'오선지와 음표',soccer:'축구공',stethoscope:'청진기',telescope:'별 망원경',chef:'요리사 모자',wand:'별 지팡이'});
 // Centres and artwork dimensions on the 437 × 484 ruled insert.
 const sheets=[
 [['letter',146,70,246,74,-1],['91533',357,74,122,52,6],['b10d0',73,224,139,151,141],['swing',224,224,76,151,5],['bottle',368,222,58,120,6],['23aee',69,393,120,108],['0ae43',218,394,126,110,43.5],['70da9',367,394,120,101]],
 [['bf7ee',75,93,112,137,0],['stethoscope',223,95,86,132],['ebb0c',365,99,146,126,2],['bow',75,257,115,112],['f8d12',233,254,84,148,-8],['c3d8f',362,243,110,109],['jar',78,397,73,103],['music',220,395,121,119],['soccer',367,397,106,143]],
 [['flask',66,85,83,135],['crown',217,73,114,80],['whisk',360,78,99,98],['bandage',69,238,114,52],['telescope',209,238,138,142],['house',366,227,114,110],['cap',65,393,114,84],['medal',211,392,67,114],['phones',368,391,114,97]]
 ];
 const sizes={letter:172,music:120,soccer:110,stethoscope:146,telescope:137,chef:131,wand:157,crown:128,bow:88,cap:132,phones:155,medal:121,bandage:86,whisk:124,house:98,quill:133,flask:105,jar:98,swing:133,bottle:104};
 const pending=new Map();
 async function loadPiece(key){
 const img=await imageLoad('assets/pieces/'+key+'.png');
 // Bound decoded sticker memory even after browsing all sheets.
 const limit=key==='music'?1152:800;
 let texture=img;
 if(Math.max(img.width,img.height)>limit){
 const scaleDown=limit/Math.max(img.width,img.height);
 texture=offscreen(Math.round(img.width*scaleDown),Math.round(img.height*scaleDown));
 const brush=texture.getContext('2d');brush.imageSmoothingQuality='high';brush.drawImage(img,0,0,texture.width,texture.height);
 }
 assets[key+'.png']=texture;
 return {w:img.naturalWidth,h:img.naturalHeight};
 }
 function getPiece(key){
 if(!pending.has(key))pending.set(key,loadPiece(key).catch(e=>{pending.delete(key);throw e}));
 return pending.get(key);
 }
 async function templateFor(key){
 const asset=key+'.png';
 if(!sizes[key])return Object.values(frameIds).flatMap(ids=>FigmaLayouts[ids[mobile?1:0]]).find(s=>s.asset===asset);
 const {w,h}=await getPiece(key),k=sizes[key]*(mobile?.434:1)/Math.max(w,h);
 if(key==='music')return {asset,w:120*(mobile?.434:1),h:118*(mobile?.434:1),angle:0,crop:{left:-1.6,top:-23.55,w:104.93,h:144.84}};return {asset,w:w*k,h:h*k,angle:0};
 }
 const ui=document.createElement('div');
 ui.id='stationery';ui.hidden=true;
 ui.innerHTML=`<button id="packOpen" aria-controls="sheet" aria-expanded="false">Stickers</button>
 <section id="sheet" aria-label="스티커 팩" hidden>
 <button class="tab" aria-label="책갈피 접기">Stickers</button>
 <button id="packClose" aria-label="스티커 팩 닫기"></button>
 <div id="pieces"></div>
 <footer><span>누르거나 사진으로 끌어 놓기</span><button id="undoPiece">되돌리기</button>
 <button id="prevSheet" aria-label="이전 스티커"><img src="assets/prev.png?v=2" alt=""></button><span id="count" aria-live="polite"></span><button id="nextSheet" aria-label="다음 스티커"><img src="assets/next.png" alt=""></button></footer>
 </section><button id="discard" aria-label="선택한 스티커 삭제" hidden>×</button>`;
 $('stage').append(ui);
 const sheet=$('sheet'),launch=$('packOpen'),remove=$('discard'),undo=$('undoPiece');
 let current=0,history=[],lastMode,ghost,warmed=false;
 let motion;
 // The sheet unrolls from the tab: a diagonal fold sweeps left→right while the
 // not-yet-flat edge stays rolled over, showing the paper's back, then flattens.
 const roll=document.createElement('i');roll.id='roll';roll.hidden=true;sheet.append(roll);
 const ease={'in':t=>t*t*(1.6-.6*t),out:t=>1-(1-t)*(1-t)*(1.6-.6*(1-t)),io:t=>t*t*(3-2*t),lin:t=>t};
 // Same reveal timing the sheet used before (right edge, % of width).
 const edge=[[0,0,'io'],[.19,4,'in'],[.38,31,'lin'],[.6,79,'out'],[.81,108,'io'],[1,108]];
 function reveal(t){for(let i=1;i<edge.length;i++)if(t<=edge[i][0]){const a=edge[i-1],b=edge[i];return a[1]+(b[1]-a[1])*ease[a[2]]((t-a[0])/(b[0]-a[0]))}return 108}
 function curl(anim){
  const W=sheet.offsetWidth,H=sheet.offsetHeight;roll.hidden=false;
  const frame=()=>{
   if(motion!==anim||anim.playState==='finished'||anim.playState==='idle'){sheet.style.clipPath='';roll.hidden=true;return}
   const t=anim.effect.getComputedTiming().progress??0;
   const flat=Math.min(1,Math.max(0,(t-.62)/.3)),q=1-ease.io(flat);
   const e=reveal(t)/100*W,skew=.42*W*q,r=Math.max(0,.13*W*q*Math.min(1,t/.12));
   // Fold line: the top leads, the bottom trails.
   const xt=e+skew*.5,xb=e-skew*.5,at=y=>xt+(xb-xt)*y/H;
   const y0=-.18*H,y1=1.18*H,L=-.26*W;
   sheet.style.clipPath=`polygon(${L}px ${y0}px,${at(y0)+r}px ${y0}px,${at(y1)+r}px ${y1}px,${L}px ${y1}px)`;
   // Rolled strip: between the fold and a parallel line r ahead, inside the sheet.
   const pts=[[at(0),0],[at(0)+r,0],[at(H)+r,H],[at(H),H]].map(([x,y])=>[Math.min(W,Math.max(0,x)),y]);
   roll.style.clipPath=`polygon(${pts.map(p=>p[0]+'px '+p[1]+'px').join(',')})`;
   // Shade across the roll (perpendicular to the fold), in CSS gradient-line units.
   const fl=Math.hypot(xb-xt,H),nx=H/fl,ny=-(xb-xt)/fl,th=Math.atan2(nx,-ny);
   const Lg=Math.abs(W*Math.sin(th))+Math.abs(H*Math.cos(th));
   const f0=(at(H/2)-W/2)*nx+Lg/2,st=k=>(f0+k*r).toFixed(1)+'px';
   roll.style.background=`linear-gradient(${(th*180/Math.PI).toFixed(2)}deg,#cfc9be ${st(0)},#f1ede6 ${st(.3)},#fffdf9 ${st(.5)},#e6e1d8 ${st(.8)},#bdb6aa ${st(1)})`;
   requestAnimationFrame(frame);
  };
  frame();
 }
 function toggleSheet(show,animate=true){
 motion?.cancel();motion=null;
 launch.setAttribute('aria-expanded',String(show));
 const settle=()=>{
 sheet.hidden=!show;launch.hidden=show;sheet.inert=!show;
 };
 const wasHidden=sheet.hidden;
 if(show)settle();
 if(!animate||(!show&&wasHidden)||matchMedia('(prefers-reduced-motion: reduce)').matches){settle();return}
 const rest=getComputedStyle(sheet).transform;
 const k=mobile?.36:1;
 // The short initial tug lifts the index before the sheet glides over the paper.
 const pose=(x,y,tilt,turn,offset,easing)=>({
 transform:'translate('+x*k+'px,'+y*k+'px) perspective(1450px) rotateY('+turn+'deg) rotate('+tilt+'deg) '+rest,offset,easing
 });
 const frames=[
 pose(mobile?-131.31:-34,mobile?6.22:-6.5,1.5,0,0,'ease-in-out'),
 pose(mobile?-141:-49,-18,1,-2,.19,'ease-in'),
 pose(mobile?-128:-66,-32,-1.2,-6,.38,'linear'),
 pose(-39,-38,-1.8,-4,.60,'ease-out'),
 pose(2,-12,.4,1,.81,'ease-in-out'),
 pose(0,0,0,0,1,'linear')
 ];
 sheet.inert=!show;
 motion=sheet.animate(frames,{duration:show?1390:950,direction:show?'normal':'reverse'});
 curl(motion);
 if(!show)motion.onfinish=()=>{settle();launch.focus()};
 }
 function close(animate=true){
 toggleSheet(false,animate);
 ghost?.remove();ghost=null;
 }
 function sync(){
 ui.hidden=state!=='done';
 // Warm every sticker as soon as the result shows, so sheets never fill in piece by piece.
 if(!ui.hidden&&!warmed){warmed=true;for(const k of Object.keys(sizes))getPiece(k).catch(()=>{})}
 if(ui.hidden||lastMode!==mobile){
 const keepOpen=!ui.hidden&&!sheet.hidden;history=[];lastMode=mobile;
 if(keepOpen){toggleSheet(true,false);show(current)}else{close(false);current=0}
 }
 undo.disabled=!history.length;
 remove.hidden=!selected||ui.hidden;
 if(!remove.hidden){
 const a=selected.angle*Math.PI/180,r=mobile?14:19;
 const x=selected.x+(selected.w*Math.cos(a)+selected.h*Math.sin(a))/2;
 const y=selected.y+(selected.w*Math.sin(a)-selected.h*Math.cos(a))/2;
 remove.style.left=Math.max(r,Math.min((mobile?390:1920)-r,x+r*.72))+'px';
 remove.style.top=Math.max(r,Math.min((mobile?762:1080)-r,y-r*.72))+'px';
 }
 }
 window.syncStationery=sync;
 function detach(s){
 slots.splice(slots.indexOf(s),1);stickers.splice(stickers.indexOf(s),1);
 }
 function erase(){
 if(!selected||state!=='done')return;
 history.push({s:selected,slot:slots.indexOf(selected),index:stickers.indexOf(selected)});
 detach(selected);selected=null;drag=null;updateResult();
 }
 remove.onclick=erase;
 window.addEventListener('keydown',e=>{
 if(ui.hidden)return;
 if(e.key==='Escape')close();
 if(selected&&['Delete','Backspace'].includes(e.key)){e.preventDefault();erase()}
 });
 undo.onclick=()=>{
 const item=history.pop();if(!item)return;
 if(item.add){detach(item.s);selected=null}
 else{slots.splice(item.slot,0,item.s);stickers.splice(item.index,0,item.s);selected=item.s}
 updateResult();
 };
 function add(template,pos){
 const s=structuredClone(template),b=photoBounds();
 const count=stickers.filter(x=>x.asset===s.asset).length;
 const side=count%2?.82:.18;
 const candidates=[[side,.73],[1-side,.73],[side,.25],[1-side,.25]];
 const score=([u,v])=>stickers.reduce((sum,q)=>sum+Math.max(0,(q.w+s.w)/2-Math.abs(q.x-b.x-u*b.w))*Math.max(0,(q.h+s.h)/2-Math.abs(q.y-b.y-v*b.h)),0);
 const [u,v]=candidates.sort((a,b)=>score(a)-score(b))[0];
 s.x=pos?.x??b.x+b.w*u;s.y=pos?.y??b.y+b.h*v;
 s.manual=true;
 slots.push(s);stickers.push(s);history.push({add:true,s});selected=s;updateResult();
 }
 function piece(template,name,n){
 const button=document.createElement('button'),canvas=document.createElement('canvas');
 button.setAttribute('aria-label',name+' 추가');button.title=name;
 const [,x,y,w,h,angle=0]=sheets[current][n];
 Object.assign(button.style,{left:(x-w/2)+'px',top:(y-h/2)+'px',width:w+'px',height:h+'px'});
 const a=angle*Math.PI/180,co=Math.abs(Math.cos(a)),sn=Math.abs(Math.sin(a));
 const k=Math.min(w/(co*template.w+sn*template.h),h/(sn*template.w+co*template.h));
 canvas.width=Math.ceil(3*w);canvas.height=Math.ceil(3*h);
 const c=canvas.getContext('2d');c.translate(canvas.width/2,canvas.height/2);c.scale(3*k,3*k);
 const printed={...template,x:0,y:0,angle,flip:template.asset==='bf7ee.png'?1:template.flip,blend:'source-over',opacity:1};
 drawSlot(c,printed);
 // The sheet's scale and tilt belong to the sticker as displayed.
 const ratio=k*(mobile?.36:1);
 const placed={...printed,w:template.w*ratio,h:template.h*ratio,angle:angle-1.5};
 button.append(canvas);
 let down;
 button.onclick=e=>{if(!e.detail)add(placed)};
 button.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 const r=canvas.getBoundingClientRect();
 down={x:e.clientX,y:e.clientY,dx:r.left+r.width/2-e.clientX,dy:r.top+r.height/2-e.clientY};button.setPointerCapture(e.pointerId);
 };
 button.onpointermove=e=>{
 if(!down||!e.isPrimary)return;
 if(!ghost&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>6){
 ghost=offscreen(canvas.width,canvas.height);ghost.getContext('2d').drawImage(canvas,0,0);
 ghost.id='peel';const zoom=scale*(mobile?.36:1);
 ghost.style.width=w*zoom+'px';ghost.style.height=h*zoom+'px';document.body.append(ghost);
 }
 if(ghost){ghost.style.left=e.clientX+down.dx+'px';ghost.style.top=e.clientY+down.dy+'px'}
 };
 button.onpointercancel=()=>{ghost?.remove();ghost=null;down=null};
 button.onpointerup=e=>{
 if(!down||!e.isPrimary)return;
 const p=pointer(e),m=mobile;
 if(!ghost)add(placed);
 else if(m?p.x>61&&p.x<329&&p.y>385&&p.y<614:p.x>970&&p.x<1544&&p.y>220&&p.y<895)add(placed,{x:p.x+down.dx/scale,y:p.y+down.dy/scale});
 button.onpointercancel();
 };
 return button;
 }
 function show(i){
 current=i;
 const grid=$('pieces'),entries=sheets[i].map(([key])=>[key,names[key]]);
 $('count').textContent=i+1;
 $('prevSheet').disabled=i===0;$('nextSheet').disabled=i===sheets.length-1;
 const cells=entries.map(()=>document.createElement('button'));
 cells.forEach(b=>{b.disabled=true;b.textContent=''});
 grid.replaceChildren(...cells);
 let next=0;
 async function fill(n){
 const cell=cells[n],[key,name]=entries[n];
 try{
 const template=await templateFor(key);
 if(cell.isConnected)cell.replaceWith(piece(template,name,n));
 }catch(error){
 cell.disabled=false;cell.textContent='↻';cell.title=name+' 다시 불러오기';
 cell.onclick=()=>{cell.disabled=true;fill(n)};
 console.error(error);
 }
 }
 async function worker(){
 while(next<cells.length&&cells[next].isConnected)await fill(next++);
 }
 worker();worker();
 }
 $('prevSheet').onclick=()=>current>0&&show(current-1);
 $('nextSheet').onclick=()=>current<sheets.length-1&&show(current+1);
 sheet.querySelector('.tab').onclick=close;
 launch.onclick=()=>{show(current);toggleSheet(true);notice('')};
 $('packClose').onclick=close;
 sync();
})();
