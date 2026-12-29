/* =====================================================================
   MOTOR – felles for alle kapittelsider og prøver i TLL på TLLfluenseren
   Kapittelsiden: <body data-side="kapittel" data-kapittel="kap1"> + kap1/data.js
   Prøvesiden:    <body data-side="prove"> + felles/kapitler.js
   Krever felles/fremdrift.js.
   ===================================================================== */
(function(){
'use strict';
const TLL = window.TLL;
const NDLA = 'https://ndla.no/nb/r/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/';
/* Lenke i tema- og ressurslister: «/sti» = side på TLLfluenseren (samme fane), «https://…» = ekstern side (ny fane),
   alt annet = sti i NDLA-ressurssamlingen (ny fane). */
const ressursLenke = (u, tt) => /^\/(?!\/)/.test(u)
  ? `<a href="${esc(u)}">${esc(tt)}</a>`
  : `<a href="${/^https?:/.test(u) ? u : NDLA + u}" target="_blank" rel="noopener">${esc(tt)}</a>`;
const NIVA = {0:'Alle nivåer',1:'Nybegynner',2:'Trygg',3:'Ekspert'};
const NIVA_KORT = {1:'Nybegynner',2:'Trygg',3:'Ekspert'};
const TYPE = {flash:'Begrepskort',quiz:'Quiz',tf:'Sant eller usant',fill:'Fyll inn',match:'Koble sammen',order:'Rekkefølge',sort:'Sorter',calc:'Regneoppgaver',check:'Avvikskontroll',hotspot:'Bildeoppgave',case:'Case',reflect:'Skriveoppgave',sim:'Simulering',voks:'60 sekunder',bank:'Oppgaveliste',spill3d:'3D-øvelse'};
const FASER = [
  {id:'laer', nr:'01', ikon:'↗', navn:'Lær', tekst:'Få tak på det viktigste. Tydelige forklaringer, eksempler og fagstoff.'},
  {id:'ov',   nr:'02', ikon:'✓', navn:'Øv',  tekst:'Tren på det du skal mestre. Repetisjon og interaktive oppgaver.'},
  {id:'tenk', nr:'03', ikon:'?', navn:'Tenk', tekst:'Stopp opp og vurder. Situasjoner fra arbeidslivet som utfordrer faglig skjønn.'},
  {id:'voks', nr:'04', ikon:'+', navn:'Voks', tekst:'Korte perspektiver på ansvar, samarbeid, vaner og det å fungere godt i arbeidslivet.'}
];
const FASE_AV_TYPE = {flash:'laer', quiz:'ov', tf:'ov', fill:'ov', match:'ov', order:'ov', sort:'ov', calc:'ov', hotspot:'ov', check:'tenk', case:'tenk', sim:'tenk', reflect:'tenk', voks:'voks', bank:'ov', spill3d:'tenk'};
const faseAv = a => a.fase || FASE_AV_TYPE[a.type];
const faseNavn = id => FASER.find(f => f.id === id).navn;
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip = s => String(s).replace(/<[^>]+>/g,'');
let rand = Math.random;
const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(rand()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const rnd = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const seeded = seed => { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

/* ---------- tema (lys/mørk) ---------- */
try { const t = TLL.ls.get('tll-theme'); if (t) document.documentElement.dataset.theme = t; } catch(e){}
const themeBtn = $('#themeBtn');
if (themeBtn) themeBtn.onclick = () => {
  const cur = document.documentElement.dataset.theme || 'dark';
  const nxt = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nxt; TLL.ls.set('tll-theme', nxt);
};
const skip = document.querySelector('.tll-skip');
if (skip) skip.addEventListener('click', e => { const m = $('#app'); if (m){ e.preventDefault(); m.focus(); m.scrollIntoView({block:'start'}); } });

/* ---------- opplesning ---------- */
const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
const canSpeak = 'speechSynthesis' in window;
function speak(text){
  if (!canSpeak) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(strip(text));
  u.lang = 'nb-NO'; u.rate = 0.95;
  const v = speechSynthesis.getVoices().find(v => /^(nb|no|nn)/i.test(v.lang));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
const sayBtn = txt => canSpeak ? `<button class="say" data-say="${esc(strip(txt))}" title="Les opp" aria-label="Les opp">${SPK}</button>` : '';
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b){ e.stopPropagation(); speak(b.dataset.say); } });

/* ---------- skriftlige svar ---------- */
/* ctx = { kapId, store } – settes av kapittelsiden. */
const mem = {};            // { kapId: { actId: tekst } } – tekst som bare ligger i minnet
let ctx = null;
const getText = id => { const m = mem[ctx.kapId] || {}; if (ctx.store.saveText){ const v = TLL.ls.get(TLL.tekstNokkel(ctx.kapId, id)); return v != null ? v : (m[id] || ''); } return m[id] || ''; };
const setText = (id, v) => { (mem[ctx.kapId] = mem[ctx.kapId] || {})[id] = v; if (ctx.store.saveText) TLL.ls.set(TLL.tekstNokkel(ctx.kapId, id), v); };
const delText = id => { if (mem[ctx.kapId]) delete mem[ctx.kapId][id]; TLL.ls.del(TLL.tekstNokkel(ctx.kapId, id)); };
const clearTexts = () => { TLL.tekstNokler(ctx.kapId).forEach(k => TLL.ls.del(k)); mem[ctx.kapId] = {}; };
function textNote(){
  return ctx.store.saveText
    ? `<div class="note" id="tnote"><span aria-hidden="true">💾</span><span><b>Lagres automatisk her.</b> Teksten din lagres i nettleseren til du sletter den selv – også når du lukker PC-en. Læreren får teksten når du leverer fremdriftsrapporten med tekstene dine. <button class="linkbtn" id="tdel">Slett teksten</button> · <a href="#/lagring">Endre</a></span></div>`
    : `<div class="note" id="tnote"><span aria-hidden="true">🔒</span><span><b>Lagres ikke på PC-en.</b> Teksten blir borte når du lukker siden. Vil du levere den, lager du en <a href="#/rapport">fremdriftsrapport</a> med tekstene før du lukker siden. <a href="#/lagring">Endre</a></span></div>`;
}
function wireTextNote(id, ta){
  const d = $('#tdel'); if (d) d.onclick = () => { delText(id); ta.value = ''; ta.dispatchEvent(new Event('input')); delText(id); d.textContent = 'Slettet ✓'; };
}
function copyText(ta, btn){
  ta.select();
  try { navigator.clipboard.writeText(ta.value); } catch(e){ try { document.execCommand('copy'); } catch(e2){} }
  btn.textContent = 'Kopiert ✓';
}

function resultBox(pct, again, extra){
  const msg = pct >= 90 ? 'Råsterkt! Du har god kontroll på dette.' : pct >= 70 ? 'Bra jobbet! Se over det du bommet på.' : pct >= 50 ? 'Godt i gang. Les «Kort fortalt» og prøv igjen.' : 'Les fagstoffet en gang til, og prøv på nytt.';
  return `<div class="panel result"><div class="big">${Math.round(pct)} %</div><div class="msg">${msg}</div>${extra||''}
    <div class="row" style="justify-content:center"><button class="btn" id="again">Prøv igjen</button></div></div>`;
}
const nextRow = (last, label) => `<div class="row" style="margin-top:12px"><span class="spacer"></span><button class="btn yellow step-next" id="nx">${last ? (label || 'Se resultat') : 'Neste →'}</button></div>`;

/* =================== AKTIVITETER =================== */
function runFlash(st, a, done){
  let order = a.kort.map((_,i)=>i), i = 0; const seen = new Set();
  const draw = () => {
    const [f,b] = a.kort[order[i]];
    st.innerHTML = `<p class="instr">Trykk på kortet for å snu det. Bruk «Forrige kort» og «Neste kort» for å bla. Du er ferdig når du har snudd alle kortene.</p>
      <div class="flash" id="fc"><div class="inner">
        <div class="face front">${esc(f)}<div class="hint">Trykk for å snu</div></div>
        <div class="face back">${esc(b)}</div></div></div>
      <div class="row"><button class="btn ghost step-back" id="prev">← Forrige kort</button>
        <span class="counter">${i+1} / ${a.kort.length} · snudd ${seen.size}</span>
        <button class="btn yellow step-next" id="next">Neste kort →</button>
        <span class="spacer"></span>${sayBtn(f + '. ' + b)}
        <button class="btn ghost" id="mix">Bland</button></div>`;
    const fc = $('#fc');
    fc.onclick = () => { fc.classList.toggle('flipped'); const had = seen.size; seen.add(order[i]); if (seen.size === a.kort.length && had < a.kort.length) done(100); };
    $('#prev').onclick = () => { i = (i - 1 + a.kort.length) % a.kort.length; draw(); };
    $('#next').onclick = () => { i = (i + 1) % a.kort.length; draw(); };
    $('#mix').onclick = () => { order = shuffle(order); i = 0; draw(); };
  };
  draw();
}

function runQuiz(st, a, done, t, opts){
  opts = opts || {};
  const qs = opts.questions || shuffle(a.sp);
  let i = 0, score = 0; const wrong = [], svar = [];
  const draw = () => {
    const q = qs[i];
    const ord = q.fast ? q.a.map((_,k)=>k) : shuffle(q.a.map((_,k)=>k));
    st.innerHTML = `<div class="row"><span class="counter">Spørsmål ${i+1} av ${qs.length}</span><span class="spacer"></span><span class="counter">${score} riktige</span></div>
      <div class="meter"><i style="width:${100*i/qs.length}%"></i></div>
      ${q._tema ? `<div class="small muted">${esc(q._tema)}</div>` : ''}
      <div class="q"><span>${esc(q.q)}</span>${sayBtn(q.q + '. ' + ord.map((k,n)=>'ABCDE'[n] + ': ' + q.a[k]).join('. '))}</div>
      <div class="opts">${ord.map((k,n) => `<button class="opt" data-k="${k}"><span class="k">${'ABCDE'[n]}</span><span>${esc(q.a[k])}</span></button>`).join('')}</div>
      <div id="fb"></div>`;
    st.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const k = +b.dataset.k, ok = k === q.r;
      if (ok) score++; else wrong.push(q);
      svar.push([q.q, q.a[k], q.a[q.r], ok ? 1 : 0]);
      st.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === q.r) x.classList.add('ok'); });
      if (!ok) b.classList.add('bad');
      $('#fb').innerHTML = `<div class="fb ${ok?'':'bad'}"><b>${ok ? 'Riktig!' : 'Ikke helt.'}</b> ${esc(q.f||'')}</div>` + nextRow(i+1 >= qs.length);
      $('#nx').focus();
      $('#nx').onclick = () => { i++; i < qs.length ? draw() : finish(); };
    });
  };
  const finish = () => {
    const pct = 100*score/qs.length;
    let extra = '';
    if (opts.perTema){
      const m = {}; qs.forEach(q => { m[q._tema] = m[q._tema] || {r:0,n:0}; m[q._tema].n++; if (!wrong.includes(q)) m[q._tema].r++; });
      extra = `<div style="text-align:left;max-width:480px;margin:0 auto 16px">${Object.entries(m).map(([k,v]) =>
        `<div class="row small" style="padding:4px 0;border-top:1px solid var(--line)"><span>${esc(k)}</span><span class="spacer"></span><b style="color:${v.r===v.n?'var(--ok)':'var(--bad)'}">${v.r}/${v.n}</b></div>`).join('')}</div>`;
      done(pct, { riktige: score, antall: qs.length, perTema: m, svar });
    } else done(pct);
    st.innerHTML = resultBox(pct, true, `<p class="muted">${score} av ${qs.length} riktige</p>${extra}${opts.etter || ''}`);
    if (opts.etterVis) opts.etterVis(st);
    $('#again').onclick = () => opts.restart ? opts.restart() : runQuiz(st, a, done, t);
  };
  draw();
}

function runTF(st, a, done){
  const ps = shuffle(a.ps); let i = 0, score = 0;
  const draw = () => {
    const [p, sant, f] = ps[i];
    st.innerHTML = `<div class="row"><span class="counter">Påstand ${i+1} av ${ps.length}</span><span class="spacer"></span><span class="counter">${score} riktige</span></div>
      <div class="meter"><i style="width:${100*i/ps.length}%"></i></div>
      <div class="tf-card"><span>${esc(p)}</span>${sayBtn(p)}</div>
      <div class="tf-btns"><button data-v="1">Sant</button><button data-v="0">Usant</button></div><div id="fb"></div>`;
    st.querySelectorAll('.tf-btns button').forEach(b => b.onclick = () => {
      const svar = b.dataset.v === '1', ok = svar === !!sant; if (ok) score++;
      st.querySelectorAll('.tf-btns button').forEach(x => { x.disabled = true; if ((x.dataset.v === '1') === !!sant) x.classList.add('ok'); });
      if (!ok) b.classList.add('bad');
      $('#fb').innerHTML = `<div class="fb ${ok?'':'bad'}" style="margin-top:12px"><b>${ok ? 'Riktig!' : (sant ? 'Påstanden er sann.' : 'Påstanden er usann.')}</b> ${esc(f||'')}</div>` + nextRow(i+1 >= ps.length);
      $('#nx').focus(); $('#nx').onclick = () => { i++; i < ps.length ? draw() : fin(); };
    });
  };
  const fin = () => { const pct = 100*score/ps.length; done(pct); st.innerHTML = resultBox(pct, true, `<p class="muted">${score} av ${ps.length} riktige</p>`); $('#again').onclick = () => runTF(st,a,done); };
  draw();
}

function runFill(st, a, done){
  const parts = a.tekst.split(/\[\[(.+?)\]\]/);
  const answers = parts.filter((_,i) => i % 2 === 1);
  const bank = shuffle(Array.from(new Set(answers.concat(a.ekstra || []))));
  let html = '', n = 0;
  parts.forEach((p,i) => { if (i % 2 === 0) html += esc(p); else { html += `<select data-i="${n}" aria-label="Tomrom ${n+1}"><option value="">— velg —</option>${bank.map(w => `<option>${esc(w)}</option>`).join('')}</select>`; n++; } });
  st.innerHTML = `<p class="instr">${esc(a.instr || 'Velg riktig ord i hvert tomrom.')}</p>
    <div class="panel fill-text">${html}</div>
    <div class="row" style="margin-top:14px"><span class="counter" id="fc2">0 av ${answers.length} fylt inn</span><span class="spacer"></span>${sayBtn(a.tekst.replace(/\[\[(.+?)\]\]/g,'…'))}<button class="btn yellow" id="chk" disabled>Sjekk</button></div><div id="fr"></div>`;
  const sels = [...st.querySelectorAll('select')];
  sels.forEach(s => s.onchange = () => { const k = sels.filter(x => x.value).length; $('#fc2').textContent = `${k} av ${answers.length} fylt inn`; $('#chk').disabled = k < answers.length; s.classList.remove('ok','bad'); });
  $('#chk').onclick = () => {
    let r = 0; sels.forEach((s,i) => { const ok = s.value === answers[i]; if (ok) r++; s.classList.remove('ok','bad'); s.classList.add(ok?'ok':'bad'); });
    const pct = 100*r/answers.length; done(pct);
    $('#fr').innerHTML = r === answers.length
      ? `<div class="fb" style="margin-top:12px"><b>Alt riktig!</b> ${esc(a.f || '')}</div>` + resultBox(pct)
      : `<div class="fb bad" style="margin-top:12px"><b>${r} av ${answers.length} riktige.</b> De røde er feil. Endre dem og sjekk igjen.</div>`;
    const ag = $('#again'); if (ag) ag.onclick = () => runFill(st,a,done);
  };
}

