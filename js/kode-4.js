// Kodevisualisering, del 4: prosedyrer fra forelesningslysarkene som ikke var med fra før.
// Pseudokoden følger CLRS (4. utg.) og lysarkene, skrevet med egne ord; kode.js må være lastet først.
(function(){
"use strict";
const K = window.__KV; if (!K) return;
const {fmt, R, kopi, tall, tilf, unike, heapTre, heapify, noder, adj, vektt, sirkel} = K.h, ny = K.ny;
const sjekk = (b, m) => { if (!b) throw new Error("Intern feil: " + m); };
const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const sortert = a => a.every((x, k) => !k || a[k - 1] <= x);
const ops = (s, maks) => { const o = String(s).trim().split(/\s+/).filter(Boolean); if (!o.length || o.length > maks) throw new Error(`Bruk 1–${maks} operasjoner.`); return o; };

// Lomuto-partisjon med linjenumrene til PARTITION i teorien (T03). a er 1-indeksert.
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
function partStille(a, p, r){ const x = a[r]; let i = p - 1; for (let j = p; j < r; j++) if (a[j] <= x){ i++; [a[i], a[j]] = [a[j], a[i]]; } [a[i + 1], a[r]] = [a[r], a[i + 1]]; return i + 1; }

// ================= T02 (forelesning 2) =================
ny({id:"stakk", navn:"Stakk: Push og Pop", t:"T02", fl:"2", blokker:["STACK-EMPTY", "PUSH", "POP"],
 om:"En stakk lagret i en tabell S[1..n]. S.top peker på det øverste elementet. Sist inn, først ut (LIFO). Alle operasjoner tar O(1).",
 kode:`STACK-EMPTY(S)
1  if S.top == 0
2      return TRUE
3  else return FALSE

PUSH(S, x)
1  if S.top == S.size
2      error "overflyt"
3  S.top = S.top + 1
4  S[S.top] = x

POP(S)
1  if STACK-EMPTY(S)
2      error "underflyt"
3  S.top = S.top − 1
4  return S[S.top + 1]`,
 inn:[{k:"ops", lab:"Operasjoner (tall = PUSH, - = POP)", def:"4 7 - 2 9 - - 5", tilf:() => { let s = [], m = 0; for (let t = 0; t < 8; t++){ if (m && Math.random() < .4){ s.push("-"); m--; } else { s.push(R(1, 20)); m++; } } return s.join(" "); }}, {k:"n", lab:"S.size", def:"5", tilf:() => "8"}],
 lag({ops: o, n}){
  const op = ops(o, 14), size = tall(n, "S.size", {min: 1, max: 10, len: [1, 1]})[0], S = Array(size).fill(""), St = [], ut = [], stack = []; let top = 0;
  const snap = (b, l, note, hl = null) => { const c = {}; for (let k = top + 1; k <= size; k++) c[k] = "dim"; if (hl) c[hl] = "hl"; St.push({b, l, note, stack: stack.slice(), arrs:[{n:"S", v:S.slice(), p:{top: top || null}, c}], lister:[{n:"Popet", v:ut.slice()}], vars:{"S.top": top, "S.size": size}}); };
  snap("PUSH", 0, "Tom stakk. Grå celler er ikke en del av stakken.");
  for (const x of op){
    if (x === "-"){
      stack.push("POP(S)"); snap("POP", 1, "Er stakken tom?"); stack.push("STACK-EMPTY(S)");
      if (!top){ snap("STACK-EMPTY", 1, "S.top = 0."); snap("STACK-EMPTY", 2, "return TRUE."); stack.pop(); snap("POP", 2, "Underflyt!"); throw new Error("POP på tom stakk."); }
      snap("STACK-EMPTY", 1, `S.top = ${top} ≠ 0.`); snap("STACK-EMPTY", 3, "return FALSE."); stack.pop();
      top--; snap("POP", 3, `S.top = ${top}.`, top + 1);
      ut.push(S[top]); snap("POP", 4, `return S[${top + 1}] = ${S[top]}. Verdien står igjen i tabellen, men er ikke lenger i stakken.`, top + 1); stack.pop();
    } else {
      const v = Number(x); if (!Number.isInteger(v)) throw new Error(`Ukjent operasjon «${x}».`);
      stack.push(`PUSH(S, ${v})`);
      if (top === size){ snap("PUSH", 1, `S.top = S.size = ${size}.`); snap("PUSH", 2, "Overflyt!"); throw new Error(`Stakken er full (${size}).`); }
      snap("PUSH", 1, `S.top = ${top} < ${size}: plass.`);
      top++; snap("PUSH", 3, `S.top = ${top}.`, top);
      S[top - 1] = v; snap("PUSH", 4, `S[${top}] = ${v}.`, top); stack.pop();
    }
  }
  snap("PUSH", 0, `Ferdig. Stakken (bunn → topp): ⟨${S.slice(0, top).join(", ")}⟩.`);
  return St;
 }});

ny({id:"lenket-liste", navn:"Dobbeltlenket liste", t:"T02", fl:"2", blokker:["LIST-SEARCH", "LIST-PREPEND", "LIST-INSERT", "LIST-DELETE"],
 om:"Hvert element har next og prev. Innsetting og sletting er O(1) når vi har en peker til elementet, men søk tar Θ(n).",
 kode:`LIST-SEARCH(L, k)
1  x = L.head
2  while x ≠ NIL and x.key ≠ k
3      x = x.next
4  return x

LIST-PREPEND(L, x)
1  x.next = L.head
2  x.prev = NIL
3  if L.head ≠ NIL
4      L.head.prev = x
5  L.head = x

LIST-INSERT(x, y)                      // sett inn x rett etter y
1  x.next = y.next
2  x.prev = y
3  if y.next ≠ NIL
4      y.next.prev = x
5  y.next = x

LIST-DELETE(L, x)
1  if x.prev ≠ NIL
2      x.prev.next = x.next
3  else L.head = x.next
4  if x.next ≠ NIL
5      x.next.prev = x.prev`,
 inn:[{k:"ops", lab:"Operasjoner (+k = prepend, k>y = sett inn k etter y, ?k = søk, -k = slett)", def:"+9 +4 +16 1>4 ?4 -16 ?7", tilf:() => `+${R(1, 9)} +${R(10, 19)} +${R(20, 29)} ?${R(1, 29)}`}],
 lag({ops: o}){
  const op = ops(o, 10), L = [], St = [];
  const snap = (b, l, note, hl = null, ek = {}) => St.push({b, l, note, kjeder:{n:"L (dobbeltlenket, hver pil går begge veier)", rader:[{lab:"L.head", v:L.map(String), hl}]}, lister: ek.ny !== undefined ? [{n:"Nytt element x", v:[ek.ny]}] : [], vars: ek.vars || {}});
  const sok = k => { const B = "LIST-SEARCH"; snap(B, 1, `x = L.head${L.length ? ` (${L[0]})` : " = NIL"}.`, L.length ? 0 : null, {vars:{k}}); let i = 0;
    while (i < L.length && L[i] !== k){ snap(B, 2, `${L[i]} ≠ ${k}.`, i, {vars:{k}}); i++; snap(B, 3, i < L.length ? `x = x.next (${L[i]}).` : "x = x.next = NIL.", i < L.length ? i : null, {vars:{k}}); }
    snap(B, 2, i < L.length ? `x.key = ${k}: funnet.` : "x = NIL: løkka stopper.", i < L.length ? i : null, {vars:{k}});
    snap(B, 4, i < L.length ? `return elementet med nøkkel ${k} (${i + 1} sammenligninger).` : `return NIL: ${k} finnes ikke.`, i < L.length ? i : null, {vars:{k}}); return i < L.length ? i : -1; };
  snap("LIST-SEARCH", 0, "Tom liste.");
  for (const x of op){
    let q;
    if ((q = x.match(/^\+(\d+)$/))){ const v = +q[1], B = "LIST-PREPEND";
      snap(B, 1, `x.next = L.head${L.length ? ` (${L[0]})` : " = NIL"}.`, null, {ny: v}); snap(B, 2, "x.prev = NIL.", null, {ny: v});
      if (L.length){ snap(B, 3, "L.head ≠ NIL.", 0, {ny: v}); snap(B, 4, `Det gamle hodet (${L[0]}) får prev = x.`, 0, {ny: v}); } else snap(B, 3, "Lista er tom.", null, {ny: v});
      L.unshift(v); snap(B, 5, `L.head = x: ${v} står først. O(1).`, 0); }
    else if ((q = x.match(/^(\d+)>(\d+)$/))){ const v = +q[1], y = +q[2], i = L.indexOf(y), B = "LIST-INSERT"; if (i < 0) throw new Error(`${y} finnes ikke i lista.`);
      snap(B, 1, `x.next = y.next${i + 1 < L.length ? ` (${L[i + 1]})` : " = NIL"}.`, i, {ny: v}); snap(B, 2, `x.prev = y (${y}).`, i, {ny: v});
      if (i + 1 < L.length){ snap(B, 3, "y.next ≠ NIL.", i, {ny: v}); snap(B, 4, `${L[i + 1]}.prev = x.`, i + 1, {ny: v}); } else snap(B, 3, "y er sist i lista.", i, {ny: v});
      L.splice(i + 1, 0, v); snap(B, 5, `y.next = x: ${v} står etter ${y}. O(1).`, i + 1); }
    else if ((q = x.match(/^\?(\d+)$/))) sok(+q[1]);
    else if ((q = x.match(/^-(\d+)$/))){ const k = +q[1], i = sok(k), B = "LIST-DELETE"; if (i < 0) continue;
      if (i > 0){ snap(B, 1, "x.prev ≠ NIL.", i); snap(B, 2, `x.prev (${L[i - 1]}).next = x.next.`, i - 1); } else { snap(B, 1, "x er hodet (x.prev = NIL).", i); snap(B, 3, `L.head = x.next${L.length > 1 ? ` (${L[1]})` : " = NIL"}.`, i); }
      if (i + 1 < L.length){ snap(B, 4, "x.next ≠ NIL.", i); snap(B, 5, `x.next (${L[i + 1]}).prev = x.prev.`, i + 1); } else snap(B, 4, "x var sist.", i);
      L.splice(i, 1); snap(B, 0, `${k} er tatt ut. Selve slettingen er O(1), men vi brukte LIST-SEARCH for å finne den.`); }
    else throw new Error(`Ukjent operasjon «${x}».`);
  }
  snap("LIST-SEARCH", 0, `Ferdig: L = ⟨${L.join(", ")}⟩.`);
  return St;
 }});

ny({id:"direkte-adressering", navn:"Direkte adressering", t:"T02", fl:"2", blokker:["DIRECT-ADDRESS-SEARCH", "DIRECT-ADDRESS-INSERT", "DIRECT-ADDRESS-DELETE"],
 om:"Når nøklene er små heltall fra et univers U = {0, …, m − 1}, kan nøkkelen brukes rett som indeks. Alle operasjoner er O(1), men tabellen må ha én plass per mulig nøkkel.",
 kode:`DIRECT-ADDRESS-SEARCH(T, k)
1  return T[k]

DIRECT-ADDRESS-INSERT(T, x)
1  T[x.key] = x

DIRECT-ADDRESS-DELETE(T, x)
1  T[x.key] = NIL`,
 inn:[{k:"ops", lab:"Operasjoner (+k sett inn, ?k søk, -k slett), nøkler 0–9", def:"+3 +7 +0 ?7 ?5 -3 ?3", tilf:() => `+${R(0, 9)} +${R(0, 9)} ?${R(0, 9)} -${R(0, 9)}`}],
 lag({ops: o}){
  const op = ops(o, 10), T = Array(10).fill("NIL"), St = [];
  const snap = (b, l, note, k = null) => St.push({b, l, note, arrs:[{n:"T[0..9]", v:T.slice(), b:0, c: k === null ? {} : {[k]: "hl"}}]});
  snap("DIRECT-ADDRESS-INSERT", 0, "Tom tabell: alle plasser er NIL.");
  for (const x of op){ const q = x.match(/^([+?-])(\d)$/); if (!q) throw new Error(`Ukjent operasjon «${x}». Bruk +k, ?k eller -k med k = 0–9.`); const k = +q[2];
    if (q[1] === "+"){ T[k] = "x" + k; snap("DIRECT-ADDRESS-INSERT", 1, `T[${k}] = elementet med nøkkel ${k}.`, k); }
    else if (q[1] === "?") snap("DIRECT-ADDRESS-SEARCH", 1, `return T[${k}] = ${T[k]}.`, k);
    else { T[k] = "NIL"; snap("DIRECT-ADDRESS-DELETE", 1, `T[${k}] = NIL.`, k); } }
  snap("DIRECT-ADDRESS-SEARCH", 0, "Når universet er stort, men få nøkler brukes, bruker vi heller en hashtabell med Θ(n) plasser.");
  return St;
 }});

ny({id:"multipop", navn:"Multipop (amortisert analyse)", t:"T02", fl:"2", blokker:["MULTIPOP"],
 om:"MULTIPOP kan koste opptil n, men hvert element kan bare poppes én gang etter at det er pushet. n operasjoner koster derfor til sammen O(n), altså O(1) amortisert per operasjon (aggregatmetoden).",
 kode:`MULTIPOP(S, k)
1  while not STACK-EMPTY(S) and k > 0
2      POP(S)
3      k = k − 1`,
 inn:[{k:"ops", lab:"Operasjoner (p = push, mk = multipop k)", def:"p p p p m2 p p m5 p m1", tilf:() => Array.from({length: 10}, () => Math.random() < .6 ? "p" : "m" + R(1, 4)).join(" ")}],
 lag({ops: o}){
  const op = ops(o, 16), S = [], St = []; let tot = 0, nr = 0, pushet = 0;
  const snap = (l, note, ek = {}) => St.push({l, note, arrs:[{n:"S (bunn → topp)", v: S.length ? S.slice() : [""], uten: true, c: ek.c || {}}], vars:{"operasjoner": nr, "faktisk kostnad totalt": tot, "2 · operasjoner": 2 * nr, ...(ek.vars || {})}});
  snap(0, "Kostnad: PUSH og POP koster 1 hver.");
  for (const x of op){
    nr++;
    if (x === "p"){ pushet++; S.push("e" + pushet); tot++; snap(0, `PUSH: koster 1.`, {c:{[S.length]: "hl"}}); continue; }
    const q = x.match(/^m(\d+)$/); if (!q) throw new Error(`Ukjent operasjon «${x}».`); let k = +q[1];
    for (;;){ const ok = S.length && k > 0; snap(1, ok ? `Stakken er ikke tom og k = ${k} > 0.` : S.length ? "k = 0: ferdig." : "Stakken er tom: ferdig.", {c: S.length ? {[S.length]: "hl"} : {}, vars:{k}}); if (!ok) break;
      S.pop(); tot++; snap(2, "POP: koster 1.", {vars:{k}}); k--; snap(3, `k = ${k}.`, {vars:{k}}); }
  }
  sjekk(tot <= 2 * nr, "aggregatgrense");
  snap(0, `Totalt ${tot} ≤ 2 · ${nr} = ${2 * nr}. Hvert element poppes høyst én gang per push, så snittet per operasjon er O(1) selv om én MULTIPOP kan være dyr.`);
  return St;
 }});

ny({id:"dynamisk-tabell", navn:"Dynamisk tabell (dobling)", t:"T02", fl:"2", blokker:["TABLE-INSERT"],
 om:"Når tabellen er full, lages en ny med dobbel størrelse og alt kopieres over. Én innsetting kan koste Θ(n), men n innsettinger koster til sammen under 3n, altså O(1) amortisert.",
 kode:`TABLE-INSERT(T, x)
1  if T.size == 0
2      T.table = ny tabell med 1 plass
3      T.size = 1
4  if T.num == T.size
5      A = ny tabell med 2 · T.size plasser
6      kopier alle elementene i T.table over i A     // T.num kopieringer
7      frigjør T.table
8      T.table = A
9      T.size = 2 · T.size
10 sett inn x i T.table
11 T.num = T.num + 1`,
 inn:[{k:"n", lab:"Antall innsettinger", def:"9", tilf:() => String(R(5, 16))}],
 lag({n}){
  const N = tall(n, "Antall", {min: 1, max: 20, len: [1, 1]})[0], St = []; let tab = [], size = 0, num = 0, tot = 0, ny2 = null;
  const snap = (l, note, ek = {}) => St.push({l, note, arrs:[{n:`T.table (size = ${size})`, v: tab.length ? tab.slice() : [""], c: ek.c || {}}, ...(ny2 ? [{n:"A (ny tabell)", v: ny2.slice(), c: ek.ca || {}}] : [])], vars:{"T.num": num, "T.size": size, "kostnad nå": ek.k ?? "–", "kostnad totalt": tot, "3 · num": 3 * num}});
  snap(0, "Tom tabell.");
  for (let i = 1; i <= N; i++){
    const x = "x" + i;
    if (size === 0){ snap(1, "T.size = 0."); tab = [""]; snap(2, "Lag en tabell med 1 plass."); size = 1; snap(3, "T.size = 1."); }
    else snap(1, `T.size = ${size} ≠ 0.`);
    let k = 1;
    if (num === size){ snap(4, `Tabellen er full (${num} = ${size}).`); ny2 = Array(2 * size).fill(""); snap(5, `Ny tabell A med ${2 * size} plasser.`);
      for (let t = 0; t < num; t++) ny2[t] = tab[t]; k += num;
      snap(6, `Kopier ${num} elementer: koster ${num}.`, {ca:Object.fromEntries(Array.from({length: num}, (_, t) => [t + 1, "src"])), k});
      tab = []; snap(7, "Frigjør den gamle tabellen.", {k});
      tab = ny2; ny2 = null; snap(8, "T.table = A.", {k});
      size *= 2; snap(9, `T.size = ${size}.`, {k}); }
    else snap(4, `Plass ledig (${num} < ${size}).`);
    tab[num] = x; snap(10, `Sett inn ${x}.`, {c:{[num + 1]: "hl"}, k});
    num++; tot += k; snap(11, `T.num = ${num}. Denne innsettingen kostet ${k}.`, {c:{[num]: "hl"}, k});
  }
  sjekk(tot < 3 * N, "3n-grensen");
  snap(0, `Totalt ${tot} < 3 · ${N} = ${3 * N}. Kopieringene summerer til 1 + 2 + 4 + … < 2n.`);
  return St;
 }});

ny({id:"randomized-quicksort", navn:"Randomized-Quicksort", t:"T03", fl:"3", blokker:["RANDOMIZED-QUICKSORT", "RANDOMIZED-PARTITION", "PARTITION"],
 om:"Som Quicksort, men pivoten velges tilfeldig. Da er forventet kjøretid Θ(n lg n) for alle input, også sortert input. Bytt frø for å se andre valg.",
 kode:`RANDOMIZED-PARTITION(A, p, r)
1  i = RANDOM(p, r)
2  bytt A[r] og A[i]
3  return PARTITION(A, p, r)

RANDOMIZED-QUICKSORT(A, p, r)
1  if p < r
2      q = RANDOMIZED-PARTITION(A, p, r)
3      RANDOMIZED-QUICKSORT(A, p, q − 1)
4      RANDOMIZED-QUICKSORT(A, q + 1, r)`,
 inn:[{k:"A", lab:"Tabell A", def:"1 2 3 4 5 6 7 8", tilf:() => tilf(8, 1, 20)}, {k:"seed", lab:"Frø", def:"3", tilf:() => String(R(1, 999))}],
 lag({A, seed}){
  const a = [null, ...tall(A, "A", {len: [1, 10]})], n = a.length - 1, rand = rng(tall(seed, "Frø", {min: 0, max: 99999, len: [1, 1]})[0]), St = [], stack = [], ferdig = new Set();
  const snap = (b, l, note, p, r, c = {}, vars = {}) => { const cc = {}; for (let k = 1; k <= n; k++){ if (ferdig.has(k)) cc[k] = "ok"; else if (k < p || k > r) cc[k] = "dim"; } Object.assign(cc, c);
    St.push({b, l, note, stack: stack.slice(), arrs:[{n:"A", v:a.slice(1), p:{p: p <= n ? p : null, r: r >= 1 ? r : null}, c: cc}], vars:{p, r, ...vars}}); };
  const qs = (p, r) => {
    stack.push(`RANDOMIZED-QUICKSORT(A, ${p}, ${r})`);
    if (p < r){
      snap("RANDOMIZED-QUICKSORT", 1, `p = ${p} < r = ${r}.`, p, r);
      snap("RANDOMIZED-QUICKSORT", 2, "Kall RANDOMIZED-PARTITION.", p, r); stack.push(`RANDOMIZED-PARTITION(A, ${p}, ${r})`);
      const i = p + Math.floor(rand() * (r - p + 1)); snap("RANDOMIZED-PARTITION", 1, `i = RANDOM(${p}, ${r}) = ${i}: pivot ${a[i]}.`, p, r, {[i]: "piv"});
      [a[i], a[r]] = [a[r], a[i]]; snap("RANDOMIZED-PARTITION", 2, `Bytt A[${r}] og A[${i}]: pivoten står bakerst.`, p, r, {[r]: "piv"});
      snap("RANDOMIZED-PARTITION", 3, "Vanlig PARTITION.", p, r, {[r]: "piv"}); stack.push(`PARTITION(A, ${p}, ${r})`);
      const q = partisjon(a, p, r, (l, note, c, v) => snap("PARTITION", l, note, p, r, c, v)); stack.pop(); stack.pop(); ferdig.add(q);
      snap("RANDOMIZED-QUICKSORT", 3, `q = ${q}. Sorter A[${p}..${q - 1}].`, p, r, {}, {q}); qs(p, q - 1);
      snap("RANDOMIZED-QUICKSORT", 4, `Sorter A[${q + 1}..${r}].`, p, r, {}, {q}); qs(q + 1, r);
    } else { if (p === r) ferdig.add(p); snap("RANDOMIZED-QUICKSORT", 1, p === r ? "Ett element." : "Tom del.", p, r); }
    stack.pop();
  };
  qs(1, n); sjekk(sortert(a.slice(1)), "ikke sortert");
  snap("RANDOMIZED-QUICKSORT", 0, `Ferdig: ⟨${a.slice(1).join(", ")}⟩. Prøv vanlig Quicksort på sortert input til sammenligning: der blir hver deling så skjev som mulig.`, 1, n);
  return St;
 }});

// ================= T04 (forelesning 4) =================
ny({id:"randomized-select", navn:"Randomized-Select", t:"T04", fl:"4", blokker:["RANDOMIZED-SELECT", "RANDOMIZED-PARTITION"],
 om:"Finn det i-te minste elementet uten å sortere: partisjoner rundt en tilfeldig pivot og fortsett bare i den delen svaret ligger i. Forventet Θ(n), verste tilfelle Θ(n²). Lysarkene kaller den Rand-Sel.",
 kode:`RANDOMIZED-SELECT(A, p, r, i)          // «Rand-Sel» på lysarkene
1  if p == r
2      return A[p]
3  q = RANDOMIZED-PARTITION(A, p, r)
4  k = q − p + 1                         // pivotens rang i A[p..r]
5  if i == k
6      return A[q]
7  elseif i < k
8      return RANDOMIZED-SELECT(A, p, q − 1, i)
9  else return RANDOMIZED-SELECT(A, q + 1, r, i − k)

RANDOMIZED-PARTITION(A, p, r)
1  i = RANDOM(p, r)
2  bytt A[r] og A[i]
3  return PARTITION(A, p, r)`,
 inn:[{k:"A", lab:"Tabell A", def:"7 2 9 4 1 8 5 3 6", tilf:() => unike(9, 1, 40).join(" ")}, {k:"i", lab:"i (rang)", def:"5", tilf:() => String(R(1, 9))}, {k:"seed", lab:"Frø", def:"1", tilf:() => String(R(1, 999))}],
 lag({A, i, seed}){
  const a = [null, ...tall(A, "A", {len: [1, 12]})], n = a.length - 1, i0 = tall(i, "i", {min: 1, max: n, len: [1, 1]})[0], rand = rng(tall(seed, "Frø", {min: 0, max: 99999, len: [1, 1]})[0]), sort = a.slice(1).sort((x, y) => x - y), St = [], stack = [], B = "RANDOMIZED-SELECT";
  const snap = (b, l, note, p, r, c = {}, vars = {}) => { const cc = {}; for (let t = 1; t <= n; t++) if (t < p || t > r) cc[t] = "dim"; Object.assign(cc, c); St.push({b, l, note, stack: stack.slice(), arrs:[{n:"A", v:a.slice(1), p:{p, r}, c: cc}], vars}); };
  const sel = (p, r, i) => {
    stack.push(`RANDOMIZED-SELECT(A, ${p}, ${r}, ${i})`);
    if (p === r){ snap(B, 1, `p = r = ${p}.`, p, r, {[p]: "ok"}, {i}); snap(B, 2, `return A[${p}] = ${a[p]}.`, p, r, {[p]: "ok"}, {i}); stack.pop(); return a[p]; }
    snap(B, 1, `p = ${p} ≠ r = ${r}.`, p, r, {}, {i});
    snap(B, 3, "Partisjoner rundt en tilfeldig pivot.", p, r, {}, {i}); stack.push(`RANDOMIZED-PARTITION(A, ${p}, ${r})`);
    const z = p + Math.floor(rand() * (r - p + 1)); snap("RANDOMIZED-PARTITION", 1, `RANDOM(${p}, ${r}) = ${z}: pivot ${a[z]}.`, p, r, {[z]: "piv"}, {i});
    [a[z], a[r]] = [a[r], a[z]]; snap("RANDOMIZED-PARTITION", 2, "Pivoten flyttes bakerst.", p, r, {[r]: "piv"}, {i});
    const q = partStille(a, p, r), c = {}; for (let t = p; t < q; t++) c[t] = "src"; c[q] = "piv";
    snap("RANDOMIZED-PARTITION", 3, `PARTITION: pivoten ${a[q]} havner på plass ${q}. Blått er mindre.`, p, r, c, {i}); stack.pop();
    snap(B, 3, `q = ${q}.`, p, r, c, {i, q});
    const k = q - p + 1; snap(B, 4, `k = ${k}.`, p, r, c, {i, q, k});
    let res;
    if (i === k){ snap(B, 5, `i = k = ${i}.`, p, r, {[q]: "ok"}, {i, q, k}); snap(B, 6, `return A[${q}] = ${a[q]}.`, p, r, {[q]: "ok"}, {i, q, k}); res = a[q]; }
    else { snap(B, 5, `i = ${i} ≠ k = ${k}.`, p, r, c, {i, q, k});
      if (i < k){ snap(B, 7, `i < k.`, p, r, c, {i, q, k}); snap(B, 8, "Let til venstre.", p, r, c, {i, q, k}); res = sel(p, q - 1, i); }
      else { snap(B, 7, `i > k.`, p, r, c, {i, q, k}); snap(B, 9, `Let til høyre etter nr. ${i - k}.`, p, r, c, {i, q, k}); res = sel(q + 1, r, i - k); } }
    stack.pop(); return res;
  };
  const svar = sel(1, n, i0); sjekk(svar === sort[i0 - 1], "feil svar");
  snap(B, 0, `Det ${i0}. minste er ${svar}. Bare én side følges, så forventet arbeid er n + n/2 + n/4 + … = O(n).`, 1, n);
  return St;
 }});

ny({id:"select", navn:"Select (median av medianer)", t:"T04", fl:"4", blokker:["SELECT", "PARTITION-AROUND"],
 om:"Deterministisk seleksjon i Θ(n) også i verste tilfelle: del i grupper på fem, finn medianen av gruppemedianene rekursivt og bruk den som pivot. Den garanterer at minst omtrent 3/10 av elementene havner på hver side. I pensum skal Select bare kjennes til.",
 kode:`SELECT(A, p, r, i)
1  while (r − p + 1) mod 5 ≠ 0
2      for j = p + 1 to r                  // flytt det minste til A[p]
3          if A[p] > A[j]
4              bytt A[p] og A[j]
5      if i == 1
6          return A[p]
7      p = p + 1
8      i = i − 1
9  g = (r − p + 1)/5                       // antall grupper
10 for j = p to p + g − 1                  // grupper på fem
11     sorter ⟨A[j], A[j + g], A[j + 2g], A[j + 3g], A[j + 4g]⟩ på plass
12 x = SELECT(A, p + 2g, p + 3g − 1, ⌈g/2⌉)   // median av medianene
13 q = PARTITION-AROUND(A, p, r, x)
14 k = q − p + 1
15 if i == k
16     return A[q]
17 elseif i < k
18     return SELECT(A, p, q − 1, i)
19 else return SELECT(A, q + 1, r, i − k)

PARTITION-AROUND(A, p, r, x)
1  i = p
2  while A[i] ≠ x
3      i = i + 1
4  bytt A[r] og A[i]
5  return PARTITION(A, p, r)`,
 inn:[{k:"A", lab:"Tabell A", def:"12 3 25 7 18 1 22 9 15 30 4 27 11 20 6 16", tilf:() => unike(16, 1, 50).join(" ")}, {k:"i", lab:"i (rang)", def:"8", tilf:() => String(R(1, 16))}],
 lag({A, i}){
  const a = [null, ...tall(A, "A", {len: [1, 20]})], n = a.length - 1, i0 = tall(i, "i", {min: 1, max: n, len: [1, 1]})[0], sort = a.slice(1).sort((x, y) => x - y), St = [], stack = [];
  if (new Set(a.slice(1)).size !== n) throw new Error("Bruk ulike tall.");
  const snap = (b, l, note, p, r, c = {}, vars = {}) => { const cc = {}; for (let t = 1; t <= n; t++) if (t < p || t > r) cc[t] = "dim"; Object.assign(cc, c); St.push({b, l, note, stack: stack.slice(), arrs:[{n:"A", v:a.slice(1), p:{p, r}, c: cc}], vars}); };
  const sel = (p, r, i) => {
    stack.push(`SELECT(A, ${p}, ${r}, ${i})`); const B = "SELECT";
    while ((r - p + 1) % 5 !== 0){
      snap(B, 1, `${r - p + 1} elementer, ikke delelig med 5.`, p, r, {}, {i});
      for (let j = p + 1; j <= r; j++){
        if (j === p + 1) snap(B, 2, `j går fra ${p + 1} til ${r}.`, p, r, {[p]: "hl"}, {i, j});
        if (a[p] > a[j]){ snap(B, 3, `A[${p}] = ${a[p]} > A[${j}] = ${a[j]}.`, p, r, {[p]: "hl", [j]: "src"}, {i, j}); [a[p], a[j]] = [a[j], a[p]]; snap(B, 4, `Bytt: A[${p}] = ${a[p]}.`, p, r, {[p]: "hl", [j]: "src"}, {i, j}); }
        else snap(B, 3, `A[${p}] = ${a[p]} < A[${j}] = ${a[j]}.`, p, r, {[p]: "hl", [j]: "src"}, {i, j});
      }
      if (i === 1){ snap(B, 5, "i = 1.", p, r, {[p]: "ok"}, {i}); snap(B, 6, `Det minste er svaret: return ${a[p]}.`, p, r, {[p]: "ok"}, {i}); stack.pop(); return a[p]; }
      snap(B, 5, `i = ${i} ≠ 1.`, p, r, {[p]: "hl"}, {i});
      p++; snap(B, 7, `p = ${p}: det minste er tatt bort.`, p, r, {}, {i});
      i--; snap(B, 8, `i = ${i}.`, p, r, {}, {i});
    }
    snap(B, 1, `${r - p + 1} elementer er delelig med 5.`, p, r, {}, {i});
    const g = (r - p + 1) / 5; snap(B, 9, `g = ${g} grupper. Gruppe j består av plassene j, j + g, j + 2g, j + 3g, j + 4g.`, p, r, {}, {i, g});
    for (let j = p; j < p + g; j++){
      const pl = [0, 1, 2, 3, 4].map(t => j + t * g), v = pl.map(t => a[t]).sort((x, y) => x - y);
      snap(B, 10, `j = ${j}.`, p, r, Object.fromEntries(pl.map(t => [t, "src"])), {i, g, j});
      pl.forEach((t, u) => a[t] = v[u]);
      snap(B, 11, `Gruppe ${j - p + 1}: ⟨${v.join(", ")}⟩ sortert. Medianen ${v[2]} står på plass ${pl[2]}.`, p, r, {...Object.fromEntries(pl.map(t => [t, "src"])), [pl[2]]: "hl"}, {i, g, j});
    }
    const mc = {}; for (let t = p + 2 * g; t < p + 3 * g; t++) mc[t] = "hl";
    snap(B, 12, `Medianene ligger i A[${p + 2 * g}..${p + 3 * g - 1}]. Finn medianen av dem rekursivt.`, p, r, mc, {i, g});
    const x = sel(p + 2 * g, p + 3 * g - 1, Math.ceil(g / 2));
    snap(B, 12, `x = ${x} (median av medianene).`, p, r, {}, {i, g, x});
    snap(B, 13, `PARTITION-AROUND(A, ${p}, ${r}, ${x}).`, p, r, {}, {i, x});
    stack.push(`PARTITION-AROUND(A, ${p}, ${r}, ${x})`); const PA = "PARTITION-AROUND";
    let z = p; snap(PA, 1, `i = ${p}.`, p, r, {[z]: "hl"}, {x});
    while (a[z] !== x){ snap(PA, 2, `A[${z}] = ${a[z]} ≠ ${x}.`, p, r, {[z]: "hl"}, {x}); z++; snap(PA, 3, `i = ${z}.`, p, r, {[z]: "hl"}, {x}); }
    snap(PA, 2, `A[${z}] = ${x}: funnet.`, p, r, {[z]: "piv"}, {x});
    [a[z], a[r]] = [a[r], a[z]]; snap(PA, 4, `Bytt A[${r}] og A[${z}]: x står bakerst.`, p, r, {[r]: "piv"}, {x});
    const q = partStille(a, p, r), c = {}; for (let t = p; t < q; t++) c[t] = "src"; c[q] = "piv";
    snap(PA, 5, `PARTITION: ${x} havner på plass ${q}. ${q - p} er mindre og ${r - q} er større.`, p, r, c, {x, q}); stack.pop();
    snap(B, 13, `q = ${q}.`, p, r, c, {i, x, q});
    const k = q - p + 1; snap(B, 14, `k = ${k}.`, p, r, c, {i, x, q, k});
    let res;
    if (i === k){ snap(B, 15, `i = k = ${i}.`, p, r, {[q]: "ok"}, {i, k}); snap(B, 16, `return ${x}.`, p, r, {[q]: "ok"}, {i, k}); res = x; }
    else { snap(B, 15, `i = ${i} ≠ k = ${k}.`, p, r, c, {i, k});
      if (i < k){ snap(B, 17, "i < k.", p, r, c, {i, k}); snap(B, 18, "Let til venstre.", p, r, c, {i, k}); res = sel(p, q - 1, i); }
      else { snap(B, 17, "i > k.", p, r, c, {i, k}); snap(B, 19, `Let til høyre etter nr. ${i - k}.`, p, r, c, {i, k}); res = sel(q + 1, r, i - k); } }
    stack.pop(); return res;
  };
  const svar = sel(1, n, i0); sjekk(svar === sort[i0 - 1], "feil svar");
  snap("SELECT", 0, `Det ${i0}. minste er ${svar}. T(n) ≤ T(n/5) + T(7n/10) + O(n) gir Θ(n).`, 1, n);
  return St;
 }});

ny({id:"radix-feil", navn:"Radix-Sort gjort feil", t:"T04", fl:"4", blokker:["XIDAR-NON-SORT", "UNSTABLE-NON-SORT"],
 om:"To feil som ødelegger Radix-Sort: å starte med det mest signifikante sifferet, eller å bruke en ustabil sortering på hvert siffer. Sammenlign med den vanlige Radix-Sort (minst signifikante siffer først, stabil).",
 kode:`XIDAR-NON-SORT(A, n, d)              // feil vei: mest signifikante først
1  for i = d downto 1
2      sorter A stabilt på siffer i

UNSTABLE-NON-SORT(A, n, d)           // riktig vei, men ustabil delsortering
1  for i = 1 to d
2      sorter A på siffer i med en ustabil metode`,
 inn:[{k:"mod", lab:"Variant: feil-vei eller ustabil", def:"feil-vei", tilf:() => ["feil-vei", "ustabil"][R(0, 1)]}, {k:"A", lab:"Tabell A", def:"329 457 657 839 436 720 355", tilf:() => tilf(7, 100, 999)}],
 lag({mod, A}){
  const m = String(mod).trim(); if (!["feil-vei", "ustabil"].includes(m)) throw new Error("Variant må være feil-vei eller ustabil.");
  let a = tall(A, "A", {min: 0, max: 99999, len: [1, 10]}); const d = String(Math.max(...a)).length, St = [], b = m === "feil-vei" ? "XIDAR-NON-SORT" : "UNSTABLE-NON-SORT";
  const sif = (x, i) => Math.floor(x / 10 ** (i - 1)) % 10;
  const snap = (l, note, i) => St.push({b, l, note, arrs:[{n:"A", v:a.map(x => String(x).padStart(d, "0")), c:{}}, ...(i ? [{n:`Siffer ${i}`, v:a.map(x => sif(x, i)), c:Object.fromEntries(a.map((_, k) => [k + 1, "src"]))}] : [])], vars:{d, i: i ?? "–"}});
  snap(0, `d = ${d}. Siffer 1 er enerplassen.`);
  const runder = m === "feil-vei" ? Array.from({length: d}, (_, k) => d - k) : Array.from({length: d}, (_, k) => k + 1);
  for (const i of runder){
    snap(1, `i = ${i}.`, i);
    if (m === "feil-vei") a = a.map((x, k) => [x, k]).sort((x, y) => sif(x[0], i) - sif(y[0], i) || x[1] - y[1]).map(x => x[0]);
    else a = a.map((x, k) => [x, k]).sort((x, y) => sif(x[0], i) - sif(y[0], i) || y[1] - x[1]).map(x => x[0]);
    snap(2, m === "feil-vei" ? `Stabilt sortert på siffer ${i}. Den siste runden (siffer 1) bestemmer nå rekkefølgen mest.` : `Sortert på siffer ${i}, men like sifre bytter rekkefølge (ustabil).`, i);
  }
  const ok = sortert(a);
  snap(0, ok ? "Tilfeldigvis sortert her. Prøv andre tall: metoden er ikke riktig i alminnelighet." : `Resultatet ⟨${a.join(", ")}⟩ er ikke sortert. ${m === "feil-vei" ? "Siste runde sorterer på enerplassen og ødelegger det som ble gjort for de viktigere sifrene." : "Rekkefølgen fra forrige runde går tapt når like sifre kan bytte plass."}`);
  return St;
 }});

// ================= T05 (forelesning 5) =================
ny({id:"heap-selection-sort", navn:"Heap-Selection-Sort", t:"T05", fl:"5", blokker:["HEAP-SELECTION-SORT", "IN-PLACE-HEAP-SELECTION-SORT"],
 om:"Utvalgssortering der en max-haug finner det største elementet raskt: bygg haugen og ta ut maksimum n ganger. Gjør vi det på stedet (legger maks på plassen som ble ledig bakerst), får vi i praksis Heapsort.",
 kode:`HEAP-SELECTION-SORT(A, n)
1  BUILD-MAX-HEAP(A, n)
2  la B[1..n] være en ny tabell
3  for i = n downto 1
4      B[i] = MAX-HEAP-EXTRACT-MAX(A)      // størst først, bakerst i B
5  return B

IN-PLACE-HEAP-SELECTION-SORT(A, n)
1  BUILD-MAX-HEAP(A, n)
2  for i = n downto 2
3      A[i] = MAX-HEAP-EXTRACT-MAX(A)      // plass i ble nettopp ledig`,
 inn:[{k:"A", lab:"Tabell A", def:"4 1 3 2 16 9 10 14 8 7", tilf:() => unike(8, 1, 50).join(" ")}, {k:"mod", lab:"Variant: ny-tabell eller på-stedet", def:"ny-tabell", tilf:() => ["ny-tabell", "på-stedet"][R(0, 1)]}],
 lag({A, mod}){
  const m = String(mod ?? "ny-tabell").trim(); if (!["ny-tabell", "på-stedet"].includes(m)) throw new Error("Variant må være ny-tabell eller på-stedet.");
  const a = tall(A, "A", {len: [1, 12]}), n = a.length, St = []; let hs = n, B = null;
  const ekstrakt = () => { const mx = a[0]; a[0] = a[hs - 1]; hs--; if (hs) heapify(a, hs, 1, [], [], () => {}); return mx; };
  if (m === "ny-tabell"){
    const b = "HEAP-SELECTION-SORT";
    const snap = (l, note, c = {}, cb = {}) => St.push({b, l, note, tre: heapTre(a, hs, c), arrs:[{n:"A (haugen)", v: hs ? a.slice(0, hs) : [""], c}, ...(B ? [{n:"B", v:B.slice(), c: cb}] : [])], vars:{"heap-size": hs}});
    for (let i = Math.floor(n / 2); i >= 1; i--) heapify(a, n, i, [], [], () => {});
    snap(1, `BUILD-MAX-HEAP: ${a[0]} er størst.`, {1: "hl"});
    B = Array(n).fill(""); snap(2, `Ny tabell B[1..${n}].`);
    for (let i = n; i >= 1; i--){
      snap(3, `i = ${i}.`);
      const mx = ekstrakt(); B[i - 1] = mx;
      snap(4, `MAX-HEAP-EXTRACT-MAX gir ${mx}, som legges i B[${i}]. Haugen repareres med MAX-HEAPIFY (O(lg n)).`, hs ? {1: "src"} : {}, {[i]: "hl"});
    }
    sjekk(sortert(B), "ikke sortert");
    snap(5, `return B = ⟨${B.join(", ")}⟩. Θ(n lg n), men bruker en ekstra tabell.`, {}, Object.fromEntries(B.map((_, k) => [k + 1, "ok"])));
  } else {
    const b = "IN-PLACE-HEAP-SELECTION-SORT";
    const snap = (l, note, c = {}) => { const cc = {}; for (let t = hs + 1; t <= n; t++) cc[t] = "ok"; Object.assign(cc, c); St.push({b, l, note, tre: heapTre(a, hs, cc), arrs:[{n:"A", v:a.slice(), c: cc}], vars:{"heap-size": hs}}); };
    for (let i = Math.floor(n / 2); i >= 1; i--) heapify(a, n, i, [], [], () => {});
    snap(1, `BUILD-MAX-HEAP: ${a[0]} er størst.`, {1: "hl"});
    for (let i = n; i >= 2; i--){
      snap(2, `i = ${i}.`);
      const mx = ekstrakt(); a[i - 1] = mx;
      snap(3, `MAX-HEAP-EXTRACT-MAX gir ${mx}. Haugen krympet, så plass ${i} er ledig: A[${i}] = ${mx}.`, {[i]: "hl", ...(hs ? {1: "src"} : {})});
    }
    sjekk(sortert(a), "ikke sortert");
    snap(0, `A = ⟨${a.join(", ")}⟩. Ingen ekstra tabell, Θ(n lg n). Dette er det samme som Heapsort.`);
  }
  return St;
 }});

// ================= T06 (forelesning 6) =================
ny({id:"cut-rod-naiv", navn:"Cut-Rod (naiv rekursjon)", t:"T06", fl:"6", blokker:["CUT-ROD"],
 om:"Den rett-fram rekursive løsningen på stavkapping løser de samme delproblemene om og om igjen: 2ⁿ kall totalt. Sammenlign med memoisert og nedenfra-og-opp versjon.",
 kode:`CUT-ROD(p, n)
1  if n == 0
2      return 0
3  q = −∞
4  for i = 1 to n
5      q′ = p[i] + CUT-ROD(p, n − i)
6      q = max(q, q′)
7  return q`,
 inn:[{k:"p", lab:"Priser p[1..n]", def:"1 5 8 9", tilf:() => { let s = 0; return Array.from({length: 4}, () => s += R(1, 6)).join(" "); }}],
 lag({p}){
  const P = [null, ...tall(p, "p", {min: 0, max: 99, len: [1, 5]})], n = P.length - 1, St = [], stack = [], kall = Array(n + 1).fill(0); let tot = 0;
  const snap = (l, note, m, vars = {}) => St.push({l, note, stack: stack.slice(-6), arrs:[{n:"p", v:P.slice(1)}, {n:"antall kall CUT-ROD(p, m) for m = 0..n", v:kall.slice(), b:0, c:{[m]: "hl"}}], vars:{"kall totalt": tot, ...vars}});
  const cr = m => {
    tot++; kall[m]++; stack.push(`CUT-ROD(p, ${m})`);
    if (m === 0){ snap(1, "n = 0.", m, {n: m}); snap(2, "return 0.", m, {n: m}); stack.pop(); return 0; }
    snap(1, `n = ${m} > 0.`, m, {n: m});
    let q = -Infinity; snap(3, "q = −∞.", m, {n: m, q});
    for (let i = 1; i <= m; i++){ snap(4, `i = ${i}.`, m, {n: m, q, i}); const v = P[i] + cr(m - i); snap(5, `q′ = p[${i}] + CUT-ROD(p, ${m - i}) = ${P[i]} + ${v - P[i]} = ${v}.`, m, {n: m, q, i, "q′": v}); q = Math.max(q, v); snap(6, `q = ${q}.`, m, {n: m, q, i}); }
    snap(7, `return ${q}.`, m, {n: m, q}); stack.pop(); return q;
  };
  const svar = cr(n); sjekk(tot === 2 ** n, "antall kall");
  snap(0, `Svar ${svar}, men med ${tot} = 2^${n} kall. CUT-ROD(p, 0) alene ble kalt ${kall[0]} ganger. Memoisering gir Θ(n²).`, 0);
  return St;
 }});

ny({id:"bottom-up-cut-rod", navn:"Bottom-Up-Cut-Rod", t:"T06", fl:"6", blokker:["BOTTOM-UP-CUT-ROD"],
 om:"Løs delproblemene i stigende størrelse, så alt som trengs allerede er regnet ut. Θ(n²), og ingen rekursjon.",
 kode:`BOTTOM-UP-CUT-ROD(p, n)
1  la r[0..n] være en ny tabell
2  r[0] = 0
3  for j = 1 to n
4      q = −∞
5      for i = 1 to j
6          q = max(q, p[i] + r[j − i])
7      r[j] = q
8  return r[n]`,
 inn:[{k:"p", lab:"Priser p[1..n]", def:"1 5 8 9 10 17 17 20", tilf:() => { let s = 0; return Array.from({length: 7}, () => s += R(1, 6)).join(" "); }}],
 lag({p}){
  const P = [null, ...tall(p, "p", {min: 0, max: 99, len: [1, 10]})], n = P.length - 1, r = Array(n + 1).fill(""), St = [];
  const snap = (l, note, c = {}, cp = {}, vars = {}) => St.push({l, note, arrs:[{n:"p", v:P.slice(1), c: cp}, {n:"r", v:r.slice(), b:0, c}], vars});
  snap(1, `Lag r[0..${n}].`);
  r[0] = 0; snap(2, "r[0] = 0.", {0: "hl"});
  for (let j = 1; j <= n; j++){
    snap(3, `j = ${j}.`, {[j]: "hl"}, {}, {j});
    let q = -Infinity; snap(4, "q = −∞.", {[j]: "hl"}, {}, {j, q});
    for (let i = 1; i <= j; i++){ snap(5, `i = ${i}.`, {[j]: "hl", [j - i]: "src"}, {[i]: "src"}, {j, i, q}); const v = P[i] + r[j - i]; q = Math.max(q, v); snap(6, `p[${i}] + r[${j - i}] = ${P[i]} + ${r[j - i]} = ${v}. q = ${q}.`, {[j]: "hl", [j - i]: "src"}, {[i]: "src"}, {j, i, q}); }
    r[j] = q; snap(7, `r[${j}] = ${q}.`, {[j]: "ok"}, {}, {j, q});
  }
  snap(8, `return r[${n}] = ${r[n]}. To løkker inni hverandre: Θ(n²).`, {[n]: "ok"});
  return St;
 }});

ny({id:"print-lcs", navn:"Print-LCS", t:"T06", fl:"6", blokker:["PRINT-LCS"],
 om:"b[i, j] fra LCS-LENGTH husker hvilket valg som ga c[i, j]. PRINT-LCS følger pilene fra hjørnet og skriver ut tegnene der pila går på skrå. Tabellen er fylt ut på forhånd (se LCS-Length for den delen).",
 kode:`PRINT-LCS(b, X, i, j)
1  if i == 0 or j == 0
2      return                         // en tom LCS
3  if b[i, j] == "↖"
4      PRINT-LCS(b, X, i − 1, j − 1)
5      skriv ut X[i]
6  elseif b[i, j] == "↑"
7      PRINT-LCS(b, X, i − 1, j)
8  else PRINT-LCS(b, X, i, j − 1)`,
 inn:[{k:"X", lab:"X", def:"ABCBDAB", tilf:() => Array.from({length: 6}, () => "ABCD"[R(0, 3)]).join("")}, {k:"Y", lab:"Y", def:"BDCABA", tilf:() => Array.from({length: 5}, () => "ABCD"[R(0, 3)]).join("")}],
 lag({X, Y}){
  X = String(X).trim(); Y = String(Y).trim(); if (!X || !Y || X.length > 9 || Y.length > 9) throw new Error("X og Y må ha 1–9 tegn.");
  const m = X.length, n = Y.length, c = Array.from({length: m + 1}, () => Array(n + 1).fill(0)), b = Array.from({length: m + 1}, () => Array(n + 1).fill("")), St = [], stack = [], ut = [];
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++){
    if (X[i - 1] === Y[j - 1]){ c[i][j] = c[i - 1][j - 1] + 1; b[i][j] = "↖"; }
    else if (c[i - 1][j] >= c[i][j - 1]){ c[i][j] = c[i - 1][j]; b[i][j] = "↑"; }
    else { c[i][j] = c[i][j - 1]; b[i][j] = "←"; } }
  const vis = () => c.map((r, i) => r.map((v, j) => (b[i][j] || "") + v));
  const sti = {};
  const snap = (l, note, cl = {}, vars = {}) => St.push({l, note, stack: stack.slice(), tabs:[{n:"b og c fra LCS-LENGTH", hj:"", rh:["", ...X], ch:["", ...Y], v:vis(), c: {...sti, ...cl}}], lister:[{n:"Utskrift", v: ut.slice()}], vars});
  snap(0, `LCS-LENGTH er kjørt: c[${m}, ${n}] = ${c[m][n]}. Start i hjørnet.`, {[m + "," + n]: "hl"});
  const pr = (i, j) => {
    stack.push(`PRINT-LCS(b, X, ${i}, ${j})`); sti[i + "," + j] = "ok"; const k = i + "," + j, v = {i, j};
    if (!i || !j){ snap(1, `i = ${i}, j = ${j}: kanten av tabellen.`, {[k]: "hl"}, v); snap(2, "return.", {}, v); stack.pop(); return; }
    snap(1, `i = ${i}, j = ${j}: ikke kanten.`, {[k]: "hl"}, v);
    if (b[i][j] === "↖"){ snap(3, `b[${i}, ${j}] = ↖: X[${i}] = ${X[i - 1]} er med i LCS.`, {[k]: "hl"}, v); snap(4, `Skriv først ut LCS av de kortere prefiksene.`, {[k]: "hl"}, v); pr(i - 1, j - 1); ut.push(X[i - 1]); snap(5, `Skriv ut ${X[i - 1]} (etter rekursjonen, så rekkefølgen blir riktig).`, {[k]: "sti"}, v); }
    else if (b[i][j] === "↑"){ snap(3, `b[${i}, ${j}] = ${b[i][j]}.`, {[k]: "hl"}, v); snap(6, "b = ↑.", {[k]: "hl"}, v); snap(7, "Gå opp.", {[k]: "hl"}, v); pr(i - 1, j); }
    else { snap(3, `b[${i}, ${j}] = ${b[i][j]}.`, {[k]: "hl"}, v); snap(6, "b = ←.", {[k]: "hl"}, v); snap(8, "Gå til venstre.", {[k]: "hl"}, v); pr(i, j - 1); }
    stack.pop();
  };
  pr(m, n); sjekk(ut.length === c[m][n], "feil lengde");
  snap(0, `LCS = "${ut.join("")}". PRINT-LCS tar O(m + n), fordi i eller j minker i hvert kall.`);
  return St;
 }});

ny({id:"ryggsekk-rekursiv", navn:"Knapsack (rekursiv og nedenfra og opp)", t:"T06", fl:"6", blokker:["KNAPSACK", "KNAPSACK′"],
 om:"0-1-ryggsekk slik lysarkene viser den: gjenstand n er enten med eller ikke. Den rekursive versjonen løser de samme delproblemene mange ganger (prøv å memoisere den selv), mens KNAPSACK′ fyller tabellen K[0..n, 0..W] nedenfra og opp i Θ(nW).",
 kode:`KNAPSACK(n, W)                        // vekter w, verdier v
1  if n == 0
2      return 0
3  x = KNAPSACK(n − 1, W)                // uten gjenstand n
4  if w[n] > W
5      return x
6  y = v[n] + KNAPSACK(n − 1, W − w[n])  // med gjenstand n
7  return max(x, y)

KNAPSACK′(n, W)
1  la K[0..n, 0..W] være en ny tabell
2  for j = 0 to W
3      K[0, j] = 0
4  for i = 1 to n
5      for j = 0 to W
6          x = K[i − 1, j]
7          if j < w[i]
8              K[i, j] = x
9          else y = K[i − 1, j − w[i]] + v[i]
10             K[i, j] = max(x, y)
11 return K[n, W]`,
 inn:[{k:"v", lab:"Verdier v", def:"6 10 12 7", tilf:() => tilf(4, 2, 15)}, {k:"w", lab:"Vekter w", def:"1 2 3 2", tilf:() => tilf(4, 1, 4)}, {k:"W", lab:"Kapasitet W", def:"5", tilf:() => String(R(4, 7))}, {k:"mod", lab:"Variant: rekursiv eller tabell", def:"rekursiv", tilf:() => ["rekursiv", "tabell"][R(0, 1)]}],
 lag({v, w, W, mod}){
  const md = String(mod ?? "rekursiv").trim(); if (!["rekursiv", "tabell"].includes(md)) throw new Error("Variant må være rekursiv eller tabell.");
  const V = tall(v, "v", {min: 0, max: 99, len: [1, 5]}), Wt = tall(w, "w", {min: 1, max: 20, len: [1, 5]}), C = tall(W, "W", {min: 1, max: 8, len: [1, 1]})[0];
  if (V.length !== Wt.length) throw new Error("v og w må ha like mange tall."); const n = V.length;
  const Kt = Array.from({length: n + 1}, () => Array(C + 1).fill("")), St = [], stack = [];
  const rh = Array.from({length: n + 1}, (_, i) => i), ch = Array.from({length: C + 1}, (_, j) => j);
  // fasit
  const F = Array.from({length: n + 1}, () => Array(C + 1).fill(0)); for (let i = 1; i <= n; i++) for (let j = 0; j <= C; j++) F[i][j] = Math.max(F[i - 1][j], Wt[i - 1] <= j ? F[i - 1][j - Wt[i - 1]] + V[i - 1] : -1);
  if (md === "rekursiv"){
    const teller = Array.from({length: n + 1}, () => Array(C + 1).fill("")); let tot = 0;
    const snap = (l, note, c = {}, vars = {}) => St.push({b:"KNAPSACK", l, note, stack: stack.slice(-6), tabs:[{n:"antall kall KNAPSACK(i, j)", hj:"i \\ j", rh, ch, v:teller.map(r => r.slice()), c}], vars:{"kall totalt": tot, ...vars}});
    const ks = (i, cap) => {
      tot++; teller[i][cap] = (teller[i][cap] || 0) + 1; stack.push(`KNAPSACK(${i}, ${cap})`); const k = i + "," + cap, vs = {n: i, W: cap};
      if (!i){ snap(1, "n = 0.", {[k]: "hl"}, vs); snap(2, "return 0.", {[k]: "hl"}, vs); stack.pop(); return 0; }
      snap(1, `n = ${i} ≠ 0.`, {[k]: "hl"}, vs);
      snap(3, `Uten gjenstand ${i}: KNAPSACK(${i - 1}, ${cap}).`, {[k]: "hl"}, vs); const x = ks(i - 1, cap);
      snap(3, `x = ${x}.`, {[k]: "hl"}, {...vs, x});
      if (Wt[i - 1] > cap){ snap(4, `w[${i}] = ${Wt[i - 1]} > ${cap}: får ikke plass.`, {[k]: "hl"}, {...vs, x}); snap(5, `return ${x}.`, {[k]: "ok"}, {...vs, x}); stack.pop(); return x; }
      snap(4, `w[${i}] = ${Wt[i - 1]} ≤ ${cap}: prøv med.`, {[k]: "hl"}, {...vs, x});
      const y = V[i - 1] + ks(i - 1, cap - Wt[i - 1]);
      snap(6, `y = v[${i}] + KNAPSACK(${i - 1}, ${cap - Wt[i - 1]}) = ${y}.`, {[k]: "hl"}, {...vs, x, y});
      snap(7, `return max(${x}, ${y}) = ${Math.max(x, y)}.`, {[k]: "ok"}, {...vs, x, y}); stack.pop(); return Math.max(x, y);
    };
    const svar = ks(n, C); sjekk(svar === F[n][C], "feil svar");
    const gj = teller.flat().filter(t => t > 1).length;
    snap(0, `Svar ${svar} etter ${tot} kall. ${gj} delproblemer ble løst mer enn én gang. Verste tilfelle er Θ(2ⁿ); med memoisering eller KNAPSACK′ blir det Θ(nW).`);
  } else {
    const snap = (l, note, c = {}, vars = {}) => St.push({b:"KNAPSACK′", l, note, tabs:[{n:"K", hj:"i \\ j", rh, ch, v:Kt.map(r => r.slice()), c}], vars});
    snap(1, `Lag K[0..${n}, 0..${C}].`);
    for (let j = 0; j <= C; j++){ snap(2, `j = ${j}.`, {["0," + j]: "hl"}, {j}); Kt[0][j] = 0; snap(3, `K[0, ${j}] = 0.`, {["0," + j]: "hl"}, {j}); }
    for (let i = 1; i <= n; i++){
      snap(4, `i = ${i}: w[${i}] = ${Wt[i - 1]}, v[${i}] = ${V[i - 1]}.`, {}, {i});
      for (let j = 0; j <= C; j++){
        const k = i + "," + j; snap(5, `j = ${j}.`, {[k]: "hl"}, {i, j});
        const x = Kt[i - 1][j]; snap(6, `x = K[${i - 1}, ${j}] = ${x}.`, {[k]: "hl", [(i - 1) + "," + j]: "src"}, {i, j, x});
        if (j < Wt[i - 1]){ snap(7, `j = ${j} < w[${i}] = ${Wt[i - 1]}: gjenstanden får ikke plass.`, {[k]: "hl"}, {i, j, x}); Kt[i][j] = x; snap(8, `K[${i}, ${j}] = ${x}.`, {[k]: "ok"}, {i, j, x}); }
        else { snap(7, `j = ${j} ≥ w[${i}] = ${Wt[i - 1]}.`, {[k]: "hl"}, {i, j, x}); const y = Kt[i - 1][j - Wt[i - 1]] + V[i - 1]; snap(9, `y = K[${i - 1}, ${j - Wt[i - 1]}] + ${V[i - 1]} = ${y}.`, {[k]: "hl", [(i - 1) + "," + (j - Wt[i - 1])]: "src"}, {i, j, x, y}); Kt[i][j] = Math.max(x, y); snap(10, `K[${i}, ${j}] = max(${x}, ${y}) = ${Kt[i][j]}.`, {[k]: "ok"}, {i, j, x, y}); }
      }
    }
    sjekk(Kt[n][C] === F[n][C], "feil svar");
    snap(11, `return K[${n}, ${C}] = ${Kt[n][C]}. Θ(nW), som er pseudopolynomisk (W kan være eksponentielt stor i antall bit).`, {[n + "," + C]: "ok"});
  }
  return St;
 }});

// ================= T07 (forelesning 7) =================
function huffmanTre(par){
  const nodes = {}; let Q = [], o = 0;
  par.forEach(([c, fr]) => { nodes["L" + c] = {t: c, l: null, r: null, f: fr, o: o++}; Q.push("L" + c); });
  const sq = () => Q.sort((a, b) => nodes[a].f - nodes[b].f || nodes[a].o - nodes[b].o);
  for (let i = 1; i < par.length; i++){ sq(); const x = Q.shift(); sq(); const y = Q.shift(); nodes["z" + i] = {t: "", l: x, r: y, f: nodes[x].f + nodes[y].f, o: o++}; Q.push("z" + i); }
  return {nodes, rot: Q[0]};
}
ny({id:"decode-pfc", navn:"Dekoding av prefikskode", t:"T07", fl:"7", blokker:["DECODE-PFC"],
 om:"Siden ingen kode er prefiks av en annen, kan bitstrengen leses fra venstre: følg bitene ned i kodetreet, og hver gang vi når en løvnode er ett tegn ferdig. Θ(n) for n bit.",
 kode:`DECODE-PFC(T, C, n)                  // kodetre T, bitstreng C med n bit
1  x = T.root
2  for i = 1 to n
3      if C[i] == 0
4          x = x.left
5      else x = x.right
6      if x er en løvnode
7          skriv ut x.character
8          x = T.root`,
 inn:[{k:"f", lab:"Frekvenser (bygger Huffman-treet)", def:"a:45 b:13 c:12 d:16 e:9 f:5", tilf:() => "abcde".split("").map(c => c + ":" + R(1, 9)).join(" ")}, {k:"C", lab:"Bitstreng", def:"0101100111", tilf:() => Array.from({length: 10}, () => R(0, 1)).join("")}],
 lag({f, C}){
  const par = String(f).trim().split(/\s+/).map(x => x.split(":")).map(([c, v]) => [c, Number(v)]);
  if (par.length < 2 || par.length > 8 || par.some(([c, v]) => !c || !Number.isInteger(v) || v < 1)) throw new Error("Skriv 2–8 par som a:45.");
  const bits = String(C).trim(); if (!/^[01]{1,24}$/.test(bits)) throw new Error("Bitstrengen kan bare ha 0 og 1 (høyst 24).");
  const {nodes, rot} = huffmanTre(par), St = [], ut = []; let x = rot;
  const vis = Object.fromEntries(Object.entries(nodes).map(([id, n]) => [id, {t: n.t || n.f, l: n.l, r: n.r}]));
  const snap = (l, note, i = null, c = {}) => St.push({l, note, tre:{roots:[rot], nodes: vis, c:{[x]: "aktiv", ...c}, bit: true}, arrs:[{n:"C", v:bits.split(""), c: i ? {[i]: "hl"} : {}}], lister:[{n:"ut", v: ut.slice()}]});
  snap(1, "Start i roten.");
  for (let i = 1; i <= bits.length; i++){
    snap(2, `i = ${i}: C[${i}] = ${bits[i - 1]}.`, i);
    snap(3, `C[${i}] = ${bits[i - 1]}.`, i);
    if (bits[i - 1] === "0"){ x = nodes[x].l; snap(4, "0: gå til venstre.", i); } else { x = nodes[x].r; snap(5, "1: gå til høyre.", i); }
    if (nodes[x].l === null){ const g = x; snap(6, `«${nodes[g].t}» er en løvnode.`, i, {[g]: "ok"}); ut.push(nodes[x].t); snap(7, `Skriv ut «${nodes[g].t}».`, i, {[g]: "ok"}); x = rot; snap(8, "Start i roten igjen.", i); }
    else snap(6, "Intern node: les videre.", i);
  }
  snap(0, x === rot ? `Dekodet: "${ut.join("")}".` : `Dekodet: "${ut.join("")}", men de siste bitene ender midt i treet (ufullstendig kode).`);
  return St;
 }});

// ================= T08 (forelesning 8) =================
const G_TRAV = {pos:{a:[80,170], b:[250,60], c:[250,280], d:[440,170]}, w:520, h:340,
  kanter:[["a","b"],["a","c"],["b","c"],["b","d"],["c","d"]]};
ny({id:"traverse", navn:"Traverse og Traverse′", t:"T08", fl:"8", blokker:["TRAVERSE", "TRAVERSE′"], G:G_TRAV,
 fast:"Grafen er fast og urettet. Naboene tas i alfabetisk rekkefølge.",
 om:"Lysarkenes vei fram mot DFS. TRAVERSE fjerner u mens naboene utforskes, så den unngår å gå i ring, men den besøker noder mange ganger (én gang per enkel sti fra starten). TRAVERSE′ husker i stedet hvilke noder som er sett (fargen), og besøker hver node bare én gang: det er DFS.",
 kode:`TRAVERSE(G, u)
1  besøk u
2  adj = G.Adj[u]
3  fjern u fra G
4  for hver v ∈ adj
5      TRAVERSE(G, v)
6  legg u (og kantene) tilbake i G

TRAVERSE′(G, u)                        // alle noder er WHITE fra start
1  besøk u
2  u.color = GRAY
3  for hver v ∈ G.Adj[u]
4      if v.color == WHITE
5          TRAVERSE′(G, v)
6  u.color = BLACK`,
 inn:[{k:"mod", lab:"Variant: uten-farger eller med-farger", def:"uten-farger", tilf:() => ["uten-farger", "med-farger"][R(0, 1)]}, {k:"s", lab:"Start", def:"a", tilf:() => "abcd"[R(0, 3)]}],
 lag({mod, s}){
  const m = String(mod).trim(), G = G_TRAV, N = noder(G); s = String(s).trim();
  if (!["uten-farger", "med-farger"].includes(m)) throw new Error("Variant må være uten-farger eller med-farger."); if (!N.includes(s)) throw new Error(`Start må være en av ${N.join(", ")}.`);
  const St = [], stack = [], bes = [];
  if (m === "uten-farger"){
    const fjernet = new Set(), B = "TRAVERSE";
    const snap = (l, note, ek = {}) => St.push({b: B, l, note, stack: stack.slice(), graf:{n:{...Object.fromEntries([...fjernet].map(v => [v, "dim"])), ...(ek.n || {})}, e:Object.fromEntries(G.kanter.filter(([x, y]) => fjernet.has(x) || fjernet.has(y)).map(([x, y]) => [x + ">" + y, "forkastet"])), nl:Object.fromEntries(N.map(v => [v, String(bes.filter(x => x === v).length || "")]))}, lister:[{n:"Besøkt", v: bes.slice()}, ...(ek.adj ? [{n:"adj", v: ek.adj}] : [])]});
    const tr = u => {
      stack.push(`TRAVERSE(G, ${u})`);
      bes.push(u); snap(1, `Besøk ${u}${bes.filter(x => x === u).length > 1 ? ` (${bes.filter(x => x === u).length}. gang!)` : ""}.`, {n:{[u]: "aktiv"}});
      const a = adj(G, u).filter(v => !fjernet.has(v)); snap(2, `adj = ⟨${a.join(", ")}⟩ (naboene som fortsatt er i G).`, {n:{[u]: "aktiv"}, adj: a});
      fjernet.add(u); snap(3, `Fjern ${u} fra G (grått): da kan vi ikke gå tilbake til den.`, {n:{[u]: "aktiv"}, adj: a});
      for (const v of a){ snap(4, `v = ${v}.`, {n:{[u]: "aktiv", [v]: "hl"}, adj: a}); snap(5, `Kall TRAVERSE(G, ${v}).`, {n:{[u]: "aktiv", [v]: "hl"}, adj: a}); tr(v); }
      fjernet.delete(u); snap(6, `Legg ${u} tilbake i G.`, {n:{[u]: "ok"}});
      stack.pop();
    };
    tr(s);
    snap(0, `${bes.length} besøk for ${N.length} noder. Tallet over hver node er hvor mange ganger den ble besøkt. Uten å huske hva som er sett, kan arbeidet bli eksponentielt.`);
  } else {
    const farge = Object.fromEntries(N.map(v => [v, "WHITE"])), B = "TRAVERSE′", e = {};
    const snap = (l, note, ek = {}) => St.push({b: B, l, note, stack: stack.slice(), graf:{n:{...Object.fromEntries(N.map(v => [v, farge[v] === "GRAY" ? "gra" : farge[v] === "BLACK" ? "svart" : ""])), ...(ek.n || {})}, e:{...e, ...(ek.e || {})}}, lister:[{n:"Besøkt", v: bes.slice()}]});
    const tr = u => {
      stack.push(`TRAVERSE′(G, ${u})`);
      bes.push(u); snap(1, `Besøk ${u}.`, {n:{[u]: "aktiv"}});
      farge[u] = "GRAY"; snap(2, `${u}.color = GRAY.`, {n:{[u]: "aktiv"}});
      for (const v of adj(G, u)){
        const k = K.h.eid(G, u, v); snap(3, `v = ${v}.`, {n:{[u]: "aktiv"}, e:{[k]: e[k] || "aktiv"}});
        if (farge[v] === "WHITE"){ snap(4, `${v} er WHITE.`, {n:{[u]: "aktiv"}, e:{[k]: "aktiv"}}); e[k] = "tre"; snap(5, `Kall TRAVERSE′(G, ${v}).`, {n:{[u]: "aktiv"}}); tr(v); }
        else snap(4, `${v} er ${farge[v]}: allerede sett, hopp over.`, {n:{[u]: "aktiv"}});
      }
      farge[u] = "BLACK"; snap(6, `${u}.color = BLACK.`, {n:{[u]: "ok"}});
      stack.pop();
    };
    tr(s); sjekk(bes.length === N.length, "besøkt mer enn én gang");
    snap(0, `${bes.length} besøk for ${N.length} noder: hver node én gang. Legger vi til tidsstempler (d og f), får vi DFS-VISIT.`);
  }
  return St;
 }});

const G_TR = {pos:{s:[70,170], a:[210,60], b:[210,280], c:[370,60], d:[370,280], e:[520,170]}, vekt:true,
  kanter:[["s","a",4],["s","b",1],["a","b",2],["a","c",5],["b","d",8],["c","d",1],["c","e",3],["d","e",6],["b","c",7]]};
ny({id:"traversering", navn:"Traversering med kø, stakk eller prioritetskø", t:"T08", fl:"8", blokker:["GENERIC-TRAVERSE"], G:G_TR,
 fast:"Grafen er fast. Naboer legges inn i alfabetisk rekkefølge.",
 om:"Samme løkke gir ulike algoritmer avhengig av hvilken struktur som holder nodene som venter: kø gir BFS-rekkefølge, stakk gir en dybde-først-rekkefølge (DFS med stakk), og prioritetskø med nøkkel u.d + w(u, v) gir Dijkstra. Lysarkene nevner DFS med stakk og prioritetskø; selve pseudokoden her er laget for visualiseringen.",
 kode:`GENERIC-TRAVERSE(G, s, struktur)    // kø, stakk eller prioritetskø
1  for hver u ∈ G.V: u.besøkt = FALSE
2  S = tom struktur;  INSERT(S, s)
3  while S ≠ ∅
4      u = REMOVE(S)                   // kø: eldste, stakk: nyeste, pk: minst nøkkel
5      if u.besøkt: continue           // en node kan ligge i S flere ganger
6      u.besøkt = TRUE;  besøk u
7      for hver v ∈ G.Adj[u]
8          if not v.besøkt: INSERT(S, v)`,
 inn:[{k:"mod", lab:"Struktur: kø, stakk eller pk", def:"kø", tilf:() => ["kø", "stakk", "pk"][R(0, 2)]}, {k:"s", lab:"Start", def:"s", tilf:() => "sabcde"[R(0, 5)]}],
 lag({mod, s}){
  const m = String(mod).trim(), G = G_TR, N = noder(G); s = String(s).trim();
  if (!["kø", "stakk", "pk"].includes(m)) throw new Error("Struktur må være kø, stakk eller pk."); if (!N.includes(s)) throw new Error(`Start må være en av ${N.join(", ")}.`);
  const bes = {}, rek = [], S = [], St = [], d = {}, e = {}; let teller = 0;
  const snap = (l, note, ek = {}) => St.push({l, note, graf:{n:{...Object.fromEntries(N.map(v => [v, bes[v] ? "svart" : ""])), ...(ek.n || {})}, e:{...e, ...(ek.e || {})}, nl: m === "pk" ? Object.fromEntries(N.map(v => [v, d[v] === undefined ? "" : "d=" + d[v]])) : {}}, lister:[{n: m === "kø" ? "Kø (eldste først)" : m === "stakk" ? "Stakk (nyeste sist)" : "Prioritetskø", v: S.map(x => m === "pk" ? x.v + ":" + x.k : x.v)}, {n:"Besøkt rekkefølge", v: rek.slice()}]});
  snap(1, "Ingen er besøkt.");
  S.push({v: s, k: 0, fra: null, o: teller++}); snap(2, `INSERT(S, ${s}).`);
  for (;;){
    snap(3, S.length ? `${S.length} i S.` : "S er tom.");
    if (!S.length) break;
    let ix = m === "kø" ? 0 : m === "stakk" ? S.length - 1 : S.reduce((b, x, i) => x.k < S[b].k || (x.k === S[b].k && x.o < S[b].o) ? i : b, 0);
    const u = S.splice(ix, 1)[0]; snap(4, `REMOVE gir ${u.v}${m === "pk" ? ` (nøkkel ${u.k})` : ""}.`, {n:{[u.v]: "aktiv"}});
    if (bes[u.v]){ snap(5, `${u.v} er allerede besøkt: hopp over.`, {n:{[u.v]: "hl"}}); continue; }
    bes[u.v] = true; rek.push(u.v); if (m === "pk") d[u.v] = u.k; if (u.fra) e[K.h.eid(G, u.fra, u.v)] = "tre";
    snap(6, `Besøk ${u.v}.`, {n:{[u.v]: "aktiv"}});
    for (const v of adj(G, u.v)){ if (bes[v]) continue; const k = u.k + vektt(G, u.v, v); S.push({v, k, fra: u.v, o: teller++}); snap(8, `INSERT(S, ${v})${m === "pk" ? ` med nøkkel ${u.k} + ${vektt(G, u.v, v)} = ${k}` : ""}.`, {n:{[u.v]: "aktiv"}, e:{[K.h.eid(G, u.v, v)]: "aktiv"}}); }
    snap(7, "Alle naboene er sett på.", {n:{[u.v]: "aktiv"}});
  }
  snap(0, `Rekkefølge: ${rek.join(", ")}. ${m === "kø" ? "Samme som BFS." : m === "stakk" ? "En dybde-først-rekkefølge (DFS med eksplisitt stakk). Den kan avvike fra rekursiv DFS fordi naboene tas i omvendt rekkefølge." : "Dette er Dijkstra: d er korteste avstand fra " + s + "."}`);
  return St;
 }});

// ================= T09 (forelesning 9) =================
const G_KOMP = {pos:{a:[60,80], b:[180,80], c:[120,220], d:[300,60], e:[300,220], f:[440,80], g:[440,240], h:[540,160]},
  kanter:[["a","b"],["b","c"],["a","c"],["d","e"],["f","g"],["g","h"],["f","h"]]};
ny({id:"sammenhengende-komponenter", navn:"Connected-Components", t:"T09", fl:"9", blokker:["CONNECTED-COMPONENTS", "SAME-COMPONENT"], G:G_KOMP,
 fast:"Grafen er fast og urettet. Kantene behandles i rekkefølgen a–b, b–c, a–c, d–e, f–g, g–h, f–h.",
 om:"Sammenhengende komponenter i en urettet graf med disjunkte mengder: start med én mengde per node og slå sammen langs hver kant. Etterpå svarer SAME-COMPONENT på spørsmål raskt.",
 kode:`CONNECTED-COMPONENTS(G)
1  for hver node v ∈ G.V
2      MAKE-SET(v)
3  for hver kant (u, v) ∈ G.E
4      if FIND-SET(u) ≠ FIND-SET(v)
5          UNION(u, v)

SAME-COMPONENT(u, v)
1  if FIND-SET(u) == FIND-SET(v)
2      return TRUE
3  else return FALSE`,
 inn:[{k:"q", lab:"Spørsmål (u-v)", def:"a-c d-h f-h", tilf:() => Array.from({length: 3}, () => "abcdefgh"[R(0, 7)] + "-" + "abcdefgh"[R(0, 7)]).join(" ")}],
 lag({q}){
  const G = G_KOMP, N = noder(G), p = {}, St = [], e = {}; const find = x => p[x] === x ? x : (p[x] = find(p[x]));
  const Q = String(q).trim().split(/\s+/).filter(Boolean).map(x => { const m = x.match(/^([a-h])-([a-h])$/); if (!m) throw new Error(`Ukjent spørsmål «${x}». Bruk u-v.`); return [m[1], m[2]]; });
  const sett = () => { const m = {}; N.forEach(v => (m[find(v)] = m[find(v)] || []).push(v)); return Object.values(m).map(x => "{" + x.join(",") + "}"); };
  const snap = (b, l, note, ek = {}) => St.push({b, l, note, graf:{n: ek.n || {}, e:{...e, ...(ek.e || {})}}, lister:[{n:"Mengder", v: p.a ? sett() : []}]});
  snap("CONNECTED-COMPONENTS", 1, `For hver node ${N.join(", ")}:`);
  N.forEach(v => p[v] = v); snap("CONNECTED-COMPONENTS", 2, "MAKE-SET: én mengde per node.");
  for (const [u, v] of G.kanter){
    snap("CONNECTED-COMPONENTS", 3, `Kant ${u}–${v}.`, {e:{[u + ">" + v]: "aktiv"}});
    if (find(u) !== find(v)){ snap("CONNECTED-COMPONENTS", 4, "Ulike mengder.", {e:{[u + ">" + v]: "aktiv"}}); p[find(u)] = find(v); e[u + ">" + v] = "tre"; snap("CONNECTED-COMPONENTS", 5, `UNION(${u}, ${v}).`); }
    else { e[u + ">" + v] = "forkastet"; snap("CONNECTED-COMPONENTS", 4, `${u} og ${v} er allerede i samme mengde.`); }
  }
  for (const [u, v] of Q){ const lik = find(u) === find(v), n = {[u]: lik ? "ok" : "hl", [v]: lik ? "ok" : "hl"};
    snap("SAME-COMPONENT", 1, `FIND-SET(${u}) = ${find(u)}, FIND-SET(${v}) = ${find(v)}.`, {n});
    snap("SAME-COMPONENT", lik ? 2 : 3, lik ? "return TRUE: samme komponent." : "return FALSE: ulike komponenter.", {n}); }
  snap("SAME-COMPONENT", 0, `${sett().length} komponenter. Fordelen framfor DFS er at nye kanter kan legges til underveis.`);
  return St;
 }});

// ================= T11 (forelesning 11) =================
ny({id:"print-all-pairs", navn:"Print-All-Pairs-Shortest-Path", t:"T11", fl:"11", blokker:["PRINT-ALL-PAIRS-SHORTEST-PATH"],
 fast:"Grafen er CLRS fig. 23.1 (5 noder). D og Π er regnet ut med FLOYD-WARSHALL′ først. Alle noder når hverandre her, så linje 3–4 (ingen vei) skjer ikke i dette eksempelet.",
 om:"Forgjengermatrisen Π fra Floyd-Warshall: π[i, j] er noden rett før j på en korteste vei fra i. Stien skrives ut baklengs med rekursjon, så den kommer ut i riktig rekkefølge.",
 kode:`PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j)
1  if i == j
2      skriv ut i
3  elseif πᵢⱼ == NIL
4      skriv ut "ingen vei fra" i "til" j
5  else PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, πᵢⱼ)
6      skriv ut j`,
 inn:[{k:"ij", lab:"Fra og til (i j)", def:"1 2", tilf:() => `${R(1, 5)} ${R(1, 5)}`}],
 lag({ij}){
  const [i0, j0] = tall(ij, "i j", {min: 1, max: 5, len: [2, 2]}), n = 5, INF = Infinity;
  const D = [[0,3,8,INF,-4],[INF,0,INF,1,7],[INF,4,0,INF,INF],[2,INF,-5,0,INF],[INF,INF,INF,6,0]], P = D.map((r, i) => r.map((x, j) => i !== j && x < INF ? i : null));
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (D[i][k] + D[k][j] < D[i][j]){ D[i][j] = D[i][k] + D[k][j]; P[i][j] = P[k][j]; }
  const H = [1, 2, 3, 4, 5], St = [], stack = [], ut = [];
  const snap = (l, note, c = {}) => St.push({l, note, stack: stack.slice(), tabs:[{n:"D", hj:"", rh:H, ch:H, v:D}, {n:"Π", hj:"", rh:H, ch:H, v:P.map(r => r.map(x => x === null ? "NIL" : x + 1)), c}], lister:[{n:"Utskrift", v: ut.slice()}]});
  const pr = (i, j) => {
    stack.push(`PRINT(Π, ${i + 1}, ${j + 1})`);
    if (i === j){ snap(1, `i = j = ${i + 1}.`); ut.push(i + 1); snap(2, `Skriv ut ${i + 1}.`); }
    else { snap(1, `i = ${i + 1} ≠ j = ${j + 1}.`);
      if (P[i][j] === null){ snap(3, `π[${i + 1}, ${j + 1}] = NIL.`, {[i + "," + j]: "hl"}); ut.push("ingen vei"); snap(4, "Ingen vei.", {[i + "," + j]: "hl"}); }
      else { snap(3, `π[${i + 1}, ${j + 1}] = ${P[i][j] + 1} ≠ NIL.`, {[i + "," + j]: "hl"}); snap(5, `Skriv først veien fra ${i + 1} til ${P[i][j] + 1}.`, {[i + "," + j]: "hl"}); pr(i, P[i][j]); ut.push(j + 1); snap(6, `Skriv ut ${j + 1}.`, {[i + "," + j]: "ok"}); } }
    stack.pop();
  };
  pr(i0 - 1, j0 - 1);
  snap(0, `Vei: ${ut.join(" → ")} med lengde ${fmt(D[i0 - 1][j0 - 1])}. Tar O(antall noder på veien).`);
  return St;
 }});

// ================= T12 (forelesning 12) =================
ny({id:"bipartitt-matching", navn:"Maksimal bipartitt matching med flyt", t:"T12", fl:"12", blokker:["MAX-BIPARTITE-MATCHING"],
 om:"Reduksjon til maks-flyt: kilde til alle i L, kanter fra L til R og alle i R til sluk, alle med kapasitet 1. Heltallig maks-flyt svarer til en maksimal matching. Legg merke til forøkende stier som går baklengs og bytter om på en matching (sikk-sakk). Lysarkene viser dette med figurer; pseudokoden er laget for visualiseringen.",
 kode:`MAX-BIPARTITE-MATCHING(G)            // G = (L ∪ R, E)
1  lag G′ med ny kilde s og nytt sluk t
2  s → u med kapasitet 1 for hver u ∈ L
3  u → v med kapasitet 1 for hver kant (u, v) ∈ E med u ∈ L
4  v → t med kapasitet 1 for hver v ∈ R
5  f = FORD-FULKERSON(G′, s, t)          // heltallig flyt
6  return {(u, v) : u ∈ L, v ∈ R, f(u, v) = 1}`,
 inn:[{k:"E", lab:"Kanter (L-R, L = a–d, R = w–z)", def:"a-w a-x b-w c-x c-y d-y d-z", tilf:() => { const s = new Set(); while (s.size < 7) s.add("abcd"[R(0, 3)] + "-" + "wxyz"[R(0, 3)]); return [...s].join(" "); }}],
 lag({E}){
  const ke = String(E).trim().split(/\s+/).filter(Boolean).map(x => { const m = x.match(/^([a-d])-([w-z])$/); if (!m) throw new Error(`Ukjent kant «${x}». Bruk a-w (L = a–d, R = w–z).`); return [m[1], m[2]]; });
  const L = [...new Set(ke.map(x => x[0]))].sort(), Rr = [...new Set(ke.map(x => x[1]))].sort();
  const pos = {s:[40,170], t:[560,170]}; L.forEach((u, i) => pos[u] = [190, 50 + i * (240 / Math.max(1, L.length - 1 || 1))]); Rr.forEach((v, i) => pos[v] = [410, 50 + i * (240 / Math.max(1, Rr.length - 1 || 1))]);
  if (L.length === 1) pos[L[0]] = [190, 170]; if (Rr.length === 1) pos[Rr[0]] = [410, 170];
  const kanter = [...L.map(u => ["s", u, 1]), ...ke.map(([u, v]) => [u, v, 1]), ...Rr.map(v => [v, "t", 1])];
  this.G = {pos, w: 600, h: 340, dir: true, vekt: true, kanter}; const G = this.G, N = noder(G), c = {}, f = {}, St = [], synlig = new Set();
  kanter.forEach(([u, v]) => { c[u + ">" + v] = 1; f[u + ">" + v] = 0; });
  const cf = (u, v) => (c[u + ">" + v] !== undefined ? c[u + ">" + v] - f[u + ">" + v] : 0) + (c[v + ">" + u] !== undefined ? f[v + ">" + u] : 0);
  const verdi = () => L.reduce((s, u) => s + f["s>" + u], 0);
  const snap = (l, note, ek = {}) => St.push({l, note, grafG:{...G, kanter: kanter.filter(k => synlig.has(k[0] + ">" + k[1]))}, graf:{n: ek.n || {}, e:{...Object.fromEntries(ke.filter(([u, v]) => f[u + ">" + v]).map(([u, v]) => [u + ">" + v, "tre"])), ...(ek.e || {})}, el:Object.fromEntries(kanter.map(([u, v]) => [u + ">" + v, f[u + ">" + v] + "/1"]))}, lister:[{n:"Matching", mengde:true, v: ke.filter(([u, v]) => f[u + ">" + v]).map(([u, v]) => u + v)}, ...(ek.sti ? [{n:"p", v: ek.sti}] : [])], vars:{"|f|": verdi()}});
  snap(1, `L = {${L.join(", ")}}, R = {${Rr.join(", ")}}. Ny kilde s og sluk t.`);
  kanter.filter(k => k[0] === "s").forEach(k => synlig.add(k[0] + ">" + k[1])); snap(2, "Kanter fra s til hver node i L.");
  ke.forEach(([u, v]) => synlig.add(u + ">" + v)); snap(3, "De opprinnelige kantene, rettet fra L til R.");
  kanter.filter(k => k[1] === "t").forEach(k => synlig.add(k[0] + ">" + k[1])); snap(4, "Kanter fra hver node i R til t.");
  for (;;){
    const pre = {s: null}, Q = ["s"];
    while (Q.length && !("t" in pre)){ const u = Q.shift(); for (const v of N) if (!(v in pre) && cf(u, v) > 0){ pre[v] = u; Q.push(v); } }
    if (!("t" in pre)) break;
    const sti = []; let v = "t"; while (v !== null){ sti.unshift(v); v = pre[v]; }
    const par = sti.slice(1).map((v2, i) => [sti[i], v2]), e = {}; let bak = false;
    par.forEach(([a, b]) => { if (c[a + ">" + b] !== undefined && f[a + ">" + b] < c[a + ">" + b]){ f[a + ">" + b]++; e[a + ">" + b] = "sti"; } else { f[b + ">" + a]--; e[b + ">" + a] = "forkastet"; bak = true; } });
    snap(5, `Forøkende sti ${sti.join(" → ")}.${bak ? " Den går baklengs over en matchet kant (rødt), så den matchingen byttes ut." : ""}`, {e, sti});
  }
  const M = ke.filter(([u, v]) => f[u + ">" + v]);
  sjekk(new Set(M.map(x => x[0])).size === M.length && new Set(M.map(x => x[1])).size === M.length, "ikke en matching");
  snap(6, `Maksimal matching: {${M.map(([u, v]) => "(" + u + ", " + v + ")").join(", ")}}, ${M.length} par. Høyst |V| forøkninger, så O(VE).`);
  return St;
 }});

// ================= T13 (forelesning 13) =================
const G_FP = {pos:{s:[60,170], a:[200,60], b:[200,280], c:[360,60], d:[360,280], t:[520,170]}, w:580, h:340, dir:true, vekt:true,
  kanter:[["s","a",2],["s","b",6],["a","b",1],["a","c",7],["b","d",2],["d","c",1],["c","t",1],["d","t",5],["b","t",9]]};
const naar = (E, fra, til) => { const se = new Set([fra]), Q = [fra]; while (Q.length){ const u = Q.shift(); for (const [x, y] of E) if (x === u && !se.has(y)){ se.add(y); Q.push(y); } } return se.has(til); };
const bfsSti = (E, s, t) => { const pre = {[s]: null}, Q = [s]; while (Q.length){ const u = Q.shift(); for (const [x, y] of E.slice().sort((p, q) => p[1] < q[1] ? -1 : 1)) if (x === u && !(y in pre)){ pre[y] = u; Q.push(y); } } if (!(t in pre)) return null; const p = [t]; while (pre[p[0]] !== null) p.unshift(pre[p[0]]); return p; };
const dijSti = (E, s, t) => { const d = {[s]: 0}, pre = {[s]: null}, ferdig = new Set(); for (;;){ let u = null; for (const v in d) if (!ferdig.has(v) && (u === null || d[v] < d[u])) u = v; if (u === null) break; ferdig.add(u); for (const [x, y, w] of E) if (x === u && (d[y] === undefined || d[u] + w < d[y])){ d[y] = d[u] + w; pre[y] = u; } } if (d[t] === undefined) return null; const p = [t]; while (pre[p[0]] !== null) p.unshift(pre[p[0]]); return {p, w: d[t]}; };
const stiKanter = p => Object.fromEntries(p.slice(1).map((v, i) => [p[i] + ">" + v, "sti"]));

ny({id:"finn-sti-fra-beslutning", navn:"Find-Path via beslutning", t:"T13", fl:"13", blokker:["FIND-PATH"], G:G_FP,
 fast:"Grafen er fast og rettet. Naboene prøves i alfabetisk rekkefølge.",
 om:"Søk via beslutning: hvis vi kan avgjøre «finnes det en sti fra v til t?», kan vi også finne stien. Gå til en nabo som beslutningsalgoritmen sier ja for, og fortsett derfra. Det blir høyst |V| steg med høyst |V| spørsmål hvert. Lysarkenes versjon har ikke med basistilfellet; det er lagt til i linje 1–2 her.",
 kode:`FIND-PATH(G, s, t)
1  if s == t
2      return ⟨t⟩
3  for hver v ∈ G.Adj[s]
4      // beslutning: finnes det en sti fra v til t?
5      if HAS-PATH(G, v, t)
6          p = FIND-PATH(G, v, t)
7          return ⟨s⟩ + p
8  return NIL`,
 inn:[{k:"st", lab:"Fra og til (s t)", def:"s t", tilf:() => "s " + "abcdt"[R(0, 4)]}],
 lag({st}){
  const [s0, t0] = String(st).trim().split(/\s+/), G = G_FP, N = noder(G); if (!N.includes(s0) || !N.includes(t0)) throw new Error(`Bruk to av ${N.join(", ")}.`);
  const St = [], stack = [], sti = []; let kall = 0;
  const snap = (l, note, ek = {}) => St.push({l, note, stack: stack.slice(), graf:{n:{[t0]: "ok", ...Object.fromEntries(sti.map(v => [v, "svart"])), ...(ek.n || {})}, e:{...stiKanter(sti), ...(ek.e || {})}}, vars:{"spørsmål til HAS-PATH": kall}});
  const fp = u => {
    stack.push(`FIND-PATH(G, ${u}, ${t0})`); sti.push(u);
    if (u === t0){ snap(1, `s = t = ${t0}.`, {n:{[u]: "aktiv"}}); snap(2, `return ⟨${t0}⟩.`, {n:{[u]: "aktiv"}}); stack.pop(); return [t0]; }
    snap(1, `${u} ≠ ${t0}.`, {n:{[u]: "aktiv"}});
    for (const v of adj(G, u)){
      snap(3, `v = ${v}.`, {n:{[u]: "aktiv", [v]: "hl"}, e:{[u + ">" + v]: "aktiv"}});
      snap(4, `Spør: finnes det en sti fra ${v} til ${t0}?`, {n:{[u]: "aktiv", [v]: "hl"}, e:{[u + ">" + v]: "aktiv"}});
      kall++; const ja = naar(G.kanter, v, t0);
      snap(5, `HAS-PATH(G, ${v}, ${t0}) = ${ja ? "TRUE" : "FALSE"}.`, {n:{[u]: "aktiv", [v]: ja ? "ok" : "dim"}, e:{[u + ">" + v]: ja ? "aktiv" : "forkastet"}});
      if (ja){ snap(6, `Fortsett fra ${v}.`, {n:{[u]: "aktiv", [v]: "ok"}, e:{[u + ">" + v]: "aktiv"}}); const p = fp(v); snap(7, `return ⟨${[u, ...p].join(", ")}⟩.`, {n:{[u]: "aktiv"}}); stack.pop(); return [u, ...p]; }
    }
    sti.pop(); snap(8, `Ingen nabo av ${u} når ${t0}: return NIL.`, {n:{[u]: "dim"}}); stack.pop(); return null;
  };
  const p = fp(s0);
  sjekk(!p || (p[0] === s0 && p[p.length - 1] === t0 && p.slice(1).every((v, i) => G.kanter.some(k => k[0] === p[i] && k[1] === v))), "ikke en sti");
  snap(0, p ? `Stien ${p.join(" → ")} er funnet med ${kall} spørsmål til beslutningsalgoritmen. Polynomisk mange kall, så søket er like vanskelig som beslutningen (opp til polynomisk faktor).` : `Ingen sti fra ${s0} til ${t0}.`, {e: p ? stiKanter(p) : {}});
  return St;
 }});

ny({id:"korteste-via-beslutning", navn:"Korteste sti via beslutning", t:"T13", fl:"13", blokker:["FIND-SHORTEST-PATH", "FIND-PATH", "FIND-SHORTEST-WEIGHTED-PATH"], G:G_FP,
 fast:"Grafen er fast og rettet, fra s til t.",
 om:"Optimering via søk: en algoritme som finner en sti med høyst k kanter (eller vekt høyst k), gir også den korteste stien. Prøv k = 0, 1, 2, … til svaret blir ja, eller bruk binærsøk på k når vektene kan være store.",
 kode:`FIND-PATH(G, s, t, k)                  // en sti med høyst k kanter, eller NIL
1  // finn en korteste sti p fra s til t (for eksempel med BFS)
2  if p ≠ NIL and |p| ≤ k
3      return p
4  else return NIL

FIND-SHORTEST-PATH(G, s, t)
1  for k = 0 to |G.V| − 1
2      p = FIND-PATH(G, s, t, k)          // sti med høyst k kanter?
3      if p ≠ NIL
4          return p

FIND-SHORTEST-WEIGHTED-PATH(G, w, s, t)
1  la p være en sti fra s til t
2  lo = 0;  hi = w(p)
3  while lo < hi
4      k = ⌊(lo + hi)/2⌋
5      // finn en sti q med w(q) ≤ k, eller NIL
6      if q ≠ NIL
7          p = q;  hi = k
8      else lo = k + 1
9  return p`,
 inn:[{k:"mod", lab:"Variant: kanter eller vekt", def:"kanter", tilf:() => ["kanter", "vekt"][R(0, 1)]}],
 lag({mod}){
  const m = String(mod).trim(), G = G_FP, St = [], stack = []; if (!["kanter", "vekt"].includes(m)) throw new Error("Variant må være kanter eller vekt.");
  const snap = (b, l, note, ek = {}) => St.push({b, l, note, stack: stack.slice(), graf:{n:{s: "ok", t: "ok"}, e: ek.e || {}}, lister: ek.p ? [{n: ek.pn || "p", v: ek.p}] : [], vars: ek.vars || {}});
  if (m === "kanter"){
    const B = "FIND-SHORTEST-PATH", N = noder(G).length;
    for (let k = 0; k <= N - 1; k++){
      snap(B, 1, `k = ${k}.`, {vars:{k}});
      snap(B, 2, `Finnes det en sti med høyst ${k} kanter?`, {vars:{k}});
      stack.push(`FIND-PATH(G, s, t, ${k})`);
      const p = bfsSti(G.kanter, "s", "t");
      snap("FIND-PATH", 1, `BFS finner en korteste sti ⟨${p.join(", ")}⟩ med ${p.length - 1} kanter.`, {e: stiKanter(p), p, vars:{k}});
      const ok = p.length - 1 <= k;
      snap("FIND-PATH", 2, `${p.length - 1} ${ok ? "≤" : ">"} ${k}.`, {e: stiKanter(p), p, vars:{k}});
      if (ok){ snap("FIND-PATH", 3, "return p.", {e: stiKanter(p), p, vars:{k}}); stack.pop(); snap(B, 3, "p ≠ NIL.", {e: stiKanter(p), p, vars:{k}}); snap(B, 4, `return ⟨${p.join(", ")}⟩: korteste sti har ${k} kanter.`, {e: stiKanter(p), p, vars:{k}}); break; }
      snap("FIND-PATH", 4, "return NIL.", {vars:{k}}); stack.pop(); snap(B, 3, "p = NIL: prøv neste k.", {vars:{k}});
    }
    snap(B, 0, "Høyst |V| kall til FIND-PATH. Med binærsøk på k holder det med O(lg |V|) kall.");
  } else {
    const B = "FIND-SHORTEST-WEIGHTED-PATH", wt = p => p.slice(1).reduce((s2, v, i) => s2 + G.kanter.find(k => k[0] === p[i] && k[1] === v)[2], 0);
    let p = bfsSti(G.kanter, "s", "t"); snap(B, 1, `En sti fra s til t: ⟨${p.join(", ")}⟩ (her funnet med BFS).`, {e: stiKanter(p), p});
    let lo = 0, hi = wt(p); snap(B, 2, `lo = 0, hi = w(p) = ${hi}.`, {e: stiKanter(p), p, vars:{lo, hi}});
    const best = dijSti(G.kanter, "s", "t").w;
    for (;;){
      snap(B, 3, lo < hi ? `lo = ${lo} < hi = ${hi}.` : `lo = hi = ${lo}: ferdig.`, {e: stiKanter(p), p, vars:{lo, hi}});
      if (lo >= hi) break;
      const k = Math.floor((lo + hi) / 2); snap(B, 4, `k = ⌊(${lo} + ${hi})/2⌋ = ${k}.`, {e: stiKanter(p), p, vars:{lo, hi, k}});
      const d = dijSti(G.kanter, "s", "t"), q = d.w <= k ? d.p : null;
      snap(B, 5, q ? `Finnes det en sti med vekt ≤ ${k}? Ja: ⟨${q.join(", ")}⟩ med vekt ${d.w}.` : `Finnes det en sti med vekt ≤ ${k}? Nei.`, {e: q ? stiKanter(q) : {}, p: q || ["NIL"], pn: "q", vars:{lo, hi, k}});
      if (q){ snap(B, 6, "q ≠ NIL.", {e: stiKanter(q), p: q, pn: "q", vars:{lo, hi, k}}); p = q; hi = k; snap(B, 7, `p = q, hi = ${k}.`, {e: stiKanter(p), p, vars:{lo, hi, k}}); }
      else { snap(B, 6, "q = NIL.", {e: stiKanter(p), p, vars:{lo, hi, k}}); lo = k + 1; snap(B, 8, `lo = ${lo}.`, {e: stiKanter(p), p, vars:{lo, hi, k}}); }
    }
    sjekk(wt(p) === best && lo === best, "feil vekt");
    snap(B, 9, `return ⟨${p.join(", ")}⟩ med vekt ${wt(p)}. Binærsøket bruker O(lg w(p)) spørsmål, altså polynomisk i antall bit i vektene.`, {e: stiKanter(p), p});
  }
  return St;
 }});

ny({id:"verifiser-sti", navn:"Verify-Short-Path og Verify-Long-Path", t:"T13", fl:"13", blokker:["VERIFY-SHORT-PATH", "VERIFY-LONG-PATH"], G:G_FP,
 fast:"Grafen er fast og rettet (vektene brukes ikke). Spørsmålet er om det finnes en sti fra s til t med høyst (kort) eller minst (lang) k kanter.",
 om:"En verifikator for et problem i NP får en instans og et sertifikat (her en sti p[1..n]) og sjekker i polynomisk tid at sertifikatet viser at svaret er ja. Begge problemene ligger i NP. SHORT-PATH ligger også i P (BFS), mens LONG-PATH er NP-komplett.",
 kode:`VERIFY-SHORT-PATH(G, u, v, k; p, n)    // sertifikat: stien p[1..n]
1  if n − 1 > k                           // for mange kanter
2      return FALSE
3  if p[1] ≠ u or p[n] ≠ v
4      return FALSE
5  for i = 1 to n − 1
6      if (p[i], p[i + 1]) ∉ G.E
7          return FALSE
8  return TRUE

VERIFY-LONG-PATH(G, u, v, k; p, n)
1  if n − 1 < k                           // for få kanter
2      return FALSE
3  if p[1] ≠ u or p[n] ≠ v
4      return FALSE
5  for i = 1 to n − 1
6      if (p[i], p[i + 1]) ∉ G.E
7          return FALSE
8  return TRUE`,
 inn:[{k:"mod", lab:"Variant: kort eller lang", def:"kort", tilf:() => ["kort", "lang"][R(0, 1)]}, {k:"k", lab:"k", def:"3", tilf:() => String(R(2, 5))}, {k:"p", lab:"Sertifikat p (noder)", def:"s a b d t", tilf:() => ["s a c t", "s b d c t", "s a b d c t", "s b t", "s a d t"][R(0, 4)]}],
 lag({mod, k, p}){
  const m = String(mod).trim(); if (!["kort", "lang"].includes(m)) throw new Error("Variant må være kort eller lang.");
  const kk = tall(k, "k", {min: 0, max: 9, len: [1, 1]})[0], P = String(p).trim().split(/\s+/).filter(Boolean), n = P.length, G = G_FP, N = noder(G), B = m === "kort" ? "VERIFY-SHORT-PATH" : "VERIFY-LONG-PATH";
  if (!n || n > 9 || P.some(x => !N.includes(x))) throw new Error(`Skriv 1–9 noder blant ${N.join(", ")}.`);
  const St = [], ok = {};
  const snap = (l, note, ek = {}) => St.push({b: B, l, note, graf:{n:{s: "ok", t: "ok", ...(ek.n || {})}, e:{...ok, ...(ek.e || {})}}, arrs:[{n:"p", v:P, c: ek.c || {}}], vars:{n, "n − 1": n - 1, k: kk, ...(ek.vars || {})}});
  const feil = m === "kort" ? n - 1 > kk : n - 1 < kk;
  snap(1, `n − 1 = ${n - 1} ${m === "kort" ? (feil ? ">" : "≤") : (feil ? "<" : "≥")} k = ${kk}.`);
  if (feil){ snap(2, `return FALSE: stien har for ${m === "kort" ? "mange" : "få"} kanter.`); return St; }
  const ende = P[0] === "s" && P[n - 1] === "t";
  snap(3, `p[1] = ${P[0]}, p[${n}] = ${P[n - 1]}${ende ? ": riktige endepunkter." : "."}`, {c:{1: P[0] === "s" ? "ok" : "piv", [n]: P[n - 1] === "t" ? "ok" : "piv"}});
  if (!ende){ snap(4, "return FALSE: stien starter eller slutter feil sted."); return St; }
  for (let i = 1; i < n; i++){
    snap(5, `i = ${i}.`, {c:{[i]: "hl", [i + 1]: "hl"}, vars:{i}});
    const har = G.kanter.some(x => x[0] === P[i - 1] && x[1] === P[i]);
    snap(6, `(${P[i - 1]}, ${P[i]}) ${har ? "∈" : "∉"} G.E.`, {c:{[i]: "hl", [i + 1]: "hl"}, e: har ? {[P[i - 1] + ">" + P[i]]: "aktiv"} : {}, vars:{i}});
    if (!har){ snap(7, "return FALSE: sertifikatet er ikke en sti i G.", {c:{[i]: "piv", [i + 1]: "piv"}, vars:{i}}); return St; }
    ok[P[i - 1] + ">" + P[i]] = "sti";
  }
  snap(8, `return TRUE: p er en sti fra s til t med ${n - 1} kanter. Sjekken tar O(n) kantoppslag, altså polynomisk tid.`);
  return St;
 }});
})();
