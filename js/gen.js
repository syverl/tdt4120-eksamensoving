// Oppgavegeneratorer: nye tall hver gang. Hver generator lager {sp, valg, riktig, losning}.
// Svarene regnes ut av koden under, så fasit følger alltid tallene i oppgaven.
(function(){
"use strict";
const EXT = window.EXT = window.EXT || {}; EXT.routes = EXT.routes || {}; EXT.bind = EXT.bind || {}; EXT.search = EXT.search || [];
const css = document.createElement("style"); css.textContent = ".tile.on{outline:2px solid var(--accent)}"; document.head.appendChild(css);
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sup = s => `<sup>${s}</sup>`;
// Lager svaralternativer: riktig + unike distraktorer, stokket
function mc(riktig, distr, n = 4){
  const set = [riktig]; for (const d of distr) if (!set.includes(d) && set.length < n) set.push(d);
  const valg = shuffle(set); return {valg, riktig: valg.indexOf(riktig)};
}

// ---------- 1. Masterteoremet ----------
const AB = [[1,2,"0"],[2,2,"1"],[4,2,"2"],[8,2,"3"],[3,3,"1"],[9,3,"2"],[2,4,"1/2"],[4,4,"1"],[16,4,"2"],[3,2,"lg 3"],[7,2,"lg 7"],[27,3,"3"]];
const ev = e => ({"0":0,"1/2":.5,"1":1,"2":2,"3":3,"lg 3":Math.log2(3),"lg 7":Math.log2(7)})[e];
function npow(e){ // n^e som tekst
  if (e === "0") return "1"; if (e === "1") return "n"; if (e === "1/2") return "√n";
  if (e.startsWith("lg")) return "n" + sup(e); return "n" + sup(e);
}
function lgk(k){ return k === 0 ? "" : k === 1 ? " lg n" : ` lg${sup(k)} n`; }
function fmt(e, k){ const p = npow(e); if (p === "1" && k > 0) return lgk(k).trim(); return p + lgk(k); }
const C = ["0","1/2","1","2","3"];
function genMaster(){
  const [a, b, e] = pick(AB);
  let c = pick(C); if (Math.random() < .4) c = e.startsWith("lg") ? pick(["1","2","3"]) : e; // ofte tilfelle 2
  const k = c === e ? R(0, 2) : R(0, 1);
  const f = fmt(c, k) || "1";
  const ec = ev(e), cc = ev(c);
  let svar, tilf;
  if (cc < ec) { svar = `Θ(${npow(e)})`; tilf = 1; }
  else if (cc === ec) { svar = `Θ(${fmt(e, k + 1)})`; tilf = 2; }
  else { svar = `Θ(${f})`; tilf = 3; }
  const distr = [`Θ(${npow(e)})`, `Θ(${fmt(e, k + 1)})`, `Θ(${f})`, `Θ(${fmt(e, 1)})`, `Θ(${fmt(c, k + 1)})`, `Θ(${npow(e)}${lgk(k)})`, `Θ(${fmt(c, k + 2)})`, `Θ(${fmt(e, k + 2)})`, `Θ(${fmt("1",0)})`, `Θ(${fmt("1",1)})`, `Θ(${fmt("2",0)})`, `Θ(${fmt("0",1)})`].map(s => s.replace("Θ()", "Θ(1)"));
  const aT = a === 1 ? "T(n/" + b + ")" : `${a}T(n/${b})`;
  const forkl = tilf === 1 ? `f(n) = ${f} vokser polynomisk saktere enn ${npow(e)}, så bladene dominerer (tilfelle 1).`
    : tilf === 2 ? `f(n) = Θ(${npow(e)}${lgk(k)}), altså tilfelle 2 med k = ${k}. Svaret får én lg-faktor ekstra.`
    : `f(n) = ${f} vokser polynomisk raskere enn ${npow(e)}, og regularitetskravet a·f(n/b) ≤ c·f(n) holder for slike f. Roten dominerer (tilfelle 3).`;
  return {...mc(svar, distr), sp:`Løs rekurrensen T(n) = ${aT} + ${f}.`,
    losning:`<p>a = ${a}, b = ${b}, så vannskillet er n<sup>log<sub>${b}</sub> ${a}</sup> = ${npow(e)}.</p><p>${forkl}</p><p><b>Svar: ${svar}</b></p>`};
}

// ---------- 2. Løkker ----------
const LOKKER = [
 [`for i = 1 to n\n    for j = 1 to i\n        x = x + 1`, "Θ(n²)", "Indre løkke går i ganger: Σ i = n(n+1)/2."],
 [`for i = 1 to n\n    j = 1\n    while j &lt; n\n        j = 2·j`, "Θ(n lg n)", "n ytre runder, hver med ⌈lg n⌉ doblinger."],
 [`i = 1\nwhile i &lt; n\n    for j = 1 to i\n        x = x + 1\n    i = 2·i`, "Θ(n)", "Indre løkke koster 1 + 2 + 4 + … + n/2 < n (geometrisk sum)."],
 [`for i = 1 to n\n    for j = 1 to n\n        for k = 1 to j\n            x = x + 1`, "Θ(n³)", "For hver i: Σ_j j = Θ(n²). Ganger n."],
 [`i = n\nwhile i &gt; 1\n    i = ⌊i/2⌋`, "Θ(lg n)", "i halveres hver runde, så det blir ⌊lg n⌋ runder."],
 [`for i = 1 to n\n    j = i\n    while j &lt;= n\n        j = j + i`, "Θ(n lg n)", "Indre løkke går n/i ganger: Σ n/i = n·Hₙ = Θ(n lg n)."],
 [`for i = 1 to n·n\n    x = x + 1`, "Θ(n²)", "Én løkke med n² runder."],
 [`i = 2\nwhile i &lt; n\n    i = i·i`, "Θ(lg lg n)", "i går 2, 4, 16, 256, … = 2^(2^t). Stopper når 2^t ≥ lg n, altså t = lg lg n."],
 [`for i = 1 to n\n    for j = i to n\n        x = x + 1`, "Θ(n²)", "Indre løkke går n − i + 1 ganger: summen er n(n+1)/2."],
 [`m = 1\nfor k = 1 to n\n    m = 2·m\nfor j = 1 to m\n    x = x + 1`, "Θ(2ⁿ)", "Etter første løkke er m = 2ⁿ, og den andre løkka går m ganger."]
];
function genLokke(){
  const [kode, svar, forkl] = pick(LOKKER);
  const alle = ["Θ(n)","Θ(n lg n)","Θ(n²)","Θ(n³)","Θ(lg n)","Θ(lg lg n)","Θ(2ⁿ)","Θ(n² lg n)"];
  return {...mc(svar, shuffle(alle)), sp:`Hva er kjøretiden?<pre>${kode}</pre>`, losning:`<p>${forkl}</p><p><b>Svar: ${svar}</b></p>`};
}

// ---------- Grafhjelpere ----------
const NAVN = ["s","a","b","c","d","e"];
function lagGraf(n, m, wmin, wmax, dag){
  // rettet graf med s = 0 som når alle; dag = bare kanter i > j? nei: fra lavere til høyere indeks
  for (;;) {
    const E = [];
    for (let v = 1; v < n; v++) { const u = dag ? R(0, v - 1) : R(0, n - 1); if (u !== v) E.push([u, v, R(wmin, wmax)]); }
    let tries = 0;
    while (E.length < m && tries++ < 200) {
      let u = R(0, n - 1), v = R(0, n - 1); if (dag && u > v) [u, v] = [v, u];
      if (u === v || v === 0 || E.some(e => e[0] === u && e[1] === v) || E.some(e => e[0] === v && e[1] === u)) continue;
      E.push([u, v, R(wmin, wmax)]);
    }
    // sjekk at alle nås fra s
    const seen = new Set([0]), st = [0];
    while (st.length) { const u = st.pop(); E.filter(e => e[0] === u).forEach(e => { if (!seen.has(e[1])) { seen.add(e[1]); st.push(e[1]); } }); }
    if (seen.size === n) return E;
  }
}
const kantTekst = E => E.map(([u, v, w]) => `${NAVN[u]}→${NAVN[v]} (${w})`).join(", ");
function dijkstra(n, E){
  const d = Array(n).fill(Infinity), ut = []; d[0] = 0; const done = Array(n).fill(false); const hist = [];
  for (let it = 0; it < n; it++) {
    let u = -1; for (let v = 0; v < n; v++) if (!done[v] && (u < 0 || d[v] < d[u])) u = v;
    done[u] = true; ut.push(u);
    E.filter(e => e[0] === u).forEach(([, v, w]) => { if (d[u] + w < d[v]) d[v] = d[u] + w; });
    hist.push(d.slice());
  }
  return {d, ut, hist};
}

// ---------- 3. Dijkstra ----------
function genDijkstra(){
  let n = 5, E, res;
  for (;;) { E = lagGraf(n, R(7, 8), 1, 9, false); res = dijkstra(n, E); if (new Set(res.d).size === n) break; } // unike avstander, ingen likhet
  const svar = res.ut.map(i => NAVN[i]).join(", ");
  const distr = [];
  for (let t = 0; t < 12; t++) distr.push(["s", ...shuffle(res.ut.slice(1).map(i => NAVN[i]))].join(", "));
  const bfsOrd = ["s"]; { const q = [0], seen = new Set([0]); while (q.length) { const u = q.shift(); E.filter(e => e[0] === u).sort((x, y) => x[1] - y[1]).forEach(e => { if (!seen.has(e[1])) { seen.add(e[1]); q.push(e[1]); bfsOrd.push(NAVN[e[1]]); } }); } }
  distr.unshift(bfsOrd.join(", "));
  const rader = res.ut.map((u, i) => `<tr><td>${i + 1}</td><td>${NAVN[u]}</td>${res.hist[i].map(x => `<td>${x === Infinity ? "∞" : x}</td>`).join("")}</tr>`).join("");
  return {...mc(svar, distr), sp:`Rettet graf med kanter ${kantTekst(E)}. Kjør Dijkstra fra s. I hvilken rekkefølge tas nodene ut av prioritetskøen?`,
    losning:`<p>Ta alltid ut noden med minst d, og relakser kantene ut av den. d etter hvert uttak:</p><div class="tablewrap"><table><tr><th>#</th><th>tatt ut</th>${NAVN.slice(0, n).map(x => `<th>${x}.d</th>`).join("")}</tr>${rader}</table></div><p><b>Svar: ${svar}</b></p>`};
}

// ---------- 4. Bellman-Ford, én runde ----------
function genBF(){
  const n = 5; let E, d1, dfinal;
  for (;;) {
    E = lagGraf(n, 7, -3, 8, true).map(e => e); E = shuffle(E);
    d1 = Array(n).fill(Infinity); d1[0] = 0;
    E.forEach(([u, v, w]) => { if (d1[u] + w < d1[v]) d1[v] = d1[u] + w; });
    dfinal = d1.slice(); for (let r = 0; r < n; r++) E.forEach(([u, v, w]) => { if (dfinal[u] + w < dfinal[v]) dfinal[v] = dfinal[u] + w; });
    if (d1.some(x => x === Infinity) || d1.join() !== dfinal.join()) break;
  }
  const f = d => "(" + d.map(x => x === Infinity ? "∞" : x).join(", ") + ")";
  const svar = f(d1);
  const rev = Array(n).fill(Infinity); rev[0] = 0; E.slice().reverse().forEach(([u, v, w]) => { if (rev[u] + w < rev[v]) rev[v] = rev[u] + w; });
  const direkte = Array(n).fill(Infinity); direkte[0] = 0; E.filter(e => e[0] === 0).forEach(([, v, w]) => direkte[v] = w);
  const distr = [f(dfinal), f(rev), f(direkte), f(d1.map((x, i) => i && x !== Infinity ? x + 1 : x))];
  return {...mc(svar, distr), sp:`Kantene relakseres i denne rekkefølgen: ${kantTekst(E)}. Startnode s. Hva er (s.d, a.d, b.d, c.d, d.d) etter <b>én</b> runde av Bellman-Ford (hver kant relaksert én gang, i den gitte rekkefølgen)?`,
    losning:`<p>Start med s.d = 0 og resten ∞. Gå gjennom kantene i rekkefølge. En kant (u, v) kan bare forbedre v.d hvis u.d allerede er endelig, og verdier som oppdateres underveis i runden blir brukt med en gang.</p><p><b>Svar: ${svar}</b>. Etter alle runder blir det ${f(dfinal)}.</p>`};
}

// ---------- 5. Topologisk sortering med DFS ----------
function genTopo(){
  const n = 5; const E = lagGraf(n, R(6, 7), 1, 1, true);
  const adj = Array.from({length: n}, (_, u) => E.filter(e => e[0] === u).map(e => e[1]).sort((x, y) => x - y));
  const d = [], f = []; let t = 0; const col = Array(n).fill(0);
  const visit = u => { col[u] = 1; d[u] = ++t; adj[u].forEach(v => { if (!col[v]) visit(v); }); f[u] = ++t; };
  for (let u = 0; u < n; u++) if (!col[u]) visit(u);
  const ord = [...Array(n).keys()].sort((x, y) => f[y] - f[x]).map(i => NAVN[i]);
  const svar = ord.join(", ");
  const dord = [...Array(n).keys()].sort((x, y) => d[x] - d[y]).map(i => NAVN[i]).join(", ");
  const fstig = [...Array(n).keys()].sort((x, y) => f[x] - f[y]).map(i => NAVN[i]).join(", ");
  const kanter = E.map(([u, v]) => `${NAVN[u]}→${NAVN[v]}`).join(", ");
  return {...mc(svar, [dord, fstig, NAVN.slice(0, n).join(", ")].concat(Array.from({length: 6}, () => shuffle(ord).join(", ")))),
    sp:`DAG med kanter ${kanter}. Kjør DFS (start i s, naboer og startnoder i alfabetisk rekkefølge s, a, b, c, d) og list nodene i synkende ferdigtid. Hvilken topologisk ordning får du?`,
    losning:`<p>Oppdagelses-/ferdigtider: ${[...Array(n).keys()].map(i => `${NAVN[i]} (${d[i]}/${f[i]})`).join(", ")}.</p><p>Synkende ferdigtid gir <b>${svar}</b>. Vanlig feil: å sortere etter oppdagelsestid (${dord}).</p>`};
}

// ---------- 6. Floyd-Warshall ----------
function genFW(){
  const n = 4; let W, D, k, i, j, val, prev;
  for (;;) {
    W = Array.from({length: n}, (_, a) => Array.from({length: n}, (_, b) => a === b ? 0 : (Math.random() < .55 ? R(1, 9) : Infinity)));
    D = [W.map(r => r.slice())];
    for (let kk = 0; kk < n; kk++) { const P = D[kk], N = P.map(r => r.slice()); for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (P[a][kk] + P[kk][b] < N[a][b]) N[a][b] = P[a][kk] + P[kk][b]; D.push(N); }
    k = R(1, n); i = R(1, n); j = R(1, n); if (i === j) continue;
    val = D[k][i - 1][j - 1]; prev = D[k - 1][i - 1][j - 1];
    if (val !== prev && val !== Infinity) break;
  }
  const s = x => x === Infinity ? "∞" : String(x);
  const kant = []; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b && W[a][b] !== Infinity) kant.push(`${a + 1}→${b + 1} (${W[a][b]})`);
  const svar = s(val);
  return {...mc(svar, [s(prev), s(D[n][i - 1][j - 1]), s(W[i - 1][j - 1]), s(val + 1), s(val + 2), s(Math.max(1, val - 1))]),
    sp:`Rettet graf med nodene 1–4 og kantene ${kant.join(", ")}. Hva er d<sub>${i}${j}</sub><sup>(${k})</sup> i Floyd-Warshall, altså korteste vei fra ${i} til ${j} der bare nodene 1–${k} er lov som mellomnoder?`,
    losning:`<p>d<sup>(${k - 1})</sup><sub>${i}${j}</sub> = ${s(prev)}. Med node ${k} tillatt: d<sub>${i}${k}</sub> + d<sub>${k}${j}</sub> = ${s(D[k - 1][i - 1][k - 1])} + ${s(D[k - 1][k - 1][j - 1])}.</p><p><b>Svar: ${svar}</b></p>`};
}

// ---------- 7. Maks flyt (Edmonds-Karp) ----------
function genFlyt(){
  const n = 5; // s=0, a, b, c, t=4
  const NV = ["s","a","b","c","t"];
  let cap, E, maks, forste, bott;
  for (;;) {
    cap = Array.from({length: n}, () => Array(n).fill(0)); E = [];
    const mulige = [[0,1],[0,2],[1,2],[1,3],[2,3],[2,4],[1,4],[3,4],[0,3],[3,2]];
    shuffle(mulige).slice(0, R(6, 8)).forEach(([u, v]) => { if (cap[v][u]) return; cap[u][v] = R(1, 9); E.push([u, v]); });
    // Edmonds-Karp
    const f = Array.from({length: n}, () => Array(n).fill(0)); let total = 0; forste = null;
    for (;;) {
      const par = Array(n).fill(-1); par[0] = 0; const q = [0];
      while (q.length && par[4] < 0) { const u = q.shift(); for (let v = 0; v < n; v++) if (par[v] < 0 && cap[u][v] - f[u][v] + f[v][u] > 0) { par[v] = u; q.push(v); } }
      if (par[4] < 0) break;
      let b = Infinity, path = [4]; for (let v = 4; v !== 0; v = par[v]) { const u = par[v]; b = Math.min(b, cap[u][v] - f[u][v] + f[v][u]); path.unshift(u); }
      if (!forste) { forste = path; bott = b; }
      for (let v = 4; v !== 0; v = par[v]) { const u = par[v]; const tilbake = Math.min(b, f[v][u]); f[v][u] -= tilbake; f[u][v] += b - tilbake; }
      total += b;
    }
    maks = total; if (maks > 0 && E.length >= 6) break;
  }
  const utS = E.filter(e => e[0] === 0).reduce((s, [u, v]) => s + cap[u][v], 0);
  const innT = E.filter(e => e[1] === 4).reduce((s, [u, v]) => s + cap[u][v], 0);
  const svar = String(maks);
  return {...mc(svar, [String(utS), String(innT), String(bott), String(maks + 1), String(Math.max(1, maks - 1)), String(maks + 2)]),
    sp:`Flytnett med kapasiteter ${E.map(([u, v]) => `${NV[u]}→${NV[v]} (${cap[u][v]})`).join(", ")}. Hva er verdien av en maksimal flyt fra s til t?`,
    losning:`<p>Edmonds-Karp: første forøkende sti (BFS, nodene i rekkefølgen s, a, b, c, t) er ${forste.map(i => NV[i]).join("→")} med flaskehals ${bott}. Fortsett til restnettet ikke har noen s–t-sti.</p><p><b>Svar: ${svar}</b>. Kontroll: et minimalt snitt har samme kapasitet. Kapasiteten ut av s (${utS}) og inn til t (${innT}) er øvre grenser, men ikke nødvendigvis svaret.</p>`};
}

// ---------- 8. Restkapasitet ----------
function genRest(){
  const c = R(3, 12), f = R(0, c);
  const svar = `c_f(u, v) = ${c - f}, c_f(v, u) = ${f}`;
  return {...mc(svar, [`c_f(u, v) = ${c - f}, c_f(v, u) = 0`, `c_f(u, v) = ${c}, c_f(v, u) = ${f}`, `c_f(u, v) = ${f}, c_f(v, u) = ${c - f}`, `c_f(u, v) = ${c - f}, c_f(v, u) = ${c}`]),
    sp:`Kanten (u, v) har kapasitet ${c} og flyt ${f}. Det finnes ingen kant (v, u). Hva er restkapasitetene?`,
    losning:`<p>Framover kan vi sende c − f = ${c} − ${f} = ${c - f} til. Bakover kan vi oppheve flyten som går, altså ${f}.</p><p><b>Svar: ${svar}</b></p>`};
}

// ---------- 9. Radix-Sort ----------
function genRadix(){
  let A; do { A = Array.from({length: 5}, () => Array.from({length: 3}, () => R(0, 2)).join("")); } while (new Set(A).size < 5);
  const p = R(1, 2);
  let B = A.slice(); for (let r = 1; r <= p; r++) { const pos = 3 - r; B = [0,1,2].flatMap(dg => B.filter(x => +x[pos] === dg)); }
  let U = A.slice(); for (let r = 1; r <= p; r++) { const pos = 3 - r; U = [0,1,2].flatMap(dg => U.filter(x => +x[pos] === dg).reverse()); }
  let M = A.slice(); for (let r = 1; r <= p; r++) { const pos = r - 1; M = [0,1,2].flatMap(dg => M.filter(x => +x[pos] === dg)); }
  const f = a => "⟨" + a.join(", ") + "⟩";
  return {...mc(f(B), [f(U), f(M), f(A.slice().sort()), f(A.slice().reverse())]),
    sp:`Radix-Sort (minst signifikante siffer først, stabil sortering per siffer) på ${f(A)}. Hvordan ser tabellen ut etter runde ${p}?`,
    losning:`<p>Runde r sorterer stabilt på siffer nummer r fra høyre. Like siffer beholder rekkefølgen fra forrige runde.</p><p><b>Svar: ${f(B)}</b></p>`};
}

// ---------- 10. Build-Max-Heap ----------
function genHeap(){
  let A; do { A = Array.from({length: 7}, () => R(1, 30)); } while (new Set(A).size < 7);
  const H = A.slice();
  const heapify = (i, n) => { const l = 2 * i + 1, r = 2 * i + 2; let m = i; if (l < n && H[l] > H[m]) m = l; if (r < n && H[r] > H[m]) m = r; if (m !== i) { [H[i], H[m]] = [H[m], H[i]]; heapify(m, n); } };
  for (let i = Math.floor(7 / 2) - 1; i >= 0; i--) heapify(i, 7);
  const I = []; A.forEach(x => { I.push(x); let i = I.length - 1; while (i > 0 && I[(i - 1) >> 1] < I[i]) { [I[i], I[(i - 1) >> 1]] = [I[(i - 1) >> 1], I[i]]; i = (i - 1) >> 1; } });
  const f = a => "⟨" + a.join(", ") + "⟩";
  if (f(I) === f(H)) return genHeap();
  return {...mc(f(H), [f(I), f(A.slice().sort((x, y) => y - x)), f([Math.max(...A), ...A.filter(x => x !== Math.max(...A))])]),
    sp:`Kjør Build-Max-Heap på A = ${f(A)} (1-indeksert, Max-Heapify fra i = 3 ned til 1). Hva blir A?`,
    losning:`<p>Kall Max-Heapify for i = 3, 2, 1. Hvert kall bytter med det største barnet til elementet står riktig.</p><p><b>Svar: ${f(H)}</b>. Vanlig feil: å sette inn elementene ett og ett, som gir ${f(I)}.</p>`};
}

// ---------- 11. Huffman-kostnad ----------
function genHuffman(){
  const n = R(5, 6); const F = Array.from({length: n}, () => R(1, 30));
  const tegn = "abcdef".slice(0, n).split("");
  let q = F.map((f, i) => ({f, d: {[tegn[i]]: 0}}));
  while (q.length > 1) { q.sort((x, y) => x.f - y.f); const [x, y] = q.splice(0, 2); const d = {}; for (const k in x.d) d[k] = x.d[k] + 1; for (const k in y.d) d[k] = y.d[k] + 1; q.push({f: x.f + y.f, d}); }
  const dyp = q[0].d; const kost = tegn.reduce((s, t, i) => s + F[i] * dyp[t], 0);
  const fast = Math.ceil(Math.log2(n)) * F.reduce((a, b) => a + b, 0);
  return {...mc(String(kost), [String(fast), String(kost + R(1, 6)), String(kost - R(1, 6)), String(F.reduce((a, b) => a + b, 0) * 2)]),
    sp:`Tegn med frekvenser ${tegn.map((t, i) => `${t}: ${F[i]}`).join(", ")}. Hva er total kostnad Σ frekvens · kodelengde for en optimal (Huffman) kode?`,
    losning:`<p>Slå hele tiden sammen de to minste frekvensene. Kodelengdene blir ${tegn.map(t => `${t}: ${dyp[t]}`).join(", ")}.</p><p><b>Svar: ${kost}</b>. (Med like frekvenser kan treet se forskjellig ut, men kostnaden er den samme. En fast kode med ${Math.ceil(Math.log2(n))} bit ville kostet ${fast}.)</p>`};
}

// ---------- 12. T13: Hva kan vi slutte av en reduksjon? ----------
const NPC = ["3-CNF-SAT", "SAT", "CLIQUE", "VERTEX-COVER", "HAM-CYCLE", "TSP", "SUBSET-SUM"];
function genReduksjon(){
  const A = pick(NPC), X = pick(["PROBLEM-X", "SKOLERUTE", "LAGERPLASS", "TURNERING", "ROBOTRUTE"]);
  const typer = [
    {gitt:`${A} er NP-komplett, og du har vist ${A} ≤ₚ ${X}.`, svar:`${X} er NP-hard`, hvorfor:`Alt i NP kan reduseres til ${A}, og ${A} kan reduseres til ${X}. Reduksjoner kan settes sammen, så ${X} er minst like vanskelig: NP-hard. For NP-komplett må du i tillegg vise ${X} ∈ NP.`},
    {gitt:`${A} er NP-komplett, du har vist ${A} ≤ₚ ${X}, og en løsning på ${X} kan sjekkes i polynomisk tid.`, svar:`${X} er NP-komplett`, hvorfor:`${A} ≤ₚ ${X} gir at ${X} er NP-hard, og polynomisk verifisering gir ${X} ∈ NP. Begge deler til sammen er NP-komplett.`},
    {gitt:`${A} er NP-komplett, og du har vist ${X} ≤ₚ ${A}.`, svar:`Ingenting om hvor vanskelig ${X} er`, hvorfor:`Feil retning: å redusere ${X} til et vanskelig problem viser bare at ${X} ikke er vanskeligere enn ${A} (${X} ∈ NP hvis reduksjonen er polynomisk). ${X} kan godt ligge i P.`},
    {gitt:`Du har vist ${A} ≤ₚ ${X}, og noen finner en polynomisk algoritme for ${X}.`, svar:`P = NP`, hvorfor:`Da kan ${A} løses i polynomisk tid (reduser, og løs ${X}). Siden ${A} er NP-komplett, kan da alt i NP løses i polynomisk tid.`},
    {gitt:`Du har vist ${X} ≤ₚ ${A}, og ${X} kan løses i polynomisk tid.`, svar:`Ingenting nytt om ${A}`, hvorfor:`At den enkle siden (${X}) er i P, sier ingenting om den vanskelige siden. Kunnskapen flyter fra B til A bare når B er lett: A ≤ₚ B og B ∈ P gir A ∈ P.`},
  ];
  const t = pick(typer);
  const alle = [`${X} er NP-hard`, `${X} er NP-komplett`, `${X} ∈ P`, `Ingenting om hvor vanskelig ${X} er`, `P = NP`, `Ingenting nytt om ${A}`, `${A} ∈ P`];
  return {...mc(t.svar, shuffle(alle.filter(x => x !== t.svar))),
    sp:`${t.gitt} Hva kan du slutte?`,
    losning:`<p>Husk retningen: kjent vanskelig A ≤ₚ nytt B gjør B vanskelig. Lett B gjør A lett.</p><p>${t.hvorfor}</p><p><b>Svar: ${t.svar}</b></p>`};
}

// ---------- 13. T13: Klikk, uavhengig mengde og nodedekning ----------
function tilfGraf(n, p){ const E = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (Math.random() < p) E.push([u, v]); return E; }
const NN = "abcdefgh";
const kanttekst = E => E.map(([u, v]) => NN[u] + NN[v]).join(", ");
function genDekning(){
  const n = 6; let E; do { E = tilfGraf(n, .45); } while (E.length < 5 || E.length > 10);
  const har = (u, v) => E.some(([a, b]) => (a === u && b === v) || (a === v && b === u));
  let vc = n, kl = 0;
  for (let m = 0; m < 1 << n; m++){
    const S = [...Array(n).keys()].filter(i => m >> i & 1);
    if (E.every(([u, v]) => (m >> u & 1) || (m >> v & 1))) vc = Math.min(vc, S.length);
    if (S.every((u, i) => S.slice(i + 1).every(v => har(u, v)))) kl = Math.max(kl, S.length);
  }
  const ui = n - vc;
  const hva = pick(["vc", "ui", "kl"]);
  const svar = String(hva === "vc" ? vc : hva === "ui" ? ui : kl);
  const navn = {vc:"minste nodedekning (vertex cover)", ui:"største uavhengige mengde", kl:"største klikk"}[hva];
  return {...mc(svar, [String(vc), String(ui), String(kl), String(+svar + 1), String(Math.max(1, +svar - 1)), String(n - kl)]),
    sp:`Urettet graf med noder a–f og kanter ${kanttekst(E)}. Hvor mange noder har en ${navn}?`,
    losning:`<p>Sammenhenger: S er en nodedekning hvis og bare hvis V − S er en uavhengig mengde, og en uavhengig mengde i G er en klikk i komplementgrafen. Derfor er største uavhengige mengde = n − minste nodedekning.</p><p>Her: minste nodedekning ${vc}, største uavhengige mengde ${n} − ${vc} = ${ui}, største klikk ${kl}.</p><p><b>Svar: ${svar}</b>. Generelt er dette NP-hardt; med 6 noder kan vi prøve alle 2⁶ delmengder.</p>`};
}

// ---------- 14. T13: Oppfyll en 3-CNF-formel ----------
function genSat(){
  const V = ["x", "y", "z"], lit = () => { const i = R(0, 2); return {i, neg: Math.random() < .5}; };
  const sann = (F, a) => F.every(k => k.some(l => (a >> l.i & 1) !== +l.neg));
  let F, ok;
  do { F = Array.from({length: R(4, 5)}, () => { let k; do { k = [lit(), lit(), lit()]; } while (new Set(k.map(l => l.i)).size < 3); return k; });
    ok = [...Array(8).keys()].filter(a => sann(F, a)); } while (!ok.length || ok.length > 3);
  const ikke = shuffle([...Array(8).keys()].filter(a => !ok.includes(a)));
  const tekst = a => V.map((v, i) => `${v} = ${a >> i & 1 ? 1 : 0}`).join(", ");
  const lt = l => (l.neg ? "¬" : "") + V[l.i];
  const r = pick(ok);
  const brutt = a => F.findIndex(k => !k.some(l => (a >> l.i & 1) !== +l.neg));
  return {...mc(tekst(r), ikke.slice(0, 3).map(tekst)),
    sp:`Formelen er ${F.map(k => "(" + k.map(lt).join(" ∨ ") + ")").join(" ∧ ")}. Hvilken tilordning gjør formelen sann?`,
    losning:`<p>En 3-CNF-formel er sann når hver klausul har minst én sann literal. Det er nettopp sertifikat-sjekken som viser at 3-CNF-SAT ∈ NP: den tar lineær tid.</p><p>${ikke.slice(0, 3).map(a => `${tekst(a)} gjør klausul ${brutt(a) + 1} usann.`).join(" ")}</p><p><b>Svar: ${tekst(r)}</b>${ok.length > 1 ? ` (formelen har ${ok.length} oppfyllende tilordninger)` : ""}.</p>`};
}

// ---------- 15. T13: Sjekk et sertifikat ----------
function genSertifikat(){
  const type = pick(["ham", "sum", "vc"]);
  if (type === "sum"){
    const S = Array.from({length: 6}, () => R(2, 25)); const idx = shuffle([...Array(6).keys()]).slice(0, R(2, 4));
    const t = idx.reduce((s, i) => s + S[i], 0);
    const lag = () => { let a; do { a = shuffle([...Array(6).keys()]).slice(0, R(2, 4)); } while (a.reduce((s, i) => s + S[i], 0) === t); return a; };
    const f = a => "{" + a.map(i => S[i]).sort((x, y) => x - y).join(", ") + "}";
    const d = []; while (d.length < 3){ const x = f(lag()); if (!d.includes(x) && x !== f(idx)) d.push(x); }
    return {...mc(f(idx), d),
      sp:`SUBSET-SUM: S = {${S.join(", ")}} og t = ${t}. Hvilket sertifikat viser at svaret er ja?`,
      losning:`<p>Sertifikatet er en delmengde; verifikatoren summerer den og sammenligner med t, i lineær tid.</p><p>${f(idx)}: ${idx.map(i => S[i]).join(" + ")} = ${t}.</p><p><b>Svar: ${f(idx)}</b></p>`};
  }
  if (type === "vc"){
    const n = 6; let E; do { E = tilfGraf(n, .4); } while (E.length < 5 || E.length > 9);
    const dekker = m => E.every(([u, v]) => (m >> u & 1) || (m >> v & 1));
    const k = R(3, 4), sett = [...Array(1 << n).keys()].filter(m => [...Array(n).keys()].filter(i => m >> i & 1).length === k);
    const ja = sett.filter(dekker), nei = shuffle(sett.filter(m => !dekker(m)));
    if (!ja.length || nei.length < 3) return genSertifikat();
    const f = m => "{" + [...Array(n).keys()].filter(i => m >> i & 1).map(i => NN[i]).join(", ") + "}";
    const r = pick(ja), mangler = m => E.find(([u, v]) => !(m >> u & 1) && !(m >> v & 1));
    return {...mc(f(r), nei.slice(0, 3).map(f)),
      sp:`VERTEX-COVER: graf med noder a–f og kanter ${kanttekst(E)}, k = ${k}. Hvilken mengde er et gyldig sertifikat (en nodedekning med ${k} noder)?`,
      losning:`<p>Sjekk at hver kant har minst ett endepunkt i mengden: O(E).</p><p>${nei.slice(0, 3).map(m => `${f(m)} dekker ikke kanten ${NN[mangler(m)[0]]}${NN[mangler(m)[1]]}.`).join(" ")}</p><p><b>Svar: ${f(r)}</b></p>`};
  }
  // Hamilton-sykel
  const n = 5, perm = shuffle([...Array(n).keys()]);
  const E = perm.map((u, i) => [u, perm[(i + 1) % n]].sort());
  while (E.length < 7){ const u = R(0, n - 1), v = R(0, n - 1); if (u !== v && !E.some(e => e[0] === Math.min(u, v) && e[1] === Math.max(u, v))) E.push([Math.min(u, v), Math.max(u, v)]); }
  const har = (u, v) => E.some(([a, b]) => (a === Math.min(u, v) && b === Math.max(u, v)));
  const gyldig = p => p.every((u, i) => har(u, p[(i + 1) % n]));
  const f = p => "⟨" + [...p, p[0]].map(i => NN[i]).join(", ") + "⟩";
  const d = []; let forsok = 0;
  while (d.length < 3 && forsok++ < 200){ const p = Math.random() < .2 ? [...perm.slice(0, n - 1), perm[1]] : shuffle([...Array(n).keys()]); if (!gyldig(p) || new Set(p).size < n){ const x = f(p); if (!d.includes(x)) d.push(x); } }
  E.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return {...mc(f(perm), d),
    sp:`HAM-CYCLE: urettet graf med noder a–e og kanter ${kanttekst(E)}. Hvilket sertifikat er en Hamilton-sykel?`,
    losning:`<p>Sjekk at sertifikatet besøker hver node nøyaktig én gang, og at hvert par av naboer i rekkefølgen (også siste til første) er en kant. Det tar polynomisk tid, så HAM-CYCLE ∈ NP.</p><p><b>Svar: ${f(perm)}</b></p>`};
}

// ---------- 16–18. T14: Stabil matching ----------
const FR = ["A", "B", "C", "D"], MO = ["W", "X", "Y", "Z"];
function prefer(n){ return {f: Array.from({length: n}, () => shuffle([...Array(n).keys()])), m: Array.from({length: n}, () => shuffle([...Array(n).keys()]))}; }
function galeShapley(n, fp, mp){ // fp[a] = mottakere i rekkefølge, mp[b] = friere i rekkefølge
  const neste = Array(n).fill(0), partner = Array(n).fill(-1), fri = [...Array(n).keys()]; let frier = 0;
  while (fri.length){ const a = fri.shift(), b = fp[a][neste[a]++]; frier++;
    if (partner[b] < 0) partner[b] = a; else if (mp[b].indexOf(a) < mp[b].indexOf(partner[b])){ fri.push(partner[b]); partner[b] = a; } else fri.unshift(a); }
  const m = Array(n); partner.forEach((a, b) => m[a] = b); return {m, frier}; // m[a] = mottaker
}
const prefTekst = (n, P) => `<br><span style="display:inline-block;margin:.3rem 1.5rem .3rem 0;vertical-align:top">${FR.slice(0, n).map((a, i) => `<b>${a}</b>: ${P.f[i].map(j => MO[j]).join(" > ")}`).join("<br>")}</span><span style="display:inline-block;margin:.3rem 0;vertical-align:top">${MO.slice(0, n).map((b, i) => `<b>${b}</b>: ${P.m[i].map(j => FR[j]).join(" > ")}`).join("<br>")}</span><br>`;
const mTekst = m => "{" + m.map((b, a) => FR[a] + "–" + MO[b]).join(", ") + "}";
function blokkerende(n, P, m){ const r = []; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++){ if (m[a] === b) continue; const a2 = m.indexOf(b);
  if (P.f[a].indexOf(b) < P.f[a].indexOf(m[a]) && P.m[b].indexOf(a) < P.m[b].indexOf(a2)) r.push([a, b]); } return r; }