function runMatch(st, a, done){
  const L = shuffle(a.par.map((p,i)=>({t:p[0],i}))), R = shuffle(a.par.map((p,i)=>({t:p[1],i})));
  let sel = null, errors = 0, matched = 0;
  st.innerHTML = `<p class="instr">${esc(a.instr||'Koble sammen.')}</p>
    <div class="match"><div class="col">${L.map(x=>`<button class="mi left" data-s="L" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div>
    <div class="col">${R.map(x=>`<button class="mi" data-s="R" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div></div>
    <p class="counter" id="mc" style="margin-top:12px">0 av ${a.par.length} koblet · 0 feil</p><div id="mr"></div>`;
  st.querySelectorAll('.mi').forEach(b => b.onclick = () => {
    if (b.classList.contains('done')) return;
    if (!sel || sel.dataset.s === b.dataset.s){ if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
    if (sel.dataset.i === b.dataset.i){
      [sel,b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); x.disabled = true; }); matched++;
    } else {
      errors++; const s = sel; [s,b].forEach(x => { x.classList.remove('wrong'); void x.offsetWidth; x.classList.add('wrong'); });
      s.classList.remove('sel');
    }
    sel = null;
    $('#mc').textContent = `${matched} av ${a.par.length} koblet · ${errors} feil`;
    if (matched === a.par.length){
      const pct = 100*a.par.length/(a.par.length+errors); done(pct);
      $('#mr').innerHTML = resultBox(pct); $('#again').onclick = () => runMatch(st,a,done);
    }
  });
}

function runOrder(st, a, done){
  let cur = shuffle(a.steg.map((s,i)=>i));
  while (a.steg.length > 1 && cur.every((v,i)=>v===i)) cur = shuffle(cur);
  let tries = 0;
  const draw = (checked) => {
    st.innerHTML = `<p class="instr">${esc(a.instr)} Flytt med pilene.</p>
      <ol class="olist">${cur.map((k,p) => `<li class="oi ${checked ? (k===p?'ok':'bad') : ''}">
        <span class="n">${p+1}</span><span class="t">${esc(a.steg[k])}</span>
        <span class="mv"><button data-up="${p}" aria-label="Flytt opp" ${p===0?'disabled':''}>▲</button><button data-dn="${p}" aria-label="Flytt ned" ${p===cur.length-1?'disabled':''}>▼</button></span></li>`).join('')}</ol>
      <div class="row" style="margin-top:14px"><span class="counter">Forsøk: ${tries}</span><span class="spacer"></span><button class="btn yellow" id="chk">Sjekk rekkefølgen</button></div><div id="or"></div>`;
    st.querySelectorAll('[data-up]').forEach(b => b.onclick = () => { const p=+b.dataset.up; [cur[p-1],cur[p]]=[cur[p],cur[p-1]]; draw(); });
    st.querySelectorAll('[data-dn]').forEach(b => b.onclick = () => { const p=+b.dataset.dn; [cur[p+1],cur[p]]=[cur[p],cur[p+1]]; draw(); });
    $('#chk').onclick = () => {
      tries++;
      const right = cur.filter((k,p)=>k===p).length;
      draw(true);
      if (right === cur.length){
        const pct = Math.max(40, 100 - (tries-1)*20); done(pct);
        $('#or').innerHTML = `<div class="fb"><b>Helt riktig!</b> ${tries===1?'På første forsøk.':`Du brukte ${tries} forsøk.`} ${esc(a.f || '')}</div>` + resultBox(pct);
        $('#again').onclick = () => runOrder(st,a,done);
        st.querySelectorAll('.mv button,#chk').forEach(b=>b.disabled=true);
      } else {
        $('#or').innerHTML = `<div class="fb bad"><b>${right} av ${cur.length} står riktig.</b> De grønne står på riktig plass. Flytt de røde og sjekk igjen.</div>`;
      }
    };
  };
  draw();
}

function runSort(st, a, done){
  const items = shuffle(a.items.map((x,i)=>({t:x[0],k:x[1],why:x[2]||'',i})));
  const ans = {};
  st.innerHTML = `<p class="instr">${esc(a.instr)}</p>
    <div class="sitems">${items.map(x => `<div class="si" data-i="${x.i}"><div class="t">${esc(x.t)}</div>
      <div class="cats">${a.kat.map((c,ci)=>`<button data-c="${ci}" aria-pressed="false">${esc(c)}</button>`).join('')}</div><div class="why" hidden></div></div>`).join('')}</div>
    <div class="row" style="margin-top:14px"><span class="counter" id="sc">0 av ${items.length} plassert</span><span class="spacer"></span><button class="btn yellow" id="chk" disabled>Sjekk svarene</button></div><div id="sr"></div>`;
  st.querySelectorAll('.si').forEach(el => {
    el.querySelectorAll('button').forEach(b => b.onclick = () => {
      ans[el.dataset.i] = +b.dataset.c;
      el.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x===b));
      const n = Object.keys(ans).length; $('#sc').textContent = `${n} av ${items.length} plassert`; $('#chk').disabled = n < items.length;
    });
  });
  $('#chk').onclick = () => {
    let r = 0;
    items.forEach(x => {
      const el = st.querySelector(`.si[data-i="${x.i}"]`), ok = ans[x.i] === x.k; if (ok) r++;
      el.classList.remove('ok','bad'); el.classList.add(ok?'ok':'bad');
      const w = el.querySelector('.why'); w.hidden = false; w.innerHTML = ok ? esc(x.why) : `<b>Riktig: ${esc(a.kat[x.k])}.</b> ${esc(x.why)}`;
      el.querySelectorAll('button').forEach(b => b.disabled = true);
    });
    const pct = 100*r/items.length; done(pct);
    $('#chk').hidden = true;
    $('#sr').innerHTML = resultBox(pct, true, `<p class="muted">${r} av ${items.length} riktige</p>`);
    $('#again').onclick = () => runSort(st,a,done);
  };
}

/* Avvikskontroll: et dokument med rader. Eleven krysser av radene som har avvik. */
function runCheck(st, a, done){
  st.innerHTML = `<p class="instr">${esc(a.instr)}</p>
    <div class="doc"><h4>${esc(a.dok)}</h4>${a.meta ? `<div class="meta">${esc(a.meta)}</div>` : ''}
    <table class="ctab"><thead><tr><th>${esc(a.kryss || 'Avvik?')}</th>${a.kolonner.map(k => `<th>${esc(k)}</th>`).join('')}</tr></thead>
    <tbody>${a.rader.map((r,i) => `<tr data-i="${i}"><td class="cb"><input type="checkbox" aria-label="Rad ${i+1}"></td>${r.c.map((c,j) => `<td data-l="${esc(a.kolonner[j] || '')}">${esc(c)}${j === r.c.length-1 ? '<div class="why" hidden></div>' : ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="row" style="margin-top:14px"><span class="spacer"></span><button class="btn yellow" id="chk">Sjekk</button></div><div id="cr"></div>`;
  $('#chk').onclick = () => {
    let r = 0;
    a.rader.forEach((row,i) => {
      const tr = st.querySelector(`tr[data-i="${i}"]`), on = tr.querySelector('input').checked, ok = on === !!row.avvik;
      if (ok) r++; tr.classList.remove('ok','bad'); tr.classList.add(ok ? 'ok' : 'bad');
      const w = tr.querySelector('.why'); if (row.f){ w.hidden = false; w.textContent = (row.avvik ? 'Avvik: ' : 'I orden: ') + row.f; }
      tr.querySelector('input').disabled = true;
    });
    const pct = 100*r/a.rader.length; done(pct);
    $('#chk').hidden = true;
    $('#cr').innerHTML = `${a.etter ? `<div class="fb" style="margin-top:12px">${esc(a.etter)}</div>` : ''}` + resultBox(pct, true, `<p class="muted">${r} av ${a.rader.length} rader vurdert riktig</p>`);
    $('#again').onclick = () => runCheck(st,a,done);
  };
}

/* Bildeoppgave: trykk på riktig område i en tegning (egne tegninger, SVG). */
function runHotspot(st, a, done){
  const qs = shuffle(a.sp); let i = 0, score = 0, first = true;
  st.innerHTML = `<p class="instr">${esc(a.instr || 'Trykk på riktig sted i tegningen.')}</p>
    <div class="row"><span class="counter" id="hc"></span><span class="spacer"></span><span class="counter" id="hs"></span></div>
    <div class="meter"><i id="hm"></i></div>
    <div class="hs-q"><span id="hq"></span><span id="hsay"></span></div>
    <div class="hs-wrap">${a.svg}</div><div id="fb"></div>`;
  const zones = [...st.querySelectorAll('[data-z]')];
  zones.forEach((z,n) => { z.setAttribute('tabindex','0'); z.setAttribute('role','button'); z.setAttribute('aria-label', 'Område ' + (n+1)); });
  const show = () => {
    const q = qs[i]; first = true;
    zones.forEach(z => z.classList.remove('hit','miss'));
    $('#hc').textContent = `Spørsmål ${i+1} av ${qs.length}`; $('#hs').textContent = `${score} riktige`;
    $('#hm').style.width = (100*i/qs.length) + '%';
    $('#hq').textContent = q.q; $('#hsay').innerHTML = sayBtn(q.q); $('#fb').innerHTML = '';
  };
  const pick = z => {
    const q = qs[i]; if (!q || $('#nx')) return;
    if (z.dataset.z === q.z){
      if (first) score++;
      zones.filter(x => x.dataset.z === q.z).forEach(x => x.classList.add('hit'));
      $('#fb').innerHTML = `<div class="fb" style="margin-top:12px"><b>Riktig!</b> ${esc(q.f||'')}</div>` + nextRow(i+1 >= qs.length);
      $('#nx').focus(); $('#nx').onclick = () => { i++; i < qs.length ? show() : fin(); };
    } else {
      first = false; z.classList.add('miss');
      $('#fb').innerHTML = `<div class="fb bad" style="margin-top:12px"><b>Ikke der.</b> Prøv et annet sted.</div>`;
    }
  };
  zones.forEach(z => { z.addEventListener('click', () => pick(z)); z.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pick(z); } }); });
  const fin = () => { const pct = 100*score/qs.length; done(pct); $('#fb').innerHTML = resultBox(pct, true, `<p class="muted">Riktig på første forsøk: ${score} av ${qs.length}</p>`); $('#again').onclick = () => runHotspot(st,a,done); };
  show();
}

