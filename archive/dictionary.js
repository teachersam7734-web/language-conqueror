(() => {
  'use strict';
  const paths = {
    x: 'M6 6l12 12M6 18L18 6',
    back: 'M20 12H4m7-7-7 7 7 7',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
    audio: 'M11 4 5 9H2v6h3l6 5Zm4 5a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12',
    pause: 'M8 5v14M16 5v14',
    play: 'M7 4v16l13-8Z',
    stop: 'M6 6h12v12H6z',
    discover: 'M10 3q0 8 8 9-8 1-8 9-1-8-8-9 7-1 8-9Zm9-2v6m-3-3h6m-3 13v5m-2.5-2.5h5',
    book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
    right: 'M4 12h16m-7-7 7 7-7 7',
    link: 'M6 18 18 6M8 6h10v10'
  };
  const icon = key => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
  const escape = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const fold = value => String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  // Rain and book share a clock. Keep all rendering inside the modal lifetime.
  function digitalLibrary(modal) {
    const rain=modal.querySelector('.lex-rain'), ink=rain.getContext('2d')
    const button=modal.querySelector('[data-go=motion]')
    const prefer=matchMedia('(prefers-reduced-motion: reduce)')
    let motion=!prefer.matches, raf=0, last=0, time=0, turn=-2, cover, title=''
    const streams=[], tiles=[]
    for (let depth=0;depth<3;depth++) for(let bit=0;bit<2;bit++){
      const c=document.createElement('canvas'),g=c.getContext('2d')
      c.width=64;c.height=76
      g.font='bold '+[22,29,37][depth]+'px monospace'
      g.textAlign='center';g.textBaseline='middle'
      g.shadowColor='#12ff65';g.shadowBlur=depth===2?14:7
      g.fillStyle=['#32e581','#63ff98','#c5ffe2'][depth]
      g.fillText(String(bit),32,38);tiles.push(c)
    }
    function layout(){
      const w=rain.clientWidth,h=rain.clientHeight,scale=Math.min(1.6,devicePixelRatio)
      rain.width=Math.round(w*scale);rain.height=Math.round(h*scale)
      ink.setTransform(scale,0,0,scale,0,0)
      streams.length=0
      for(let x=6;x<w;x+=14+Math.random()*16){
        const layer=Math.floor(Math.random()*3)
        streams.push({x,layer,y:Math.random()*(h+360),step:13+4*layer,
          speed:38+22*layer+Math.random()*63,length:12+Math.floor(Math.random()*20),salt:Math.random()*900})
      }
      draw()
    }
    function draw(){
      const w=rain.clientWidth,h=rain.clientHeight
      ink.clearRect(0,0,w,h)
      for(const s of streams){
        const head=(s.y+time*s.speed)%(h+s.step*s.length)
        for(let i=0;i<s.length;i++){
          const y=head-i*s.step
          if(y< -16||y>h+16)continue
          const bit=Number(Math.sin(i*117+s.salt+Math.floor(time*3+i*.72)*5)>0)
          ink.globalAlpha=(i?(.32+.2*s.layer):1)*(1-i/s.length)**1.4
          ink.drawImage(tiles[(i?s.layer:2)*2+bit],s.x-16,y-19,32,38)
        }
      }
      if(cover&&cover.clientWidth)drawBook(cover,time,motion?Math.min(1,(time-turn)/1.44):1,title)
    }
    function frame(now){
      if(now-last>40){
        time+=Math.min(.08,(now-last)/1000);last=now;draw()
      }
      raf=requestAnimationFrame(frame)
    }
    function sync(){
      cancelAnimationFrame(raf)
      button.setAttribute('aria-pressed',String(motion))
      button.title=motion?'Pause background motion':'Start background motion'
      button.setAttribute('aria-label',button.title)
      button.innerHTML=icon(motion?'pause':'play')
      draw()
      if(motion&&!document.hidden)raf=requestAnimationFrame(frame)
    }
    function change(){motion=!prefer.matches;sync()}
    button.onclick=()=>{motion=!motion;sync()}
    const observer=new ResizeObserver(layout)
    observer.observe(rain)
    prefer.addEventListener('change',change)
    document.addEventListener('visibilitychange',sync)
    sync()
    return {
      update(word){cover=modal.querySelector('.lex-book');title=word;turn=time;draw()},
      close(){cancelAnimationFrame(raf);observer.disconnect();prefer.removeEventListener('change',change);document.removeEventListener('visibilitychange',sync)}
    }
  }

  // Project a hinged, curved book through a perspective camera onto a transparent surface.
  function drawBook(c,t,flip,word){
    const g=c.getContext('2d')
    g.setTransform(2,0,0,2,260,230);g.clearRect(-130,-115,260,230)
    const yaw=.32*Math.sin(t*.92)-.14, tilt=.65+.11*Math.cos(t*.69), roll=.062*Math.sin(.82*t)
    const cy=Math.cos(yaw),sy=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt)
    const lift=4*Math.sin(t*1.6)
    function project([x,y,z]){
      const u=x*cy+z*sy,v=z*cy-x*sy, k=405/(445-y*st-v*ct)
      const h=y*ct-v*st
      return [(u-roll*h)*k,(h+roll*u)*k+lift+10]
    }
    function path(points,color,width=0){
      g.beginPath()
      for(const p of points)g.lineTo(...project(p))
      if(width){g.strokeStyle=color;g.lineWidth=width;g.stroke()}
      else{g.closePath();g.fillStyle=color;g.fill()}
    }
    const arc=(start,end,fn,n=12)=>Array.from({length:n+1},(_,i)=>fn(start+(end-start)*i/n))
    for(let i=0;i<3;i++){
      const r=93+i*9,a=(i===1?-1:1)*t*.45+i*2
      path(arc(a,a+(i?4.7:Math.PI*2),u=>[r*Math.cos(u),78+Math.sin(u)*r*.34-lift,-30+r*Math.sin(u)*.31],64),'#4ff69b77',.76)
    }
    const sideOrder=yaw<0?[-1,1]:[1,-1]
    const open= .37+.055*Math.sin(t*.82)
    const surface=(angle,u,v,d=0)=>{
      const x=u*89, bulge=11*Math.sin(Math.PI*u)
      return [x*Math.cos(angle),v, x*Math.sin(angle)+bulge+d]
    }
    function sheet(angle,side,d,paper,lines){
      const xy=(u,v)=>surface(angle,u,v,d)
      const cover=!paper,w=cover?1.07:1,h=cover?65:60
      for(let i=0;i<18;i++){
        const a=i*w/18,b=(i+1.04)*w/18
        const hue=cover?12:21+Math.floor(10*Math.sin(i/17*Math.PI)+4*Math.cos(angle*2+t))
        path([xy(a,-h),xy(b,-h),xy(b,h),xy(a,h)],'hsl(155 68% '+hue+'%)')
      }
      const border=[...arc(0,w,u=>xy(u,-h)),...arc(w,0,u=>xy(u,h)),xy(0,-h)]
      path(border,cover?'#4bffb8':'#a0ffcd',cover?1.9:1)
      if(!lines)return
      const trace=(a,b,v,color,width)=>path(arc(a,b,u=>xy(u,v),8),color,width)
      for(const v of [-54,54])trace(.065,.95,v,'#8effc990',.68)
      path([xy(.09,-53),xy(.09,54)],'#a5ffc699',.65)
      const span=(a,b,y,color,w)=>side>0?trace(a,b,y,color,w):trace(1-b,1-a,y,color,w)
      span(.17,.61,-44,'#eaffda',2.4)
      for(let j=0;j<12;j++){
        const y=-34+j*7.1, seed=word.charCodeAt(j%word.length)||91
        const length=.44+((seed+11*j)%27)*.011
        if(side>0&&j<5){
          if(!j){
            path(arc(0,2*Math.PI,a=>xy(.52+.174*Math.cos(a),-20+14*Math.sin(a)),32),'#aaffcb',1)
            path([xy(.398,-20),xy(.5,-11),xy(.65,-31),xy(.5,-23),xy(.398,-20)],'#ccffdd',1.8)
          }
          continue
        }
        span(.17,.24,y,'#baffdf',1.24)
        span(.29,.17+length,y,j%4===0?'#abffdb':'#81efb8b0',1.15)
      }
    }
    for(const side of sideOrder){
      const angle=side>0?open:Math.PI-open
      sheet(angle,side,-10,false,false)
      for(let j=0;j<5;j++){
        const at=(u,v)=>surface(angle,u,v,-8+j*1.65)
        path([...arc(.012,1,u=>at(u,60)),at(1,-60)],j%2?'#0c4934':'#81ffc6',1.55)
      }
      sheet(angle,side,0,true,true)
    }
    path([[0,-65,0],[0,65,0]],'#c5ffe1',2)
    const progress=flip<1?flip:Math.max(0,Math.min(1,(t%6.8-4.9)/1.72))
    if(progress>0&&progress<1){
      const angle=open+(Math.PI-2*open)*(.5-.5*Math.cos(Math.PI*progress))
      sheet(angle,progress>.5?-1:1,1.8,true,true)
    }
  }

  function englishVoice() {
    const voices = window.speechSynthesis.getVoices().filter(v => /^en\b/i.test(v.lang));
    function score(v) {
      const match = ['ava','emma','aria','jenny','zira','female','samantha','susan','allison','michelle'].findIndex(name => v.name.toLowerCase().includes(name));
      return (/^en[-_]US/i.test(v.lang) ? 100 : 0) + (match < 0 ? 0 : 30 - match) + (/Microsoft.*Natural/i.test(v.name) ? 10 : 0);
    }
    return voices.sort((a,b) => score(b) - score(a))[0];
  }

  window.openDictionary = async function (unit = 0) {
    if (document.querySelector('.lex[open]')) return;
    document.querySelectorAll('audio').forEach(player => player.pause());
    window.speechSynthesis?.cancel();
    window.speechSynthesis?.getVoices();
    const modal = document.createElement('dialog');
    modal.className = 'lex';
    modal.setAttribute('aria-labelledby', 'lex-title');
    modal.innerHTML = `
      <canvas class="lex-rain" aria-hidden="true"></canvas>
      <div class="lex-top">
        <h2 id="lex-title">${icon('book')}Dictionary</h2>
        <button data-go="motion" type="button"></button>
        <button data-go="random" disabled aria-label="Discover a random word">${icon('discover')}<span>Discover</span></button>
        <button data-go="close" aria-label="Close dictionary">${icon('x')}</button>
      </div>
      <div class="lex-body">
        <section class="lex-index" aria-label="Word index">
          <div class="lex-controls">
            <label>${icon('search')}<input type="search" aria-label="Search words and definitions" placeholder="Search words or meanings" autocomplete="off"></label>
            <select aria-label="Filter by unit"><option value="">All units</option></select>
            <select aria-label="Filter by type"><option value="">All types</option></select>
            <span class="lex-label" role="status">Loading words…</span>
            <button data-go="clear" hidden>Clear filters</button>
          </div>
          <div class="lex-list"></div>
        </section>
        <section class="lex-page" aria-label="Word details">
          <div class="lex-nav">
            <button data-go="list">${icon('back')} Index</button>
            <button data-go="back" disabled>${icon('back')} Previous word</button>
          </div>
          <div class="lex-content"></div>
        </section>
      </div>`;
    const $ = sel => modal.querySelector(sel);
    const search = $('input'), list = $('.lex-list'), page = $('.lex-page'), content = $('.lex-content');
    const [units, types] = modal.querySelectorAll('select');
    const random = $('[data-go=random]'), back = $('[data-go=back]');
    const mobile = matchMedia('(max-width: 720px)');
    let entries, results, current, limit, playback;
    const history = [], index = new Map();
    document.body.append(modal);
    modal.showModal();
    const library=digitalLibrary(modal);
    if (!mobile.matches) search.focus();
    modal.onclose = () => { library.close();stop(); modal.remove(); };
    modal.onclick = event => {
      const btn = event.target.closest('button');
      if (!btn) return;
      switch (btn.dataset.go) {
        case 'close': modal.close(); break;
        case 'list':
          modal.classList.remove('lex-reading');
          reveal()?.focus();
          break;
        case 'random': {
          const choices = results.filter(e => current !== e);
          visit(choices[Math.floor(Math.random() * choices.length)] || current);
          break;
        }
        case 'back': {
          const last = history.pop();
          search.value = last.query;
          units.value = last.unit;
          types.value = last.type;
          filter(last.entry);
          read();
          break;
        }
        case 'clear':
          units.value = types.value = search.value = '';
          filter();
          search.focus();
          break;
        case 'word': visit(entries[+btn.dataset.i]); break;
        case 'more': {
          const next = limit;
          limit += 100;
          drawList();
          list.children[next]?.focus();
          break;
        }
        case 'listen': playback ? stop() : listen(); break;
      }
    };
    try {
      const data = await window.getDictionary();
      if (!modal.open) return;
      entries = data.slice().sort((a,b) => a.word.localeCompare(b.word,'en')).map((item,i) => ({
        ...item, i, name: fold(item.word), definition: fold(item.meaning)
      }));
      for (const e of entries) if (!index.has(e.name)) index.set(e.name,e);
      for (const n of [...new Set(entries.map(e=>e.unit))].sort((a,b)=>a-b)) units.add(new Option(unitName(n), n));
      for (const type of [...new Set(entries.map(e=>e.kind).filter(Boolean))].sort()) types.add(new Option(type, type));
      if (unit && [...units.options].some(o => o.value === String(unit))) units.value = String(unit);
      search.oninput = units.onchange = types.onchange = () => filter();
      modal.onkeydown = event => {
        if (event.target === search && event.key === 'Enter' && results.length) {
          event.preventDefault();
          visit(results[0]);
        } else if (['ArrowDown','ArrowUp'].includes(event.key) && (list.contains(event.target) || event.target === search)) {
          event.preventDefault();
          (event.target === search ? list.firstElementChild : event.key === 'ArrowDown' ? event.target.nextElementSibling : event.target.previousElementSibling || search)?.focus();
        }
      };
      filter();
    } catch (error) {
      $('.lex-label').textContent = 'Could not load the dictionary. Close it and try again.';
      console.error(error);
    }

    function unitName(n) { return n ? 'Unit ' + String(n).padStart(2, '0') : 'General'; }
    function filter(preferred) {
      const q = fold(search.value);
      const pool = entries.filter(e => (!units.value || units.value === String(e.unit)) && (!types.value || types.value === e.kind));
      const buckets = [[],[],[],[]];
      for (const e of pool) {
        const rank = e.name === q ? 0 : e.name.startsWith(q) ? 1 : e.name.includes(q) ? 2 : e.definition.includes(q) ? 3 : -1;
        if (rank >= 0) buckets[rank].push(e);
      }
      results = buckets.flat();
      const count = results.length;
      $('.lex-label').textContent = count ? count.toLocaleString('en') + (count === 1 ? ' entry' : ' entries') : 'No matches';
      $('[data-go=clear]').hidden = !(units.value || types.value || search.value);
      random.disabled = !count;
      limit = Math.max(100, results.indexOf(preferred) + 1);
      drawList();
      list.scrollTop = 0;
      display(preferred || results[0]);
    }

    function drawList() {
      list.innerHTML = results.slice(0,limit).map(e => `<button data-go="word" data-i="${e.i}"><strong>${escape(e.word)}</strong><small>${escape(e.kind)}</small>${icon('right')}</button>`).join('')
        + (results.length > limit ? '<button data-go="more">Show more words</button>' : '');
      reveal();
    }

    function reveal() {
      list.querySelector('[aria-current]')?.removeAttribute('aria-current');
      const target = current && list.querySelector('[data-i="' + current.i + '"]');
      target?.setAttribute('aria-current', 'true');
      target?.scrollIntoView({block:'nearest',behavior:'instant'});
      return target;
    }

    function read() {
      modal.classList.add('lex-reading');
      $('h3')?.focus({preventScroll:true});
    }

    function visit(entry) {
      if (!entry) return;
      if (current && entry !== current) history.push({entry:current, query:search.value, unit:units.value, type:types.value});
      if (!results.includes(entry)) {
        units.value = types.value = search.value = '';
        filter(entry);
      } else {
        if (results.indexOf(entry) >= limit) {
          limit = results.indexOf(entry) + 1;
          drawList();
        }
        display(entry);
      }
      read();
    }

    function related(label, words) {
      if (!words?.length) return '';
      return `<div class="lex-related"><h4>${label}</h4>${words.map(word => {
        const target = index.get(fold(word));
        return target && target !== current ? `<button data-go="word" data-i="${target.i}">${escape(word)}${icon('right')}</button>` : `<span>${escape(word)}</span>`;
      }).join('')}</div>`;
    }

    function display(e) {
      stop();
      current = e;
      back.disabled = !history.length;
      page.scrollTop = 0;
      reveal();
      if (!e) {
        content.innerHTML = '<p>Try a shorter search or clear the filters.</p>';
        return;
      }
      const sources = [
        ['Merriam-Webster','https://www.merriam-webster.com/dictionary/'],
        ['Cambridge', 'https://dictionary.cambridge.org/search/english/?q='],
        ['Oxford Learner’s', 'https://www.oxfordlearnersdictionaries.com/search/english/?q='],
        ['Longman', 'https://www.ldoceonline.com/search/english/direct/?q=']
      ];
      const examples = [...new Set([e.example, ...(e.examples || [])].filter(Boolean))];
      content.innerHTML = `<div class="lex-entry">
        <div class="lex-hero"><canvas class="lex-book" width="520" height="460" aria-hidden="true"></canvas>
          <div class="lex-label">${[unitName(e.unit),e.kind,e.band].filter(Boolean).map(escape).join(' · ')}</div>
          <h3 tabindex="-1">${escape(e.word)}</h3>
          <button data-go="listen">${icon('audio')} Hear word &amp; definition</button>
        </div>
        <div class="lex-voice" role="status"></div>
        <p class="lex-meaning">${escape(e.meaning)}</p>
        ${examples.length ? `<div class="lex-example"><h4>In context</h4>${examples.map(ex => `<p>${escape(ex)}</p>`).join('')}</div>` : ''}
        ${e.contrast ? `<div class="lex-contrast"><h4>Word choice</h4><p>${escape(e.contrast)}</p></div>` : ''}
        ${related('Synonyms', e.synonyms)}${related('Antonyms', e.antonyms)}
        <div class="lex-sources"><h4>Look up online</h4>${sources.map(([name,url]) => `<a href="${url + encodeURIComponent(e.word)}" target="_blank" rel="noopener noreferrer">${name}${icon('link')}</a>`).join('')}</div>
      </div>`;
      library.update(e.word);
    }

    function stop(message='') {
      window.LCSounds?.narrate('dictionary',false);
      if (!playback) return;
      const source = playback;
      playback = null;
      source.onended = source.onend = source.onerror = null;
      if (source instanceof HTMLAudioElement) source.pause();
      else window.speechSynthesis?.cancel();
      $('[data-go=listen]').innerHTML = icon('audio') + ' Hear word &amp; definition';
      $('.lex-voice').textContent = message;

    }

    function listen() {
      window.LCSounds?.narrate('dictionary',true);
      const e = current, status = $('.lex-voice');
      $('[data-go=listen]').innerHTML = icon('stop') + ' Stop';
      function device() {
        const failed = 'Audio unavailable on this device.';
        if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
          playback = new Audio();
          stop(failed);
          return;
        }
        const speech = playback = new SpeechSynthesisUtterance(e.word + '. ' + e.meaning);
        const voice = englishVoice();
        speech.lang = voice?.lang || 'en-US';
        if (voice) speech.voice = voice;
        speech.rate = .93;
        status.textContent = voice?.name || 'Device voice · English';
        speech.onend = () => { if (playback === speech) stop(status.textContent); };
        speech.onerror = () => { if (playback === speech) stop(failed); };
        window.speechSynthesis.speak(speech);
      }
      if (!e.audio) return device();
      const track = playback = new Audio(e.audio);
      status.textContent = ['Microsoft Edge TTS', e.voice].filter(Boolean).join(' · ');
      track.onended = () => { if (playback === track) stop(status.textContent); };
      track.onerror = () => { if (playback === track) device(); };
      track.play().catch(() => { if (playback === track) device(); });
    }
  };
})();
