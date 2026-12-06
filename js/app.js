(function(){
"use strict";
const $ = (s, r=document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const strip = s => String(s).replace(/<[^>]+>/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");
const EKSAMEN = new Date("2026-12-09T15:00:00+01:00");
const VERSJON = "v12 · 06.12.2026";
const EXT = window.EXT = Object.assign({routes:{}, bind:{}, search:[]}, window.EXT || {});

// ---------- lagring ----------
const KEY = "tdt4120-eksamensoving";
let S = {quiz:{}, plan:{}, lest:{}};
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch(e) {}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} }

const temaById = Object.fromEntries(TEMA.map(t => [t.id, t]));
const eksById = Object.fromEntries(EKSAMENER.map(e => [e.id, e]));
const dekket = TEMA.filter(t => t.status !== "todo");
const ikkeDekket = TEMA.filter(t => t.status === "todo");
// Felles hjelpere for funksjonsfilene (generatorer, simulator, visualiseringer, ordliste)
window.APP = {esc, strip, quizHTML: (q, nr, total) => quizHTML(q, nr, total), get S(){ return S; }, save: () => save(), temaById, eksById, route: () => route(), quizStat: t => quizStat(t), planStat: () => planStat()};

function quizStat(tid){
  const qs = QUIZ.filter(q => !tid || q.t === tid);
  let svart = 0, riktig = 0;
  qs.forEach(q => { const r = S.quiz[q.id]; if (r) { svart++; if (r.ok) riktig++; } });
  return {n: qs.length, svart, riktig};
}
function farge(st){
  if (!st.svart) return "";
  const p = st.riktig / st.svart;
  return p >= .8 ? "g" : p >= .5 ? "y" : "r";
}
function planStat(){
  const alle = PLAN.flatMap(d => d.b).filter(b => b.id !== "p12");
  return {n: alle.length, ferdig: alle.filter(b => S.plan[b.id]).length};
}

// ---------- navigasjon ----------
// [lenke, tekst, merkelapp, EXT-rute som må finnes (ellers «kommer»)]
const SIDER = [
  {h:null, l:[["#/","Oversikt"],["#/fremdrift","Fremdrift"],["#/plan","Øvingsplan"]]},
  {h:"Øv", l:[["#/arena","Øvingsarena","quiz"],["#/generator","Oppgavegeneratorer","nye tall","generator"],["#/eksamen","Eksamenssimulator","","eksamen"],["#/vis","Visualiseringer","steg for steg","vis"],["#/kode","Kodevisualisering","linje for linje","kode"],["#/kjoretider","Kjøretider","beste, snitt, verste","kjoretider"],["#/oppgaver","Gamle eksamensoppgaver"]]},
  {h:"Slå opp", l:[["#/pensum","Pensum og eksamensformat"],["#/formelark","Formelark"],["#/ordliste","Ordliste","","ordliste"],["#/analyse","Eksamensanalyse"],["#/kilder","Kilder og «ikke lest»"]]}
];
const mangler = () => [["generator","oppgavegeneratorer"],["eksamen","eksamenssimulator"],["vis","visualiseringer"],["ordliste","ordliste"]].filter(([k]) => !EXT.routes[k]).map(([,n]) => n);
function sidebar(path){
  let h = "";
  SIDER.forEach(g => {
    if (g.h) h += `<h4>${g.h}</h4>`;
    g.l.forEach(([href, txt, tag, ext]) => {
      if (ext && !EXT.routes[ext]) tag = "kommer";
      const on = ("#"+path) === href || (href === "#/" && path === "/");
      h += `<a href="${href}" class="${on?"on":""}">${txt}${tag?`<span class="tag">${tag}</span>`:""}</a>`;
    });
  });
  h += `<h4>Teori</h4>`;
  TEMA.forEach(t => {
    const on = path === "/teori/"+t.id;
    h += `<a href="#/teori/${t.id}" class="${on?"on":""} ${t.status==="todo"?"todo":""}"><span class="id">${t.id}</span><span>${t.tittel}</span>${t.status==="todo"?'<span class="tag">kommer</span>':""}</a>`;
  });
  $("#side").innerHTML = h;
}
function topnav(path){
  const map = {"/":"#/","/arena":"#/arena","/eksamen":"#/eksamen","/formelark":"#/formelark","/teori":"#/teori"};
  document.querySelectorAll(".topnav a").forEach(a => {
    const k = Object.keys(map).find(k => map[k] === a.getAttribute("href"));
    a.classList.toggle("on", k === "/" ? path === "/" : path.startsWith(k));
  });
}

// ---------- quiz-komponent ----------
function quizHTML(q, nr, total){
  const r = S.quiz[q.id];
  const t = temaById[q.t];
  const niv = ["","Grunnleggende","Middels","Eksamensnivå"][q.n];
  let opts = q.a.map((a, i) => {
    let cls = "", why = "";
    if (r) {
      if (a[1]) cls = "right"; else if (r.valg === i) cls = "wrong";
      why = `<span class="why"><b>${a[1] ? "Riktig." : "Feil."}</b> ${a[2]}</span>`;
    }
    return `<button class="opt ${cls}" data-q="${q.id}" data-i="${i}" ${r?"disabled":""}>${a[0]}${why}</button>`;
  }).join("");
  const verdict = r ? `<div class="verdict" style="color:var(--${r.ok?"ok":"bad"})">${r.ok ? "Riktig!" : "Ikke riktig, se forklaringene."} <button class="btn small" data-reset="${q.id}">Prøv igjen</button></div>` : "";
  return `<div class="q" id="q-${q.id}"><div class="head"><b>${nr?`Spørsmål ${nr}${total?` av ${total}`:""}`:""}</b>
  <a class="chip acc" href="#/teori/${q.t}">${q.t} ${esc(t.tittel)}</a><span class="chip">${niv}</span>${r?`<span class="chip ${r.ok?"ok":"bad"}">${r.ok?"riktig":"feil"}</span>`:""}</div>
  <div class="stem">${q.sp}</div><div class="opts">${opts}</div>${verdict}</div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest(".opt");
  if (b && !b.disabled) {
    const q = QUIZ.find(x => x.id === b.dataset.q), i = +b.dataset.i;
    S.quiz[q.id] = {valg: i, ok: !!q.a[i][1], tid: Date.now()}; save();
    const el = b.closest(".q"); const nr = el.querySelector(".head b").textContent;
    const m = nr.match(/Spørsmål (\d+)(?: av (\d+))?/);
    el.outerHTML = quizHTML(q, m ? m[1] : "", m ? m[2] : "");
    return;
  }
  const rs = e.target.closest("[data-reset]");
  if (rs) {
    const q = QUIZ.find(x => x.id === rs.dataset.reset); delete S.quiz[q.id]; save();
    const el = rs.closest(".q"); const m = el.querySelector(".head b").textContent.match(/Spørsmål (\d+)(?: av (\d+))?/);
    el.outerHTML = quizHTML(q, m ? m[1] : "", m ? m[2] : "");
    return;
  }
  if (e.target.closest(".side a")) document.body.classList.remove("menu-open");
});

// ---------- sider ----------
function dagerIgjen(){
  const ms = EKSAMEN - new Date();
  if (ms <= 0) return "Eksamen er i gang eller ferdig";
  const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5);
  return `${d} d ${h} t til eksamen`;
}
function mestringskart(){
  return `<div class="grid">${TEMA.map(t => {
    if (t.status === "todo") return `<a class="tile todo" href="#/teori/${t.id}"><b>${t.id}</b><span>${esc(t.tittel)}</span><small>Ikke dekket ennå</small></a>`;
    const st = quizStat(t.id);
    const txt = st.svart ? `${st.riktig} av ${st.svart} riktig (${st.n} spm.)` : `Quiz ikke tatt (${st.n} spm.)`;
    return `<a class="tile ${farge(st)}" href="#/teori/${t.id}"><b>${t.id}</b><span>${esc(t.tittel)}</span><small>${txt}</small></a>`;
  }).join("")}</div>`;
}
function oversikt(){
  const q = quizStat(), p = planStat();
  return `<div class="hero"><div>
  <h1>TDT4120 Algoritmer og datastrukturer – eksamensøving</h1>
  <p class="lead">Egne oppsummeringer, quiz med forklaring på hvert svar, oppgavegeneratorer, eksamenssimulator, visualiseringer, formelark og øvingsplan. Bygget på pensumheftet 2026 og ${EKSAMENER.length} gamle eksamener (2018–2026). Eksamen er <b>onsdag 09.12.2026 kl. 15:00</b>, 4 timer, uten hjelpemidler.</p>
  <div class="row"><a class="btn primary" href="#/arena">Øv på oppgaver</a><a class="btn" href="#/eksamen">Ta en øvingseksamen</a><a class="btn" href="#/plan">Øvingsplan</a><a class="btn" href="#/formelark">Formelark</a></div>
  </div><div class="stats">
  <div><b>${dagerIgjen()}</b></div>
  <div><b>${Math.round(100*p.ferdig/p.n)} %</b> <span class="muted">av planen fullført (${p.ferdig} av ${p.n} blokker)</span></div>
  <div><b>${q.svart}</b> <span class="muted">av ${q.n} quizspørsmål besvart, ${q.svart?Math.round(100*q.riktig/q.svart):0} % riktig</span></div>
  </div></div>
  <div class="card"><h2 style="margin-top:0">Mestringskart</h2><p class="muted small">Én rute per tema. Fargen viser quizresultatet ditt: grønn ≥ 80 %, gul ≥ 50 %, rød under. Stiplet betyr at temaet ikke er dekket ennå.</p>${mestringskart()}</div>
  ${(() => { const m = mangler(); if (!ikkeDekket.length && !m.length) return `<div class="goal"><b>Alt er på plass:</b> alle ${TEMA.length} temaer har teori og quiz.</div>`;
    return `<div class="note"><b>Status:</b> ${dekket.length} av ${TEMA.length} temaer har teori og quiz.${ikkeDekket.length ? ` <b>Ikke dekket ennå:</b> ${ikkeDekket.map(t=>`${t.id} ${t.tittel}`).join(", ")}.` : ""}${m.length ? ` <b>Kommer:</b> ${m.join(", ")}.` : ""}</div>`; })()}
  <div class="card"><h3 style="margin-top:0">Slik ser eksamen ut</h3>
  <p>De siste ordinære eksamenene har hatt omtrent <b>20 oppgaver à 5 %</b>. De første 15 er korte (kjøretid, begreper, sporing og rekurrenser), de siste 3–5 er design- og reduksjonsoppgaver. Ingen programmering. Se <a href="#/analyse">eksamensanalysen</a>.</p></div>`;
}
function fremdrift(){
  const rows = dekket.map(t => { const st = quizStat(t.id); const p = st.n ? Math.round(100*st.svart/st.n) : 0;
    return `<tr><td><a href="#/teori/${t.id}">${t.id} ${esc(t.tittel)}</a></td><td>${st.svart}/${st.n}</td><td>${st.svart?Math.round(100*st.riktig/st.svart)+" %":"–"}</td><td>${S.lest[t.id]?'<span class="chip ok">lest</span>':'<span class="chip">ikke lest</span>'}</td><td style="width:25%"><div class="progress"><i style="width:${p}%"></i></div></td></tr>`; }).join("");
  const feil = QUIZ.filter(q => S.quiz[q.id] && !S.quiz[q.id].ok);
  return `<h1>Fremdrift</h1><p class="lead">Alt lagres bare i denne nettleseren. Tømmer du nettleserdata, forsvinner fremdriften.</p>
  <div class="card"><div class="tablewrap"><table><tr><th>Tema</th><th>Besvart</th><th>Riktig</th><th>Teori</th><th>Andel besvart</th></tr>${rows}</table></div></div>
  <h2>Spørsmål du har svart feil på (${feil.length})</h2>${feil.length ? feil.map((q,i)=>quizHTML(q,i+1,feil.length)).join("") : '<p class="muted">Ingen ennå.</p>'}
  <p><button class="btn" id="nullstill">Nullstill all fremdrift</button></p>`;
}
function plan(){
  const p = planStat();
  return `<h1>Øvingsplan 05.12–09.12</h1>
  <p class="lead">Fire og en halv dag fram til eksamen. De tunge og hyppige temaene kommer først. Hver blokk har teori, quiz og gamle eksamensoppgaver om samme tema, og tre hele eksamener tas på tid. Prøv alltid selv før du ser i løsningsforslaget.</p>
  <div class="card"><div class="progress"><i style="width:${Math.round(100*p.ferdig/p.n)}%"></i></div><p class="small muted">${Math.round(100*p.ferdig/p.n)} % fullført (${p.ferdig} av ${p.n} blokker)</p></div>
  ${PLAN.map(d => `<div class="card"><h2 style="margin-top:0">${d.dag}</h2>${d.b.map(b => `
   <div class="block ${S.plan[b.id]?"done":""}">${b.id==="p12"?'<span style="width:20px"></span>':`<input type="checkbox" data-plan="${b.id}" ${S.plan[b.id]?"checked":""} aria-label="Ferdig">`}
   <div><div class="when">${b.nar}<small>${b.tid}</small></div><p>${b.txt}</p>
   <div class="row">${b.t.map(t=>`<a class="chip acc" href="#/teori/${t}">${t} ${esc(temaById[t].tittel)}</a>`).join("")}
   ${b.o.map(o=>{const id=o.split(" ")[0]; return `<a class="chip" href="#/oppgaver/${id}">${esc(o)}</a>`;}).join("")}</div></div></div>`).join("")}</div>`).join("")}`;
}
let arenaState = {tema:"", niva:"", status:"", side:0, enkelt:null};
function arena(){
  const f = arenaState;
  let qs = QUIZ.filter(q => (!f.tema || q.t === f.tema) && (!f.niva || q.n == f.niva) && (
    !f.status || (f.status==="ny" && !S.quiz[q.id]) || (f.status==="feil" && S.quiz[q.id] && !S.quiz[q.id].ok) || (f.status==="riktig" && S.quiz[q.id] && S.quiz[q.id].ok)));
  const per = 10, sider = Math.max(1, Math.ceil(qs.length/per)); f.side = Math.min(f.side, sider-1);
  const vis = f.enkelt ? [QUIZ.find(q=>q.id===f.enkelt)] : qs.slice(f.side*per, f.side*per+per);
  const opt = (v, txt, cur) => `<option value="${v}" ${cur==v?"selected":""}>${txt}</option>`;
  return `<h1>Øvingsarena</h1><p class="lead">${QUIZ.length} flervalgsspørsmål om ${dekket.length} temaer. Hvert svaralternativ har en forklaring, også de gale. Svarene lagres i nettleseren.</p>
  ${EXT.routes.generator ? `<div class="goal small">Vil du ha nye tall hver gang? Prøv <a href="#/generator">oppgavegeneratorene</a> (rekurrenser, sporing av Dijkstra og liknende).</div>` : `<div class="note small">Oppgavegeneratorer (nye tall hver gang) <b>kommer snart</b>.</div>`}
  <div class="filters card">
   <label>Tema<select id="f-tema">${opt("","Alle",f.tema)}${dekket.map(t=>opt(t.id,`${t.id} ${t.tittel}`,f.tema)).join("")}</select></label>
   <label>Nivå<select id="f-niva">${opt("","Alle",f.niva)}${opt(1,"Grunnleggende",f.niva)}${opt(2,"Middels",f.niva)}${opt(3,"Eksamensnivå",f.niva)}</select></label>
   <label>Status<select id="f-status">${opt("","Alle",f.status)}${opt("ny","Ubesvart",f.status)}${opt("feil","Feil",f.status)}${opt("riktig","Riktig",f.status)}</select></label>
   <button class="btn" id="tilfeldig">Tilfeldig spørsmål</button>${f.enkelt?'<button class="btn" id="vis-alle">Vis listen</button>':""}
  </div>
  <p class="small muted">${f.enkelt ? "Ett tilfeldig spørsmål." : `${qs.length} spørsmål, side ${f.side+1} av ${sider}.`}</p>
  ${vis.map((q,i)=>quizHTML(q, f.enkelt ? "" : f.side*per+i+1, f.enkelt ? "" : qs.length)).join("")}
  ${!f.enkelt && sider>1 ? `<div class="row"><button class="btn" id="forrige" ${f.side?"":"disabled"}>← Forrige</button><button class="btn" id="neste" ${f.side<sider-1?"":"disabled"}>Neste →</button></div>`:""}`;
}
function eksamenSim(){
  return `<h1>Eksamenssimulator</h1><div class="note"><b>Ikke laget ennå.</b> Kommer snart. Til da: ta en hel gammel eksamen på tid (4 timer, ingen hjelpemidler) fra <a href="#/oppgaver">Gamle eksamensoppgaver</a>, og rett deg selv med løsningsforslaget.</div>`;
}
function oppgaver(id){
  if (id && eksById[id]) {
    const e = eksById[id];
    return `<div class="crumb"><a href="#/oppgaver">Gamle eksamensoppgaver</a> / ${e.navn}</div><h1>${e.navn}</h1>
    <p class="lead">${e.dato} · ${e.vekt}. Oppgavetekster og løsningsforslag ligger på fagsiden.</p>
    <div class="row"><a class="btn primary" href="${e.oppg}" target="_blank" rel="noopener">Oppgavesett (PDF)</a><a class="btn" href="${e.losn}" target="_blank" rel="noopener">Løsningsforslag (PDF)</a></div>
    <div class="card tablewrap"><table><tr><th>Oppg.</th><th>Tema</th><th>Type</th><th>Hva det handler om (min oppsummering)</th></tr>
    ${e.o.map(o=>`<tr><td>${o[0]}</td><td><a href="#/teori/${o[1]}">${o[1]}</a>${temaById[o[1]].status==="todo"?' <span class="chip warn">ikke dekket</span>':""}</td><td>${TYPER[o[2]]}</td><td>${esc(o[3])}</td></tr>`).join("")}</table></div>`;
  }
  return `<h1>Gamle eksamensoppgaver</h1><p class="lead">${EKSAMENER.length} skoleeksamener fra 2018 til 2026, med min kategorisering av hver oppgave. Lenkene går til PDF-ene på fagsiden (algdat.idi.ntnu.no). Eldre sett finner du på <a href="${ALLE_EKS_URL}" target="_blank" rel="noopener">fagsidens eksamensside</a>. Hjemmeeksamener (2020–2022) er mindre representative.</p>
  ${EKSAMENER.map(e=>`<div class="card"><div class="row" style="justify-content:space-between"><div><h3 style="margin:0">${e.navn}</h3><span class="small muted">${e.dato} · ${e.vekt}</span></div>
  <div class="row"><a class="btn" href="#/oppgaver/${e.id}">Oppgaveoversikt</a><a class="btn" href="${e.oppg}" target="_blank" rel="noopener">Oppgaver</a><a class="btn" href="${e.losn}" target="_blank" rel="noopener">Løsning</a></div></div></div>`).join("")}`;
}
function analyse(){
  const temaPoeng = {}, typePoeng = {}, temaAnt = {};
  let total = 0;
  EKSAMENER.forEach(e => { const w = 100 / e.o.length; e.o.forEach(o => {
    temaPoeng[o[1]] = (temaPoeng[o[1]]||0) + w; temaAnt[o[1]] = (temaAnt[o[1]]||0) + 1;
    typePoeng[o[2]] = (typePoeng[o[2]]||0) + w; total += w; }); });
  const n = EKSAMENER.length;
  const tSort = TEMA.map(t => [t, (temaPoeng[t.id]||0)/n]).sort((a,b)=>b[1]-a[1]);
  const max = tSort[0][1];
  const bars = tSort.map(([t,v]) => `<div class="bar"><span><a href="#/teori/${t.id}">${t.id}</a> ${esc(t.tittel)}${t.status==="todo"?' <span class="chip warn">ikke dekket</span>':""}</span><span class="t"><i style="width:${100*v/max}%"></i></span><span class="n">${v.toFixed(1)}</span></div>`).join("");
  const ySort = Object.entries(typePoeng).sort((a,b)=>b[1]-a[1]);
  const ymax = ySort[0][1]/n;
  const ybars = ySort.map(([k,v]) => `<div class="bar"><span>${TYPER[k]}</span><span class="t"><i style="width:${100*(v/n)/ymax}%"></i></span><span class="n">${(v/n).toFixed(1)}</span></div>`).join("");
  const matrise = `<table><tr><th>Tema</th>${EKSAMENER.map(e=>`<th>${e.id.replace("-"," ")}</th>`).join("")}<th>Sum</th></tr>${TEMA.map(t=>`<tr><td>${t.id}</td>${EKSAMENER.map(e=>{const c=e.o.filter(o=>o[1]===t.id).length;return `<td>${c||'<span class="muted">·</span>'}</td>`;}).join("")}<td><b>${temaAnt[t.id]||0}</b></td></tr>`).join("")}</table>`;
  return `<h1>Eksamensanalyse</h1>
  <p class="lead">${EKSAMENER.length} eksamener (desember 2018 – august 2026), ${EKSAMENER.reduce((s,e)=>s+e.o.length,0)} oppgaver. Hver oppgave er plassert på ett tema og én type. Tallene er gjennomsnittlig andel av eksamen i prosent.</p>
  <div class="note small"><b>Usikkerhet:</b> 2025-aug, 2024-aug, 2023-aug, 2022-des, 2019-nov og 2018-des oppgir ikke vekter, og der antar jeg lik vekt per oppgave. Kategoriseringen er min egen, og noen oppgaver kunne hørt til to temaer. Stabil matching (T14) står ikke tydelig i pensumheftet, men har kommet på 5 av 10 analyserte eksamener.</div>
  <h2>Hvor mye hvert tema teller (% av eksamen, snitt)</h2><div class="card">${bars}</div>
  <h2>Oppgavetyper (% av eksamen, snitt)</h2><div class="card">${ybars}</div>
  <h2>Antall oppgaver per tema og eksamen</h2><div class="card tablewrap">${matrise}</div>
  <h2>Hva dette betyr</h2><div class="card"><ul>
  <li><b>Bredde slår dybde.</b> Alle 14 temaer kommer, men hvert tema er bare 1–3 oppgaver à 5 %. Ingen kan droppes.</li>
  <li><b>Asymptotikk og rekurrenser</b> (T01 + T03) er sammen omtrent en fjerdedel av eksamen og er de sikreste poengene. Øv på masterteoremet, også tilfelle 2 med lg-faktor.</li>
  <li><b>Flyt (T12) og NP (T13)</b> kommer på hver eneste eksamen, ofte som begrepsspørsmål: restkapasitet, heltallsteoremet, reduksjonsretning, definisjoner.</li>
  <li><b>Designoppgavene</b> (de siste 3–5) er nesten alltid DP, en reduksjon til en kjent algoritme (MST, maks flyt, korteste vei) eller et NP-hardhetsargument. Spør deg selv: «Hvilken kjent algoritme er dette i forkledning?»</li>
  <li><b>Kodearena er droppet:</b> eksamen har ikke programmering, og pseudokode leses mer enn den skrives.</li></ul></div>`;
}
function pensum(){
  return `<h1>Pensum og eksamensformat</h1>
  <div class="card"><h3 style="margin-top:0">Eksamen</h3><table>
  <tr><td>Dato</td><td><b>Onsdag 09.12.2026 kl. 15:00</b></td></tr><tr><td>Varighet</td><td>4 timer</td></tr>
  <tr><td>Form</td><td>Skriftlig skoleeksamen i Inspera, 100 % av karakteren, bokstavkarakter</td></tr>
  <tr><td>Hjelpemidler</td><td>Kode E: <b>ingen hjelpemidler</b>, heller ikke kalkulator</td></tr>
  <tr><td>Språk</td><td>Gis på norsk, kan besvares på engelsk</td></tr>
  <tr><td>Programmering</td><td>Nei, ifølge fagsiden</td></tr>
  <tr><td>Typisk format</td><td>Ca. 20 oppgaver à 5 % (se <a href="#/analyse">analysen</a>)</td></tr></table></div>
  <div class="card"><h3 style="margin-top:0">Pensum (pensumheftet 2026, CLRS 4. utgave)</h3><div class="tablewrap"><table><tr><th>Tema</th><th>Forelesning</th><th>CLRS</th><th>Status her</th></tr>
  ${TEMA.map(t=>`<tr><td><a href="#/teori/${t.id}">${t.id} ${esc(t.tittel)}</a></td><td>${t.f}</td><td class="small">${esc(t.kap)}</td><td>${t.status==="todo"?'<span class="chip warn">ikke dekket</span>':'<span class="chip ok">dekket</span>'}</td></tr>`).join("")}</table></div>
  <p class="small muted">Pensumheftet sier at eksamen bygger på læringsmålene, og at støttelitteratur (F2a/F2b) og forkunnskaper (logaritmer, summer, sannsynlighet) ikke testes direkte. Læringsmålene som gjelder alle forelesninger (Z1–Z10) er: kjenne problemet formelt, spore algoritmen, forstå korrekthetsbeviset, sammenligne med alternativer og kjenne kjøretider. For NP-kompletthet krever heftet ikke detaljert forståelse av bevisene, bare definisjonene av problemene og hvordan reduksjoner ser ut.</p></div>
  <div class="card"><h3 style="margin-top:0">Strategi på eksamen</h3><ul>
  <li>Svar kort og presist. De fleste oppgaver vil ha ett uttrykk eller én–to setninger.</li>
  <li>Bruk Θ når du kan, og ellers O og Ω hver for seg.</li>
  <li>På sporing: følg nøyaktig konvensjonen i oppgaven, for eksempel nabolisterekkefølge eller at ∞ skal skrives som et tall.</li>
  <li>På design: si hvilket kjent problem det reduseres til, og oppgi kjøretid.</li>
  <li>Ta de siste designoppgavene i en egen runde. Ikke bli sittende fast der før de korte er besvart.</li></ul></div>`;
}
const FORMELARK = `
<h2>Asymptotisk notasjon</h2>
<table><tr><th>Notasjon</th><th>Betyr</th><th>Grense</th></tr>
<tr><td>f = O(g)</td><td>0 ≤ f(n) ≤ c·g(n) for n ≥ n₀</td><td>f/g begrenset ovenfra</td></tr>
<tr><td>f = Ω(g)</td><td>f(n) ≥ c·g(n) ≥ 0 for n ≥ n₀</td><td>f/g begrenset nedenfra</td></tr>
<tr><td>f = Θ(g)</td><td>både O og Ω</td><td></td></tr>
<tr><td>f = o(g)</td><td>for <i>alle</i> c &gt; 0</td><td>f/g → 0</td></tr>
<tr><td>f = ω(g)</td><td>for <i>alle</i> c &gt; 0</td><td>f/g → ∞</td></tr></table>
<p class="small">Vekstrekkefølge: 1 ≺ lg* n ≺ lg lg n ≺ lg n ≺ lgᵏ n ≺ √n ≺ n ≺ n lg n ≺ n² ≺ n³ ≺ 2ⁿ ≺ 3ⁿ ≺ n! ≺ nⁿ. Alle logaritmebaser er Θ av hverandre, men 2ⁿ og 3ⁿ er ikke det.</p>
<h2>Masterteoremet</h2>
<p>T(n) = a·T(n/b) + f(n), a ≥ 1, b &gt; 1. Sammenlign f(n) med n^(log_b a):</p>
<table><tr><th>Tilfelle</th><th>Betingelse</th><th>T(n)</th></tr>
<tr><td>1</td><td>f = O(n^(log_b a − ε))</td><td>Θ(n^(log_b a))</td></tr>
<tr><td>2</td><td>f = Θ(n^(log_b a) lgᵏ n), k ≥ 0</td><td>Θ(n^(log_b a) lgᵏ⁺¹ n)</td></tr>
<tr><td>3</td><td>f = Ω(n^(log_b a + ε)) og a·f(n/b) ≤ c·f(n), c &lt; 1</td><td>Θ(f(n))</td></tr></table>
<p class="small">Ikke master-form: T(n) = T(n−1) + Θ(1) → Θ(n). T(n) = T(n−1) + Θ(n) → Θ(n²). T(n) = 2T(n−1) + Θ(1) → Θ(2ⁿ). T(n) = T(αn) + T((1−α)n) + n → Θ(n lg n).</p>
<h2>Summer og logaritmer</h2>
<table>
<tr><td>Aritmetisk</td><td>Σ_{i=1}^{n} i = n(n+1)/2 = Θ(n²)</td></tr>
<tr><td>Kvadrater</td><td>Σ i² = n(n+1)(2n+1)/6 = Θ(n³)</td></tr>
<tr><td>Geometrisk</td><td>Σ_{k=0}^{n} xᵏ = (xⁿ⁺¹ − 1)/(x − 1). For x &lt; 1 er den uendelige summen 1/(1 − x).</td></tr>
<tr><td>Toerpotenser («turneringsformelen»)</td><td>Σ_{k=0}^{h} 2ᵏ = 2ʰ⁺¹ − 1</td></tr>
<tr><td>Harmonisk</td><td>Σ 1/k = ln n + O(1)</td></tr>
<tr><td>Håndhilsing</td><td>Σ deg(v) = 2|E|. Komplett graf: n(n−1)/2 kanter</td></tr>
<tr><td>Fakultet</td><td>lg(n!) = Θ(n lg n)</td></tr>
<tr><td>Logaritmer</td><td>log_b a = lg a / lg b · a^(log_b c) = c^(log_b a) · lg(ab) = lg a + lg b</td></tr></table>
<h2>Sortering og seleksjon</h2>
<table><tr><th>Algoritme</th><th>Beste</th><th>Snitt</th><th>Verste</th><th>Stabil</th><th>På stedet</th></tr>
<tr><td>Insertion-Sort</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>ja</td><td>ja</td></tr>
<tr><td>Merge-Sort</td><td>Θ(n lg n)</td><td>Θ(n lg n)</td><td>Θ(n lg n)</td><td>ja</td><td>nei</td></tr>
<tr><td>Heapsort</td><td>O(n lg n)</td><td>O(n lg n)</td><td>O(n lg n)</td><td>nei</td><td>ja</td></tr>
<tr><td>Quicksort</td><td>Θ(n lg n)</td><td>Θ(n lg n)</td><td>Θ(n²)</td><td>nei</td><td>ja</td></tr>
<tr><td>Counting-Sort</td><td colspan="3">Θ(n + k)</td><td>ja</td><td>nei</td></tr>
<tr><td>Radix-Sort</td><td colspan="3">Θ(d(n + k))</td><td>ja*</td><td></td></tr>
<tr><td>Bucket-Sort</td><td>–</td><td>Θ(n)</td><td>Θ(n²)</td><td>ja*</td><td>nei</td></tr>
<tr><td>Randomized-Select</td><td>–</td><td>Θ(n) forv.</td><td>Θ(n²)</td><td></td><td></td></tr>
<tr><td>Select</td><td colspan="3">Θ(n) i verste tilfelle</td><td></td><td></td></tr>
<tr><td>Bisect (binærsøk)</td><td>Θ(1)</td><td>Θ(lg n)</td><td>Θ(lg n)</td><td></td><td></td></tr></table>
<p class="small">* Når underliggende sortering er stabil. Sammenligningssortering er Ω(n lg n) i verste tilfelle.</p>
<h2>Datastrukturer</h2>
<table><tr><th>Struktur</th><th>Operasjon</th><th>Tid</th></tr>
<tr><td>Tabell</td><td>indeksoppslag</td><td>Θ(1)</td></tr>
<tr><td>Lenket liste</td><td>innsetting/sletting gitt node · søk</td><td>Θ(1) · Θ(n)</td></tr>
<tr><td>Hashtabell (kjeding)</td><td>søk, snitt / verste</td><td>Θ(1 + α) / Θ(n)</td></tr>
<tr><td>Dynamisk tabell (dobling)</td><td>innsetting, amortisert</td><td>Θ(1)</td></tr>
<tr><td>Binær heap</td><td>insert, extract-max, increase-key · max · build</td><td>O(lg n) · Θ(1) · O(n)</td></tr>
<tr><td>BST</td><td>søk, insert, delete, min, maks, etterfølger</td><td>O(h)</td></tr>
<tr><td>Disjunkte mengder</td><td>m operasjoner (rang + stikomprimering)</td><td>O(m α(n))</td></tr></table>
<p class="small">Heap i tabell: Parent(i) = ⌊i/2⌋, Left(i) = 2i, Right(i) = 2i + 1. Høyde ⌊lg n⌋. Høyde h ⇒ 2ʰ til 2ʰ⁺¹ − 1 noder.</p>
<h2>Dynamisk programmering</h2>
<table><tr><th>Problem</th><th>Rekursjon</th><th>Tid</th></tr>
<tr><td>Stavkutting</td><td>r(n) = max_{1≤i≤n}(pᵢ + r(n−i))</td><td>Θ(n²)</td></tr>
<tr><td>LCS</td><td>c[i,j] = c[i−1,j−1] + 1 hvis xᵢ = yⱼ, ellers max(c[i−1,j], c[i,j−1])</td><td>Θ(mn)</td></tr>
<tr><td>0/1-ryggsekk</td><td>K[i,w] = max(K[i−1,w], vᵢ + K[i−1,w−wᵢ])</td><td>Θ(nW), pseudopolynomisk</td></tr></table>
<h2>Grafer</h2>
<table><tr><th>Algoritme</th><th>Krav / formål</th><th>Tid</th></tr>
<tr><td>BFS, DFS</td><td>naboliste (matrise: Θ(V²))</td><td>Θ(V + E)</td></tr>
<tr><td>Topologisk sortering</td><td>DAG, synkende ferdigtid</td><td>Θ(V + E)</td></tr>
<tr><td>SCC</td><td>DFS på G, så på Gᵀ</td><td>Θ(V + E)</td></tr>
<tr><td>Kruskal</td><td>MST</td><td>O(E lg V)</td></tr>
<tr><td>Prim</td><td>MST; binærheap / Fibonacci</td><td>O(E lg V) / O(E + V lg V)</td></tr>
<tr><td>Bellman-Ford</td><td>negative kanter ok, oppdager negative sykler</td><td>O(VE)</td></tr>
<tr><td>DAG-Shortest-Paths</td><td>DAG</td><td>Θ(V + E)</td></tr>
<tr><td>Dijkstra</td><td>w ≥ 0; binærheap / Fibonacci / tabell</td><td>O((V+E) lg V) / O(E + V lg V) / O(V²)</td></tr>
<tr><td>Floyd-Warshall</td><td>ingen negative sykler</td><td>Θ(V³)</td></tr>
<tr><td>Transitive-Closure</td><td></td><td>Θ(V³)</td></tr>
<tr><td>Slow-APSP</td><td></td><td>Θ(V⁴)</td></tr>
<tr><td>Ford-Fulkerson</td><td>heltallskapasiteter</td><td>O(E |f*|)</td></tr>
<tr><td>Edmonds-Karp</td><td>BFS i restnettet</td><td>O(VE²)</td></tr></table>
<h2>Flyt</h2>
<p>c_f(u,v) = c(u,v) − f(u,v) hvis (u,v) ∈ E · c_f(u,v) = f(v,u) hvis (v,u) ∈ E. |f| = c(S,T) for et minimalt snitt. Heltallskapasiteter ⇒ det finnes en heltallig maks flyt.</p>
<h2>NP</h2>
<p>NPC = NP ∩ NP-hard. For å vise at B er NP-hard: kjent NPC A ≤ₚ B. Kjeden i boka: CIRCUIT-SAT → SAT → 3-CNF-SAT → CLIQUE → VERTEX-COVER → HAM-CYCLE → TSP, og 3-CNF-SAT → SUBSET-SUM.</p>`;
function formelark(){
  return `<h1>Formelark</h1><p class="lead">Alt du bør kunne utenat, siden eksamen er uten hjelpemidler. Kjøretidene er fra CLRS 4. utgave. Skriv det gjerne av for hånd et par ganger.</p><div class="card">${FORMELARK}</div>`;
}
function teoriListe(){
  return `<h1>Teori</h1><p class="lead">Ett tema per forelesning (F13 og F14 er slått sammen). Hver side har idé, mer teori, stoff fra læreboka og øvingene, pseudokode, kjøretid, en «må kunne»-liste, vanlige feil, eksempel, typiske eksamensspørsmål og quiz.</p>${window.EKSAMENSRAD?`<details class="toc" style="margin:1rem 0"><summary>Råd om eksamen fra fagsiden</summary><ul>${EKSAMENSRAD.map(r=>`<li>${r}</li>`).join("")}</ul></details>`:""}${mestringskart()}`;
}
function teori(id){
  const t = temaById[id]; if (!t) return ikkeFunnet();
  const oppg = EKSAMENER.flatMap(e => e.o.filter(o => o[1] === id).map(o => ({e, o})));
  const oppgHTML = oppg.length ? `<div class="row">${oppg.map(({e,o})=>`<a class="chip" href="#/oppgaver/${e.id}" title="${esc(o[3])}">${e.id} oppg. ${o[0]}</a>`).join("")}</div>` : '<p class="muted">Ingen i de analyserte eksamenene.</p>';
  if (t.status === "todo") {
    return `<div class="crumb"><a href="#/teori">Teori</a> / ${t.id}</div><h1>${t.id} ${esc(t.tittel)}</h1><p class="lead">${esc(t.kort)}. ${esc(t.kap)}.</p>
    <div class="note"><b>Ikke dekket ennå.</b> Teori og quiz for dette temaet kommer i en senere versjon. Les CLRS og løs eksamensoppgavene under så lenge.</div>
    <h2>Eksamensoppgaver om temaet</h2>${oppgHTML}${oppg.length?`<ul>${oppg.map(({e,o})=>`<li>${e.navn}, oppg. ${o[0]}: ${esc(o[3])}</li>`).join("")}</ul>`:""}`;
  }
  const st = quizStat(id);
  const qs = QUIZ.filter(q => q.t === id);
  return `<div class="crumb"><a href="#/teori">Teori</a> / ${t.id}</div>
  <h1>${t.id} ${esc(t.tittel)}</h1><p class="lead">${esc(t.kort)}.</p>
  <div class="row"><span class="chip">Quiz ${st.riktig} av ${st.n} riktig</span><span class="chip">${t.f} · ${esc(t.kap)}</span>
  <button class="btn small" id="lest" data-id="${id}">${S.lest[id] ? "✓ Merket som lest" : "Merk som lest"}</button></div>
  <details class="toc" style="margin-top:1rem"><summary>På denne siden</summary><a href="#/teori/${id}" data-scroll="s-ide">Idé</a>${t.mer?` · <a href="#/teori/${id}" data-scroll="s-mer">Mer teori</a>`:""}${t.bok?` · <a href="#/teori/${id}" data-scroll="s-bok">Fra læreboka</a>`:""}${t.ov?` · <a href="#/teori/${id}" data-scroll="s-ov">Fra øvingene</a>`:""} · <a href="#/teori/${id}" data-scroll="s-pseudo">Pseudokode</a> · <a href="#/teori/${id}" data-scroll="s-tid">Kjøretid</a>${t.pugg?` · <a href="#/teori/${id}" data-scroll="s-pugg">Må kunne</a>`:""} · <a href="#/teori/${id}" data-scroll="s-feil">Vanlige feil</a> · <a href="#/teori/${id}" data-scroll="s-eks">Eksempel</a>${t.eksamen?` · <a href="#/teori/${id}" data-scroll="s-eksq">Typiske eksamensspørsmål</a>`:""} · <a href="#/teori/${id}" data-scroll="s-oppg">Eksamensoppgaver</a> · <a href="#/teori/${id}" data-scroll="s-quiz">Quiz</a></details>
  <div class="goal"><b>Læringsmål</b> (fritt etter pensumheftet)<ul>${t.maal.map(m=>`<li>${m}</li>`).join("")}</ul></div>
  <h2 id="s-ide">Idé</h2>${t.ide}
  ${t.mer?`<h2 id="s-mer">Mer teori</h2><div class="mer">${t.mer}</div>`:""}
  ${t.bok?`<h2 id="s-bok">Fra læreboka</h2><p class="muted small">CLRS 4. utg., delkapitlene i pensum. Teoremnumrene er bokas.</p><div class="mer">${t.bok}</div>`:""}
  ${t.ov?`<h2 id="s-ov">Fra øvingene</h2><p class="muted small">Poenger fra øvingsoppgavene i INGInious, med egne ord.</p><div class="mer">${t.ov}</div>${(window.KODEVIS || []).some(k => k.t === id && k.ov) ? `<div class="pseudo-vis" style="margin-top:.6rem"><span class="small muted" style="align-self:center">Funksjoner fra øvingene, kjørt linje for linje:</span>${KODEVIS.filter(k => k.t === id && k.ov).map(k => `<a class="btn" href="#/kode/${k.id}">▶ ${esc(k.navn)}</a>`).join("")}</div>` : ""}`:""}
  <h2 id="s-pseudo">Pseudokode</h2>${(window.KODEVIS || []).some(k => k.t === id && !k.ov) ? `<div class="pseudo-vis"><span class="small muted" style="align-self:center">Se koden kjørt linje for linje:</span>${KODEVIS.filter(k => k.t === id && !k.ov).map(k => `<a class="btn" href="#/kode/${k.id}">▶ ${esc(k.navn)}</a>`).join("")}</div>` : ""}<pre>${esc(t.pseudo)}</pre>
  <h2 id="s-tid">Kjøretid</h2><div class="tablewrap">${t.tid}</div>${EXT.routes.kjoretider ? `<p class="small"><a href="#/kjoretider">Alle kjøretider samlet (beste, gjennomsnitt, verste) →</a></p>` : ""}
  ${t.pugg?`<h2 id="s-pugg">Må kunne</h2><div class="goal"><ul>${t.pugg.map(p=>`<li>${p}</li>`).join("")}</ul></div>`:""}
  <h2 id="s-feil">Vanlige feil</h2><ul>${t.feil.map(f=>`<li>${f}</li>`).join("")}</ul>
  <h2 id="s-eks">Eksempel</h2><div class="card">${t.eks}</div>
  ${t.usikker?`<div class="note"><b>Usikkert:</b> ${t.usikker}</div>`:""}
  ${t.eksamen?`<h2 id="s-eksq">Typiske eksamensspørsmål</h2><p class="muted">Tenk ut svaret selv før du åpner. Årstallet viser hvor spørsmålet (eller et lignende) er hentet fra.</p>${t.eksamen.map(([q,a])=>`<details class="toc qa"><summary>${q}</summary><p>${a}</p></details>`).join("")}`:""}
  <h2 id="s-oppg">Eksamensoppgaver om temaet</h2>${oppgHTML}
  <h2 id="s-quiz">Quiz (${qs.length} spørsmål)</h2>${qs.map((q,i)=>quizHTML(q,i+1,qs.length)).join("")}`;
}
function ordliste(){ return `<h1>Ordliste</h1><div class="note"><b>Ikke laget ennå.</b> Kommer i en senere versjon.</div>`; }
function kilder(){
  return `<h1>Kilder og «ikke lest»</h1>
  <div class="card"><h3 style="margin-top:0">Brukt</h3><ul>
  <li><a href="https://algdat.idi.ntnu.no/pensumhefte.pdf" target="_blank" rel="noopener">Pensumhefte 2026</a> (M. L. Hetland): pensumliste, læringsmål og eksamensinformasjon. Appendiksene er ikke lest (se under).</li>
  <li><a href="https://algdat.idi.ntnu.no/forelesn.html" target="_blank" rel="noopener">Lysarkene</a> for forelesning 1 og 3–14 (forelesning 2a/2b er støttelitteratur)</li>
  <li>Cormen mfl., <i>Introduction to Algorithms</i>, 4. utg.: delkapitlene i pensum er slått opp i boka. Det som står under «Fra læreboka», er hentet derfra. Annen teori og kjøretidene ble skrevet før boka var tilgjengelig, og er bare stikkprøvd mot den.</li>
  <li><a href="https://algdat.idi.ntnu.no/%C3%B8vinger.html" target="_blank" rel="noopener">Øvingssiden</a> og øvingene 1–13 i INGInious: teorispørsmålene er lest (ingenting levert) og brukt til «Fra øvingene» og 58 egne quizspørsmål</li>
  <li><a href="https://algdat.idi.ntnu.no/faq/" target="_blank" rel="noopener">FAQ på fagsiden</a>: rådene om eksamen</li>
  <li><a href="https://algdat.idi.ntnu.no/eksamen.html" target="_blank" rel="noopener">Fagsidens eksamensside</a>: gamle eksamener og «ingen programmering»</li>
  <li>Oppgaver og løsningsforslag for ${EKSAMENER.map(e=>e.navn.toLowerCase()).join(", ")}</li>
  <li><a href="https://www.ntnu.no/studier/emner/TDT4120#tab=omEksamen" target="_blank" rel="noopener">Emnesiden</a>: dato, varighet og hjelpemiddelkode</li>
  <li><a href="https://i.ntnu.no/wiki/-/wiki/English/Permitted+examination+aids" target="_blank" rel="noopener">NTNU: hjelpemiddelkoder</a> (E = ingen hjelpemidler)</li>
  <li>Kunngjøringer i Canvas (bare for å sjekke at eksamensformen ikke er endret, ikke gjengitt her)</li>
  <li>Kompendiet til M. H. Haugum (2018) er bare skummet. Det bygger på 3. utgave av boka og et eldre pensum, og er ikke brukt som kilde.</li></ul></div>
  <div class="card"><h3 style="margin-top:0">Ikke lest / ikke brukt</h3><ul>
  <li>Appendiksene B–F i pensumheftet (blant annet B.2 om optimering og søk, som øving 13 viser til)</li>
  <li>Læringsmålene for hver forelesning er ikke sjekket punkt for punkt mot siden</li>
  <li>Forelesningsvideoer (Panopto)</li>
  <li>Problemløsningsguiden</li>
  <li>De lange FAQ-forklaringene til gamle eksamensoppgaver</li>
  <li>Eksamener eldre enn 2018, og 2020–2022 utenom desember 2022</li>
  <li>Programmerings- og refleksjonsoppgavene i INGInious, og spørsmål som bygger på figurer</li>
  <li>Løsningsforslagene til øvingene (ligger i Canvas)</li></ul></div>
  <div class="card"><h3 style="margin-top:0">Om fasit og usikkerhet</h3><p>Fasit i quizen er sjekket mot læreboka, løsningsforslagene eller lysarkene, eller regnet ut på nytt. Der noe er usikkert, står det i en gul boks. Finner du en feil, stol på boka og løsningsforslaget.</p></div>
  <p class="small muted">Laget som egen studieressurs. Ikke offisielt fra emnet. ${VERSJON}.</p>`;
}
function ikkeFunnet(){ return `<h1>Fant ikke siden</h1><p><a href="#/">Til oversikten</a></p>`; }

// ---------- ruter ----------
function route(){
  const hash = location.hash.replace(/^#/, "") || "/";
  const [path] = hash.split("?");
  const parts = path.split("/").filter(Boolean);
  let html;
  if (parts[0] && EXT.routes[parts[0]]) html = EXT.routes[parts[0]](parts);
  else switch (parts[0]) {
    case undefined: html = oversikt(); break;
    case "fremdrift": html = fremdrift(); break;
    case "plan": html = plan(); break;
    case "arena": html = arena(); break;
    case "eksamen": html = eksamenSim(); break;
    case "oppgaver": html = oppgaver(parts[1]); break;
    case "analyse": html = analyse(); break;
    case "pensum": html = pensum(); break;
    case "formelark": html = formelark(); break;
    case "ordliste": html = ordliste(); break;
    case "kilder": html = kilder(); break;
    case "teori": html = parts[1] ? teori(parts[1]) : teoriListe(); break;
    default: html = ikkeFunnet();
  }
  $("#main").innerHTML = html;
  sidebar(path); topnav(path);
  const tittel = $("#main h1");
  document.title = (tittel && path !== "/" ? tittel.textContent + " · " : "") + "TDT4120 eksamensøving";
  window.scrollTo(0, 0);
  bindPage();
  if (parts[0] && EXT.bind[parts[0]]) EXT.bind[parts[0]](parts);
}
function bindPage(){
  document.querySelectorAll("[data-plan]").forEach(c => c.addEventListener("change", () => { S.plan[c.dataset.plan] = c.checked; save(); route(); }));
  const lest = $("#lest"); if (lest) lest.onclick = () => { S.lest[lest.dataset.id] = !S.lest[lest.dataset.id]; save(); route(); };
  const ns = $("#nullstill"); if (ns) ns.onclick = () => { S = {quiz:{}, plan:{}, lest:{}}; save(); route(); };
  ["tema","niva","status"].forEach(k => { const el = $("#f-"+k); if (el) el.onchange = () => { arenaState[k] = el.value; arenaState.side = 0; arenaState.enkelt = null; route(); }; });
  const tf = $("#tilfeldig"); if (tf) tf.onclick = () => {
    const pool = QUIZ.filter(q => (!arenaState.tema || q.t === arenaState.tema) && !S.quiz[q.id]);
    const src = pool.length ? pool : QUIZ.filter(q => !arenaState.tema || q.t === arenaState.tema);
    arenaState.enkelt = src[Math.floor(Math.random()*src.length)].id; route(); };
  const va = $("#vis-alle"); if (va) va.onclick = () => { arenaState.enkelt = null; route(); };
  const fo = $("#forrige"); if (fo) fo.onclick = () => { arenaState.side--; route(); };
  const ne = $("#neste"); if (ne) ne.onclick = () => { arenaState.side++; route(); };
  document.querySelectorAll("[data-scroll]").forEach(a => a.onclick = ev => { ev.preventDefault(); const el = document.getElementById(a.dataset.scroll); if (el) el.scrollIntoView({behavior:"smooth"}); });
}

// ---------- søk ----------
let INDEKS = null;
const lagIndeks = () => [
  ...TEMA.map(t => ({h:`#/teori/${t.id}`, t:`${t.id} ${t.tittel}`, s:"Teori", x:strip(t.tittel+" "+t.kort+" "+(t.ide||"")+" "+(t.pseudo||"")+" "+(t.mer||"")+" "+(t.bok||"")+" "+(t.ov||"")+" "+(t.pugg||[]).join(" ")+" "+(t.eksamen||[]).flat().join(" ")).toLowerCase()})),
  ...QUIZ.map(q => ({h:`#/teori/${q.t}`, t:strip(q.sp).slice(0,90), s:`Quiz, ${q.t}`, x:strip(q.sp+" "+q.a.map(a=>a[0]+" "+a[2]).join(" ")).toLowerCase()})),
  ...EKSAMENER.flatMap(e => e.o.map(o => ({h:`#/oppgaver/${e.id}`, t:`${e.navn}, oppg. ${o[0]}: ${o[3]}`, s:"Eksamensoppgave", x:(o[3]+" "+temaById[o[1]].tittel).toLowerCase()}))),
  {h:"#/formelark", t:"Formelark", s:"Side", x:strip(FORMELARK).toLowerCase()},
  {h:"#/analyse", t:"Eksamensanalyse", s:"Side", x:"eksamensanalyse temaer poeng oppgavetyper"},
  {h:"#/pensum", t:"Pensum og eksamensformat", s:"Side", x:"pensum eksamen hjelpemidler dato inspera kode e"},
  {h:"#/plan", t:"Øvingsplan", s:"Side", x:"øvingsplan plan dager"},
  ...EXT.search
];
const sInput = $("#sok"), hits = $("#hits");
sInput.addEventListener("input", () => {
  const q = sInput.value.trim().toLowerCase();
  if (q.length < 2) { hits.style.display = "none"; return; }
  if (!INDEKS) INDEKS = lagIndeks();
  const ord = q.split(/\s+/);
  const res = INDEKS.filter(i => ord.every(o => i.x.includes(o) || i.t.toLowerCase().includes(o))).slice(0, 12);
  hits.innerHTML = res.length ? res.map(r => `<a href="${r.h}">${esc(r.t)}<small>${r.s}</small></a>`).join("") : '<a>Ingen treff</a>';
  hits.style.display = "block";
});
document.addEventListener("click", e => { if (!e.target.closest(".search")) hits.style.display = "none"; });
hits.addEventListener("click", () => { hits.style.display = "none"; sInput.value = ""; });

// ---------- tema og meny ----------
function setTheme(t){ document.documentElement.dataset.theme = t; try { localStorage.setItem(KEY+"-tema", t); } catch(e) {} }
let tema0 = null; try { tema0 = localStorage.getItem(KEY+"-tema"); } catch(e) {}
setTheme(tema0 || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("#tema").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
$("#meny").onclick = () => document.body.classList.toggle("menu-open");

window.addEventListener("hashchange", route);
route();
})();