/* Regneoppgaver: generatorer */
const VARER = ['vaskemiddel','kaffe','hermetikk','toalettpapir','kopipapir','hundefôr','oppvasktabletter','brus'];
const GEN = {
  /* Faste oppgaver fra en liste (a.oppg): {task, ans, unit, steps, tol} – vises i rekkefølge */
  liste(a, i){ const o = a.oppg[i % a.oppg.length]; return { task: esc(o.task), ans: o.ans, unit: esc(o.unit || ''), steps: (o.steps || []).map(esc), tol: o.tol || 0 }; },
  saldo(){ const s=rnd(8,40), inn=rnd(0,1)?rnd(5,24):0, p=rnd(2,Math.min(30,s+inn)); const v=VARER[rnd(0,VARER.length-1)];
    return { task:`En lokasjon med ${v} har <b>${s}</b> kartonger når dagen starter. I løpet av dagen ryddes <b>${inn}</b> nye kartonger inn, og det plukkes <b>${p}</b> kartonger. Hva er lagersaldoen ved slutten av dagen?`,
      ans:s+inn-p, unit:'kartonger', steps:[`Saldo = start + inn − plukket`,`${s} + ${inn} − ${p} = <b>${s+inn-p}</b> kartonger`] }; },
  bp(){ const f=rnd(1,8), l=rnd(2,10); const v=VARER[rnd(0,VARER.length-1)];
    return { task:`Regionlageret selger i gjennomsnitt <b>${f}</b> kartonger ${v} per dag. Ledetida fra bestilling til leveranse er <b>${l}</b> dager. Hvor mange kartonger skal saldoen vise når systemet foreslår ny bestilling (bestillingspunktet)? Regn uten sikkerhetslager.`,
      ans:f*l, unit:'kartonger', steps:[`Bestillingspunkt = forbruk per dag × ledetid`,`${f} × ${l} = <b>${f*l}</b> kartonger`,`Da kommer de nye varene omtrent når lageret er tomt.`] }; },
  bpsl(){ const f=rnd(2,12), l=rnd(3,12), sl=rnd(1,4)*f; const v=VARER[rnd(0,VARER.length-1)];
    return { task:`Et lager selger <b>${f}</b> kartonger ${v} per dag. Ledetida er <b>${l}</b> dager. Lageret vil ha et sikkerhetslager på <b>${sl}</b> kartonger. Hvor ligger bestillingspunktet?`,
      ans:f*l+sl, unit:'kartonger', steps:[`Forbruk i ledetida = ${f} × ${l} = ${f*l}`,`Bestillingspunkt = forbruk i ledetida + sikkerhetslager`,`${f*l} + ${sl} = <b>${f*l+sl}</b> kartonger`] }; },
  pall(){ const n=rnd(1,3)===1?33:rnd(12,66), pr=[65,75,90,100,110,120][rnd(0,5)];
    return { task:`En leveranse kommer med <b>${n}</b> europaller. Leverandøren belaster <b>${pr} kr</b> per pall i tillegg til varene. Hva er samlet pallverdi?`,
      ans:n*pr, unit:'kr', steps:[`Pallverdi = antall paller × pris per pall`,`${n} × ${pr} = <b>${(n*pr).toLocaleString('nb-NO')}</b> kr`, n===33?'(En fullastet semitrailer har plass til 33 paller i ett plan.)':''] }; },
  pallretur(){ const inn=rnd(20,40), ret=rnd(5,inn-5), pr=[65,80,100][rnd(0,2)], diff=inn-ret;
    return { task:`Du mottok <b>${inn}</b> europaller fra leverandøren, og hver pall ble fakturert med <b>${pr} kr</b>. Du sender <b>${ret}</b> paller i retur. Hvor mye skal leverandøren godskrive (trekke fra) for pallene du returnerer?`,
      ans:ret*pr, unit:'kr', steps:[`Godskriving = antall returnerte paller × pris per pall`,`${ret} × ${pr} = <b>${(ret*pr).toLocaleString('nb-NO')}</b> kr`,`Du betaler da bare for de ${diff} pallene du beholder.`] }; },
  dager(){ const lager=rnd(4,30)*2, f=rnd(2,6), l=rnd(2,8); const d=Math.floor(lager/f), ok = d > l;
    return { task:`Lagersaldoen for en vare er <b>${lager}</b> kartonger, og lageret selger <b>${f}</b> kartonger per dag. Hvor mange <b>hele dager</b> varer lageret før det er tomt? (Ledetida for ny bestilling er ${l} dager.)`,
      ans:d, unit:'dager', steps:[`Dager = saldo ÷ salg per dag`,`${lager} ÷ ${f} = ${(lager/f).toLocaleString('nb-NO',{maximumFractionDigits:1})} → <b>${d}</b> hele dager`, ok ? `Det er mer enn ledetida på ${l} dager, så det er tid til å bestille.` : `Det er ikke mer enn ledetida på ${l} dager – bestill nå!`] }; },

  /* ---- Kap 5 Sikring av last. Alle svar er hele tall (faktorer regnes i tideler for å unngå avrundingsfeil). ---- */
  tyngde(){ const kg = rnd(1,60)*25, g = GODS[rnd(0,GODS.length-1)];
    return { task:`Et kolli med ${g} veier <b>${fmt(kg)} kg</b>. Med hvor stor kraft trekker tyngdekraften kolliet ned mot lasteplanet? Regn med at 1 kg gir 10 N.`,
      ans:kg*10, unit:'N', steps:[`Kraft (N) = masse (kg) × 10`,`${fmt(kg)} × 10 = <b>${fmt(kg*10)}</b> N`] }; },
  sikrkrav(){ const v = KJORETOY[rnd(0,KJORETOY.length-1)], kg = rnd(v.min,v.max)*100, dir = ['framover','bakover','sidevegs'][rnd(0,2)];
    const f = dir === 'framover' ? v.f : 5, ans = kg*f/10;
    return { task:`Du skal frakte <b>${fmt(kg)} kg</b> gods på en ${v.n}. Hvor mange kg må lastsikringen minst kunne holde igjen <b>${dir}</b>?`,
      ans, unit:'kg', steps:[dir === 'framover' ? `Framover: ${v.f === 8 ? 'tunge kjøretøy (M2, M3, N2, N3, O3, O4) – 0,8 × vekta' : 'lettere kjøretøy – 1,0 × vekta'}` : `${dir[0].toUpperCase() + dir.slice(1)}: 0,5 × vekta for alle kjøretøy`,`${fmt(kg)} × ${tidel(f)} = <b>${fmt(ans)}</b> kg`] }; },
  friksjon(){ const kg = rnd(2,30)*100, m = [2,3,4,5,6][rnd(0,4)], N = kg*10;
    return { task:`Et kolli på <b>${fmt(kg)} kg</b> står på lasteplanet. Friksjonskoeffisienten mellom kolliet og underlaget er <b>µ = ${tidel(m)}</b>. Hvor stor kraft (N) holder friksjonen igjen?`,
      ans:kg*m, unit:'N', steps:[`Tyngde = ${fmt(kg)} kg × 10 = ${fmt(N)} N`,`Friksjonskraft = tyngde × µ`,`${fmt(N)} × ${tidel(m)} = <b>${fmt(kg*m)}</b> N`] }; },
  restkraft(){ const kg = rnd(3,30)*100, fram = rnd(0,1) === 1, krav = fram ? 8 : 5, m = fram ? [2,3,4,5,6][rnd(0,4)] : [1,2,3,4][rnd(0,3)], N = kg*10;
    return { task:`Et kolli på <b>${fmt(kg)} kg</b> står på en lastebil (N3). Friksjonen mellom kolliet og planet er <b>µ = ${tidel(m)}</b>. Hvor mange newton må du sikre med blokkering eller surring for å hindre at kolliet glir <b>${fram ? 'framover' : 'sidevegs'}</b>?`,
      ans:kg*(krav-m), unit:'N', steps:[`Tyngde = ${fmt(kg)} × 10 = ${fmt(N)} N`,`Krav ${fram ? 'framover' : 'sidevegs'} = ${fmt(N)} × ${tidel(krav)} = ${fmt(kg*krav)} N`,`Friksjonen holder = ${fmt(N)} × ${tidel(m)} = ${fmt(kg*m)} N`,`Må sikres = ${fmt(kg*krav)} − ${fmt(kg*m)} = <b>${fmt(kg*(krav-m))}</b> N`] }; },
  /* Oppslag i øvingstabellen som kapitlet sender med (a.tabell, a.friksjon). Nivå: a.medMateriale = eleven må finne µ selv. */
  overfallTabell(a){ const T = a.tabell, rader = T.rader.filter(r => r.fram), F = a.friksjon || [];
    let kg, fram, rad, mat, need, cap, ans;
    do {
      if (a.medMateriale){ mat = F[rnd(0,F.length-1)]; rad = T.rader.find(r => r.mu === mat[1]); }
      else { rad = rader[rnd(0,rader.length-1)]; mat = null; }
      fram = rnd(0,1) === 1 || !rad.side; kg = rnd(5,40)*100; need = kg; /* Kravet (0,8/0,5) er allerede regnet inn i tabellen – ikke gang vekta med det. */
      cap = fram ? rad.fram : rad.side; ans = cap ? Math.ceil(need/cap) : 0;
    } while (!cap || ans < 1 || ans > 8);
    const mu = tidel2(rad.mu), retn = fram ? 'framover' : 'sidevegs';
    return { task:`Et kolli på <b>${fmt(kg)} kg</b> skal sikres med overfallssurringer på en lastebil (N3). ${mat ? `Kontaktflaten er <b>${mat[0]}</b>.` : `Friksjonen mellom kolliet og planet er <b>µ = ${mu}</b>.`} Bruk øvingstabellen. Hvor mange overfallssurringer trenger du for å sikre <b>${retn}</b>?`,
      ans, unit:'surringer', steps:[
        ...(mat ? [`Friksjonstabellen: ${mat[0]} → µ = ${mu}`] : []),
        `Øvingstabellen, rad µ = ${mu}, kolonne ${retn}: én surring sikrer ${fmt(cap)} kg gods`,
        `Kravet (${fram ? '0,8' : '0,5'} × vekta) er allerede regnet inn i tabellen. Derfor deler du hele lastens vekt – ikke gang med ${fram ? '0,8' : '0,5'} først.`,
        `${fmt(need)} ÷ ${fmt(cap)} = ${(need/cap).toLocaleString('nb-NO',{maximumFractionDigits:2})} → rund alltid <b>opp</b>: <b>${ans}</b> surringer`] }; },
  fart(){ const v1 = [10,15,20,25,30][rnd(0,4)], k = rnd(2,3), v2 = v1*k;
    return { task:`Du kjører gjennom en krapp sving i <b>${v1} km/t</b>. Neste gang kjører du gjennom den samme svingen i <b>${v2} km/t</b>. Hvor mange ganger større blir kraften som skyver lasten utover?`,
      ans:k*k, unit:'ganger', steps:[`Kraften utover i en sving øker med farten i andre (farten ganget med seg selv).`,`Farten øker ${v2} ÷ ${v1} = ${k} ganger`,`${k} × ${k} = <b>${k*k}</b> ganger så stor kraft`] }; },
  kloss(){ const t = KLOSS[rnd(0,KLOSS.length-1)], r = rnd(t.min,t.max)*15, ans = r/t.d;
    return { task:`Du skal sikre ${t.n}. Radien er <b>${r} cm</b>. Hvor høye må klossene minst være?`,
      ans, unit:'cm', steps:[`Regel: ${t.regel}`,`${r} ÷ ${t.d} = <b>${ans}</b> cm`,'I tillegg må lasten surres.'] }; },
  /* Antall surringer når tabellverdien fra lastsikringsheftet er oppgitt i oppgaven (a.oppslag: [metode, µ, retning, tonn per surring]).
     Ikke bruk loopsurring her – den krever alltid minst to par, uansett utregning. */
  antallStropper(a){ const L = a.oppslag; let o, halv, ans;
    do { o = L[rnd(0,L.length-1)]; halv = rnd(4,48); ans = Math.ceil(Math.round(halv/2/o[3]*1e6)/1e6); } while (ans < 1 || ans > 10);
    const t = halv/2, kvot = (t/o[3]).toLocaleString('nb-NO',{maximumFractionDigits:2});
    return { task:`Lasten veier <b>${fmt(t)} tonn</b>. Du bruker ${o[0]}, og friksjonen er <b>µ = ${tidel2(o[1])}</b>. Heftet sier at én surring holder <b>${fmt(o[3])} tonn</b> ${o[2]}. Hvor mange trenger du mot å gli ${o[2]}?`,
      ans, unit:'surringer', steps:[`Antall = lastens vekt ÷ det én surring holder`,`${fmt(t)} ÷ ${fmt(o[3])} = ${kvot} → rund alltid <b>opp</b>: <b>${ans}</b>`] }; },
  perFireTonn(){ const t = rnd(3,30), ans = Math.ceil(t/4);
    return { task:`Lasten er blokkert og kan verken gli eller tippe etter tabellene. Den veier <b>${t} tonn</b>. Heftet anbefaler likevel én surring per 4 tonn fordi risting kan få lasten til å vandre. Hvor mange surringer anbefales?`,
      ans, unit:'surringer', steps:[`Antall = vekt ÷ 4, rundet opp`,`${t} ÷ 4 = ${(t/4).toLocaleString('nb-NO')} → <b>${ans}</b>`] }; }
};
const GODS = ['maskindeler','maling','fliser','sement','papir','motorolje','kopipapir','dekk'];
const KJORETOY = [{n:'lastebil (N3)',f:8,min:20,max:180},{n:'lastebil (N2)',f:8,min:10,max:60},{n:'semitrailer (O4)',f:8,min:40,max:250},{n:'varebil (N1)',f:10,min:2,max:12},{n:'tilhenger på 3 000 kg tillatt totalvekt (O2) bak en personbil',f:10,min:2,max:20}];
const KLOSS = [
  {n:'én papirrull som kan rulle i kjøreretningen', d:3, min:2, max:5, regel:'Med én eller to ruller skal klossene være minst 1/3 av radien.'},
  {n:'en kabeltrommel som kan rulle i kjøreretningen', d:5, min:2, max:8, regel:'Klosser foran og bak på minst 1/5 av trommelens radius.'},
  {n:'hjulene på en traktor som står på lasteplanet', d:3, min:2, max:5, regel:'Klosser foran og bak på alle hjul, minst 1/3 av hjulradien.'}
];
const fmt = n => n.toLocaleString('nb-NO');
const tidel2 = mu => mu.toLocaleString('nb-NO',{minimumFractionDigits:2});
const tidel = n => n === 10 ? '1,0' : (n/10).toLocaleString('nb-NO');
function runCalc(st, a, done){
  const n = a.antall || 5; let i = 0, score = 0, tryN = 0, cur;
  const draw = () => {
    cur = GEN[a.gen](a, i); tryN = 0;
    st.innerHTML = `<div class="row"><span class="counter">Oppgave ${i+1} av ${n}</span><span class="spacer"></span><span class="counter">${score} riktige</span></div>
      <div class="meter"><i style="width:${100*i/n}%"></i></div>
      <div class="calc panel"><div class="task">${cur.task}</div>
      <div class="row"><input id="in" type="text" inputmode="decimal" autocomplete="off" aria-label="Svar"><span class="unit">${cur.unit}</span>
      <button class="btn yellow" id="chk">Sjekk</button><span class="spacer"></span>${sayBtn(cur.task)}</div><div id="cf"></div></div>`;
    const inp = $('#in'); inp.focus();
    inp.onkeydown = e => { if (e.key === 'Enter') $('#chk').click(); };
    $('#chk').onclick = () => {
      if (inp.value === '') return;
      const v = Number(inp.value.replace(/\s/g,'').replace(',','.')); if (isNaN(v)) { $('#cf').innerHTML = '<div class="fb bad">Skriv inn et tall, for eksempel 2,4.</div>'; return; }
      const ok = Math.abs(v - cur.ans) <= (cur.tol || 0) + 1e-9; tryN++;
      if (ok || tryN >= 2){
        if (ok && tryN === 1) score++; else if (ok) score += 0.5;
        inp.disabled = true; $('#chk').disabled = true;
        $('#cf').innerHTML = `<div class="fb ${ok?'':'bad'}"><b>${ok ? 'Riktig!' : 'Riktig svar er ' + cur.ans.toLocaleString('nb-NO') + ' ' + cur.unit + '.'}</b>
          <ul class="steps">${cur.steps.filter(Boolean).map(s=>`<li>${s}</li>`).join('')}</ul></div>` + nextRow(i+1 >= n);
        $('#nx').focus(); $('#nx').onclick = () => { i++; i<n ? draw() : fin(); };
      } else {
        $('#cf').innerHTML = `<div class="fb bad"><b>Ikke riktig – prøv én gang til.</b> Tips: ${cur.steps[0]}</div>`;
        inp.select();
      }
    };
  };
  const fin = () => { const pct = 100*score/n; done(pct); st.innerHTML = resultBox(pct,true,`<p class="muted">Nye tall hver gang du prøver.</p>`); $('#again').onclick = () => runCalc(st,a,done); };
  draw();
}

function runCase(st, a, done){
  let i = 0, pts = 0; const N = a.steg.length;
  const draw = () => {
    const s = a.steg[i]; let first = true;
    st.innerHTML = `${i===0 ? `<div class="panel" style="margin-bottom:14px"><b>Situasjon:</b> ${esc(a.intro)}</div>` : ''}
      <div class="row"><span class="counter">Steg ${i+1} av ${N}</span></div>
      <div class="meter"><i style="width:${100*i/N}%"></i></div>
      <div class="q"><span>${esc(s.q)}</span>${sayBtn(s.q)}</div>
      <div class="opts">${shuffle(s.valg.map((v,k)=>({...v,k}))).map((v,n)=>`<button class="opt" data-k="${v.k}"><span class="k">${'ABCD'[n]}</span><span>${esc(v.t)}</span></button>`).join('')}</div><div id="fb"></div>`;
    st.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const v = s.valg[+b.dataset.k];
      b.disabled = true; b.classList.add(v.ok?'ok':'bad');
      if (v.ok){
        if (first) pts++;
        st.querySelectorAll('.opt').forEach(x=>x.disabled=true);
        $('#fb').innerHTML = `<div class="fb"><b>Godt valg.</b> ${esc(v.f)}</div>` + nextRow(i+1 >= N);
        $('#nx').onclick = () => { i++; i<N ? draw() : fin(); };
      } else {
        $('#fb').innerHTML = `<div class="fb bad"><b>Tenk en gang til.</b> ${esc(v.f)}</div>`;
      }
      first = false;
    });
  };
  const fin = () => { const pct = 100*pts/N; done(pct); st.innerHTML = resultBox(pct,true,`<p class="muted">Riktig på første forsøk i ${pts} av ${N} steg.</p>`); $('#again').onclick = () => runCase(st,a,done); };
  draw();
}

function runReflect(st, a, done){
  st.innerHTML = `<div class="q"><span>${esc(a.q)}</span>${sayBtn(a.q)}</div>
    <p class="instr">Skriv svaret ditt med egne ord. Når du er ferdig, trykker du «Sjekk svaret mitt» og krysser av for punktene du har fått med.</p>
    ${textNote()}
    <textarea id="ta" placeholder="Skriv her …">${esc(getText(a.id))}</textarea>
    <div class="row" style="margin-top:10px"><span class="counter" id="wc"></span><span class="spacer"></span>
    <button class="btn ghost" id="cp">Kopier tekst</button><button class="btn yellow" id="chk">Sjekk svaret mitt</button></div><div id="rf"></div>`;
  const ta = $('#ta'), wc = () => $('#wc').textContent = (ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0) + ' ord';
  wc(); ta.oninput = () => { wc(); setText(a.id, ta.value); };
  wireTextNote(a.id, ta);
  $('#cp').onclick = () => copyText(ta, $('#cp'));
  $('#chk').onclick = () => {
    $('#rf').innerHTML = `<div class="panel" style="margin-top:14px"><b>Dette bør et godt svar inneholde.</b> Kryss av for det du har med:
      <ul class="checks">${a.punkter.map((p,i)=>`<li><label><input type="checkbox" data-i="${i}"><span>${esc(p)}</span></label></li>`).join('')}</ul>
      <div class="row" style="margin-top:12px"><span class="counter" id="rc">0 av ${a.punkter.length}</span><span class="spacer"></span><button class="btn" id="reg">Registrer</button></div><div id="rr"></div></div>`;
    const boxes = st.querySelectorAll('.checks input');
    boxes.forEach(b => b.onchange = () => $('#rc').textContent = `${[...boxes].filter(x=>x.checked).length} av ${a.punkter.length}`);
    $('#reg').onclick = () => {
      const n = [...boxes].filter(x=>x.checked).length, pct = 100*n/a.punkter.length; done(pct);
      $('#rr').innerHTML = `<div class="fb ${pct>=60?'':'bad'}" style="margin-top:12px"><b>${n} av ${a.punkter.length} punkter.</b> ${pct>=80?'Et grundig svar!':'Legg til punktene du mangler i teksten din, så har du et komplett svar.'} Husk å ta med teksten i <a href="#/rapport">fremdriftsrapporten</a> hvis læreren skal se den.</div>`;
    };
  };
}

/* 3D-øvelse på egen side (spill/ eller 3d/). Siden lagrer resultatet selv med 3d/felles/til-fremdrift.js,
   under aktivitetens id, så det teller i fremdriften som andre aktiviteter. */
function runSpill3d(st, a){
  const b = ctx && ctx.store.best[a.id], l = ctx && ctx.store.log[a.id], tekst = ctx ? getText(a.id).trim() : '';
  st.innerHTML = `<div class="panel" data-spill3d><p style="margin-top:0">${esc(a.intro)}</p>
    ${b != null ? `<div class="fb" style="margin:12px 0"><b>Beste resultat: ${b} %</b>${l && l.n > 1 ? ' · ' + l.n + ' forsøk' : ''}. Det er lagret i fremdriften din.</div>` : '<p class="muted">Ikke gjort ennå. Resultatet lagres i fremdriften din når du er ferdig.</p>'}
    ${tekst ? `<p class="small" style="white-space:pre-wrap;overflow-wrap:anywhere"><b>Du skrev:</b> ${esc(tekst)}</p>` : ''}
    <div class="row" style="margin-top:12px"><a class="btn yellow" href="${esc(a.url)}">${b != null ? 'Prøv igjen i 3D →' : 'Start 3D-øvelsen →'}</a></div>
    ${a.poeng ? `<p class="small muted" style="margin-bottom:0">${esc(a.poeng)}</p>` : ''}</div>`;
}

