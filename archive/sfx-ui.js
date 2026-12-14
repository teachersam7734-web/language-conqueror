// Short interface cues. The same script runs in the standalone Atlas and inside the campaign.
;(()=>{
 'use strict'
 const sprite=window.LCInterfaceAudio,button=document.querySelector('#atlas-sfx')
 const speech=new Set(),active=new Set(),key='lc-atlas-sfx'
 let c,bank,decoding,enabled=true,serial=0,last=-100,count=0,previous='',scope=''
 try{enabled=localStorage.getItem(key)!=='off'}catch{}
 function master(){
   try{return parent===window||parent.__omGame?.effectsEnabled!==false}catch{return true}
 }
 function label(){
   button.setAttribute('aria-pressed',String(enabled&&master()))
   button.textContent=enabled&&master()?'SFX on':'SFX off'
   button.disabled=!master()
   button.title=master()?'Evidence Atlas sound effects':'Enable music and effects in the game settings'
 }
 function init(){
   if(decoding||!sprite||!window.OfflineAudioContext)return
   const x=atob(sprite.mp3),bytes=new Uint8Array(x.length)
   for(let i=0;i<x.length;i++)bytes[i]=x.charCodeAt(i)
   decoding=new OfflineAudioContext(1,1,32000).decodeAudioData(bytes.buffer).then(b=>bank=b).catch(()=>null)
 }
 function hush(){
   ++serial
   for(const v of active){
     v.g.gain.setTargetAtTime(0,c.currentTime,.005)
     v.s.stop(c.currentTime+.024)
   }
   active.clear()
 }
 function narrate(kind,playing){
   if(playing){if(!speech.has(kind)){speech.add(kind);hush()}}
   else speech.delete(kind)
 }
 function note(id,level,rate=1,delay=0){
   if(!bank||active.size>=7)return
   const [start,duration]=sprite.index[id][0]
   const s=c.createBufferSource(),g=c.createGain(),v={s,g}
   s.buffer=bank;s.playbackRate.value=rate
   const music=document.getElementById('phoenix-audio')
   g.gain.value=level*(music&&!music.paused?.6:1)
   active.add(v);s.connect(g).connect(c.destination)
   s.onended=()=>{active.delete(v);s.disconnect();g.disconnect()}
   s.start(c.currentTime+delay,start,duration)
 }
 function cue(action,theme='atlas'){
   if(!master()||!window.AudioContext||document.hidden||speech.size||theme==='atlas'&&!enabled)return
   const now=performance.now()
   if(now-last<45&&action==='tap')return
   if(scope!==theme){hush();scope=theme}
   last=now;previous=action
   try{
     init()
     if(!decoding)return
     c??=new AudioContext({latencyHint:'interactive'})
     if(c.state==='suspended')c.resume().catch(()=>{})
   }catch{return}
   const ticket=serial
   const play=()=>{
    if(!bank||ticket!==serial||document.hidden||speech.size||performance.now()-now>180)return
    count++
    const space=theme==='space',studio=theme==='studio'
    const press=()=>note(space?'blip':studio?'on':'tap',space?.067:.093,space?1.14:.96+Math.random()*.08)
    const page=()=>note(space?'scan':studio?'slide':'page',space?.063:.091,space?1.31:1.04,.014)
    switch(action){
     case 'on':case 'off':note(action,.097);break
     case 'open':press();note(space?'scan':studio?'slide':'open',.083,1.08,.04);break
     case 'close':note(space?'blip':'shut',.075,.91);break
     case 'page':press();page();break
     case 'move':note(space?'blip':'slide',.061,1.26);break
     case 'write':press();note(space?'glint':'ink',.065,1.08,.017);break
     case 'word':note('blip',.066,1.04);note('on',.05,1,.04);break
     case 'save':note('on',.091);note(space?'glint':'save',.076,1,.05);break
     case 'correct':note('on',.081);note('glint',.087,1,.028);break
     case 'retry':note('off',.096,.85);note('drop',.057,.81,.065);break
     case 'finish':note('save',.104);note('glint',.06,1,.16);break
     case 'theme':page();note(space?'glint':'drop',.083,1,.125);break
     default:press()
    }
   }
   if(bank)play();else decoding.then(play)
 }
 window.LCSounds={cue,hush,narrate,get status(){return {ready:!!bank,count,previous,scope,active:active.size,speaking:speech.size,enabled:enabled&&master()}}}
 label()
 button.addEventListener('click',()=>{
   enabled=!enabled;label()
   try{localStorage.setItem(key,enabled?'on':'off')}catch{}
   if(enabled)cue('on');else hush()
 })
 document.addEventListener('click',e=>{
   const b=e.target.closest('button,a[href],summary')
   if(!b||b.disabled||b.closest('#iw,[data-w],[data-c],#atlas-sfx,#ielts-open,#phoenix-audio')||document.documentElement.classList.contains('writing-open'))return
   const act=b.dataset.act,go=b.dataset.go
   if(['play','replay','check-board','finish','choice'].includes(act)||go==='listen')return
   if(go){cue(go==='close'?'close':['random','word','back'].includes(go)?'word':'tap');return}
   if(b.id==='lex-open'){cue('open');return}
   if(b.id==='support'){cue(b.getAttribute('aria-pressed')==='true'?'off':'on');return}
   if(b.matches('a[href^="#case/"]')){cue(b.closest('#mission-atlas')?'open':'page');return}
   if(b.matches('summary')){cue(b.parentElement.open?'close':'page');return}
   cue(({move:'move',chip:'tap',place:'write',section:'page',phrase:'write','use-word':'write','word-next':'page',lexeme:'word'})[act]||'tap')
 },true)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()})
 window.addEventListener('pagehide',hush)
 if(window.requestIdleCallback)requestIdleCallback(init,{timeout:850});else setTimeout(init,160)
})()
