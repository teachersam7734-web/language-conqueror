function workshopOptions(set, index, unit) {
 // Keep distractors in the same grammatical class, pairing idioms with expressions.
 const group = w => ['expression', 'idiom'].includes(w.kind) ? 'phrase' : w.kind
 let seed = unit * 97 + index * 137
 function shuffle(items) {
   for (let i = items.length - 1; i > 0; i--) {
     seed = (seed * 16807) % 2147483647
     const j = seed % (i + 1)
     const swap = items[i]
     items[i] = items[j]
     items[j] = swap
   }
   return items
 }
 const closePairs=[['prerogative','privilege'],['aptitude','potential'],['recollection','recall'],['affluence','wealthy'],['strike a chord','resonate'],['distinguish','detect']]
 const other = set.map((_, i) => i).filter(i => i !== index && !closePairs.some(pair=>pair.includes(set[i].word)&&pair.includes(set[index].word)))
 const peers = shuffle(other.filter(i => group(set[i]) === group(set[index])))
 const options = new Set(index === 0 ? [0, 1] : [index])
 for (const i of [...peers, ...other]) {
   if (options.size === 4) break
   options.add(i)
 }
 return shuffle([...options])
}

function wordProgress(set) {
 return set.filter((_, i) => current.lab?.[i]).length
}

function wordChallenge(set, index) {
 const item = set[index]
 const at = item.example.toLowerCase().indexOf(item.word.toLowerCase())
 const clue = item.example.slice(0, at) + '_____' + item.example.slice(at + item.word.length)
 const choices = workshopOptions(set, index, level.id)
 return `<div class="eyebrow">Word challenge · ${esc(item.band)} · <span id="lex-count">${wordProgress(set)}</span> of ${set.length} recovered</div>
  <h3 id="lex-clue" tabindex="-1">${esc(item.meaning)}</h3>
  <p class="example">${esc(clue)}</p>
  <div class="actions" role="group" aria-labelledby="lex-clue">${choices.map(i => button(esc(set[i].word), 'lexeme', 'ghost', `data-index="${i}"`)).join('')}</div>
  <p id="lex-feedback" role="status"></p>
  <div class="actions">${button(wordProgress(set) === set.length ? 'Keep practicing →' : 'Next term →', 'word-next', 'ghost')}</div>`
}

function wordBank(set) {
 return ['B2','C1','C2'].map(band => {
   const entries = set.map((w, i) => ({w, i})).filter(({w}) => w.band === band)
   return `<details class="panel" data-band="${band}"><summary>${band} · ${entries.length} terms</summary>
     <div class="words">${entries.map(({w, i}) => `<details>
       <summary>${esc(w.word)}<span id="lex-mark-${i}" aria-label="Recovered" ${current.lab?.[i] ? '' : 'hidden'}> ✓</span></summary>
       <p class="eyebrow">${esc(w.kind)}</p>
       <p>${esc(w.meaning)}</p><p class="example">${esc(w.example)}</p>
       <div class="actions">${button('Add to draft', 'use-word', 'ghost', `data-index="${i}"`)}</div>
     </details>`).join('')}</div>
   </details>`
 }).join('')
}