function runVoks(st, a, done){
  const all = a.tekst.join(' ');
  st.innerHTML = `<div class="row" style="margin-bottom:8px"><span class="ftag">Voks · 60 sekunder</span><span class="spacer"></span>${sayBtn(all)}</div>
    <div class="panel voks-text">${a.tekst.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <h3 style="font-size:22px;margin-top:18px">Tenk over</h3>
    ${a.sporsmal.map((q,i) => `<div class="voks-q">${i+1}. ${esc(q)}</div>`).join('')}
    <p class="instr" style="margin-top:8px">Du kan skrive ned tankene dine, men du må ikke. Snakk gjerne med en medelev i stedet.</p>
    ${textNote()}
    <textarea id="ta" placeholder="Mine tanker (valgfritt) …" style="min-height:110px">${esc(getText(a.id))}</textarea>
    <div class="row" style="margin-top:10px"><span class="spacer"></span><button class="btn ghost" id="cp">Kopier tekst</button></div>
    <div class="voks-do"><b>Ta med deg:</b> ${esc(a.handling)}</div>
    <div class="row" style="margin-top:16px"><span class="spacer"></span><button class="btn yellow" id="fin">Ferdig – jeg har tenkt over dette</button></div><div id="vr"></div>`;
  const ta = $('#ta');
  ta.oninput = () => setText(a.id, ta.value);
  wireTextNote(a.id, ta);
  $('#cp').onclick = () => copyText(ta, $('#cp'));
  $('#fin').onclick = () => { done(100); $('#vr').innerHTML = '<div class="fb" style="margin-top:12px"><b>Bra!</b> Voks handler om små steg. Prøv «Ta med deg» denne uka.</div>'; };
}

