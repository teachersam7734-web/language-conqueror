// Writing Companion · Longman reference text and original IELTS coaching.
// The dictionaries stay in a private worker. Only visible records cross to the UI.
;(()=>{
'use strict'
function lookupEngine(){
 const norm=x=>String(x||'').normalize('NFKD').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9%]+/g,' ').trim()
 const unique=a=>[...new Set(a)]
 let ideas,terms,links,related,entries,pairs,alternatives,gloss,pattern,labels,words,subjects,alias,byTerm,heads,syns,phrase,lib,meanings,linksTo
 function add(map,key,id){if(!key)return;if(!map.has(key))map.set(key,[]);const a=map.get(key);if(!a.includes(id))a.push(id)}
 const forms=s=>unique([s,...(s.includes(' ')?[]:s.split('/').map(x=>x.trim()))].map(norm))
 const bits=s=>unique(norm(s).split(' ').filter(x=>x.length>1&&!/^(to|an|the|of|for|that|in|is|it|with|on|how|you|something|somebody|when|who|are|be|make|can|more|and|i|want|say|what|do|this|a|very|thing|which|about)$/.test(x)))
 function options(w){
  const a=[w]
  if(/ies$/.test(w))a.push(w.slice(0,-3)+'y')
  if(/s$/.test(w))a.push(w.slice(0,-1))
  if(/es$/.test(w))a.push(w.slice(0,-2))
  if(/(ed|ing)$/.test(w)){const base=w.replace(/(ed|ing)$/,'');a.push(base,base+'e');if(/(.)\1$/.test(base))a.push(base.slice(0,-1))}
  const alt=({rose:'rise',risen:'rise',grew:'grow',grown:'grow',fell:'fall',fallen:'fall',made:'make',better:'improve',worse:'bad',went:'go',brought:'bring',caused:'cause',got:'get',took:'take',paid:'pay'})[w]
  if(alt)a.push(alt)
  return unique(a)
 }
 async function start({data,lib:bank}){
  let bytes
  if(typeof data==='string'){
   const raw=atob(data)
   bytes=new Uint8Array(raw.length)
   for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
  }else bytes=new Uint8Array(data)
  const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  const db=await new Response(stream).json()
  ;({ideas,terms,links,related,entries,pairs,alternatives}=db)
  lib=bank
  subjects=new Map;alias=new Map;byTerm=new Map;heads=new Map;syns=new Map;phrase=new Map
  ideas.forEach(([tag,num,title],i)=>{add(subjects,norm(tag),i);add(subjects,norm(title),i)})
  for(const name in links)for(const id of links[name])add(alias,norm(name),id)
  terms.forEach(([name,pos,id],i)=>{for(const x of forms(name))add(byTerm,x,i)})
  linksTo=new Map
  entries.forEach(([head,,def,sets,alts,notes,key,refs],i)=>{
   if(def||sets.length||alts.length||notes.length){add(heads,norm(head),i);add(heads,norm(key),i)}
   else for(const ref of refs||[])add(linksTo,norm(head),norm(ref))
  })
  alternatives.forEach(([name],i)=>{for(const x of forms(name))add(syns,x,i)})
  pairs.forEach(([name],i)=>{add(phrase,norm(name),i)})
  const tidy=x=>' '+norm(x)+' '
  gloss=ideas.map(([tag,,desc,ids])=>tidy(tag+' '+desc+' '+ids.map(id=>terms[id][0]).join(' ')))
  meanings=terms.map(([name,,i,rows])=>tidy(name+' '+rows.filter(z=>z[0]==='d').map(z=>z[1]).join(' ')))
  labels=ideas.map(([tag,,desc])=>tidy(tag+' '+desc))
  pattern=pairs.map(([name,,,g,,variants])=>tidy(name+' '+variants.join(' ')))
  words=unique([...heads.keys(),...subjects.keys(),...alias.keys(),...byTerm.keys()]).filter(x=>x.length>=2&&x.length<36)
  postMessage({ready:true,counts:[ideas.length,terms.length,pairs.length,alternatives.length]})
 }
 const touch=(hay,w)=>hay.includes(' '+w+' ')
 const matches=(hay,groups)=>groups.reduce((n,g)=>n+(g.some(w=>touch(hay,w))?1:0),0)
 const sortMatches=(rows,score,min=1)=>rows.map((row,i)=>[i,score(row,i)]).filter(x=>x[1]>=min).sort((a,b)=>b[1]-a[1]).map(x=>x[0])
 const at=(map,keys)=>unique(keys.flatMap(k=>map.get(k)||[]))
 function ideasFor(q,keys,groups){
  const lookup=q.startsWith('to ')?[...keys,q.slice(3)]:keys
  const exact=unique([...at(subjects,lookup),...at(byTerm,lookup).map(i=>terms[i][2]),...at(alias,lookup)])
  if(!groups.length||exact.length>=14)return exact
  // Prefer an actual sense label, then a definition that contains the learner's phrase.
  const strong=groups.length>1?sortMatches(meanings,s=>s.includes(' '+q+' ')?5:0).slice(0,12).map(i=>terms[i][2]):[]
  const rest=sortMatches(gloss,(s,i)=>{
   const hits=matches(s,groups)
   if(!hits||hits<Math.max(1,Math.ceil(groups.length*.65)))return 0
   return hits*7+matches(labels[i],groups)*6+(s.includes(' '+q+' ')?9:0)
  })
  const intent=[
   [/\b(less serious|less severe|less bad|not as bad|reduce the impact)\b/,['reduce','ease','alleviate','mitigate']],
   [/\b(go up|grow|rise|increase) (very )?(fast|quickly|rapidly|suddenly|sharply)\b/,['soar','rocket']],
   [/\b(go down|decrease|drop|fall) (very )?(fast|quickly|suddenly|rapidly|sharply)\b/,['plummet','plunge']],
   [/\b(do something about|tackle|deal with) (a |the )?(problem|situation|issue)\b/,['deal with','tackle']],
   [/\b(better|improve) (something|a situation)\b|make (something|a situation) better/,['improve']],
   [/\b(very important|really important|extremely important)\b/,['crucial','vital','essential']],
   [/\b(say sorry|express regret)\b/,['apologize','apologise']],
   [/\b(good (thing|point|side)|positive (result|effect))\b/,['advantage','benefit']],
   [/\b(bad (thing|point|side)|negative (result|effect))\b/,['disadvantage','drawback']]
  ].find(x=>x[0].test(q))?.[1]||[]
  const mapped=at(byTerm,intent).filter(i=>intent.includes(norm(terms[i][0]))).map(i=>terms[i][2])
  const precise=rest.filter(i=>labels[i].includes(' '+q+' '))
  const literal=rest.filter(i=>gloss[i].includes(' '+q.replace(/^to /,'')+' '))
  return unique(exact.concat(precise,strong,literal,mapped,rest.slice(0,100)))
 }
 function termCard(i){
  const [name,pos,id,rows]=terms[i],desc=ideas[id][2]
  const def=rows.find(x=>x[0]==='d')?.[1]||desc
  return {name,pos,def,id:'a'+i,examples:rows.filter(x=>x[0]==='e').map(x=>x[1]),extra:rows,src:'Activator'}
 }
 function collCard(i){
  const [name,pos,j,def,examples,variants,flags]=pairs[i]
  return {id:'p'+i,name,pos,def,examples,variants,flags,src:'Collocations',head:entries[j][0]}
 }
 function synCard(i){
  const [name,j,def,examples,flags]=alternatives[i]
  return {name,pos:entries[j][1],def,examples,flags,id:'s'+i,src:'Thesaurus',head:entries[j][0]}
 }
 function headCard(i){
  const [name,pos,def,groups,syn,notes]=entries[i]
  const examples=groups.flat().map(j=>pairs[j][4][0]).filter(Boolean)
  const partners=groups.flat().slice(0,4).map(j=>pairs[j][0])
  return {id:'h'+i,name,pos,def,examples:examples.slice(0,3),flags:partners,src:'Collocations',notes}
 }
 function wordCards(q,keys,ix,other=''){
  const topic=other==='rise'||other==='raise'||other==='increase'?'increase':''
  const exact=at(byTerm,keys).filter(i=>keys.includes(norm(terms[i][0]))||at(alias,keys).includes(terms[i][2]))
  const ordered=exact.map(i=>[i,(norm(terms[i][0])===q?4:0)+(topic&&norm(ideas[terms[i][2]][0])===topic?8:0)]).sort((a,b)=>b[1]-a[1])
  let cards=[...at(heads,keys).map(headCard),...ordered.map(([i])=>termCard(i)),...at(syns,keys).map(synCard),...at(phrase,keys).map(collCard)]
  if(!cards.length&&ix.length){const match=ideas[ix[0]][3].map(termCard).filter(x=>norm(x.name).includes(q));cards.push(...match)}
  if(!cards.length){
   const linked=at(heads,at(linksTo,keys))
   cards=linked.flatMap(i=>entries[i][4].map(synCard)).filter(c=>forms(c.name).includes(q))
  }
  return cards
 }
 function run({q:query,tool,sense,group,limit,other}){
  const q=norm(query).slice(0,140),tokens=bits(q),groups=tokens.slice(0,8).map(options),keys=options(q)
  if(!q)return {empty:true}
  const ix=ideasFor(q,keys,groups),direct=at(heads,keys),exactP=at(phrase,keys)
  let ids=direct.slice(),patterns=[],cards=[],senses=[],chosen=0,more=[],notes=[],also=[],roles=[],second=[]
  const relatedHeads=at(syns,keys).map(i=>alternatives[i][1])
  if(!direct.length||tokens.length>1){
   patterns=unique([...exactP,...(groups.length?sortMatches(pattern,(s,i)=>matches(s,groups)===groups.length?1+(s.includes(' '+q+' ')?8:0)+(touch(s,tokens[0])?1:0):0):[])])
   ids=unique([...direct,...patterns.map(i=>pairs[i][2]),...relatedHeads,...at(heads,at(linksTo,keys))])
   if(!ids.length&&groups.length>1){
    const prep=q.match(/^(.+?) (for|of|to|in|on|with|from|by|about|at) (.+)$/)
    const candidates=prep?options(prep[1]):[...groups].reverse().flat()
    const base=at(heads,candidates)
    if(base.length){
     const key=norm(entries[base[0]][0])
     ids=base.filter(i=>norm(entries[i][0])===key)
     if(prep)patterns=ids.flatMap(i=>entries[i][3].flat()).filter(i=>pattern[i].includes(' '+prep[2]+' '))
    }
   }
  }
  if(tool===0||tool===2&&!other){
   const concept=ix.map(i=>({title:ideas[i][2],tag:ideas[i][0].toLowerCase(),id:'i'+i}))
   const en=ids.map(i=>({title:entries[i][2]||entries[i][0],tag:entries[i][0]+' · '+entries[i][1],id:'e'+i}))
   const preferred=patterns.length&&!at(alias,keys).length
   senses=tool===0?(preferred?[...en,...concept]:[...concept,...en]):[...en.filter((v,j)=>entries[ids[j]][4].length),...concept,...en.filter((v,j)=>!entries[ids[j]][4].length)]
   // A learner may describe an action with an infinitive, e.g. "to say sorry".
   // Prefer the entry that actually teaches that expression over incidental mentions.
   if(tool===0&&q.startsWith('to ')){
    const lemma=q.slice(3)
    const primary=at(byTerm,[lemma]).find(i=>norm(terms[i][0])===lemma)
    if(primary!=null){
     const n=terms[primary][2],choice='i'+n
     senses=[{title:ideas[n][2],tag:ideas[n][0].toLowerCase(),id:choice},...senses.filter(s=>s.id!==choice)]
    }
   }
   const pick=senses.find(x=>x.id===sense)||senses[0]
   if(pick){
    chosen=pick.id
    const n=+chosen.slice(1)
    if(chosen[0]==='i'){
     const [sub,,,index]=ideas[n]
     cards=index.map(termCard)
     const rank=c=>(norm(c.name)===q.replace(/^to /,'')?30:0)+(forms(c.name).includes(q)?12:0)+(norm(c.def).includes(q)?7:0)
     cards.sort((x,y)=>rank(y)-rank(x))
     also=(related[sub]||[]).map(x=>x.toLowerCase()).slice(0,7)
    }else{
     const [head,,,clusters,alts,tips]=entries[n]
     const pointers=patterns.filter(i=>pairs[i][2]===n)
     cards=[...pointers.slice(0,4).map(collCard),headCard(n),...alts.map(synCard)]
     if(cards.length<3)cards.push(...clusters.flat().filter(i=>!pointers.includes(i)).map(collCard))
     notes=tips;also=unique([head,...alts.map(i=>alternatives[i][0])]).slice(0,6)
    }
   }
  }else if(tool===1){
   senses=ids.map(i=>({title:entries[i][2]||entries[i][0],tag:entries[i][0]+' · '+entries[i][1],id:'e'+i}))
   chosen=senses.find(x=>x.id===sense)?.id||senses[0]?.id
   if(chosen){
    const j=+chosen.slice(1),[head,,,clusters,syn,tips]=entries[j]
    const ix=clusters.flat(),ordered=unique([...patterns.filter(i=>pairs[i][2]===j),...ix])
    roles=unique(ix.map(i=>pairs[i][1]))
    cards=ordered.filter(i=>!group||pairs[i][1]===group).map(collCard)
    notes=tips
    also=unique([head,...syn.map(i=>alternatives[i][0])]).slice(0,6)
   }
   if(!cards.length&&!group&&ix.length){
    const patterns=ix.flatMap(i=>ideas[i][3]).map(termCard).filter(x=>x.extra.some(z=>z[0]==='p'&&touch(' '+norm(z[1])+' ',q)))
    for(const c of patterns)for(const [i,[t,name]] of c.extra.entries()){
     if(t!=='p'||!touch(' '+norm(name)+' ',q))continue
     const tail=c.extra.slice(i+1),end=tail.findIndex(x=>x[0]==='p')
     cards.push({name,pos:'Pattern',def:c.def,examples:tail.slice(0,end<0?undefined:end).filter(x=>x[0]==='e').map(x=>x[1]),src:'Activator',id:c.id+'-'+i})
    }
   }
  }else{
   cards=wordCards(q,keys,ix,norm(other))
   const q2=norm(other),o=options(q2)
   second=wordCards(q2,o,ideasFor(q2,o,bits(q2).map(options)),q)
   if(!second.length)more=words.filter(x=>x.startsWith(q2)).slice(0,5)
  }
  const bank=lib.filter(x=>touch(' '+norm(x[0])+' ',q)).map(([name,mode,pos,def,example])=>({name,pos:mode+' · '+pos,def,examples:[example],src:'IELTS library',id:'l'+name}))
  if(!cards.length&&!other){cards=bank;more=unique([...more,...ix.flatMap(i=>ideas[i][3].slice(0,2).map(j=>terms[j][0])),...at(heads,groups.flat()).map(j=>entries[j][0])]).slice(0,8)}
  if(!cards.length||other&&!second.length){
   const word=other&&!second.length?norm(other):q
   const near=words.filter(x=>x.startsWith(word.slice(0,Math.min(3,word.length)))).sort((a,b)=>Math.abs(a.length-word.length)-Math.abs(b.length-word.length))
   more=unique([...more,...near]).filter(x=>x!==word).slice(0,6)
  }
  return {cards:cards.slice(0,limit),total:cards.length,second:second.slice(0,limit),otherTotal:second.length,senses,chosen,roles,also,notes,more,bank:bank.slice(0,8)}
 }
 self.onmessage=async({data})=>{
  try{
   if(data.init){await start(data);return}
   if(data.type==='hints'){const q=norm(data.q);postMessage({hints:q?words.filter(x=>x.startsWith(q)&&q!==x).sort((a,b)=>a.length-b.length).slice(0,6):[],id:data.id});return}
   postMessage({result:run(data),id:data.id})
  }catch(e){postMessage({error:String(e),id:data.id})}
 }
}
let worker,ready,token=0
function startEngine(){
 if(ready)return ready
 ready=(async()=>{
  const embedded=document.querySelector('#word-data')
  let data=embedded?.textContent
  if(!data){
   const file=await fetch('./data/companion.bin')
   if(!file.ok)throw Error('Dictionary download failed')
   data=await file.arrayBuffer()
  }
  const url=URL.createObjectURL(new Blob(['('+lookupEngine.toString()+')()'],{type:'text/javascript'}))
  try{worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
  return new Promise((resolve,reject)=>{
   worker.onmessage=({data})=>data.ready?resolve(data.counts):reject(Error(data.error))
   worker.onerror=reject
   worker.postMessage({init:true,data,lib:window.IELTS_LIBRARY},typeof data==='string'?[]:[data])
  })
 })().catch(err=>{worker?.terminate();ready=null;throw err})
 return ready
}
const escape=s=>String(s??'').replace(/[<>"'&]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
const e=escape
const paths={
 book:'M12 7C10 4 5 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 3v14M6 9l2 .5M6 13l2 .5m8-4 2-.5m-2 4.5 2-.5',
 idea:'M9 18c0-5-5-5-4-10a7.1 7.1 0 0 1 14 0c1 5-4 5-4 10zM10 22h4M10 10l2 2 2-2m-2 2v6',
 build:'M9 8V5a3 3 0 0 1 6 0v5a3 3 0 0 1-3 3M5 10a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-1M15 20h4a3 3 0 0 0 3-3v-4a3 3 0 0 0-3-3',
 compare:'M3 7h17l-5-5m6 15H4l5 5M3 7l4 4m14 6-4-4',
 search:'M18 10a7.75 7.75 0 1 1-15.5 0A7.75 7.75 0 0 1 18 10zm-2 6 6 6',
 back:'M20 12H4l6-6m-6 6 6 6',go:'M4 12h16l-6-6m6 6-6 6',undo:'M9 6l-6 6 6 6M4 12h10q7 0 7 7',
 save:'M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5Z',
 close:'m6 6 12 12M6 18 18 6',orbit:'M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0M6 9C-8 22 17 13 21 7q2-4-5-1M5 2v4M3 4h4',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 pen:'M3 21l5-1L21 7l-4-4L4 16ZM14 6l4 4M4 16l4 4',
 pick:'M5 9V5h4m6 0h4v4M5 15v4h4m6 0h4v-4M9 12h6',
 check:'m4 13 5 5L21 6',arrow:'M6 18 18 6M7 6h11v11'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const b=(action,text,cls='',attrs='')=>`<button type="button" class="${cls}" data-c="${e(action)}" ${attrs}>${text}</button>`
const names=['Find an idea','Build a phrase','Compare words']
const themes=[
 ['Change over time','Report',[
 ['increase','Use with quantities that become larger.','The number of journeys increased by 15%.'],
 ['rise','The subject itself goes up. Use rise without a direct object.','Bus fares rose from £2 to £3.'],
 ['raise','A person or organisation makes something higher. Give it an object.','The council raised bus fares.']]],
 ['Traffic policy','Essay',[
 ['address congestion','Describe action without promising a result.','The city needs a plan to address congestion.'],
 ['ease congestion','Say that the problem becomes less severe.','More frequent trains could ease congestion.'],
 ['eliminate congestion','Claim a complete solution only with strong evidence.','A small parking fee is unlikely to eliminate congestion.']]],
 ['Evidence and causation','Essay',[
 ['is associated with','Report a link when the cause is uncertain.','A long commute is associated with lower job satisfaction.'],
 ['contributes to','Identify one factor among several.','Heavy traffic contributes to air pollution.'],
 ['causes','Make a direct causal claim when the evidence supports it.','Burning coal causes air pollution.']]],
 ['A change of date','Letter',[
 ['move the meeting','A direct choice for a familiar reader.','Could we move the meeting to Friday?'],
 ['reschedule the meeting','A neutral professional choice.','Would it be possible to reschedule the meeting?'],
 ['postpone the meeting','Use only if you mean a later date.','I would be grateful if we could postpone the meeting until June.']]],
 ['How big was the change?','Report',[
 ['rose to','Give the final level.','The proportion rose to 30%.'],
 ['rose by','Give the size of the change.','The share rose by 10 percentage points, from 20% to 30%.'],
 ['rose from','State the starting level and usually the end point too.','The proportion rose from 20% to 30%, a relative increase of 50%.']]],
 ['A change in direction','Report',[
 ['fell slightly','Choose for a small decline.','The figure fell slightly to 48%.'],
 ['declined steadily','Use only if intermediate values support a steady trend.','Annual sales declined steadily over the five years.'],
 ['plummeted','Reserve for a steep, rapid fall.','Passenger numbers plummeted in April.']]],
 ['How strong is the evidence?','Essay',[
 ['suggests','A cautious reading of incomplete evidence.','The survey suggests that fares matter to commuters.'],
 ['indicates','Points towards a particular conclusion.','The waiting list indicates strong demand.'],
 ['demonstrates','Use for a clearly supported claim.','The trial demonstrates that the route is feasible.']]],
 ['Requests and tone','Letter',[
 ['Could you','A clear request for most readers.','Could you send me the revised timetable?'],
 ['Would you mind','Follow with an -ing form.','Would you mind sending me the timetable?'],
 ['I would be grateful if','A formal request to a less familiar reader.','I would be grateful if you could confirm the date.']]],
 ['How important?','Essay',[
 ['important','A general statement of significance.','Public parks are important for children.'],
 ['essential','Use if the goal depends on it.','Clean water is essential for public health.'],
 ['decisive','Use for a factor that determines the outcome.','Cost was the decisive factor in the vote.']]],
 ['Word partners','Essay',[
 ['access to','Name what a person can obtain or use.','Many communities lack access to healthcare.'],
 ['demand for','Name the service or product people want.','Demand for housing has risen.'],
 ['investment in','Name the area that receives funding.','Investment in public transport has increased.']]],
 ['Comparing amounts','Report',[
 ['twice as many','Follow with a plural count noun.','Twice as many students travelled by bus as by car.'],
 ['twice as much','Use with an uncountable quantity.','Homes used twice as much water as offices.'],
 ['twice the proportion','Compare shares with the same basis.','The proportion in 2020 was twice the proportion in 2010.']]],
 ['Apologies','Letter',[
 ['I am sorry about','Follow with a noun phrase.','I am sorry about the delay.'],
 ['I apologise for','A direct formal apology followed by a noun or an -ing form.','I apologise for missing the appointment.'],
 ['I regret that','Express regret and follow with a complete clause.','I regret that I will be unable to attend.']]]
]
const contrasts=[
 ['rise','raise','Prices rise. A company raises prices. Use raise with the thing that changes and rise when that thing is the subject.'],
 ['affect','effect','Use affect as a verb for influence and effect as a noun for a result. Noise affects sleep. Noise has an effect on sleep.'],
 ['economic','economical','Economic describes the economy or trade. Economical describes something that uses little money or few resources.'],
 ['less','fewer','Use fewer with countable items and less with amounts. Fewer cars can mean less congestion.'],
 ['number','amount','Use the number of commuters and the amount of time. Check whether the noun can be counted.'],
 ['cause','contribute','Cause states a direct relationship. Contribute to allows for other causes.'],
 ['contribute to','cause','Contribute to identifies one factor. Cause makes a stronger causal claim.'],
 ['ease','eliminate','Easing a problem reduces its severity. Eliminating it means the problem disappears.'],
 ['address','ease','A policy can address a problem without improving it. Ease implies that its severity falls.'],
 ['important','essential','Important means significant. Essential makes a stronger claim that something cannot be done without it.'],
 ['increase','rise','Both work in “Prices rose” or “Prices increased”. Only increase can also take a direct object in “The company increased prices”.'],
 ['despite','although','Despite takes a noun or an -ing form. Although introduces a clause with a subject and verb.'],
 ['percent','percentage points','Moving from 20% to 30% is a gain of 10 percentage points, or a 50% relative increase.'],
 ['advise','advice','Advise is a verb and advice is an uncountable noun. A tutor can advise you or give you advice.'],
 ['ensure','assure','Ensure focuses on an outcome. Assure usually addresses a person who needs reassurance.'],
 ['historic','historical','Historic signals lasting importance. Historical describes a connection with the past.'],
 ['opportunity','possibility','An opportunity is a chance to act. A possibility is something that could happen.'],
 ['significant','substantial','Substantial describes a large amount. Significant can also refer to importance or statistical evidence.'],
 ['complain','complaint','Use complain about a problem or make a complaint about it. One is a verb and the other a noun.']
]
function contrast(q,o){
 const terms=[q,o].map(w=>w.trim().toLowerCase().replace(/ congestion$/,''))
 const found=contrasts.find(([a,b])=>terms.includes(a)&&terms.includes(b))
 return found?`<div class="wc-difference"><div class="wc-meta">IELTS focus &nbsp; / &nbsp; Key difference</div><p>${e(found[2])}</p></div>`:''
}
const editors={report:'Academic report',letter:'General Training letter',essay:'Task 2 essay'}
const demos={report:['The proportion of commuters travelling by rail went up between 2010 and 2020.','went up'],letter:['Could we change the date of the meeting?','change the date of the meeting'],essay:['A reliable bus service could reduce congestion in the city centre.','reduce congestion']}
const lenses={report:[0,4,5,10],letter:[3,7,11],essay:[1,2,6,8,9]}
const prompts=[
 ['to increase quickly','make a problem less serious','something that causes difficulties','to say sorry','very important','an advantage'],
 ['congestion','increase','evidence','research','demand','access'],
 ['increase','important','problem','help','change','reduce']
]
function art(){
 const rows=Array.from({length:36},(_,i)=>{
  const t=i/35
  return `<path d="M-25 ${139-t*48} C 128 ${12+t*192}, 178 ${-22+t*228}, 306 ${82+t*13} S 465 ${210-t*198}, 640 ${45+t*60}"/>`
 }).join('')
 return `<svg class="wc-waves" aria-hidden="true" viewBox="0 0 610 214" preserveAspectRatio="none"><defs><linearGradient id="wc-flow"><stop stop-color="#557cfb"/><stop offset=".31" stop-color="#31dcd8"/><stop offset=".55" stop-color="#ac69fb"/><stop offset=".8" stop-color="#ff9875"/><stop offset="1" stop-color="#ff719f"/></linearGradient></defs><g stroke="url(#wc-flow)" fill="none" stroke-width="1.4">${rows}</g></svg>`
}
window.openWritingCompanion=function runCompanion({field,context,quiet,space,state,save,tone,task,onClose}){
 if(state.clock||document.querySelector('#lc-word'))return
 const dlg=document.createElement('dialog')
 dlg.id='lc-word';dlg.setAttribute('aria-label','Writing Companion')
 const $=s=>dlg.querySelector(s),all=s=>[...dlg.querySelectorAll(s)]
 let lens=editors[context]?context:'essay'
 if(!field)lens=state.wordLens||'essay'
 const notebook=()=> 'companion:'+lens
 const draft=()=>field?field.value:state.drafts[notebook()]??demos[lens][0]
 const initial=draft()
 const isDemo=!field&&state.drafts[notebook()]==null
 const demoAt=initial.indexOf(demos[lens][1])
 let start=field?field.selectionStart:isDemo?demoAt:initial.length
 let end=field?field.selectionEnd:isDemo?start+demos[lens][1].length:start
 let query=initial.slice(start,end).trim().slice(0,120),tool=0,sense='',group='',limit=3,other='',view='lookup'
 let latest,sequence=0,seqHints=0,scene,delay,done=false,spinning=false,edit=null,practice=0,fold=0
 let loaded=false,results=[],back=[],undo=[],height=0
 state.wordShelf??=[]
 const isSmall=()=>matchMedia('(max-width:820px)').matches
 const shelf=()=>state.wordShelf
 const chips=(arr,action='ask')=>arr.map(x=>b(action+':'+x,e(x),'wc-chip')).join('')
 const groupText=()=>field?(task||editors[lens]):'Try the example or write your own sentence. Your notes stay on this device.'
 dlg.innerHTML=`<canvas aria-hidden="true" class="wc-space"></canvas><div class="wc-glow"></div>
 <div class="wc-shell">
 <div class="wc-mast">
  <div class="wc-title"><span class="wc-mark">${icon('book')}</span><div><div class="wc-meta">IELTS Writing &nbsp; / &nbsp; Longman</div><h1>Writing <em>Companion</em></h1></div></div>
  <div class="wc-signal">${art()}<i>✦</i><i>✦</i><div id="wc-orbit"></div></div>
  <div class="wc-act">${b('shelf',icon('save')+'<span>Saved</span> <b id="wc-saved"></b>','wc-ghost','aria-label="Saved words and recall"')+b('theme','','wc-ghost')+b('exit',icon('close'),'wc-x','aria-label="Close writing companion"')}</div>
 </div>
 <div class="wc-layout">
 <section class="wc-pad">
  <div class="wc-padbar"><div class="wc-row">${icon('pen')} <strong>${field?'Your draft':'Notebook'}</strong></div>
   ${field?`<span class="wc-tag">${e(editors[lens])}</span>`:`<select id="wc-lens" aria-label="Notebook task">${Object.entries(editors).map(([v,t])=>`<option value="${v}" ${lens===v?'selected':''}>${t}</option>`).join('')}</select>`}</div>
  <div class="wc-copy">${field?`<details><summary>Writing prompt</summary><p>${e(groupText())}</p></details>`:'<p>'+e(groupText())+'</p>'}
   <textarea id="wc-text" spellcheck="true" aria-label="Editable sentence or draft" rows="5" placeholder="Write a sentence, then select what you want to improve."></textarea>
   <div class="wc-row wc-edits">${b('selection',icon('pick')+'Look up selection','wc-link')+b('undo',icon('undo')+'Undo','wc-link','disabled')}<small id="wc-count"></small></div>
  </div>
  <div id="wc-preview"></div>
  <div id="wc-coach"></div>
  <div class="wc-base">${b('practice','Writing desk '+icon('arrow'),'wc-link')+b('library','540 expressions '+icon('arrow'),'wc-link')}</div>
 </section>
 <div class="wc-rail" role="separator" aria-label="Resize notebook" aria-orientation="vertical" aria-valuemin="30" aria-valuemax="54" aria-valuenow="39" tabindex="0"><i></i></div>
 <section class="wc-lookup">
  <div class="wc-top">
   <div class="wc-tools" role="group" aria-label="Dictionary tools">${names.map((name,i)=>b('tab:'+i,icon(['idea','build','compare'][i])+'<span>'+name+'</span>')).join('')}</div>
   <form class="wc-search" autocomplete="off">
    <div class="wc-searchbox">${icon('search')}<input id="wc-q" type="search" maxlength="120" aria-label="Idea or keyword" autofocus autocomplete="off"><span class="wc-vs">vs</span><input id="wc-other" type="search" maxlength="80" aria-label="Second word to compare" placeholder="Second word (optional)">
    <button class="wc-submit" type="submit" aria-label="Search">${icon('go')}</button></div>
    <div id="wc-hints" hidden></div></form>
    <div id="wc-starters"></div>
  </div>
  <div id="wc-results" tabindex="-1"></div>
  <div class="wc-credit"><span id="wc-data">Opening the dictionaries…</span>${b('sources','Sources','wc-link')}</div>
 </section>
 </div></div>
 <div id="wc-live" role="status" aria-live="polite"></div>`
 document.body.append(dlg)
 const text=$('#wc-text'),input=$('#wc-q'),second=$('#wc-other'),panel=$('#wc-results')
 text.value=initial;text.setSelectionRange(start,end)
 if(field)text.scrollTop=field.scrollTop
 dlg.showModal()
 function paint(){
  scene?.();scene=null
  dlg.classList.toggle('space',!!space);dlg.classList.toggle('still',!!quiet)
  const theme=$('[data-c=theme]')
  theme.innerHTML=icon(space?'sun':'orbit')+'<span>'+(space?'Daylight':'Space')+'</span>'
  theme.setAttribute('aria-label','Switch to '+(space?'Daylight':'Space'))
  if(space)scene=window.writingOrbits($('.wc-space'),quiet,null)
 }
 paint()
 function notice(s){
  clearTimeout(delay)
  $('#wc-live').textContent=s
  delay=setTimeout(()=>{$('#wc-live').textContent=''},2600)
 }
 function remember(){
  if(view!=='lookup'||!latest)return
  back.push({query,tool,sense,group,limit,other,scroll:panel.scrollTop})
  if(back.length>35)back.shift()
 }
 function write(){
  if(field){
   field.value=text.value
   field.setSelectionRange(text.selectionStart,text.selectionEnd)
   field.dispatchEvent(new Event('input',{bubbles:true}))
  }else{state.drafts[notebook()]=text.value;save()}
 }
 function selected(){
  start=text.selectionStart;end=text.selectionEnd
  const n=text.value.trim().split(/\s+/).filter(Boolean).length
  $('#wc-count').textContent=n+(n===1?' word':' words')
  $('[data-c=undo]').disabled=!undo.length
  $('[data-c=selection]').disabled=!text.value.slice(start,end).trim()
 }
 function sentence(from,to){
  const before=text.value.slice(0,from),after=text.value.slice(to)
  return [before.split(/(?<=[.!?])\s+|\n/).pop().slice(-125),after.split(/(?<=[.!?])\s+|\n/)[0].slice(0,125)]
 }
 function orbit(items){
  const words=[...new Set(items.filter(w=>w&&w.length<=18&&!w.includes('/')))].slice(0,3)
  $('#wc-orbit').innerHTML=words.map((w,i)=>b('ask:'+w,e(w),'wc-orbit-word point'+i,'title="Look up '+e(w)+'"')).join('')
 }
 function preview(){
  const target=$('#wc-preview')
  if(!edit){
   target.innerHTML=`<div class="wc-target">${icon('pick')}<span>${end>start?'Replace <b>'+e(text.value.slice(start,end).slice(0,78))+'</b>':'Place the cursor or select text for a preview.'}</span></div>`
   return
  }
  const [a,z]=sentence(start,end)
  const old=text.value.slice(start,end)
  target.innerHTML=`<div class="wc-try"><div class="wc-row"><b>Sentence preview</b>${b('cancel',icon('close'),'wc-link','aria-label="Cancel preview"')}</div>
   <p class="wc-context">${e(a)}${old?'<del>'+e(old)+'</del> ':''}<mark></mark>${e(z)}</p>
   ${edit.options.length>1?'<div class="wc-variants">'+chips(edit.options,'variant')+'</div>':''}
   <div class="wc-row"><input id="wc-replace" aria-label="Edit replacement" value="${e(edit.value)}">${b('apply',old?'Replace':'Insert','wc-main')}</div>
   <small>Adjust the form to fit the sentence before applying.</small></div>`
  updatePreview()
 }
 function updatePreview(){
  const v=edit.value.trim()
  const lead=/[\p{L}\d]/u.test(text.value[start-1]||'')&&/^[\p{L}\d]/u.test(v)
  const tail=/[\p{L}\d]/u.test(text.value[end]||'')&&/[\p{L}\d]$/u.test(v)
  edit.final=(lead?' ':'')+v+(tail?' ':'')
  $('.wc-context mark').textContent=edit.final
  $('[data-c=apply]').disabled=!v
 }
 function tryWord(name){
  selected()
  const original=text.value.slice(start,end)
  if(/^\p{Lu}/u.test(original)&&/^\p{Ll}/u.test(name))name=name[0].toUpperCase()+name.slice(1)
  const slashPattern=/\b[\p{L}-]+(?:\/[\p{L}-]+)+\b/u
  const match=slashPattern.exec(name)
  const canSplit=match&&name.indexOf('/',match.index+match[0].length)<0&&(!match.index||match[0].length===name.length-match.index)
  let options=canSplit?match[0].split('/').map(w=>name.replace(match[0],w)):[name]
  if(match&&match.index===0&&/^[A-Z]/.test(name))options=options.map(x=>x[0].toUpperCase()+x.slice(1))
  const value=options.length>1?options[0]:name
  edit={value,options};preview()
  $('#wc-preview').scrollIntoView({block:'nearest',behavior:quiet?'instant':'smooth'})
  $('#wc-replace').focus({preventScroll:true})
 }
 function apply(){
  if(!edit?.final?.trim())return
  if(/\b(sb|sth|etc)\b|\//i.test(edit.final)&&edit.checked!==edit.final){
   edit.checked=edit.final;notice('Adapt the dictionary pattern, or press again to keep it as written.')
   $('#wc-replace').focus();return
  }
  const before=text.value
  undo.push({before,start,end,scroll:text.scrollTop})
  if(undo.length>30)undo.shift()
  text.setRangeText(edit.final,start,end,'select')
  undo.at(-1).after=text.value
  edit=null;selected();write();preview();tone(1)
  if(isSmall())$('.wc-pad').scrollTop=0
  notice('Applied to '+(field?'your draft':'the notebook')+'. Undo is available.')
 }
 function restore(){
  const prev=undo.at(-1)
  if(!prev)return
  if(text.value!==prev.after){notice('The text changed. Use the editor’s undo shortcut for newer typing first.');return}
  undo.pop();text.value=prev.before;text.setSelectionRange(prev.start,prev.end);text.scrollTop=prev.scroll
  edit=null;selected();write();preview();notice('Edit undone.')
 }
 function coach(){
  const indices=lenses[lens],index=indices[fold%indices.length],item=themes[index]
  $('#wc-coach').innerHTML=`<div class="wc-coachtop"><div class="wc-meta">IELTS focus &nbsp; ${fold%indices.length+1} / ${indices.length}</div>${b('nextfocus','Next '+icon('go'),'wc-link')}</div><h3>${e(item[0])}</h3>
   <div class="wc-focuses">${item[2].map(([name,note,eg],i)=>`<details ${i===0?'open':''}><summary>${e(name)}</summary><p>${e(note)}</p><q>${e(eg)}</q>
   <div class="wc-row">${b('try:'+name,'Preview','wc-link')+b('ask:'+name,'Look up '+icon('arrow'),'wc-link')}</div></details>`).join('')}</div>`
 }
 function updateTools(){
  all('.wc-tools button').forEach((el,i)=>el.setAttribute('aria-pressed',String(tool===i&&view==='lookup')))
  $('[data-c=shelf]').setAttribute('aria-pressed',String(view==='saved'||view==='recall'))
  $('#wc-saved').textContent=shelf().length
  input.placeholder=['Describe an idea or enter a word…','Enter a keyword or phrase…','First word or phrase'][tool]
  seqHints=++token
  input.value=query;second.value=other
  if(view!=='lookup')orbit([])
  $('.wc-search').classList.toggle('wc-two',tool===2)
  $('#wc-starters').innerHTML='<span>Try</span>'+chips(prompts[tool].slice(0,4))
  $('#wc-hints').hidden=true
 }
 function request(){
  if(!loaded||view!=='lookup')return
  sequence=++token
  worker.postMessage({id:sequence,q:query,tool,other:tool===2?other:'',group,sense,limit})
 }
 function ask(value,comparison='',keep=false){
  if(!keep)remember()
  query=value.trim().slice(0,120);other=comparison.trim().slice(0,80)
  if(tool===2&&!other&&/\s+(?:vs\.?|versus)\s+/i.test(query))[query,other]=query.split(/\s+(?:vs\.?|versus)\s+/i,2)
  view='lookup';sense=group='';limit=3;height=0;updateTools()
  if(!query){sequence=++token;latest=null;welcome();return}
  panel.setAttribute('aria-busy','true');request()
 }
 function changeTool(n){
  remember()
  tool=n
  if(tool!==2)other=''
  ask(input.value,other,true)
  input.focus({preventScroll:true})
 }
 function colouring(s,key){
  const label=String(s||''),i=label.toLowerCase().indexOf(key?.toLowerCase()||'')
  if(i>=0&&(/[a-z]/i.test(label[i-1]||'')||/[a-z]/i.test(label[i+(key?.length||0)]||'')))return e(label)
  return !key||i<0?e(label):e(label.slice(0,i))+'<mark>'+e(label.slice(i,i+key.length))+'</mark>'+e(label.slice(i+key.length))
 }
 function entry(c,i){
  const saved=shelf().some(x=>x.id===c.id)
  const text=c.name,head=c.head||text,example=c.examples?.[0]
  const fragments=c.extra?.filter(x=>x[0]!=='d'||x[1]!==c.def)??[]
  const more=fragments.length>1||c.examples?.length>1||c.notes?.length
  const warning=/\b(slang|offensive|spoken|informal|old-fashioned)\b/i.test([c.pos,...c.flags||[]].join(' '))
  return `<article class="wc-card">
   <div class="wc-row wc-cardhead"><div><div class="wc-meta">${e(c.src)}${c.pos?' &nbsp; / &nbsp; '+e(c.pos):''}</div><h3>${colouring(text,c.src==='Collocations'?c.head:null)}</h3></div>
    ${b('save:'+i,icon('save'),'wc-star','aria-label="'+(saved?'Unsave ':'Save ')+e(text)+'" aria-pressed="'+saved+'"')}</div>
   ${c.def?'<p>'+e(c.def)+'</p>':''}
   ${c.variants?.length?'<div class="wc-usage">'+e(c.variants.join(' · '))+'</div>':''}
   ${c.flags?.length?'<div class="wc-usage">'+e(c.flags.join(' · '))+'</div>':''}
   ${warning?'<p class="wc-caution">Check the register. This may sound out of place in an academic response.</p>':''}
   ${example?'<blockquote>'+colouring(example,text.split('/')[0])+'</blockquote>':''}
   ${more?`<details class="wc-examples"><summary>Usage &amp; examples</summary>${fragments.length?fragments.map(([kind,v])=>`<div class="wc-line-${kind}">${e(v)}</div>`).join(''):[...c.examples.slice(1),...(c.notes||[])].map(v=>'<p>'+e(v)+'</p>').join('')}</details>`:''}
   <div class="wc-actions">${b('preview:'+i,'Preview '+icon('go'),'wc-small')+b('find:'+i,icon('build')+' Phrases','wc-link')+b('contrast:'+i,icon('compare')+' Compare','wc-link')}</div>
  </article>`
 }
 function card(c){const n=results.push(c)-1;return entry(c,n)}
 function welcome(){
  orbit(prompts[tool])
  panel.innerHTML=`<div class="wc-intro"><div class="wc-meta">${['01 · Meaning','02 · Collocations','03 · Word choice'][tool]}</div><h2>${['What do you want to say?','What goes with your word?','Which word fits best?'][tool]}</h2><p>${['Start with a description, then choose the meaning closest to yours.','Explore verbs, adjectives and other natural partners for a keyword.','Look up one word for alternatives or enter two for a side-by-side comparison.'][tool]}</p>
    <div class="wc-map">${art()}${prompts[tool].slice(0,4).map((w,i)=>b('ask:'+w,e(w),'wc-node node'+i)).join('')}<span>${icon(['idea','build','compare'][tool])}</span></div></div>`
  panel.scrollTop=0;panel.removeAttribute('aria-busy')
 }
 function renderResults(data){
  if(view!=='lookup')return
  latest=data;results=[];panel.removeAttribute('aria-busy')
  if(data.empty){welcome();return}
  const {senses,chosen,cards,second:pair,roles,also,notes,bank,more,total,otherTotal}=data
  sense=chosen||''
  const side=tool===2&&!!other
  const pick=senses.find(x=>x.id===chosen)
  const options=senses.map(x=>`<option value="${e(x.id)}" ${chosen===x.id?'selected':''}>${e(x.tag)} · ${e(x.title)}</option>`).join('')
  const blank=word=>`<div class="wc-empty"><strong>No close match for “${e(word)}”</strong><p>Try a shorter keyword or one of the suggestions below.</p></div>`
  panel.innerHTML=`<div class="wc-summary"><div class="wc-row">
   ${back.length?b('back',icon('back'),'wc-link','aria-label="Previous results"'):''}<div class="wc-meta" role="status">${side?'Word comparison':total+' '+(total===1?'match':'matches')+(senses.length>1?' &nbsp; / &nbsp; '+senses.length+' meanings':'')}</div></div>
   ${pick?`<label class="wc-sense"><span>Meaning</span><select id="wc-sense" aria-label="Choose a meaning">${options}</select></label>`:''}
   ${roles.length?`<div class="wc-filters">${['',...roles].map(x=>b('role:'+x,e(x||'All partners'),'wc-chip','aria-pressed="'+(x===group)+'"')).join('')}</div>`:''}
   ${notes.length?`<details class="wc-notes"><summary>Usage notes</summary>${notes.map(v=>'<p>'+e(v)+'</p>').join('')}</details>`:''}</div>
   ${side?contrast(query,other):''}
   ${side?`<div class="wc-pair">${[[query,cards],[other,pair]].map(([k,arr])=>`<section><h2>${e(k)}</h2>${arr.length?arr.map(card).join(''):blank(k)}</section>`).join('')}</div>`:`<div class="wc-cards">${cards.length?cards.map(card).join(''):blank(query)}</div>`}
   ${more.length?`<div class="wc-more">${chips(more,side&&!pair.length?'second':'ask')}</div>`:''}
   ${limit<Math.max(total,otherTotal)?b('more','Show more results','wc-wide'):''}
   ${also.length?`<div class="wc-more"><small>Explore</small>${chips(also)}</div>`:''}
   ${bank.length&&cards[0]?.src!=='IELTS library'?`<details class="wc-bank"><summary>From the IELTS library · ${bank.length}</summary>${bank.map(card).join('')}</details>`:''}`
  const partners=cards.flatMap(c=>c.head?c.name.replace(c.head,'').trim().split('/'):[c.name])
  orbit(side?[query,other]:[...partners, ...also,query])
  panel.scrollTop=height;height=0
 }
 function saveCard(i,button){
  const c=results[i],j=shelf().findIndex(r=>r.id===c.id)
  if(j<0){
   const {id,name,def,pos,src,examples,head,variants,flags}=c
   shelf().unshift({id,name,def,pos,src,examples:examples.slice(0,2),head,variants,flags})
  }else shelf().splice(j,1)
  save()
  $('#wc-saved').textContent=shelf().length
  button.setAttribute('aria-pressed',String(j<0))
  button.setAttribute('aria-label',(j<0?'Unsave ':'Save ')+c.name)
  if(view==='saved')savedView()
  notice(j<0?'Saved for recall.':'Removed from saved words.')
 }
 function savedView(){
  view='saved';updateTools();results=[]
  panel.innerHTML=`<div class="wc-row wc-section"><h2>Saved words</h2>${shelf().length?b('recall','Practise recall','wc-main'):''}${b('resume','Back','wc-link')}</div>
  ${shelf().length?shelf().map(card).join(''):'<p class="wc-empty">Use the bookmark beside a word to save it here for practice.</p>'}`
  panel.scrollTop=0
 }
 function recallView(){
  view='recall';updateTools()
  const c=shelf()[practice%shelf().length]
  const sample=c.examples.find(x=>x.toLowerCase().includes(c.name.toLowerCase())),i=sample?.toLowerCase().indexOf(c.name.toLowerCase())
  panel.innerHTML=`<div class="wc-row wc-section"><h2>Recall</h2>${b('saved','Back to saved','wc-link')}</div>
  <div class="wc-card"><div class="wc-meta">${practice%shelf().length+1} of ${shelf().length} &nbsp; / &nbsp; ${e(c.pos)}</div>
  <h3>${sample?'Fill the gap':'Which expression did you save?'}</h3>
  <blockquote>${sample?e(sample.slice(0,i))+' ______ '+e(sample.slice(i+c.name.length)):e(c.def||c.examples[0]||c.head||'Recall the wording from your notebook.')}</blockquote>
  <input id="wc-recall" placeholder="Your answer" aria-label="Your recall answer">
  <div class="wc-actions">${b('reveal','Check answer','wc-main')+b('next','Next word '+icon('go'),'wc-link')}</div>
  <div role="status" id="wc-answer"></div></div>`
  panel.scrollTop=0
 }
 function resume(){
  view='lookup';updateTools();if(latest)renderResults(latest);else if(query)request();else welcome()
 }
 let hintInput
 function hints(el){
  const q=el.value.trim()
  hintInput=el;seqHints=++token
  $('#wc-hints').hidden=true
  if(q.length>1&&loaded)worker.postMessage({id:seqHints,type:'hints',q})
 }
 function search(){
  if(!input.value.trim()&&second.value.trim()&&tool===2){ask(second.value);return}
  ask(input.value,second.value)
  if(isSmall())$('.wc-lookup').scrollIntoView({block:'start'})
 }
 function showSource(){
  view='sources';updateTools()
  panel.innerHTML=`<div class="wc-row wc-section"><h2>Reference texts</h2>${b('resume','Back','wc-link')}</div>
   <div class="wc-card"><h3>Longman Language Activator</h3><p>Browse 6,612 meanings and 29,664 word and expression records. The numbered meanings help distinguish uses of the same word. In patterns, “sb” means somebody and “sth” means something.</p>
   <h3>Longman Collocations Dictionary and Thesaurus</h3><p>Explore 62,201 populated collocations and 6,422 thesaurus alternatives. A slash usually separates options. Choose one form and adapt it before inserting the phrase.</p>
   <p>Dictionary entries and examples come from the supplied Longman editions. Counts include repeated forms under different senses. IELTS focus cards and course exercises are original teaching material.</p>
   <p>Search uses local keyword and sense matching. Check that the meaning and register fit your sentence. Your draft stays on your device.</p></div>`
  panel.scrollTop=0
 }
 function close(target=''){
  if(done)return
  done=true;clearTimeout(delay);scene?.()
  if(worker)worker.onmessage=null
  dlg.close();dlg.remove()
  onClose(target)
 }
 dlg.addEventListener('cancel',ev=>{ev.preventDefault();close()})
 dlg.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'&&!$('#wc-hints').hidden){ev.preventDefault();$('#wc-hints').hidden=true}
  if((ev.ctrlKey||ev.metaKey)&&ev.key==='Enter'&&edit){ev.preventDefault();apply()}
  if(ev.key==='Enter'&&ev.target.id==='wc-replace'){ev.preventDefault();apply()}
  if(ev.key==='Enter'&&ev.target.id==='wc-recall'){ev.preventDefault();$('[data-c=reveal]').click()}
  if(ev.key==='ArrowDown'&&(ev.target===input||ev.target===second)&&!$('#wc-hints').hidden){ev.preventDefault();$('#wc-hints button')?.focus()}
  if(ev.key==='Enter'&&ev.altKey&&ev.target===text){ev.preventDefault();$('[data-c=selection]').click()}
 })
 $('.wc-search').addEventListener('submit',ev=>{ev.preventDefault();search();tone('word')})
 input.oninput=second.oninput=ev=>hints(ev.target)
 text.oninput=()=>{edit=null;selected();write();preview()}
 text.onselect=text.onkeyup=text.onpointerup=()=>{selected();if(!edit)preview()}
 dlg.addEventListener('input',ev=>{if(ev.target.id==='wc-replace'){edit.value=ev.target.value;updatePreview()}})
 dlg.addEventListener('change',ev=>{
  if(ev.target.id==='wc-sense'){remember();sense=ev.target.value;group='';limit=3;request()}
  if(ev.target.id==='wc-lens'){
   lens=state.wordLens=ev.target.value;save();text.value=draft()
   const i=state.drafts[notebook()]==null?text.value.indexOf(demos[lens][1]):-1
   if(i>=0)text.setSelectionRange(i,i+demos[lens][1].length)
   fold=0;edit=null;undo=[];selected();preview();coach()
   ask(text.value.slice(start,end))
  }
 })
 dlg.addEventListener('pointerdown',ev=>{if(!ev.target.closest('.wc-search'))$('#wc-hints').hidden=true})
 dlg.addEventListener('click',ev=>{
  const button=ev.target.closest('[data-c]')
  if(!button)return
  const [a,...rest]=button.dataset.c.split(':'),v=rest.join(':'),c=results[+v]
  if(a==='theme')tone('theme',!space)
  else if(a!=='apply')tone(({tab:'page',second:'word',ask:'word',hint:'word',save:button.getAttribute('aria-pressed')==='true'?'off':'save',try:'write',variant:'write',contrast:'word',reveal:'correct',next:'page',shelf:'open',exit:'close',undo:'off'})[a]||'tap')
  switch(a){
   case 'tab':changeTool(+v);break
   case 'ask':ask(v);break
   case 'hint':hintInput.value=v;search();break
   case 'second':ask(query,v);break
   case 'role':remember();height=0;group=v;limit=3;request();break
   case 'theme':space=state.space=!space;save();paint();break
   case 'exit':case 'practice':case 'library':close(a);break
   case 'cancel':edit=null;preview();if(isSmall())$('.wc-pad').scrollTop=0;break
   case 'apply':apply();break
   case 'try':tryWord(v);break
   case 'variant':edit.value=v;$('#wc-replace').value=v;updatePreview();break
   case 'preview':tryWord(c.name);break
   case 'undo':restore();break
   case 'selection':selected();ask(text.value.slice(start,end));if(isSmall())$('.wc-lookup').scrollIntoView({block:'start'});break
   case 'nextfocus':fold++;coach();break
   case 'contrast':{
    const name=c.name.split('/')[0]
    const alternative=c.head||query
    remember();tool=2;ask(alternative&&alternative.toLowerCase()!==name.toLowerCase()?alternative:name,alternative&&alternative.toLowerCase()!==name.toLowerCase()?name:'',true)
    if(!other)second.focus()
    break
   }
   case 'find':remember();tool=1;ask(c.head||c.name.split('/')[0],'',true);break
   case 'save':saveCard(+v,button);break
   case 'shelf':if(view==='saved'||view==='recall')resume();else savedView();break
   case 'saved':savedView();break
   case 'recall':practice=0;recallView();break
   case 'next':practice++;recallView();break
   case 'reveal':{
    const card=shelf()[practice%shelf().length],v=$('#wc-recall').value.trim().toLowerCase()
    const hit=v===card.name.toLowerCase()
    $('#wc-answer').innerHTML=`<h3>${hit?'Correct · ':''}${e(card.name)}</h3><p>${e(card.def||'')}</p><q>${e(card.examples[0]||'Write your own example in the notebook.')}</q>`
    break
   }
   case 'back':{
    const prev=back.pop()
    if(prev){({query,tool,sense,group,limit,other,scroll:height}=prev);updateTools();request()}
    break
   }
   case 'resume':resume();break
   case 'sources':showSource();break
   case 'more':height=panel.scrollTop;limit+=9;request();break
   case 'retry':connect();break
  }
 })
 const rail=$('.wc-rail'),layout=$('.wc-layout')
 function size(n){
  const v=Math.max(30,Math.min(54,Math.round(n)))
  layout.style.setProperty('--left',v+'%')
  rail.setAttribute('aria-valuenow',v)
 }
 rail.onpointerdown=ev=>{rail.setPointerCapture(ev.pointerId)}
 rail.onpointermove=ev=>{
  if(!rail.hasPointerCapture(ev.pointerId))return
  const r=layout.getBoundingClientRect();size((ev.clientX-r.left)/r.width*100)
 }
 rail.onkeydown=ev=>{if(/^Arrow(Left|Right)$/.test(ev.key)){ev.preventDefault();size(+rail.getAttribute('aria-valuenow')+(ev.key==='ArrowLeft'?-2:2))}}
 if(!quiet)dlg.addEventListener('pointermove',ev=>{
  if(spinning)return
  spinning=true
  requestAnimationFrame(()=>{spinning=false;dlg.style.setProperty('--x',((ev.clientX/innerWidth-.5)*18)+'px');dlg.style.setProperty('--y',((ev.clientY/innerHeight-.5)*12)+'px')})
 })
 function fail(){
  $('#wc-data').textContent='Dictionary unavailable'
  panel.innerHTML=`<div class="wc-empty"><p>Couldn’t open the dictionaries. Retry in a recent browser or use the standalone game.</p>${b('retry','Retry','wc-main')}</div>`
 }
 async function connect(){
  try{
   const counts=await startEngine()
   if(done)return
   loaded=true
   $('#wc-data').textContent='Longman  ·  '+counts[0].toLocaleString('en-US')+' meanings  ·  '+counts[2].toLocaleString('en-US')+' collocations'
   worker.onmessage=({data})=>{
    if(done)return
    if(data.error){fail();return}
    if(data.hints&&data.id===seqHints&&document.activeElement===hintInput){
     $('#wc-hints').innerHTML=chips(data.hints,'hint');$('#wc-hints').hidden=!data.hints.length
    }
    if(data.result&&data.id===sequence)renderResults(data.result)
   }
   if(query)request()
  }catch{if(!done)fail()}
 }
 selected();preview();coach()
 if(isDemo)query=lens==='essay'?'congestion':lens==='report'?'increase':'change'
 if(isDemo&&lens==='essay')tool=1
 updateTools()
 if(query)panel.innerHTML='<div class="wc-wait">Finding meanings and examples…</div>'
 else welcome()
 connect()
}
})()