function workshop(){
 const pack=level.advanced
 const set=pack.words
 const draft=current.draft||''
 return `<section class="workshop"><p class="eyebrow">English practice · B2 to C2</p>
  <h2>${esc(level.textbookTitle)}</h2>
  <p>Read the definition and choose the term that completes the example.</p>
  <div class="panel" id="word-challenge">${wordChallenge(set,current.wordIndex||0)}</div>
  <h3>Vocabulary, expressions and idioms</h3>
  <p>Open a group to study its terms or add one to your draft. Levels are approximate learning targets.</p>
  ${wordBank(set)}
  <div class="panel"><h3>Collocations</h3><p>Choose a phrase to add it to your draft.</p>
  <div class="actions">${pack.collocations.map((c,i)=>button(esc(c),'phrase','ghost',`data-index="${i}"`)).join('')}</div>
  <details><summary>Idiom in conversation</summary><p>${esc(pack.idiom)}</p></details></div>
  <div class="panel"><p class="eyebrow">Writing studio</p><h3>From notes to a paragraph</h3>
  <p>${esc(pack.writing)}</p><aside class="note"><strong>Technique</strong><p>${esc(pack.tip)}</p></aside>
  ${fieldNotes()}
  <label for="draft">Your draft</label><textarea class="write" rows="8" id="draft" placeholder="State a claim. Connect it to a detail from the recording. Explain why it matters.">${esc(draft)}</textarea>
  <p id="draft-review" aria-live="polite">${draftReview(draft)}</p>
  <details><summary>Compare with a model paragraph</summary>${paragraphs(pack.model)}</details>
  <details><summary>Revision checklist</summary><ul><li>Underline your main claim. Can a reader find it in the first two sentences?</li><li>Check each detail against the recording. Separate evidence from your opinion.</li><li>Read your collocation aloud and check the preposition or verb.</li><li>End with one limit or an implication for this topic.</li></ul></details></div>
  <div class="actions">${go('Return to the briefing',level.id,0)}${go('Review the evidence',level.id,2,'ghost')}</div></section>`
}
function draftReview(text){
 const pack=level.advanced,words=text.trim().split(/\s+/).filter(Boolean).length
 const terms=pack.words.map(w=>w.word).concat(pack.collocations)
 const normalized=' '+text.toLowerCase().replace(/[^a-z-]+/g,' ')+' '
 const used=terms.filter(t=>normalized.includes(' '+t.toLowerCase()+' '))
 return esc(words+(words===1?' word · ':' words · ')+(used.length?'Terms found — '+used.join(', '):'Try a term or phrase from the bank.')+(storageOK?' · Saved locally':''))
}
document.getElementById("main").addEventListener('input',e=>{
 if(e.target.id!=='draft')return
 current.draft=e.target.value;save()
 document.querySelector('#draft-review').innerHTML=draftReview(current.draft)
})
document.getElementById("main").addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]')
 if(!b||!level?.advanced||stage!==6)return
 const pack=level.advanced,i=Number(b.dataset.index),index=current.wordIndex||0
 if(b.dataset.act==='lexeme'){
   current.lab??={}
   const feedback=document.querySelector('#lex-feedback')
   if(index!==i){
     feedback.textContent='Try again. “'+pack.words[i].word+'” means '+pack.words[i].meaning+'.'
     return
   }
   current.lab[index]=true
   save()
   const count=wordProgress(pack.words)
   document.querySelector('#lex-count').textContent=count
   document.querySelector('#lex-mark-'+index).hidden=false
   b.classList.remove('ghost')
   const complete=count===pack.words.length
   feedback.textContent=(complete?'All terms recovered! ':'Correct. ')+pack.words[i].example
   const next=document.querySelector('[data-act="word-next"]')
   if(complete)next.textContent='Keep practicing →'
   next.focus()
 }else if(b.dataset.act==='word-next'){
   const n=pack.words.length
   let next=(index+1)%n
   if(wordProgress(pack.words)<n){
     while(current.lab?.[next])next=(next+1)%n
   }
   current.wordIndex=next
   save()
   document.querySelector('#word-challenge').innerHTML=wordChallenge(pack.words,next)
   document.querySelector('#lex-clue').focus()
 }else if(b.dataset.act==='phrase'||b.dataset.act==='use-word'){
   const draft=document.querySelector('#draft')
   draft.focus()
   const prefix=draft.selectionStart&&!/\s/.test(draft.value[draft.selectionStart-1])?' ':''
   const term=b.dataset.act==='phrase'?pack.collocations[i]:pack.words[i].word
   const suffix=/[\s.,?!]/.test(draft.value[draft.selectionEnd]||'')?'':' '
   draft.setRangeText(prefix+term+suffix,draft.selectionStart,draft.selectionEnd,'end')
   draft.dispatchEvent(new Event('input',{bubbles:true}))
 }
})

