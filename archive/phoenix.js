// User-started Atlas soundtrack. Never compete with a lecture or a dictionary entry.
(()=>{
 const dock=document.createElement('div')
 dock.id='phx'
 dock.innerHTML=`<button type="button" aria-label="Play Phoenix" title="Play Phoenix" aria-pressed="false">
 <span class="phx-glyph"><svg viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
 <circle cx="20" cy="20" r="18" stroke="#fdc394" stroke-dasharray="27 4 6 2"/>
 <path d="M5 10 16 17 20 30 24 17 35 10 29 22 20 32 11 22Z" fill="#ff856c"/>
 <path d="M7 16 15 21 20 23 25 21 33 16 26 26 20 32 14 26Z" fill="#ffd7a4"/>
 <path class="phx-play" d="M17 10 25 15 17 20Z" fill="#fff"/><path class="phx-pause" d="M17 10V20M23 10V20" stroke="#fff" stroke-width="3"/></svg></span>
 <span><b>Phoenix</b><span class="phx-eq">${Array.from({length:18},(_,i)=>'<i style="height:'+(2+Math.abs(Math.sin(i*1.6)+Math.cos(i*.32))*5)+'px;animation-delay:-'+(i*.11)+'s"></i>').join('')}</span></span></button>
 <label><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 9h4l6-5v16l-6-5H2ZM16 8q4 4 0 8m3-11q7 7 0 14"/></svg><input type="range" min="0" max="100" step="1" value="34" aria-label="Phoenix volume"></label>`
 const nav=document.querySelector('.mast nav')
 nav.before(dock)
 const button=dock.querySelector('button'),slider=dock.querySelector('input'),song=new Audio()
 song.id='phoenix-audio';song.loop=true;song.preload='none';dock.append(song)
 try{slider.value=localStorage.getItem('lc-phoenix-gain')??'34'}catch{}
 function volume(){
   song.volume=Number(slider.value)/100
   slider.title='Volume '+slider.value+'%';slider.setAttribute('aria-valuetext',slider.value+' percent')
   slider.style.setProperty('--vol',slider.value+'%')
 }
 function sync(){
  const active=!song.paused
  button.setAttribute('aria-pressed',String(active));button.title=(active?'Pause':'Play')+' Phoenix'
  button.setAttribute('aria-label',button.title)
 }
 slider.oninput=()=>{volume();try{localStorage.setItem('lc-phoenix-gain',slider.value)}catch{}}
 button.onclick=async()=>{
  if(!song.paused){song.pause();return}
  if(!song.getAttribute('src'))song.src=assetUrl('./assets/phoenix.mp3')
  try{await song.play()}catch(err){if(err.name!=='AbortError'){button.title='Could not start Phoenix. Try again.';announce(button.title)}}
 }
 song.onplay=song.onpause=sync
 const rest=()=>song.pause()
 document.querySelector('#ielts-open').addEventListener('click',rest)
 document.querySelector('#lex-open').addEventListener('click',rest)
 window.addEventListener('pagehide',rest)
 document.addEventListener('play',ev=>{if(ev.target!==song)rest()},true)
 const refresh=()=>{
   dock.hidden=!!document.querySelector('#main .casehead')||!document.querySelector('#mission-atlas')
   if(dock.hidden)rest()
 }
 new MutationObserver(refresh).observe(document.querySelector('#main'),{childList:true})
 refresh();volume()
})()
