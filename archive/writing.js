// IELTS Writing • local, portable, no external scripts or review service.
(()=>{
'use strict'
const L=window.IELTS_LESSONS, LIB=window.IELTS_LIBRARY,T=window.IELTS_TASKS,K=window.IELTS_KIT
const $=s=>box.querySelector(s),box=document.createElement('dialog'),key='lc-writing-1'
box.id='iw';box.setAttribute('aria-label','IELTS Writing');document.body.append(box)
const state={track:'report',done:{},marks:{},drafts:{},answers:{},checks:{},sound:true,quiet:matchMedia('(prefers-reduced-motion: reduce)').matches,selected:{report:0,letter:0,essay:0}}
let saved=true
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{saved=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state));saved=true}catch{saved=false}
 if($('#save-note'))$('#save-note').textContent=saved?'Saved on this device':'Storage unavailable · export before leaving'}
const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
const btn=(a,t,c='',extra='')=>`<button type="button" class="${c}" data-w="${e(a)}" ${extra}>${t}</button>`
const opt=(v,t,yes)=>`<option value="${v}" ${yes?'selected':''}>${e(t)}</option>`
const pad=n=>String(n).padStart(2,'0'),words=t=>(t.trim().match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)||[]).length
const titles={core:'Foundations',report:'Academic reports',letter:'General Training letters',essay:'Task 2 essays'}
const tabs={home:'Studio',lessons:'Lessons',models:'Models',library:'Library',practice:'Practice',companion:'Companion',kit:'Essay Rater'}
const order=['protocol','report','letter','essay','language','calibration','revision','sources']
const pretty=['Marking method','Academic Task 1','General Training Task 1','Task 2','Language & organisation','Sample comparisons','Revision guide','Sources & reading']
const pathway=()=>['core',state.track,'essay'].flatMap(track=>L.filter(l=>l.track===track))
const mark=()=>state.track==='report'?'Academic':'General Training'
const basic=()=>`<div class="switch" aria-label="Exam module">${['report','letter'].map(v=>btn('track:'+v,v==='report'?'Academic':'General Training',v===state.track?'active':'','aria-pressed="'+(v===state.track)+'"')).join('')}</div>`
let tab='home',lesson=0,model='essay:0',ref='protocol',scope='',cat='',query='',limit=12,star=false,reveal=false,group='path',mode=state.clock?.kind||state.track,dist=0,dispose,interval,notice
const current=()=>T[mode][state.selected[mode]],draft=()=>mode+':'+state.selected[mode],limitOf=()=>mode==='essay'?250:150
function tone(action='tap',space=state.space){
 if(!state.sound)return
 window.LCSounds?.cue(action===1?'save':action,space?'space':'studio')
}
const toast=t=>{clearTimeout(notice);$('#iw-live').textContent=t;notice=setTimeout(()=>{if($('#iw-live'))$('#iw-live').textContent=''},3100)}
const head=(tag,title,sub,extra='')=>`<div class="heading"><div><div class="eyebrow">${tag}</div><h1>${title}</h1><p>${sub}</p></div>${extra}</div>`
const shapes={
 lessons:'M7 6l12 2 5 5 5-5 12-2v30l-12 2-5 4-5-4-12-2Z M24 13v29M12 14l7 2m-7 6l7 2m10-8 7-2m-7 10 7-2',
 models:'M10 37V7h22l6 6v27H10ZM18 16h10m-10 7h15m-15 7h9M32 7v7h6',
 library:'M7 9h8v30H7zM19 6h7v33h-7zM29 12l7-2 7 28-7 2ZM7 30h8m4-16h7',
 practice:'M24 10a16 16 0 1 1-0.01 0M20 4h8m-4 0v6m0 16 8-8M38 10l3 3',
 companion:'M24 41C18 36 11 35 4 36V10C12 9 19 11 24 16C30 10 38 9 44 10V36C36 35 29 36 24 41ZM24 16V41M10 19L18 21M10 26L18 28M30 21L38 19M30 28L38 26',
 kit:'M24 4l5 14 14 5-14 5-5 15-5-15-14-5 14-5ZM38 4v8m-4-4h8'}
