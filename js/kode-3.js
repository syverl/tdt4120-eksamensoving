// Kodevisualisering, del 3: funksjoner og algoritmer fra øvingene 2b og 8–13 (T08–T13).
// Pseudokoden er skrevet med egne ord; kode.js må være lastet først.
(function(){
"use strict";
const K = window.__KV; if (!K) return;
const {fmt, R, tall, tilf, unike, noder, adj, vektt, sssp, relax, sirkel} = K.h, ny = K.ny;
const sjekk = (b, m) => { if (!b) throw new Error("Intern feil: " + m); };
const avrund = x => Math.round(x * 1000) / 1000;
const ordliste = (s, navn, re, maks) => { const v = String(s).trim().split(/[\s,;]+/).filter(Boolean); if (!v.length || v.length > maks || v.some(x => !re.test(x))) throw new Error(`${navn}: ugyldig format.`); return v; };

// ================= T08 =================
const G_DAG = {pos:{a:[70,80], b:[230,80], c:[390,80], d:[70,260], e:[230,260], f:[390,260], g:[530,170]}, w:600, h:340, dir:true,
  kanter:[["a","b"],["a","d"],["b","c"],["b","e"],["d","e"],["e","f"],["c","g"],["f","g"]]};
ny({id:"topologisk-sortering", navn:"Topological-Sort", t:"T08", ov:"8", blokker:["TOPOLOGICAL-SORT", "DFS", "DFS-VISIT"], G:G_DAG,
 fast:"Grafen er fast (en DAG). DFS tar nodene og naboene i alfabetisk rekkefølge.",
 om:"Kjør DFS og sett hver node først i en lenket liste når den blir ferdig. Da kommer alle kanter fra venstre til høyre i listen. Θ(V + E).",
 inn:[], lag(){
  const G = G_DAG, N = noder(G), farge = {}, d = {}, f = {}, e = {}, L = [], St = [], stack = []; let tid = 0;
  N.forEach(v => farge[v] = "HVIT");
  const snap = (b, l, note, ek = {}) => St.push({b, l, note, stack: stack.slice(), graf:{n:{...Object.fromEntries(N.map(v => [v, farge[v] === "GRÅ" ? "gra" : farge[v] === "SVART" ? "svart" : ""])), ...(ek.n || {})}, nl:Object.fromEntries(N.map(v => [v, d[v] ? d[v] + "/" + (f[v] || "") : ""])), e:{...e, ...(ek.e || {})}}, lister:[{n:"L", v:L.slice()}], vars:{time: tid, ...(ek.vars || {})}});
  const visit = u => {
    stack.push(`DFS-VISIT(G, ${u})`);
    tid++; d[u] = tid; snap("DFS-VISIT", 1, `time = ${tid}.`, {n:{[u]: "aktiv"}, vars:{u}}); snap("DFS-VISIT", 2, `${u}.d = ${tid}.`, {n:{[u]: "aktiv"}, vars:{u}});
    farge[u] = "GRÅ"; snap("DFS-VISIT", 3, `${u} blir GRAY.`, {n:{[u]: "aktiv"}, vars:{u}});
    for (const v of adj(G, u)){
      snap("DFS-VISIT", 4, `Kanten (${u}, ${v}).`, {n:{[u]: "aktiv"}, e:{[u + ">" + v]: "aktiv"}, vars:{u, v}});
      if (farge[v] === "HVIT"){ snap("DFS-VISIT", 5, `${v} er WHITE.`, {n:{[u]: "aktiv"}, e:{[u + ">" + v]: "aktiv"}, vars:{u, v}}); e[u + ">" + v] = "tre"; snap("DFS-VISIT", 6, `${v}.π = ${u}.`, {n:{[u]: "aktiv"}, vars:{u, v}}); snap("DFS-VISIT", 7, `Besøk ${v}.`, {n:{[u]: "aktiv"}, vars:{u, v}}); visit(v); }
      else { sjekk(farge[v] !== "GRÅ", "sykel i DAG"); snap("DFS-VISIT", 5, `${v} er BLACK: allerede ferdig.`, {n:{[u]: "aktiv"}, vars:{u, v}}); }
    }
    tid++; snap("DFS-VISIT", 8, `time = ${tid}.`, {n:{[u]: "hl"}, vars:{u}}); f[u] = tid; snap("DFS-VISIT", 9, `${u}.f = ${tid}.`, {n:{[u]: "hl"}, vars:{u}});
    farge[u] = "SVART"; snap("DFS-VISIT", 10, `${u} er ferdig (BLACK).`, {n:{[u]: "hl"}, vars:{u}});
    L.unshift(u); snap("TOPOLOGICAL-SORT", 2, `Sett ${u} først i L.`, {n:{[u]: "hl"}, vars:{u}});
    stack.pop();
  };
  snap("TOPOLOGICAL-SORT", 1, "Kall DFS(G). Etiketten viser d/f.");
  snap("DFS", 1, `For hver node ${N.join(", ")}:`); snap("DFS", 2, "color = WHITE."); snap("DFS", 3, "π = NIL.");
  snap("DFS", 4, "time = 0.");
  for (const u of N){ snap("DFS", 5, `u = ${u}.`, {n:{[u]: "aktiv"}}); if (farge[u] === "HVIT"){ snap("DFS", 6, `${u} er WHITE.`, {n:{[u]: "aktiv"}}); snap("DFS", 7, `Kall DFS-VISIT(G, ${u}).`, {n:{[u]: "aktiv"}}); visit(u); } else snap("DFS", 6, `${u} er allerede besøkt.`); }
  const pos = Object.fromEntries(L.map((v, i) => [v, i])); sjekk(G.kanter.every(([u, v]) => pos[u] < pos[v]), "ikke topologisk");
  snap("TOPOLOGICAL-SORT", 3, `L = ⟨${L.join(", ")}⟩: synkende ferdigtid, og alle kanter peker framover. Med en tabell i stedet for lenket liste kan man legge til bakerst og snu til slutt.`);
  return St;
 }});

const G_SCC = {pos:{a:[60,80], b:[200,80], c:[340,80], d:[480,80], e:[60,250], f:[200,250], g:[340,250], h:[480,250]}, w:560, h:330, dir:true,
  kanter:[["a","b"],["b","c"],["b","e"],["b","f"],["c","d"],["c","g"],["d","c"],["d","h"],["e","a"],["e","f"],["f","g"],["g","f"],["g","h"]]};
ny({id:"scc", navn:"Sterkt sammenhengende komponenter", t:"T08", ov:"8", blokker:["STRONGLY-CONNECTED-COMPONENTS"], G:G_SCC,
 fast:"Grafen er fast (som CLRS fig. 20.9, uten selvløkken i h). Nodene tas i alfabetisk rekkefølge i første DFS.",
 om:"Kosarajus algoritme: DFS for ferdigtider, snu alle kanter, og DFS igjen i synkende ferdigtid. Hvert tre i andre runde er én komponent. Θ(V + E).",
 inn:[], lag(){
  const G = G_SCC, N = noder(G), GT = {...G, kanter: G.kanter.map(([u, v]) => [v, u])}, St = [], d = {}, f = {}, farge = {}, komp = {}; let tid = 0;
  N.forEach(v => farge[v] = "HVIT");
  const snap = (l, note, ek = {}) => St.push({l, note, grafG: ek.GT ? GT : G, graf:{n:{...Object.fromEntries(N.map(v => [v, komp[v] ? (komp[v] % 2 ? "ok" : "svart") : farge[v] === "GRÅ" ? "gra" : farge[v] === "SVART" ? "svart" : ""])), ...(ek.n || {})}, nl:Object.fromEntries(N.map(v => [v, (komp[v] ? "K" + komp[v] + " " : "") + (d[v] ? d[v] + "/" + (f[v] || "") : "")])), e: ek.e || {}}, vars: ek.vars || {}});
  const dfs = (Gx, u, cb) => { farge[u] = "GRÅ"; cb("inn", u); for (const v of adj(Gx, u)) if (farge[v] === "HVIT") dfs(Gx, v, cb); farge[u] = "SVART"; cb("ut", u); };
  snap(1, "Runde 1: vanlig DFS på G. Etiketten viser d/f.");
  for (const u of N) if (farge[u] === "HVIT") dfs(G, u, (h, v) => { tid++; if (h === "inn"){ d[v] = tid; snap(1, `${v} oppdages (d = ${tid}).`, {n:{[v]: "aktiv"}}); } else { f[v] = tid; snap(1, `${v} er ferdig (f = ${tid}).`, {n:{[v]: "hl"}}); } });
  const ord = N.slice().sort((a, b) => f[b] - f[a]);
  N.forEach(v => farge[v] = "HVIT");
  snap(2, `Gᵀ: alle kanter er snudd. Synkende f: ${ord.join(", ")}.`, {GT: true});
  let k = 0;
  for (const u of ord) if (farge[u] === "HVIT"){
    k++; const ms = []; snap(3, `${u} har høyest f av de gjenstående: start et nytt tre (komponent ${k}).`, {GT: true, n:{[u]: "aktiv"}});
    dfs(GT, u, (h, v) => { if (h === "inn"){ komp[v] = k; ms.push(v); snap(3, `${v} nås fra ${u} i Gᵀ: samme komponent.`, {GT: true, n:{[v]: "aktiv"}}); } });
    snap(4, `Komponent ${k} = {${ms.join(", ")}}.`, {GT: true});
  }
  sjekk(k === 4, "feil antall komponenter");
  snap(4, `${k} komponenter. Komponentgrafen er alltid en DAG.`);
  return St;
 }});

const G_PAKKE = {pos:{app:[300,40], web:[150,140], db:[450,140], http:[80,270], json:[300,270], net:[520,270]}, w:600, h:320, dir:true,
  kanter:[["app","web"],["app","db"],["web","http"],["web","json"],["db","json"],["db","net"],["http","net"]]};
ny({id:"pakkesystem", navn:"Pakkesystem (resolve_and_install)", t:"T08", ov:"8", blokker:["RESOLVE-AND-INSTALL"], G:G_PAKKE,
 fast:"Pakkene og avhengighetene er faste. Pilene går fra en pakke til det den avhenger av.",
 om:"Installer en pakke etter at alt den avhenger av er installert. Det er en DFS der installasjonen skjer når noden er ferdig, altså omvendt topologisk rekkefølge.",
 kode:`RESOLVE-AND-INSTALL(p)
1  if p.is_installed: return
2  for hver q ∈ p.dependencies
3      RESOLVE-AND-INSTALL(q)
4  INSTALL(p);  p.is_installed = TRUE`,
 inn:[{k:"fer", lab:"Allerede installert", def:"net", tilf:() => ["net", "json", "net json", ""][R(0, 3)]}, {k:"p", lab:"Installer", def:"app", tilf:() => ["app", "web", "db"][R(0, 2)]}],
 lag({fer, p}){
  const G = G_PAKKE, N = noder(G), inst = new Set(String(fer).trim().split(/\s+/).filter(Boolean)), mål = String(p).trim();
  if ([...inst].some(x => !N.includes(x)) || !N.includes(mål)) throw new Error(`Pakkene heter ${N.join(", ")}.`);
  const lukk = x => adj(G, x).forEach(y => { if (!inst.has(y)){ inst.add(y); lukk(y); } }); [...inst].forEach(lukk);
  const St = [], stack = [], rekke = [];
  const snap = (l, note, ek = {}) => St.push({l, note, stack: stack.slice(), graf:{n:{...Object.fromEntries(N.map(v => [v, inst.has(v) ? "ok" : ""])), ...(ek.n || {})}, e: ek.e || {}}, lister:[{n:"Installert nå", v: rekke.slice()}]});
  snap(0, `Grønne pakker er installert${inst.size ? " (og alt de avhenger av)" : ""}.`);
  const rai = x => {
    stack.push(`RESOLVE-AND-INSTALL(${x})`);
    if (inst.has(x)){ snap(1, `${x} er allerede installert: return.`, {n:{[x]: "hl"}}); stack.pop(); return; }
    snap(1, `${x} er ikke installert.`, {n:{[x]: "aktiv"}});
    for (const q of adj(G, x)){ snap(2, `${x} avhenger av ${q}.`, {n:{[x]: "aktiv"}, e:{[x + ">" + q]: "aktiv"}}); snap(3, `Sørg for at ${q} er installert først.`, {n:{[x]: "aktiv"}, e:{[x + ">" + q]: "aktiv"}}); rai(q); }
    sjekk(adj(G, x).every(q => inst.has(q)), "avhengighet mangler");
    inst.add(x); rekke.push(x); snap(4, `Alt ${x} trenger er på plass: INSTALL(${x}).`, {n:{[x]: "hl"}});
    stack.pop();
  };
  rai(mål);
  snap(0, `Ferdig. Rekkefølge: ${rekke.join(", ") || "ingenting nytt"}. Hver pakke behandles høyst én gang: Θ(V + E).`);
  return St;
 }});

ny({id:"kompatibilitetsgraf", navn:"Lage grafrepresentasjon (kompatibilitet)", t:"T08", ov:"8", blokker:["COMPATIBILITY-GRAPH"],
 om:"Lag naboliste fra donorer til mottakere som har minst k like attributter (compatibility_graph). Θ(|D| · |M| · a) for a attributter.",
 kode:`COMPATIBILITY-GRAPH(D, M, k)
1  kanter[0..|D| − 1] = tomme lister
2  for d = 0 to |D| − 1
3      for m = 0 to |M| − 1
4          like = antall j der D[d][j] == M[m][j]
5          if like ≥ k: legg m til i kanter[d]
6  return kanter`,
 inn:[{k:"D", lab:"Donorer (attributter skilt med komma, personer med /)", def:"A,ung,k / 0,ung,m / A,eldre,m", tilf:() => Array.from({length: 3}, () => [["A", "0", "B"][R(0, 2)], ["ung", "eldre"][R(0, 1)], ["k", "m"][R(0, 1)]].join(",")).join(" / ")},
      {k:"M", lab:"Mottakere", def:"A,ung,m / 0,eldre,k", tilf:() => Array.from({length: 2}, () => [["A", "0", "B"][R(0, 2)], ["ung", "eldre"][R(0, 1)], ["k", "m"][R(0, 1)]].join(",")).join(" / ")},
      {k:"k", lab:"k", def:"2", tilf:() => String(R(1, 3))}],
 lag({D, M, k}){
  const les = (s, n) => { const v = String(s).split("/").map(r => r.trim().split(",").map(x => x.trim())); if (!v.length || v.length > 5 || v.some(r => r.length !== v[0].length || r.some(x => !x))) throw new Error(`${n}: like mange attributter per person, høyst 5 personer.`); return v; };
  const Dv = les(D, "Donorer"), Mv = les(M, "Mottakere"), kk = tall(k, "k", {min: 0, max: 9, len: [1, 1]})[0];
  if (Dv[0].length !== Mv[0].length) throw new Error("Donorer og mottakere må ha like mange attributter.");
  const a = Dv[0].length, E = Dv.map(() => []), St = [], H = Array.from({length: a}, (_, j) => "attr " + j);
  const snap = (l, note, d = null, m = null, vars = {}) => { const cD = {}, cM = {}; if (d !== null && m !== null) for (let j = 0; j < a; j++){ const lik = Dv[d][j] === Mv[m][j]; cD[d + "," + j] = lik ? "ok" : "hl"; cM[m + "," + j] = lik ? "ok" : "hl"; }
    St.push({l, note, tabs:[{n:"Donorer D", hj:"", rh:Dv.map((_, i) => "d" + i), ch:H, v:Dv, c:cD}, {n:"Mottakere M", hj:"", rh:Mv.map((_, i) => "m" + i), ch:H, v:Mv, c:cM}], kjeder:{n:"kanter", rader:E.map((v, i) => ({lab:"d" + i, v:v.map(x => "m" + x), c: i === d ? "hl" : ""}))}, vars:{k: kk, ...vars}}); };
  snap(1, "Tomme naboliste for hver donor.");
  for (let d = 0; d < Dv.length; d++){
    snap(2, `d = ${d}.`, null, null, {d});
    for (let m = 0; m < Mv.length; m++){
      snap(3, `m = ${m}.`, null, null, {d, m});
      const like = Dv[d].filter((x, j) => x === Mv[m][j]).length;
      snap(4, `Donor ${d} og mottaker ${m} har ${like} like attributter (grønne).`, d, m, {d, m, like});
      if (like >= kk){ E[d].push(m); snap(5, `${like} ≥ ${kk}: legg til kanten (d${d}, m${m}).`, d, m, {d, m, like}); }
      else snap(5, `${like} < ${kk}: ikke kompatible.`, d, m, {d, m, like});
    }
  }
  snap(6, "return kanter. Den bipartitte grafen kan brukes til maksimal matching (flyt) senere.");
  return St;
 }});

ny({id:"misunnelse", navn:"Misunnelsessykler", t:"T08", ov:"8", blokker:["DETECT-ENVY-CYCLE", "VISIT"],
 om:"Agent i misunner j hvis values[i][j] > values[i][i]. En sykel i misunnelsesgrafen finnes med DFS: en bakoverkant til en grå node lukker sykelen (detect_envy_cycle).",
 kode:`DETECT-ENVY-CYCLE(n, values)
1  for i = 0 to n − 1                  // lag misunnelsesgrafen
2      Adj[i] = ⟨j : values[i][j] > values[i][i]⟩
3  for hver node u: u.farge = HVIT
4  for hver node u med u.farge == HVIT
5      VISIT(u)                        // stopper hvis en sykel blir funnet
6  return NIL

VISIT(u)
1  u.farge = GRÅ
2  for hver v ∈ Adj[u]
3      if v.farge == GRÅ: return sykelen v → … → u (følg π fra u tilbake til v)
4      if v.farge == HVIT: v.π = u;  VISIT(v)
5  u.farge = SVART`,
 inn:[{k:"V", lab:"values (rader skilt med /)", def:"3 5 1 2 / 2 4 1 6 / 1 2 3 2 / 7 1 1 2", tilf:() => Array.from({length: 4}, () => tilf(4, 1, 6)).join(" / ")}],
 lag({V}){
  const M = String(V).split("/").map(r => tall(r, "values", {min: -99, max: 99, len: [1, 6]})), n = M.length;
  if (n > 6 || M.some(r => r.length !== n)) throw new Error("values må være en n × n-matrise (n ≤ 6).");
  const ids = M.map((_, i) => String(i)), Adj = M.map((r, i) => r.map((x, j) => j).filter(j => j !== i && M[i][j] > M[i][i]));
  this.G = {pos: sirkel(ids, 520, 320), w: 520, h: 320, dir: true, kanter: []};
  const G = this.G, farge = {}, pi = {}, St = [], stack = [], e = {}; let syk = null;
  const snap = (b, l, note, ek = {}) => St.push({b, l, note, stack: stack.slice(), graf:{n:{...Object.fromEntries(ids.map(v => [v, farge[v] === "GRÅ" ? "gra" : farge[v] === "SVART" ? "svart" : ""])), ...(ek.n || {})}, e:{...e, ...(ek.e || {})}}, tabs:[{n:"values", hj:"", rh:ids, ch:ids, v:M, c: ek.c || {}}], vars: ek.vars || {}});
  snap("DETECT-ENVY-CYCLE", 1, "Lag misunnelsesgrafen rad for rad.");
  for (let i = 0; i < n; i++){
    Adj[i].forEach(j => G.kanter.push([String(i), String(j)]));
    const c = {[i + "," + i]: "src"}; Adj[i].forEach(j => c[i + "," + j] = "hl");
    snap("DETECT-ENVY-CYCLE", 2, Adj[i].length ? `Agent ${i} verdsetter egen samling til ${M[i][i]} og misunner ${Adj[i].join(", ")}.` : `Agent ${i} misunner ingen.`, {c, n:{[i]: "aktiv"}});
  }
  ids.forEach(v => farge[v] = "HVIT"); snap("DETECT-ENVY-CYCLE", 3, "Alle er HVITE.");
  const visit = u => {
    stack.push(`VISIT(${u})`);
    farge[u] = "GRÅ"; snap("VISIT", 1, `${u} blir GRÅ.`, {n:{[u]: "aktiv"}});
    for (const v of Adj[u].map(String)){
      const k = u + ">" + v; snap("VISIT", 2, `${u} misunner ${v}, som er ${farge[v]}.`, {n:{[u]: "aktiv"}, e:{[k]: "aktiv"}});
      if (farge[v] === "GRÅ"){ syk = [u]; let x = u; while (x !== v){ x = pi[x]; syk.unshift(x); }
        const ek = {}; syk.forEach((a, i) => ek[a + ">" + syk[(i + 1) % syk.length]] = "sti");
        snap("VISIT", 3, `${v} er GRÅ: bakoverkant! Sykel ${syk.join(" → ")} → ${syk[0]}.`, {e: ek, n: Object.fromEntries(syk.map(a => [a, "hl"]))}); stack.pop(); return true; }
      if (farge[v] === "HVIT"){ pi[v] = u; e[k] = "tre"; snap("VISIT", 4, `${v}.π = ${u}, besøk ${v}.`, {n:{[u]: "aktiv"}}); if (visit(v)){ stack.pop(); return true; } }
    }
    farge[u] = "SVART"; snap("VISIT", 5, `${u} er ferdig.`); stack.pop(); return false;
  };
  for (const u of ids) if (farge[u] === "HVIT"){ snap("DETECT-ENVY-CYCLE", 4, `${u} er HVIT.`, {n:{[u]: "aktiv"}}); snap("DETECT-ENVY-CYCLE", 5, `VISIT(${u}).`); if (visit(u)) break; }
  if (syk){ sjekk(syk.every((a, i) => Adj[+a].includes(+syk[(i + 1) % syk.length])), "ugyldig sykel"); snap("DETECT-ENVY-CYCLE", 5, `return [${syk.join(", ")}]. Agentene kan bytte samlinger langs sykelen, og alle får det bedre. Θ(n²) for å lage grafen.`); }
  else snap("DETECT-ENVY-CYCLE", 6, "Ingen bakoverkant: grafen er asyklisk, return NIL.");
  return St;
 }});

ny({id:"veibygging", navn:"Veibygging (korteste vei i rutenett)", t:"T08", ov:"8", blokker:["SHORTEST-ROAD"],
 om:"BFS i et rutenett der # ikke kan bygges gjennom. Første gang målet tas ut av køen, er avstanden korteste mulig (shortest_road).",
 kode:`SHORTEST-ROAD(kart, start, slutt)
1  for hver rute v: v.d = ∞;  v.π = NIL
2  start.d = 0;  Q = ⟨start⟩
3  while Q ≠ ∅
4      u = DEQUEUE(Q)
5      if u == slutt: return stien start → … → slutt (følg π baklengs)
6      for hver nabo v av u (opp, ned, venstre, høyre) med kart[v] == TRUE
7          if v.d == ∞
8              v.d = u.d + 1;  v.π = u;  ENQUEUE(Q, v)
9  return NIL`,
 inn:[{k:"kart", lab:"Kart (S start, E slutt, # blokkert, rader med /)", def:"S..#.. / .#.#.. / .#...# / ...#.E", tilf:() => Array.from({length: 5}, (_, r) => Array.from({length: 6}, (_, c) => r === 0 && c === 0 ? "S" : r === 4 && c === 5 ? "E" : Math.random() < .28 ? "#" : ".").join("")).join(" / ")}],
 lag({kart}){
  const g = String(kart).split("/").map(r => r.trim()); const H = g.length, B = g[0].length;
  if (H > 7 || B > 8 || g.some(r => r.length !== B || !/^[.#SE]+$/.test(r)) || g.join("").split("S").length !== 2 || g.join("").split("E").length !== 2) throw new Error("Bruk . # S E, like lange rader (høyst 7 × 8), nøyaktig én S og én E.");
  let s, t; g.forEach((r, i) => [...r].forEach((ch, j) => { if (ch === "S") s = [i, j]; if (ch === "E") t = [i, j]; }));
  const d = g.map(r => [...r].map(() => Infinity)), pi = {}, Q = [], St = [], key = (i, j) => i + "," + j;
  const snap = (l, note, ek = {}) => { const c = {}; g.forEach((r, i) => [...r].forEach((ch, j) => { if (ch === "#") c[key(i, j)] = "blk"; })); Q.forEach(([i, j]) => c[key(i, j)] = "src"); Object.assign(c, ek.c || {});
    St.push({l, note, tabs:[{n:"Rutenett (tallet er d)", hj:"", rh:g.map((_, i) => i), ch:[...g[0]].map((_, j) => j), v:g.map((r, i) => [...r].map((ch, j) => ch === "#" ? "#" : (d[i][j] === Infinity ? (ch === "." ? "" : ch) : (ch === "." ? d[i][j] : ch + d[i][j])))), c}], lister:[{n:"Q", v:Q.map(([i, j]) => `(${i},${j})`)}], vars: ek.vars || {}}); };
  snap(1, "Alle ruter: d = ∞.");
  d[s[0]][s[1]] = 0; Q.push(s); snap(2, `start = (${s}). d = 0.`);
  let sti = null;
  while (Q.length){
    snap(3, "Q er ikke tom.");
    const u = Q.shift(); snap(4, `u = (${u}), d = ${d[u[0]][u[1]]}.`, {c:{[key(...u)]: "hl"}, vars:{u: `(${u})`}});
    if (u[0] === t[0] && u[1] === t[1]){ sti = []; let x = key(...u); while (x){ sti.unshift(x); x = pi[x]; }
      snap(5, `Målet er nådd. Stien har ${sti.length} ruter.`, {c:Object.fromEntries(sti.map(k => [k, "sti"]))}); break; }
    snap(5, "u er ikke målet.", {c:{[key(...u)]: "hl"}});
    snap(6, "Se på naboene som ikke er blokkert.", {c:{[key(...u)]: "hl"}});
    for (const [di, dj] of [[-1, 0], [1, 0], [0, -1], [0, 1]]){
      const i = u[0] + di, j = u[1] + dj; if (i < 0 || j < 0 || i >= H || j >= B || g[i][j] === "#") continue;
      if (d[i][j] === Infinity){ d[i][j] = d[u[0]][u[1]] + 1; pi[key(i, j)] = key(...u); Q.push([i, j]); snap(8, `(${i},${j}) oppdages: d = ${d[i][j]}.`, {c:{[key(...u)]: "hl", [key(i, j)]: "ok"}, vars:{u: `(${u})`}}); }
      else snap(7, `(${i},${j}) er allerede oppdaget.`, {c:{[key(...u)]: "hl"}, vars:{u: `(${u})`}});
    }
  }
  if (!sti) snap(9, "Q er tom uten at målet ble nådd: return NIL.");
  else snap(5, `return ${sti.map(k => "(" + k + ")").join(" → ")}. Θ(hb) for et h × b-kart.`, {c:Object.fromEntries(sti.map(k => [k, "sti"]))});
  return St;
 }});

// ================= T09 =================
ny({id:"disjunkte-mengder", navn:"Disjunkte mengder (skog)", t:"T09", ov:"9", blokker:["MAKE-SET", "FIND-SET", "UNION", "LINK"],
 om:"Hver mengde er et tre der roten er representanten. Union etter rang og stikomprimering gjør operasjonene nesten konstante. Fusjoner av institusjoner (fuse) er UNION der roten får det nye navnet.",
 inn:[{k:"ops", lab:"Operasjoner (u x y = union, f x = find)", def:"u a b / u c d / u a c / u e f / u e a / f b / f e", tilf:() => { const L = "abcdef"; return Array.from({length: 6}, () => `u ${L[R(0, 5)]} ${L[R(0, 5)]}`).join(" / ") + " / f " + L[R(0, 5)]; }}],
 lag({ops}){
  const op = String(ops).split("/").map(x => x.trim().split(/\s+/)).filter(x => x[0]);
  if (op.length > 10 || op.some(o => !((o[0] === "u" && o.length === 3) || (o[0] === "f" && o.length === 2)) || o.slice(1).some(x => !/^[a-h]$/.test(x)))) throw new Error("Bruk «u x y» eller «f x» med bokstavene a–h, skilt med /.");
  const E = [...new Set(op.flatMap(o => o.slice(1)))].sort(), p = {}, rank = {}, St = [], stack = [];
  const skog = c => { const nodes = {}; E.filter(x => p[x]).forEach(x => nodes[x] = {t: x, k: E.filter(y => p[y] === x && y !== x), u: "r" + rank[x]}); return {roots: E.filter(x => p[x] === x), nodes, c}; };
  const snap = (b, l, note, c = {}) => St.push({b, l, note, stack: stack.slice(), skog: skog(c), vars:{}});
  for (const x of E){ stack.push(`MAKE-SET(${x})`); p[x] = x; rank[x] = 0; snap("MAKE-SET", 1, `${x}.p = ${x}: ${x} er sin egen mengde.`, {[x]: "aktiv"}); snap("MAKE-SET", 2, `${x}.rank = 0.`, {[x]: "aktiv"}); stack.pop(); }
  const find = x => {
    stack.push(`FIND-SET(${x})`);
    if (p[x] !== x){ snap("FIND-SET", 1, `${x} er ikke roten: gå til forelderen ${p[x]}.`, {[x]: "aktiv"}); const r = find(p[x]); const g = p[x]; p[x] = r; snap("FIND-SET", 2, g !== r ? `Stikomprimering: ${x} peker nå rett på roten ${r}.` : `${x}.p = ${r} (allerede roten).`, {[x]: "hl", [r]: "ok"}); }
    else snap("FIND-SET", 1, `${x} er roten.`, {[x]: "ok"});
    snap("FIND-SET", 3, `return ${p[x]}.`, {[p[x]]: "ok"}); stack.pop(); return p[x];
  };
  for (const o of op){
    if (o[0] === "f"){ find(o[1]); continue; }
    stack.push(`UNION(${o[1]}, ${o[2]})`);
    snap("UNION", 1, `Finn røttene til ${o[1]} og ${o[2]}.`, {[o[1]]: "aktiv", [o[2]]: "aktiv"});
    const x = find(o[1]), y = find(o[2]);
    stack.push(`LINK(${x}, ${y})`);
    if (x === y){ snap("LINK", 0, `${o[1]} og ${o[2]} er allerede i samme mengde (rot ${x}). CLRS-versjonen forutsetter ulike røtter, så vi gjør ingenting.`, {[x]: "ok"}); }
    else if (rank[x] > rank[y]){ snap("LINK", 1, `rank(${x}) = ${rank[x]} > rank(${y}) = ${rank[y]}.`, {[x]: "hl", [y]: "aktiv"}); p[y] = x; snap("LINK", 2, `${y} henges under ${x}.`, {[x]: "hl", [y]: "aktiv"}); }
    else { snap("LINK", 1, `rank(${x}) = ${rank[x]} ≤ rank(${y}) = ${rank[y]}.`, {[x]: "aktiv", [y]: "hl"}); p[x] = y; snap("LINK", 3, `${x} henges under ${y}.`, {[x]: "aktiv", [y]: "hl"}); if (rank[x] === rank[y]){ snap("LINK", 4, "Like rang.", {[y]: "hl"}); rank[y]++; snap("LINK", 5, `rank(${y}) = ${rank[y]}.`, {[y]: "hl"}); } else snap("LINK", 4, "Ulik rang: rangen endres ikke.", {[y]: "hl"}); }
    stack.pop(); stack.pop();
  }
  snap("UNION", 0, "Ferdig. m operasjoner tar O(m α(n)) til sammen, der α vokser ekstremt sakte.");
  return St;
 }});

ny({id:"klyngeanalyse", navn:"Klyngeanalyse (Kruskal med k klynger)", t:"T09", ov:"9", blokker:["HAMMING-DISTANCE", "FIND-CLUSTERS"],
 om:"Kjør Kruskal på Hamming-avstandene, men stopp når det er k komponenter igjen. Det gir størst mulig minste avstand mellom klyngene (find_clusters).",
 kode:`HAMMING-DISTANCE(s1, s2)
1  return antall i der s1[i] ≠ s2[i]

FIND-CLUSTERS(E, n, k)
1  for i = 0 to n − 1: MAKE-SET(i)
2  sorter E stigende etter avstand;  komponenter = n
3  for hver kant (i, j, avstand) ∈ E i denne rekkefølgen
4      if komponenter == k: break
5      if FIND-SET(i) ≠ FIND-SET(j)
6          UNION(i, j);  komponenter = komponenter − 1
7  return mengdene som lister`,
 inn:[{k:"dyr", lab:"Dyr (navn:gensekvens)", def:"Ku:ACGT Hest:ACGA Hund:TTGA Katt:TTCA Ørn:GCCC", tilf:() => ["Ku", "Hest", "Hund", "Katt", "Ørn"].map(n => n + ":" + Array.from({length: 4}, () => "ACGT"[R(0, 3)]).join("")).join(" ")}, {k:"k", lab:"k", def:"2", tilf:() => String(R(2, 3))}],
 lag({dyr, k}){
  const A = String(dyr).trim().split(/\s+/).map(x => x.split(":"));
  if (A.length < 2 || A.length > 6 || A.some(a => a.length !== 2 || !a[0] || !/^[ACGT]+$/.test(a[1]) || a[1].length !== A[0][1].length) || new Set(A.map(a => a[0])).size !== A.length) throw new Error("Skriv 2–6 dyr som navn:sekvens med like lange sekvenser.");
  const n = A.length, kk = tall(k, "k", {min: 1, max: n, len: [1, 1]})[0], ids = A.map(a => a[0]);
  this.G = {pos: sirkel(ids, 560, 330), vekt: true, kanter: []};
  const G = this.G, St = [], p = {}, e = {}; let komp = n;
  const find = x => p[x] === x ? x : (p[x] = find(p[x]));
  const sett = () => { const m = {}; ids.forEach(v => (m[find(v)] = m[find(v)] || []).push(v)); return Object.values(m).map(x => "{" + x.join(", ") + "}"); };
  const snap = (b, l, note, ek = {}) => St.push({b, l, note, graf:{n: ek.n || {}, e:{...e, ...(ek.e || {})}}, lister:[{n:"Klynger", v: p[ids[0]] ? sett() : []}], vars:{komponenter: komp, k: kk}});
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++){
    const dd = [...A[i][1]].filter((ch, t) => ch !== A[j][1][t]).length; G.kanter.push([ids[i], ids[j], dd]);
    snap("HAMMING-DISTANCE", 1, `${ids[i]} (${A[i][1]}) og ${ids[j]} (${A[j][1]}) er ulike på ${dd} plasser.`, {e:{[ids[i] + ">" + ids[j]]: "aktiv"}});
  }
  ids.forEach(v => p[v] = v); snap("FIND-CLUSTERS", 1, "Hvert dyr er sin egen klynge.");
  const E = G.kanter.slice().sort((a, b) => a[2] - b[2]); snap("FIND-CLUSTERS", 2, `Kantene sortert: ${E.map(x => x[0] + "–" + x[1] + ":" + x[2]).join(", ")}.`);
  for (const [u, v, w] of E){
    snap("FIND-CLUSTERS", 3, `Kanten ${u}–${v} med avstand ${w}.`, {e:{[u + ">" + v]: "aktiv"}});
    if (komp === kk){ snap("FIND-CLUSTERS", 4, `Det er ${kk} klynger: stopp. Minste avstand mellom to klynger er ${w}.`, {e:{[u + ">" + v]: "forkastet"}}); break; }
    if (find(u) !== find(v)){ p[find(u)] = find(v); komp--; e[u + ">" + v] = "tre"; snap("FIND-CLUSTERS", 6, `Ulike klynger: slå sammen. ${komp} klynger igjen.`); }
    else { e[u + ">" + v] = "forkastet"; snap("FIND-CLUSTERS", 5, `${u} og ${v} er allerede i samme klynge.`); }
  }
  snap("FIND-CLUSTERS", 7, `return ${sett().join(", ")}. Det samme som å fjerne de k − 1 tyngste kantene i et minimalt spenntre.`);
  return St;
 }});

ny({id:"beslutningsprosedyre", navn:"Beslutningsprosedyre (=, <, >)", t:"T09", ov:"9", blokker:["CHECK"],
 om:"Slå sammen variabler som må være like (disjunkte mengder), og lag en kant fra mindre til større. Kravene kan oppfylles hvis og bare hvis grafen ikke har sykler eller løkker (check).",
 kode:`CHECK(variabler, krav)
1  for hver x: MAKE-SET(x)
2  for hvert krav (a, "=", b): UNION(a, b)
3  for hvert krav (a, "<", b): kant FIND-SET(a) → FIND-SET(b)
4      (krav (a, ">", b) gir kanten FIND-SET(b) → FIND-SET(a))
5  if en kant går fra en mengde til seg selv: return FALSE
6  return TRUE hvis DFS ikke finner en bakoverkant, ellers FALSE`,
 inn:[{k:"krav", lab:"Krav", def:"a=b b<c c<d e>d e<f", tilf:() => Array.from({length: 5}, () => { const L = "abcdef"; return L[R(0, 5)] + "=<>"[R(0, 2)] + L[R(0, 5)]; }).join(" ")}],
 lag({krav}){
  const kv = String(krav).trim().split(/\s+/).filter(Boolean); if (!kv.length || kv.length > 9 || kv.some(x => !/^[a-h][=<>][a-h]$/.test(x))) throw new Error("Skriv krav som a=b, a<b eller a>b (bokstaver a–h).");
  const X = [...new Set(kv.flatMap(x => [x[0], x[2]]))].sort(), p = {}, St = []; const find = x => p[x] === x ? x : (p[x] = find(p[x]));
  const sett = () => { const m = {}; X.forEach(v => (m[find(v)] = m[find(v)] || []).push(v)); return m; };
  const navn = r => sett()[r].join("");
  let G = null; const farge = {}, e = {};
  const snap = (l, note, ek = {}) => St.push({l, note, grafG: G, graf: G ? {n:{...Object.fromEntries(noder(G).map(v => [v, farge[v] === "GRÅ" ? "gra" : farge[v] === "SVART" ? "svart" : ""])), ...(ek.n || {})}, e:{...e, ...(ek.e || {})}} : null, lister:[{n:"Krav", v:kv.map((x, i) => ({t: x, c: i === ek.i ? "hl" : ""}))}, {n:"Mengder", v:Object.values(sett()).map(m => "{" + m.join(",") + "}")}]});
  X.forEach(x => p[x] = x); snap(1, "Hver variabel er sin egen mengde.");
  kv.forEach((x, i) => { if (x[1] === "="){ p[find(x[0])] = find(x[2]); snap(2, `${x[0]} = ${x[2]}: slå sammen mengdene.`, {i}); } });
  const R0 = Object.keys(sett()), ids = R0.map(navn);
  G = {pos: sirkel(ids, 520, 300), w: 520, h: 300, dir: true, kanter: []}; this.G = G;
  let løkke = null;
  kv.forEach((x, i) => { if (x[1] === "=") return; const [a, b] = x[1] === "<" ? [x[0], x[2]] : [x[2], x[0]]; const u = navn(find(a)), v = navn(find(b));
    if (u === v){ løkke = løkke || x; snap(x[1] === "<" ? 3 : 4, `${x}: begge sider er i mengden {${u}}. Det gir en løkke.`, {i, n:{[u]: "piv"}}); return; }
    if (!G.kanter.some(k => k[0] === u && k[1] === v)) G.kanter.push([u, v]); snap(x[1] === "<" ? 3 : 4, `${x}: kant ${u} → ${v} (${a} er mindre enn ${b}).`, {i, e:{[u + ">" + v]: "aktiv"}}); });
  let svar;
  if (løkke){ snap(5, `${løkke} krever at en verdi er mindre enn seg selv: return FALSE.`); svar = false; }
  else {
    snap(5, "Ingen løkker.");
    ids.forEach(v => farge[v] = "HVIT"); let sykel = false;
    const visit = u => { farge[u] = "GRÅ"; snap(6, `DFS: ${u} blir GRÅ.`, {n:{[u]: "aktiv"}});
      for (const v of adj(G, u)){ if (sykel) return; if (farge[v] === "GRÅ"){ sykel = true; snap(6, `Kanten ${u} → ${v} går til en GRÅ node: sykel, så kravene motsier hverandre.`, {e:{[u + ">" + v]: "forkastet"}, n:{[v]: "piv"}}); return; } if (farge[v] === "HVIT"){ e[u + ">" + v] = "tre"; visit(v); } }
      if (!sykel){ farge[u] = "SVART"; snap(6, `${u} er ferdig.`); } };
    for (const u of ids) if (farge[u] === "HVIT" && !sykel) visit(u);
    svar = !sykel; snap(6, svar ? "Ingen sykel: en topologisk rekkefølge gir gyldige verdier. return TRUE." : "return FALSE.");
  }
  const brute = (() => { const ord = Object.keys(sett()); const kant = kv.filter(x => x[1] !== "=").map(x => x[1] === "<" ? [find(x[0]), find(x[2])] : [find(x[2]), find(x[0])]);
    const inn = Object.fromEntries(ord.map(r => [r, 0])); kant.forEach(([, b]) => inn[b]++); const q = ord.filter(r => !inn[r]); let c = 0; while (q.length){ const r = q.pop(); c++; kant.forEach(([a, b]) => { if (a === r && !--inn[b]) q.push(b); }); } return c === ord.length && kant.every(([a, b]) => a !== b); })();
  sjekk(svar === brute, "feil svar");
  return St;
 }});

ny({id:"overforingsnett", navn:"Overføringsnett (BFS + Kruskal)", t:"T09", ov:"9", blokker:["POWER-GRID"],
 om:"Koble sammen nettstasjonene i et rutenett med minst mulig kabel. BFS fra alle stasjonene samtidig deler kryssene mellom dem; der to områder møtes får vi en kandidatkant. MST over kandidatkantene gir svaret. O(mn lg(mn)).",
 kode:`POWER-GRID(m, n, stasjoner)
1  for hvert kryss v: v.d = ∞;  v.eier = NIL
2  for hver stasjon s: s.d = 0;  s.eier = s;  ENQUEUE(Q, s)
3  while Q ≠ ∅                        // BFS fra alle stasjonene samtidig
4      u = DEQUEUE(Q)
5      for hver nabo v av u med v.d == ∞
6          v.d = u.d + 1;  v.eier = u.eier;  ENQUEUE(Q, v)
7  for hver veistrekning (u, v) med u.eier ≠ v.eier
8      kandidat (u.eier, v.eier) med lengde u.d + 1 + v.d (behold korteste)
9  return vekten av MST-KRUSKAL på stasjonene med kandidatkantene`,
 inn:[{k:"mn", lab:"m n", def:"4 5", tilf:() => `${R(3, 5)} ${R(4, 6)}`}, {k:"st", lab:"Stasjoner (i,j)", def:"0,0 0,4 3,1 2,3", tilf:() => { const s = new Set(); while (s.size < 4) s.add(`${R(0, 2)},${R(0, 3)}`); return [...s].join(" "); }}],
 lag({mn, st}){
  const [m, n] = tall(mn, "m n", {min: 1, max: 6, len: [2, 2]}), S = [...new Set(String(st).trim().split(/\s+/))].map(x => { const q = x.match(/^(\d+),(\d+)$/); if (!q || +q[1] >= m || +q[2] >= n) throw new Error(`Ugyldig stasjon «${x}».`); return [+q[1], +q[2]]; });
  if (S.length < 2 || S.length > 6) throw new Error("Bruk 2–6 stasjoner.");
  const L = "ABCDEF", d = Array.from({length: m}, () => Array(n).fill(Infinity)), eier = Array.from({length: m}, () => Array(n).fill(null)), Q = [], St = [], kand = {};
  const tab = (c = {}) => ({n:"Kryss (eier og d)", hj:"", rh:Array.from({length: m}, (_, i) => i), ch:Array.from({length: n}, (_, j) => j), v:d.map((r, i) => r.map((x, j) => eier[i][j] === null ? "" : L[eier[i][j]] + x)), c});
  const snap = (l, note, ek = {}) => St.push({l, note, tabs:[tab(ek.c)], lister:[{n:"Q", v:Q.map(([i, j]) => `(${i},${j})`)}, {n:"Kandidater", v:Object.entries(kand).map(([k, w]) => ({t: k + ":" + w, c: (ek.kc || {})[k] || ""}))}], vars: ek.vars || {}});
  snap(1, "Alle kryss: d = ∞.");
  S.forEach(([i, j], s) => { d[i][j] = 0; eier[i][j] = s; Q.push([i, j]); });
  snap(2, `Stasjonene ${S.map((x, s) => L[s] + "(" + x + ")").join(", ")} starter med d = 0.`, {c:Object.fromEntries(S.map(([i, j]) => [i + "," + j, "ok"]))});
  snap(3, "BFS fra alle stasjonene samtidig: hvert kryss får den nærmeste stasjonen som eier.");
  while (Q.length){
    const u = Q.shift(); snap(4, `u = (${u}), eier ${L[eier[u[0]][u[1]]]}.`, {c:{[u.join(",")]: "hl"}});
    snap(5, "Naboer som ikke er nådd ennå:", {c:{[u.join(",")]: "hl"}});
    for (const [di, dj] of [[-1, 0], [1, 0], [0, -1], [0, 1]]){ const i = u[0] + di, j = u[1] + dj; if (i < 0 || j < 0 || i >= m || j >= n || d[i][j] !== Infinity) continue;
      d[i][j] = d[u[0]][u[1]] + 1; eier[i][j] = eier[u[0]][u[1]]; Q.push([i, j]); snap(6, `(${i},${j}) får eier ${L[eier[i][j]]} og d = ${d[i][j]}.`, {c:{[u.join(",")]: "hl", [i + "," + j]: "src"}}); }
  }
  snap(7, "Gå gjennom alle veistrekninger. Der eierne er ulike, møtes to områder.");
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) for (const [i2, j2] of [[i + 1, j], [i, j + 1]]){
    if (i2 >= m || j2 >= n || eier[i][j] === eier[i2][j2]) continue;
    const a = Math.min(eier[i][j], eier[i2][j2]), b = Math.max(eier[i][j], eier[i2][j2]), k = L[a] + L[b], w = d[i][j] + 1 + d[i2][j2];
    if (!(k in kand) || w < kand[k]){ kand[k] = w; snap(8, `Strekningen (${i},${j})–(${i2},${j2}) går mellom ${L[eier[i][j]]} og ${L[eier[i2][j2]]}: kandidat ${k} med lengde ${d[i][j]} + 1 + ${d[i2][j2]} = ${w}.`, {c:{[i + "," + j]: "hl", [i2 + "," + j2]: "hl"}, kc:{[k]: "hl"}}); }
  }
  const p = S.map((_, s) => s), find = x => p[x] === x ? x : (p[x] = find(p[x])), kc = {}; let tot = 0;
  for (const [k, w] of Object.entries(kand).sort((x, y) => x[1] - y[1])){ const a = L.indexOf(k[0]), b = L.indexOf(k[1]);
    if (find(a) !== find(b)){ p[find(a)] = find(b); tot += w; kc[k] = "ok"; snap(9, `Kruskal: ta ${k} (${w}). Sum ${tot}.`, {kc:{...kc}}); }
    else { kc[k] = "dim"; snap(9, `Kruskal: ${k} ville gitt sykel.`, {kc:{...kc}}); } }
  const md = (x, y) => Math.abs(x[0] - y[0]) + Math.abs(x[1] - y[1]), inn = new Set([0]); let prim = 0;
  while (inn.size < S.length){ let best = null; inn.forEach(a => S.forEach((_, b) => { if (!inn.has(b) && (!best || md(S[a], S[b]) < best[0])) best = [md(S[a], S[b]), b]; })); prim += best[0]; inn.add(best[1]); }
  sjekk(tot === prim, "feil MST-vekt");
  snap(9, `return ${tot}. Det er det samme som et minimalt spenntre med Manhattan-avstander mellom stasjonene.`, {kc});
  return St;
 }});

// ================= T10 =================
const G_DAGSP = {pos:{r:[50,200], s:[150,100], t:[250,230], x:[350,100], y:[450,230], z:[545,110]}, w:600, h:320, dir:true, vekt:true,
  kanter:[["r","s",5],["r","t",3],["s","t",2],["s","x",6],["t","x",7],["t","y",4],["t","z",2],["x","y",-1],["x","z",1],["y","z",-2]]};
ny({id:"dag-shortest-paths", navn:"Dag-Shortest-Paths", t:"T10", ov:"10", blokker:["DAG-SHORTEST-PATHS", "INITIALIZE-SINGLE-SOURCE", "RELAX"], G:G_DAGSP,
 fast:"Grafen er fast (CLRS fig. 22.5), kilde s. Topologisk rekkefølge r, s, t, x, y, z.",
 om:"I en DAG holder det å relaksere kantene ut av hver node én gang, i topologisk rekkefølge. Negative kanter går fint. Θ(V + E).",
 inn:[], lag(){
  const G = G_DAGSP, N = noder(G), d = {}, pi = {}, e = {}, S = [], mk = sssp(G, "s", N, d, pi, e);
  S.push(mk("DAG-SHORTEST-PATHS", 1, `Topologisk rekkefølge: ${N.join(", ")}.`));
  S.push(mk("DAG-SHORTEST-PATHS", 2, "INITIALIZE-SINGLE-SOURCE(G, s).")); K.h.initSS(N, "s", d, pi, S, mk);
  for (const u of N){
    S.push(mk("DAG-SHORTEST-PATHS", 3, `u = ${u} (d = ${fmt(d[u])})${d[u] === Infinity ? ": kan ikke nås fra s, så ingen relaksering endrer noe" : ""}.`, {n:{[u]: "aktiv"}, vars:{u}}));
    for (const v of adj(G, u)){ S.push(mk("DAG-SHORTEST-PATHS", 4, `v = ${v}.`, {n:{[u]: "aktiv"}, e:{[u + ">" + v]: "aktiv"}, vars:{u, v}})); S.push(mk("DAG-SHORTEST-PATHS", 5, `RELAX(${u}, ${v}).`, {n:{[u]: "aktiv"}, e:{[u + ">" + v]: "aktiv"}, vars:{u, v}})); relax(G, N, d, pi, e, u, v, S, mk, {n:{[u]: "aktiv"}, vars:{u, v}}); }
  }
  sjekk(d.z === 3 && d.y === 5, "feil avstand");
  S.push(mk("DAG-SHORTEST-PATHS", 0, "Ferdig. Når u behandles, er alle veier inn til u allerede relaksert, så u.d er endelig."));
  return S;
 }});

const OPPG = {F:["Fundament", 3, []], V:["Vegger", 5, ["F"]], R:["Rør", 3, ["F"]], T:["Tak", 4, ["V"]], E:["Elektro", 2, ["V", "R"]], M:["Maling", 2, ["E", "T"]]};
const G_BYGG = {pos:{F:[60,170], V:[200,80], R:[200,260], T:[360,60], E:[360,200], M:[520,140]}, w:580, h:320, dir:true, kanter:Object.entries(OPPG).flatMap(([v, [, , dep]]) => dep.map(u => [u, v]))};
ny({id:"byggetid", navn:"Byggetid (lengste vei i DAG)", t:"T10", ov:"10", blokker:["BUILDING-TIME"], G:G_BYGG,
 fast:"Oppgavene er faste: F fundament 3, V vegger 5, R rør 3, T tak 4, E elektro 2, M maling 2 dager. Pilene viser hva som må gjøres først.",
 om:"Med ubegrenset arbeidskraft er byggetiden lengden av den lengste (kritiske) stien i avhengighetsgrafen. Den finnes i topologisk rekkefølge, Θ(V + E) (building_time).",
 kode:`BUILDING-TIME(tasks)
1  topologisk sorter oppgavene (avhengigheter før)
2  for hver oppgave v i topologisk rekkefølge
3      v.start = 0
4      for hver u ∈ v.depends_on
5          v.start = max(v.start, u.start + u.time)
6  return max over v av v.start + v.time`,
 inn:[], lag(){
  const G = G_BYGG, ord = ["F", "V", "R", "T", "E", "M"], start = {}, St = [];
  const snap = (l, note, ek = {}) => St.push({l, note, graf:{n: ek.n || {}, e: ek.e || {}, nl:Object.fromEntries(ord.map(v => [v, start[v] === undefined ? `t=${OPPG[v][1]}` : `${start[v]}–${start[v] + OPPG[v][1]}`]))}, tabs:[{n:"Oppgaver", hj:"", rh:["varighet", "start", "slutt"], ch:ord.map(v => v + " " + OPPG[v][0]), v:[ord.map(v => OPPG[v][1]), ord.map(v => start[v] ?? ""), ord.map(v => start[v] === undefined ? "" : start[v] + OPPG[v][1])]}], vars: ek.vars || {}});
  snap(1, `Topologisk rekkefølge: ${ord.join(", ")}.`);
  for (const v of ord){
    snap(2, `v = ${v} (${OPPG[v][0]}).`, {n:{[v]: "aktiv"}, vars:{v}});
    start[v] = 0; snap(3, "start = 0.", {n:{[v]: "aktiv"}, vars:{v}});
    for (const u of OPPG[v][2]){ snap(4, `${v} avhenger av ${u}.`, {n:{[v]: "aktiv", [u]: "src"}, e:{[u + ">" + v]: "aktiv"}, vars:{v, u}}); const g = start[v]; start[v] = Math.max(g, start[u] + OPPG[u][1]); snap(5, `${u} er ferdig dag ${start[u] + OPPG[u][1]}: start = max(${g}, ${start[u] + OPPG[u][1]}) = ${start[v]}.`, {n:{[v]: "aktiv", [u]: "src"}, e:{[u + ">" + v]: "aktiv"}, vars:{v, u}}); }
  }
  const slutt = Math.max(...ord.map(v => start[v] + OPPG[v][1]));
  const krit = {}, ek = {}; let v = ord.find(x => start[x] + OPPG[x][1] === slutt); while (v){ krit[v] = "ok"; const u = OPPG[v][2].find(q => start[q] + OPPG[q][1] === start[v]); if (u) ek[u + ">" + v] = "sti"; v = u; }
  sjekk(slutt === 14, "feil byggetid");
  snap(6, `return ${slutt} dager. Grønt er den kritiske stien: forsinkes en av dem, forsinkes hele bygget.`, {n: krit, e: ek});
  return St;
 }});

ny({id:"minst-energi", navn:"Minst energi (Bellman-Ford med sti)", t:"T10", ov:"10", blokker:["LEAST-ENERGY", "BELLMAN-FORD", "INITIALIZE-SINGLE-SOURCE", "RELAX"],
 om:"Reaksjoner kan frigjøre energi (negative vekter), men det finnes ingen negative sykler. Da finner Bellman-Ford billigste vei, og π gir stien (least_energy).",
 kode:`LEAST-ENERGY(reaksjoner, start, mål)
1  lag graf: én node per stoff, kant a → b med vekt e
2  BELLMAN-FORD(G, w, start)          // negative vekter er lov
3  sti = ⟨mål⟩;  v = mål
4  while v ≠ start: v = v.π;  legg v først i sti
5  return sti`,
 inn:[{k:"r", lab:"Reaksjoner (a-b:e)", def:"A-B:5 A-C:2 C-B:-4 B-D:3 C-D:6 D-E:-2 B-E:4", tilf:() => "A-B:R A-C:R C-B:R B-D:R C-D:R D-E:R B-E:R".replace(/R/g, () => R(-3, 8))}],
 lag({r}){
  const E = String(r).trim().split(/\s+/).map(x => { const q = x.match(/^([A-Z])-([A-Z]):(-?\d+)$/); if (!q) throw new Error(`Ukjent reaksjon «${x}». Bruk A-B:5.`); return [q[1], q[2], +q[3]]; });
  const N = [...new Set(E.flatMap(x => [x[0], x[1]]))].sort(); if (N.length > 7 || E.length > 12) throw new Error("Høyst 7 stoffer og 12 reaksjoner.");
  if (!N.includes("A") || !N.includes("E")) throw new Error("Start er A og mål er E, så begge må være med.");
  this.G = {pos: sirkel(N, 520, 320), w: 520, h: 320, dir: true, vekt: true, kanter: E};
  const G = this.G, d = {}, pi = {}, e = {}, S = [], mk = sssp(G, "A", N, d, pi, e);
  S.push(mk("LEAST-ENERGY", 1, "Grafen: én node per stoff. Start A, mål E."));
  S.push(mk("LEAST-ENERGY", 2, "Kjør Bellman-Ford fra A."));
  S.push(mk("BELLMAN-FORD", 1, "INITIALIZE-SINGLE-SOURCE(G, A).")); K.h.initSS(N, "A", d, pi, S, mk);
  for (let i = 1; i < N.length; i++){
    S.push(mk("BELLMAN-FORD", 2, `Runde ${i} av ${N.length - 1}.`, {vars:{i}})); let endret = false;
    for (const [u, v] of E){ S.push(mk("BELLMAN-FORD", 3, `Kant ${u} → ${v}.`, {vars:{i}, e:{[u + ">" + v]: "aktiv"}})); S.push(mk("BELLMAN-FORD", 4, `RELAX(${u}, ${v}, w).`, {vars:{i}, e:{[u + ">" + v]: "aktiv"}})); if (relax(G, N, d, pi, e, u, v, S, mk, {vars:{i}})) endret = true; }
    if (!endret){ S.push(mk("BELLMAN-FORD", 2, "Ingen endring i denne runden, så resten av rundene endrer heller ingenting.", {vars:{i}})); break; }
  }
  const neg = E.some(([u, v, w]) => d[u] + w < d[v]);
  S.push(mk("BELLMAN-FORD", 5, "Sjekk hver kant én gang til."));
  if (neg){ S.push(mk("BELLMAN-FORD", 6, "En kant kan fortsatt forbedres.")); S.push(mk("BELLMAN-FORD", 7, "Negativ sykel: return FALSE. Da finnes ingen billigste vei.")); return S; }
  S.push(mk("BELLMAN-FORD", 6, "Ingen kant kan forbedres."));
  S.push(mk("BELLMAN-FORD", 8, "Ingen negativ sykel: return TRUE."));
  if (d.E === Infinity){ S.push(mk("LEAST-ENERGY", 3, "E kan ikke lages fra A.")); return S; }
  const sti = ["E"]; let v = "E"; const ek = {};
  S.push(mk("LEAST-ENERGY", 3, "sti = ⟨E⟩.", {n:{E: "hl"}}));
  while (v !== "A"){ const u = pi[v]; ek[u + ">" + v] = "sti"; sti.unshift(u); v = u; S.push(mk("LEAST-ENERGY", 4, `Følg π: ${sti.join(" → ")}.`, {e:{...ek}, n:{[u]: "hl"}})); }
  S.push(mk("LEAST-ENERGY", 5, `return ${sti.join(" → ")} med netto energi ${d.E}.`, {e: ek}));
  return S;
 }});

ny({id:"togrute", navn:"Tidligste ankomst med tog", t:"T10", ov:"10", blokker:["EARLIEST-ARRIVAL"],
 om:"Hvert tog går direkte fra a til b, med avgang t0 og ankomst t1. Gå gjennom togene sortert etter avgang og ta hvert tog man rekker. O(m lg m) (earliest_arrival).",
 kode:`EARLIEST-ARRIVAL(tabell, start, mål)
1  for hver by v: v.t = ∞
2  start.t = 0
3  sorter togene etter avgangstid t0          // O(m lg m)
4  for hvert tog (a, b, t0, t1) i denne rekkefølgen
5      if a.t ≤ t0 and t1 < b.t               // vi rekker toget, og det er raskere
6          b.t = t1
7  return mål.t`,
 inn:[{k:"tog", lab:"Tog (a-b:t0-t1)", def:"O-H:1-4 O-B:2-9 H-B:4-7 H-P:5-8 B-P:7-10 B-W:9-12 P-W:8-13", tilf:() => Array.from({length: 7}, () => { const a = "OHBPW"[R(0, 3)], b = "HBPW"[R(0, 3)], t0 = R(0, 9); return `${a}-${b === a ? "W" : b}:${t0}-${t0 + R(1, 5)}`; }).join(" ")},
      {k:"sm", lab:"Fra og til", def:"O W", tilf:() => "O W"}],
 lag({tog, sm}){
  const T = String(tog).trim().split(/\s+/).map(x => { const q = x.match(/^([A-Z])-([A-Z]):(\d+)-(\d+)$/); if (!q || +q[3] >= +q[4]) throw new Error(`Ukjent tog «${x}». Bruk A-B:t0-t1 med t0 < t1.`); return [q[1], q[2], +q[3], +q[4]]; });
  const [s, g] = String(sm).trim().split(/\s+/); const N = [...new Set([s, g, ...T.flatMap(x => [x[0], x[1]])])].sort();
  if (!s || !g || T.length > 12 || N.length > 8) throw new Error("Høyst 12 tog og 8 byer, og oppgi start og mål.");
  const t = {}, St = [];
  const ord = T.map((x, i) => [x, i]).sort((x, y) => x[0][2] - y[0][2] || x[1] - y[1]).map(x => x[0]);
  const snap = (l, note, ek = {}) => St.push({l, note, tabs:[{n:"Tog sortert etter avgang", hj:"", rh:["fra", "til", "avgang", "ankomst"], ch:ord.map((_, i) => i + 1), v:[ord.map(x => x[0]), ord.map(x => x[1]), ord.map(x => x[2]), ord.map(x => x[3])], c: ek.i === undefined ? {} : Object.fromEntries([0, 1, 2, 3].map(r => [r + "," + ek.i, ek.ok ? "ok" : "hl"]))}, {n:"Tidligste ankomst", hj:"", rh:["t"], ch:N, v:[N.map(v => t[v] ?? "")], c: ek.b ? {["0," + N.indexOf(ek.b)]: "hl"} : {}}]});
  N.forEach(v => t[v] = Infinity); snap(1, "Alle byer: ∞.");
  t[s] = 0; snap(2, `${s} = 0.`, {b: s});
  snap(3, "Togene sortert etter avgangstid.");
  ord.forEach(([a, b, t0, t1], i) => {
    snap(4, `Tog ${i + 1}: ${a} → ${b}, avgang ${t0}, ankomst ${t1}.`, {i});
    if (t[a] <= t0 && t1 < t[b]){ snap(5, `${a} → ${b} går ${t0}: vi er i ${a} ved ${fmt(t[a])} ≤ ${t0}, og ankomst ${t1} < ${fmt(t[b])}.`, {i, b}); t[b] = t1; snap(6, `${b}.t = ${t1}.`, {i, b, ok: true}); }
    else snap(5, t[a] > t0 ? `${a} → ${b} går ${t0}, men vi er tidligst i ${a} ved ${fmt(t[a])}: rekker det ikke.` : `${a} → ${b} kommer fram ${t1}, ikke bedre enn ${fmt(t[b])}.`, {i});
  });
  snap(7, `return ${fmt(t[g])}. Riktig fordi alle tog man kan komme fram med til a, går før togene fra a (t0 < t1).`, {b: g});
  return St;
 }});

// ================= T11 =================
const MODUS = {"min,+": {f: Math.min, g: (x, y) => x + y, ingen: Infinity, tekst: "korteste vei"}, "eller,og": {f: (x, y) => x || y ? 1 : 0, g: (x, y) => x && y ? 1 : 0, ingen: 0, tekst: "transitiv lukning"}, "maks,min": {f: Math.max, g: Math.min, ingen: 0, tekst: "bredeste vei (flaskehals)"}};
ny({id:"generell-floyd-warshall", navn:"Generell Floyd-Warshall", t:"T11", ov:"11", blokker:["GENERAL-FLOYD-WARSHALL"],
 om:"Bytt ut min og + med andre funksjoner f og g. (min, +) gir korteste vei, (eller, og) gir transitiv lukning og (maks, min) gir sterkeste sti, som i Schulzemetoden (general_floyd_warshall og transitive_closure).",
 kode:`GENERAL-FLOYD-WARSHALL(D, n, f, g)
1  for k = 1 to n
2      for i = 1 to n
3          for j = 1 to n
4              D[i][j] = f(D[i][j], g(D[i][k], D[k][j]))`,
 inn:[{k:"mod", lab:"f,g: min,+ | eller,og | maks,min", def:"min,+", tilf:() => Object.keys(MODUS)[R(0, 2)]}, {k:"D", lab:"Matrise (x = ingen kant, rader med /)", def:"0 3 8 x / x 0 x 1 / x 4 0 x / 2 x 5 0", tilf:() => Array.from({length: 4}, (_, i) => Array.from({length: 4}, (_, j) => i === j ? 0 : Math.random() < .45 ? "x" : R(1, 9)).join(" ")).join(" / ")}],
 lag({mod, D}){
  const M = MODUS[String(mod).trim()]; if (!M) throw new Error("Velg min,+ eller eller,og eller maks,min.");
  const rader = String(D).split("/").map(r => r.trim().split(/\s+/)); const n = rader.length;
  if (n > 6 || rader.some(r => r.length !== n || r.some(x => x !== "x" && !/^-?\d+$/.test(x)))) throw new Error("Matrisen må være n × n (n ≤ 6) med heltall eller x.");
  const mod2 = String(mod).trim(), d = rader.map((r, i) => r.map((x, j) => x === "x" ? M.ingen : mod2 === "eller,og" ? (+x !== 0 || i === j ? 1 : 0) : +x)), St = [], H = Array.from({length: n}, (_, i) => i + 1);
  const snap = (l, note, c = {}, vars = {}) => St.push({l, note, tabs:[{n:"D", hj:"", rh:H, ch:H, v:d.map(r => r.slice()), c}], vars:{f: mod2.split(",")[0], g: mod2.split(",")[1], ...vars}});
  snap(0, `Startmatrise for ${M.tekst}.${mod2 === "eller,og" ? " Tall ≠ 0 og diagonalen blir 1." : ""}`);
  for (let k = 0; k < n; k++){
    const kc = {}; for (let t = 0; t < n; t++){ kc[k + "," + t] = "src"; kc[t + "," + k] = "src"; }
    snap(1, `k = ${k + 1}: veier som kan gå innom node ${k + 1}.`, kc, {k: k + 1});
    snap(2, `i og j går gjennom alle par. Bare cellene som endres, vises.`, kc, {k: k + 1}); let ant = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++){ const v = M.f(d[i][j], M.g(d[i][k], d[k][j])); if (v !== d[i][j]){ const gml = d[i][j]; d[i][j] = v; ant++;
      snap(4, `D[${i + 1}][${j + 1}] = ${mod2.split(",")[0]}(${fmt(gml)}, ${mod2.split(",")[1] === "+" ? `${fmt(d[i][k])} + ${fmt(d[k][j])}` : `${mod2.split(",")[1]}(${fmt(d[i][k])}, ${fmt(d[k][j])})`}) = ${fmt(v)}.`, {[i + "," + k]: "src", [k + "," + j]: "src", [i + "," + j]: "hl"}, {k: k + 1, i: i + 1, j: j + 1}); } }
    if (!ant) snap(3, `Ingen celler endres med ${k + 1} som mellomnode.`, {}, {k: k + 1});
  }
  snap(0, `Ferdig: D gir ${M.tekst} mellom alle par. Θ(n³) uansett f og g.`);
  return St;
 }});

ny({id:"schulze", navn:"Schulzemetoden", t:"T11", ov:"11", blokker:["SCHULZE"],
 om:"W[i][j] er hvor mange som foretrekker i framfor j. Sterkeste sti p[i][j] finnes med Floyd-Warshall der f = maks og g = min. Rangeringen bygges ved å velge den som slår flest av de gjenstående (schulze_method).",
 kode:`SCHULZE(W, n)
1  for alle i ≠ j: p[i][j] = W[i][j] hvis W[i][j] > W[j][i], ellers 0
2  GENERAL-FLOYD-WARSHALL(p, n, maks, min)   // hopp over i == j
3  C = alle kandidater;  R = ⟨⟩
4  while C ≠ ∅
5      u = den i C som ikke taper mot noen og slår flest (p[u][v] > p[v][u]), lavest nummer ved likhet
6      flytt u fra C til slutten av R
7  return R`,
 inn:[{k:"W", lab:"W (rader skilt med /)", def:"0 5 3 2 / 2 0 5 4 / 4 2 0 6 / 5 3 1 0", tilf:() => { const n = 4, v = 7, W = Array.from({length: n}, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++){ const a = R(0, v); W[i][j] = a; W[j][i] = v - a; } return W.map(r => r.join(" ")).join(" / "); }}],
 lag({W}){
  const w = String(W).split("/").map(r => tall(r, "W", {min: 0, max: 99, len: [1, 6]})), n = w.length; if (w.some(r => r.length !== n)) throw new Error("W må være n × n.");
  const navn = "ABCDEF".slice(0, n).split(""), p = w.map((r, i) => r.map((x, j) => i !== j && x > w[j][i] ? x : 0)), St = [];
  const C = navn.map((_, i) => i), Rr = [];
  const snap = (l, note, c = {}, vars = {}) => St.push({l, note, tabs:[{n:"W", hj:"", rh:navn, ch:navn, v:w}, {n:"p (sterkeste sti)", hj:"", rh:navn, ch:navn, v:p.map(r => r.slice()), c}], lister:[{n:"Gjenstående C", mengde:true, v:C.map(i => navn[i])}, {n:"Rangering R", v:Rr.map(i => navn[i])}], vars});
  snap(1, "p[i][j] = W[i][j] bare der i slår j direkte, ellers 0.");
  for (let k = 0; k < n; k++){ snap(2, `k = ${navn[k]}: kan en sti via ${navn[k]} bli sterkere?`, {}, {k: navn[k]});
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++){ if (i === j || i === k || j === k) continue; const v = Math.max(p[i][j], Math.min(p[i][k], p[k][j])); if (v !== p[i][j]){ const g = p[i][j]; p[i][j] = v; snap(2, `p[${navn[i]}][${navn[j]}] = maks(${g}, min(${p[i][k]}, ${p[k][j]})) = ${v} via ${navn[k]}.`, {[i + "," + k]: "src", [k + "," + j]: "src", [i + "," + j]: "hl"}, {k: navn[k]}); } } }
  snap(3, "C = alle, R = ⟨⟩.");
  while (C.length){
    snap(4, `${C.length} kandidater igjen.`);
    let best = null, bs = -1;
    for (const u of C){ const taper = C.some(v => v !== u && p[v][u] > p[u][v]), s = C.filter(v => v !== u && p[u][v] > p[v][u]).length; if (!taper && s > bs){ best = u; bs = s; } }
    sjekk(best !== null, "ingen ikke-taper");
    const c = {}; C.forEach(v => { if (v !== best){ c[best + "," + v] = "hl"; c[v + "," + best] = "src"; } });
    snap(5, `${navn[best]} taper ikke mot noen av de gjenstående og slår ${bs} av dem.`, c);
    C.splice(C.indexOf(best), 1); Rr.push(best); snap(6, `${navn[best]} legges til i rangeringen.`);
  }
  snap(7, `return ${Rr.map(i => navn[i]).join(", ")}. Floyd-Warshall gjør det Θ(n³).`);
  return St;
 }});

// ================= T12 =================
const FN = {s:[40,190], p0:[140,110], p1:[140,280], "0f":[270,50], "0g":[270,150], "1f":[270,240], "1g":[270,330], g0:[410,40], g1:[410,110], g2:[410,180], g3:[410,250], g4:[410,330], t:[560,190]};
ny({id:"fordeling-flyt", navn:"Rettferdig fordeling med flyt", t:"T12", ov:"12", blokker:["ALLOCATE"],
 G:{pos: FN, w:600, h:370, dir:true, kanter:[["s","p0",2],["s","p1",2],["p0","0f",1],["p0","0g",1],["p1","1f",1],["p1","1g",1],["0f","g0",1],["0f","g1",1],["0g","g3",1],["1f","g1",1],["1f","g2",1],["1g","g4",1],["g0","t",1],["g1","t",1],["g2","t",1],["g3","t",1],["g4","t",1]]},
 fast:"Fast eksempel: frukt = {g0, g1, g2} og grønt = {g3, g4}, høyst 1 av hver kategori per person. p0 ønsker g0, g1, g3 og p1 ønsker g1, g2, g4. n = 2, så hver må få minst ⌈3/2⌉ = 2. Noden 0f er (p0, frukt), 1g er (p1, grønt) og så videre.",
 om:"Proporsjonal fordeling med kategorigrenser som maksimal flyt: hver person trenger ⌈antall ønskede / n⌉ gjenstander, kategorigrensen er kapasiteten på kanten inn til (person, kategori), og hver gjenstand kan bare gis bort én gang (allocate).",
 kode:`ALLOCATE(kategorier, ønsker, n, m)
1  s → person i med kapasitet ⌈|ønsker[i]| / n⌉
2  person i → (i, c) med kapasitet terskel(c) for hver kategori c
3  (i, c) → gjenstand j med kapasitet 1 hvis j ∈ c og i ønsker j
4  gjenstand j → t med kapasitet 1
5  f = EDMONDS-KARP(nettet, s, t)
6  if |f| < summen av kapasitetene ut av s: return NIL
7  return for hver i: gjenstandene j med flyt fra (i, c) til j`,
 inn:[], lag(){
  const G = this.G, N = noder(G), c = {}, f = {}, St = [];
  G.kanter.forEach(([u, v, w]) => { c[u + ">" + v] = w; f[u + ">" + v] = 0; });
  const lag = {1: k => k[0] === "s", 2: k => /^p\d$/.test(k[0]), 3: k => /^\d[fg]$/.test(k[0]), 4: k => k[1] === "t"}, synlig = new Set();
  const cf = (u, v) => (c[u + ">" + v] !== undefined ? c[u + ">" + v] - f[u + ">" + v] : 0) + (c[v + ">" + u] !== undefined ? f[v + ">" + u] : 0);
  const verdi = () => f["s>p0"] + f["s>p1"];
  const snap = (l, note, ek = {}) => St.push({l, note, grafG: {...G, kanter: G.kanter.filter(k => synlig.has(k[0] + ">" + k[1]))}, graf:{n: ek.n || {}, el:Object.fromEntries(G.kanter.map(([u, v]) => [u + ">" + v, f[u + ">" + v] + "/" + c[u + ">" + v]])), e: ek.e || {}}, vars:{"|f|": verdi()}, lister: ek.sti ? [{n:"p", v: ek.sti}] : []});
  for (const l of [1, 2, 3, 4]){ G.kanter.filter(lag[l]).forEach(k => synlig.add(k[0] + ">" + k[1])); snap(l, ["", "Kildekanter: hver person trenger 2.", "Kategorigrensen 1 per person og kategori.", "Bare gjenstander personen ønsker.", "Hver gjenstand kan gis bort én gang."][l]); }
  for (;;){
    const pre = {s: null}, Q = ["s"];
    while (Q.length && !("t" in pre)){ const u = Q.shift(); for (const v of N) if (!(v in pre) && cf(u, v) > 0){ pre[v] = u; Q.push(v); } }
    if (!("t" in pre)) break;
    const sti = []; let v = "t"; while (v !== null){ sti.unshift(v); v = pre[v]; }
    const par = sti.slice(1).map((v2, i) => [sti[i], v2]), cp = Math.min(...par.map(([a, b]) => cf(a, b))), e = {};
    par.forEach(([a, b]) => { if (c[a + ">" + b] !== undefined && c[a + ">" + b] - f[a + ">" + b] >= cp){ f[a + ">" + b] += cp; e[a + ">" + b] = "sti"; } else { f[b + ">" + a] -= cp; e[b + ">" + a] = "sti"; } });
    snap(5, `Edmonds-Karp: forøkende sti ${sti.join(" → ")} med ${cp} enhet.`, {e, sti});
  }
  const krav = c["s>p0"] + c["s>p1"];
  sjekk(verdi() === krav, "ingen proporsjonal fordeling");
  snap(6, `|f| = ${verdi()} = ${krav}: alle får sin rettferdige andel.`);
  const ford = ["p0", "p1"].map(p => G.kanter.filter(([u, v]) => (u === p[1] + "f" || u === p[1] + "g") && f[u + ">" + v] > 0).map(([, v]) => v));
  snap(7, `Fordeling: p0 får ${ford[0].join(", ")}, p1 får ${ford[1].join(", ")}. Hadde flyten vært mindre enn ${krav}, fantes ingen gyldig fordeling.`, {e:Object.fromEntries(G.kanter.filter(([u, v]) => f[u + ">" + v] > 0).map(([u, v]) => [u + ">" + v, "tre"]))});
  return St;
 }});

// ================= T13 (øving 2b og 13) =================
const G_HAM = {pos:{0:[280,40], 1:[480,150], 2:[410,300], 3:[150,300], 4:[80,150]}, w:560, h:340,
  kanter:[["0","1"],["1","2"],["2","3"],["3","4"],["4","0"],["0","2"],["1","3"]]};
ny({id:"verifiser-hamilton", navn:"Verifisere Hamilton-sykel", t:"T13", ov:"2b", blokker:["VERIFY-HAM-CYCLE"], G:G_HAM,
 fast:"Grafen er fast (5 noder). Sertifikatet er en liste med noder der første og siste er like.",
 om:"En verifikasjonsalgoritme sjekker et forslag (sertifikat) i polynomisk tid. Det er det som gjør at HAM-CYCLE er i NP (verify_ham_cycle).",
 kode:`VERIFY-HAM-CYCLE(G, cert)              // G som nabomatrise, n = |V|
1  if |cert| ≠ n + 1 or cert[0] ≠ cert[n]: return FALSE
2  sett = ∅
3  for i = 0 to n − 1
4      if cert[i] ∈ sett: return FALSE      // samme node to ganger
5      sett = sett ∪ {cert[i]}
6      u = cert[i];  v = cert[i + 1]
7      if n > 1 and G[u][v] == 0: return FALSE
8  return TRUE`,
 inn:[{k:"cert", lab:"Sertifikat", def:"0 2 1 3 4 0", tilf:() => { const p = [0, 1, 2, 3, 4].sort(() => Math.random() - .5); return [...p, p[0]].join(" "); }}],
 lag({cert}){
  const G = G_HAM, n = 5, c = tall(cert, "Sertifikat", {min: 0, max: 4, len: [1, 8]}), har = (u, v) => G.kanter.some(k => (k[0] == u && k[1] == v) || (k[0] == v && k[1] == u)), St = [], sett = new Set(), e = {};
  const eid = (u, v) => G.kanter.some(k => k[0] == u && k[1] == v) ? u + ">" + v : v + ">" + u;
  const snap = (l, note, ek = {}) => St.push({l, note, graf:{n:{...Object.fromEntries([...sett].map(v => [v, "ok"])), ...(ek.n || {})}, e:{...e, ...(ek.e || {})}}, arrs:[{n:"cert", v:c, b:0, c: ek.c || {}}], lister:[{n:"sett", mengde:true, v:[...sett]}]});
  let svar = true;
  if (c.length !== n + 1 || c[0] !== c[n]){ snap(1, c.length !== n + 1 ? `cert har ${c.length} noder, men må ha n + 1 = ${n + 1}: return FALSE.` : `cert[0] = ${c[0]} ≠ cert[${n}] = ${c[n]}: ikke en sykel. return FALSE.`); svar = false; }
  else {
    snap(1, `Lengden er ${n + 1}, og sykelen ender der den startet.`, {c:{0: "src", [n]: "src"}});
    snap(2, "sett = ∅.");
    for (let i = 0; i < n; i++){
      snap(3, `i = ${i}.`, {c:{[i]: "hl"}});
      if (sett.has(c[i])){ snap(4, `${c[i]} er allerede besøkt: return FALSE.`, {c:{[i]: "piv"}, n:{[c[i]]: "piv"}}); svar = false; break; }
      snap(4, `${c[i]} er ikke besøkt før.`, {c:{[i]: "hl"}});
      sett.add(c[i]); snap(5, `Legg ${c[i]} i sett.`, {c:{[i]: "hl"}, n:{[c[i]]: "aktiv"}});
      snap(6, `u = ${c[i]}, v = ${c[i + 1]}.`, {c:{[i]: "hl", [i + 1]: "src"}});
      if (!har(c[i], c[i + 1])){ snap(7, `Det er ingen kant mellom ${c[i]} og ${c[i + 1]}: return FALSE.`, {c:{[i]: "piv", [i + 1]: "piv"}}); svar = false; break; }
      e[eid(c[i], c[i + 1])] = "sti"; snap(7, `Kanten (${c[i]}, ${c[i + 1]}) finnes.`, {c:{[i]: "hl", [i + 1]: "src"}});
    }
  }
  if (svar) snap(8, "Alle noder er besøkt nøyaktig én gang langs kanter i grafen: return TRUE. Θ(n).");
  return St;
 }});

ny({id:"nim", navn:"Nim (take_pieces)", t:"T13", ov:"2b", blokker:["TAKE-PIECES"],
 om:"To spillere tar 1–7 fyrstikker etter tur, og den som tar den siste, taper. vinn[m] sier om spilleren som står for tur med m fyrstikker igjen, kan tvinge fram seier.",
 kode:`TAKE-PIECES(n)                     // ta 1–7; den som tar siste fyrstikk taper
1  vinn[1] = FALSE                    // du må ta den siste
2  for m = 2 to n
3      vinn[m] = FALSE
4      for t = 1 to min(7, m − 1)
5          if not vinn[m − t]: vinn[m] = TRUE;  trekk[m] = t;  break
6  if vinn[n]: return trekk[n]
7  return 1                           // tapt uansett: ta en tilfeldig gyldig mengde`,
 inn:[{k:"n", lab:"Fyrstikker igjen", def:"20", tilf:() => String(R(5, 30))}],
 lag({n}){
  const N = tall(n, "n", {min: 1, max: 40, len: [1, 1]})[0], v = Array(N).fill(""), tr = Array(N).fill(""), St = [];
  const snap = (l, note, c = {}, vars = {}) => St.push({l, note, arrs:[{n:"vinn (V = vinn, T = tap)", v:v.slice(), c}, {n:"trekk", v:tr.slice(), c}], vars});
  v[0] = "T"; snap(1, "Med 1 igjen må du ta den siste og taper.", {1: "piv"});
  for (let m = 2; m <= N; m++){
    snap(2, `m = ${m}.`, {[m]: "hl"}, {m});
    v[m - 1] = "T"; snap(3, `m = ${m}: anta tap til vi finner et godt trekk.`, {[m]: "hl"}, {m});
    let funnet = false;
    for (let t = 1; t <= Math.min(7, m - 1); t++){
      if (v[m - t - 1] === "T"){ v[m - 1] = "V"; tr[m - 1] = t; snap(5, `Ta ${t}: motstanderen står igjen med ${m - t}, som er en tapsstilling. vinn[${m}] = V.`, {[m]: "ok", [m - t]: "src"}, {m, t}); funnet = true; break; }
      if (m <= 12) snap(5, `Ta ${t}: motstanderen får ${m - t}, som er en vinnerstilling for dem.`, {[m]: "hl", [m - t]: "src"}, {m, t});
    }
    if (!funnet) snap(4, `Alle trekk gir motstanderen en vinnerstilling: ${m} er en tapsstilling.`, {[m]: "piv"}, {m});
  }
  const svar = v[N - 1] === "V" ? tr[N - 1] : 1;
  sjekk(v[N - 1] === "T" ? N % 8 === 1 : tr[N - 1] === (N - 1) % 8, "feil mønster");
  snap(v[N - 1] === "V" ? 6 : 7, v[N - 1] === "V" ? `Ta ${svar}. Mønster: tap ⇔ n mod 8 = 1, så trekket er (n − 1) mod 8. Da blir funksjonen Θ(1).` : `${N} mod 8 = 1: tapt mot en perfekt motstander. Ta 1 og håp.`, {[N]: v[N - 1] === "V" ? "ok" : "piv"});
  return St;
 }});

const TSP_W = [[0, 2, 9, 4], [2, 0, 3, 7], [9, 3, 0, 5], [4, 7, 5, 0]];
ny({id:"verifiser-tsp", navn:"Verifisere handelsreisende (TSP)", t:"T13", ov:"13", blokker:["VERIFY-TSP"],
 G:{pos:{0:[100,70], 1:[460,70], 2:[460,280], 3:[100,280]}, w:560, h:340, vekt:true, kanter:[["0","1",2],["0","2",9],["0","3",4],["1","2",3],["1","3",7],["2","3",5]]},
 fast:"Grafen er fast: komplett graf med 4 noder og vektene på kantene.",
 om:"Beslutningsversjonen av TSP: finnes en rundtur med vekt ≤ k? Et forslag kan sjekkes i Θ(n), så problemet er i NP (verify_tsp).",
 kode:`VERIFY-TSP(path, k, W)               // n = antall noder
1  if |path| ≠ n + 1 or path[0] ≠ path[n]: return FALSE
2  sett = ∅;  sum = 0
3  for i = 0 to n − 1
4      if path[i] ∈ sett: return FALSE
5      sett = sett ∪ {path[i]}
6      sum = sum + W[path[i]][path[i + 1]]
7  return sum ≤ k`,
 inn:[{k:"path", lab:"Rundtur", def:"0 1 2 3 0", tilf:() => { const p = [0, 1, 2, 3].sort(() => Math.random() - .5); return [...p, p[0]].join(" "); }}, {k:"k", lab:"k", def:"14", tilf:() => String(R(12, 20))}],
 lag({path, k}){
  const n = 4, P = tall(path, "Rundtur", {min: 0, max: 3, len: [1, 7]}), kk = tall(k, "k", {min: 0, max: 99, len: [1, 1]})[0], St = [], sett = new Set(), e = {}; let sum = 0;
  const eid = (u, v) => u < v ? u + ">" + v : v + ">" + u;
  const snap = (l, note, ek = {}) => St.push({l, note, graf:{n:{...Object.fromEntries([...sett].map(v => [v, "ok"])), ...(ek.n || {})}, e:{...e, ...(ek.e || {})}}, arrs:[{n:"path", v:P, b:0, c: ek.c || {}}], vars:{sum, k: kk}});
  if (P.length !== n + 1 || P[0] !== P[n]){ snap(1, P.length !== n + 1 ? `Rundturen må ha ${n + 1} noder: return FALSE.` : "Første og siste node er ulike: return FALSE."); return St; }
  snap(1, "Riktig lengde, og turen ender der den startet.", {c:{0: "src", [n]: "src"}});
  snap(2, "sett = ∅, sum = 0.");
  for (let i = 0; i < n; i++){
    snap(3, `i = ${i}.`, {c:{[i]: "hl"}});
    if (sett.has(P[i])){ snap(4, `${P[i]} er besøkt før: return FALSE.`, {c:{[i]: "piv"}}); return St; }
    snap(4, `${P[i]} er ikke besøkt før.`, {c:{[i]: "hl"}});
    sett.add(P[i]); snap(5, `Legg ${P[i]} i sett.`, {c:{[i]: "hl"}});
    sum += TSP_W[P[i]][P[i + 1]]; e[eid(P[i], P[i + 1])] = "sti"; snap(6, `W[${P[i]}][${P[i + 1]}] = ${TSP_W[P[i]][P[i + 1]]}, sum = ${sum}.`, {c:{[i]: "hl", [i + 1]: "src"}});
  }
  snap(7, `sum = ${sum} ${sum <= kk ? "≤" : ">"} k = ${kk}: return ${sum <= kk ? "TRUE" : "FALSE"}. Å finne den beste turen er NP-hardt, men å sjekke et forslag er lett.`);
  return St;
 }});
})();
