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
   document.removeEventListener('click',first,true);
   if(!button.contains(event.target))play();
 }
 document.addEventListener('click',first,true);
 button.onclick=()=>audio.paused?play():audio.pause();
})();