function permer(n){ const r = []; const p = (a, rest) => { if (!rest.length) r.push(a); rest.forEach((x, i) => p([...a, x], [...rest.slice(0, i), ...rest.slice(i + 1)])); }; p([], [...Array(n).keys()]); return r; }
function genGS(){
  const n = R(3, 4), P = prefer(n), {m} = galeShapley(n, P.f, P.m);
  const omv = galeShapley(n, P.m, P.f).m, mb = Array(n); omv.forEach((a, b) => mb[a] = b); // mottaker-optimal
  const andre = shuffle(permer(n).map(mTekst).filter(x => x !== mTekst(m)));
  const distr = [mTekst(mb), ...andre];
  return {...mc(mTekst(m), distr),
    sp:`Kjør Gale-Shapley med ${FR.slice(0, n).join(", ")} som friere. Preferanser (best først): ${prefTekst(n, P)} Hvilken matching blir resultatet?`,
    losning:`<p>En ledig frier frir til den høyeste på listen sin som han ikke har fridd til. Mottakeren sier ja hvis hun er ledig eller foretrekker den nye. Resultatet er den frier-optimale stabile matchingen, uansett rekkefølge på de ledige frierne.</p><p><b>Svar: ${mTekst(m)}</b>${mTekst(mb) !== mTekst(m) ? `. Med ${MO.slice(0, n).join(", ")} som friere blir det ${mTekst(mb)}, som også er stabil.` : ". Her gir det samme resultat begge veier, så dette er den eneste stabile matchingen."}</p>`};
}
function genBlokk(){
  const n = R(3, 4), P = prefer(n), m = shuffle([...Array(n).keys()]), bl = blokkerende(n, P, m);
  const ikke = shuffle([...Array(n).keys()].flatMap(a => [...Array(n).keys()].filter(b => m[a] !== b && !bl.some(x => x[0] === a && x[1] === b)).map(b => `(${FR[a]}, ${MO[b]})`)));
  const STAB = "Ingen: matchingen er stabil";
  const svar = bl.length ? `(${FR[bl[0][0]]}, ${MO[bl[0][1]]})` : STAB;
  const d = bl.length ? [STAB, ...ikke] : ikke;
  if (d.length < 3) return genBlokk();
  return {...mc(svar, d),
    sp:`Preferanser (best først): ${prefTekst(n, P)} Se på matchingen ${mTekst(m)}. Hvilket par er blokkerende?`,
    losning:`<p>Et par (a, b) som ikke er matchet sammen, er blokkerende hvis a foretrekker b framfor sin partner <i>og</i> b foretrekker a framfor sin partner. Sjekk alle par som ikke er matchet.</p><p>${bl.length ? `Blokkerende par: ${bl.map(([a, b]) => `(${FR[a]}, ${MO[b]})`).join(", ")}.` : "Ingen par oppfyller begge kravene."}</p><p><b>Svar: ${svar}</b></p>`};
}
function genFrierier(){
  const n = R(3, 4), P = prefer(n), {m, frier} = galeShapley(n, P.f, P.m);
  return {...mc(String(frier), [String(n), String(n * n), String(frier + 1), String(Math.max(n, frier - 1)), String(frier + 2), String(n * n - n + 1)]),
    sp:`Kjør Gale-Shapley med ${FR.slice(0, n).join(", ")} som friere. Preferanser (best først): ${prefTekst(n, P)} Hvor mange frierier blir det totalt?`,
    losning:`<p>Tell hvert frieri, også dem som blir avslått. Antallet er det samme uansett rekkefølge på de ledige frierne, siden hver frier går nedover listen til han ender hos sin frier-optimale partner.</p><p>Sluttmatching: ${mTekst(m)}. Hver frier fridde til alle over partneren sin pluss partneren.</p><p><b>Svar: ${frier}</b>. Alltid mellom n = ${n} og n² = ${n * n}.</p>`};
}