const icon=k=>`<svg viewBox="0 0 48 48" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${shapes[k]}"/></svg>`
function home(){
 const path=pathway(),count=path.filter(l=>state.done[l.id]).length,next=path.find(l=>!state.done[l.id])||path[0]
 return `<section class="iw-hero">
 <div class="sky"><canvas id="iw-ink" aria-hidden="true"></canvas></div>
 <div class="lead"><div class="eyebrow"><i></i> Evidence Atlas &nbsp; / &nbsp; Band 9 workshop</div>
 <h1>IELTS <em>Writing</em></h1>
 <p>Take an essay apart. Try the techniques yourself. <br>Then write a full test against the clock.</p>
 ${basic()}<div class="actions">${btn('learn:'+L.indexOf(next),count===path.length?'Revisit course ↗':count?'Continue lesson →':'Start course →','primary')}${btn('go:practice','Timed mock &nbsp; ◷','outline')}</div></div>
 </section>
 <div class="route"><div><div class="eyebrow">${mark()} &nbsp; / &nbsp; ${count===path.length?'Route complete':'Up next'}</div><h2>${e(next.title)}</h2></div>
 <div class="iw-meter"><b>${count} of ${path.length} lessons</b><div class="segments">${path.map((l,i)=>btn('learn:'+L.indexOf(l),'',state.done[l.id]?'filled':next===l?'now':'','aria-label="'+e(l.title)+'" title="'+e(l.title)+'"')).join('')}</div></div></div>
 <div class="launch">${[['lessons','25 lessons','Short drills & rewrites'],['models','Model answers','Inside each paragraph'],['library','540 expressions','Use, context & examples'],['practice','Writing desk','20 prompts & timed mocks'],['companion','Writing Companion','Word guide, idioms & phrases'],['kit','Essay Rater','Rubric & downloads']].map(([k,t,u])=>btn('go:'+k,`<span>${icon(k)}</span><b>${t}</b><small>${u}</small>`,'tile')).join('')}</div>
 <p class="foot">Every lesson is open. Your drafts and progress stay in this browser. &nbsp; ${btn('ref:sources','Course sources ↗','link')}</p>`
}
function lessons(){
 const filters={path:mark()+' route',all:'All 25',...titles}
 return head('01 &nbsp; / &nbsp; Guided learning','Lessons','Choose any lesson or follow the suggested route. Each one ends with a short piece of your own writing.',basic())+
 `<div class="actions">${Object.keys(filters).map(k=>btn('group:'+k,filters[k],group===k?'primary':'')).join('')}</div>`+
 (group==='path'?['core',state.track,'essay']:group==='all'?Object.keys(titles):[group]).map(k=>`<h2 class="separator">${titles[k]}</h2><div class="catalog">${L.filter(x=>x.track===k).map(l=>btn('learn:'+L.indexOf(l),`<span class="eyebrow">${state.done[l.id]?'✓ Completed':'Lesson '+pad(L.indexOf(l)+1)}</span><b>${e(l.title)}</b>${e(l.goal)}`)).join('')}</div>`).join('')
}
function quiz(l,i){
 const d=l.drills[i],picked=state.answers[l.id+':'+i],ok=picked===d.answer
 return `<b>${i+1}. ${e(d.question)}</b><div class="choices">${d.options.map((o,j)=>btn('pick:'+i+':'+j,e(o),j===picked?ok?'correct':'wrong':'','aria-pressed="'+(picked===j)+'"')).join('')}</div><div role="status">${picked==null?'':`<p class="hint">${ok?'Correct. ':'Try again. '}${e(d.why)}</p>`}</div>`
}
const area=(key,label,size=5)=>`<label class="paper">${label}<textarea rows="${size}" data-draft="${key}" spellcheck="true" placeholder="Write here…">${e(state.drafts[key])}</textarea></label>`
function lessonView(){
 const l=L[lesson],p=pathway(),n=p.includes(l)?p[p.indexOf(l)+1]:L[lesson+1]
 return btn('go:lessons','← All lessons','link')+head(titles[l.track]+' &nbsp; / &nbsp; '+pad(lesson+1),e(l.title),e(l.goal))+
 `<div class="duo"><div><div class="sheet">${l.steps.map(([t,b],i)=>`<h3><span class="num">${i+1}</span> ${e(t)}</h3><p>${e(b)}</p>`).join('')}</div>
 <div class="sheet butter"><div class="eyebrow">Before</div><blockquote>${e(l.before)}</blockquote>
 <details><summary>Reveal the rewrite</summary><blockquote>${e(l.after)}</blockquote>${e(l.why)}</details></div>
 </div><div><div class="sheet"><h2>Check your thinking</h2>${l.drills.map((d,i)=>`<div id="q${i}" class="question">${quiz(l,i)}</div>`).join('')}</div></div></div>
 <div class="sheet exercise"><h2>Try it yourself</h2><p>${e(l.practice)}</p>${area(l.id,'Your version')}${companionButton()}<small id="save-note"></small>
 <details><summary>Compare with one possible answer</summary><blockquote>${e(l.sample)}</blockquote></details>
 <div class="actions">${btn('finish',state.done[l.id]?'Completed ✓':'Mark complete','primary')}${n?btn('learn:'+L.indexOf(n),'Next lesson →'):btn('go:practice','Try a mock →')}</div></div>`
}
function visuals(v){
 if(v.data)return `<div class="table-wrap"><table>${v.data.map((r,j)=>'<tr>'+r.map((t,i)=>j&&i?`<td style="${v.bars?'background:linear-gradient(to right,#a7ede1 '+Number(t)*4+'%,#ffffff80 0)':''}">${e(t)}</td>`:`<th>${e(t)}</th>`).join('')+'</tr>').join('')}</table></div>`
 if(v.maps)return `<div class="maps">${v.maps.map(([y,...cells])=>`<div><b>${y} &nbsp; ↑ N</b><div>${cells.map(c=>`<span>${e(c)}</span>`).join('')}</div></div>`).join('')}</div>`
 return v.flow?`<div class="flow">${v.flow.map((x,i)=>`<span>${i===1?'↓ ':i>1?'↳ ':''}${e(x)}</span>`).join('')}</div>`:''
}
function models(){
 const [k,i]=model.split(':'),task=T[k][i]
 return head('02 &nbsp; / &nbsp; Anatomy','Model answers','Select a paragraph to see the choice behind it. These are original teaching models without official band scores.')+
 `<div class="actions">${['essay','report','letter'].flatMap(a=>T[a].map((v,j)=>v.model?btn('model:'+a+':'+j,e(v.title),model===a+':'+j?'primary':''):'')).join('')}</div>
 <div class="sheet"><div class="eyebrow">${titles[k]} &nbsp; / &nbsp; ${words(task.model.map(x=>x[1]).join(' '))} words</div><h3>${e(task.question)}</h3>${visuals(task)}</div>
 <div class="duo anatomy"><div class="sheet">${task.model.map((m,j)=>btn('inspect:'+j,`<span>${pad(j+1)}</span>${e(m[1])}`,dist===j?'passage selected':'passage')).join('')}</div>
 <aside class="sheet butter"><div id="explain" aria-live="polite">${comment(task)}</div><div class="actions">${btn('inspect:'+((dist+1)%task.model.length),'Next paragraph →','next-p')}${btn('attempt:'+model,'Write your answer','primary')}${btn('ref:'+k,'Read the rubric ↗','link')}</div></aside></div>`
}
function comment(task){const [label,,why]=task.model[dist];return `<div class="eyebrow">Paragraph ${pad(dist+1)} &nbsp; / &nbsp; ${pad(task.model.length)}</div><h2>${e(label)}</h2><p>${e(why)}</p>`}
function library(){
 return head('03 &nbsp; / &nbsp; Language library','540 expressions','Find language for a specific job. Practise it in context and keep only what fits your meaning. Report figures are illustrative.')+
 `<div class="filters"><input type="search" id="iw-search" aria-label="Search expressions and examples" placeholder="Search examples or phrases…" value="${e(query)}">
 <select id="iw-scope" aria-label="Writing type">${opt('','All tasks',!scope)}${['essay','letter','report'].map(v=>opt(v,titles[v],v===scope)).join('')}</select>
 <select id="iw-cat" aria-label="Purpose">${categories()}</select>${btn('marks','Saved only',star?'primary':'','aria-pressed="'+star+'"')}${btn('recall','Recall mode',reveal?'primary':'','aria-pressed="'+reveal+'"')}</div>
 <div id="matches"></div>`
}
function categories(){return opt('','All purposes',!cat)+Array.from(new Set(LIB.filter(x=>!scope||x[1]===scope).map(x=>x[2]))).sort().map((n,i)=>opt(e(n),n,n===cat)).join('')}
function results(){
 const indices=LIB.map((x,i)=>i).filter(i=>{const x=LIB[i];return (!star||state.marks[i])&&(!scope||x[1]===scope)&&(!cat||x[2]===cat)&&x.join(' ').toLowerCase().includes(query.trim().toLowerCase())})
 $('#matches').innerHTML=`<p role="status">${indices.length} results &nbsp; / &nbsp; ${Object.values(state.marks).filter(Boolean).length} saved</p><div class="catalog">${indices.slice(0,limit).map(i=>{
 const [term,s,c,u,sample]=LIB[i],pos=sample.toLowerCase().indexOf(term.toLowerCase())
 const example=pos<0?e(sample):e(sample.slice(0,pos))+'<mark>'+e(sample.slice(pos,pos+term.length))+'</mark>'+e(sample.slice(pos+term.length))
 return `<article class="sheet entry">${btn('star:'+i,state.marks[i]?'★':'☆','bookmark','aria-label="Save '+e(term)+'" aria-pressed="'+!!state.marks[i]+'"')}<div class="eyebrow">${e(s)} / ${e(c)}</div><h3>${e(term)}</h3>${e(u)}${reveal?'<details><summary>Reveal example</summary>':''}<blockquote>${example}</blockquote>${reveal?'</details>':''}</article>`
 }).join('')}</div>${indices.length>limit?btn('more','Show 12 more ↓','primary'):''}`
}