function runSim(st, a, done){
  const DAYS = 20, LEAD = 3, QTY = 12, SALE = [1,2,3];
  let day, stock, pending, lost, hist, log;
  const reset = () => { day=1; stock=10; pending=[]; lost=0; hist=[10]; log=[]; draw(); };
  const draw = () => {
    const onOrder = pending.length > 0;
    st.innerHTML = `<p class="instr">Du styrer lageret for én vare i ${DAYS} dager. Butikkene kjøper 1–3 kartonger per dag (snitt 2). Ledetida er ${LEAD} dager, og du bestiller ${QTY} kartonger om gangen. Målet er å <b>aldri gå tom</b> – men uten å fylle lageret for mye.</p>
      <div class="simgrid">
        <div class="stat"><div class="v">${Math.min(day,DAYS)}</div><div class="l">Dag av ${DAYS}</div></div>
        <div class="stat"><div class="v">${stock}</div><div class="l">Lagersaldo</div></div>
        <div class="stat"><div class="v">${onOrder ? 'Dag ' + pending[0] : '–'}</div><div class="l">Bestilling kommer</div></div>
        <div class="stat"><div class="v" style="color:${lost?'var(--bad)':'inherit'}">${lost}</div><div class="l">Tapt salg (kartonger)</div></div>
      </div>
      <svg class="chart" viewBox="0 0 400 170" preserveAspectRatio="none" aria-label="Lagersaldo per dag">${chart()}</svg>
      <div class="row" style="margin-top:12px">
        <button class="btn ghost" id="ord" ${onOrder||day>DAYS?'disabled':''}>Bestill ${QTY} kartonger</button>
        <span class="spacer"></span><button class="btn yellow step-next" id="nx" ${day>DAYS?'disabled':''}>Neste dag →</button></div>
      <ul class="log">${log.slice().reverse().map(l=>`<li>${l}</li>`).join('')}</ul><div id="sres"></div>`;
    $('#ord').onclick = () => { pending = [day + LEAD]; log.push(`Dag ${day}: Bestilte ${QTY} kartonger (saldo ${stock}).`); draw(); };
    $('#nx').onclick = step;
    if (day > DAYS) finish();
  };
  const chart = () => {
    const max = 30, w = 400, h = 170, dx = w/DAYS;
    const y = v => h - 8 - (Math.min(v,max)/max)*(h-16);
    const pts = hist.map((v,i)=>`${(i*dx).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    return `<line x1="0" x2="${w}" y1="${y(6)}" y2="${y(6)}" stroke="var(--n3)" stroke-dasharray="4 4" stroke-width="1.5"/>
      <text x="${w-4}" y="${y(6)-4}" text-anchor="end" font-size="11" fill="var(--n3)">bestillingspunkt uten buffer = 2 × 3 = 6</text>
      <line x1="0" x2="${w}" y1="${y(0)}" y2="${y(0)}" stroke="var(--bad)" stroke-width="1"/>
      <polyline points="${pts}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>
      ${hist.map((v,i)=>`<circle cx="${i*dx}" cy="${y(v)}" r="3" fill="${v===0?'var(--bad)':'var(--yellow)'}"/>`).join('')}`;
  };
  const step = () => {
    if (pending[0] === day){ stock += QTY; pending = []; log.push(`Dag ${day}: ${QTY} kartonger kom inn.`); }
    const d = SALE[rnd(0,2)], sold = Math.min(d, stock);
    stock -= sold;
    if (sold < d){ lost += d - sold; log.push(`Dag ${day}: Butikkene ville ha ${d}, men bare ${sold} fantes. Tomt!`); }
    else log.push(`Dag ${day}: Solgte ${d}. Saldo ${stock}.`);
    hist.push(stock); day++; draw();
  };
  const finish = () => {
    const avg = hist.reduce((s,v)=>s+v,0)/hist.length;
    let pct = 100 - lost*12 - Math.max(0, avg-12)*3; pct = Math.max(0, Math.min(100, pct));
    done(pct);
    $('#sres').innerHTML = `<div class="panel" style="margin-top:14px"><b>Ferdig!</b> Tapt salg: ${lost} kartonger. Gjennomsnittlig lagersaldo: ${avg.toFixed(1)} kartonger. Poeng: ${Math.round(pct)} %.
      <p class="small" style="margin:8px 0 0">Tips: Med salg på ca. 2 per dag og ledetid 3 dager bør du bestille når saldoen er rundt 2 × 3 = 6. Fordi salget svinger (opptil 3 per dag), trenger du i tillegg et lite <b>sikkerhetslager</b> – bestill når saldoen er 8–9.</p>
      <div class="row" style="margin-top:10px"><span class="spacer"></span><button class="btn" id="again">Spill igjen</button></div></div>`;
    $('#again').onclick = reset;
  };
  reset();
}

/* =================== ØVELSESBANK (type 'bank') ===================
   En liste med oppgaver som vises samtidig, slik at eleven ser hele banken og velger selv.
   a.oppg: [{ k:'mc'|'num'|'open', q, o, r, ans, tol, u, s (side i heftet), h (hint), f (forklaring), tema, film ({ tittel, url }, valgfri) }]
   Valgfritt: a.kilde (f.eks. 'Boka') erstatter ordet «Heftet» i sidehenvisningene, og a.rundOpp:false fjerner
   påminnelsen om å runde opp antall stropper (den gjelder lastsikring). 
   Valgfritt: a.lenker:true gir hver oppgave «Åpne som egen side» og «Kopier lenke» (#/tema/del/nr),
   slik at læreren kan lenke til én oppgave fra Teams. Lenken #/tema/del/nr virker for alle oppgavelister.
   Status per oppgave lagres i store.bank; resultatet (andel klart) registreres på aktiviteten. */
const bankFilter = { tema: '', apne: false };
/* Oppgavetekst i lister: første linje i STORE BOKSTAVER blir tittel, «Ord:» og «1.» først på en linje blir fete. */
function bankTekst(q, nr){
  const linjer = String(q).split('\n');
  const erTittel = linjer.length > 1 && /[A-ZÆØÅ]/.test(linjer[0]) && linjer[0] === linjer[0].toUpperCase();
  const fet = l => { const e = esc(l);
    const m = e.match(/^(\d+\.|[A-ZÆØÅ][a-zæøå]+(?: [a-zæøå]+)?:)(\s.*)?$/);
    return m ? `<b>${m[1]}</b>${m[2] || ''}` : e; };
  const nrHtml = `<b class="bank-nr">${nr}.</b> `;
  const tittel = erTittel ? `<span class="bank-qtittel">${nrHtml}${esc(linjer.shift())}</span>` : '';
  const kropp = linjer.map(fet).join('<br>');
  return tittel + (erTittel ? `<span class="bank-qkropp">${kropp}</span>` : `<span class="bank-qkropp">${nrHtml}${kropp}</span>`);
}
const tall = v => Number(String(v).replace(/\s/g,'').replace(',','.'));
const bankKlart = (a, st) => a.oppg.filter((o,i) => { const x = st[a.id + '#' + i]; return x && (x.ok || (o.k === 'open' && x.self === 'ja')); }).length;
function stokkFast(n, seed){ const ix = [...Array(n).keys()]; let h = seed * 9301 + 49297; for (let i = n - 1; i > 0; i--){ h = (h * 9301 + 49297) % 233280; const j = Math.floor(h / 233280 * (i + 1)); [ix[i], ix[j]] = [ix[j], ix[i]]; } return ix; }
function runBank(st, a, done, opt){
  opt = opt || {};
  const enkelt = Number.isInteger(opt.enkelt) ? opt.enkelt : null;
  const lenkeHash = i => `#/${opt.temaId}/${a.id}/${i + 1}`;
  const visLenker = !!(a.lenker && opt.temaId);
  const store = ctx.store; store.bank = store.bank || {};
  const B = store.bank, key = i => a.id + '#' + i, total = a.oppg.length;
  const lagre = () => TLL.skrivLager(ctx.kapId, store);
  let forrige = bankKlart(a, B);
  const oppdater = () => {
    const n = bankKlart(a, B);
    if (n !== forrige){ forrige = n; done(100 * n / total); } else lagre();
    const pr = st.querySelector('.bank-prog'); if (pr) pr.innerHTML = progHtml(n);
  };
  const progHtml = n => `<div class="row"><span class="counter">${n} av ${total} oppgaver klart</span></div><div class="meter"><i style="width:${100*n/total}%"></i></div>`;
  const temaer = [...new Set(a.oppg.map(o => o.tema).filter(Boolean))];
  const KILDE = a.kilde || 'Heftet', kildeLite = KILDE.charAt(0).toLowerCase() + KILDE.slice(1);
  // Valgfritt o.film = { tittel, url }: knapp som åpner filmen i ny fane (bare https:// eller /-lenker)
  const filmKnapp = o => (o.film && /^(https:\/\/|\/)/.test(o.film.url || '')) ? `<p class="bank-film"><a class="btn ghost" href="${esc(o.film.url)}" target="_blank" rel="noopener" aria-label="Se filmen: ${esc(o.film.tittel || 'film')} (åpnes i ny fane)">▶ Se filmen: ${esc(o.film.tittel || 'film')} ↗</a></p>` : '';
  const side = o => o.s ? `<span class="tag">${esc(KILDE)} ${/^\d/.test(o.s) ? 's. ' : ': '}${esc(o.s)}</span>` : '';
  const kort = (o, i) => {
    const x = B[key(i)] || {}, klart = x.ok || (o.k === 'open' && x.self === 'ja');
    let kropp;
    if (o.k === 'mc'){
      const ord = stokkFast(o.o.length, i + 7 * total);
      kropp = `<div class="opts">${ord.map((k,n) => `<button class="opt" data-k="${k}"><span class="k">${'ABCDE'[n]}</span><span>${esc(o.o[k])}</span></button>`).join('')}</div>`;
    } else if (o.k === 'num'){
      kropp = `<div class="row bank-num"><input type="text" inputmode="decimal" autocomplete="off" aria-label="Svar på oppgave ${i+1}" value="${esc(x.v != null ? x.v : '')}"><span class="unit">${esc(o.u || '')}</span><button class="btn yellow" data-chk>Sjekk</button><button class="btn ghost" data-hint>Hint</button></div>`;
    } else {
      kropp = `<textarea placeholder="Skriv svaret ditt her …" style="min-height:110px">${esc(getText(a.id + '-' + i))}</textarea>
        <div class="row" style="margin-top:10px"><button class="btn yellow" data-sol>Vis løsningsforslag</button></div>`;
    }
    if (o.k === 'mc') kropp += `<div class="row" style="margin-top:10px"><button class="btn ghost" data-hint>Hint</button></div>`;
    return `<article class="panel bank-q${klart ? ' klart' : ''}" data-i="${i}">
      <div class="bank-meta">${o.tema ? `<span class="tag">${esc(o.tema)}</span>` : ''}${side(o)}${klart ? '<span class="tag bank-ok">✓ Klart</span>' : ''}</div>
      <div class="q"><span class="bank-qtekst">${bankTekst(o.q, i + 1)}</span>${sayBtn(o.q)}</div>
      ${filmKnapp(o)}${kropp}<div class="bank-fb"></div>${visLenker ? `<div class="bank-lenker">${enkelt === null ? `<a href="${lenkeHash(i)}">Åpne som egen side →</a>` : ''}<button type="button" class="btn ghost" data-copy aria-label="Kopier lenke til oppgave ${i+1}">Kopier lenke</button></div>` : ''}</article>`;
  };
  const tegn = () => {
    if (enkelt !== null){
      st.innerHTML = `${a.oppg[enkelt].k === 'open' ? textNote() : ''}<div class="bank-list">${kort(a.oppg[enkelt], enkelt)}</div>`;
      st.querySelectorAll('.bank-q').forEach(koble);
      return;
    }
    const vis = a.oppg.map((o,i) => i).filter(i => {
      const o = a.oppg[i], x = B[key(i)] || {};
      if (bankFilter.tema && o.tema !== bankFilter.tema) return false;
      if (bankFilter.apne && (x.ok || (o.k === 'open' && x.self === 'ja'))) return false;
      return true;
    });
    st.innerHTML = `${a.intro ? `<p class="instr">${esc(a.intro)}</p>` : ''}
      <div class="bank-prog">${progHtml(bankKlart(a, B))}</div>
      <div class="row bank-filter">
        ${temaer.length > 1 ? `<label class="small">Tema <select data-tema><option value="">Alle temaer</option>${temaer.map(x => `<option ${x === bankFilter.tema ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label>` : ''}
        <label class="small"><input type="checkbox" data-apne ${bankFilter.apne ? 'checked' : ''}> Vis bare oppgaver jeg ikke har klart</label>
        <span class="spacer"></span><span class="counter">${vis.length} oppgaver vises</span>
      </div>
      ${vis.some(i => a.oppg[i].k === 'open') ? textNote() : ''}
      <div class="bank-list">${vis.length ? vis.map(i => kort(a.oppg[i], i)).join('') : '<p class="muted">Ingen oppgaver her. Bra jobba!</p>'}</div>`;
    const ts = st.querySelector('[data-tema]'); if (ts) ts.onchange = () => { bankFilter.tema = ts.value; tegn(); };
    st.querySelector('[data-apne]').onchange = e => { bankFilter.apne = e.target.checked; tegn(); };
    st.querySelectorAll('.bank-q').forEach(koble);
  };
  const koble = el => {
    const i = +el.dataset.i, o = a.oppg[i], fb = el.querySelector('.bank-fb');
    const x = () => (B[key(i)] = B[key(i)] || { forsok: 0 });
    const vis = (cls, html) => { fb.innerHTML = `<div class="fb ${cls}">${html}</div>`; };
    const merk = () => { el.classList.add('klart'); const m = el.querySelector('.bank-meta'); if (!m.querySelector('.bank-ok')) m.insertAdjacentHTML('beforeend', '<span class="tag bank-ok">✓ Klart</span>'); };
    const cb = el.querySelector('[data-copy]');
    if (cb) cb.onclick = async () => {
      const url = location.origin + location.pathname + lenkeHash(i);
      try { await navigator.clipboard.writeText(url); cb.textContent = 'Lenken er kopiert ✓'; }
      catch (e){ cb.textContent = url; }
      setTimeout(() => { cb.textContent = 'Kopier lenke'; }, 2500);
    };
    const hb = el.querySelector('[data-hint]');
    if (hb) hb.onclick = () => { if (!el.querySelector('.bank-hint')) fb.insertAdjacentHTML('beforebegin', `<div class="fb bank-hint">💡 ${esc(o.h || ('Se ' + kildeLite + ': ' + o.s))}</div>`); };
    const fasit = () => o.k === 'mc' ? esc(o.o[o.r]) : `${String(o.ans).replace('.', ',')} ${esc(o.u || '')}`;
    const feil = s => { const n = s.forsok; vis('bad', `<b>Ikke helt.</b> Prøv igjen. Bruk hintet eller se i ${esc(kildeLite)}${o.s && /^\d/.test(o.s) ? ' på s. ' + esc(o.s) : ''}.${o.k === 'num' && a.rundOpp !== false ? ' Husk å runde <b>opp</b> når du teller stropper.' : ''}${n >= 2 ? ` <button class="btn ghost" data-fasit style="margin-top:8px">Vis riktig svar</button>` : ''}`);
      const fb2 = fb.querySelector('[data-fasit]'); if (fb2) fb2.onclick = () => vis('', `<b>Riktig svar:</b> ${fasit()}<br>${esc(o.f || '')}`); };
    if (o.k === 'mc'){
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const s = x(), k = +b.dataset.k, ok = k === o.r; s.forsok++; s.v = k; if (ok) s.ok = true;
        el.querySelectorAll('.opt').forEach(y => y.classList.remove('ok', 'bad')); b.classList.add(ok ? 'ok' : 'bad');
        if (ok){ vis('', `<b>Riktig!</b> ${esc(o.f || '')}`); merk(); } else feil(s);
        oppdater();
      });
    } else if (o.k === 'num'){
      const inp = el.querySelector('input'), chk = () => {
        if (inp.value.trim() === '') return;
        const v = tall(inp.value); if (isNaN(v)){ vis('bad', 'Skriv inn et tall, for eksempel 2,4.'); return; }
        const s = x(), ok = Math.abs(v - o.ans) <= (o.tol || 0) + 1e-9; s.forsok++; s.v = inp.value; if (ok) s.ok = true;
        if (ok){ vis('', `<b>Riktig!</b> ${esc(o.f || '')}`); merk(); } else feil(s);
        oppdater();
      };
      el.querySelector('[data-chk]').onclick = chk; inp.onkeydown = e => { if (e.key === 'Enter') chk(); };
    } else {
      const ta = el.querySelector('textarea'), tid = a.id + '-' + i;
      ta.addEventListener('input', () => setText(tid, ta.value));
      const sol = () => {
        const cur = (B[key(i)] || {}).self;
        fb.innerHTML = `<div class="fb"><b>Løsningsforslag</b><br>${esc(o.f || '').replace(/\n/g,'<br>')}</div>
          <p class="small muted" style="margin:10px 0 6px">Sammenlign med svaret ditt. Fikk du det til?</p>
          <div class="row">${[['ja','Ja'],['delvis','Delvis'],['nei','Ikke ennå']].map(([k,t]) => `<button class="btn ${cur === k ? 'yellow' : 'ghost'}" data-self="${k}">${t}</button>`).join('')}</div>`;
        fb.querySelectorAll('[data-self]').forEach(b => b.onclick = () => { x().self = b.dataset.self; if (b.dataset.self === 'ja') merk(); else { el.classList.remove('klart'); const t = el.querySelector('.bank-ok'); if (t) t.remove(); } sol(); oppdater(); });
      };
      el.querySelector('[data-sol]').onclick = () => {
        if (ta.value.trim().length < 15){ vis('bad', 'Skriv ditt eget svar først – minst et par setninger. Du lærer mer av å sammenligne.'); return; }
        sol();
      };
    }
  };
  tegn();
}

const RUN = {flash:runFlash, quiz:runQuiz, tf:runTF, fill:runFill, match:runMatch, order:runOrder, sort:runSort, check:runCheck, hotspot:runHotspot, calc:runCalc, case:runCase, reflect:runReflect, sim:runSim, voks:runVoks, bank:runBank, spill3d:runSpill3d};

/* =================== INNLEVERING (felles) ===================
   Samme skjema og samme PDF-mal for fremdrift, kapittelprøve og exit ticket (avtalt med Jarle 10.12.2026).
   valg.innlevering: 'fremdrift' (standard) | 'prove' | 'exit'. valg.prove: prøven som leveres.
   valg.exit(): gir { sp: [[spørsmål, svar]], dato } når eleven trykker. Fremdriften gjelder bare dette kapitlet,
   med mindre eleven krysser av for «alle kapitler». */
const INNLEVERING = {
  fremdrift: { h: 'Lever fremdriften din til læreren', p: 'PDF-en viser hva du har gjort i dette kapitlet, hva som gjenstår, hva du bør øve mer på, prøvene du har tatt og det du har skrevet.', fil: 'fremdrift' },
  prove: { h: 'Lever prøven til læreren', p: 'PDF-en viser resultatet, hvordan det gikk i hvert tema og alle spørsmålene med svarene dine.', fil: 'prove' },
  exit: { h: 'Lever exit ticket', p: 'PDF-en viser spørsmålene og svarene dine.', fil: 'exitticket' }
};
function rapportSkjema(el, tilbake, valg){
  valg = valg || {};
  const type = INNLEVERING[valg.innlevering] ? valg.innlevering : 'fremdrift', T = INNLEVERING[type];
  let navn = '', klasse = '';
  try { const p = JSON.parse(TLL.ls.get('tll-elev') || '{}'); navn = p.navn || ''; klasse = p.klasse || ''; } catch(e){}
  const harMinne = Object.values(mem).some(m => Object.values(m || {}).some(v => v && v.trim()));
  el.innerHTML = `<div class="panel rap lever-${type}">
    <h3 style="font-size:22px">${T.h}</h3>
    <p>${T.p} Den lages her på PC-en og sendes ikke noe sted før du selv leverer den i Teams.</p>
    <div class="rap-felt"><div><label for="rn">Fornavn og første bokstav i etternavnet</label><input type="text" id="rn" value="${esc(navn)}" placeholder="F.eks. Ola N." autocomplete="off"></div>
    <div><label for="rk">Klasse</label><input type="text" id="rk" value="${esc(klasse)}" placeholder="F.eks. 2TLLB" autocomplete="off"></div></div>
    ${type === 'fremdrift' ? `<div class="choice" style="margin-top:12px"><label><input type="checkbox" id="rt" checked><span><b>Ta med det jeg har skrevet</b> i skriveoppgaver, Voks og exit ticket${harMinne ? '' : ctx && ctx.store.saveText ? '' : ' (bare tekst som fortsatt er åpen på denne PC-en)'}.</span></label>
      ${ctx && ctx.kapId ? `<label><input type="checkbox" id="ra"><span><b>Ta med alle kapitler</b> (bare når læreren ber om en samlet rapport, f.eks. ved termin).</span></label>` : ''}</div>` : ''}
    <div class="row" style="margin-top:12px"><button class="btn yellow" id="rdl">Last ned PDF</button><button class="btn ghost" id="rcode">Vis som tekstkode</button></div>
    <div id="rout" aria-live="polite"></div>
    <details class="steps-teams-d"><summary>Slik leverer du i Teams</summary><ol class="steps-teams">
      <li>Åpne oppgaven læreren har gitt i Teams (under <b>Oppgaver</b>).</li>
      <li>Trykk <b>Legg til arbeid</b> og <b>Last opp fra denne enheten</b>. Velg PDF-en som ender på «${T.fil}-navnet-ditt-dato.pdf» (ligger i Nedlastinger).</li>
      <li>Trykk <b>Lever inn</b>.</li>
      <li>Får du ikke lastet opp filen? Trykk «Vis som tekstkode», kopier koden og lim den inn i oppgaven eller i en melding til læreren.</li>
    </ol></details>
    ${tilbake ? `<p style="margin-top:14px"><a href="${tilbake}">← Tilbake</a></p>` : ''}
  </div>`;
  const lag = () => {
    const n = $('#rn').value.trim(), k = $('#rk').value.trim();
    if (!n){ $('#rout').innerHTML = '<div class="fb bad" style="margin-top:10px">Skriv navnet ditt først, så læreren vet hvem det er fra.</div>'; $('#rn').focus(); return null; }
    TLL.ls.set('tll-elev', JSON.stringify({ navn: n, klasse: k }));
    const exit = type === 'exit' && valg.exit ? valg.exit() : null;
    if (type === 'exit' && (!exit || !exit.sp.some(x => x[1].trim()))){ $('#rout').innerHTML = '<div class="fb bad" style="margin-top:10px">Svar på spørsmålene før du leverer.</div>'; return null; }
    return TLL.lagRapport({ navn: n, klasse: k, kapittelId: ctx?.kapId, medTekst: type !== 'fremdrift' || $('#rt').checked,
      alle: !!($('#ra') && $('#ra').checked), minne: mem, innlevering: type, prove: valg.prove, exit });
  };
  const nedlasting = $('#rdl'), tekstkode = $('#rcode'), status = $('#rout');
  nedlasting.onclick = async () => {
    const r = lag();
    if (!r) return;
    nedlasting.disabled = tekstkode.disabled = true;
    status.textContent = 'Lager PDF …';
    try {
      await TLL.lastNed(r);
      status.innerHTML = `<div class="fb" style="margin-top:10px">PDF-en <b>${esc(TLL.filnavn(r))}</b> er klar i Nedlastinger. Lever den i Teams.</div>`;
    } catch {
      status.innerHTML = '<div class="fb bad" style="margin-top:10px">PDF-en kunne ikke lages. Prøv igjen, eller bruk «Vis som tekstkode».</div>';
    } finally {
      nedlasting.disabled = tekstkode.disabled = false;
    }
  };
  tekstkode.onclick = () => { const r = lag(); if (!r) return;
    status.innerHTML = `<p class="small" style="margin-top:10px">Kopier hele koden og lim den inn i Teams:</p><textarea class="codebox" id="rc" readonly>${esc(TLL.rapportKode(r))}</textarea><div class="row"><button class="btn ghost" id="rcp">Kopier koden</button></div>`;
    $('#rcp').onclick = () => copyText($('#rc'), $('#rcp')); };
}

/* =================== KAPITTELSIDE =================== */
function bootKapittel(){
  const K = TLL.kapitler[document.body.dataset.kapittel];
  const app = $('#app');
  if (!K){ app.innerHTML = '<p>Fant ikke kapitteldata.</p>'; return; }
  let store = TLL.lesLager(K.id);
  ctx = { kapId: K.id, store };
  const save = () => TLL.skrivLager(K.id, store);
  /* 3D-øvelsene lagrer fra en annen side. Hent inn det nye, så det ikke blir overskrevet herfra. */
  const friskOpp = () => { const ny = TLL.lesLager(K.id); Object.keys(store).forEach(k => delete store[k]); Object.assign(store, ny); if (!$('#stage') || document.querySelector('[data-spill3d]')) route(); };
  addEventListener('storage', e => { if (e.key === 'tll-' + K.id && e.newValue) friskOpp(); });
  addEventListener('pageshow', e => { if (e.persisted) friskOpp(); });
  const KN = esc(K.kortnavn || ('Kap ' + K.nr));
  const visible = a => !a.nivaa || store.lvl === 0 || a.nivaa === store.lvl;
  const aktiviteter = t => FASER.flatMap(f => t.aktiviteter.filter(a => visible(a) && faseAv(a) === f.id));
  const temaNavn = t => `${esc(t.lok)} – ${esc(t.tittel)}`;
  /* Valgfritt: K.oppsett = 'fokus' gir en enklere kapittelside – én «Start/Fortsett»-knapp, temaene som en liste,
     og nivået velges inne i hvert tema. Prøves først i kap 5. Kapitler uten feltet ser ut som før. */
  const FOKUS = K.oppsett === 'fokus';
  if (FOKUS) document.body.classList.add('oppsett-fokus');

  const LEVEL_HELP = {0:'Alle: vis aktiviteter fra alle nivåene. Du kan velge ett nivå for å få færre aktiviteter om gangen.',1:'Nybegynner: bli kjent med begrepene.',2:'Trygg: bruk kunnskapen i praktiske oppgaver.',3:'Ekspert: begrunn valg og løs mer sammensatte oppgaver.'};
  function renderLevels(){
    const help = $('#level-help'); if (help) help.textContent = LEVEL_HELP[store.lvl] + ' Velg oppgaver som passer det du vil øve på. Du kan bytte når du vil.';
    const cols = {0:'var(--yellow)',1:'var(--n1)',2:'var(--n2)',3:'var(--n3)'};
    $('#levels').innerHTML = [1,2,3,0].map(n =>
      `<button data-lvl="${n}" title="${LEVEL_HELP[n]}" aria-pressed="${store.lvl===n}"><span class="dot" style="background:${cols[n]}"></span>${n===0?'Alle':NIVA[n]}</button>`).join('');
    $('#levels').querySelectorAll('button').forEach(b => b.onclick = () => { store.lvl = +b.dataset.lvl; save(); renderLevels(); route(); });
  }
  function header(crumbs, title, sub, showKm){
    $('#hdr').innerHTML = `
      <a class="brandlink" href="../../"><span class="bm">TLL</span>TLLfluenseren</a>
      <div class="crumbs"><a href="../">${esc(K.fag)}</a> <span>›</span> ${crumbs}</div>
      <h1>${title}</h1>
      ${sub ? `<div class="sub">${sub}</div>` : ''}
      ${showKm ? [].concat(K.kompetansemal).map(m => `<div class="km"><b>Kompetansemål</b><span>${esc(m.tekst)} <span style="opacity:.7">(${esc(m.kode)})</span></span></div>`).join('') : ''}`;
    // Fokus-oppsett: nivålinjen er skjult, så lyst/mørkt-knappen flyttes opp i toppfeltet
    if (FOKUS && themeBtn){ themeBtn.classList.add('hdr-tema'); $('#hdr').appendChild(themeBtn); }
  }
  /* Fokus-oppsett: nivået velges inne i temaet, etter læringsmålene */
  const NIVA_VALG = [[1,'Nytt for meg','Start med begrepene og enkle oppgaver.'],[2,'Kan litt','Bruk kunnskapen i praktiske oppgaver.'],[3,'Kan det godt','Begrunn valg og løs sammensatte oppgaver.']];
  function nivaValg(){
    if (!FOKUS) return '';
    return `<section class="panel fokus-niva" aria-labelledby="niva-h"><h2 id="niva-h">Hvor trygg er du på dette temaet?</h2>
      <p class="muted small">Velg ett nivå, så ser du bare oppgavene som passer. Du kan bytte når du vil.</p>
      <div class="fokus-niva-valg" role="group" aria-label="Velg nivå">${NIVA_VALG.map(([n,navn,tekst]) =>
        `<button type="button" class="n${n}" data-lvl="${n}" aria-pressed="${store.lvl===n}"><b><span class="dot" aria-hidden="true"></span>${navn}</b><span>${tekst}</span></button>`).join('')}</div>
      <button type="button" class="fokus-alle" data-lvl="0" aria-pressed="${store.lvl===0}">${store.lvl===0 ? 'Du ser oppgaver fra alle nivåene' : 'Vis oppgaver fra alle nivåene'}</button></section>`;
  }
  function koblNivaValg(){
    if (!FOKUS) return;
    app.querySelectorAll('.fokus-niva [data-lvl]').forEach(b => b.onclick = () => {
      store.lvl = +b.dataset.lvl; save(); renderLevels();
      const y = window.scrollY; route(); window.scrollTo(0, y);
      const f = app.querySelector(`.fokus-niva [data-lvl="${store.lvl}"]`); if (f) f.focus({preventScroll: true});
    });
  }
  $('#ftr').innerHTML = K.fotnote || `${esc(K.fag)} · Kapittel ${K.nr}. Tekster, oppgaver og tegninger er egenprodusert. Fagstoff fra <a href="${K.ressurser.ndlaEmne}" target="_blank" rel="noopener">NDLA</a> er lenket til, ikke kopiert. Kompetansemål fra Utdanningsdirektoratet (NLOD). Henvisninger til lærebok og arbeidsbok gjelder sidetall og oppgavenummer i elevens egne bøker. Resultater lagres bare i nettleseren på denne enheten – <a href="#/lagring">les om lagring</a> · <a href="#/rapport">lever fremdrift</a>.`;

  const temaProg = t => { const acts = aktiviteter(t); return { done: acts.filter(a => store.best[a.id] != null).length, total: acts.length }; };
  const done = id => pct => { TLL.registrerResultat(K.id, store, id, pct); };

  function pageHome(){
    header(`<span>${esc(K.kortnavn || 'Kapittel ' + K.nr)}</span>`, K.kortnavn ? esc(K.tittel) : `Kap ${K.nr} · ${esc(FOKUS && K.kortTittel || K.tittel)}`, esc(K.ingress), !FOKUS);
    const r = K.ressurser;
    const forsteTema = K.temaer[0];
    // Temaer merket ovelsesbank: true vises i egen seksjon (jobbes med hele skoleåret), ikke i «Velg tema»
    const vanlige = K.temaer.filter(t => !t.ovelsesbank);
    const banker = K.temaer.filter(t => t.ovelsesbank);
    const alle = vanlige.reduce((s,t) => { const p = temaProg(t); return { d: s.d + p.done, n: s.n + p.total }; }, { d: 0, n: 0 });
    const temakort = (t, ekstraKlasse) => { const p = temaProg(t); return `
        <a class="tcard${ekstraKlasse || ''}" href="#/${t.id}">
          <div class="lab"><span class="lok">${esc(t.lok)}</span><span class="bars"></span></div>
          <div class="body"><h3>${esc(t.tittel)}</h3><p>${esc(t.kort)}</p>
            <div class="progtxt">${p.done} av ${p.total} aktiviteter gjort</div>
            <div class="prog"><i style="width:${p.total?100*p.done/p.total:0}%"></i></div></div>
        </a>`; };
    const ferdigT = t => { const p = temaProg(t); return p.total > 0 && p.done >= p.total; };
    const nesteT = vanlige.find(t => !ferdigT(t));
    const startet = Object.keys(store.best).length > 0;
    const nFerdig = vanlige.filter(ferdigT).length;
    const AP = K.avsluttendeProve;
    const apKort = !AP ? '' : `<a class="tcard" href="#/avsluttende-prove">
          <div class="lab"><span class="lok">PRØVE</span><span class="bars"></span></div>
          <div class="body"><span class="ftag">Tenk</span><h3>${esc(AP.tittel)}</h3><p>${esc(AP.kort || '')}</p></div>
        </a>`;
    /* Valgfritt: K.ekstraProve = { merke, tittel, tekst, href } – f.eks. eksamenstrening, vises som eget kort foran Kapittelprøve. */
    const EP = K.ekstraProve;
    const epKort = !EP ? '' : `<a class="tcard" href="${esc(EP.href)}">
          <div class="lab"><span class="lok">${esc(EP.merke || 'PRØVE')}</span><span class="bars"></span></div>
          <div class="body"><span class="ftag">Øv</span><h3>${esc(EP.tittel)}</h3><p>${esc(EP.tekst || '')}</p></div>
        </a>`;
    /* Exit ticket vises som eget kort mellom Kapittelprøve og Lever fremdrift (ikke i «Alt i kapitlet»).
       K.fastePoster.exitTicket: lenke = klar · false = skjules · 'kommer' = grått kort. Uten fastePoster vises kortet bare når K.exitTicket finnes. */
    const exHar = !!(K.exitTicket && K.exitTicket.length);
    const exFP = K.fastePoster ? K.fastePoster.exitTicket : undefined;
    const exHref = exFP === false ? false : (typeof exFP === 'string' && exFP !== 'kommer') ? exFP : (exFP === undefined && exHar ? '#/exit' : null);
    const exitInnhold = `<div class="lab"><span class="lok" style="background:var(--n3);color:#111820">REFLEKTER</span><span class="bars"></span></div>
          <div class="body"><span class="ftag">Tenk</span><h3>Exit ticket</h3><p>${exHref ? 'Tre korte spørsmål om kapitlet. Vis hva du har lært, og hva du er usikker på.' : 'Kommer.'}</p></div>`;
    const exitKort = exHref === false || (!exHref && !K.fastePoster) ? ''
      : exHref ? `<a class="tcard" href="${esc(exHref)}"${/^https?:/.test(exHref) ? ' target="_blank" rel="noopener"' : ''}>
          ${exitInnhold}
        </a>`
      : `<div class="tcard kommer" aria-disabled="true">
          ${exitInnhold}
        </div>`;
    const proveLever = `${apKort}${epKort}
        ${K.prove === false ? '' : `<a class="tcard" href="../prove/?kap=${K.id}">
          <div class="lab"><span class="lok">TEST</span><span class="bars"></span></div>
          <div class="body"><span class="ftag">Øv</span><h3>Kapittelprøve</h3><p>Tilfeldige spørsmål fra hele kapitlet på nivået du velger. Se hvilke tema du må øve mer på.</p></div>
        </a>`}
        ${exitKort}
        <a class="tcard" href="#/rapport">
          <div class="lab"><span class="lok" style="background:var(--n2);color:#111820">LEVER</span><span class="bars"></span></div>
          <div class="body"><h3>Lever fremdrift</h3><p>Last ned en PDF med det du har gjort og det som gjenstår. Lever den i Teams.</p></div>
        </a>
`;
    const hero = !nesteT && AP
      ? { merke: 'Bra jobba!', tittel: 'Du har gjort alle temaene', tekst: 'Vis hva du kan på den avsluttende prøven.', knapp: 'Ta prøven →', href: '#/avsluttende-prove' }
      : !nesteT
      ? { merke: 'Bra jobba!', tittel: 'Du har gjort alle temaene', tekst: K.prove === false ? 'Lever fremdriften din i Teams.' : 'Sjekk hva du kan med kapittelprøven.', knapp: K.prove === false ? 'Lever fremdrift →' : 'Ta kapittelprøven →', href: K.prove === false ? '#/rapport' : `../prove/?kap=${K.id}` }
      : { merke: startet ? 'Du er her' : 'Start her', tittel: temaNavn(nesteT), tekst: esc(nesteT.kort), knapp: startet ? 'Fortsett →' : 'Start →', href: `#/${nesteT.id}` };
    const temarad = t => { const p = temaProg(t), fe = ferdigT(t), na = t === nesteT;
      return `<li><a class="fokus-rad${na ? ' na' : ''}${fe ? ' ferdig' : ''}" href="#/${t.id}"${na ? ' aria-current="step"' : ''}>
        <span class="fokus-status" aria-hidden="true">${fe ? '✓' : na ? '→' : ''}</span>
        <span class="fokus-lok">${esc(t.lok)}</span>
        <span class="fokus-navn"><b>${esc(t.tittel)}</b><small>${esc(t.kort)}</small></span>
        <span class="fokus-info">${fe ? 'Ferdig' : na ? (startet ? 'Fortsett her' : 'Start her') : `${p.done} av ${p.total}`}</span></a></li>`; };
    const toppFokus = () => `
      <a class="fokus-hero" href="${hero.href}">
        <span class="fokus-hero-tekst"><span class="merke">${hero.merke}</span><span class="fokus-hero-tittel">${hero.tittel}</span><span class="fokus-hero-kort">${hero.tekst}</span>
          <span class="framdrift"><span class="prog"><i style="width:${vanlige.length ? 100*nFerdig/vanlige.length : 0}%"></i></span>${nFerdig} av ${vanlige.length} temaer ferdig</span></span>
        <span class="fokus-knapp">${hero.knapp}</span>
      </a>
      ${store.lagringSett ? '' : `<div class="note fokus-lagring"><span aria-hidden="true">💾</span><span>Svarene dine – også det du skriver – lagres bare på denne PC-en, til du sletter dem selv. Når du er ferdig, leverer du <a href="#/rapport">fremdriftsrapport</a> i Teams. <a href="#/lagring">Les mer</a></span><button type="button" class="btn ghost" id="lagringOk">Skjønner</button></div>`}
      <div class="section-h"><h2>Alle temaer i kapitlet</h2><span class="muted small">Ta dem i rekkefølge</span></div>
      <ol class="fokus-liste">${vanlige.map(temarad).join('')}</ol>
      ${tillegg}
      ${fastePoster}
      <div class="section-h"><h2>Når du er ferdig med temaene</h2></div>
      <div class="grid">${proveLever}</div>
`;
    /* Faste poster (valgfritt felt K.fastePoster): samme poster i samme rekkefølge i alle kapitler.
       Verdi i data.js: lenke = klar · false = «Ikke tilgjengelig» · utelatt/'kommer' = «Kommer».
       Læringsmål, NDLA-lenker, lysark, nøkkelbegreper, øvelsesbank, podkast og kapittelprøve fylles ut automatisk. */
    const FP = K.fastePoster;
    const fpVerdi = (v, auto) => v === false ? false : (typeof v === 'string' && v !== 'kommer') ? v : (v === undefined ? auto : null);
    const fastePoster = !FP ? '' : (() => {
      const poster = [
        ['laeringsmal', '🎯', 'Læringsmål', fpVerdi(FP.laeringsmal, '#/laeringsmal')],
        ['lysark', '🖥️', 'Lysark', fpVerdi(FP.lysark, r.presentasjon || null)],
        ['avatarvideo', '🎬', 'Avatarvideo', fpVerdi(FP.avatarvideo, null)],
        ['ndla', '🔗', 'NDLA-lenker', fpVerdi(FP.ndla, '#/ndla')],
        ['begreper', '📖', 'Nøkkelbegreper', fpVerdi(FP.begreper, /^\d+$/.test(String(K.nr)) ? `../ordbok/?kap=tll:${K.nr}` : null)],
        ['ovelsesbank', '🏋️', 'Øvelsesbank', fpVerdi(FP.ovelsesbank, banker.length ? `#/${banker[0].id}` : null)],
        ['podkast', '🎧', 'TLLpodden', fpVerdi(FP.podkast, null)],
        ['spill', '🎮', 'Spill', fpVerdi(FP.spill, null)]
        /* Kapittelprøve og Exit ticket ligger under «Når du er ferdig med temaene» (avtalt med Jarle 10.12.2026). */
      ];
      const post = ([id, ikon, navn, v]) => v
        ? `<li><a class="fp klar" data-fp="${id}" href="${esc(v)}"${/^https?:/.test(v) ? ' target="_blank" rel="noopener"' : ''}><span class="fp-ikon" aria-hidden="true">${ikon}</span><span class="fp-navn">${navn}</span></a></li>`
        : `<li><span class="fp ${v === false ? 'na' : 'kommer'}" data-fp="${id}"><span class="fp-ikon" aria-hidden="true">${ikon}</span><span class="fp-navn">${navn}</span><small>${v === false ? 'Ikke tilgjengelig' : 'Kommer'}</small></span></li>`;
      return `<section class="fposter" aria-labelledby="fp-h"><div class="section-h"><h2 id="fp-h">Alt i kapitlet</h2><span class="muted small">Grå = ikke klar</span></div>
        <ul class="fp-grid">${poster.map(post).join('')}</ul></section>`;
    })();
    /* Valgfritt: K.tilleggsdeler = { overskrift, undertekst, tekst (HTML), kort: [{ merke, tittel, tekst, href, tag }] }
       gir en egen seksjon med lenkekort under temalista, f.eks. valgfrie spesialiseringer (ADR) eller tilbake til grunnkurset. */
    const TD = K.tilleggsdeler;
    const tillegg = !(TD && TD.kort && TD.kort.length) ? '' : `<section class="tilleggsdeler" aria-labelledby="tillegg-h">
      <div class="section-h"><h2 id="tillegg-h">${esc(TD.overskrift || 'Mer i dette emnet')}</h2>${TD.undertekst ? `<span class="muted small">${esc(TD.undertekst)}</span>` : ''}</div>
      ${TD.tekst ? `<p class="muted" style="margin:-4px 0 12px">${TD.tekst}</p>` : ''}
      <div class="grid">${TD.kort.map(k => `<a class="tcard" href="${esc(k.href)}">
          <div class="lab"><span class="lok" style="background:var(--asphalt);color:var(--yellow)">${esc(k.merke || '')}</span><span class="bars"></span></div>
          <div class="body">${k.tag ? `<span class="ftag">${esc(k.tag)}</span>` : ''}<h3>${esc(k.tittel)}</h3><p>${esc(k.tekst || '')}</p></div>
        </a>`).join('')}</div></section>`;
    const omKapitlet = !FOKUS ? '' : `
      <div class="section-h"><h2>Om kapitlet</h2></div>
      <div class="panel fokus-om"><p style="margin-top:0"><b>${/^\d+$/.test(String(K.nr)) ? 'Kapittel ' + K.nr + ': ' : ''}${esc(K.tittel)}</b></p>
        <p class="small muted" style="margin-bottom:4px">Kompetansemål fra læreplanen:</p>
        <ul>${[].concat(K.kompetansemal).map(m => `<li>${esc(m.tekst)} <span class="muted small">(${esc(m.kode)})</span></li>`).join('')}</ul></div>`;
    app.innerHTML = (FOKUS ? toppFokus() : `
      <div class="note ${store.saveText ? '' : 'warn'}" style="margin-top:4px"><span aria-hidden="true">${store.saveText ? '💾' : '🔒'}</span><span>
        <b>Lagring på denne PC-en:</b> Resultatene dine lagres bare i denne nettleseren. Læreren ser dem når du leverer en <a href="#/rapport">fremdriftsrapport</a> i Teams.
        ${store.saveText ? 'Det du skriver i skriveoppgavene lagres også her, til du sletter det selv.' : 'Det du skriver i skriveoppgavene lagres ikke (du har valgt «Lånt eller delt PC»).'}
        <a href="#/lagring">Innstillinger og sletting</a></span></div>
      <section class="panel tll-start" aria-labelledby="start-heading"><h2 id="start-heading">Første gang her?</h2><p>Start med «${esc(forsteTema.tittel)}». Les eller lytt til forklaringen, og prøv oppgavene etterpå. Har læreren gitt deg et annet tema, velger du det nedenfor.</p><a class="tll-action" href="#/${forsteTema.id}">Start med ${temaNavn(forsteTema)} →</a></section>
      <div class="section-h"><h2>Velg tema</h2><span class="muted small">${alle.d} av ${alle.n} aktiviteter gjort · ${alle.n - alle.d} gjenstår</span></div>
      <div class="phase-steps" style="margin:-4px 0 14px">${FASER.map(f => `<span>${f.navn.toUpperCase()}</span>`).join('')}</div>
      <div class="grid">${vanlige.map(t => temakort(t)).join('')}${apKort}
        ${K.prove === false ? '' : `<a class="tcard" href="../prove/?kap=${K.id}">
          <div class="lab"><span class="lok">TEST</span><span class="bars"></span></div>
          <div class="body"><span class="ftag">Øv</span><h3>Kapittelprøve</h3><p>Tilfeldige spørsmål fra hele kapitlet på nivået du velger. Se hvilke tema du må øve mer på.</p></div>
        </a>`}
        ${exitKort}
        <a class="tcard" href="#/rapport">
          <div class="lab"><span class="lok" style="background:var(--n2);color:#111820">LEVER</span><span class="bars"></span></div>
          <div class="body"><h3>Lever fremdrift</h3><p>Last ned en PDF med det du har gjort og det som gjenstår. Lever den i Teams.</p></div>
        </a>
      </div>
`) + `
      ${FOKUS ? '' : tillegg + fastePoster}
      ${banker.length ? `<section aria-labelledby="ovelsesbank-heading">
        <div class="section-h"><h2 id="ovelsesbank-heading">Øvelsesbank</h2><span class="muted small">Jobb med disse gjennom hele skoleåret</span></div>
        <div class="bankgrid">${banker.map(t => temakort(t, ' bank')).join('')}</div>
      </section>` : ''}
      <div id="podlist" hidden><div class="section-h"><h2>Podkast</h2><span class="muted small">Hør teorien – én episode per tema</span></div><div class="panel"><ul class="reslist" id="podul"></ul></div></div>
      ${K.filmLenker?.length ? `<section aria-labelledby="kapittelfilm-heading">
        <div class="section-h"><h2 id="kapittelfilm-heading">Fagfilm og 3D</h2></div>
        <div class="panel"><ul class="reslist">
          ${K.filmLenker.map(film => `<li><span class="tag">${esc(film.type)}</span><a href="${esc(film.url)}">${esc(film.tittel)} →</a></li>`).join('')}
        </ul></div>
      </section>` : ''}
      ${K.ressursomrade === false ? '' : `<section data-resource-chapter="${esc(K.id)}"></section>`}
      <div class="section-h"><h2>Ressurser</h2></div>
      <div class="panel"><ul class="reslist">
        ${r.presentasjon ? `<li><span class="tag lysark">Lysark</span><a href="${esc(r.presentasjon)}" target="_blank" rel="noopener">Lysark til kapittel ${K.nr}</a></li>` : ''}
        ${r.laerebok ? `<li><span class="tag">Bok</span><span>${esc(r.laerebok)}</span></li>` : ''}
        ${r.arbeidsbok ? `<li><span class="tag">Bok</span><span>${esc(r.arbeidsbok)}</span></li>` : ''}
        <li><span class="tag ndla">${esc(r.ndlaEmneTag || 'NDLA')}</span><a href="${r.ndlaEmne}" target="_blank" rel="noopener">${esc(r.ndlaEmneNavn || 'Emnet «Drift på terminal og lager» på NDLA')}</a></li>
        ${r.ordliste ? `<li><span class="tag ndla">${esc(r.ordlisteTag || 'NDLA')}</span><a href="${r.ordliste}" target="_blank" rel="noopener">${esc(r.ordlisteNavn || 'Ordliste for lager og logistikk')}</a></li>` : ''}
      </ul></div>` + omKapitlet;
    const ok = $('#lagringOk'); if (ok) ok.onclick = () => { store.lagringSett = true; save(); const y = window.scrollY; pageHome(); window.scrollTo(0, y); };
    const items = {};
    K.temaer.forEach((t,i) => findEpisode(i+1, () => {
      const box = $('#podlist'), ul = $('#podul'); if (!box || !ul) return;
      items[i] = `<li><span class="tag">🎧 Ep. ${i+1}</span><a href="#/${t.id}">${esc((t.podkast && t.podkast.tittel) || t.tittel)}</a></li>`;
      ul.innerHTML = Object.keys(items).sort((a,b)=>a-b).map(k => items[k]).join('');
      box.hidden = false;
      const fpP = app.querySelector('.fp.kommer[data-fp="podkast"]');
      if (fpP && !(FP && FP.podkast === false)){ const li = fpP.parentNode; li.innerHTML = `<button type="button" class="fp klar" data-fp="podkast"><span class="fp-ikon" aria-hidden="true">🎧</span><span class="fp-navn">TLLpodden</span></button>`;
        li.firstChild.onclick = () => box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
    }));
  }

  function pageLaeringsmal(){
    header(`<a href="#/">${KN}</a> <span>›</span> <span>Læringsmål</span>`, 'Læringsmål for kapitlet', 'Dette skal du kunne når du er ferdig med kapitlet', false);
    app.innerHTML = `<div class="stage">
      <section class="panel mal"><h2>Etter kapitlet kan jeg …</h2>
        ${K.temaer.filter(t => t.mal && t.mal.length).map(t => `<h3 style="font-size:18px;margin-top:16px"><a href="#/${t.id}">${temaNavn(t)}</a></h3><ul>${t.mal.map(m => `<li>${esc(m)}</li>`).join('')}</ul>`).join('')}
      </section>
      <section class="panel" style="margin-top:14px"><p class="small muted" style="margin:0 0 4px">Kompetansemål fra læreplanen (ordrett):</p>
        <ul>${[].concat(K.kompetansemal).map(m => `<li>${esc(m.tekst)} <span class="muted small">(${esc(m.kode)})</span></li>`).join('')}</ul></section>
      <p><a class="btn ghost" href="#/">← Tilbake til kapitlet</a></p></div>`;
  }
  function pageNdla(){
    header(`<a href="#/">${KN}</a> <span>›</span> <span>NDLA</span>`, 'NDLA-lenker til kapitlet', 'Fagstoff, filmer og oppgaver på NDLA – sortert etter tema', false);
    const r = K.ressurser;
    app.innerHTML = `<div class="stage">
      <div class="panel"><ul class="reslist"><li><span class="tag ndla">${esc(r.ndlaEmneTag || 'NDLA')}</span><a href="${r.ndlaEmne}" target="_blank" rel="noopener">${esc(r.ndlaEmneNavn || 'Emnet på NDLA')}</a></li></ul></div>
      ${K.temaer.filter(t => t.ndla && t.ndla.length).map(t => `<div class="panel" style="margin-top:14px"><h3 style="font-size:18px">${temaNavn(t)}</h3><ul class="reslist">
        ${t.ndla.map(([tt,u,ty]) => `<li><span class="tag ndla">${esc(ty)}</span>${ressursLenke(u, tt)}</li>`).join('')}</ul></div>`).join('')}
      <p style="margin-top:14px"><a class="btn ghost" href="#/">← Tilbake til kapitlet</a></p></div>`;
  }

  /* Exit ticket (valgfritt felt K.exitTicket: liste med tre korte spørsmål). Svarene lagres som tekst på PC-en
     (samme lagringsvalg som skriveoppgavene) og leveres som PDF med samme mal som fremdrift og kapittelprøve. */
  function pageExit(){
    header(`<a href="#/">${KN}</a> <span>›</span> <span>Exit ticket</span>`, 'Exit ticket', 'Tre korte spørsmål – vis hva du har lært i kapitlet', false);
    const sp = K.exitTicket;
    let lagret = null; try { lagret = JSON.parse(getText(TLL.EXIT) || 'null'); } catch(e){}
    const svarAv = i => (lagret && lagret.sp && lagret.sp[i] && lagret.sp[i][0] === sp[i] && lagret.sp[i][1]) || '';
    app.innerHTML = `<div class="stage">
      <div class="note"><span aria-hidden="true">🎟️</span><span>Svar kort, 1–3 setninger på hvert spørsmål. Bruk egne ord. Når du er ferdig, laster du ned en PDF og leverer den i Teams.</span></div>
      ${sp.map((q, i) => `<div class="panel" style="margin-top:14px"><label for="ex${i}"><b>${i + 1}. ${esc(q)}</b></label>
        <textarea id="ex${i}" rows="4" class="ex-svar">${esc(svarAv(i))}</textarea></div>`).join('')}
      <div id="exLever" style="margin-top:14px"></div>
      <p style="margin-top:14px"><a class="btn ghost" href="#/">← Tilbake til kapitlet</a></p></div>`;
    const les = () => ({ dato: new Date().toISOString(), sp: sp.map((q, i) => [q, $('#ex' + i).value]) });
    sp.forEach((q, i) => $('#ex' + i).addEventListener('input', () => setText(TLL.EXIT, JSON.stringify(les()))));
    rapportSkjema($('#exLever'), null, { innlevering: 'exit', exit: les });
  }

  const erListeBank = t => t.ovelsesbank && t.aktiviteter.length && t.aktiviteter.every(a => a.type === 'bank');
  /* Én oppgave på egen side: #/tema/del/nr (nr starter på 1). Nivåvalget overstyres, så lenken alltid virker. */
  function pageBankOppgave(t, a, i){
    const N = a.oppg.length, alle = t.aktiviteter;
    const forr = i > 0 ? [a, i - 1] : (alle[alle.indexOf(a) - 1] ? [alle[alle.indexOf(a) - 1], alle[alle.indexOf(a) - 1].oppg.length - 1] : null);
    const nest = i < N - 1 ? [a, i + 1] : (alle[alle.indexOf(a) + 1] ? [alle[alle.indexOf(a) + 1], 0] : null);
    const h = ([d, j]) => `#/${t.id}/${d.id}/${j + 1}`;
    header(`<a href="#/">${KN}</a> <span>›</span> <a href="#/${t.id}/${a.id}">${esc(t.lok)}</a> <span>›</span> <span>Oppgave ${i + 1}</span>`, esc(a.tittel), `${temaNavn(t)} · Oppgave ${i + 1} av ${N}`, false);
    app.innerHTML = `
      <section class="bank-del bank-enkelt" id="bankdel"><div id="stage"></div></section>
      <nav class="step-nav bank-enkelt-nav" aria-label="Andre oppgaver">
        ${forr ? `<a class="btn ghost" href="${h(forr)}">← Forrige oppgave</a>` : ''}
        <a class="btn ghost" href="#/${t.id}/${a.id}">Alle oppgavene i ${esc(a.tittel.split(' – ')[0])}</a>
        ${nest ? `<a class="btn ghost" href="${h(nest)}">Neste oppgave →</a>` : ''}
      </nav>
      ${t.ekstra ? `<div class="panel" style="margin-top:14px">${t.ekstra}</div>` : ''}`;
    runBank($('#stage'), a, pct => { TLL.registrerResultat(K.id, store, a.id, pct); }, { temaId: t.id, enkelt: i });
  }
  function pageBank(t, valgt){
    const deler = t.aktiviteter.filter(visible);
    const a = (valgt && deler.includes(valgt)) ? valgt : deler[0];
    header(`<a href="#/">${KN}</a> <span>›</span> <span>${esc(t.lok)}</span>`, temaNavn(t), esc(t.kort), false);
    const B = store.bank || {};
    app.innerHTML = `
      ${t.mal ? `<section class="panel mal"><h2>Læringsmål</h2><p>Etter å ha jobbet med øvelsesbanken kan jeg …</p><ul>${t.mal.map(m => `<li>${esc(m)}</li>`).join('')}</ul></section>` : ''}
      ${nivaValg()}
      <div class="theory" style="margin-top:14px">
        <div class="panel kort"><h3 style="font-size:22px">Slik jobber du</h3><ul>${t.punkter.map(p => `<li>${p}</li>`).join('')}</ul></div>
        ${t.ekstra ? `<div class="panel">${t.ekstra}</div>` : ''}
      </div>
      <nav class="bank-tabs" aria-label="Deler av øvelsesbanken">${deler.map(d => { const n = bankKlart(d, B);
        return `<a class="bank-tab" href="#/${t.id}/${d.id}" ${d === a ? 'aria-current="page"' : ''}><span class="lvl n${d.nivaa || 0}">${d.nivaa ? NIVA_KORT[d.nivaa] : 'Alle'}</span><b>${esc(d.tittel)}</b><span class="small muted">${n} av ${d.oppg.length} klart</span><span class="meter"><i style="width:${100*n/d.oppg.length}%"></i></span></a>`; }).join('')}</nav>
      ${a ? `<section class="bank-del" id="bankdel"><h2 class="bank-h">${esc(a.tittel)}</h2><div id="stage"></div></section>`
          : `<p class="muted">Ingen deler på nivået du har valgt. ${FOKUS ? 'Velg et annet nivå over.' : 'Velg «Alle» øverst.'}</p>`}
      <nav class="step-nav" aria-label="Naviger"><a class="btn ghost step-overview" href="#/">Tilbake til alle tema</a></nav>`;
    koblNivaValg();
    if (a) runBank($('#stage'), a, pct => { TLL.registrerResultat(K.id, store, a.id, pct); }, { temaId: t.id });
    return !!valgt;
  }
  /* Valgfritt: tema.figur = { svg, tekst } eller en liste med slike. Egne forklaringstegninger under «Kort fortalt». */
  function figurer(t){
    if (!t.figur) return '';
    const liste = Array.isArray(t.figur) ? t.figur : [t.figur];
    return `<div class="figurer">${liste.map(f => `<figure class="panel figur">${f.svg}${f.tekst ? `<figcaption>${f.tekst}</figcaption>` : ''}</figure>`).join('')}</div>`;
  }
  function pageTema(t){
    if (erListeBank(t)) return pageBank(t, null);
    header(`<a href="#/">${KN}</a> <span>›</span> <span>${esc(t.lok)}</span>`, temaNavn(t), esc(t.kort), false);
    const index = K.temaer.indexOf(t);
    const forrige = K.temaer[index - 1];
    const neste = K.temaer[index + 1];
    const acts = aktiviteter(t);
    const p = temaProg(t);
    const phaseHead = f => `<div class="phase-h"><span class="pn" aria-hidden="true">${f.nr}<small>${f.ikon}</small></span><div><h2>${f.navn}</h2><p>${esc(f.tekst)}</p></div></div>`;
    const cards = f => { const list = acts.filter(a => faseAv(a) === f.id);
      return list.length ? `<div class="acts">${list.map(a => actCard(t,a)).join('')}</div>` : `<p class="muted small">Ingen aktiviteter i ${f.navn} på nivået du har valgt.</p>`; };
    app.innerHTML = `
      ${t.mal ? `<section class="panel mal"><h2>Læringsmål</h2><p>Etter dette temaet kan jeg …</p><ul>${t.mal.map(m => `<li>${esc(m)}</li>`).join('')}</ul></section>` : ''}
      ${nivaValg()}
      <section class="phase" id="laer">${phaseHead(FASER[0])}
        <div id="pod" hidden></div>
        <div class="theory">
          <div class="panel kort"><h3 style="font-size:22px">Kort fortalt</h3><ul>${t.punkter.map(p => `<li>${p}</li>`).join('')}</ul></div>
          <div class="panel"><h3 style="font-size:22px">Les og se mer</h3>
            <ul class="reslist">
            ${t.bok ? `<li><span class="tag">Lærebok</span><span>${esc(t.bok)}</span></li>` : ''}
            ${t.ndla.map(([tt,u,ty]) => `<li><span class="tag ndla">${esc(ty)}</span>${ressursLenke(u, tt)}</li>`).join('')}
            ${t.arbeidsbok ? `<li><span class="tag">Arbeidsbok</span><span>Oppgave ${esc(t.arbeidsbok)}</span></li>` : ''}</ul></div>
        </div>
        ${figurer(t)}
        ${t.ekstra ? `<div class="panel" style="margin-top:14px">${t.ekstra}</div>` : ''}
        <section data-resource-topic="${K.id}-${t.id}"></section>
        <div style="margin-top:12px">${cards(FASER[0])}</div>
      </section>
      ${FASER.slice(1).map(f => `<section class="phase" id="${f.id}">${phaseHead(f)}${cards(f)}</section>`).join('')}
      <p class="topic-progress muted small">${NIVA[store.lvl]} · ${p.done} av ${p.total} aktiviteter gjort · ${p.total - p.done} gjenstår</p>
      <nav class="step-nav" aria-label="Naviger mellom temaer">
        ${forrige ? `<a class="btn ghost step-back" href="#/${forrige.id}"><span>← Forrige tema</span><small>${temaNavn(forrige)}</small></a>` : ''}
        <a class="btn ghost step-overview" href="#/">Tilbake til alle tema</a>
        ${neste ? `<a class="btn yellow step-next" href="#/${neste.id}"><span>Neste tema →</span><small>${temaNavn(neste)}</small></a>` : ''}
      </nav>`;
    koblNivaValg();
    const nr = index + 1;
    const el = $('#pod');
    findEpisode(nr, src => { if (!el.isConnected) return; el.hidden = false; el.innerHTML = podPlayer(nr, t, src); wirePlayer(el); });
  }
  function actCard(t,a){
    const n = a.nivaa || 0, b = store.best[a.id], l = store.log[a.id];
    return `<a class="act" data-n="${n}" href="#/${t.id}/${a.id}">
      <span class="ftag">${faseNavn(faseAv(a))}</span>
      <div class="kind"><span>${TYPE[a.type]}</span><span class="lvl n${n}">${n ? NIVA_KORT[n] : 'Alle'}</span></div>
      <h4>${esc(a.tittel)}</h4>
      <div class="small">${b != null ? `<span class="done">✓ Beste: ${b} %</span>${l && l.n > 1 ? ` <span class="muted">· ${l.n} forsøk</span>` : ''}` : '<span class="muted">Ikke gjort</span>'}</div></a>`;
  }
  function pageAct(t,a){
    header(`<a href="#/">${KN}</a> <span>›</span> <a href="#/${t.id}">${esc(t.tittel)}</a>`, esc(a.tittel), `${faseNavn(faseAv(a)).toUpperCase()} · ${TYPE[a.type]}${a.nivaa ? ' · ' + NIVA_KORT[a.nivaa] : ''}`, false);
    const liste = aktiviteter(t), pos = liste.indexOf(a);
    const forrige = pos > 0 ? liste[pos - 1] : null;
    const neste = pos >= 0 ? liste[pos + 1] : null;
    app.innerHTML = `
      ${a.vis ? `<div class="stage"><div class="panel vis" style="margin-bottom:14px">${a.vis}</div></div>` : ''}
      <div class="stage" id="stage"></div>
      <nav class="stage step-nav" aria-label="Naviger mellom aktiviteter">
        ${forrige ? `<a class="btn ghost step-back" href="#/${t.id}/${forrige.id}"><span>← Forrige aktivitet</span><small>${esc(forrige.tittel)}</small></a>` : ''}
        <a class="btn ghost step-overview" href="#/${t.id}">Tilbake til temaet</a>
        ${neste ? `<a class="btn yellow step-next" href="#/${t.id}/${neste.id}"><span>Neste aktivitet →</span><small>${esc(neste.tittel)}</small></a>` : ''}
      </nav>`;
    RUN[a.type]($('#stage'), a, done(a.id), t);
  }
  /* Valgfritt: K.avsluttendeProve = { tittel, kort, tekst (HTML), bestaatt (prosent), sp: [quiz-spørsmål] }
     gir en egen prøve på kapittelsiden (brukes når kapitlet ikke er med på den felles prøvesiden). Alle spørsmål
     tas i tilfeldig rekkefølge, og resultatet lagres sammen med de andre prøvene og kommer med i fremdriftsrapporten. */
  function pageAvsluttende(){
    const AP = K.avsluttendeProve;
    header(`<a href="#/">${KN}</a>`, esc(AP.tittel), `${AP.sp.length} spørsmål${AP.bestaatt ? ' · ' + AP.bestaatt + ' % riktig for å bestå' : ''}`, false);
    let sist = null;
    const start = () => {
      const qs = shuffle(AP.sp).map(q => Object.assign({ _tema: q.tema || '' }, q));
      app.innerHTML = `<div class="stage" id="stage"></div>`;
      runQuiz($('#stage'), { sp: qs }, (pct, info) => {
        sist = TLL.lagreProve({ dato: new Date().toISOString(), navn: AP.tittel, kap: [K.id], niva: 0, seed: null, antall: info.antall, riktige: info.riktige, pct: Math.round(pct), perTema: info.perTema, svar: info.svar });
      }, null, { questions: qs, perTema: true, restart: start,
        etter: `<p style="margin:6px 0 14px">${AP.bestaatt ? `Du trenger ${AP.bestaatt} % riktige for å bestå. ` : ''}Resultatet er lagret på denne PC-en.</p><div class="lever-prove"></div>`,
        etterVis: st => rapportSkjema(st.querySelector('.lever-prove'), null, { innlevering: 'prove', prove: sist }) });
    };
    app.innerHTML = `<div class="stage"><div class="panel">${AP.tekst || ''}
      <div class="row" style="margin-top:14px"><a class="btn ghost" href="#/">← Tilbake</a><span class="spacer"></span><button class="btn yellow" id="apStart">Start prøven</button></div></div></div>`;
    $('#apStart').onclick = start;
  }
  function pageRapport(){
    header(`<a href="#/">${KN}</a>`, 'Lever fremdrift', 'Last ned en rapport og lever den i Teams', false);
    app.innerHTML = `<div class="stage" id="stage"></div>`;
    rapportSkjema($('#stage'), '#/');
  }
  function pageLagring(){
    header(`<a href="#/">${KN}</a>`, 'Lagring på denne PC-en', 'Hva som lagres, hvor det lagres, og hvordan du sletter det', false);
    const nTxt = TLL.tekstNokler(K.id).length, nRes = Object.keys(store.best).length;
    app.innerHTML = `<div class="stage">
      <div class="panel">
        <h3 style="font-size:22px">Dette lagres – og bare her</h3>
        <ul>
          <li><b>Resultater</b> (prosent og antall forsøk på aktivitetene) og nivået du har valgt, lagres i nettleseren på denne PC-en.</li>
          <li><b>Det du skriver</b> i skriveoppgaver og Voks lagres også her, så du kan fortsette senere – også etter at du har lukket PC-en.</li>
          <li><b>Alt blir liggende til du sletter det selv</b> – med knappen «Slett alt» nedenfor, eller ved å slette nettleserdata (historikk, informasjonskapsler og nettstedsdata) i nettleseren.</li>
          <li><b>Ingenting sendes</b> automatisk til læreren, skolen eller andre. Det finnes ingen innlogging.</li>
          <li><b>Læreren</b> ser fremdriften din bare når du selv leverer en <a href="#/rapport">fremdriftsrapport</a> i Teams.</li>
          <li>Bytter du PC eller nettleser, ser du ikke resultatene dine der.</li>
        </ul>
        <p class="small muted">Nå lagret her: ${nRes} resultat${nRes===1?'':'er'} og ${nTxt} skriftlig${nTxt===1?'':'e'} svar.</p>
      </div>
      <div class="panel" style="margin-top:14px">
        <h3 style="font-size:22px">Hvilken PC bruker du?</h3>
        <div class="choice" role="radiogroup" aria-label="Type PC">
          <label><input type="radio" name="pc" value="egen" ${store.saveText?'checked':''}><span><b>Min egen PC</b> (standard) – lagre det jeg skriver, så jeg kan fortsette senere.</span></label>
          <label><input type="radio" name="pc" value="delt" ${store.saveText?'':'checked'}><span><b>Lånt eller delt PC</b> – det jeg skriver, lagres ikke. Teksten forsvinner når jeg lukker siden.</span></label>
        </div>
        <div id="pcmsg"></div>
      </div>
      <div class="panel" style="margin-top:14px">
        <h3 style="font-size:22px">Slett alt fra denne PC-en</h3>
        <p>Sletter alle resultater, nivåvalg, prøveresultater, navnet ditt og alt du har skrevet i dette kapitlet. Lever fremdriftsrapporten først. Har du lånt en PC, bør du alltid slette når du er ferdig.</p>
        <div class="row"><button class="btn ghost" id="del1">Slett alt</button><span id="delc"></span></div>
        <div id="delmsg"></div>
      </div>
    </div><p class="stage" style="margin-top:22px"><a href="#/">← Tilbake til kapitlet</a></p>`;
    app.querySelectorAll('input[name=pc]').forEach(r => r.onchange = () => {
      if (r.value === 'egen'){ store.saveText = true; Object.entries(mem[K.id] || {}).forEach(([id,v]) => setText(id, v)); save();
        $('#pcmsg').innerHTML = '<div class="fb">Det du skriver, lagres nå på denne PC-en til du sletter det selv.</div>'; }
      else { store.saveText = false; save(); TLL.tekstNokler(K.id).forEach(k => TLL.ls.del(k));
        $('#pcmsg').innerHTML = '<div class="fb">Ok. Det du skriver, lagres ikke lenger, og tidligere lagrede tekster er slettet fra PC-en.</div>'; }
    });
    $('#del1').onclick = () => {
      $('#delc').innerHTML = '<button class="btn" id="del2" style="background:var(--bad);border-color:var(--bad)">Ja, slett alt</button>';
      $('#del2').onclick = () => {
        clearTexts(); TLL.ls.del('tll-' + K.id); TLL.ls.del('tll-prover'); TLL.ls.del('tll-elev');
        store = TLL.lesLager(K.id); ctx.store = store; renderLevels();
        $('#delc').innerHTML = ''; $('#delmsg').innerHTML = '<div class="fb" style="margin-top:10px">Alt er slettet fra denne PC-en.</div>';
      };
    };
  }
  function route(){
    if (canSpeak) speechSynthesis.cancel();
    const parts = location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
    if (parts[0] === 'prove' && K.prove !== false) location.replace('../prove/?kap=' + K.id);
    else if (parts[0] === 'lagring') pageLagring();
    else if (parts[0] === 'rapport') pageRapport();
    else if (parts[0] === 'laeringsmal' && K.fastePoster) pageLaeringsmal();
    else if (parts[0] === 'ndla' && K.fastePoster) pageNdla();
    else if (parts[0] === 'exit' && K.exitTicket && K.exitTicket.length) pageExit();
    else if (parts[0] === 'avsluttende-prove' && K.avsluttendeProve) pageAvsluttende();
    else {
      const t = K.temaer.find(x => x.id === parts[0]);
      const a = t && t.aktiviteter.find(x => x.id === parts[1]);
      const nr = parseInt(parts[2], 10);
      if (t && a && erListeBank(t) && nr >= 1 && nr <= a.oppg.length) pageBankOppgave(t, a, nr - 1);
      else if (t && a && erListeBank(t)){ pageBank(t, a); const d = $('#bankdel'); if (d){ d.scrollIntoView(); return; } }
      else if (t && a) pageAct(t,a); else if (t) pageTema(t); else pageHome();
    }
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange', () => {
    route();
    app.focus({preventScroll: true});
  });
  renderLevels(); route();
}

/* =================== PODKAST ===================
   Lydfiler i lyd/ ved siden av kapittelsiden: lyd/episode-1.mp3 … (nummer = temaets plass). .m4a fungerer også. */
const POD_EXT = ['mp3','m4a'];
const podCache = {};
function findEpisode(nr, onFound){
  if (podCache[nr] !== undefined){ if (podCache[nr]) onFound(podCache[nr]); return; }
  let i = 0;
  const tryNext = () => {
    if (i >= POD_EXT.length){ podCache[nr] = null; return; }
    const src = `lyd/episode-${nr}.${POD_EXT[i++]}`;
    const a = new Audio(); a.preload = 'metadata';
    a.onloadedmetadata = () => { a.onerror = null; a.onloadedmetadata = null; podCache[nr] = src; onFound(src); };
    a.onerror = tryNext;
    a.src = src;
  };
  tryNext();
}
function podPlayer(nr, t, src){
  const tittel = (t.podkast && t.podkast.tittel) || t.tittel;
  return `<div class="panel pod" style="margin-bottom:14px">
    <div class="row"><span class="pod-ic" aria-hidden="true">🎧</span><div><div class="ftag">Podkast · Episode ${nr}</div><h3 style="font-size:20px;margin-top:2px">${esc(tittel)}</h3></div></div>
    <audio controls preload="none" src="${esc(src)}" style="width:100%;margin-top:10px"></audio>
    <div class="row small" style="margin-top:6px"><span class="muted">Fart:</span>
      ${[0.75,1,1.25,1.5].map(v => `<button class="spd" data-r="${v}" aria-pressed="${v===1}">${String(v).replace('.',',')}×</button>`).join('')}
      <span class="spacer"></span><span class="muted">Stemmene er KI-generert.</span></div></div>`;
}
function wirePlayer(el){
  const au = el.querySelector('audio');
  el.querySelectorAll('.spd').forEach(b => b.onclick = () => { au.playbackRate = +b.dataset.r; el.querySelectorAll('.spd').forEach(x => x.setAttribute('aria-pressed', x===b)); });
}

/* =================== PRØVESIDE ===================
   URL: prove/?kap=kap1,kap2&niva=2&antall=20&seed=1234&navn=Halvårsprøve
   seed gjør at alle elever får de samme spørsmålene (læreren lager lenken på lærersiden). */
function provePool(kapIder, niva){
  const pool = [];
  kapIder.forEach(id => {
    const K = TLL.kapitler[id]; if (!K) return;
    K.temaer.forEach(t => t.aktiviteter.forEach(a => {
      if (niva && a.nivaa && a.nivaa !== niva) return;
      const tag = { _kap: id, _tema: `${K.kortnavn || 'Kap ' + K.nr} · ${t.tittel}`, _temaId: t.id };
      if (a.type === 'quiz') a.sp.forEach((q,i) => pool.push(Object.assign({ _id: `${a.id}#${i}` }, tag, q)));
      if (a.type === 'bank') a.oppg.forEach((o,i) => { if (o.k === 'mc') pool.push(Object.assign({ _id: `${a.id}#${i}`, q: o.q, a: o.o, r: o.r, f: o.f }, tag)); });
      if (a.type === 'tf') a.ps.forEach(([p,s,f],i) => pool.push(Object.assign({ _id: `${a.id}#${i}`, q: 'Sant eller usant? ' + p, a: ['Sant','Usant'], r: s ? 0 : 1, f, fast: true }, tag)));
    }));
  });
  return pool;
}
function bootProve(){
  const app = $('#app'), hdr = $('#hdr');
  const P = new URLSearchParams(location.search);
  const header = (tittel, sub) => { hdr.innerHTML = `<a class="brandlink" href="../../"><span class="bm">TLL</span>TLLfluenseren</a>
    <div class="crumbs"><a href="../">${esc(TLL.FAG.navn)}</a> <span>›</span> <span>Prøve</span></div><h1>${esc(tittel)}</h1>${sub ? `<div class="sub">${esc(sub)}</div>` : ''}`; };
  $('#ftr').innerHTML = `${esc(TLL.FAG.navn)} · Prøvespørsmålene er egenprodusert. Resultatet lagres bare i nettleseren på denne enheten. Når du er ferdig, laster du ned en PDF og leverer den i Teams.`;
  const kapListe = TLL.KAPITLER;
  const oppsett = () => {
    header('Prøve', 'Velg kapitler, nivå og antall spørsmål');
    const valgt = (P.get('kap') || '').split(',').filter(Boolean);
    app.innerHTML = `<div class="stage">
      <div class="panel"><h3 style="font-size:20px">${esc(TLL.FAG.delNavn || 'Kapitler')}</h3><div class="opt-grid" style="margin-top:8px">${kapListe.map(k => `<label><input type="checkbox" name="kap" value="${k.id}" ${!valgt.length || valgt.includes(k.id) ? 'checked' : ''}><span>${k.kortnavn ? esc(k.kortnavn) : 'Kap ' + k.nr} · ${esc(k.tittel)}</span></label>`).join('')}</div></div>
      <div class="panel" style="margin-top:12px"><div class="row"><label>Nivå <select class="sel" id="pn"><option value="0">Alle nivåer</option><option value="1">Nybegynner</option><option value="2">Trygg</option><option value="3">Ekspert</option></select></label>
      <label>Antall spørsmål <select class="sel" id="pa"><option>10</option><option selected>15</option><option>20</option><option>30</option></select></label></div></div>
      <div class="row" style="margin-top:14px"><span class="spacer"></span><button class="btn yellow" id="go">Start prøven</button></div></div>`;
    $('#go').onclick = () => {
      const kap = [...app.querySelectorAll('input[name=kap]:checked')].map(x => x.value);
      if (!kap.length) return;
      start({ kap, niva: +$('#pn').value, antall: +$('#pa').value, seed: 0, navn: '' });
    };
  };
  const start = cfg => {
    TLL.lastKapitler('../', cfg.kap).then(() => {
      rand = cfg.seed ? seeded(cfg.seed) : Math.random;
      const pool = provePool(cfg.kap, cfg.niva);
      const qs = shuffle(pool).slice(0, cfg.antall);
      rand = Math.random;
      const nrAv = id => { const k = (TLL.KAPITLER || []).find(x => x.id === id); return k ? k.nr : id.replace('kap',''); };
      /* Kapitler med kortnavn i kapitler.js (f.eks. ADR-delene) får navnet i tittelen i stedet for «kap N» */
      const kortAv = id => { const k = (TLL.KAPITLER || []).find(x => x.id === id); return k && k.kortnavn; };
      const tittel = cfg.navn || (cfg.kap.every(kortAv) ? `Prøve – ${cfg.kap.map(kortAv).join(' + ')}`
        : cfg.kap.length === 1 ? `Kapittelprøve kap ${nrAv(cfg.kap[0])}` : `Prøve kap ${cfg.kap.map(nrAv).join(', ')}`);
      header(tittel, `${NIVA[cfg.niva]} · ${qs.length} spørsmål${cfg.seed ? ' · samme spørsmål for hele klassen' : ''}`);
      if (!qs.length){ app.innerHTML = '<div class="stage"><p class="muted">Fant ingen spørsmål for dette valget.</p></div>'; return; }
      app.innerHTML = `<div class="stage" id="stage"></div>`;
      let sist = null;
      runQuiz($('#stage'), { sp: qs }, (pct, info) => {
        sist = TLL.lagreProve({ dato: new Date().toISOString(), navn: tittel, kap: cfg.kap, niva: cfg.niva, seed: cfg.seed || null, antall: info.antall, riktige: info.riktige, pct: Math.round(pct), perTema: info.perTema, svar: info.svar });
      }, null, { questions: qs, perTema: true, restart: () => start(cfg),
        etter: `<p style="margin:6px 0 14px">Resultatet er lagret på denne PC-en.</p><div class="lever-prove"></div>`,
        etterVis: st => rapportSkjema(st.querySelector('.lever-prove'), null, { innlevering: 'prove', prove: sist }) });
    });
  };
  if (P.get('kap') && (P.get('seed') || P.get('start'))){
    start({ kap: P.get('kap').split(',').filter(Boolean), niva: +(P.get('niva') || 0), antall: +(P.get('antall') || 15), seed: +(P.get('seed') || 0), navn: P.get('navn') || '' });
  } else oppsett();
}

/* =================== OPPSTART =================== */
TLL.motor = { RUN, esc, shuffle, faseAv, faseNavn, FASER, TYPE, NIVA, NIVA_KORT };
const side = document.body.dataset.side;
if (side === 'kapittel') bootKapittel();
else if (side === 'prove') bootProve();
})();