const GEN = window.GEN = [
  {id:"master", t:"T03", navn:"Masterteoremet", lag: genMaster},
  {id:"lokke", t:"T01", navn:"Kjøretid for løkker", lag: genLokke},
  {id:"radix", t:"T04", navn:"Radix-Sort, spor en runde", lag: genRadix},
  {id:"heap", t:"T05", navn:"Build-Max-Heap", lag: genHeap},
  {id:"huffman", t:"T07", navn:"Huffman-kostnad", lag: genHuffman},
  {id:"topo", t:"T08", navn:"Topologisk sortering med DFS", lag: genTopo},
  {id:"dijkstra", t:"T10", navn:"Dijkstra, uttaksrekkefølge", lag: genDijkstra},
  {id:"bf", t:"T10", navn:"Bellman-Ford, én runde", lag: genBF},
  {id:"fw", t:"T11", navn:"Floyd-Warshall, én verdi", lag: genFW},
  {id:"rest", t:"T12", navn:"Restkapasitet", lag: genRest},
  {id:"flyt", t:"T12", navn:"Maks flyt", lag: genFlyt},
  {id:"reduksjon", t:"T13", navn:"Hva følger av en reduksjon?", lag: genReduksjon},
  {id:"sertifikat", t:"T13", navn:"Sjekk et sertifikat", lag: genSertifikat},
  {id:"sat", t:"T13", navn:"Oppfyll en 3-CNF-formel", lag: genSat},
  {id:"dekning", t:"T13", navn:"Nodedekning, uavhengig mengde, klikk", lag: genDekning},
  {id:"gale-shapley", t:"T14", navn:"Gale-Shapley, resultat", lag: genGS},
  {id:"blokkerende", t:"T14", navn:"Blokkerende par", lag: genBlokk},
  {id:"frierier", t:"T14", navn:"Antall frierier", lag: genFrierier}
];

