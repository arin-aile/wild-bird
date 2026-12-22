(()=>{
 const audio=document.getElementById('bgm');
 const button=document.getElementById('music');
 audio.volume=.36;
 function sync(){
   const on=!audio.paused&&!audio.error;
   button.setAttribute('aria-pressed',String(on));
   button.title=on?'배경음악 일시정지':'배경음악 재생';
 }
 function play(){
   if(audio.error)audio.load();
   audio.play().catch(sync);
 }
 for(const event of ['playing','pause','error'])audio.addEventListener(event,sync);
 // Start in the first user gesture. A manual pause lasts through page turns.
 function first(event){
   if(document.body.classList.contains('is-loading'))return;
   armed=false;for(const t of starts)document.removeEventListener(t,first,true);
   if(!button.contains(event.target))play();
 }
 // clicks, taps and keys can start sound (browsers do not let a wheel turn do it)
 let armed=true;
 // the everyday diary (index.html) starts the song when the book opens, nothing earlier
 const diary=!!document.getElementById('book');
 const starts=diary?[]:['click','pointerdown','keydown'];
 for(const t of starts)document.addEventListener(t,first,true);
 // the exhibition diary (framed in display.html) hands its gestures up here
 window.wbGesture=()=>{if(armed&&audio.paused)play();armed=false;};
 window.wbBookOpened=()=>{if(armed){armed=false;play();}};
 button.onclick=()=>{armed=false;audio.paused?play():audio.pause();};
 // on by default: start right away; where the browser holds sound back until a gesture, the first one starts it
 if(!diary)audio.preload='auto';
 if(!diary)audio.play().then(()=>{for(const t of starts)document.removeEventListener(t,first,true);}).catch(sync);
})();
