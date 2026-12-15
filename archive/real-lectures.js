// The audio lives outside the Atlas iframe in the single-file game.
// Resolve one selected track at a time, keeping unused recordings out of memory.
;(()=>{
 const {tracks,player}=window.AtlasDiscs
 const launch=document.getElementById('real-open')
 const sync=()=>{launch.hidden=!document.querySelector('#mission-atlas')}
 new MutationObserver(sync).observe(document.getElementById('main'),{childList:true})
 sync()
 const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 const glyphs=[
  'M12 5C3 9 0 34 8 36C22 38 26 2 14 5',
  'M3 16Q11 10 18 4L11 36',
  'M1 14C7 1 26 2 19 14Q16 20 1 35Q13 31 22 33',
  'M2 9Q13 4 22 5L10 19C31 14 16 42 1 34',
  'M14 4L1 24L22 22M20 9L13 36',
  'M22 5L7 6L3 20C21 9 28 33 4 36L1 34',
  'M20 4Q5 11 3 26C1 44 24 33 20 23Q17 16 4 25',
  'M2 6L24 4Q12 21 5 36M7 21L19 19',
  'M10 19C-3 10 14 1 20 6C30 17 2 19 2 31C2 45 34 30 10 19',
  'M19 11C14 -3 -5 19 5 22Q14 24 21 9L10 36'
 ]
 function ink(n){
  const paths=String(n).split('').map((d,i)=>'<path d="'+glyphs[+d]+'" transform="translate('+(i*22+3)+' 1)"/>').join('')
  return '<svg class="rl-ink" viewBox="0 0 '+(n>9?52:30)+' 42" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4.3" stroke-linecap="round" stroke-linejoin="round">'+paths+'</g></svg>'
 }
 function cd(t){
  return '<button class="rl-disc" type="button" data-disc="'+t.id+'" aria-label="Play lecture '+t.id+', '+esc(t.title)+'" title="Lecture '+t.id+' · '+esc(t.title)+'" aria-pressed="false" style="--spin:'+(t.id*53)+'deg;--slant:'+[-8,4,-5,9,-11,5][(t.id-1)%6]+'deg"><span class="rl-platter">'+ink(t.id)+'</span></button>'
 }
 const dialog=document.createElement('dialog')
 dialog.id='rl-window'
 dialog.setAttribute('aria-labelledby','rl-name')
 dialog.innerHTML=`<div class="rl-shell">
   <div class="rl-table">
    <div class="rl-mast"><i></i><b id="rl-name">Real Lectures</b></div>
    <div class="rl-bank">${tracks.slice(0,6).map(cd).join('')}</div>
    <div id="rl-deck" role="group" aria-label="CD player">
     <div class="rl-model"><div class="rl-frames"></div>
      <output id="rl-lcd" role="status">Insert CD</output>
      <button class="rl-cap" data-cap="up" aria-label="Increase volume" title="Volume up">+</button>
      <button class="rl-cap" data-cap="toggle" aria-label="Play" title="Play"><span>▶</span></button>
      <button class="rl-cap" data-cap="down" aria-label="Decrease volume" title="Volume down">−</button>
     </div>
    </div>
    <div class="rl-bank">${tracks.slice(6).map(cd).join('')}</div>
    <div id="rl-hint">Drag a CD onto the player</div>
   </div>
   <div class="rl-sheet">
    <header class="rl-tools">
     <div class="rl-papers" role="group" aria-label="Transcript style">
      <button data-sheet="paper"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2h9l3 3v13H4ZM7 8h6M7 11h6M7 14h4"/></svg>Paper</button>
      <button data-sheet="holo"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m2 7 8-5 8 5-8 5ZM2 10l8 5 8-5M2 13l8 5 8-5"/></svg>Hologram</button>
     </div>
     <button id="rl-close" aria-label="Close Real Lectures" title="Close">×</button>
    </header>
    <section id="rl-transcript" tabindex="0" aria-label="Lecture transcript"></section>
    <div class="rl-controls">
     <input type="range" id="rl-timeline" min="0" max="1" value="0" step=".1" aria-label="Lecture position">
     <div class="rl-line">
      <button id="rl-pause" aria-label="Play lecture"><span>▶</span></button>
      <span id="rl-clock">0:00</span><span class="rl-slash">/</span><span id="rl-length"></span>
      <button type="button" id="rl-follow" title="Follow the current paragraph" aria-pressed="true">Follow</button>
      <select aria-label="Playback speed" id="rl-rate">${[.75,.9,1,1.15,1.25,1.5].map(x=>'<option '+(x===1?'selected':'')+' value="'+x+'">'+x+'×</option>').join('')}</select>
     </div>
    </div>
    <audio preload="none"></audio>
   </div>
 </div>`
 document.body.append(dialog)
 const $=s=>dialog.querySelector(s),all=s=>[...dialog.querySelectorAll(s)]
 const deck=$('#rl-deck'),frameBox=$('.rl-frames'),lcd=$('#rl-lcd'),note=$('#rl-hint'),sheet=$('#rl-transcript'),song=$('audio'),seek=$('#rl-timeline'),pause=$('#rl-pause')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let loaded=null,shown=tracks[0],finger=null,follow=true,active=-1,timers=[],tipTimer,volTimer,ignoreClick=0,displayingVolume=false,prevOverflow=''
 const cap=$('[data-cap="toggle"]')
 function get(k,f){try{return localStorage.getItem('lc-rl-'+k)||f}catch{return f}}
 function save(k,v){try{localStorage.setItem('lc-rl-'+k,v)}catch{}}
 function source(file){
  const target='real-'+file
  let node=document.getElementById(target)
  if(!node&&packedGame&&parent!==window){try{node=parent.document.getElementById(target)}catch{}}
  return node?node.textContent:assetUrl('./assets/real/'+file)
 }
 function init(){
  if(frameBox.children.length)return
  for(let i=0;i<4;i++){
   const pic=new Image();pic.alt='';pic.src=source('deck'+i+'.webp');pic.draggable=false
   pic.hidden=!!i;frameBox.append(pic)
  }
  // Project the cap and display planes with the orthographic Blender camera.
  for(const name of ['read','up','toggle','down']){
   const el=name==='read'?lcd:$('[data-cap="'+name+'"]')
   const [[x,y],[xx,xy],[yx,yy]]=player[name]
   const w=xx-x,h=y-yy
   Object.assign(el.style,{left:100*x+'%',top:100*y+'%',width:100*w+'%',height:100*h+'%',transform:'translate(-50%,-50%) matrix(1,'+(xy-y)/w+','+(x-yx)/h+',1,0,0)'})
  }
 }
 function frame(i){[...frameBox.children].forEach((el,j)=>el.hidden=j!==i)}
 function animate(){
  timers.forEach(clearTimeout)
  timers=[]
  if(motion.matches)return frame(0)
  ;[1,2,3,1,0].forEach((f,i)=>timers.push(setTimeout(()=>frame(f),[0,85,220,470,585][i])))
 }
 function theme(t){
  dialog.dataset.mode=t
  all('[data-sheet]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sheet===t)))
  save('theme',t)
 }
 function tell(s,delay=1400){
  clearTimeout(tipTimer);note.textContent=s
  if(delay)tipTimer=setTimeout(()=>{note.textContent=loaded?'Drag a CD to change tracks':'Drag a CD onto the player'},delay)
 }
 function face(){
  const playing=!song.paused&&!song.ended
  dialog.classList.toggle('rl-playing',playing)
  if(!displayingVolume)lcd.textContent=loaded?'Lecture '+loaded.id:'Insert CD'
  cap.firstChild.textContent=playing?'■':'▶'
  cap.title=playing?'Stop':'Play'
  cap.setAttribute('aria-label',cap.title)
  pause.firstChild.textContent=playing?'Ⅱ':'▶'
  pause.setAttribute('aria-label',playing?'Pause lecture':'Play lecture')
  pause.title=pause.getAttribute('aria-label')
  window.LCSounds?.narrate('real',playing)
 }
 function render(t){
  shown=t;active=-1
  sheet.innerHTML='<div class="rl-folio">Lecture '+pad(t.id)+' <i></i> Transcript</div><h2>'+esc(t.title)+'</h2><p class="rl-byline">'+esc(t.speaker)+'</p><div class="rl-copy">'+t.text.map((line,i)=>'<p data-line="'+i+'" title="Play from '+stamp(t.times[i])+'">'+esc(line)+'</p>').join('')+'</div><div class="rl-end" aria-hidden="true">◆</div>'
  sheet.scrollTop=0;seek.max=t.duration;seek.value=0
  $('#rl-length').textContent=stamp(t.duration)
  $('#rl-clock').textContent='0:00'
  seek.style.setProperty('--pos','0%')
 }
 function tracking(on){
  follow=on;$('#rl-follow').setAttribute('aria-pressed',String(on))
  if(on){active=-1;progress()}
 }
 function progress(){
  if(!loaded)return
  const t=song.currentTime||0
  seek.value=t;seek.style.setProperty('--pos',Math.min(100,t/loaded.duration*100)+'%')
  seek.setAttribute('aria-valuetext',stamp(t)+' of '+stamp(loaded.duration))
  $('#rl-clock').textContent=stamp(t)
  const i=loaded.times.findLastIndex(time=>time<=t+.05)
  if(i===active)return
  $('.rl-current')?.classList.remove('rl-current')
  active=i
  const line=$('[data-line="'+i+'"]')
  if(!line)return
  line.classList.add('rl-current')
  if(follow){
   const b=line.getBoundingClientRect(),v=sheet.getBoundingClientRect()
   if(b.top<v.top||b.top>v.top+v.height*.59||i===0)sheet.scrollTo({top:i===0?0:sheet.scrollTop+b.top-v.top-v.height*.13,behavior:motion.matches?'instant':'smooth'})
  }
 }
 function play(){
  const key=song.src
  song.playbackRate=Number($('#rl-rate').value)
  song.play().catch(e=>{if(dialog.open&&song.src===key&&e.name!=='AbortError')tell('Press play to retry',0)})
 }
 function load(t,at=0){
  if(t!==loaded){
   song.pause();loaded=t
   render(t)
   song.src=source(t.src)
   all('.rl-disc').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.disc)===t.id)))
   animate()
  }
  clearTimeout(volTimer);displayingVolume=false
  song.currentTime=at
  tell('Lecture '+t.id+'  ·  '+stamp(t.duration))
  tracking(true);face();play()
 }
 function toggle(stop){
  if(!loaded){load(shown);return}
  if(song.paused)play()
  else{song.pause();if(stop){song.currentTime=0;progress()}}
 }
 function volume(delta){
  const n=Math.max(0,Math.min(100,Math.round(song.volume*100)+delta))
  song.volume=n/100;save('volume',String(n))
  clearTimeout(volTimer);displayingVolume=true;lcd.textContent='Vol '+n
  tell('Volume  '+n+'%',1050)
  volTimer=setTimeout(()=>{displayingVolume=false;face()},1050)
 }
 function point(e){
  if(!finger||finger.id!==e.pointerId)return
  const dx=e.clientX-finger.x,dy=e.clientY-finger.y
  if(!finger.ghost&&Math.hypot(dx,dy)>5){
   const g=finger.b.cloneNode(true),w=finger.b.offsetWidth
   g.removeAttribute('data-disc');g.setAttribute('aria-hidden','true');g.tabIndex=-1;g.classList.add('rl-ghost')
   g.style.width=w+'px';finger.ghost=g;dialog.append(g)
   finger.b.classList.add('rl-drag')
   timers.forEach(clearTimeout);frame(motion.matches?0:2)
  }
  if(!finger.ghost)return
  finger.ghost.style.left=e.clientX+'px';finger.ghost.style.top=e.clientY+'px'
  const rect=deck.getBoundingClientRect()
  finger.over=e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom
  deck.classList.toggle('rl-target',finger.over)
  tell(finger.over?'Release to play':'Drop onto the player',0)
 }
 function drop(e,cancel=false){
  if(!finger||e&&e.pointerId!==finger.id)return
  const f=finger;finger=null
  f.b.classList.remove('rl-drag');deck.classList.remove('rl-target')
  if(f.ghost){
   ignoreClick=performance.now()+360;f.ghost.remove();frame(0)
   if(!cancel&&f.over)load(tracks[Number(f.b.dataset.disc)-1])
   else tell('Drag a CD onto the player')
  }
 }
 all('.rl-disc').forEach(b=>{
  b.onpointerdown=e=>{
   if(finger||e.button!==0)return
   b.setPointerCapture(e.pointerId)
   finger={id:e.pointerId,x:e.clientX,y:e.clientY,b}
  }
  b.onpointermove=point
  b.onpointerup=e=>{point(e);drop(e)}
  b.onlostpointercapture=b.onpointercancel=e=>drop(e,true)
  b.onclick=e=>{if(!e.detail||performance.now()>=ignoreClick)load(tracks[Number(b.dataset.disc)-1])}
  b.ondragstart=e=>e.preventDefault()
 })
 all('[data-sheet]').forEach(b=>b.onclick=()=>theme(b.dataset.sheet))
 $('[data-cap=up]').onclick=()=>volume(10)
 $('[data-cap=down]').onclick=()=>volume(-10)
 cap.onclick=()=>toggle(true);pause.onclick=()=>toggle(false)
 $('#rl-rate').onchange=e=>song.playbackRate=Number(e.target.value)
 $('#rl-follow').onclick=()=>tracking(!follow)
 seek.oninput=()=>{const t=Number(seek.value);if(!loaded)load(shown,t);else{song.currentTime=t;tracking(true)}}
 song.ontimeupdate=progress
 song.onplay=song.onpause=song.onended=face
 song.onerror=()=>{if(dialog.open&&loaded)tell('Recording unavailable',0)}
 sheet.onclick=e=>{
  const p=e.target.closest('[data-line]')
  if(p&&!window.getSelection()?.toString())load(shown,shown.times[+p.dataset.line])
 }
 for(const ev of ['wheel','touchmove'])sheet.addEventListener(ev,()=>tracking(false),{passive:true})
 sheet.onkeydown=e=>{if(['PageUp','PageDown','ArrowUp','ArrowDown','Home','End'].includes(e.key))tracking(false)}
 dialog.addEventListener('keydown',e=>{
  if(e.code==='Space'&&e.target===sheet){e.preventDefault();toggle(false)}
 })
 function close(){
  drop(null,true);timers.forEach(clearTimeout);clearTimeout(volTimer);clearTimeout(tipTimer)
  displayingVolume=false;song.pause();window.LCSounds?.narrate('real',false)
  if(dialog.open)dialog.close()
  document.documentElement.style.overflow=prevOverflow
 }
 dialog.oncancel=e=>{e.preventDefault();close()}
 dialog.onclick=e=>{if(e.target===dialog)close()}
 $('#rl-close').onclick=close
 launch.onclick=()=>{
  document.getElementById('phoenix-audio')?.pause()
  window.speechSynthesis?.cancel()
  prevOverflow=document.documentElement.style.overflow
  document.documentElement.style.overflow='hidden'
  init();frame(0);theme(get('theme','paper')==='holo'?'holo':'paper')
  if(!loaded)render(shown)
  song.volume=Math.max(0,Math.min(1,Number(get('volume','70'))/100))
  tell(loaded?'Drag a CD to change tracks':'Drag a CD onto the player',0)
  dialog.showModal();face()
  sheet.focus({preventScroll:true})
 }
 window.addEventListener('pagehide',()=>{if(dialog.open)close()})
})()