// ---------- side ----------
let aktiv = null, oppg = null, svart = null;
function nyOppg(id){ aktiv = id || pick(GEN).id; oppg = GEN.find(g => g.id === aktiv).lag(); svart = null; }
function kort(){
  const S = APP.S; S.gen = S.gen || {};
  return `<div class="grid">${GEN.map(g => { const st = S.gen[g.id] || {n: 0, r: 0}; const cls = st.n ? (st.r / st.n >= .8 ? "g" : st.r / st.n >= .5 ? "y" : "r") : "";
    return `<a class="tile ${cls} ${g.id === aktiv ? "on" : ""}" href="#/generator/${g.id}"><b>${g.t}</b><span>${g.navn}</span><small>${st.n ? `${st.r} av ${st.n} riktig` : "Ikke prøvd"}</small></a>`; }).join("")}</div>`;
}
function oppgHTML(){
  if (!oppg) return "";
  const g = GEN.find(x => x.id === aktiv);
  const opts = oppg.valg.map((v, i) => {
    let cls = ""; if (svart !== null) { if (i === oppg.riktig) cls = "right"; else if (i === svart) cls = "wrong"; }
    return `<button class="opt ${cls}" data-gv="${i}" ${svart !== null ? "disabled" : ""}>${v}</button>`; }).join("");
  return `<div class="q"><div class="head"><b>${g.navn}</b><a class="chip acc" href="#/teori/${g.t}">${g.t} ${APP.esc(APP.temaById[g.t].tittel)}</a><span class="chip">ny variant hver gang</span></div>
  <div class="stem">${oppg.sp}</div><div class="opts gen">${opts}</div>
  ${svart !== null ? `<div class="verdict" style="color:var(--${svart === oppg.riktig ? "ok" : "bad"})">${svart === oppg.riktig ? "Riktig!" : "Ikke riktig."}</div><div class="card"><b>Løsning</b>${oppg.losning}</div>` : ""}
  <div class="row" style="margin-top:.8rem"><button class="btn primary" id="gen-ny">Ny oppgave av samme type</button><button class="btn" id="gen-tilf">Tilfeldig type</button></div></div>`;
}
EXT.routes.generator = parts => {
  if (parts[1] && GEN.some(g => g.id === parts[1])) { if (aktiv !== parts[1] || !oppg) nyOppg(parts[1]); }
  else if (!oppg) nyOppg();
  return `<h1>Oppgavegeneratorer</h1><p class="lead">${GEN.length} oppgavetyper som går igjen på eksamen, med nye tall hver gang. Fasit regnes ut av koden fra tallene i oppgaven, og hver løsning viser fremgangsmåten.</p>
  ${kort()}<div id="gen-oppg">${oppgHTML()}</div>`;
};
function tegnOppg(){ const el = document.getElementById("gen-oppg"); if (el) { el.innerHTML = oppgHTML(); bindOppg(); } }
function bindOppg(){
  document.querySelectorAll("[data-gv]").forEach(b => b.onclick = e => {
    e.stopPropagation();
    if (svart !== null) return; svart = +b.dataset.gv;
    const S = APP.S; S.gen = S.gen || {}; const st = S.gen[aktiv] = S.gen[aktiv] || {n: 0, r: 0}; st.n++; if (svart === oppg.riktig) st.r++; APP.save();
    tegnOppg();
  });
  const ny = document.getElementById("gen-ny"); if (ny) ny.onclick = () => { nyOppg(aktiv); tegnOppg(); };
  const tf = document.getElementById("gen-tilf"); if (tf) tf.onclick = () => { nyOppg(); location.hash = "#/generator/" + aktiv; };
}
EXT.bind.generator = () => bindOppg();
EXT.search.push(...GEN.map(g => ({h:`#/generator/${g.id}`, t:`Generator: ${g.navn}`, s:"Oppgavegenerator", x:("generator " + g.navn).toLowerCase()})));
})();
