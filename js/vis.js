// Visualiseringer: algoritmer steg for steg på små grafer (SVG).
(function(){
"use strict";
const EXT = window.EXT = window.EXT || {}; EXT.routes = EXT.routes || {}; EXT.bind = EXT.bind || {}; EXT.search = EXT.search || [];
const css = document.createElement("style");
css.textContent = `.vis svg{width:100%;height:auto;max-height:420px;background:var(--panel);border:1px solid var(--line);border-radius:10px}
.vis .n circle{fill:var(--panel);stroke:var(--muted);stroke-width:2}.vis .n text{font:600 15px var(--sans);fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.vis .n.gra circle{fill:var(--warn-soft);stroke:var(--warn)}.vis .n.svart circle{fill:var(--accent);stroke:var(--accent)}.vis .n.svart text.id{fill:var(--accent-ink)}
.vis .n.aktiv circle{fill:var(--ok-soft);stroke:var(--ok);stroke-width:4}.vis .n .lab{font:600 12px var(--mono);fill:var(--accent)}.vis .n.svart .lab{fill:var(--accent)}
.vis .e line{stroke:var(--line);stroke-width:2.5}.vis .e text{font:600 12px var(--mono);fill:var(--muted);text-anchor:middle;dominant-baseline:central}
.vis .e.tre line{stroke:var(--accent);stroke-width:5}.vis .e.aktiv line{stroke:var(--ok);stroke-width:5}.vis .e.forkastet line{stroke:var(--bad);stroke-dasharray:6 5}.vis .e.sti line{stroke:var(--ok);stroke-width:6}
.vis .e.tre text,.vis .e.aktiv text,.vis .e.sti text{fill:var(--ink)}.vis .kontroll{display:flex;gap:.5rem;flex-wrap:wrap;align-items:center;margin:.7rem 0}
.vis .steg{min-height:3.2em;font-size:.98rem}.vis .arr{display:flex;gap:4px;margin:.5rem 0;flex-wrap:wrap}.vis .arr span{min-width:34px;text-align:center;padding:.3rem;border:1px solid var(--line);border-radius:6px;font:600 14px var(--mono);background:var(--panel)}
.vis .arr span.hl{background:var(--ok-soft);border-color:var(--ok)}.vis .arr span.hl2{background:var(--warn-soft);border-color:var(--warn)}.vis .arr small{display:block;font-size:10px;color:var(--muted)}
.vis .bg{fill:var(--panel)}`;
document.head.appendChild(css);
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

// ---------- grafer ----------
const POS = {s:[70,170], a:[210,60], b:[210,280], c:[370,60], d:[370,280], e:[520,170]};
const KANTER0 = [["s","a",4],["s","b",1],["a","b",2],["a","c",5],["b","d",8],["c","d",1],["c","e",3],["d","e",6],["b","c",7]];
let KANTER = KANTER0.map(k => k.slice());
const NODER = Object.keys(POS);
const nab = u => KANTER.filter(k => k[0] === u || k[1] === u).map(k => [k[0] === u ? k[1] : k[0], k[2], k]).sort((x, y) => x[0] < y[0] ? -1 : 1);
const nk = k => k[0] + k[1];
function svgGraf(st, opt = {}){
  const P = opt.pos || POS, E = opt.kanter || KANTER, dir = opt.dir;
  let s = `<svg viewBox="0 0 600 340" role="img" aria-label="Graf">`;
  if (dir) s += `<defs><marker id="pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--muted)"/></marker></defs>`;
  E.forEach(k => {
    const [x1, y1] = P[k[0]], [x2, y2] = P[k[1]]; const cls = (st.e || {})[nk(k)] || "";
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), r = 24;
    const ax = x1 + dx * r / L, ay = y1 + dy * r / L, bx = x2 - dx * (r + (dir ? 3 : 0)) / L, by = y2 - dy * (r + (dir ? 3 : 0)) / L;
    const mx = (x1 + x2) / 2 - dy / L * 13, my = (y1 + y2) / 2 + dx / L * 13;
    const lab = (st.el || {})[nk(k)] ?? k[2];
    s += `<g class="e ${cls}" style="color:var(--${cls === "tre" ? "accent" : cls ? "ok" : "muted"})"><line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" ${dir ? 'marker-end="url(#pil)"' : ""}/><rect class="bg" x="${mx - 17}" y="${my - 9}" width="34" height="18" rx="4"/><text x="${mx}" y="${my}">${lab}</text></g>`;
  });
  Object.keys(P).forEach(v => {
    const [x, y] = P[v]; const cls = (st.n || {})[v] || ""; const lab = (st.nl || {})[v];
    s += `<g class="n ${cls}"><circle cx="${x}" cy="${y}" r="22"/><text class="id" x="${x}" y="${y}">${v}</text>${lab !== undefined ? `<text class="lab" x="${x}" y="${y > 170 ? y + 38 : y - 36}" text-anchor="middle">${lab}</text>` : ""}</g>`;
  });
  return s + "</svg>";
}
const inf = x => x === Infinity ? "∞" : x;

// ---------- algoritmer som lager stegliste ----------
function bfs(){
  const St = [], d = {}, farge = {}, e = {}; NODER.forEach(v => { d[v] = Infinity; farge[v] = ""; }); d.s = 0; farge.s = "gra";
  const Q = ["s"]; const snap = (t, ekstra = {}) => St.push({t, n: {...farge, ...(ekstra.n || {})}, nl: Object.fromEntries(NODER.map(v => [v, "d=" + inf(d[v])])), e: {...e, ...(ekstra.e || {})}, info: `Kø: ⟨${Q.join(", ")}⟩`});
  snap("Start: s er grå med s.d = 0 og ligger i køen. Alle andre er hvite med d = ∞.");
  while (Q.length) {
    const u = Q.shift(); snap(`Ta ut ${u} fra køen og se på naboene i alfabetisk rekkefølge.`, {n: {[u]: "aktiv"}});
    nab(u).forEach(([v, , k]) => {
      if (farge[v] === "") { farge[v] = "gra"; d[v] = d[u] + 1; e[nk(k)] = "tre"; Q.push(v); snap(`${v} er hvit: sett ${v}.d = ${d[u]} + 1 = ${d[v]}, ${v}.π = ${u}, og legg ${v} i køen.`, {n: {[u]: "aktiv"}, e: {[nk(k)]: "aktiv"}}); }
      else snap(`${v} er allerede oppdaget, så kanten ${u}–${v} gir ingenting.`, {n: {[u]: "aktiv"}, e: {[nk(k)]: "aktiv"}});
    });
    farge[u] = "svart"; snap(`${u} er ferdig og blir svart.`);
  }
  snap("Ferdig. Blå kanter er BFS-treet. d er antall kanter i korteste vei fra s (vektene ignoreres).");
  return St;
}
function dfs(){
  const St = [], farge = {}, d = {}, f = {}, e = {}; let tid = 0; NODER.forEach(v => farge[v] = "");
  const lab = () => Object.fromEntries(NODER.map(v => [v, (d[v] ? d[v] : "") + (f[v] ? "/" + f[v] : "")]));
  const snap = (t, x = {}) => St.push({t, n: {...farge, ...(x.n || {})}, nl: lab(), e: {...e, ...(x.e || {})}, info: `Tid: ${tid}`});
  snap("Start DFS i s. Naboene besøkes i alfabetisk rekkefølge. Etiketten viser oppdaget/ferdig.");
  const visit = (u, fra) => {
    tid++; d[u] = tid; farge[u] = "gra"; snap(`Oppdag ${u}: ${u}.d = ${tid}${fra ? `, via ${fra}` : ""}.`, {n: {[u]: "aktiv"}});
    nab(u).forEach(([v, , k]) => {
      if (farge[v] === "") { e[nk(k)] = "tre"; visit(v, u); }
      else if (farge[v] === "gra" && e[nk(k)] !== "tre") snap(`${v} er grå (en forfar), så ${u}–${v} er en bakkant.`, {n: {[u]: "aktiv"}, e: {[nk(k)]: "aktiv"}});
    });
    tid++; f[u] = tid; farge[u] = "svart"; snap(`${u} er ferdig: ${u}.f = ${tid}.`);
  };
  visit("s"); snap("Ferdig. Blå kanter er DFS-treet. Intervallene [d, f] er nøstet eller disjunkte (parentesteoremet).");
  return St;
}
function dijkstra(){
  const St = [], d = {}, pi = {}, S = new Set(), e = {}; NODER.forEach(v => d[v] = Infinity); d.s = 0;
  const farge = () => Object.fromEntries(NODER.map(v => [v, S.has(v) ? "svart" : d[v] < Infinity ? "gra" : ""]));
  const snap = (t, x = {}) => St.push({t, n: {...farge(), ...(x.n || {})}, nl: Object.fromEntries(NODER.map(v => [v, "d=" + inf(d[v])])), e: {...e, ...(x.e || {})}, info: `Ferdige: {${[...S].join(", ")}}`});
  snap("Start: s.d = 0, alle andre ∞. Ta hele tiden ut noden med minst d som ikke er ferdig.");
  while (S.size < NODER.length) {
    const u = NODER.filter(v => !S.has(v)).sort((x, y) => d[x] - d[y] || (x < y ? -1 : 1))[0]; S.add(u);
    snap(`Ta ut ${u} (d = ${inf(d[u])}). Den er nå ferdig.`, {n: {[u]: "aktiv"}});
    nab(u).filter(([v]) => !S.has(v)).forEach(([v, w, k]) => {
      if (d[u] + w < d[v]) { const gml = d[v]; d[v] = d[u] + w; if (pi[v]) delete e[nk(pi[v])]; pi[v] = k; e[nk(k)] = "tre"; snap(`Relax(${u}, ${v}): ${inf(gml)} > ${d[u]} + ${w}, så ${v}.d = ${d[v]} og ${v}.π = ${u}.`, {n: {[u]: "aktiv"}, e: {[nk(k)]: "aktiv"}}); }
      else snap(`Relax(${u}, ${v}): ${d[v]} ≤ ${d[u]} + ${w} = ${d[u] + w}, ingen endring.`, {n: {[u]: "aktiv"}, e: {[nk(k)]: "aktiv"}});
    });
  }
  snap("Ferdig. Blå kanter er korteste-vei-treet fra s.");
  return St;
}
function prim(){
  const St = [], key = {}, pi = {}, Q = new Set(NODER), e = {}; NODER.forEach(v => key[v] = Infinity); key.s = 0;
  const farge = () => Object.fromEntries(NODER.map(v => [v, !Q.has(v) ? "svart" : key[v] < Infinity ? "gra" : ""]));
  const snap = (t, x = {}) => St.push({t, n: {...farge(), ...(x.n || {})}, nl: Object.fromEntries(NODER.map(v => [v, "key=" + inf(key[v])])), e: {...e, ...(x.e || {})}, info: `Vekt så langt: ${Object.values(pi).reduce((s, k) => s + k[2], 0)}`});
  snap("Start Prim i s: s.key = 0, alle andre ∞.");
  while (Q.size) {
    const u = [...Q].sort((x, y) => key[x] - key[y] || (x < y ? -1 : 1))[0]; Q.delete(u);
    if (pi[u]) e[nk(pi[u])] = "tre";
    snap(`Extract-Min gir ${u} (key = ${key[u]}).${pi[u] ? ` Kanten ${pi[u][0]}–${pi[u][1]} legges i treet.` : ""}`, {n: {[u]: "aktiv"}});
    nab(u).filter(([v]) => Q.has(v)).forEach(([v, w, k]) => {
      if (w < key[v]) { key[v] = w; pi[v] = k; snap(`${v}: w(${u}, ${v}) = ${w} < gammel key, så ${v}.key = ${w} og ${v}.π = ${u}.`, {n: {[u]: "aktiv"}, e: {[nk(k)]: "aktiv"}}); }
      else snap(`${v}: w(${u}, ${v}) = ${w} ≥ ${v}.key = ${key[v]}, ingen endring.`, {n: {[u]: "aktiv"}, e: {[nk(k)]: "aktiv"}});
    });
  }
  snap(`Ferdig. MST-vekt: ${Object.values(pi).reduce((s, k) => s + k[2], 0)}.`);
  return St;
}
function kruskal(){
  const St = [], par = {}, e = {}; NODER.forEach(v => par[v] = v);
  const find = v => par[v] === v ? v : (par[v] = find(par[v]));
  let vekt = 0; const sortert = KANTER.slice().sort((x, y) => x[2] - y[2] || (nk(x) < nk(y) ? -1 : 1));
  const lab = () => Object.fromEntries(NODER.map(v => [v, "mengde " + find(v)]));
  const snap = (t, x = {}) => St.push({t, n: x.n || {}, nl: lab(), e: {...e, ...(x.e || {})}, info: `Sortert: ${sortert.map(k => `${k[0]}${k[1]}(${k[2]})`).join(" ")} · vekt ${vekt}`});
  snap("Kruskal: sorter kantene etter vekt. Hver node er sin egen mengde.");
  sortert.forEach(k => {
    const [u, v, w] = k;
    if (find(u) !== find(v)) { par[find(u)] = find(v); e[nk(k)] = "tre"; vekt += w; snap(`${u}–${v} (${w}): ${u} og ${v} er i ulike mengder. Ta med kanten og slå sammen mengdene.`, {e: {[nk(k)]: "aktiv"}, n: {[u]: "aktiv", [v]: "aktiv"}}); }
    else { e[nk(k)] = "forkastet"; snap(`${u}–${v} (${w}): begge er i samme mengde, så kanten ville laget en sykel. Hopp over.`, {n: {[u]: "aktiv", [v]: "aktiv"}}); }
  });
  snap(`Ferdig. MST-vekt: ${vekt}.`); return St;
}
// ---------- Build-Max-Heap ----------
let HEAP0 = [4, 1, 3, 2, 16, 9, 10, 14, 8, 7];
function heapSteg(){
  const A = HEAP0.slice(), n = A.length, St = [];
  const snap = (t, hl = [], hl2 = []) => St.push({t, A: A.slice(), hl, hl2});
  snap(`Build-Max-Heap: kall Max-Heapify for i = ⌊n/2⌋ = ${Math.floor(n / 2)} ned til 1.`);
  const heapify = i => {
    const l = 2 * i, r = 2 * i + 1; let m = i;
    if (l <= n && A[l - 1] > A[m - 1]) m = l; if (r <= n && A[r - 1] > A[m - 1]) m = r;
    if (m !== i) { snap(`Max-Heapify(${i}): A[${i}] = ${A[i - 1]} er mindre enn barnet A[${m}] = ${A[m - 1]}. Bytt.`, [i], [m]); [A[i - 1], A[m - 1]] = [A[m - 1], A[i - 1]]; snap(`Etter bytte. Fortsett ned fra posisjon ${m}.`, [m]); heapify(m); }
    else snap(`Max-Heapify(${i}): A[${i}] = ${A[i - 1]} er minst like stor som barna. Ferdig her.`, [i]);
  };
  for (let i = Math.floor(n / 2); i >= 1; i--) heapify(i);
  snap("Ferdig: max-heap. Roten er størst, og hver forelder er ≥ barna."); return St;
}
function svgHeap(st){
  const n = st.A.length; let s = `<svg viewBox="0 0 600 300" role="img" aria-label="Heap">`;
  const pos = i => { const dyb = Math.floor(Math.log2(i)), fra = 2 ** dyb, ant = 2 ** dyb; return [600 * ((i - fra) + .5) / ant, 40 + dyb * 75]; };
  for (let i = 2; i <= n; i++) { const [x1, y1] = pos(Math.floor(i / 2)), [x2, y2] = pos(i); s += `<g class="e"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/></g>`; }
  for (let i = 1; i <= n; i++) { const [x, y] = pos(i); const cls = st.hl.includes(i) ? "aktiv" : st.hl2.includes(i) ? "gra" : ""; s += `<g class="n ${cls}"><circle cx="${x}" cy="${y}" r="21"/><text class="id" x="${x}" y="${y}">${st.A[i - 1]}</text><text class="lab" x="${x + 26}" y="${y - 16}">${i}</text></g>`; }
  return s + "</svg>" + `<div class="arr">${st.A.map((v, i) => `<span class="${st.hl.includes(i + 1) ? "hl" : st.hl2.includes(i + 1) ? "hl2" : ""}">${v}<small>${i + 1}</small></span>`).join("")}</div>`;
}
// ---------- Edmonds-Karp ----------
const FPOS = {s:[60,170], a:[210,70], b:[210,270], c:[390,70], d:[390,270], t:[540,170]};
let FK0 = [["s","a",10],["s","b",8],["a","b",2],["a","c",6],["b","d",9],["c","t",9],["d","c",4],["d","t",7]];
function ekSteg(){
  const St = [], E = FK0.map(k => k.slice()), f = {}; E.forEach(k => f[nk(k)] = 0);
  const lab = () => Object.fromEntries(E.map(k => [nk(k), `${f[nk(k)]}/${k[2]}`]));
  let total = 0;
  const snap = (t, x = {}) => St.push({t, n: x.n || {}, e: x.e || {}, el: lab(), info: `|f| = ${total}`});
  snap("Edmonds-Karp: start med null flyt. Etikettene viser flyt/kapasitet.");
  for (;;) {
    const par = {s: null}, q = ["s"];
    while (q.length && !("t" in par)) { const u = q.shift(); Object.keys(FPOS).sort().forEach(v => { if (v in par) return;
      const fram = E.find(k => k[0] === u && k[1] === v), bak = E.find(k => k[0] === v && k[1] === u);
      const cf = (fram ? fram[2] - f[nk(fram)] : 0) + (bak ? f[nk(bak)] : 0); if (cf > 0) { par[v] = [u, fram, bak]; q.push(v); } }); }
    if (!("t" in par)) break;
    const sti = []; let b = Infinity; for (let v = "t"; v !== "s"; v = par[v][0]) { const [u, fram, bak] = par[v]; const cf = (fram ? fram[2] - f[nk(fram)] : 0) + (bak ? f[nk(bak)] : 0); b = Math.min(b, cf); sti.unshift([u, v, fram, bak]); }
    const hl = {}; sti.forEach(([, , fram, bak]) => { hl[nk(fram || bak)] = "sti"; });
    snap(`BFS i restnettet finner korteste sti ${["s", ...sti.map(x => x[1])].join(" → ")} med flaskehals ${b}.`, {e: hl, n: Object.fromEntries(["s", ...sti.map(x => x[1])].map(v => [v, "aktiv"]))});
    sti.forEach(([u, v, fram, bak]) => { let rest = b; if (bak) { const tilb = Math.min(rest, f[nk(bak)]); f[nk(bak)] -= tilb; rest -= tilb; } if (rest && fram) f[nk(fram)] += rest; });
    total += b; snap(`Send ${b} langs stien${sti.some(x => !x[2]) ? " (bakoverkanter opphever flyt)" : ""}. Nå er |f| = ${total}.`, {e: hl});
  }
  const nås = new Set(["s"]), q = ["s"];
  while (q.length) { const u = q.shift(); Object.keys(FPOS).forEach(v => { if (nås.has(v)) return; const fram = E.find(k => k[0] === u && k[1] === v), bak = E.find(k => k[0] === v && k[1] === u);
    if ((fram ? fram[2] - f[nk(fram)] : 0) + (bak ? f[nk(bak)] : 0) > 0) { nås.add(v); q.push(v); } }); }
  const snitt = {}; E.forEach(k => { if (nås.has(k[0]) && !nås.has(k[1])) snitt[nk(k)] = "tre"; });
  snap(`Ingen flere forøkende stier, så maks flyt er ${total}. S = {${[...nås].join(", ")}} er det som nås fra s i restnettet. De blå kantene krysser snittet, og kapasitetene deres summerer til ${total}.`, {n: Object.fromEntries([...nås].map(v => [v, "svart"])), e: snitt});
  return St;
}

const ALG = [
 {id:"bfs", navn:"BFS", t:"T08", lag: bfs, graf: true},
 {id:"dfs", navn:"DFS", t:"T08", lag: dfs, graf: true},
 {id:"dijkstra", navn:"Dijkstra", t:"T10", lag: dijkstra, graf: true},
 {id:"prim", navn:"Prim", t:"T09", lag: prim, graf: true},
 {id:"kruskal", navn:"Kruskal", t:"T09", lag: kruskal, graf: true},
 {id:"heap", navn:"Build-Max-Heap", t:"T05", lag: heapSteg, heap: true},
 {id:"ek", navn:"Edmonds-Karp", t:"T12", lag: ekSteg, flyt: true}
];
let aktiv = "dijkstra", steg = [], i = 0, auto = null;
function last(id){ aktiv = id; steg = ALG.find(a => a.id === id).lag(); i = 0; }
function tegnSteg(){
  const a = ALG.find(x => x.id === aktiv), st = steg[i];
  const fig = a.heap ? svgHeap(st) : a.flyt ? svgGraf(st, {pos: FPOS, kanter: FK0, dir: true}) : svgGraf(st);
  const el = document.getElementById("vis-fig"); if (!el) return false;
  el.innerHTML = fig;
  document.getElementById("vis-tekst").innerHTML = `<b>Steg ${i + 1} av ${steg.length}.</b> ${st.t}${st.info ? `<div class="small muted">${st.info}</div>` : ""}`;
  document.getElementById("vis-forrige").disabled = i === 0; document.getElementById("vis-neste").disabled = i === steg.length - 1;
  return true;
}
EXT.routes.vis = parts => {
  if (parts[1] && ALG.some(a => a.id === parts[1])) { if (parts[1] !== aktiv || !steg.length) last(parts[1]); } else if (!steg.length) last(aktiv);
  const a = ALG.find(x => x.id === aktiv);
  return `<h1>Visualiseringer</h1><p class="lead">Gå gjennom algoritmene steg for steg på små eksempler, slik du må spore dem for hånd på eksamen. Naboer behandles i alfabetisk rekkefølge.</p>
  <div class="row">${ALG.map(x => `<a class="btn ${x.id === aktiv ? "primary" : ""}" href="#/vis/${x.id}">${x.navn}</a>`).join("")}</div>
  <div class="vis card"><div class="row" style="justify-content:space-between"><b>${a.navn}</b><a class="chip acc" href="#/teori/${a.t}">${a.t} ${APP.esc(APP.temaById[a.t].tittel)}</a></div>
  <div id="vis-fig" style="margin-top:.6rem"></div>
  <div class="steg" id="vis-tekst"></div>
  <div class="kontroll"><button class="btn" id="vis-start">⏮ Start</button><button class="btn" id="vis-forrige">← Forrige</button><button class="btn primary" id="vis-neste">Neste →</button><button class="btn" id="vis-auto">▶ Spill av</button><button class="btn" id="vis-ny">Nye tall</button></div>
  <p class="small muted">${a.graf ? "Fargekoder: gul = oppdaget/i kø, grønn = behandles nå, blå = ferdig. Blå kanter er treet som bygges. Stiplet rød = forkastet." : a.flyt ? "Grønn sti = forøkende sti. Til slutt er S-siden av minimalt snitt blå." : "Grønn = posisjonen som behandles, gul = barnet det byttes med."}</p></div>
  <div class="note small">Prøv å forutsi neste steg før du trykker. Bruk «Nye tall» for å få nye vekter eller verdier.</div>`;
};
EXT.bind.vis = () => {
  clearInterval(auto); auto = null;
  if (!tegnSteg()) return;
  const g = id => document.getElementById(id);
  g("vis-start").onclick = () => { i = 0; tegnSteg(); };
  g("vis-forrige").onclick = () => { if (i > 0) i--; tegnSteg(); };
  g("vis-neste").onclick = () => { if (i < steg.length - 1) i++; tegnSteg(); };
  g("vis-auto").onclick = () => { if (auto) { clearInterval(auto); auto = null; g("vis-auto").textContent = "▶ Spill av"; return; }
    g("vis-auto").textContent = "⏸ Pause"; auto = setInterval(() => { if (!document.getElementById("vis-fig") || i >= steg.length - 1) { clearInterval(auto); auto = null; const b = document.getElementById("vis-auto"); if (b) b.textContent = "▶ Spill av"; return; } i++; tegnSteg(); }, 1200); };
  g("vis-ny").onclick = () => {
    const a = ALG.find(x => x.id === aktiv);
    if (a.heap) { do { HEAP0 = Array.from({length: 10}, () => R(1, 40)); } while (new Set(HEAP0).size < 10); }
    else if (a.flyt) FK0 = FK0.map(k => [k[0], k[1], R(2, 10)]);
    else KANTER = KANTER0.map(k => [k[0], k[1], R(1, 9)]);
    last(aktiv); tegnSteg();
  };
};
document.addEventListener("keydown", ev => { if (!document.getElementById("vis-fig") || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if (ev.key === "ArrowRight" && i < steg.length - 1) { i++; tegnSteg(); } if (ev.key === "ArrowLeft" && i > 0) { i--; tegnSteg(); } });
EXT.search.push(...ALG.map(a => ({h:`#/vis/${a.id}`, t:`Visualisering: ${a.navn}`, s:"Visualisering", x:("visualisering animasjon steg " + a.navn).toLowerCase()})));
})();