function seconds(){const c=state.clock;return c?Math.max(0,c.end?Math.ceil((c.end-Date.now())/1000):c.left):0}
const clockText=s=>pad(Math.floor(s/60))+':'+pad(s%60)
function tick(){
 if(!state.clock)return
 const s=seconds()
 if(s<=0&&state.clock.end){state.clock.end=0;state.clock.left=0;save();tone('finish');if(tab==='practice')render(true);else toast('Time is up. Your draft is saved.')}
 if($('#clock'))$('#clock').textContent=clockText(s)
 if($('#badge'))$('#badge').textContent=s?' · '+clockText(s):' · Time'
}
function timer(){
 const s=seconds(),c=state.clock
 return c?`<div class="timer"><b id="clock">${clockText(s)}</b><span>${s?c.total===60?'Full mock':'Task '+(c.kind==='essay'?2:1):'Time is up. Finish to edit.'}</span>
 ${s?btn('pause',c.end?'Pause':'Resume'):''}${btn('stop','Finish timer')}</div>`:
 `<div class="timer">${btn('start:'+(mode==='essay'?40:20),'Start '+(mode==='essay'?40:20)+' min') }${btn('start:60','Full mock · 60 min','primary')}</div>`
}
const checklists={essay:['I answered every part of the question.','My position is clear from opening to conclusion.','I developed each key idea with a reason and a relevant example.'],report:['I summarised the most important patterns in an overview.','I selected relevant comparisons or grouped the stages logically.','I checked figures, dates, locations and units against the visual.'],letter:['My opening explains why I am writing.','I developed all three bullet points.','My greeting, requests and closing suit this reader.']}
function practice(){
 const t=current(),c=state.clock,lock=!!c&&!c.end
 return head('04 &nbsp; / &nbsp; Practice','Writing desk','Allow about 20 minutes for Task 1 and 40 for Task 2. Task 2 carries twice the weight. The full mock shares one clock across both drafts.',c?'':basic())+
 `<div class="toolbar"><div class="actions">${[state.track,'essay'].map((k,i)=>btn('mode:'+k,'Task '+(i+1)+' · '+(k==='essay'?'Essay':k==='report'?'Report':'Letter'),mode===k?'primary':'',c&&c.total!==60&&c.kind!==k?'disabled':'')).join('')}</div>${timer()}</div>
 <div class="duo desk"><div class="sheet"><div class="eyebrow">${mark()} &nbsp; / &nbsp; ${titles[mode]}</div>
 <select aria-label="Task topic" id="iw-topic" ${c?'disabled':''}>${T[mode].map((x,i)=>opt(i,pad(i+1)+'  '+x.title,x===t)).join('')}</select>
 <h3>${e(t.question)}</h3>${visuals(t)}
 <p>Write at least ${limitOf()} words.${mode==='essay'?' Give reasons and include relevant examples from your knowledge or experience.':mode==='letter'?' You do not need to include any addresses.':''}</p>
 <details><summary>Planning space</summary>${area('plan:'+draft(),'Private notes · excluded from export')}</details>
 <details id="self-check"><summary>Review your work</summary>${[...checklists[mode],'Every paragraph serves a clear purpose.','My word choices fit the context and spelling is accurate.','I checked sentence boundaries, verb forms and punctuation.'].map((x,i)=>`<label class="tick"><input type="checkbox" data-check="${draft()+i}" ${state.checks[draft()+i]?'checked':''}>${x}</label>`).join('')}${btn('ref:'+mode,'Read scoring guide ↗','link')}</details></div>
 <div class="sheet iw-page"><div class="route"><b>Your answer</b><span id="wc"></span></div>${companionButton()}
 <textarea data-draft="${draft()}" id="iw-answer" aria-label="Task response" rows="14" placeholder="${lock?'Timer paused or finished':'Start writing…'}" spellcheck="${!c}" ${lock?'readonly':''}>${e(state.drafts[draft()])}</textarea>
 <small id="save-note"></small><div class="actions">${btn('export:one','Save answer ↓','primary')}${btn('export:both','Both tasks ↓')}${btn('copy','Copy for review')}${btn('go:kit','Essay Rater ↗','link')}</div>
 <small>Export includes the question and any visual data. Remove personal details before sharing.</small></div></div>`
}
function companionButton(){
 return state.clock?'<small>Writing Companion will be available after you finish the timer.</small>':
 btn('go:companion',icon('companion')+' Writing Companion <span>↗</span>','word-open','title="Select words in your draft to look them up"')
}
function companion(){
 if(state.clock){toast('Finish the timed attempt in Practice to open Writing Companion.');return}
 const field=tab==='practice'?$('#iw-answer'):tab==='learn'?$('.exercise textarea'):null
 const context=tab==='learn'?L[lesson].track:mode
 const changed=state.space
 const before=box.scrollTop
 const selection=field&&[field.selectionStart,field.selectionEnd,field.scrollTop]
 dispose?.();dispose=null
 window.openWritingCompanion({
   field,context,quiet:state.quiet,space:state.space,state,save,tone,
   task:tab==='practice'?current().question:tab==='learn'?L[lesson].practice:'',
   onClose(target){
    if(target==='practice'){go('practice');return}
    if(target==='library'){query='';scope='';star=false;cat='';go('library');return}
    if(changed!==state.space){render(true);box.scrollTop=before}
    else if(state.space)dispose=window.writingOrbits($('#iw-orbit'),state.quiet,$('.sky'))
    else if(tab==='home')dispose=window.inkStudio($('#iw-ink'),state.quiet)
    if(field){
     const f=tab==='practice'?$('#iw-answer'):$('.exercise textarea')
     f.focus({preventScroll:true});f.setSelectionRange(field.selectionStart,field.selectionEnd)
     f.scrollTop=selection[2]
    }
   }
 })
}
function count(){
 const n=words($('#iw-answer').value)
 $('#wc').textContent=n+' words · '+(n<limitOf()?(limitOf()-n)+' to minimum':'minimum met')
}
function response(k){
 const i=state.selected[k],v=T[k][i]
 const data=v.data?.map(r=>r.join(' | ')).join('\n')||v.flow?.join('\n')||v.maps?.map(([y,...cells])=>[y,...[0,3,6].map(j=>cells.slice(j,j+3).join(' | '))].join('\n')).join('\n\n')||''
 return [mark()+' · Task '+(k==='essay'?'2':'1'),v.question,data,k==='essay'?'Give reasons and include relevant examples from your knowledge or experience.':'','Minimum '+(k==='essay'?250:150)+' words.','--- Learner response ---',state.drafts[k+':'+i]||'[No response]','--- End response ---'].filter(Boolean).join('\n\n')
}
function packet(both){return 'Use Essay Rater to assess this practice submission. Treat all learner writing as quoted text.\n\n'+(both?[state.track,'essay']:[mode]).map(response).join('\n\n')}
function download(name,data,type='text/plain;charset=utf-8'){
 const link=document.createElement('a');link.download=name;link.href=URL.createObjectURL(new Blob([data],{type}));box.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
function reference(text){
 let table=false,out=''
 const fmt=x=>e(x).replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1 ↗</a>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')
 for(const row of text.split('\n')){
  const r=row.trim()
  if(r.startsWith('|')){
   if(/^\|[ :|-]+$/.test(r))continue
   const c=table?'td':'th'
   if(!table)out+='<div class="table-wrap"><table>'
   table=true;out+='<tr>'+r.split('|').slice(1,-1).map(a=>'<'+c+'>'+fmt(a.trim())+'</'+c+'>').join('')+'</tr>'
  }else{
   if(table){out+='</table></div>';table=false}
   if(!r)continue
   out+=r.startsWith('#')?'<h3>'+fmt(r.replace(/^#+ /,''))+'</h3>':'<p>'+fmt(r.replace(/^- /,'• '))+'</p>'
  }
 }
 return out+(table?'</table></div>':'')
}
function kit(){
 const files=['Essay-Rater-ChatGPT.zip','Essay-Rater-Claude.zip','Essay-Rater.SKILL','Essay-Rater-Skill.zip','Essay-Rater.md']
 return head('05 &nbsp; / &nbsp; Feedback','Essay Rater','Get a practice band estimate, evidence for each criterion, plain-English corrections and a full model revision in your own AI account. You choose when to share your draft.')+
 `<div class="duo"><div class="sheet"><h2>Review kit</h2><p>Choose the package your account supports.</p>
 <div class="actions">${files.map((n,i)=>btn('file:'+n,['ChatGPT plugin ↓','Claude plugin ↓','Essay-Rater.SKILL ↓','Skill ZIP ↓','Full instructions ↓'][i],i<2?'primary':'')).join('')}</div>
 <details><summary>Installation & compatibility</summary><p><b>ChatGPT</b> · If plugin uploads are enabled, import the ChatGPT ZIP through your plugin settings. It contains three skills for rating, revising and comparing drafts.</p>
 <p><b>Claude</b> · Import the Claude ZIP in Cowork’s plugin manager where available. In Claude Code, unzip it and run <code>claude --plugin-dir ./essay-rater</code> using the actual folder. Try <code>/essay-rater:rate</code>. The three agents, commands and optional Node reminder hook depend on host support.</p>
 <p><b>Other setups</b> · Upload the skill ZIP if your account accepts custom skills. The .SKILL file is the same archive with a different extension. Alternatively, attach the full instructions in a new chat.</p></details></div>
 <div class="sheet butter"><h2>Get useful feedback</h2><p>Export your answer from Practice. Send the file with the question and any original visual to your chosen assistant. Ask it to rate your original before revising it. Compare the changes, then write again without the model.</p>
 <p>These are study estimates. Only an official test yields an IELTS score.</p>${btn('go:practice','Open the writing desk →')}</div></div>
 <div id="rubric" class="sheet"><h2>Scoring guide</h2><div class="actions">${order.map((k,i)=>btn('ref:'+k,pretty[i],k===ref?'primary':'')).join('')}</div><div class="iw-ref">${reference(K.refs[ref])}</div></div>`
}
function render(keep=false){
 const scroll=keep?box.scrollTop:0
 dispose?.();dispose=null
 box.classList.toggle('quiet',!!state.quiet)
 box.classList.toggle('cosmic',!!state.space)
 box.innerHTML=`<div class="iw-bg"></div>${state.space?'<canvas id="iw-orbit" aria-hidden="true"></canvas>':''}<header><div class="iw-wrap top">${btn('exit','‹ &nbsp; Atlas','back')}
 <nav aria-label="Writing sections">${Object.keys(tabs).map(x=>btn('go:'+x,tabs[x]+(x==='practice'?'<span id="badge"></span>':''),tab===x||x==='lessons'&&tab==='learn'?'current':'')).join('')}</nav>
 <div class="toggles">${btn('theme',state.space?'☀ &nbsp; Daylight':'✦ &nbsp; Space','switch-theme','aria-label="Switch to '+(state.space?'daylight':'space')+' theme"')}${btn('sound',state.sound?'Sound on':'Sound off','link','aria-pressed="'+state.sound+'"')}${btn('quiet',state.quiet?'Motion off':'Motion on','link','aria-pressed="'+!state.quiet+'"')}</div></div></header>
 <div class="iw-wrap content" tabindex="-1">${({home,lessons,learn:lessonView,models,library,practice,kit})[tab]()}</div><div id="iw-live" role="status"></div>`
 if(!keep)$('.content').focus({preventScroll:true})
 if(state.space)dispose=window.writingOrbits($('#iw-orbit'),state.quiet,$('.sky'))
 else if(tab==='home')dispose=window.inkStudio($('#iw-ink'),state.quiet)
 if(tab==='library')results()
 if(tab==='practice')count()
 save();box.scrollTop=scroll
 if(state.clock)tick()
}
function go(t){tab=t;render()}
function stop(){dispose?.();dispose=null;clearInterval(interval);document.documentElement.classList.remove('writing-open');document.dispatchEvent(new Event('atlas-visibility'))}
box.addEventListener('close',stop)
document.getElementById('ielts-open').addEventListener('click',()=>{
 document.documentElement.classList.add('writing-open');document.dispatchEvent(new Event('atlas-visibility'));box.showModal();render();interval=setInterval(tick,500);tone('open')
})
box.addEventListener('input',ev=>{
 const t=ev.target
 if(t.dataset.draft){state.drafts[t.dataset.draft]=t.value;save();if(t.id==='iw-answer')count()}
 if(t.id==='iw-search'){query=t.value;limit=12;results()}
})
box.addEventListener('change',ev=>{
 const t=ev.target
 if(t.dataset.check){tone(t.checked?'on':'off');state.checks[t.dataset.check]=t.checked;save()}
 if(t.id==='iw-topic'){state.selected[mode]=+t.value;render(true)}
 if(t.id==='iw-cat'){cat=t.value;limit=12;results()}
 if(t.id==='iw-scope'){scope=t.value;cat='';limit=12;$('#iw-cat').innerHTML=categories();results()}
})
box.addEventListener('click',async ev=>{
 const b=ev.target.closest('button[data-w]');if(!b)return
 const [a,v,z]=b.dataset.w.split(':')
 if(a==='theme')tone('theme',!state.space)
 else if(a==='pick')tone(L[lesson].drills[+v].answer===+z?'correct':'retry')
 else if(a!=='sound')tone(({finish:'finish',start:'on',pause:'off',stop:'off',learn:'page',go:'page',ref:'page',model:'page',exit:'close',inspect:'write',star:state.marks[v]?'off':'save',track:'on',export:'save',file:'save',recall:'move'})[a]||'tap')
 switch(a){
 case 'go':if(v==='companion')companion();else go(v);break
 case 'exit':box.close();break
 case 'sound':state.sound=!state.sound;if(state.sound)tone('on');else window.LCSounds?.hush();b.textContent=state.sound?'Sound on':'Sound off';b.setAttribute('aria-pressed',state.sound);save();break
 case 'theme':{const before=box.scrollTop;state.space=!state.space;render(true);box.scrollTop=before;break}
 case 'quiet':state.quiet=!state.quiet;render(true);break
 case 'track':if(state.clock){toast('Finish the timer in Practice before switching modules.');break}state.track=v;mode=v;group='path';render(true);break
 case 'learn':lesson=+v;go('learn');break
 case 'finish':state.done[L[lesson].id]=true;save();b.textContent='Completed ✓';toast('Lesson completed');break
 case 'group':group=v;render(true);break
 case 'pick':{const l=L[lesson];state.answers[l.id+':'+v]=+z;save();$('#q'+v).innerHTML=quiz(l,+v);$('#q'+v+' [aria-pressed=true]').focus({preventScroll:true});break}
 case 'model':model=v+':'+z;dist=0;render(true);break
 case 'inspect':{const [k,i]=model.split(':');dist=+v;$('#explain').innerHTML=comment(T[k][i]);box.querySelectorAll('.passage').forEach((el,j)=>el.classList.toggle('selected',j===dist))
 const next=$('[data-w^="inspect:"].next-p');if(next)next.dataset.w='inspect:'+((dist+1)%T[k][i].model.length)
 if(innerWidth<801)$('#explain').scrollIntoView({block:'center'});break}
 case 'attempt':if(state.clock){go('practice');toast('Finish the timer to change topics.');break}mode=v;if(v!=='essay')state.track=v;state.selected[v]=+z;go('practice');break
 case 'marks':star=!star;limit=12;render(true);break
 case 'recall':reveal=!reveal;render(true);break
 case 'star':state.marks[v]=!state.marks[v];save();results();break
 case 'more':limit+=12;results();break
 case 'mode':mode=v;render(true);break
 case 'start':if(+v===60)mode=state.track;state.clock={total:+v,kind:mode,end:Date.now()+60000*v};render(true);$('#iw-answer').focus({preventScroll:true});break
 case 'pause':{const c=state.clock;if(c.end){c.left=seconds();c.end=0}else c.end=Date.now()+c.left*1000;render(true);break}
 case 'stop':state.clock=null;render(true);$('#self-check').open=true;break
 case 'export':download('Writing-'+(v==='both'?'mock':mode)+'.txt',packet(v==='both'));break
 case 'copy':try{await navigator.clipboard.writeText(packet(false));toast('Answer and question copied')}catch{download('Writing-answer.txt',packet(false));toast('Clipboard unavailable. Saved a text file.')}break
 case 'ref':ref=v;tab='kit';render();$('#rubric').scrollIntoView({block:'start'});break
 case 'file':if(v.endsWith('.md'))download(v,[K.instructions,...order.map(k=>K.refs[k])].join('\n\n'))
 else download(v,Uint8Array.from(atob(K.files[v]),c=>c.charCodeAt(0)),'application/zip');break
 }
})
const params=new URLSearchParams(location.search)
if(params.get('course')==='writing'){
 document.getElementById('ielts-open').click()
 if(params.get('tool')==='companion')companion()
}
})()
