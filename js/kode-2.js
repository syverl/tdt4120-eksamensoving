// Kodevisualisering, del 2: funksjoner og algoritmer fra øvingene 1–7 (T01–T07).
// Pseudokoden er skrevet med egne ord; kode.js må være lastet først.
(function(){
"use strict";
const K = window.__KV; if (!K) return;
const {fmt, R, kopi, tall, tilf, unike, heapTre, heapify} = K.h, ny = K.ny;
const sjekk = (b, m) => { if (!b) throw new Error("Intern feil: " + m); };
const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const alleOk = n => Object.fromEntries(Array.from({length: n}, (_, k) => [k + 1, "ok"]));
const rutenett = (s, navn, maks = 6) => {
  const rader = String(s).split("/").map(r => tall(r, navn, {min: 0, max: 99, len: [1, maks]}));
  if (rader.length > maks || rader.some(r => r.length !== rader[0].length)) throw new Error(`${navn}: skriv rader skilt med «/», like lange, høyst ${maks}.`);
  return rader;
};
const tilfRutenett = (h, b, a, z) => Array.from({length: h}, () => tilf(b, a, z)).join(" / ");

// Lomuto-partisjon (linjenumrene er de samme som PARTITION i teorien for T03). a er 1-indeksert.
function partisjon(a, p, r, snap){
  const x = a[r]; let i = p - 1;
  const col = (j, ek = {}) => { const c = {}; for (let k = p; k <= i; k++) c[k] = "ok"; for (let k = i + 1; k < j; k++) c[k] = "src"; c[r] = "piv"; return Object.assign(c, ek); };
  snap(1, `x = A[${r}] = ${x}. Rødt er pivot, grønt ≤ x, blått > x.`, col(p), {x});
  snap(2, `i = ${i}.`, col(p), {x, i});
  for (let j = p; j <= r - 1; j++){
    snap(3, `j = ${j}.`, col(j, {[j]: "hl"}), {x, i, j});
    if (a[j] <= x){ snap(4, `A[${j}] = ${a[j]} ≤ x = ${x}: hører til venstre del.`, col(j, {[j]: "hl"}), {x, i, j}); i++; snap(5, `i = ${i}.`, col(j, {[j]: "hl"}), {x, i, j}); [a[i], a[j]] = [a[j], a[i]]; snap(6, `Bytt A[${i}] og A[${j}].`, col(j + 1, {[i]: "hl"}), {x, i, j}); }
    else snap(4, `A[${j}] = ${a[j]} > x = ${x}: blir stående i høyre del.`, col(j + 1, {[j]: "hl"}), {x, i, j});
  }
  [a[i + 1], a[r]] = [a[r], a[i + 1]];
  const c = {}; for (let k = p; k <= i; k++) c[k] = "ok"; for (let k = i + 2; k <= r; k++) c[k] = "src"; c[i + 1] = "piv";
  snap(7, `Bytt A[${i + 1}] og A[${r}]: pivoten ${x} står nå på sin endelige plass.`, c, {x, i});
  snap(8, `return q = ${i + 1}.`, c, {x, q: i + 1});
  return i + 1;
}

// ================= T01 =================
ny({id:"dual-sort", navn:"Dual-Sort", t:"T01", ov:"1", blokker:["DUAL-SORT"],
 om:"Tenkt sorteringsalgoritme: hver runde finner minste og største element i den usorterte midtdelen og legger dem ytterst.",
 kode:`DUAL-SORT(A, n)
1  for i = 1 to ⌊n/2⌋
2      min = max = i
3      for j = i + 1 to n − i + 1
4          if A[j] < A[min]: min = j
5          if A[j] > A[max]: max = j
6      bytt A[i] og A[min]
7      if max == i: max = min        // det største ble nettopp flyttet
8      bytt A[n − i + 1] og A[max]`,
 inn:[{k:"A", lab:"Tabell A", def:"5 9 2 7 1 8 3", tilf:() => tilf(8, 1, 30)}],
 lag({A}){
  const a = [null, ...tall(A, "A", {len: [1, 12]})], n = a.length - 1, S = [];
  let i = null, j = null, mn = null, mx = null;
  const snap = (l, note, ek = {}) => { const c = {}; if (i) for (let k = 1; k <= n; k++) if (k < i || k > n - i + 1) c[k] = "ok"; Object.assign(c, ek);
    S.push({l, note, arrs:[{n:"A", v:a.slice(1), p:{i, j, min: mn, max: mx}, c}], vars:{n, i: i ?? "–", j: j ?? "–", min: mn ?? "–", max: mx ?? "–"}}); };
  snap(0, `n = ${n}, så den ytre løkka går ⌊n/2⌋ = ${Math.floor(n / 2)} ganger.`);
  for (i = 1; i <= Math.floor(n / 2); i++){
    const hi = n - i + 1; j = null; mn = mx = null;
    snap(1, `i = ${i}: finn minste og største i A[${i}..${hi}] (${hi - i + 1} elementer).`);
    mn = mx = i; snap(2, `min = max = ${i}.`, {[i]: "hl"});
    for (j = i + 1; j <= hi; j++){
      snap(3, `j = ${j}.`, {[j]: "src"});
      if (a[j] < a[mn]){ mn = j; snap(4, `A[${j}] = ${a[j]} er ny minste: min = ${j}.`, {[j]: "hl"}); } else snap(4, `A[${j}] = ${a[j]} ≥ A[min] = ${a[mn]}.`, {[j]: "src"});
      if (a[j] > a[mx]){ mx = j; snap(5, `A[${j}] = ${a[j]} er ny største: max = ${j}.`, {[j]: "hl"}); } else snap(5, `A[${j}] = ${a[j]} ≤ A[max] = ${a[mx]}.`, {[j]: "src"});
    }
    j = null;
    [a[i], a[mn]] = [a[mn], a[i]]; snap(6, `Bytt A[${i}] og A[${mn}]: det minste står nå på plass ${i}.`, {[i]: "hl", [mn]: "src"});
    if (mx === i){ mx = mn; snap(7, `max var ${i}, men det elementet ble nettopp flyttet til plass ${mn}. max = ${mn}.`, {[mx]: "hl"}); }
    else snap(7, `max = ${mx} ≠ i: ingen justering.`);
    [a[hi], a[mx]] = [a[mx], a[hi]]; snap(8, `Bytt A[${hi}] og A[${mx}]: det største står nå på plass ${hi}.`, {[hi]: "hl", [mx]: "src"});
  }
  sjekk(a.slice(1).every((x, k, b) => !k || b[k - 1] <= x), "ikke sortert");
  S.push({l: 0, note: `Ferdig: A = ⟨${a.slice(1).join(", ")}⟩. Runde i ser på n − 2i + 2 elementer, til sammen Θ(n²).`, arrs:[{n:"A", v:a.slice(1), c:alleOk(n)}], vars:{n}});
  return S;
 }});

ny({id:"favorittplasser", navn:"Favorittplasser", t:"T01", ov:"1", blokker:["MAX-PERMUTATIONS"],
 om:"Studenten på plass i vil til plass M[i]. Finn flest mulig studenter som kan bytte samtidig slik at alle får favorittplassen (funksjonen max_permutations).",
 kode:`MAX-PERMUTATIONS(M, n)
1  inn[0..n − 1] = 0
2  for i = 0 to n − 1: inn[M[i]] = inn[M[i]] + 1
3  Q = ⟨i : inn[i] == 0⟩;  S = {0, 1, …, n − 1}
4  while Q ≠ ∅
5      i = DEQUEUE(Q);  S = S − {i}      // ingen kan ta over plass i
6      inn[M[i]] = inn[M[i]] − 1
7      if inn[M[i]] == 0: ENQUEUE(Q, M[i])
8  return {i ∈ S : M[i] ≠ i}             // det som er igjen, er sykler`,
 inn:[{k:"M", lab:"M (plass i vil til M[i], 0-indeksert)", def:"3 0 1 1 6 4 5 7", tilf:() => Array.from({length: 8}, () => R(0, 7)).join(" ")}],
 lag({M}){
  const m = tall(M, "M", {min: 0, max: 11, len: [1, 12]}), n = m.length;
  if (m.some(x => x >= n)) throw new Error(`Alle tall i M må være mellom 0 og ${n - 1}.`);
  const ids = m.map((_, i) => String(i));
  this.G = {pos: K.h.sirkel(ids), dir: true, kanter: m.map((t, i) => [String(i), String(t)]).filter(k => k[0] !== k[1])};
  const inn = Array(n).fill(""), S = new Set(m.map((_, i) => i)), Q = [], St = [];
  const snap = (l, note, ek = {}) => { const c = {}, nc = {}; m.forEach((_, i) => { c[i] = S.has(i) ? "" : "dim"; nc[i] = S.has(i) ? "" : "dim"; });
    Object.assign(c, ek.c || {}); Object.assign(nc, ek.n || {});
    St.push({l, note, graf:{n: nc, e: ek.e || {}, nl: Object.fromEntries(ids.map(i => [i, inn[i] === "" ? "" : "inn=" + inn[i]]))}, arrs:[{n:"M", v:m, b:0, c}, {n:"inn", v:inn.slice(), b:0, c: ek.ci || {}}], lister:[{n:"Q", v:Q.slice()}, {n:"S", mengde:true, v:[...S]}], vars: ek.vars || {}}); };
  inn.fill(0); snap(1, "inn[j] teller hvor mange som vil til plass j. Pilene i grafen går fra plass i til M[i].");
  m.forEach((t, i) => { inn[t]++; snap(2, `M[${i}] = ${t}, så inn[${t}] = ${inn[t]}.`, {c:{[i]: "hl"}, ci:{[t]: "hl"}, e:{[i + ">" + t]: "aktiv"}}); });
  m.forEach((_, i) => { if (inn[i] === 0) Q.push(i); });
  snap(3, Q.length ? `Ingen vil til plass ${Q.join(", ")}. De studentene kan ikke flytte (plassen ville stått tom), så de legges i Q.` : "Alle plasser er ønsket av noen. Q er tom.");
  for (;;){
    snap(4, Q.length ? "Q er ikke tom." : "Q er tom.");
    if (!Q.length) break;
    const i = Q.shift(); S.delete(i); snap(5, `i = ${i}: fjern student ${i} fra S.`, {c:{[i]: "hl"}, n:{[i]: "hl"}, vars:{i}});
    inn[m[i]]--; snap(6, `Student ${i} ville til plass ${m[i]}: inn[${m[i]}] = ${inn[m[i]]}.`, {ci:{[m[i]]: "hl"}, e:{[i + ">" + m[i]]: "forkastet"}, vars:{i}});
    if (inn[m[i]] === 0 && S.has(m[i])){ Q.push(m[i]); snap(7, `Nå vil ingen til plass ${m[i]}. ENQUEUE(Q, ${m[i]}).`, {ci:{[m[i]]: "hl"}, vars:{i}}); }
    else snap(7, `inn[${m[i]}] = ${inn[m[i]]}${inn[m[i]] ? " > 0" : ""}: ingen endring i Q.`, {vars:{i}});
  }
  const res = [...S].filter(i => m[i] !== i);
  sjekk(new Set(res.map(i => m[i])).size === res.length && res.every(i => res.includes(m[i])), "ikke en permutasjon");
  snap(8, `Det som er igjen, er sykler i grafen. Uten dem som allerede sitter riktig: {${res.join(", ")}} (${res.length} studenter). Θ(n).`, {n:Object.fromEntries(res.map(i => [i, "ok"]))});
  return St;
 }});

// ================= T02 =================
ny({id:"stakk-sortering", navn:"Sortering med stakker", t:"T02", ov:"2a", blokker:["STACK-SORT"],
 om:"Sorter tallene i S1 med bare to tall i minnet (x og toppen av S2) slik at det minste havner øverst. S3 trengs ikke i denne løsningen.",
 kode:`STACK-SORT(S1, S2, S3)
1  while not S1.empty()
2      x = S1.pop()
3      while not S2.empty() and S2.peek() > x
4          S1.push(S2.pop())
5      S2.push(x)                 // S2 er sortert med det største øverst
6  while not S2.empty()
7      S1.push(S2.pop())          // snur rekkefølgen: minste øverst i S1`,
 inn:[{k:"A", lab:"S1 fra bunn til topp", def:"4 1 3 5 2", tilf:() => unike(6, 1, 20).join(" ")}],
 lag({A}){
  const s1 = tall(A, "S1", {len: [1, 8]}), s2 = [], s3 = [], St = []; let x = null, ops = 0;
  const vis = (s, navn, hl) => ({n: navn, v: s.length ? s.slice() : [""], uten: true, c: hl && s.length ? {[s.length]: "hl"} : {}});
  const snap = (l, note, hl = {}) => St.push({l, note, arrs:[vis(s1, "S1 (bunn → topp)", hl.s1), vis(s2, "S2 (bunn → topp)", hl.s2), vis(s3, "S3 (ubrukt)")], vars:{x: x ?? "–", "operasjoner": ops}});
  snap(0, "Toppen av hver stakk er cellen lengst til høyre.");
  for (;;){
    snap(1, s1.length ? "S1 er ikke tom." : "S1 er tom.");
    if (!s1.length) break;
    x = s1.pop(); ops++; snap(2, `x = S1.pop() = ${x}.`);
    for (;;){
      const ok = s2.length && s2[s2.length - 1] > x; if (s2.length) ops++;
      snap(3, s2.length ? `S2.peek() = ${s2[s2.length - 1]} ${ok ? ">" : "≤"} x = ${x}.` : "S2 er tom.", {s2: true});
      if (!ok) break;
      s1.push(s2.pop()); ops += 2; snap(4, `Flytt ${s1[s1.length - 1]} tilbake til S1 for å gi plass til x.`, {s1: true});
    }
    s2.push(x); ops++; x = null; snap(5, `S2.push(x). S2 er sortert stigende fra bunnen.`, {s2: true});
  }
  while (s2.length){ snap(6, "S2 er ikke tom."); s1.push(s2.pop()); ops += 2; snap(7, `Flytt ${s1[s1.length - 1]} til S1.`, {s1: true}); }
  snap(6, "S2 er tom.");
  sjekk(s1.every((v, k) => !k || s1[k - 1] >= v), "feil rekkefølge");
  snap(0, `Ferdig: minste tall (${s1[s1.length - 1]}) ligger øverst i S1. ${ops} push/pop/peek. Verste tilfelle Θ(n²) (som Insertion-Sort).`);
  return St;
 }});

// ================= T03 =================
ny({id:"quicksort", navn:"Quicksort", t:"T03", ov:"3", blokker:["QUICKSORT", "PARTITION"],
 om:"Hele Quicksort med PARTITION fra teorien. Grønne celler står på endelig plass.",
 kode:`QUICKSORT(A, p, r)
1  if p < r
2      q = PARTITION(A, p, r)      // A[q] står på endelig plass
3      QUICKSORT(A, p, q − 1)
4      QUICKSORT(A, q + 1, r)`,
 inn:[{k:"A", lab:"Tabell A", def:"2 8 7 1 3 5 6 4", tilf:() => tilf(8, 1, 20)}],
 lag({A}){
  const a = [null, ...tall(A, "A", {len: [1, 10]})], n = a.length - 1, St = [], stack = [], ferdig = new Set();
  const snap = (b, l, note, p, r, c = {}, vars = {}) => { const cc = {}; for (let k = 1; k <= n; k++){ if (ferdig.has(k)) cc[k] = "ok"; else if (k < p || k > r) cc[k] = "dim"; }
    Object.assign(cc, c); St.push({b, l, note, stack: stack.slice(), arrs:[{n:"A", v:a.slice(1), p:{p: p <= n ? p : null, r: r >= 1 ? r : null}, c: cc}], vars:{p, r, ...vars}}); };
  const qs = (p, r) => {
    stack.push(`QUICKSORT(A, ${p}, ${r})`);
    if (p < r){
      snap("QUICKSORT", 1, `p = ${p} < r = ${r}: del opp.`, p, r);
      snap("QUICKSORT", 2, `Kall PARTITION(A, ${p}, ${r}) med pivot A[${r}] = ${a[r]}.`, p, r, {[r]: "piv"});
      stack.push(`PARTITION(A, ${p}, ${r})`);
      const q = partisjon(a, p, r, (l, note, c, v) => snap("PARTITION", l, note, p, r, c, v));
      stack.pop(); ferdig.add(q);
      snap("QUICKSORT", 2, `q = ${q}: A[${q}] = ${a[q]} står på endelig plass.`, p, r, {}, {q});
      snap("QUICKSORT", 3, `Sorter venstre del A[${p}..${q - 1}].`, p, r, {}, {q}); qs(p, q - 1);
      snap("QUICKSORT", 4, `Sorter høyre del A[${q + 1}..${r}].`, p, r, {}, {q}); qs(q + 1, r);
    } else { if (p === r) ferdig.add(p); snap("QUICKSORT", 1, p === r ? `p = r = ${p}: ett element, ferdig.` : `p = ${p} > r = ${r}: tom del, ferdig.`, p, r); }
    stack.pop();
  };
  qs(1, n);
  sjekk(a.slice(1).every((x, k, b) => !k || b[k - 1] <= x), "ikke sortert");
  snap("QUICKSORT", 0, `Ferdig: A = ⟨${a.slice(1).join(", ")}⟩. Verste tilfelle Θ(n²) (for eksempel sortert input), forventet Θ(n lg n) med tilfeldig pivot (Randomized-Quicksort).`, 1, n);
  return St;
 }});

ny({id:"unimodal-maks", navn:"Største verdi i unimodal tabell", t:"T03", ov:"3", blokker:["FIND-MAXIMUM"],
 om:"Tabellen er en rotasjon av en strengt stigende og så strengt synkende følge. Binærsøk finner toppen i Θ(lg n) uten å lese hele tabellen (find_maximum).",
 kode:`FIND-MAXIMUM(x)                    // indekser 0..n − 1
1  if n == 0: return NIL
2  stiger(i) = x[i] < x[(i + 1) mod n]  // sett tabellen som en ring
3  if stiger(0): P(i) = stiger(i) and x[i] ≥ x[0]
4  else P(i) = stiger(i) or x[i] ≤ x[0]
5  lo = 0;  hi = n − 1                 // P er sann for 0..t og usann etter t
6  while lo < hi
7      mid = ⌈(lo + hi)/2⌉
8      if P(mid): lo = mid
9      else hi = mid − 1
10 return x[(lo + 1) mod n]            // toppen kommer rett etter t`,
 inn:[{k:"x", lab:"Unimodal tabell x", def:"8 6 3 1 5 9 12 10", tilf:() => {
   const n = R(6, 11), v = unike(n, 1, 40).sort((a, b) => a - b), top = v.pop(), L = [], Rr = [];
   v.forEach(t => (Math.random() < .5 ? L : Rr).push(t)); const arr = [...L, top, ...Rr.reverse()], s = R(0, n - 1); return [...arr.slice(s), ...arr.slice(0, s)].join(" "); }}],
 lag({x}){
  const a = tall(x, "x", {min: -999, max: 999, len: [1, 14]}), n = a.length, St = [];
  if (new Set(a).size !== n) throw new Error("Verdiene må være forskjellige (strengt stigende/synkende).");
  const st = i => a[i] < a[(i + 1) % n];
  let skift = 0; for (let i = 0; i < n; i++) if (n > 1 && st(i) !== st((i + n - 1) % n)) skift++;
  if (skift > 2) throw new Error("Tabellen er ikke unimodal: den stiger og synker flere ganger.");
  const A0 = st(0), P = i => A0 ? st(i) && a[i] >= a[0] : st(i) || a[i] <= a[0];
  let lo = 0, hi = n - 1, mid = null, les = 0;
  const snap = (l, note, ek = {}) => { const c = {}; for (let k = 0; k < n; k++) if (k < lo || k > hi) c[k] = "dim"; Object.assign(c, ek);
    St.push({l, note, arrs:[{n:"x", v:a, b:0, p:{lo, mid, hi}, c}], vars:{n, lo, hi, mid: mid ?? "–", "stiger(0)": A0 ? "ja" : "nei", "tabelloppslag": les}}); };
  snap(1, `n = ${n}.`);
  snap(2, "stiger(i) sier om tabellen går oppover fra i til neste (siste element sammenlignes med det første).");
  les += 2;
  if (A0) snap(3, `x[0] = ${a[0]} < x[1] = ${a[1 % n]}: vi starter i en stigende del. P(i) er sann så lenge vi fortsatt stiger og ikke har gått under x[0].`, {0: "src"});
  else snap(4, `x[0] = ${a[0]} > x[1 mod n] = ${a[1 % n]}: vi starter i en synkende del. P(i) er sann til vi har passert toppen.`, {0: "src"});
  snap(5, `lo = 0, hi = ${n - 1}. Vi leter etter den siste t der P(t) er sann.`);
  while (lo < hi){
    snap(6, `lo = ${lo} < hi = ${hi}.`);
    mid = Math.ceil((lo + hi) / 2); les += 2; const p = P(mid);
    snap(7, `mid = ⌈(${lo} + ${hi})/2⌉ = ${mid}. x[mid] = ${a[mid]}, neste = ${a[(mid + 1) % n]}: ${st(mid) ? "stiger" : "synker"}.`, {[mid]: "hl", [(mid + 1) % n]: "src"});
    if (p){ lo = mid; snap(8, `P(${mid}) er sann: toppen ligger etter ${mid}. lo = ${mid}.`, {[mid]: "hl"}); }
    else { snap(8, `P(${mid}) er usann.`, {[mid]: "hl"}); hi = mid - 1; snap(9, `Toppen ligger før eller på ${mid}: hi = ${hi}.`); }
  }
  mid = null; const t = (lo + 1) % n;
  sjekk(a[t] === Math.max(...a), "feil maksimum");
  snap(10, `lo = hi = ${lo}. Toppen er x[${t}] = ${a[t]}. Omtrent 2 lg n oppslag (${les} her), Θ(lg n).`, {[t]: "ok"});
  return St;
 }});

ny({id:"storste-prisme", navn:"Største prisme", t:"T03", ov:"3", blokker:["LARGEST-CUBOID"],
 om:"Dybdene i et n × n-basseng. Finn den største kassen (rektangulært prisme langs flisene) som ligger helt under vann. Enkel O(n⁴)-løsning (largest_cuboid).",
 kode:`LARGEST-CUBOID(x)                  // n × n dybder
1  best = 0
2  for i = 1 to n                     // øverste rad
3      lav[1..n] = ∞
4      for k = i to n                 // nederste rad
5          for j = 1 to n: lav[j] = min(lav[j], x[k][j])
6          for a = 1 to n             // venstre kolonne
7              h = ∞
8              for b = a to n         // høyre kolonne
9                  h = min(h, lav[b])
10                 best = max(best, (k − i + 1) · (b − a + 1) · h)
11 return best`,
 inn:[{k:"x", lab:"Dybder (rader skilt med /)", def:"2 3 1 / 3 3 2 / 1 2 4", tilf:() => tilfRutenett(3, 3, 1, 5)}],
 lag({x}){
  const g = rutenett(x, "x", 4), n = g.length; if (g[0].length !== n) throw new Error("Bassenget må være kvadratisk (n × n).");
  const St = [], H = Array.from({length: n}, (_, i) => i + 1); let best = 0, lav = Array(n).fill(""), bestTxt = "";
  const snap = (l, note, ram = null, ek = {}) => { const c = {}; if (ram) for (let r = ram[0]; r <= ram[1]; r++) for (let q = ram[2]; q <= ram[3]; q++) c[r + "," + q] = "src"; Object.assign(c, ek.c || {});
    St.push({l, note, tabs:[{n:"Dybder x", hj:"", rh:H, ch:H, v:g, c}], arrs:[{n:"lav (minste dybde per kolonne i radene i..k)", v:lav.slice(), c: ek.cl || {}}], vars:{best, ...(ek.vars || {})}}); };
  snap(1, "best = 0.");
  for (let i = 0; i < n; i++){
    snap(2, `Øverste rad i = ${i + 1}.`, [i, n - 1, 0, n - 1], {vars:{i: i + 1}});
    lav = Array(n).fill(Infinity); snap(3, "lav = ∞.", [i, n - 1, 0, n - 1], {vars:{i: i + 1}});
    for (let k = i; k < n; k++){
      snap(4, `Nederste rad k = ${k + 1}.`, [i, k, 0, n - 1], {vars:{i: i + 1, k: k + 1}});
      for (let j = 0; j < n; j++) lav[j] = Math.min(lav[j], g[k][j]);
      snap(5, `Nederste rad k = ${k + 1}: lav[j] = minste dybde i kolonne j for radene ${i + 1}..${k + 1}.`, [i, k, 0, n - 1], {vars:{i: i + 1, k: k + 1}});
      for (let a = 0; a < n; a++){
        snap(6, `Venstre kolonne a = ${a + 1}.`, [i, k, a, n - 1], {vars:{i: i + 1, k: k + 1, a: a + 1}});
        let h = Infinity; snap(7, "h = ∞.", [i, k, a, n - 1], {vars:{i: i + 1, k: k + 1, a: a + 1}});
        for (let b = a; b < n; b++){
          if (b === a) snap(8, `b går fra ${a + 1} til ${n}, og h holdes lik minste lav i kolonnene a..b.`, [i, k, a, b], {vars:{i: i + 1, k: k + 1, a: a + 1}});
          snap(9, `h = min(h, lav[${b + 1}]) = ${Math.min(h, lav[b])}.`, [i, k, a, b], {cl:{[b + 1]: "hl"}, vars:{i: i + 1, k: k + 1, a: a + 1, b: b + 1}});
          h = Math.min(h, lav[b]); const v = (k - i + 1) * (b - a + 1) * h, bedre = v > best;
          if (bedre){ best = v; bestTxt = `rad ${i + 1}–${k + 1}, kolonne ${a + 1}–${b + 1}, høyde ${h}`; }
          const cl = {}; for (let q = a; q <= b; q++) cl[q + 1] = "src";
          snap(10, `Kolonne ${a + 1}..${b + 1}: h = ${h}, volum ${k - i + 1} · ${b - a + 1} · ${h} = ${v}${bedre ? ". Ny beste!" : "."}`, [i, k, a, b], {cl, vars:{i: i + 1, k: k + 1, a: a + 1, b: b + 1, h}});
        }
      }
    }
  }
  snap(11, `return ${best} (${bestTxt}). Fire løkker gir O(n⁴). Med en stakk (største rektangel i histogram) går det i O(n³).`);
  return St;
 }});

// ================= T04 =================
ny({id:"bucket-sort", navn:"Bucket-Sort", t:"T04", ov:"4", blokker:["BUCKET-SORT"],
 om:"Tall i [0, 1) fordeles i n bøtter etter ⌊n · A[i]⌋, hver bøtte sorteres med Insertion-Sort, og bøttene slås sammen. Forventet Θ(n) når tallene er uniformt fordelt.",
 kode:`BUCKET-SORT(A, n)                  // 0 ≤ A[i] < 1
1  la B[0..n − 1] være en ny tabell
2  for i = 0 to n − 1
3      B[i] = tom liste
4  for i = 1 to n
5      sett inn A[i] i listen B[⌊n · A[i]⌋]
6  for i = 0 to n − 1
7      sorter B[i] med Insertion-Sort
8  slå sammen B[0], B[1], …, B[n − 1] i rekkefølge
9  return den sammenslåtte listen`,
 inn:[{k:"A", lab:"Tall i [0, 1)", def:".78 .17 .39 .26 .72 .94 .21 .12 .23 .68", tilf:() => Array.from({length: 10}, () => "." + String(R(0, 99)).padStart(2, "0")).join(" ")}],
 lag({A}){
  const a = String(A).trim().split(/[\s,;]+/).filter(Boolean).map(Number);
  if (!a.length || a.length > 12 || a.some(x => !(x >= 0 && x < 1))) throw new Error("Skriv 1–12 tall i [0, 1), for eksempel .42.");
  const n = a.length, B = [], St = [], f = x => x.toFixed(2).replace(/^0/, "");
  const snap = (l, note, ek = {}) => St.push({l, note, arrs:[{n:"A", v:a.map(f), c: ek.ca || {}}], kjeder: B.length ? {n:`Bøtter B[0..${n - 1}]`, rader:B.map((v, i) => ({lab:`B[${i}]`, v:v.map(f), c: i === ek.b ? "hl" : "", hl: i === ek.b ? ek.hl : null}))} : null, lister: ek.ut ? [{n:"Resultat", v: ek.ut}] : [], vars:{n, ...(ek.vars || {})}});
  snap(1, `Lag B med n = ${n} bøtter, én per element.`);
  snap(2, "i går fra 0 til n − 1.");
  for (let i = 0; i < n; i++) B.push([]);
  snap(3, "Alle bøttene er tomme lister.");
  a.forEach((x, i) => { snap(4, `i = ${i + 1}.`, {ca:{[i + 1]: "hl"}, vars:{i: i + 1}}); const b = Math.floor(n * x); B[b].push(x); snap(5, `A[${i + 1}] = ${f(x)}: ⌊${n} · ${f(x)}⌋ = ${b}, så den havner i B[${b}].`, {ca:{[i + 1]: "hl"}, b, hl: B[b].length - 1, vars:{i: i + 1}}); });
  for (let i = 0; i < n; i++){
    snap(6, `i = ${i}.`, {b: i, vars:{i}});
    if (B[i].length > 1){ B[i].sort((x, y) => x - y); snap(7, `B[${i}] sorteres: ⟨${B[i].map(f).join(", ")}⟩.`, {b: i, vars:{i}}); }
    else snap(7, `B[${i}] har ${B[i].length} element${B[i].length === 1 ? "" : "er"}: allerede sortert.`, {b: i, vars:{i}});
  }
  const ut = B.flat(); sjekk(ut.every((x, k) => !k || ut[k - 1] <= x), "ikke sortert");
  snap(8, `Slå sammen bøttene: ⟨${ut.map(f).join(", ")}⟩.`, {ut: ut.map(f)});
  snap(9, `return listen. Med et fast antall bøtter (for eksempel 512) blir det i stedet Θ(n²) i snitt.`, {ut: ut.map(f)});
  return St;
 }});

ny({id:"k-largest", navn:"K-Largest med Randomized-Select", t:"T04", ov:"4", blokker:["K-LARGEST", "RANDOMIZED-SELECT"],
 om:"Finn de k største tallene i forventet Θ(n): velg det (n − k + 1)-te minste med Randomized-Select. Etter det ligger de k største bakerst (k_largest).",
 kode:`K-LARGEST(A, n, k)
1  if k == 0: return ⟨⟩
2  RANDOMIZED-SELECT(A, 1, n, n − k + 1)   // finner (n − k + 1)-te minste
3  return A[n − k + 1 .. n]                 // alle der er ≥ det valgte

RANDOMIZED-SELECT(A, p, r, i)              // «Rand-Sel» på lysarkene
1  if p == r
2      return A[p]
3  q = RANDOMIZED-PARTITION(A, p, r)        // tilfeldig pivot
4  k = q − p + 1                            // pivotens rang i A[p..r]
5  if i == k
6      return A[q]
7  elseif i < k
8      return RANDOMIZED-SELECT(A, p, q − 1, i)
9  else return RANDOMIZED-SELECT(A, q + 1, r, i − k)`,
 inn:[{k:"A", lab:"Poengsummer A", def:"12 3 17 8 25 1 9 14 6 20", tilf:() => unike(10, 1, 40).join(" ")}, {k:"k", lab:"k", def:"3", tilf:() => String(R(1, 5))}, {k:"seed", lab:"Frø for tilfeldig pivot", def:"7", tilf:() => String(R(1, 999))}],
 lag({A, k, seed}){
  const a = [null, ...tall(A, "A", {len: [1, 12]})], n = a.length - 1, kk = tall(k, "k", {min: 0, max: n, len: [1, 1]})[0], rand = rng(tall(seed, "Frø", {min: 0, max: 99999, len: [1, 1]})[0]);
  const St = [], stack = [], sortert = a.slice(1).sort((x, y) => x - y);
  const snap = (b, l, note, p, r, c = {}, vars = {}) => { const cc = {}; for (let t = 1; t <= n; t++) if (t < p || t > r) cc[t] = "dim"; Object.assign(cc, c);
    St.push({b, l, note, stack: stack.slice(), arrs:[{n:"A", v:a.slice(1), p:{p: p <= n ? p : null, r: r >= 1 ? r : null}, c: cc}], vars:{n, k: kk, ...vars}}); };
  stack.push(`K-LARGEST(A, ${n}, ${kk})`);
  if (kk === 0){ snap("K-LARGEST", 1, "k = 0: returner tom liste.", 1, n); return St; }
  snap("K-LARGEST", 1, `k = ${kk} > 0.`, 1, n);
  const i0 = n - kk + 1; snap("K-LARGEST", 2, `Finn det ${i0}. minste elementet.`, 1, n);
  const sel = (p, r, i) => {
    stack.push(`RANDOMIZED-SELECT(A, ${p}, ${r}, ${i})`);
    if (p === r){ snap("RANDOMIZED-SELECT", 1, `p = r = ${p}.`, p, r, {[p]: "ok"}, {i}); snap("RANDOMIZED-SELECT", 2, `return A[${p}] = ${a[p]}.`, p, r, {[p]: "ok"}, {i}); stack.pop(); return p; }
    snap("RANDOMIZED-SELECT", 1, `p = ${p} ≠ r = ${r}.`, p, r, {}, {i});
    const z = p + Math.floor(rand() * (r - p + 1)), x = a[z]; [a[z], a[r]] = [a[r], a[z]];
    let q = p - 1; for (let j = p; j < r; j++) if (a[j] <= x){ q++; [a[q], a[j]] = [a[j], a[q]]; } q++; [a[q], a[r]] = [a[r], a[q]];
    const c = {}; for (let t = p; t < q; t++) c[t] = "src"; c[q] = "piv";
    snap("RANDOMIZED-SELECT", 3, `Tilfeldig pivot ${x} (fra plass ${z}). Etter partisjonering står den på plass q = ${q}: mindre til venstre, større til høyre.`, p, r, c, {i, q});
    const rk = q - p + 1; snap("RANDOMIZED-SELECT", 4, `k = ${q} − ${p} + 1 = ${rk}: pivoten er nummer ${rk} i A[${p}..${r}].`, p, r, c, {i, q, "rang": rk});
    let res;
    if (i === rk){ snap("RANDOMIZED-SELECT", 5, `i = k = ${i}.`, p, r, {[q]: "ok"}, {i, q}); snap("RANDOMIZED-SELECT", 6, "Pivoten er svaret.", p, r, {[q]: "ok"}, {i, q}); res = q; }
    else if (i < rk){ snap("RANDOMIZED-SELECT", 5, `i = ${i} ≠ k = ${rk}.`, p, r, c, {i, q}); snap("RANDOMIZED-SELECT", 7, `i < k.`, p, r, c, {i, q}); snap("RANDOMIZED-SELECT", 8, "Let til venstre for pivoten.", p, r, c, {i, q}); res = sel(p, q - 1, i); }
    else { snap("RANDOMIZED-SELECT", 5, `i = ${i} ≠ k = ${rk}.`, p, r, c, {i, q}); snap("RANDOMIZED-SELECT", 7, `i > k.`, p, r, c, {i, q}); snap("RANDOMIZED-SELECT", 9, `Let til høyre, etter element nr. ${i - rk} der.`, p, r, c, {i, q}); res = sel(q + 1, r, i - rk); }
    stack.pop(); return res;
  };
  const pos = sel(1, n, i0);
  sjekk(pos === i0 && a[pos] === sortert[i0 - 1], "feil i Select");
  const c = {}; for (let t = i0; t <= n; t++) c[t] = "ok";
  const ut = a.slice(i0); sjekk(ut.slice().sort((x, y) => x - y).join() === sortert.slice(i0 - 1).join(), "feil resultat");
  snap("K-LARGEST", 3, `De ${kk} største står nå bakerst: ⟨${ut.join(", ")}⟩ (usortert). Forventet Θ(n), verste tilfelle Θ(n²). SELECT (median av medianer) gir Θ(n) også i verste tilfelle.`, 1, n, c);
  return St;
 }});

ny({id:"counting-sort-uten-k", navn:"Counting-Sort uten k", t:"T04", ov:"4", blokker:["COUNTING-SORT-UTEN-K"],
 om:"Samme som Counting-Sort, men k er ukjent. Én ekstra gjennomgang finner største verdi først, så kjøretiden er fortsatt Θ(n + k).",
 kode:`COUNTING-SORT-UTEN-K(A, n)
1  k = 0
2  for j = 1 to n: k = max(k, A[j])        // Θ(n) ekstra
3  la C[0..k] være 0 og B[1..n] ny
4  for j = 1 to n: C[A[j]] = C[A[j]] + 1
5  for i = 1 to k: C[i] = C[i] + C[i − 1]
6  for j = n downto 1
7      B[C[A[j]]] = A[j]
8      C[A[j]] = C[A[j]] − 1
9  return B`,
 inn:[{k:"A", lab:"Karakterer (heltall ≥ 0)", def:"4 1 3 4 0 2 1", tilf:() => tilf(8, 0, 6)}],
 lag({A}){
  const a = [null, ...tall(A, "A", {min: 0, max: 15, len: [1, 12]})], n = a.length - 1, St = []; let k = 0, C = [], B = Array(n).fill("");
  const snap = (l, note, cA = {}, cC = {}, cB = {}, v = {}) => St.push({l, note, arrs:[{n:"A", v:a.slice(1), c:cA}, ...(C.length ? [{n:"C", v:C.slice(), b:0, c:cC}] : []), {n:"B", v:B.slice(), c:cB}], vars:{n, k, ...v}});
  snap(1, "k = 0.");
  for (let j = 1; j <= n; j++){ const g = k; k = Math.max(k, a[j]); snap(2, `A[${j}] = ${a[j]}${a[j] > g ? `: ny største, k = ${k}` : ""}.`, {[j]: "hl"}, {}, {}, {j}); }
  C = Array(k + 1).fill(0); snap(3, `C[0..${k}] = 0.`);
  for (let j = 1; j <= n; j++){ C[a[j]]++; snap(4, `C[${a[j]}] = ${C[a[j]]}.`, {[j]: "hl"}, {[a[j]]: "hl"}, {}, {j}); }
  for (let i = 1; i <= k; i++){ C[i] += C[i - 1]; snap(5, `C[${i}] = ${C[i]}: så mange er ≤ ${i}.`, {}, {[i]: "hl", [i - 1]: "src"}, {}, {i}); }
  for (let j = n; j >= 1; j--){
    snap(6, `j = ${j}.`, {[j]: "hl"}, {}, {}, {j});
    const p = C[a[j]]; B[p - 1] = a[j]; snap(7, `B[C[${a[j]}]] = B[${p}] = ${a[j]}.`, {[j]: "hl"}, {[a[j]]: "src"}, {[p]: "hl"}, {j});
    C[a[j]]--; snap(8, `C[${a[j]}] = ${C[a[j]]}.`, {[j]: "ok"}, {[a[j]]: "hl"}, {}, {j});
  }
  snap(9, `return B. Θ(n + k), og k < 2048 er en konstant øvre grense.`, {}, {}, alleOk(n));
  return St;
 }});

ny({id:"flexradix", navn:"Radix-Sort for strenger med ulik lengde", t:"T04", ov:"4", blokker:["FLEXRADIX"],
 om:"Leksikografisk sortering av strenger (a–z) i lineær tid i den totale lengden: sorter etter lengde først, og ta bare med strengene som er lange nok på hver posisjon (flexradix).",
 kode:`FLEXRADIX(A, n, d)                      // d = lengste streng
1  sorter A stabilt etter lengde (Counting-Sort på |s|)
2  B = ⟨⟩                                  // strengene som er med så langt
3  for pos = d downto 1
4      flytt strengene med lengde pos fra slutten av A til starten av B
5      sorter B stabilt på tegnet på plass pos (Counting-Sort, 26 verdier)
6  return B`,
 inn:[{k:"A", lab:"Navn (små bokstaver)", def:"bab ab b abb a ba aab", tilf:() => Array.from({length: 7}, () => Array.from({length: R(1, 4)}, () => "abc"[R(0, 2)]).join("")).join(" ")}],
 lag({A}){
  const a = String(A).trim().split(/\s+/).filter(Boolean); if (!a.length || a.length > 12 || a.some(s => !/^[a-z]{1,8}$/.test(s))) throw new Error("Skriv 1–12 ord med a–z (høyst 8 tegn).");
  const d = Math.max(...a.map(s => s.length)), St = []; let rest = a.slice(), B = [];
  const vis = (s, pos) => pos && s.length >= pos ? s.slice(0, pos - 1) + "[" + s[pos - 1] + "]" + s.slice(pos) : s;
  const snap = (l, note, pos = null) => St.push({l, note, lister:[{n:"A", v:rest.map(s => ({t: s, c: pos && s.length === pos ? "hl" : ""}))}, {n:"B", v:B.map(s => ({t: vis(s, pos), c: ""}))}], vars:{n: a.length, d, pos: pos ?? "–"}});
  snap(0, `d = ${d}.`);
  rest.sort((x, y) => x.length - y.length); snap(1, "A sortert stabilt etter lengde.");
  snap(2, "B er tom.");
  for (let pos = d; pos >= 1; pos--){
    snap(3, `pos = ${pos}.`, pos);
    const ny = []; while (rest.length && rest[rest.length - 1].length === pos) ny.unshift(rest.pop());
    B = [...ny, ...B]; snap(4, ny.length ? `${ny.join(", ")} har lengde ${pos} og legges først i B (de har ingen flere tegn, så de skal før lengre strenger med samme start).` : `Ingen strenger har lengde ${pos}.`, pos);
    B = B.map((s, i) => [s, i]).sort((x, y) => x[0].charCodeAt(pos - 1) - y[0].charCodeAt(pos - 1) || x[1] - y[1]).map(x => x[0]);
    snap(5, `B sortert stabilt på tegn nr. ${pos} (i klammer).`, pos);
  }
  sjekk(B.join() === a.slice().sort().join(), "feil rekkefølge");
  snap(6, `Ferdig: ⟨${B.join(", ")}⟩. Hver streng er med i så mange runder som den er lang, så det blir lineært i total lengde (pluss 26 per runde).`);
  return St;
 }});

// ================= T05 =================
ny({id:"heapsort", navn:"Heapsort", t:"T05", ov:"5", blokker:["HEAPSORT", "MAX-HEAPIFY"],
 om:"Bygg en max-haug, bytt roten med siste element, krymp haugen og reparer med Max-Heapify. Grønne celler er ferdig sortert.",
 kode:`HEAPSORT(A, n)
1  BUILD-MAX-HEAP(A, n)
2  for i = n downto 2
3      bytt A[1] og A[i]              // største til sin endelige plass
4      A.heap-size = A.heap-size − 1
5      MAX-HEAPIFY(A, 1)`,
 inn:[{k:"A", lab:"Tabell A", def:"4 1 3 2 16 9 10 14 8 7", tilf:() => unike(9, 1, 50).join(" ")}],
 lag({A}){
  const a = tall(A, "A", {len: [1, 12]}), n = a.length, St = [], stack = []; let hs = n;
  const snap = (b, l, note, c = {}, vars = {}) => { const cc = {}; for (let t = hs + 1; t <= n; t++) cc[t] = "ok"; Object.assign(cc, c);
    St.push({b, l, note, stack: stack.slice(), tre: heapTre(a, hs, cc), arrs:[{n:"A", v:a.slice(), c: cc}], vars:{"heap-size": hs, ...vars}}); };
  stack.push(`HEAPSORT(A, ${n})`);
  for (let i = Math.floor(n / 2); i >= 1; i--) heapify(a, n, i, [], [], () => {});
  snap("HEAPSORT", 1, `BUILD-MAX-HEAP gjør A til en max-haug (se egen visualisering). Største element ${a[0]} er i roten.`, {1: "hl"});
  for (let i = n; i >= 2; i--){
    snap("HEAPSORT", 2, `i = ${i}.`, {}, {i});
    [a[0], a[i - 1]] = [a[i - 1], a[0]]; snap("HEAPSORT", 3, `Bytt A[1] og A[${i}]: ${a[i - 1]} står nå på endelig plass.`, {1: "src", [i]: "hl"}, {i});
    hs--; snap("HEAPSORT", 4, `heap-size = ${hs}.`, {[i]: "ok"}, {i});
    snap("HEAPSORT", 5, `MAX-HEAPIFY(A, 1) for å reparere roten (${a[0]}).`, {1: "hl"}, {i});
    heapify(a, hs, 1, St, stack, (b, l, note, c, v) => snap(b, l, note, c, {i, ...v}));
  }
  hs = 0; sjekk(a.every((x, k) => !k || a[k - 1] <= x), "ikke sortert");
  snap("HEAPSORT", 0, `Ferdig: A = ⟨${a.join(", ")}⟩. Θ(n lg n) i verste tilfelle, på stedet, men ikke stabil.`);
  return St;
 }});

ny({id:"prioritetsko", navn:"Prioritetskø (max-haug)", t:"T05", ov:"5", blokker:["MAX-HEAP-INSERT", "MAX-HEAP-EXTRACT-MAX", "MAX-HEAP-MAXIMUM", "MAX-HEAP-INCREASE-KEY", "MAX-HEAPIFY"],
 om:"Operasjoner på en max-prioritetskø lagret som binærhaug. Elementene er objekter x med nøkkel x.key; her vises bare nøklene. Alle operasjonene tar O(lg n).",
 kode:`MAX-HEAP-MAXIMUM(A)
1  if A.heap-size < 1
2      error "underflyt"
3  return A[1]

MAX-HEAP-EXTRACT-MAX(A)
1  max = MAX-HEAP-MAXIMUM(A)
2  A[1] = A[A.heap-size]
3  A.heap-size = A.heap-size − 1
4  MAX-HEAPIFY(A, 1)
5  return max

MAX-HEAP-INCREASE-KEY(A, x, k)
1  if k < x.key
2      error "ny nøkkel er mindre"
3  x.key = k
4  finn indeksen i der x ligger i A
5  while i > 1 and A[PARENT(i)].key < A[i].key
6      bytt A[i] og A[PARENT(i)]
7      i = PARENT(i)                   // PARENT(i) = ⌊i/2⌋

MAX-HEAP-INSERT(A, x, n)               // n = plass i tabellen
1  if A.heap-size == n
2      error "overflyt"
3  A.heap-size = A.heap-size + 1
4  k = x.key
5  x.key = −∞
6  A[A.heap-size] = x
7  MAX-HEAP-INCREASE-KEY(A, x, k)`,
 inn:[{k:"A", lab:"Startverdier (bygges til max-haug)", def:"16 14 10 8 7 9 3", tilf:() => unike(6, 1, 40).join(" ")},
      {k:"ops", lab:"Operasjoner (tall = sett inn, - = ta ut maks, i>v = øk nøkkelen til A[i] til v)", def:"15 - 5>20 -", tilf:() => `${R(1, 50)} - ${R(2, 6)}>${R(30, 60)} ${R(1, 50)} -`}],
 lag({A, ops}){
  const a = tall(A, "A", {len: [0, 10]}), N = 15; let hs = a.length; const St = [], stack = [];
  for (let i = Math.floor(hs / 2); i >= 1; i--) heapify(a, hs, i, [], [], () => {});
  const op = String(ops).trim().split(/\s+/).filter(Boolean); if (op.length > 8) throw new Error("Høyst 8 operasjoner.");
  const ut = [];
  const snap = (b, l, note, c = {}, vars = {}) => St.push({b, l, note, stack: stack.slice(), tre: heapTre(a, hs, c), arrs:[{n:"A", v: hs ? a.slice(0, hs) : [""], c}], lister:[{n:"Tatt ut", v: ut.slice()}], vars:{"heap-size": hs, n: N, ...vars}});
  const B = "MAX-HEAP-INCREASE-KEY";
  const inc = (i, key) => {
    stack.push(`MAX-HEAP-INCREASE-KEY(A, x, ${key})`);
    if (key < a[i - 1]){ snap(B, 1, `${key} < x.key = ${a[i - 1]}.`, {[i]: "piv"}); snap(B, 2, "Feil: ny nøkkel er mindre.", {[i]: "piv"}); stack.pop(); throw new Error(`Ny nøkkel ${key} er mindre enn A[${i}] = ${a[i - 1]}.`); }
    snap(B, 1, `${key} ≥ x.key = ${fmt(a[i - 1])}: OK.`, {[i]: "hl"});
    a[i - 1] = key; snap(B, 3, `x.key = ${key}.`, {[i]: "hl"});
    snap(B, 4, `x ligger på plass i = ${i}.`, {[i]: "hl"}, {i});
    for (;;){
      const p = Math.floor(i / 2), ok = i > 1 && a[p - 1] < a[i - 1];
      snap(B, 5, i > 1 ? `Forelder A[${p}] = ${a[p - 1]} ${ok ? "<" : "≥"} A[${i}] = ${a[i - 1]}.` : "i = 1: vi er i roten.", i > 1 ? {[i]: "hl", [p]: "src"} : {1: "hl"}, {i});
      if (!ok) break;
      [a[i - 1], a[p - 1]] = [a[p - 1], a[i - 1]]; snap(B, 6, `Bytt A[${i}] og A[${p}]: nøkkelen flyter opp.`, {[p]: "hl", [i]: "src"}, {i});
      i = p; snap(B, 7, `i = ${i}.`, {[i]: "hl"}, {i});
    }
    stack.pop();
  };
  snap("MAX-HEAP-INSERT", 0, `Startverdiene er bygget til en max-haug: ⟨${a.slice(0, hs).join(", ")}⟩.`);
  for (const o of op){
    if (o === "-"){
      stack.push("MAX-HEAP-EXTRACT-MAX(A)");
      snap("MAX-HEAP-EXTRACT-MAX", 1, "max = MAX-HEAP-MAXIMUM(A).");
      stack.push("MAX-HEAP-MAXIMUM(A)");
      if (hs < 1){ snap("MAX-HEAP-MAXIMUM", 1, "heap-size = 0."); snap("MAX-HEAP-MAXIMUM", 2, "Haugen er tom: underflyt."); throw new Error("MAX-HEAP-EXTRACT-MAX på tom haug."); }
      snap("MAX-HEAP-MAXIMUM", 1, `heap-size = ${hs} ≥ 1.`);
      const mx = a[0]; snap("MAX-HEAP-MAXIMUM", 3, `return A[1] = ${mx}.`, {1: "hl"}); stack.pop();
      snap("MAX-HEAP-EXTRACT-MAX", 1, `max = ${mx}.`, {1: "hl"}, {max: mx});
      a[0] = a[hs - 1]; snap("MAX-HEAP-EXTRACT-MAX", 2, hs > 1 ? `Siste element ${a[0]} flyttes til roten.` : "A[1] = A[1].", {1: "src"}, {max: mx});
      hs--; snap("MAX-HEAP-EXTRACT-MAX", 3, `heap-size = ${hs}.`, hs ? {1: "src"} : {}, {max: mx});
      snap("MAX-HEAP-EXTRACT-MAX", 4, hs ? "MAX-HEAPIFY(A, 1)." : "Haugen er tom, MAX-HEAPIFY gjør ingenting.", hs ? {1: "hl"} : {}, {max: mx});
      if (hs) heapify(a, hs, 1, St, stack, (b, l, note, c, v) => snap(b, l, note, c, v));
      ut.push(mx); snap("MAX-HEAP-EXTRACT-MAX", 5, `return ${mx}.`); stack.pop();
    } else if (/^\d+>\d+$/.test(o)){
      const [i, v] = o.split(">").map(Number); if (i < 1 || i > hs) throw new Error(`i = ${i} er utenfor haugen (1..${hs}).`);
      inc(i, v);
    } else {
      const v = Number(o); if (!Number.isInteger(v)) throw new Error(`Ukjent operasjon «${o}».`);
      stack.push(`MAX-HEAP-INSERT(A, x, ${N})`);
      if (hs >= N){ snap("MAX-HEAP-INSERT", 1, `heap-size = n = ${N}.`); snap("MAX-HEAP-INSERT", 2, "Overflyt."); throw new Error(`Haugen er full (${N} elementer).`); }
      snap("MAX-HEAP-INSERT", 1, `heap-size = ${hs} < n: plass.`, {}, {"x.key": v});
      hs++; a[hs - 1] = ""; snap("MAX-HEAP-INSERT", 3, `heap-size = ${hs}.`, {[hs]: "hl"}, {"x.key": v});
      snap("MAX-HEAP-INSERT", 4, `k = x.key = ${v}.`, {[hs]: "hl"}, {k: v});
      snap("MAX-HEAP-INSERT", 5, "x.key = −∞.", {[hs]: "hl"}, {k: v, "x.key": "−∞"});
      a[hs - 1] = -Infinity; snap("MAX-HEAP-INSERT", 6, `A[${hs}] = x: en ny plass nederst.`, {[hs]: "hl"}, {k: v});
      snap("MAX-HEAP-INSERT", 7, `MAX-HEAP-INCREASE-KEY(A, x, ${v}).`, {[hs]: "hl"}, {k: v});
      inc(hs, v); stack.pop();
    }
  }
  snap("MAX-HEAP-INSERT", 0, `Ferdig. Haugen: ⟨${a.slice(0, hs).join(", ")}⟩.`);
  return St;
 }});

ny({id:"tree-insert", navn:"Tree-Insert og Inorder-Tree-Walk", t:"T05", ov:"5", blokker:["TREE-INSERT", "INORDER-TREE-WALK"],
 om:"Bygg et binært søketre ved å sette inn nøklene én etter én, og skriv dem ut sortert med inorder-traversering.",
 kode:`TREE-INSERT(T, z)
1  x = T.root
2  y = NIL                              // y blir forelderen til z
3  while x ≠ NIL
4      y = x
5      if z.key < x.key
6          x = x.left
7      else x = x.right
8  z.p = y
9  if y == NIL
10     T.root = z                       // treet var tomt
11 elseif z.key < y.key
12     y.left = z
13 else y.right = z

INORDER-TREE-WALK(x)
1  if x ≠ NIL
2      INORDER-TREE-WALK(x.left)
3      skriv ut x.key
4      INORDER-TREE-WALK(x.right)`,
 inn:[{k:"keys", lab:"Nøkler i innsettingsrekkefølge", def:"12 5 18 2 9 15 19 13 17", tilf:() => unike(9, 1, 40).join(" ")}],
 lag({keys}){
  const Kz = tall(keys, "Nøkler", {len: [1, 13]}), nodes = {}, St = [], stack = [], ut = []; let root = null;
  const snap = (b, l, note, c = {}, vars = {}) => St.push({b, l, note, stack: stack.slice(), tre:{roots: root ? [root] : [], nodes: kopi(nodes), c}, lister:[{n:"Utskrift", v: ut.slice()}], vars});
  Kz.forEach((v, idx) => {
    const z = "n" + idx;
    let x = root; snap("TREE-INSERT", 1, `Sett inn ${v}. x = roten${x ? "" : " = NIL"}.`, x ? {[x]: "src"} : {}, {"z.key": v});
    let y = null; snap("TREE-INSERT", 2, "y = NIL.", x ? {[x]: "src"} : {}, {"z.key": v});
    while (x !== null){
      snap("TREE-INSERT", 3, `x = ${nodes[x].t} ≠ NIL.`, {[x]: "src"}, {"z.key": v});
      y = x; snap("TREE-INSERT", 4, `y = ${nodes[y].t}.`, {[x]: "hl"}, {"z.key": v});
      if (v < nodes[x].t){ snap("TREE-INSERT", 5, `${v} < ${nodes[y].t}.`, {[y]: "hl"}, {"z.key": v}); x = nodes[x].l; snap("TREE-INSERT", 6, "Gå til venstre.", {[y]: "hl"}, {"z.key": v}); }
      else { snap("TREE-INSERT", 5, `${v} ≥ ${nodes[y].t}.`, {[y]: "hl"}, {"z.key": v}); x = nodes[x].r; snap("TREE-INSERT", 7, "Gå til høyre.", {[y]: "hl"}, {"z.key": v}); }
    }
    snap("TREE-INSERT", 3, "x = NIL: her skal z inn.", y ? {[y]: "hl"} : {}, {"z.key": v});
    nodes[z] = {t: v, l: null, r: null};
    snap("TREE-INSERT", 8, `z.p = ${y ? nodes[y].t : "NIL"}.`, {[z]: "aktiv"}, {"z.key": v});
    if (y === null){ snap("TREE-INSERT", 9, "y = NIL: treet var tomt.", {[z]: "aktiv"}); root = z; snap("TREE-INSERT", 10, "z blir roten.", {[z]: "aktiv"}); }
    else if (v < nodes[y].t){ snap("TREE-INSERT", 11, `${v} < ${nodes[y].t}.`, {[z]: "aktiv", [y]: "hl"}); nodes[y].l = z; snap("TREE-INSERT", 12, `${v} blir venstre barn av ${nodes[y].t}.`, {[z]: "aktiv"}); }
    else { snap("TREE-INSERT", 11, `${v} ≥ ${nodes[y].t}.`, {[z]: "aktiv", [y]: "hl"}); nodes[y].r = z; snap("TREE-INSERT", 13, `${v} blir høyre barn av ${nodes[y].t}.`, {[z]: "aktiv"}); }
  });
  const ferdig = {};
  const walk = x => {
    stack.push(`INORDER-TREE-WALK(${x ? nodes[x].t : "NIL"})`);
    if (x === null){ snap("INORDER-TREE-WALK", 1, "x = NIL: returner.", ferdig); stack.pop(); return; }
    snap("INORDER-TREE-WALK", 1, `x = ${nodes[x].t}.`, {...ferdig, [x]: "aktiv"});
    snap("INORDER-TREE-WALK", 2, `Først hele venstre undertre av ${nodes[x].t}.`, {...ferdig, [x]: "aktiv"}); walk(nodes[x].l);
    ut.push(nodes[x].t); ferdig[x] = "ok"; snap("INORDER-TREE-WALK", 3, `Skriv ut ${nodes[x].t}.`, {...ferdig, [x]: "hl"});
    snap("INORDER-TREE-WALK", 4, `Så høyre undertre av ${nodes[x].t}.`, {...ferdig, [x]: "aktiv"}); walk(nodes[x].r);
    stack.pop();
  };
  walk(root);
  sjekk(ut.join() === Kz.slice().sort((p, q) => p - q).join(), "inorder ikke sortert");
  snap("INORDER-TREE-WALK", 0, "Ferdig: inorder gir nøklene sortert. Innsetting tar O(h), traverseringen Θ(n).", ferdig);
  return St;
 }});

function trie(){ return {nodes: {r: {t: "·", k: [], u: 0, c: {}}}, nid: 0}; }
function trieBarn(T, x, ch){ return T.nodes[x].c[ch]; }
function trieNy(T, x, ch){ const id = "t" + (++T.nid); T.nodes[id] = {t: ch, k: [], u: 0, c: {}}; T.nodes[x].c[ch] = id; T.nodes[x].k = Object.keys(T.nodes[x].c).sort().map(c => T.nodes[x].c[c]); return id; }
const trieVis = (T, c = {}) => ({roots: ["r"], nodes: Object.fromEntries(Object.entries(T.nodes).map(([id, n]) => [id, {t: n.t, k: n.k.slice(), u: n.u ? n.u : ""}])), c});

ny({id:"dna-tre", navn:"Bygge og søke i tre (DNA)", t:"T05", ov:"5", blokker:["BUILD-TREE", "SEARCH-TREE"],
 om:"Et prefikstre: hver kant er en bokstav, og count i en node sier hvor mange sekvenser som slutter akkurat der (build_tree og search_tree). Tallet under noden er count.",
 kode:`BUILD-TREE(S)
1  rot = ny node
2  for hver streng s ∈ S
3      x = rot
4      for hvert tegn c i s
5          if c ∉ x.children: x.children[c] = ny node
6          x = x.children[c]
7      x.count = x.count + 1
8  return rot

SEARCH-TREE(rot, s)
1  x = rot
2  for hvert tegn c i s
3      if c ∉ x.children: return 0
4      x = x.children[c]
5  return x.count`,
 inn:[{k:"S", lab:"Sekvenser", def:"AG A TC AG T AT", tilf:() => Array.from({length: 6}, () => Array.from({length: R(1, 3)}, () => "ACGT"[R(0, 3)]).join("")).join(" ")}, {k:"q", lab:"Søk etter", def:"AG TA", tilf:() => Array.from({length: 2}, () => Array.from({length: R(1, 3)}, () => "ACGT"[R(0, 3)]).join("")).join(" ")}],
 lag({S, q}){
  const Sv = String(S).trim().split(/\s+/).filter(Boolean), Q = String(q).trim().split(/\s+/).filter(Boolean);
  if (!Sv.length || Sv.length > 10 || Sv.some(s => !/^[ACGT]{1,5}$/.test(s)) || Q.length > 3 || Q.some(s => !/^[ACGT]{1,5}$/.test(s))) throw new Error("Bruk bokstavene A, C, G, T (1–5 tegn), høyst 10 sekvenser og 3 søk.");
  const T = trie(), St = [], stack = [];
  const snap = (b, l, note, c = {}, vars = {}) => St.push({b, l, note, stack: stack.slice(), skog: trieVis(T, c), vars});
  stack.push("BUILD-TREE(S)");
  snap("BUILD-TREE", 1, "Lag en tom rotnode (·).", {r: "aktiv"});
  for (const s of Sv){
    snap("BUILD-TREE", 2, `s = "${s}".`, {}, {s});
    let x = "r"; snap("BUILD-TREE", 3, "x = roten.", {r: "aktiv"}, {s});
    for (const ch of s){
      snap("BUILD-TREE", 4, `c = «${ch}».`, {[x]: "aktiv"}, {s, c: ch});
      if (!trieBarn(T, x, ch)){ const id = trieNy(T, x, ch); snap("BUILD-TREE", 5, `Ingen kant «${ch}» fra x: lag en ny node.`, {[id]: "hl", [x]: "aktiv"}, {s, c: ch}); }
      else snap("BUILD-TREE", 5, `Kanten «${ch}» finnes allerede.`, {[x]: "aktiv"}, {s, c: ch});
      x = trieBarn(T, x, ch); snap("BUILD-TREE", 6, `Følg «${ch}».`, {[x]: "aktiv"}, {s, c: ch});
    }
    T.nodes[x].u++; snap("BUILD-TREE", 7, `count = ${T.nodes[x].u} for "${s}".`, {[x]: "ok"}, {s});
  }
  snap("BUILD-TREE", 8, "return roten."); stack.pop();
  for (const s of Q){
    stack.push(`SEARCH-TREE(rot, "${s}")`);
    let x = "r", svar = null; snap("SEARCH-TREE", 1, "x = roten.", {r: "aktiv"}, {s});
    for (const ch of s){
      snap("SEARCH-TREE", 2, `c = «${ch}».`, {[x]: "aktiv"}, {s, c: ch});
      if (!trieBarn(T, x, ch)){ snap("SEARCH-TREE", 3, `Ingen kant «${ch}»: "${s}" finnes ikke. return 0.`, {[x]: "piv"}, {s}); svar = 0; break; }
      x = trieBarn(T, x, ch); snap("SEARCH-TREE", 4, `Følg «${ch}».`, {[x]: "aktiv"}, {s, c: ch});
    }
    if (svar === null){ svar = T.nodes[x].u; snap("SEARCH-TREE", 5, `return count = ${svar}.`, {[x]: "ok"}, {s}); }
    sjekk(svar === Sv.filter(t => t === s).length, "feil antall");
    stack.pop();
  }
  snap("SEARCH-TREE", 0, "Søk tar O(|s|), uavhengig av hvor mange sekvenser som er lagret.");
  return St;
 }});

ny({id:"strengmatching", navn:"Strengmatching med tre", t:"T05", ov:"5", blokker:["STRING-MATCH"],
 om:"Tell hvor mange ganger segmentene forekommer i DNA-sekvensen. Bygg et prefikstre av segmentene og gå ned i treet fra hver startposisjon: O(d(n + k)) (string_match).",
 kode:`STRING-MATCH(dna, segments)
1  rot = BUILD-TREE(segments)
2  antall = 0
3  for i = 1 to |dna|
4      x = rot;  j = i
5      while j ≤ |dna| and dna[j] ∈ x.children
6          x = x.children[dna[j]];  j = j + 1
7          antall = antall + x.count     // segmenter som slutter her`,
 inn:[{k:"dna", lab:"DNA", def:"ACTTACTGG", tilf:() => Array.from({length: 9}, () => "ACGT"[R(0, 3)]).join("")}, {k:"seg", lab:"Segmenter", def:"A ACT GG", tilf:() => Array.from({length: 3}, () => Array.from({length: R(1, 2)}, () => "ACGT"[R(0, 3)]).join("")).join(" ")}],
 lag({dna, seg}){
  const D = String(dna).trim(), Sg = String(seg).trim().split(/\s+/).filter(Boolean);
  if (!/^[ACGT]{1,14}$/.test(D) || !Sg.length || Sg.length > 6 || Sg.some(s => !/^[ACGT]{1,4}$/.test(s))) throw new Error("DNA: 1–14 tegn ACGT. Segmenter: 1–6 stykker på 1–4 tegn.");
  const T = trie(), St = []; let antall = 0;
  for (const s of Sg){ let x = "r"; for (const ch of s) x = trieBarn(T, x, ch) || trieNy(T, x, ch); T.nodes[x].u++; }
  const snap = (l, note, x, i, j, vars = {}) => { const c = {}; if (i) for (let t = i; t < j; t++) c[t] = "src"; if (j && j <= D.length) c[j] = "hl";
    St.push({l, note, skog: trieVis(T, x ? {[x]: "aktiv"} : {}), arrs:[{n:"dna", v:D.split(""), p:{i, j}, c}], vars:{antall, ...vars}}); };
  snap(1, "Prefikstreet for segmentene. Tallet under en node er count.", "r");
  snap(2, "antall = 0.", "r");
  for (let i = 1; i <= D.length; i++){
    snap(3, `i = ${i}.`, null, i, i, {i});
    let x = "r", j = i; snap(4, `Start i roten, j = ${i}.`, x, i, j, {i, j});
    for (;;){
      const ok = j <= D.length && trieBarn(T, x, D[j - 1]);
      snap(5, j > D.length ? "Slutten av dna." : ok ? `Kanten «${D[j - 1]}» finnes.` : `Ingen kant «${D[j - 1]}»: stopp.`, x, i, j, {i, j});
      if (!ok) break;
      x = trieBarn(T, x, D[j - 1]); j++; snap(6, `Følg kanten. j = ${j}.`, x, i, j, {i, j});
      antall += T.nodes[x].u; snap(7, T.nodes[x].u ? `count = ${T.nodes[x].u}: "${D.slice(i - 1, j - 1)}" er et segment. antall = ${antall}.` : "count = 0 her.", x, i, j, {i, j});
    }
  }
  sjekk(antall === Sg.reduce((s, g) => { let c = 0; for (let t = 0; t + g.length <= D.length; t++) if (D.substr(t, g.length) === g) c++; return s + c; }, 0), "feil antall");
  snap(0, `return ${antall}. Hver startposisjon går høyst d nivåer ned, så O(dn) i tillegg til O(dk) for treet.`, null);
  return St;
 }});

ny({id:"repetert-delstreng", navn:"Lengste repeterte delstreng", t:"T05", ov:"5", blokker:["LONGEST-REPEATED"],
 om:"Sett inn alle suffiksene i et prefikstre og tell hvor mange som går gjennom hver node. En node med count ≥ k er en delstreng som forekommer minst k ganger. O(n²) (longest_repeated_substring).",
 kode:`LONGEST-REPEATED(dna, k)
1  rot = ny node;  best = NIL
2  for i = 1 to |dna|                   // sett inn suffikset dna[i..n]
3      x = rot
4      for j = i to |dna|
5          if dna[j] ∉ x.children: x.children[dna[j]] = ny node
6          x = x.children[dna[j]];  x.count = x.count + 1
7          if x.count ≥ k and j − i + 1 > |best|: best = dna[i..j]
8  return best`,
 inn:[{k:"dna", lab:"DNA", def:"ACACAG", tilf:() => Array.from({length: 6}, () => "AC"[R(0, 1)]).join("")}, {k:"k", lab:"k", def:"2", tilf:() => String(R(2, 3))}],
 lag({dna, k}){
  const D = String(dna).trim(), kk = tall(k, "k", {min: 2, max: 9, len: [1, 1]})[0];
  if (!/^[ACGT]{1,8}$/.test(D)) throw new Error("DNA: 1–8 tegn ACGT.");
  const T = trie(), St = []; let best = null;
  const snap = (l, note, x, i, j, ek = {}) => { const c = {}; if (i) for (let t = i; t <= (j || i - 1); t++) c[t] = "src"; if (j) c[j] = "hl";
    St.push({l, note, skog: trieVis(T, x ? {[x]: ek.c || "aktiv"} : {}), arrs:[{n:"dna", v:D.split(""), p:{i, j}, c}], vars:{k: kk, best: best === null ? "NIL" : `"${best}"`}}); };
  snap(1, "Tom rot, best = NIL. Tallet under en node er count.", "r");
  for (let i = 1; i <= D.length; i++){
    snap(2, `Sett inn suffikset "${D.slice(i - 1)}".`, null, i, null);
    let x = "r"; snap(3, "x = roten.", x, i, null);
    for (let j = i; j <= D.length; j++){
      const ch = D[j - 1]; if (j === i) snap(4, `j går fra ${i} til ${D.length}.`, x, i, j);
      if (!trieBarn(T, x, ch)){ trieNy(T, x, ch); snap(5, `Ny node for «${ch}».`, x, i, j); }
      x = trieBarn(T, x, ch); T.nodes[x].u++; snap(6, `Følg «${ch}»: count = ${T.nodes[x].u}, altså forekommer "${D.slice(i - 1, j)}" minst ${T.nodes[x].u} ganger så langt.`, x, i, j);
      if (T.nodes[x].u >= kk && j - i + 1 > (best ? best.length : 0)){ best = D.slice(i - 1, j); snap(7, `count ≥ ${kk} og lengre enn før: best = "${best}".`, x, i, j, {c: "ok"}); }
    }
  }
  const brute = (() => { for (let L = D.length - 1; L >= 1; L--) for (let t = 0; t + L <= D.length; t++){ const s = D.substr(t, L); let c = 0; for (let u = 0; u + L <= D.length; u++) if (D.substr(u, L) === s) c++; if (c >= kk) return L; } return 0; })();
  sjekk((best ? best.length : 0) === brute, "feil lengde");
  snap(8, `return ${best === null ? "NIL" : `"${best}"`}. Treet har O(n²) noder. Med et suffikstre går det i O(n).`, null);
  return St;
 }});

// ================= T06 =================
ny({id:"metallplater", navn:"Deling av metallstykker (2D-stavkapping)", t:"T06", ov:"6", blokker:["SHEET-CUTTING"],
 om:"Hvert kutt går tvers over hele stykket. r[x, y] er beste pris for et stykke på x × y: enten selg det helt, eller kutt én gang og bruk de beste prisene for delene (sheet_cutting).",
 kode:`SHEET-CUTTING(w, h, p)
1  for x = 1 to w
2      for y = 1 to h
3          r[x, y] = p[x, y]               // selg helt (0 hvis ingen pris)
4          for i = 1 to ⌊x/2⌋              // vertikalt kutt
5              r[x, y] = max(r[x, y], r[i, y] + r[x − i, y])
6          for j = 1 to ⌊y/2⌋              // horisontalt kutt
7              r[x, y] = max(r[x, y], r[x, j] + r[x, y − j])
8  return r[w, h]`,
 inn:[{k:"w", lab:"Bredde w", def:"3", tilf:() => String(R(2, 4))}, {k:"h", lab:"Høyde h", def:"2", tilf:() => String(R(2, 3))},
      {k:"p", lab:"Priser (BxH:pris)", def:"1x1:1 2x1:3 1x2:3 2x2:7 3x1:4 3x2:9", tilf:() => ["1x1", "2x1", "1x2", "2x2", "3x1", "1x3", "3x2"].map(s => s + ":" + R(1, 10)).join(" ")}],
 lag({w, h, p}){
  const W = tall(w, "w", {min: 1, max: 4, len: [1, 1]})[0], Hh = tall(h, "h", {min: 1, max: 4, len: [1, 1]})[0], P = {};
  for (const t of String(p).trim().split(/\s+/).filter(Boolean)){ const m = t.match(/^(\d+)x(\d+):(\d+)$/); if (!m) throw new Error(`Ukjent pris «${t}». Bruk BxH:pris.`); P[m[1] + "," + m[2]] = +m[3]; }
  const r = Array.from({length: W}, () => Array(Hh).fill("")), St = [];
  const snap = (l, note, c = {}, vars = {}) => St.push({l, note, tabs:[{n:"r[x, y]", hj:"x \\ y", rh:Array.from({length: W}, (_, i) => i + 1), ch:Array.from({length: Hh}, (_, i) => i + 1), v:r.map(q => q.slice()), c}], vars});
  const cel = (x, y) => (x - 1) + "," + (y - 1);
  for (let x = 1; x <= W; x++) for (let y = 1; y <= Hh; y++){
    if (y === 1) snap(1, `x = ${x}.`, {}, {x});
    snap(2, `y = ${y}: regn ut r[${x}, ${y}].`, {[cel(x, y)]: "hl"}, {x, y});
    r[x - 1][y - 1] = P[x + "," + y] || 0; snap(3, `${x} × ${y}: selges helt for ${r[x - 1][y - 1]}.`, {[cel(x, y)]: "hl"}, {x, y});
    if (x > 1) snap(4, `Prøv vertikale kutt (i ≤ ⌊${x}/2⌋ holder, resten er speilvendte).`, {[cel(x, y)]: "hl"}, {x, y});
    for (let i = 1; i <= Math.floor(x / 2); i++){ const v = r[i - 1][y - 1] + r[x - i - 1][y - 1], g = r[x - 1][y - 1]; r[x - 1][y - 1] = Math.max(g, v);
      snap(5, `Vertikalt kutt i ${i} + ${x - i}: ${r[i - 1][y - 1]} + ${r[x - i - 1][y - 1]} = ${v}${v > g ? ". Bedre!" : ` ≤ ${g}.`}`, {[cel(x, y)]: "hl", [cel(i, y)]: "src", [cel(x - i, y)]: "src"}, {x, y, i}); }
    if (y > 1) snap(6, "Prøv horisontale kutt.", {[cel(x, y)]: "hl"}, {x, y});
    for (let j = 1; j <= Math.floor(y / 2); j++){ const v = r[x - 1][j - 1] + r[x - 1][y - j - 1], g = r[x - 1][y - 1]; r[x - 1][y - 1] = Math.max(g, v);
      snap(7, `Horisontalt kutt i ${j} + ${y - j}: ${r[x - 1][j - 1]} + ${r[x - 1][y - j - 1]} = ${v}${v > g ? ". Bedre!" : ` ≤ ${g}.`}`, {[cel(x, y)]: "hl", [cel(x, j)]: "src", [cel(x, y - j)]: "src"}, {x, y, j}); }
  }
  snap(8, `return r[${W}, ${Hh}] = ${r[W - 1][Hh - 1]}. Θ(wh(w + h)).`, {[cel(W, Hh)]: "ok"});
  return St;
 }});

ny({id:"rutenett-stier", navn:"Rutenettraversering", t:"T06", ov:"6", blokker:["GRID-PATHS"],
 om:"f(i, j) er antall stier fra (1, 1) til (i, j) med skritt nedover eller mot høyre. Blokkerte ruter (svarte) har 0 stier. Uten blokkering er f(i, j) = C(i + j − 2, i − 1).",
 kode:`GRID-PATHS(n, m, blokkert)
1  for i = 1 to n
2      for j = 1 to m
3          if (i, j) er blokkert: f[i, j] = 0
4          elseif i == 1 and j == 1: f[i, j] = 1
5          else f[i, j] = f[i − 1, j] + f[i, j − 1]   // 0 utenfor rutenettet
6  return f[n, m]`,
 inn:[{k:"st", lab:"Størrelse (rader kolonner)", def:"4 5", tilf:() => `${R(3, 5)} ${R(3, 6)}`}, {k:"b", lab:"Blokkerte ruter (rad,kol)", def:"2,2 3,4 1,4", tilf:() => Array.from({length: 3}, () => `${R(1, 4)},${R(2, 5)}`).join(" ")}],
 lag({st, b}){
  const [n, m] = tall(st, "Størrelse", {min: 1, max: 7, len: [2, 2]}), blk = new Set();
  for (const t of String(b).trim().split(/\s+/).filter(Boolean)){ const q = t.match(/^(\d+),(\d+)$/); if (!q) throw new Error(`Ukjent rute «${t}». Bruk rad,kol.`); blk.add((+q[1]) + "," + (+q[2])); }
  const f = Array.from({length: n}, () => Array(m).fill("")), St = [], base = {};
  blk.forEach(s => { const [i, j] = s.split(",").map(Number); if (i <= n && j <= m) base[(i - 1) + "," + (j - 1)] = "blk"; });
  const snap = (l, note, c = {}, vars = {}) => St.push({l, note, tabs:[{n:"f[i, j]", hj:"", rh:Array.from({length: n}, (_, i) => i + 1), ch:Array.from({length: m}, (_, i) => i + 1), v:f.map(r => r.slice()), c:{...base, ...c}}], vars});
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++){
    const k = (i - 1) + "," + (j - 1);
    if (j === 1){ snap(1, `Rad i = ${i}.`, {}, {i}); snap(2, `j går fra 1 til ${m}.`, {}, {i}); }
    if (blk.has(i + "," + j)){ f[i - 1][j - 1] = 0; snap(3, `(${i}, ${j}) er blokkert: 0 stier.`, {[k]: "hl"}, {i, j}); }
    else if (i === 1 && j === 1){ f[0][0] = 1; snap(4, "Start: f[1, 1] = 1.", {[k]: "hl"}, {i, j}); }
    else { const o = i > 1 ? f[i - 2][j - 1] : 0, v = j > 1 ? f[i - 1][j - 2] : 0; f[i - 1][j - 1] = o + v;
      snap(5, `f[${i}, ${j}] = ovenfra ${o} + fra venstre ${v} = ${o + v}.`, {[k]: "hl", ...(i > 1 ? {[(i - 2) + "," + (j - 1)]: "src"} : {}), ...(j > 1 ? {[(i - 1) + "," + (j - 2)]: "src"} : {})}, {i, j}); }
  }
  snap(6, `return f[${n}, ${m}] = ${f[n - 1][m - 1]}. Θ(nm).`, {[(n - 1) + "," + (m - 1)]: "ok"});
  return St;
 }});

ny({id:"lengste-synkende", navn:"Lengste strengt synkende delfølge", t:"T06", ov:"6", blokker:["LDS"],
 om:"L[i] er lengden på den lengste strengt synkende delfølgen som slutter i s[i]. forrige[i] husker hvor den kom fra, så følgen kan bygges baklengs. Θ(n²) (longest_decreasing_subsequence).",
 kode:`LDS(s, n)
1  for i = 1 to n
2      L[i] = 1;  forrige[i] = NIL
3      for j = 1 to i − 1
4          if s[j] > s[i] and L[j] + 1 > L[i]
5              L[i] = L[j] + 1;  forrige[i] = j
6  m = indeksen med størst L[m]
7  bygg følgen baklengs fra m via forrige og returner den`,
 inn:[{k:"s", lab:"Følge s", def:"9 4 7 3 8 5 2 6", tilf:() => tilf(9, 1, 20)}],
 lag({s}){
  const a = tall(s, "s", {len: [1, 12]}), n = a.length, L = Array(n).fill(""), F = Array(n).fill(""), St = [];
  const snap = (l, note, ek = {}) => St.push({l, note, arrs:[{n:"s", v:a, c: ek.c || {}}, {n:"L", v:L.slice(), c: ek.cl || {}}, {n:"forrige", v:F.map(x => x === null ? "NIL" : x), c: ek.cl || {}}], vars: ek.vars || {}});
  for (let i = 1; i <= n; i++){
    snap(1, `i = ${i}: s[${i}] = ${a[i - 1]}.`, {c:{[i]: "hl"}, vars:{i}});
    L[i - 1] = 1; F[i - 1] = null; snap(2, "L[i] = 1 (bare s[i] selv).", {c:{[i]: "hl"}, cl:{[i]: "hl"}, vars:{i}});
    if (i > 1) snap(3, `Sjekk alle j < ${i}.`, {c:{[i]: "hl"}, vars:{i}});
    for (let j = 1; j < i; j++){
      const ok = a[j - 1] > a[i - 1] && L[j - 1] + 1 > L[i - 1];
      snap(4, `j = ${j}: s[${j}] = ${a[j - 1]} ${a[j - 1] > a[i - 1] ? ">" : "≤"} ${a[i - 1]}${a[j - 1] > a[i - 1] ? `, L[${j}] + 1 = ${L[j - 1] + 1} ${ok ? ">" : "≤"} L[${i}] = ${L[i - 1]}` : ""}.`, {c:{[i]: "hl", [j]: "src"}, cl:{[i]: "hl", [j]: "src"}, vars:{i, j}});
      if (ok){ L[i - 1] = L[j - 1] + 1; F[i - 1] = j; snap(5, `L[${i}] = ${L[i - 1]}, forrige[${i}] = ${j}.`, {c:{[i]: "hl", [j]: "src"}, cl:{[i]: "hl"}, vars:{i, j}}); }
    }
  }
  let m = 0; for (let i = 1; i < n; i++) if (L[i] > L[m]) m = i;
  snap(6, `Størst L er L[${m + 1}] = ${L[m]}.`, {cl:{[m + 1]: "ok"}});
  const ut = [], c = {}; for (let t = m + 1; t; t = F[t - 1]){ ut.unshift(a[t - 1]); c[t] = "ok"; }
  sjekk(ut.every((x, k) => !k || ut[k - 1] > x), "ikke synkende");
  snap(7, `Følg forrige baklengs: ⟨${ut.join(", ")}⟩.`, {c, cl: c});
  return St;
 }});

ny({id:"somfjerning", navn:"Sømfjerning (billigste sti)", t:"T06", ov:"6", blokker:["FIND-PATH"],
 om:"Finn stien fra toppen til bunnen med minst sum av vekter, der hvert skritt går rett ned eller ett hakk på skrå. K[y][x] er billigste sti fram til pikselen (find_path).",
 kode:`FIND-PATH(w)                      // h rader, b kolonner, 0-indeksert
1  for x = 0 to b − 1: K[0][x] = w[0][x]
2  for y = 1 to h − 1
3      for x = 0 to b − 1
4          f = den av x − 1, x, x + 1 i rad y − 1 med minst K
5          K[y][x] = w[y][x] + K[y − 1][f];  fra[y][x] = f
6  x = kolonnen med minst K[h − 1][x]
7  for y = h − 1 downto 0: legg (x, y) først i stien;  x = fra[y][x]
8  return stien`,
 inn:[{k:"w", lab:"Vekter (rader skilt med /)", def:"1 4 3 5 / 4 2 6 1 / 3 5 1 4 / 2 6 4 3", tilf:() => tilfRutenett(4, 5, 1, 9)}],
 lag({w}){
  const g = rutenett(w, "Vekter", 6), H = g.length, B = g[0].length, Kc = Array.from({length: H}, () => Array(B).fill("")), fra = Array.from({length: H}, () => Array(B).fill(null)), St = [];
  const ri = Array.from({length: H}, (_, i) => i), ci = Array.from({length: B}, (_, i) => i);
  const snap = (l, note, c = {}, ck = {}, vars = {}) => St.push({l, note, tabs:[{n:"Vekter w", hj:"y \\ x", rh:ri, ch:ci, v:g, c}, {n:"K (billigste sti hit)", hj:"y \\ x", rh:ri, ch:ci, v:Kc.map(r => r.slice()), c: ck}], vars});
  for (let x = 0; x < B; x++) Kc[0][x] = g[0][x];
  snap(1, "Øverste rad: K = w.", {}, Object.fromEntries(ci.map(x => ["0," + x, "hl"])));
  for (let y = 1; y < H; y++){
    snap(2, `y = ${y}.`, {}, {}, {y});
    for (let x = 0; x < B; x++){
      if (x === 0) snap(3, `x går fra 0 til ${B - 1}.`, {}, {}, {y});
      let f = x; for (const d of [-1, 1]) if (x + d >= 0 && x + d < B && Kc[y - 1][x + d] < Kc[y - 1][f]) f = x + d;
      snap(4, `(${x}, ${y}): naboene ovenfor har K = ${[x - 1, x, x + 1].filter(t => t >= 0 && t < B).map(t => Kc[y - 1][t]).join(", ")}. Minst er i kolonne ${f}.`, {[y + "," + x]: "hl"}, Object.fromEntries([x - 1, x, x + 1].filter(t => t >= 0 && t < B).map(t => [(y - 1) + "," + t, t === f ? "hl" : "src"])), {x, y});
      Kc[y][x] = g[y][x] + Kc[y - 1][f]; fra[y][x] = f;
      snap(5, `(${x}, ${y}): billigst ovenfra er (${f}, ${y - 1}) med K = ${Kc[y - 1][f]}. K = ${g[y][x]} + ${Kc[y - 1][f]} = ${Kc[y][x]}.`, {[y + "," + x]: "hl"}, {[y + "," + x]: "hl", [(y - 1) + "," + f]: "src"}, {x, y});
    }
  }
  let x = 0; for (let t = 1; t < B; t++) if (Kc[H - 1][t] < Kc[H - 1][x]) x = t;
  snap(6, `Billigst i nederste rad: x = ${x} med K = ${Kc[H - 1][x]}.`, {}, {[(H - 1) + "," + x]: "ok"});
  const sti = [], c = {};
  for (let y = H - 1; y >= 0; y--){ sti.unshift(`(${x}, ${y})`); c[y + "," + x] = "sti"; x = fra[y][x]; }
  snap(7, `Følg fra baklengs: ${sti.join(", ")}.`, c, c);
  snap(8, `return stien. Θ(hb) for et bilde med h rader og b kolonner.`, c, c);
  return St;
 }});

ny({id:"ryggsekk", navn:"Binær ryggsekk (0-1)", t:"T06", ov:"6", blokker:["KNAPSACK"],
 om:"K[i, j] er beste verdi med de i første gjenstandene og kapasitet j. Hver gjenstand tas med én gang eller ikke. Θ(nW), som er pseudopolynomisk.",
 kode:`KNAPSACK(v, w, n, W)
1  for j = 0 to W: K[0, j] = 0
2  for i = 1 to n
3      for j = 0 to W
4          K[i, j] = K[i − 1, j]                      // uten gjenstand i
5          if w[i] ≤ j and K[i − 1, j − w[i]] + v[i] > K[i, j]
6              K[i, j] = K[i − 1, j − w[i]] + v[i]    // med gjenstand i
7  return K[n, W]`,
 inn:[{k:"v", lab:"Verdier v", def:"6 10 12 7", tilf:() => tilf(4, 2, 15)}, {k:"w", lab:"Vekter w", def:"1 2 3 2", tilf:() => tilf(4, 1, 5)}, {k:"W", lab:"Kapasitet W", def:"5", tilf:() => String(R(4, 8))}],
 lag({v, w, W}){
  const V = tall(v, "v", {min: 0, max: 99, len: [1, 6]}), Wt = tall(w, "w", {min: 1, max: 20, len: [1, 6]}), C = tall(W, "W", {min: 1, max: 10, len: [1, 1]})[0];
  if (V.length !== Wt.length) throw new Error("v og w må ha like mange tall."); const n = V.length;
  const Kt = Array.from({length: n + 1}, () => Array(C + 1).fill("")), St = [];
  const snap = (l, note, c = {}, vars = {}) => St.push({l, note, tabs:[{n:"K[i, j]", hj:"i \\ j", rh:Array.from({length: n + 1}, (_, i) => i ? `${i} (v${V[i - 1]}, w${Wt[i - 1]})` : "0"), ch:Array.from({length: C + 1}, (_, j) => j), v:Kt.map(r => r.slice()), c}], vars});
  Kt[0].fill(0); snap(1, "Uten gjenstander er verdien 0.");
  for (let i = 1; i <= n; i++) for (let j = 0; j <= C; j++){
    if (j === 0){ snap(2, `Gjenstand i = ${i}: verdi ${V[i - 1]}, vekt ${Wt[i - 1]}.`, {}, {i}); snap(3, `j går fra 0 til ${C}.`, {}, {i}); }
    Kt[i][j] = Kt[i - 1][j];
    const med = Wt[i - 1] <= j ? Kt[i - 1][j - Wt[i - 1]] + V[i - 1] : null;
    if (med !== null) snap(5, `j = ${j}: uten gjenstand ${i} gir ${Kt[i - 1][j]}, med gir K[${i - 1}, ${j - Wt[i - 1]}] + ${V[i - 1]} = ${med}.`, {[i + "," + j]: "hl", [(i - 1) + "," + (j - Wt[i - 1])]: "src", [(i - 1) + "," + j]: "src"}, {i, j});
    if (med !== null && med > Kt[i][j]){ Kt[i][j] = med; snap(6, `j = ${j}: med gjenstand ${i}: K[${i - 1}, ${j - Wt[i - 1]}] + ${V[i - 1]} = ${med} > ${Kt[i - 1][j]} uten.`, {[i + "," + j]: "hl", [(i - 1) + "," + (j - Wt[i - 1])]: "src", [(i - 1) + "," + j]: "src"}, {i, j}); }
    else snap(4, `j = ${j}: ${med === null ? `w[${i}] = ${Wt[i - 1]} > ${j}, får ikke plass` : `med gir ${med} ≤ ${Kt[i][j]}`}. K = K[${i - 1}, ${j}] = ${Kt[i][j]}.`, {[i + "," + j]: "hl", [(i - 1) + "," + j]: "src", ...(med !== null ? {[(i - 1) + "," + (j - Wt[i - 1])]: "src"} : {})}, {i, j});
  }
  const c = {}, valgt = []; let j = C; for (let i = n; i >= 1; i--){ c[i + "," + j] = "sti"; if (Kt[i][j] !== Kt[i - 1][j]){ valgt.unshift(i); j -= Wt[i - 1]; } } c["0," + j] = "sti";
  snap(7, `return K[${n}, ${C}] = ${Kt[n][C]}. Gjenstander: {${valgt.join(", ")}} (følg cellene der verdien endret seg).`, c);
  return St;
 }});

ny({id:"ryggsekk-ubegrenset", navn:"Ubegrenset ryggsekk", t:"T06", ov:"6", blokker:["UNBOUNDED-KNAPSACK"],
 om:"Som 0-1-ryggsekken, men hver gjenstand kan tas så mange ganger man vil. Da holder én rad: K[j] er beste verdi med kapasitet j. O(nW).",
 kode:`UNBOUNDED-KNAPSACK(v, w, n, W)
1  K[0] = 0
2  for j = 1 to W
3      K[j] = K[j − 1]                     // la én enhet stå ubrukt
4      for i = 1 to n
5          if w[i] ≤ j and K[j − w[i]] + v[i] > K[j]
6              K[j] = K[j − w[i]] + v[i];  valg[j] = i
7  return K[W]`,
 inn:[{k:"v", lab:"Verdier v", def:"10 30 20", tilf:() => tilf(3, 2, 20)}, {k:"w", lab:"Vekter w", def:"5 10 6", tilf:() => tilf(3, 1, 6)}, {k:"W", lab:"Kapasitet W", def:"12", tilf:() => String(R(6, 12))}],
 lag({v, w, W}){
  const V = tall(v, "v", {min: 0, max: 99, len: [1, 5]}), Wt = tall(w, "w", {min: 1, max: 20, len: [1, 5]}), C = tall(W, "W", {min: 1, max: 14, len: [1, 1]})[0];
  if (V.length !== Wt.length) throw new Error("v og w må ha like mange tall."); const n = V.length;
  const Kt = Array(C + 1).fill(""), valg = Array(C + 1).fill(""), St = [];
  const snap = (l, note, c = {}, vars = {}) => St.push({l, note, arrs:[{n:"K", v:Kt.slice(), b:0, c}, {n:"valg (siste gjenstand)", v:valg.slice(), b:0, c}], vars});
  Kt[0] = 0; snap(1, "K[0] = 0.", {0: "hl"});
  for (let j = 1; j <= C; j++){
    snap(2, `j = ${j}.`, {[j]: "hl"}, {j});
    Kt[j] = Kt[j - 1]; valg[j] = "–"; snap(3, `j = ${j}: start med K[${j - 1}] = ${Kt[j]}.`, {[j]: "hl", [j - 1]: "src"}, {j});
    snap(4, "Prøv hver gjenstand som siste gjenstand i sekken.", {[j]: "hl"}, {j});
    for (let i = 1; i <= n; i++){
      if (Wt[i - 1] <= j && Kt[j - Wt[i - 1]] + V[i - 1] > Kt[j]){ snap(5, `Gjenstand ${i}: K[${j - Wt[i - 1]}] + ${V[i - 1]} = ${Kt[j - Wt[i - 1]] + V[i - 1]} > ${Kt[j]}.`, {[j]: "hl", [j - Wt[i - 1]]: "src"}, {j, i}); Kt[j] = Kt[j - Wt[i - 1]] + V[i - 1]; valg[j] = i; snap(6, `Gjenstand ${i}: K[${j - Wt[i - 1]}] + ${V[i - 1]} = ${Kt[j]}. Bedre.`, {[j]: "hl", [j - Wt[i - 1]]: "src"}, {j, i}); }
      else snap(5, Wt[i - 1] > j ? `Gjenstand ${i} (w = ${Wt[i - 1]}) får ikke plass.` : `Gjenstand ${i}: K[${j - Wt[i - 1]}] + ${V[i - 1]} = ${Kt[j - Wt[i - 1]] + V[i - 1]} ≤ ${Kt[j]}.`, {[j]: "hl", ...(Wt[i - 1] <= j ? {[j - Wt[i - 1]]: "src"} : {})}, {j, i});
    }
  }
  const tatt = []; let j = C; while (j > 0){ if (valg[j] === "–") j--; else { tatt.push(valg[j]); j -= Wt[valg[j] - 1]; } }
  snap(7, `return K[${C}] = ${Kt[C]}. Gjenstander: ${tatt.length ? tatt.join(", ") : "ingen"}.`, {[C]: "ok"});
  return St;
 }});

// ================= T07 =================
ny({id:"rekursiv-aktivitet", navn:"Recursive-Activity-Selector", t:"T07", ov:"7", blokker:["REC-ACT-SEL"],
 om:"Rekursiv versjon av grådig aktivitetsutvelgelse. Kalles med k = 0 og en tenkt aktivitet a₀ med f[0] = 0. Aktivitetene er sortert etter sluttid. Lysarkene kaller den Rec-Act-Sel.",
 kode:`REC-ACT-SEL(s, f, k, n)                // Recursive-Activity-Selector
1  m = k + 1
2  while m ≤ n and s[m] < f[k]          // hopp over dem som overlapper med a_k
3      m = m + 1
4  if m ≤ n
5      S = REC-ACT-SEL(s, f, m, n)
6      return {a_m} ∪ S
7  else return ∅`,
 inn:[{k:"s", lab:"Starttider s", def:"1 3 0 5 3 5 6 7 8 2 12", tilf:() => ""}, {k:"f", lab:"Sluttider f", def:"4 5 6 7 9 9 10 11 12 14 16", tilf:() => ""}],
 lag({s, f}){
  let Sv = tall(s, "s", {min: 0, max: 99, len: [1, 14]}), Fv = tall(f, "f", {min: 0, max: 99, len: [1, 14]});
  if (Sv.length !== Fv.length || Sv.some((x, i) => x >= Fv[i])) throw new Error("s og f må være like lange, med s < f for hver aktivitet.");
  const ord = Sv.map((_, i) => i).sort((a, b) => Fv[a] - Fv[b] || a - b); Sv = ord.map(i => Sv[i]); Fv = ord.map(i => Fv[i]);
  const n = Sv.length, A = [], St = [], stack = [];
  const snap = (l, note, k, m) => St.push({l, note, stack: stack.slice(), tid:{iv: Sv.map((x, i) => [x, Fv[i], A.includes(i + 1) ? "ok" : i + 1 === m ? "hl" : m && i + 1 < m && i + 1 > k ? "dim" : "", "a" + (i + 1)])}, lister:[{n:"Valgt", mengde:true, v:A.map(x => "a" + x)}], vars:{k, m: m ?? "–", "f[k]": k ? Fv[k - 1] : 0}});
  const rec = k => {
    stack.push(`REC-ACT-SEL(s, f, ${k}, ${n})`);
    let m = k + 1; snap(1, `m = ${m}.`, k, m);
    while (m <= n && Sv[m - 1] < (k ? Fv[k - 1] : 0)){ snap(2, `s[${m}] = ${Sv[m - 1]} < f[${k}] = ${k ? Fv[k - 1] : 0}: a${m} overlapper.`, k, m); m++; snap(3, `m = ${m}.`, k, m); }
    snap(2, m <= n ? `s[${m}] = ${Sv[m - 1]} ≥ f[${k}] = ${k ? Fv[k - 1] : 0}: a${m} er kompatibel.` : "m > n.", k, m);
    snap(4, m <= n ? `m = ${m} ≤ n.` : `m = ${m} > n = ${n}.`, k, m <= n ? m : null);
    if (m <= n){ A.push(m); snap(5, `Velg a${m} og fortsett rekursivt fra den.`, k, m); rec(m); snap(6, `return {a${m}} ∪ S.`, k, m); }
    else snap(7, "Ingen flere aktiviteter: return ∅.", k, null);
    stack.pop();
  };
  rec(0);
  snap(0, `Ferdig: {${A.map(x => "a" + x).join(", ")}}. Hver aktivitet undersøkes én gang, Θ(n).`, 0, null);
  return St;
 }});

function huffmanTre(par){
  const nodes = {}; let Q = [], o = 0;
  par.forEach(([c, fr]) => { nodes["L" + c] = {t: c, l: null, r: null, f: fr, o: o++}; Q.push("L" + c); });
  const sq = () => Q.sort((a, b) => nodes[a].f - nodes[b].f || nodes[a].o - nodes[b].o);
  const steg = [];
  for (let i = 1; i < par.length; i++){ sq(); const x = Q.shift(); sq(); const y = Q.shift(); const z = "z" + i; nodes[z] = {t: "", l: x, r: y, f: nodes[x].f + nodes[y].f, o: o++}; Q.push(z); steg.push([x, y, z]); }
  return {nodes, rot: Q[0], steg};
}
const avrund = x => Math.round(x * 1000) / 1000;
const parsePar = (f, des) => { const par = String(f).trim().split(/\s+/).map(x => x.split(":")).map(([c, v]) => [c, Number(v)]);
  if (par.length < 2 || par.length > 8 || par.some(([c, v]) => !c || !(v > 0) || (!des && !Number.isInteger(v))) || new Set(par.map(p => p[0])).size !== par.length) throw new Error(`Skriv 2–8 par på formen a:${des ? "0.5" : "45"} med ulike navn.`);
  return par; };

ny({id:"huffman-koding", navn:"Huffman: hente ut koder og kode tekst", t:"T07", ov:"7", blokker:["ENCODING", "ENCODE"],
 om:"Gitt et Huffman-tre: gå gjennom treet og samle kodene (venstre = 0, høyre = 1), og bruk tabellen til å kode en tekst (encoding og encode).",
 kode:`ENCODING(x, kode)                   // kalles med x = roten, kode = ""
1  if x.left == NIL                    // løvnode
2      tabell[x.character] = kode
3  else ENCODING(x.left, kode + "0")
4      ENCODING(x.right, kode + "1")

ENCODE(data, tabell)
1  bits = ""
2  for hvert tegn c i data
3      bits = bits + tabell[c]
4  return bits`,
 inn:[{k:"f", lab:"Frekvenser (bygger treet)", def:"n:2 a:1 b:1 e:3", tilf:() => "abcde".split("").map(c => c + ":" + R(1, 9)).join(" ")}, {k:"data", lab:"Tekst å kode", def:"bena", tilf:() => Array.from({length: 5}, () => "abcde"[R(0, 4)]).join("")}],
 lag({f, data}){
  const par = parsePar(f, false), {nodes, rot} = huffmanTre(par), D = String(data).trim();
  if (!D || D.length > 12 || [...D].some(c => !nodes["L" + c])) throw new Error("Teksten kan bare bruke tegn som har en frekvens (høyst 12 tegn).");
  const tab = {}, St = [], stack = [], vis = () => Object.fromEntries(Object.entries(nodes).map(([id, n]) => [id, {t: n.t || n.f, l: n.l, r: n.r}]));
  const snap = (b, l, note, c = {}, vars = {}, bits) => St.push({b, l, note, stack: stack.slice(), tre:{roots:[rot], nodes: vis(), c, bit: true}, tabs:[{n:"tabell", hj:"tegn", rh:["kode"], ch:par.map(p => p[0]), v:[par.map(p => tab[p[0]] ?? "")]}], lister: bits !== undefined ? [{n:"bits", v:[bits || "\"\""]}] : [], vars});
  const ferdig = {};
  const enc = (x, kode) => {
    stack.push(`ENCODING(${nodes[x].t || "·"}, "${kode}")`);
    if (nodes[x].l === null){ snap("ENCODING", 1, `Løvnode «${nodes[x].t}».`, {...ferdig, [x]: "aktiv"}, {kode}); tab[nodes[x].t] = kode; ferdig[x] = "ok"; snap("ENCODING", 2, `tabell[${nodes[x].t}] = "${kode}".`, {...ferdig, [x]: "hl"}, {kode}); }
    else { snap("ENCODING", 1, "Intern node.", {...ferdig, [x]: "aktiv"}, {kode}); snap("ENCODING", 3, `Gå til venstre med kode "${kode}0".`, {...ferdig, [x]: "aktiv"}, {kode}); enc(nodes[x].l, kode + "0"); snap("ENCODING", 4, `Gå til høyre med kode "${kode}1".`, {...ferdig, [x]: "aktiv"}, {kode}); enc(nodes[x].r, kode + "1"); }
    stack.pop();
  };
  enc(rot, ""); stack.length = 0;
  let bits = ""; snap("ENCODE", 1, "bits = \"\".", {}, {}, bits);
  for (const c of D){ snap("ENCODE", 2, `c = «${c}».`, {["L" + c]: "hl"}, {c}, bits); bits += tab[c]; snap("ENCODE", 3, `Legg til "${tab[c]}".`, {["L" + c]: "hl"}, {c}, bits); }
  snap("ENCODE", 4, `return "${bits}" (${bits.length} bit mot ${8 * D.length} med 8 bit per tegn). Ingen kode er prefiks av en annen, så det kan dekodes entydig.`, {}, {}, bits);
  return St;
 }});

ny({id:"beslutningstre", navn:"Optimalt beslutningstre", t:"T07", ov:"7", blokker:["BUILD-DECISION-TREE"],
 om:"Minimer forventet antall ja/nei-spørsmål: det er samme problem som Huffman-koding, med sannsynligheter i stedet for frekvenser (build_decision_tree). 0 = ja (venstre), 1 = nei (høyre).",
 kode:`BUILD-DECISION-TREE(beslutninger)
1  Q = min-prioritetskø med beslutningene, nøkkel = sannsynlighet
2  for i = 1 to n − 1
3      x = EXTRACT-MIN(Q);  y = EXTRACT-MIN(Q)
4      INSERT(Q, ny node z med z.left = x, z.right = y, z.p = x.p + y.p)
5  return kodene fra roten EXTRACT-MIN(Q), som i ENCODING`,
 inn:[{k:"p", lab:"Beslutninger (navn:sannsynlighet)", def:"a:0.4 b:0.2 c:0.2 d:0.1 e:0.1", tilf:() => { const v = Array.from({length: 5}, () => R(1, 9)), s = v.reduce((x, y) => x + y, 0); return "abcde".split("").map((c, i) => c + ":" + avrund(v[i] / s)).join(" "); }}],
 lag({p}){
  const par = parsePar(p, true), {nodes, rot, steg} = huffmanTre(par), St = [], laget = new Set();
  const synlig = () => { const har = new Set(); steg.forEach(([x, y, z]) => { if (laget.has(z)){ har.add(x); har.add(y); } }); return Object.keys(nodes).filter(id => (id[0] === "L" || laget.has(id)) && !har.has(id)); };
  const vis = c => ({roots: synlig(), nodes: Object.fromEntries(Object.entries(nodes).filter(([id]) => id[0] === "L" || laget.has(id)).map(([id, n]) => [id, {t: n.t || avrund(n.f), l: n.l, r: n.r, u: n.t ? avrund(n.f) : ""}])), c, bit: true});
  const snap = (l, note, c = {}, vars = {}) => St.push({l, note, tre: vis(c), lister:[{n:"Q", v: synlig().sort((a, b) => nodes[a].f - nodes[b].f).map(id => (nodes[id].t || "z") + ":" + avrund(nodes[id].f))}], vars});
  snap(1, `Q inneholder ${par.length} beslutninger.`, {}, {n: par.length});
  steg.forEach(([x, y, z], i) => {
    snap(2, `i = ${i + 1}.`, {}, {i: i + 1});
    snap(3, `De to minst sannsynlige: ${nodes[x].t || "z"} (${avrund(nodes[x].f)}) og ${nodes[y].t || "z"} (${avrund(nodes[y].f)}).`, {[x]: "hl", [y]: "hl"}, {i: i + 1});
    laget.add(z); snap(4, `Slå dem sammen under et nytt spørsmål med sannsynlighet ${avrund(nodes[z].f)}.`, {[z]: "aktiv"}, {i: i + 1});
  });
  const kode = {}; const walk = (id, s) => { const nd = nodes[id]; if (nd.l === null){ kode[nd.t] = s || "0"; return; } walk(nd.l, s + "0"); walk(nd.r, s + "1"); }; walk(rot, "");
  const fv = par.reduce((s, [c, v]) => s + v * kode[c].length, 0) / par.reduce((s, [, v]) => s + v, 0);
  snap(5, `Svar: ${par.map(([c]) => c + " = \"" + kode[c] + "\"").join(", ")}. Forventet ${avrund(fv)} spørsmål.`, {[rot]: "ok"});
  return St;
 }});

ny({id:"kontinuerlig-ryggsekk", navn:"Kontinuerlig ryggsekk", t:"T07", ov:"6", blokker:["FRACTIONAL-KNAPSACK"],
 om:"Når man kan ta en del av en gjenstand, er det grådige valget riktig: ta mest mulig av det som har høyest verdi per vektenhet. O(n lg n) for sorteringen.",
 kode:`FRACTIONAL-KNAPSACK(v, w, n, W)
1  sorter gjenstandene synkende etter v[i]/w[i]       // O(n lg n)
2  rest = W;  verdi = 0
3  for hver gjenstand i i denne rekkefølgen
4      if rest == 0: break
5      andel = min(1, rest / w[i])
6      verdi = verdi + andel · v[i];  rest = rest − andel · w[i]
7  return verdi`,
 inn:[{k:"v", lab:"Verdier v", def:"60 100 120", tilf:() => tilf(4, 10, 99)}, {k:"w", lab:"Vekter w", def:"10 20 30", tilf:() => tilf(4, 5, 30)}, {k:"W", lab:"Kapasitet W", def:"50", tilf:() => String(R(20, 60))}],
 lag({v, w, W}){
  const V = tall(v, "v", {min: 0, max: 999, len: [1, 8]}), Wt = tall(w, "w", {min: 1, max: 999, len: [1, 8]}), C = tall(W, "W", {min: 0, max: 999, len: [1, 1]})[0];
  if (V.length !== Wt.length) throw new Error("v og w må ha like mange tall.");
  const ord = V.map((_, i) => i).sort((a, b) => V[b] / Wt[b] - V[a] / Wt[a] || a - b), St = [], andel = Array(V.length).fill("");
  let rest = C, verdi = 0;
  const snap = (l, note, i = null) => St.push({l, note, tabs:[{n:"Gjenstander", hj:"", rh:["v", "w", "v/w", "andel tatt"], ch:ord.map(x => x + 1), v:[ord.map(x => V[x]), ord.map(x => Wt[x]), ord.map(x => avrund(V[x] / Wt[x])), ord.map(x => andel[x])], c: i === null ? {} : Object.fromEntries([0, 1, 2, 3].map(r => [r + "," + ord.indexOf(i), "hl"]))}], vars:{rest: avrund(rest), verdi: avrund(verdi)}});
  snap(1, `Sortert etter verdi per vekt: ${ord.map(x => x + 1).join(", ")}.`);
  snap(2, `rest = ${C}, verdi = 0.`);
  for (const i of ord){
    snap(3, `Gjenstand ${i + 1}.`, i);
    if (rest === 0){ snap(4, "Sekken er full."); break; }
    const a = Math.min(1, rest / Wt[i]); andel[i] = avrund(a);
    snap(5, a === 1 ? "Hele gjenstanden får plass: andel = 1." : `Bare ${avrund(rest)} av ${Wt[i]} får plass: andel = ${avrund(a)}.`, i);
    verdi += a * V[i]; rest -= a * Wt[i]; snap(6, `verdi = ${avrund(verdi)}, rest = ${avrund(rest)}.`, i);
  }
  snap(7, `return ${avrund(verdi)}. For 0-1-ryggsekken virker ikke denne grådige strategien.`);
  return St;
 }});

ny({id:"mynter", navn:"Grådig veksling (mynter)", t:"T07", ov:"7", blokker:["GREEDY-COINS"],
 om:"Betal beløpet med den største mynten som ikke er for stor, igjen og igjen. Det er optimalt for noen myntsystemer, men ikke alle. Svaret sammenlignes med det optimale (fra dynamisk programmering).",
 kode:`GREEDY-COINS(V, b)                    // myntverdier V, beløp b
1  sorter V synkende;  mynter = ⟨⟩
2  for hver v ∈ V
3      while v ≤ b
4          legg v til i mynter;  b = b − v
5  return mynter`,
 inn:[{k:"V", lab:"Myntverdier", def:"1 3 4", tilf:() => [1, ...unike(3, 2, 12)].join(" ")}, {k:"b", lab:"Beløp", def:"6", tilf:() => String(R(5, 30))}],
 lag({V, b}){
  const Vv = [...new Set(tall(V, "Myntverdier", {min: 1, max: 500, len: [1, 8]}))].sort((x, y) => y - x), B0 = tall(b, "Beløp", {min: 0, max: 999, len: [1, 1]})[0];
  if (!Vv.includes(1)) throw new Error("Ta med mynten 1, så alle beløp kan betales.");
  const St = [], m = []; let rest = B0;
  const snap = (l, note, v = null) => St.push({l, note, arrs:[{n:"V (synkende)", v:Vv, c: v === null ? {} : {[Vv.indexOf(v) + 1]: "hl"}}], lister:[{n:"mynter", v: m.slice()}], vars:{b: rest, "antall": m.length}});
  snap(1, `Sorter myntene synkende. Beløp ${B0}.`);
  for (const v of Vv){
    snap(2, `v = ${v}.`, v);
    while (v <= rest){ snap(3, `${v} ≤ ${rest}.`, v); m.push(v); rest -= v; snap(4, `Bruk ${v}: resten er ${rest}.`, v); }
    snap(3, `${v} > ${rest}: neste mynt.`, v);
  }
  const opt = Array(B0 + 1).fill(Infinity); opt[0] = 0; for (let x = 1; x <= B0; x++) for (const v of Vv) if (v <= x) opt[x] = Math.min(opt[x], opt[x - v] + 1);
  snap(5, `Grådig: ${m.length} mynter (${m.join(" + ") || "ingen"}). Optimalt: ${opt[B0]}. ${m.length === opt[B0] ? "Her ble grådig optimalt." : "Grådig er ikke optimalt for dette myntsystemet!"}`);
  return St;
 }});

ny({id:"bronnbygging", navn:"Brønnbygging", t:"T07", ov:"7", blokker:["PLACE-WELLS"],
 om:"Landsbyer langs en vei, og ingen kan gå lenger enn r til en brønn. Grådig: plasser hver brønn så langt til høyre som mulig, men slik at den første udekkede landsbyen når den. O(n lg n).",
 kode:`PLACE-WELLS(x, n, r)
1  sorter x stigende;  brønner = ⟨⟩;  i = 1
2  while i ≤ n
3      p = x[i] + r                    // lengst til høyre som x[i] når
4      legg p til i brønner
5      while i ≤ n and x[i] ≤ p + r
6          i = i + 1                   // landsby i dekkes av brønnen i p
7  return brønner`,
 inn:[{k:"x", lab:"Avstander til landsbyene", def:"1 2 6 7 9 14 15 21", tilf:() => unike(8, 0, 30).join(" ")}, {k:"r", lab:"Maks avstand r", def:"2", tilf:() => String(R(1, 4))}],
 lag({x, r}){
  const X = tall(x, "x", {min: 0, max: 999, len: [1, 12]}).sort((a, b) => a - b), rr = tall(r, "r", {min: 0, max: 99, len: [1, 1]})[0], n = X.length, St = [], br = [], dekket = {};
  let i = 1;
  const snap = (l, note, ek = {}) => St.push({l, note, arrs:[{n:"x (sortert)", v:X, p:{i: i <= n ? i : null}, c:{...dekket, ...(ek.c || {})}}], lister:[{n:"brønner", v: br.slice()}], vars:{r: rr, i, ...(ek.vars || {})}});
  snap(1, "Landsbyene sortert. Grønne er dekket.");
  for (;;){
    snap(2, i <= n ? `Landsby ${i} (x = ${X[i - 1]}) er ikke dekket.` : "Alle er dekket.");
    if (i > n) break;
    const p = X[i - 1] + rr; snap(3, `p = ${X[i - 1]} + ${rr} = ${p}.`, {c:{[i]: "hl"}, vars:{p}});
    br.push(p); snap(4, `Bygg brønn i ${p}. Den dekker [${p - rr}, ${p + rr}].`, {c:{[i]: "hl"}, vars:{p}});
    while (i <= n && X[i - 1] <= p + rr){ snap(5, `x[${i}] = ${X[i - 1]} ≤ ${p} + ${rr} = ${p + rr}.`, {c:{[i]: "hl"}, vars:{p}}); dekket[i] = "ok"; i++; snap(6, `Landsby ${i - 1} er dekket.`, {vars:{p}}); }
    snap(5, i <= n ? `x[${i}] = ${X[i - 1]} > ${p + rr}: ikke dekket av denne brønnen.` : "Ingen flere landsbyer.", {vars:{p}});
  }
  snap(7, `${br.length} brønner: ${br.join(", ")}. Bevis: den første brønnen kan alltid flyttes til ${X[0] + rr} uten å miste noen landsby.`);
  return St;
 }});
})();
