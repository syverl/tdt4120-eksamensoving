// Eksamenssimulator: 20 oppgaver à 5 % (eller kort variant), med tidtaker, retting og historikk.
(function(){
"use strict";
const EXT = window.EXT = window.EXT || {}; EXT.routes = EXT.routes || {}; EXT.bind = EXT.bind || {}; EXT.search = EXT.search || [];
const css = document.createElement("style");
css.textContent = `.sopt{display:block;width:100%;text-align:left;padding:.55rem .8rem;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:inherit;cursor:pointer;margin:.35rem 0}
.sopt.valgt{border-color:var(--accent);background:var(--accent-soft)}.sopt.right{background:var(--ok-soft);border-color:var(--ok)}.sopt.wrong{background:var(--bad-soft);border-color:var(--bad)}
.sopt:disabled{cursor:default}.simbar{position:sticky;top:52px;z-index:5;background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:.6rem 1rem;display:flex;gap:1rem;align-items:center;flex-wrap:wrap}
.simbar .tid{font:700 1.2rem var(--mono)}.simnr{font:700 .85rem var(--mono);color:var(--muted)}textarea.sim{width:100%;min-height:110px;border:1px solid var(--line);border-radius:8px;padding:.6rem;font:inherit;background:var(--bg);color:var(--ink)}`;
document.head.appendChild(css);
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Egne designoppgaver (eksamenstypen «lag en algoritme»), med løsningsskisse og rettenøkkel
const DESIGN = [
 {id:"D1", t:"T06", sp:"En trapp har n trinn. Du går 1 eller 2 trinn om gangen, men noen trinn er ødelagte (gitt som en boolsk tabell B[1..n], der B[i] = sann betyr ødelagt). Beskriv en effektiv algoritme som finner antall måter å komme fra bakken (trinn 0) til trinn n. Oppgi kjøretiden.",
  los:"<p>DP. La A[0] = 1. For i = 1..n: A[i] = 0 hvis B[i] er ødelagt, ellers A[i] = A[i−1] + (A[i−2] hvis i ≥ 2). Svaret er A[n]. Θ(n) tid.</p>", nokkel:["Riktig delproblem: antall måter å nå trinn i","Rekursjon A[i] = A[i−1] + A[i−2] med ødelagte trinn = 0","Basistilfelle A[0] = 1","Kjøretid Θ(n)"]},
 {id:"D2", t:"T06", sp:"Du har en rad med n hus med verdier A[1..n] ≥ 0. Du vil velge hus med størst mulig sum, men kan ikke velge to naboer. Beskriv en effektiv algoritme og oppgi kjøretiden.",
  los:"<p>DP. M[0] = 0, M[1] = A[1], og M[i] = max(M[i−1], M[i−2] + A[i]). Svaret er M[n], og valgene kan rekonstrueres baklengs. Θ(n).</p><p>Variant (husene står i ring, slik som på eksamen august 2026): løs to ganger, uten første hus og uten siste hus, og ta det beste.</p>", nokkel:["Delproblem: beste sum blant de i første husene","Valget: ta hus i (og hopp over i−1) eller ikke","Riktige basistilfeller","Kjøretid Θ(n)"]},
 {id:"D3", t:"T12", sp:"n studenter skal fordeles på m prosjekter. Hver student har en liste over prosjekter hun godtar, og prosjekt j har plass til c<sub>j</sub> studenter. Beskriv en effektiv algoritme som avgjør om alle studentene kan få et prosjekt de godtar.",
  los:"<p>Maks flyt. Kilde s → hver student (kapasitet 1), student → hvert prosjekt hun godtar (kapasitet 1), prosjekt j → sluk t (kapasitet c<sub>j</sub>). Alle får plass hvis og bare hvis maks flyt = n. Heltallsteoremet gir en heltallig flyt, altså en gyldig fordeling. Med Ford-Fulkerson er |f*| ≤ n, så O(n·E).</p>", nokkel:["Riktig flytnett med kapasiteter","Svar ja hvis og bare hvis maks flyt = n","Heltallsteoremet nevnt (flyten gir en faktisk fordeling)","Kjøretid oppgitt"]},
 {id:"D4", t:"T13", sp:"LONG-PATH: gitt en urettet graf G og et heltall k, finnes det en enkel sti med minst k kanter? Vis at LONG-PATH er NP-komplett.",
  los:"<p>I NP: sertifikatet er stien. Sjekk at den er enkel, at kantene finnes og at den har ≥ k kanter, alt i polynomisk tid.</p><p>NP-hard: reduser HAM-PATH (Hamilton-sti, NP-komplett) til LONG-PATH. Gitt G, la k = |V| − 1. En enkel sti med |V| − 1 kanter er innom alle noder, altså en Hamilton-sti, og omvendt. Transformasjonen er polynomisk.</p>", nokkel:["Viser at problemet er i NP (sertifikat og sjekk)","Reduserer fra et kjent NP-komplett problem, i riktig retning","Riktig konstruksjon (k = |V| − 1)","Begge retninger av ⇔ argumentert"]},
 {id:"D5", t:"T10", sp:"En rettet graf har bare kantvekter 0 og 1. Beskriv en algoritme som finner korteste vei fra s til alle noder raskere enn O(E lg V).",
  los:"<p>0-1-BFS: bruk en dobbeltendet kø. Når en kant med vekt 0 relakserer v, legg v først i køen. Når en kant med vekt 1 gjør det, legg v sist. Køen holder seg sortert på d, slik som i Dijkstra. Θ(V + E).</p><p>Alternativ: Dijkstra med O(E lg V) gir delpoeng. Det går også an å trekke sammen 0-kantkomponenter og kjøre BFS, men det må gjøres forsiktig i rettede grafer.</p>", nokkel:["Ser at Dijkstra er korrekt (w ≥ 0)","Bruker struktur i vektene (deque / 0-1-BFS)","Argumenterer for at rekkefølgen holder","Kjøretid Θ(V + E)"]},
 {id:"D6", t:"T09", sp:"En urettet sammenhengende graf har kapasiteter på kantene. Du vil finne et spenntre der den <i>minste</i> kapasiteten i treet er størst mulig. Beskriv en algoritme og oppgi kjøretiden.",
  los:"<p>Et maksimalt spenntre har denne egenskapen. Kjør Kruskal med kantene sortert <i>synkende</i> (eller neger vektene og finn et MST). Byttebeviset for MST viser at ikke noe annet spenntre kan ha større minste kant. O(E lg V).</p>", nokkel:["Ser at et maksimalt spenntre løser det","Kruskal/Prim med motsatt rekkefølge eller negerte vekter","Kort korrekthetsargument","O(E lg V)"]},
 {id:"D7", t:"T03", sp:"A[1..n] er en sortert tabell med distinkte heltall. Beskriv en algoritme som avgjør om det finnes en indeks i med A[i] = i, raskere enn lineær tid.",
  los:"<p>Binærsøk på B[i] = A[i] − i. Siden A har distinkte heltall og er sortert, er A[i+1] ≥ A[i] + 1, så B er ikke-synkende. Se på midten m: er A[m] = m, ferdig. Er A[m] &lt; m, let til høyre. Ellers let til venstre. Θ(lg n).</p>", nokkel:["Ser at A[i] − i er monoton","Binærsøk med riktig retning","Θ(lg n)"]}
];

// Fordeling av de korte oppgavene, etter eksamensanalysen (18 korte + 2 design i full eksamen)
const PLAN_FULL = ["T01","T01","T03","T03","T03","T04","T05","T02","T06","T07","T08","T09","T10","T11","T12","T12","T13","T14"];
const PLAN_KORT = ["T01","T03","T05","T08","T10","T12","T13","T06","T09"];

function lagEksamen(kort){
  const brukt = new Set(), oppg = [];
  (kort ? PLAN_KORT : PLAN_FULL).forEach(t => {
    const gens = (window.GEN || []).filter(g => g.t === t);
    const bank = QUIZ.filter(q => q.t === t && !brukt.has(q.id));
    if (gens.length && (Math.random() < .4 || !bank.length)) { const g = pick(gens); const o = g.lag(); oppg.push({type:"gen", t, navn:g.navn, sp:o.sp, valg:o.valg, riktig:o.riktig, losning:o.losning}); }
    else { const q = pick(bank.filter(q => q.n >= 2).length ? bank.filter(q => q.n >= 2) : bank); brukt.add(q.id); const rek = shuffle(q.a.map((a, i) => i));
      oppg.push({type:"bank", t, id:q.id, sp:q.sp, valg:rek.map(i => q.a[i][0]), riktig:rek.findIndex(i => q.a[i][1]), forkl:rek.map(i => q.a[i][2])}); }
  });
  const d = shuffle(DESIGN); const des = kort ? [d[0]] : [d.find(x => x.t === "T06"), d.find(x => x.t !== "T06")];
  des.forEach(x => oppg.push({type:"design", t:x.t, id:x.id, sp:x.sp}));
  const min = kort ? 120 : 240;
  return {start: Date.now(), frist: Date.now() + min * 60000, min, kort: !!kort, oppg, svar: {}, notat: {}, selv: {}, levert: false};
}
const S = () => { const s = APP.S; s.sim = s.sim || {hist: []}; s.sim.hist = s.sim.hist || []; return s.sim; };
const vekt = e => 100 / e.oppg.length;
const karakter = p => p >= 89 ? "A" : p >= 77 ? "B" : p >= 65 ? "C" : p >= 53 ? "D" : p >= 41 ? "E" : "F";
function poeng(e){
  let p = 0; e.oppg.forEach((o, i) => { if (o.type === "design") p += (e.selv[i] || 0) / 5 * vekt(e); else if (e.svar[i] === o.riktig) p += vekt(e); });
  return p;
}
const fmtTid = ms => { if (ms < 0) ms = 0; const t = Math.floor(ms / 1000); return `${Math.floor(t / 3600)}:${String(Math.floor(t % 3600 / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`; };

function startside(){
  const h = S().hist;
  return `<h1>Eksamenssimulator</h1>
  <p class="lead">Bygd som de siste eksamenene: korte oppgaver først (kjøretid, begreper, sporing, rekurrenser), så designoppgaver til slutt. Oppgavene trekkes fra spørsmålsbanken og generatorene, fordelt på temaer etter eksamensanalysen. Du ser ikke fasit før du leverer. Designoppgavene retter du selv etter en løsningsskisse og en rettenøkkel.</p>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">
   <div class="card" style="margin:0"><h3 style="margin-top:0">Full eksamen</h3><p class="small muted">20 oppgaver à 5 % (18 korte + 2 design). 4 timer.</p><button class="btn primary" data-simstart="full">Start</button></div>
   <div class="card" style="margin:0"><h3 style="margin-top:0">Kort eksamen</h3><p class="small muted">10 oppgaver à 10 % (9 korte + 1 design). 2 timer.</p><button class="btn" data-simstart="kort">Start</button></div>
  </div>
  <div class="note small">Ingen hjelpemidler, som på ekte (kode E). Tidtakeren fortsetter selv om du lukker siden, og eksamen leveres automatisk når tiden er ute. Karakteren regnes med en vanlig prosentskala (A ≥ 89, B ≥ 77, C ≥ 65, D ≥ 53, E ≥ 41) og er <b>bare veiledende</b>. Sensor i emnet bestemmer den ekte grensen.</div>
  <h2>Tidligere forsøk</h2>${h.length ? `<div class="card tablewrap"><table><tr><th>Dato</th><th>Type</th><th>Poeng</th><th>Karakter</th><th>Svakeste temaer</th></tr>${h.slice().reverse().map(x => `<tr><td>${new Date(x.dato).toLocaleString("nb-NO", {dateStyle:"short", timeStyle:"short"})}</td><td>${x.kort ? "Kort" : "Full"}</td><td>${x.p.toFixed(1)} %</td><td><b>${karakter(x.p)}</b></td><td>${(x.svak || []).map(t => `<a class="chip" href="#/teori/${t}">${t}</a>`).join(" ")}</td></tr>`).join("")}</table></div>` : '<p class="muted">Ingen ennå.</p>'}`;
}
function oppgHTML(e, o, i, rettet){
  const tema = APP.temaById[o.t];
  const head = `<div class="head"><span class="simnr">Oppgave ${i + 1} · ${vekt(e).toFixed(vekt(e) % 1 ? 1 : 0)} %</span><span class="chip">${o.t} ${APP.esc(tema.tittel)}</span>${o.type === "gen" ? '<span class="chip">generert</span>' : ""}</div>`;
  if (o.type === "design") {
    const d = DESIGN.find(x => x.id === o.id);
    return `<div class="q" id="simq-${i}">${head}<div class="stem">${o.sp}</div>
    <textarea class="sim" data-simnotat="${i}" placeholder="Skriv svaret ditt her (idé, algoritme, kjøretid)" ${rettet ? "disabled" : ""}>${APP.esc(e.notat[i] || "")}</textarea>
    ${rettet ? `<div class="card"><b>Løsningsskisse</b>${d.los}<b>Rettenøkkel</b><ul>${d.nokkel.map(k => `<li>${k}</li>`).join("")}</ul>
    <div class="row">Gi deg selv poeng: ${[0, 1, 2.5, 4, 5].map(p => `<button class="btn ${e.selv[i] === p ? "primary" : ""}" data-simselv="${i}" data-p="${p}">${String(p).replace(".", ",")} av 5</button>`).join("")}</div></div>` : ""}</div>`;
  }
  const opts = o.valg.map((v, j) => {
    let cls = e.svar[i] === j ? "valgt" : "";
    if (rettet) cls = j === o.riktig ? "right" : (e.svar[i] === j ? "wrong" : "");
    const why = rettet && o.forkl ? `<span class="small muted" style="display:block;margin-top:.25rem">${o.forkl[j]}</span>` : "";
    return `<button class="sopt ${cls}" data-simsvar="${i}" data-j="${j}" ${rettet ? "disabled" : ""}>${v}${why}</button>`; }).join("");
  const res = rettet ? `<div class="verdict" style="color:var(--${e.svar[i] === o.riktig ? "ok" : "bad"})">${e.svar[i] === undefined ? "Ikke besvart." : e.svar[i] === o.riktig ? "Riktig." : "Feil."}</div>${o.losning ? `<details><summary>Vis løsning</summary>${o.losning}</details>` : ""}` : "";
  return `<div class="q" id="simq-${i}">${head}<div class="stem">${o.sp}</div>${opts}${res}</div>`;
}
function eksamenside(e){
  const besvart = e.oppg.filter((o, i) => o.type === "design" ? (e.notat[i] || "").trim() : e.svar[i] !== undefined).length;
  return `<h1>${e.kort ? "Kort" : "Full"} øvingseksamen</h1>
  <div class="simbar"><span>Tid igjen: <span class="tid" id="sim-tid">${fmtTid(e.frist - Date.now())}</span></span><span class="muted" id="sim-besvart">${besvart} av ${e.oppg.length} besvart</span><span class="spacer" style="flex:1"></span>
  <span id="sim-lever-wrap"><button class="btn primary" id="sim-lever">Lever</button></span></div>
  ${e.oppg.map((o, i) => oppgHTML(e, o, i, false)).join("")}
  <div class="row"><button class="btn primary" id="sim-lever2">Lever eksamen</button><button class="btn" id="sim-avbryt">Avbryt uten å lagre</button></div>`;
}
function resultatside(e){
  const p = poeng(e);
  const per = {}; e.oppg.forEach((o, i) => { per[o.t] = per[o.t] || {p: 0, m: 0}; per[o.t].m += vekt(e); per[o.t].p += o.type === "design" ? (e.selv[i] || 0) / 5 * vekt(e) : (e.svar[i] === o.riktig ? vekt(e) : 0); });
  const ds = e.oppg.map((o, i) => o.type === "design" ? i : -1).filter(i => i >= 0);
  const mangler = ds.filter(i => e.selv[i] === undefined).length;
  return `<h1>Resultat</h1>
  <div class="hero"><div><p class="lead">Brukt tid: ${fmtTid(Math.min(e.levertTid || Date.now(), e.frist) - e.start)}. ${mangler ? `<b>Rett designoppgavene nederst selv</b> (${mangler} igjen), så blir totalen riktig.` : "Alle oppgaver er rettet."}</p></div>
  <div class="stats"><div><b>${p.toFixed(1)} %</b> <span class="muted">av 100</span></div><div><b>${karakter(p)}</b> <span class="muted">veiledende karakter</span></div></div></div>
  <div class="card tablewrap"><table><tr><th>Tema</th><th>Poeng</th><th>Mulig</th></tr>${Object.entries(per).sort().map(([t, v]) => `<tr><td><a href="#/teori/${t}">${t} ${APP.esc(APP.temaById[t].tittel)}</a></td><td>${v.p.toFixed(1)}</td><td>${v.m.toFixed(1)}</td></tr>`).join("")}</table></div>
  ${e.oppg.map((o, i) => oppgHTML(e, o, i, true)).join("")}
  <div class="row"><button class="btn primary" id="sim-lagre">Lagre i historikken og avslutt</button></div>`;
}
let timer = null;
EXT.routes.eksamen = () => {
  const s = S(); const e = s.cur;
  if (!e) return startside();
  if (!e.levert && Date.now() > e.frist) { e.levert = true; e.levertTid = e.frist; APP.save(); }
  return e.levert ? resultatside(e) : eksamenside(e);
};
function oppdaterBesvart(e){ const el = document.getElementById("sim-besvart"); if (el) el.textContent = `${e.oppg.filter((o, i) => o.type === "design" ? (e.notat[i] || "").trim() : e.svar[i] !== undefined).length} av ${e.oppg.length} besvart`; }
function lever(t){ const e = S().cur; e.levert = true; e.levertTid = t || Date.now(); APP.save(); APP.route(); }
EXT.bind.eksamen = () => {
  clearInterval(timer);
  const s = S(), e = s.cur;
  document.querySelectorAll("[data-simstart]").forEach(b => b.onclick = () => { s.cur = lagEksamen(b.dataset.simstart === "kort"); APP.save(); APP.route(); });
  if (!e) return;
  if (!e.levert) {
    timer = setInterval(() => { const el = document.getElementById("sim-tid"); if (!el) { clearInterval(timer); return; } el.textContent = fmtTid(e.frist - Date.now()); if (Date.now() > e.frist) { clearInterval(timer); lever(e.frist); } }, 1000);
    document.querySelectorAll("[data-simsvar]").forEach(b => b.onclick = () => {
      const i = +b.dataset.simsvar, j = +b.dataset.j; e.svar[i] = e.svar[i] === j ? undefined : j; APP.save();
      b.parentElement.querySelectorAll(`[data-simsvar="${i}"]`).forEach(x => x.classList.toggle("valgt", +x.dataset.j === e.svar[i])); oppdaterBesvart(e);
    });
    document.querySelectorAll("[data-simnotat]").forEach(t => t.oninput = () => { e.notat[t.dataset.simnotat] = t.value; APP.save(); oppdaterBesvart(e); });
    const bekreft = () => { const w = document.getElementById("sim-lever-wrap"); w.innerHTML = `<span class="small">Sikker?</span> <button class="btn primary" id="sim-ja">Ja, lever</button> <button class="btn" id="sim-nei">Nei</button>`; window.scrollTo(0, 0);
      document.getElementById("sim-ja").onclick = () => lever(); document.getElementById("sim-nei").onclick = () => APP.route(); };
    document.getElementById("sim-lever").onclick = bekreft; document.getElementById("sim-lever2").onclick = bekreft;
    const av = document.getElementById("sim-avbryt"); av.onclick = () => { if (av.dataset.ok) { s.cur = null; APP.save(); APP.route(); } else { av.dataset.ok = 1; av.textContent = "Klikk igjen for å forkaste eksamenen"; } };
  } else {
    document.querySelectorAll("[data-simselv]").forEach(b => b.onclick = () => { e.selv[+b.dataset.simselv] = +b.dataset.p; APP.save(); const y = window.scrollY; APP.route(); window.scrollTo(0, y); });
    document.getElementById("sim-lagre").onclick = () => {
      const p = poeng(e); const per = {}; e.oppg.forEach((o, i) => { per[o.t] = per[o.t] || [0, 0]; per[o.t][1]++; if (o.type === "design" ? (e.selv[i] || 0) >= 2.5 : e.svar[i] === o.riktig) per[o.t][0]++; });
      const svak = Object.entries(per).filter(([, v]) => v[0] < v[1]).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).slice(0, 4).map(([t]) => t);
      s.hist.push({dato: e.start, kort: e.kort, p, svak}); s.cur = null; APP.save(); APP.route();
    };
  }
};
window.SIM = {lagEksamen, poeng, DESIGN};
EXT.search.push({h:"#/eksamen", t:"Eksamenssimulator", s:"Side", x:"eksamenssimulator øvingseksamen prøveeksamen tid"});
DESIGN.forEach(d => EXT.search.push({h:"#/eksamen", t:`Designoppgave: ${d.sp.replace(/<[^>]+>/g, "").slice(0, 70)}…`, s:"Eksamenssimulator", x:d.sp.toLowerCase()}));
})();
