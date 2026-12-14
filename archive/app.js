"use strict";
const main=document.querySelector("#main");
const support=document.querySelector("#support");
const stages=["Briefing","Lecture","Skill board","Comprehension","Discussion","Debrief","Writing studio"];
const storageKey="evidence-atlas-v1";
const packedNode = document.getElementById("ct3-offline-content");
const packedGame = packedNode ? JSON.parse(packedNode.textContent) : null;
// In a srcdoc frame, relative fragment links would resolve against the parent game.
let atlasFragment=packedGame?.openAt||"";
function atlasGo(hash){
 if(packedGame&&window!==parent){atlasFragment=hash;route()}
 else location.hash=hash
}
if(packedGame&&window!==parent)document.addEventListener("click",event=>{
 const a=event.target.closest('a[href]');
 if(!a||!a.hash||event.defaultPrevented)return;
 event.preventDefault();
 atlasGo(a.hash)
});
let lexData
window.getDictionary=async function(){
  if(!lexData){
    const raw=packedGame?.dictionary || await fetch('./data/dictionary.json').then(r=>{if(!r.ok)throw Error('Dictionary unavailable');return r.json()})
    lexData=raw.map(entry=>({...entry,audio:entry.audio?assetUrl(entry.audio):undefined}))
  }
  return lexData
}
document.querySelector('#lex-open').onclick=()=>{
  audio?.pause()
  window.speechSynthesis?.cancel()
  window.openDictionary(level?.id||0)
}
const assetUrl = path => packedGame?.assets[path.replace(/^\.\//, "")] || path;
const esc=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const pad=value=>String(value).padStart(2,"0");
const paragraphs=text=>String(text).split(/\n\s*\n/).map(part=>`<p>${esc(part)}</p>`).join("");
const link=(id,stage=0)=>`#case/${id}/${stage+1}`;
const art=id=>`./assets/art/level-${pad(id)}.webp`;
let data=[],level=null,stage=0,current=null,audio=null,speech=null,speechPlaying=false,voiceIndex=0,activeChip=null,storageOK=true;
let state;
try{state=JSON.parse(localStorage.getItem(storageKey))||{}}catch{state={}}
state.cases??={};state.support??=true;state.speed??=1;
function save(){try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{storageOK=false}}
function announce(message){document.querySelector("#announce").textContent=message}
function button(label,act,cls="ghost",attrs=""){return `<button type="button" class="btn ${cls}" data-act="${act}" ${attrs}>${label}</button>`}
function go(label,id,num,cls=""){return `<a class="button ${cls}" href="${link(id,num)}">${label}</a>`}
function image(path,cls=""){return `<img src="${assetUrl(path)}" alt="" class="${cls}" decoding="async">`}
function supportLabel(){support.setAttribute("aria-pressed",String(state.support));support.querySelector("span").textContent=state.support?"On":"Off"}
function stop(){window.LCSounds?.narrate("lecture",false);if(audio){audio.pause();audio.removeAttribute("src");audio.load();audio=null}if(speech){speech.onend=null;speech.onerror=null;window.speechSynthesis?.cancel();speech=null}speechPlaying=false}
function freshCase(previous = {}) {
  return {
    section: 0,
    stage: 0,
    notes: previous.notes ?? "",
    draft: previous.draft ?? "",
    reflection: previous.reflection ?? "",
    earned: Boolean(previous.earned || previous.complete),
    picks: {},
    assign: {},
    played: {},
  };
}
function record(id) { return state.cases[id] ??= freshCase(); }
function hasFinding(id) { return Boolean(state.cases[id]?.earned || state.cases[id]?.complete); }
function evidenceMatches(mode, attempt, item) {
  return mode === "order"
    ? attempt.order.indexOf(item.id) + 1 === item.answer
    : attempt.assign[item.id] === item.answer;
}
function moveEvidence(order, from, to) {
  if (from < 0 || from >= order.length || to < 0 || to >= order.length) return;
  [order[from], order[to]] = [order[to], order[from]];
}
function allChoicesCorrect(questions, picks, kind) {
  return questions.every((question, index) => picks[kind + index] === question.answer);
}

function missionOrbit() {
  const opening = data[0];
  const stations = data.map(lesson => {
    const attempt = state.cases[lesson.id];
    const target = attempt?.complete ? 0 : attempt?.stage || 0;
    return `<a class="orbit-node" data-case="${pad(lesson.id)}"
      data-title="${esc(lesson.title)}" data-skill="${esc(lesson.skill)}"
      href="${link(lesson.id, target)}" aria-label="Case ${pad(lesson.id)}, ${esc(lesson.title)}">
      ${pad(lesson.id)}</a>`;
  }).join("");
  return `
    <section class="orbit-panel" aria-labelledby="orbit-heading">
      <div class="orbit-stage">
        <canvas aria-hidden="true"></canvas>
        <nav class="orbit-stations" aria-label="Orbital case map">${stations}</nav>
        <div class="orbit-controls" aria-label="Rotate mission globe">
          <button type="button" class="btn ghost" data-turn="-1" aria-label="Rotate globe left">↶</button>
          <button type="button" class="btn ghost" data-turn="1" aria-label="Rotate globe right">↷</button>
        </div>
      </div>
      <div class="orbit-detail">
        <h3 id="orbit-heading">Orbital mission map</h3>
        <p>Drag the globe to explore. Select a station to open its case.</p>
        <div class="orbit-readout">
          <h4 class="orbit-title">${esc(opening.title)}</h4>
          <p class="orbit-skill">${esc(opening.skill)}</p>
          <a class="button orbit-open" href="${link(opening.id)}">Open case 01 →</a>
        </div>
      </div>
    </section>`;
}
function home() {
  const completed = data.filter(lesson => hasFinding(lesson.id)).length;
  const last = data.find(lesson => lesson.id === state.last && !state.cases[lesson.id]?.complete);
  const next = last || data.find(lesson => !hasFinding(lesson.id)) || data[0];
  const action = completed === data.length
    ? `<p class="exhibition" role="status">✦ Exhibition ready · All twelve findings restored</p>`
    : go(`${last ? "Resume" : "Open"} case ${pad(next.id)} <span aria-hidden="true">→</span>`,
      next.id, state.cases[next.id]?.stage || 0, "warm");

  return `
    <section class="hero" aria-labelledby="home-title">
      ${image("./assets/art/hero.webp", "hero-art")}
      <div class="hero-hud" aria-hidden="true">
        <span class="hud-line"></span><span class="hud-line"></span><span class="hud-dot"></span>
      </div>
      <div class="wrap hero-content">
        <p class="hero-kicker">Language Conqueror · Bonus</p>
        <h1 id="home-title">Evidence <span class="hero-title-tail">Atlas</span></h1>
        <p>Adapted from: Contemporary Topics 3</p>
        <p class="hero-byline">By: Sajjad Irani</p>
        <p class="hero-summary">The exhibition opens tonight, and twelve stories still need evidence. Listen to the experts, recover the missing context, and help put the record right.</p>
        ${action}
        <div class="hero-metrics">
          <span class="hero-metric"><strong>12</strong> Cases</span>
          <span class="hero-metric"><strong>15–25 min</strong> per case</span>
          <span class="hero-metric"><strong>B1–C2</strong> English</span>
        </div>
      </div>
    </section>
    <section id="mission-atlas" class="wrap atlas" aria-labelledby="atlas-title">
      <div class="section-top">
        <h2 id="atlas-title">Mission atlas</h2>
        <div class="counter">
          ${completed} of ${data.length} cases completed
          <span class="meter" aria-hidden="true"><i style="width:${completed / data.length * 100}%"></i></span>
        </div>
      </div>
      ${missionOrbit()}
      <div class="cards">
        ${data.map(lesson => {
          const attempt = state.cases[lesson.id];
          const target = attempt?.complete ? 0 : attempt?.stage || 0;
          const status = hasFinding(lesson.id) ? "Completed · revisit" : attempt ? "Resume case" : "Explore case";
          return `
            <a class="card" href="${link(lesson.id, target)}">
              <div class="artbox">
                ${image(art(lesson.id))}
                <span class="tag">Case ${pad(lesson.id)}</span>
              </div>
              <div class="cardbody">
                <span class="meta">${esc(lesson.discipline)}</span>
                <h3>${esc(lesson.title)}</h3>
                <p>${esc(lesson.synopsis)}</p>
                <div class="cardfoot"><span>${status}</span><span aria-hidden="true">↗</span></div>
              </div>
            </a>`;
        }).join("")}
      </div>
    </section>`;
}

function help(text){return state.support?`<aside class="note"><strong>Listening support</strong><p>${esc(text)}</p></aside>`:""}
function nextStage(){return `<div class="actions">${go(`${stages[stage+1]} <span aria-hidden="true">→</span>`,level.id,stage+1)}</div>`}
function briefing(){return `<h2>Your assignment</h2><div class="panel">${paragraphs(level.briefing)}<h3 class="subhead">What’s at stake</h3>${paragraphs(level.stakes)}</div><h3>Field vocabulary</h3><div class="words">${level.vocabulary.map(v=>`<details><summary>${esc(v.word)}</summary><p>${esc(v.meaning)}</p><p class="example">${esc(v.example)}</p></details>`).join("")}</div><div class="note"><p class="eyebrow">Listening skill</p><h3>${esc(level.skill)}</h3>${paragraphs(level.skillGuide.rule)}${state.support?`<p class="example">${esc(level.skillGuide.example)}</p>`:""}</div>${nextStage()}`}
function lecture(){
 const n=current.section,sections=level.lecture.sections,s=sections[n];
 return `<h2>Listening room</h2><p class="soft">${esc(level.lecture.speaker)} · ${esc(level.lecture.role)}</p><div class="section-tabs" aria-label="Lecture sections">${sections.map((s,i)=>button(`Part ${i+1}${current.played[i]?" ✓":""}`,"section",`ghost ${i===n?"active":""}`,`data-i="${i}" aria-pressed="${i===n}"`)).join("")}</div><div class="panel dark"><p class="eyebrow">Recording ${pad(n+1)} / ${pad(sections.length)}</p><h3>${esc(s.title)}</h3><div class="player-controls">${button("▶ Play","play","warm")}${button("Replay","replay")}<label>Speed <select id="speed">${[.75,1,1.25,1.5].map(v=>`<option value="${v}" ${state.speed===v?"selected":""}>${v}×</option>`).join("")}</select></label>${button("Captions","captions","ghost",`aria-pressed="${!!state.captions}"`)}</div><div class="playback-pulse" aria-hidden="true">${Array.from({ length: 28 }, (_, bar) => `<i style="--bar:${bar};--peak:${30 + ((bar * 23) % 62)}%"></i>`).join("")}</div><input class="audio-time" id="seek" type="range" min="0" max="1000" value="0" aria-label="Recording position"><div class="time-label" id="time">0:00</div><div class="caption" id="caption" ${state.captions?"":"hidden"}></div><div class="time-label" id="player-message" role="status"></div></div><details class="panel transcript"><summary>Read the transcript</summary>${paragraphs(s.text)}</details>${help("Listen once for the main idea. Replay a short section and write down the evidence that supports it.")}<div class="panel"><label for="notes"><h3>Field notebook</h3></label><textarea class="write" id="notes" placeholder="Capture claims, examples, and questions…">${esc(current.notes)}</textarea><span class="tiny">${storageOK?"Saved on this device":"Available for this visit"}</span></div>${n<sections.length-1?`<div class="actions">${button("Next recording →","section","",`data-i="${n+1}"`)}</div>`:nextStage()}`
}
function fieldNotes(){return current.notes?`<details class="panel"><summary>Your field notes</summary>${paragraphs(current.notes)}</details>`:""}
function board(){
 const c=level.challenge;
 if(!current.order){current.order=c.items.map(i=>i.id);if(c.mode==="order"&&c.items.length>1){let ordered=[...c.items].sort((a,b)=>a.answer-b.answer).map(i=>i.id);current.order=[...ordered.slice(1),ordered[0]]}}
 let content="";
 if(c.mode==="order"){content=current.order.map((id,i)=>{const item=c.items.find(x=>x.id===id);return `<div class="boardline"><span><span class="position">${i+1}.</span> ${esc(item.text)}</span><div class="actions">${button("↑","move","ghost",`aria-label="Move item ${i+1} up" data-i="${i}" data-d="-1" ${i===0?"disabled":""}`)}${button("↓","move","ghost",`aria-label="Move item ${i+1} down" data-i="${i}" data-d="1" ${i===current.order.length-1?"disabled":""}`)}</div></div>`}).join("")}
 if(c.mode==="sort"){const chip=item=>`<button class="chip" data-act="chip" data-id="${esc(item.id)}" aria-pressed="${activeChip===item.id}">${esc(item.text)}</button>`;content=`<p>Select a statement, then choose its category.</p><div class="bank">${c.items.filter(i=>!current.assign[i.id]).map(chip).join("")}</div><div class="bins">${c.columns.map(col=>`<section class="group"><h4>${esc(col.label)}</h4><div class="bank">${c.items.filter(i=>current.assign[i.id]===col.id).map(chip).join("")}</div>${button("Place here","place","ghost",`aria-label="Place selected statement in ${esc(col.label)}" data-id="${esc(col.id)}" ${activeChip===null?"disabled":""}`)}</section>`).join("")}</div>`}
 if(c.mode==="match"){content=c.items.map((item,i)=>`<div class="boardline"><label for="match-${i}">${esc(item.text)}</label><select class="board-select" id="match-${i}" data-match="${esc(item.id)}"><option value="">Choose a match…</option>${c.columns.map(col=>`<option value="${esc(col.id)}" ${current.assign[item.id]===col.id?"selected":""}>${esc(col.label)}</option>`).join("")}</select></div>`).join("")}
 return `<h2>${esc(c.title)}</h2><p>${esc(c.instructions)}</p>${help(level.skillGuide.rule)}${fieldNotes()}<div class="panel">${content}</div><div class="actions">${button("Check the evidence","check-board","")}</div>${current.boardFeedback?boardResult():""}${nextStage()}`
}
function boardResult(){const c=level.challenge;const wrong=c.items.filter(i=>!evidenceMatches(c.mode,current,i));return `<div class="result" tabindex="-1" id="board-feedback"><strong>${wrong.length?`${c.items.length-wrong.length} of ${c.items.length} correct`:"Evidence board complete"}</strong>${(wrong.length?wrong:c.items).map(i=>`<p>${esc(i.feedback)}</p>`).join("")}</div>`}
function quiz(type){
 const qs=level[type],discussion=type==="discussion";
 return `<h2>${discussion?"Discussion table":"Comprehension check"}</h2><p>${discussion?"Choose the response you would contribute to the discussion.":"Use the lecture and your field notes to evaluate each question."}</p>${qs.map((q,i)=>{const chosen=current.picks[type+i];return `<section role="group" aria-labelledby="stem-${i}" class="question"><h3 class="question-stem" id="stem-${i}">${i+1}. ${esc(q[discussion?"prompt":"question"])}</h3><div class="choices">${q.options.map((o,j)=>`<button type="button" class="choice ${chosen===j?"selected":""}" data-act="choice" data-i="${i}" data-j="${j}" aria-pressed="${chosen===j}">${esc(o)}</button>`).join("")}</div>${chosen!==undefined?`<p class="feedback ${chosen===q.answer?"":"wrong"}">${chosen===q.answer?"Correct.":"Reconsider your choice."} ${esc(q.explanation)}</p>`:""}</section>`}).join("")}${fieldNotes()}${nextStage()}`
}
function pending(){let tasks=[];if(!current.boardSolved)tasks.push([2,"Complete the skill board"]);if(!allChoicesCorrect(level.checks,current.picks,"checks"))tasks.push([3,"Review comprehension"]);if(!allChoicesCorrect(level.discussion,current.picks,"discussion"))tasks.push([4,"Review discussion"]);return tasks}
function debrief(){let tasks=pending();return `<h2>Case debrief</h2><div class="actions">${go("Open the advanced writing studio",level.id,6,"warm")}</div><div class="panel"><p class="eyebrow">Finding</p>${paragraphs(level.debrief.finding)}<h3 class="subhead">Take it further</h3>${paragraphs(level.debrief.transfer)}</div><div class="panel"><label for="reflection"><h3>Your reflection</h3><p>${esc(level.reflection.prompt)}</p></label><textarea class="write" id="reflection" placeholder="Write your response…">${esc(current.reflection)}</textarea><details><summary>Compare with a model response</summary>${paragraphs(level.reflection.model)}</details></div>${current.complete?`<div class="result"><strong>✓ Case complete</strong><div class="actions"><a class="button" href="#atlas">Return to atlas</a>${button("Retry this case","retry")}${data.some(l=>l.id===level.id+1)?go("Open next case →",level.id+1,0,"ghost"):""}</div></div>`:`<div class="result"><h3>Close the case</h3>${tasks.length?`<p>Finish these activities to record your finding.</p><div class="actions">${tasks.map(([s,t])=>go(t,level.id,s,"ghost")).join("")}</div>`:"<p>Save your reflection to complete this case.</p>"}${button("Complete case","finish","",tasks.length?"disabled":"")}<p id="finish-msg" role="status"></p></div>`}`}
function render(){main.innerHTML=level?`<section class="hero casehead">${image(art(level.id),"hero-art")}<div class="wrap hero-content"><a href="#mission-atlas" class="back">← Mission atlas</a><p class="eyebrow">Case ${pad(level.id)} · ${esc(level.discipline)}</p><h1>${esc(level.title)}</h1><p>${esc(level.location)}</p></div></section><div class="wrap case-layout"><nav class="rail" aria-label="Case activities"><p class="eyebrow">Field dossier</p>${stages.map((s,i)=>`<a href="${link(level.id,i)}" ${i===stage?'aria-current="step"':""}><b>${pad(i+1)}</b>${s}</a>`).join("")}</nav><article class="page"><p class="eyebrow">${esc(stages[stage])}</p>${[briefing,lecture,board,()=>quiz("checks"),()=>quiz("discussion"),debrief,workshop][stage]()}</article></div>`:home();
  window.mountAtlasOrbit(level ? null : document.querySelector(".orbit-panel"));
  if(level&&stage===1)setupAudio()
}
function route(){stop();const hash=atlasFragment||location.hash;const parts=hash.match(/^#case\/(\d+)(?:\/([1-7]))?$/);level=parts?data.find(l=>l.id===Number(parts[1])):null;stage=parts?Number(parts[2]||1)-1:0;activeChip=null;if(level){current=record(level.id);state.last=level.id;current.stage=stage;save()}document.title=level?`${level.title} · Evidence Atlas`:"Language Conqueror · Evidence Atlas";render();main.focus({preventScroll:true});if(hash==="#mission-atlas"){document.querySelector("#mission-atlas")?.scrollIntoView()}else{window.scrollTo(0,0)}}
function redraw(selector){const y=window.scrollY;render();if(selector)main.querySelector(selector)?.focus({preventScroll:true});window.scrollTo(0,y)}
function clock(n){n=Math.floor(Number(n)||0);return `${Math.floor(n/60)}:${pad(n%60)}`}
function setupAudio(){
 stop();const section=current.section;const sentences=level.lecture.sections[section].text.match(/[^.!?]+[.!?]+(?:[”"]|$)?|[^.!?]+$/g)?.map(s=>s.trim()).filter(Boolean)||[];let fallback=false,playRequested=false;
 const seek=document.querySelector("#seek"),caption=document.querySelector("#caption"),play=document.querySelector('[data-act="play"]'),time=document.querySelector("#time"),msg=document.querySelector("#player-message");
 const pulse = document.querySelector(".playback-pulse");
 const track=new Audio(assetUrl(`./assets/audio/level-${pad(level.id)}/${pad(section+1)}.mp3`));audio=track;track.preload="metadata";track.playbackRate=state.speed;voiceIndex=0;
 const edges=[];let total=0;for(const s of sentences){total+=s.length;edges.push(total)}
 function refresh(){let ratio=fallback?voiceIndex/Math.max(1,sentences.length):(track.duration?track.currentTime/track.duration:0);seek.value=String(Math.round(ratio*1000));time.textContent=fallback?`Passage ${Math.min(voiceIndex+1,sentences.length)} of ${sentences.length}`:`${clock(track.currentTime)} / ${clock(track.duration)}`;caption.textContent=sentences[fallback?voiceIndex:Math.max(0,edges.findIndex(n=>n>=ratio*total))]||"";const playing = fallback ? speechPlaying : !track.paused;
   window.LCSounds?.narrate("lecture",playing);pulse.classList.toggle("running", playing);
   pulse.style.setProperty("--playhead", (Math.max(0, Math.min(1, ratio)) * 100) + "%");
   play.textContent=playing?"Ⅱ Pause":"▶ Play"
 }
 function ended(){current.played[section]=true;save();msg.textContent="Recording complete.";refresh()}
 function say(){if(audio!==track)return;if(!window.speechSynthesis){msg.textContent="Audio is unavailable. Open the transcript below.";return}if(voiceIndex>=sentences.length){speechPlaying=false;voiceIndex=0;ended();return}speechPlaying=true;speech=new SpeechSynthesisUtterance(sentences[voiceIndex]);speech.lang="en-US";speech.rate=state.speed;const u=speech;speech.onend=()=>{if(speechPlaying&&audio===track&&speech===u){voiceIndex++;say()}};speech.onerror=()=>{if(speech===u){speechPlaying=false;msg.textContent="Device narration stopped. Replay or read the transcript below.";refresh()}};window.speechSynthesis.speak(speech);refresh()}
 function silence(){if(speech){speech.onend=null;speech.onerror=null;speech=null}speechPlaying=false;window.speechSynthesis?.cancel()}
 function useFallback(){if(audio!==track||fallback)return;fallback=true;msg.textContent="Using device narration.";refresh();if(playRequested)say()}
 function playTrack(){playRequested=true;if(fallback){say();return}track.play().catch(e=>{if(audio===track&&e.name!=="AbortError")useFallback()})}
 track.ontimeupdate=track.onloadedmetadata=track.onplay=track.onpause=()=>{if(audio===track)refresh()};track.onended=ended;track.onerror=useFallback;
 play.onclick=()=>{if(fallback?speechPlaying:!track.paused){playRequested=false;if(fallback)silence();else track.pause();refresh()}else playTrack()};
 document.querySelector('[data-act="replay"]').onclick=()=>{if(fallback){silence();voiceIndex=0}else track.currentTime=0;playTrack()};
 seek.oninput=()=>{const r=Number(seek.value)/1000;if(fallback){const was=speechPlaying;silence();voiceIndex=Math.min(sentences.length-1,Math.floor(r*sentences.length));if(was)say()}else if(Number.isFinite(track.duration))track.currentTime=r*track.duration;refresh()};
 document.querySelector("#speed").onchange=e=>{state.speed=Number(e.target.value);save();track.playbackRate=state.speed;if(speechPlaying){silence();say()}};
 document.querySelector('[data-act="captions"]').onclick=e=>{state.captions=!state.captions;save();caption.hidden=!state.captions;e.currentTarget.setAttribute("aria-pressed",String(state.captions));refresh()};refresh()
}
support.onclick=()=>{state.support=!state.support;save();supportLabel();if(level){stop();redraw()}announce(`Learning support ${state.support?"on":"off"}`)};
main.addEventListener("input",e=>{if(e.target.id==="notes"||e.target.id==="reflection"){current[e.target.id]=e.target.value;save()}});
main.addEventListener("change",e=>{if(e.target.dataset.match){current.assign[e.target.dataset.match]=e.target.value;current.boardSolved=false;current.boardFeedback=false;document.querySelector("#board-feedback")?.remove();save()}});
main.addEventListener("click",e=>{
 const el=e.target.closest("[data-act]");if(!el||!level)return;
 const a=el.dataset.act,i=Number(el.dataset.i),j=Number(el.dataset.j),id=el.dataset.id;let focus="";
 if(a==="section"){stop();current.section=i;focus=`.section-tabs [data-i="${i}"]`}
 else if(a==="move"){const dest=i+Number(el.dataset.d);moveEvidence(current.order,i,dest);current.boardSolved=current.boardFeedback=false;focus=`[data-act="move"][data-i="${dest}"]:not(:disabled)`;announce(`Moved to position ${dest+1}`)}
 else if(a==="chip"){activeChip=id;focus=`[data-act="chip"][data-id="${CSS.escape(id)}"]`}
 else if(a==="place"){if(activeChip===null)return;current.assign[activeChip]=id;focus=`[data-act="chip"][data-id="${CSS.escape(activeChip)}"]`;activeChip=null;current.boardSolved=current.boardFeedback=false;announce("Statement placed")}
 else if(a==="check-board"){const c=level.challenge;current.boardSolved=c.items.every(x=>evidenceMatches(c.mode,current,x));current.boardFeedback=true;window.LCSounds?.cue(current.boardSolved?"correct":"retry");focus="#board-feedback"}
 else if(a==="choice"){const type=stage===3?"checks":"discussion";current.picks[type+i]=j;window.LCSounds?.cue(level[type][i].answer===j?"correct":"retry");focus=`[data-act="choice"][data-i="${i}"][data-j="${j}"]`;announce(level[type][i].explanation)}
 else if(a==="retry"){
   state.cases[level.id]=freshCase(current);
   save();
   atlasGo(link(level.id));
   return;
 }
 else if(a==="finish"){if(pending().length)return;if(!current.reflection.trim()){document.querySelector("#finish-msg").textContent="Add your reflection above to finish.";document.querySelector("#reflection").focus();return}current.complete=true;current.earned=true;window.LCSounds?.cue("finish");announce("Case complete");focus='.result a'}
 else return;
 save();redraw(focus)
});
window.__omGame = {
  runSelfTests() {
    const rank = { id: "second", answer: 2 };
    const pieces = { order: ["second", "first"], assign: { sample: "first" } };
    const incorrectOrder = !evidenceMatches("order", pieces, rank);
    moveEvidence(pieces.order, 0, 1);
    const correctOrder = evidenceMatches("order", pieces, rank);
    const lessonChoices = [{ answer: 0 }, { answer: 1 }];
    const completeAttempt = {
      ...freshCase(),
      notes: "The speaker gave an example.",
      reflection: "I separated the finding and my reaction.",
      complete: true,
      picks: { checks0: 0 },
    };
    const restarted = freshCase(completeAttempt);
    const contentIsFinite = data.every(lesson => {
      const { challenge } = lesson;
      const answers = challenge.items.map(item => item.answer);
      const boardReferencesExist = challenge.mode === "order"
        ? answers.every(answer => Number.isInteger(answer) && answer >= 1 && answer <= answers.length)
          && new Set(answers).size === answers.length
        : answers.every(answer => challenge.columns.some(column => column.id === answer));
      return boardReferencesExist && [lesson.checks, lesson.discussion].every(questions =>
        questions.every(question => Number.isInteger(question.answer)
          && question.answer >= 0 && question.answer < question.options.length));
    });
    return {
      startup: {
        pass: data.length === 12 && data.every((lesson, index) => lesson.id === index + 1),
        detail: "All twelve cases load in textbook order.",
      },
      sequence: { pass: incorrectOrder && correctOrder, detail: "An actual move changes the evidence grade." },
      category: {
        pass: evidenceMatches("sort", pieces, { id: "sample", answer: "first" })
          && !evidenceMatches("match", pieces, { id: "sample", answer: "second" }),
        detail: "Matching and classification validate the selected category.",
      },
      review: {
        pass: !allChoicesCorrect(lessonChoices, { checks0: 0, checks1: 0 }, "checks")
          && allChoicesCorrect(lessonChoices, { checks0: 0, checks1: 1 }, "checks"),
        detail: "An incorrect answer blocks completion until corrected.",
      },
      restart: {
        pass: restarted.earned && !restarted.complete && restarted.stage === 0
          && restarted.notes === completeAttempt.notes && restarted.reflection === completeAttempt.reflection
          && Object.keys(restarted.picks).length === 0,
        detail: "Restart clears submissions and preserves your notebook and earned finding.",
      },
      finiteContent: { pass: contentIsFinite, detail: "Each scored answer refers to a defined choice." },
    };
  },
};
supportLabel();
const loadBase = packedGame
  ? Promise.resolve([packedGame.levels])
  : Promise.all(["levels-01-06", "levels-07-12"].map(async part => {
    const response = await fetch(`./data/${part}.json`);
    if (!response.ok) throw new Error("Case data could not be loaded.");
    return response.json();
  }));
const loadLessons=packedGame?loadBase:Promise.all([loadBase,fetch('./data/advanced.json').then(r=>r.json())]).then(([parts,advanced])=>{
  for(const entry of parts.flat())entry.advanced=advanced.find(a=>a.id===entry.id);
  return parts;
});
loadLessons.then(parts=>{data=parts.flat().sort((a,b)=>a.id-b.id);window.addEventListener("hashchange",route);route()}).catch(()=>{main.innerHTML='<div class="wrap loading"><h1>The atlas could not open</h1><p>Check your connection and reload the page.</p><button class="btn" type="button" id="reload">Reload atlas</button></div>';document.querySelector("#reload").onclick=()=>location.reload()});


