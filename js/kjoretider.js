// Kjøretider: alle funksjonene fra teorien med beste, gjennomsnittlige og verste kjøretid, i samme rekkefølge som teoridelen.
(function(){
"use strict";
const EXT = window.EXT = window.EXT || {}; EXT.routes = EXT.routes || {}; EXT.bind = EXT.bind || {}; EXT.search = EXT.search || [];

// [funksjon, beste, gjennomsnitt, verste, krav eller merknad, kodevisualisering]
// Én verdi i stedet for tre betyr at den gjelder i alle tilfeller.
const K = {
T01: [
 ["Insertion-Sort", "Θ(n)", "Θ(n²)", "Θ(n²)", "Beste: allerede sortert. Verste: baklengs sortert. Stabil, på stedet.", "insertion-sort"],
],
T02: [
 ["Stack-Empty, Push, Pop", "Θ(1)", "", "", "", "stakk"],
 ["Enqueue, Dequeue", "Θ(1)", "", "", "Sirkulær kø i tabell.", "ko"],
 ["List-Search", "Θ(1)", "Θ(n)", "Θ(n)", "Beste: nøkkelen ligger først.", "lenket-liste"],
 ["List-Prepend, List-Insert", "Θ(1)", "", "", "", "lenket-liste"],
 ["List-Delete", "Θ(1)", "", "", "Krever peker til elementet og dobbeltlenket liste. Med søk først: Θ(n).", "lenket-liste"],
 ["Direct-Address-Search, -Insert, -Delete", "Θ(1)", "", "", "Krever en plass per mulig nøkkel (Θ(|U|) plass).", "direkte-adressering"],
 ["Chained-Hash-Insert", "Θ(1)", "", "", "Setter inn først i listen uten å sjekke om nøkkelen finnes.", "hash"],
 ["Chained-Hash-Search", "Θ(1)", "Θ(1 + α)", "Θ(n)", "Gjennomsnitt krever enkel uniform hashing; α = n/m. Verste: alle i samme liste.", "hash"],
 ["Chained-Hash-Delete", "Θ(1)", "", "", "Krever peker til elementet og dobbeltlenkede lister.", "hash"],
 ["Multipop", "Θ(1)", "", "Θ(min(s, k))", "s = antall i stakken. Amortisert O(1) per operasjon i en følge av Push, Pop og Multipop.", "multipop"],
 ["Table-Insert (dobling)", "Θ(1)", "amortisert Θ(1)", "Θ(n)", "Verste: tabellen er full og alt kopieres. n innsettinger koster totalt < 3n.", "dynamisk-tabell"],
],
T03: [
 ["Merge-Sort", "Θ(n lg n)", "", "", "Stabil, ikke på stedet (Θ(n) ekstra plass). T(n) = 2T(n/2) + Θ(n).", "merge-sort"],
 ["Merge", "Θ(n)", "", "", "n = r − p + 1.", "merge-sort"],
 ["Partition", "Θ(n)", "", "", "", "partition"],
 ["Quicksort", "Θ(n lg n)", "Θ(n lg n)", "Θ(n²)", "Verste: skjev deling hver gang, f.eks. sortert input eller alle like. Ikke stabil, på stedet.", "quicksort"],
 ["Randomized-Partition", "Θ(n)", "", "", "", "randomized-quicksort"],
 ["Randomized-Quicksort", "Θ(n lg n)", "forventet Θ(n lg n)", "Θ(n²)", "Forventet kjøretid gjelder for alle input; verste tilfelle er svært usannsynlig.", "randomized-quicksort"],
 ["Bisect", "Θ(1)", "Θ(lg n)", "Θ(lg n)", "Krever sortert tabell. Beste: treff i midten med en gang.", "bisect"],
],
T04: [
 ["Counting-Sort", "Θ(n + k)", "", "", "Heltall i 0..k. Stabil. Lineær når k = O(n).", "counting-sort"],
 ["Radix-Sort", "Θ(d(n + k))", "", "", "d siffer med k mulige verdier, stabil sortering per siffer. Lineær når d er konstant og k = O(n).", "radix-sort"],
 ["Bucket-Sort", "Θ(n)", "Θ(n)", "Θ(n²)", "Gjennomsnitt krever uniformt fordelt input i [0, 1). Verste: alt i samme bøtte.", "bucket-sort"],
 ["Randomized-Select", "Θ(n)", "forventet Θ(n)", "Θ(n²)", "Kalles Rand-Sel på lysarkene.", "randomized-select"],
 ["Select", "Θ(n)", "", "", "Median av medianer, grupper på 5. Θ(n) også i verste tilfelle.", "select"],
 ["Partition-Around", "Θ(n)", "", "", "", "select"],
],
T05: [
 ["Max-Heapify", "Θ(1)", "O(lg n)", "Θ(lg n)", "Θ(h) for høyden h til noden. Beste: haug-egenskapen holder allerede.", "max-heapify"],
 ["Build-Max-Heap", "Θ(n)", "", "", "Ikke Θ(n lg n): de fleste nodene ligger lavt i treet.", "build-max-heap"],
 ["Heapsort", "Θ(n lg n)", "Θ(n lg n)", "Θ(n lg n)", "Ikke stabil, på stedet. Beste Θ(n) bare hvis alle elementene er like.", "heapsort"],
 ["Max-Heap-Maximum", "Θ(1)", "", "", "", "prioritetsko"],
 ["Max-Heap-Extract-Max", "O(lg n)", "", "", "", "prioritetsko"],
 ["Max-Heap-Increase-Key", "Θ(1)", "O(lg n)", "Θ(lg n)", "Beste: nøkkelen er fortsatt ikke større enn forelderen.", "prioritetsko"],
 ["Max-Heap-Insert", "Θ(1)", "O(lg n)", "Θ(lg n)", "Beste: ny nøkkel er minst. Krever ledig plass i tabellen.", "prioritetsko"],
 ["Heap-Selection-Sort", "Θ(n lg n)", "", "", "Med ny tabell B eller på stedet (da er det Heapsort).", "heap-selection-sort"],
 ["Inorder-Tree-Walk", "Θ(n)", "", "", "", "tree-insert"],
 ["Tree-Search, Iterative-Tree-Search", "Θ(1)", "Θ(lg n)", "Θ(n)", "O(h). Gjennomsnitt gjelder et tilfeldig bygd tre; verste er et tre som er en lang sti.", "tree-search"],
 ["Tree-Minimum, Tree-Maximum, Tree-Successor", "Θ(1)", "Θ(lg n)", "Θ(n)", "O(h).", ""],
 ["Tree-Insert", "Θ(1)", "Θ(lg n)", "Θ(n)", "O(h). Sortert innsetting gir verste tilfelle.", "tree-insert"],
 ["Tree-Delete (med Transplant)", "Θ(1)", "Θ(lg n)", "Θ(n)", "O(h).", ""],
],
T06: [
 ["Cut-Rod (naiv rekursjon)", "Θ(2ⁿ)", "", "", "Løser de samme delproblemene om igjen: 2ⁿ kall.", "cut-rod-naiv"],
 ["Memoized-Cut-Rod", "Θ(n²)", "", "", "n + 1 delproblemer, O(n) valg hver.", "cut-rod"],
 ["Bottom-Up-Cut-Rod", "Θ(n²)", "", "", "", "bottom-up-cut-rod"],
 ["LCS-Length", "Θ(mn)", "", "", "Θ(mn) plass for tabellene b og c.", "lcs"],
 ["Print-LCS", "Θ(m + n)", "", "", "Verste O(m + n); minst max(m, n) hvis LCS følger diagonalen.", "print-lcs"],
 ["Knapsack (rekursiv, uten memo)", "Θ(n)", "", "O(2ⁿ)", "Beste: ingen gjenstand får plass.", "ryggsekk-rekursiv"],
 ["Knapsack′ (nedenfra og opp)", "Θ(nW)", "", "", "Pseudopolynomisk: W kan være eksponentielt stor i antall bit.", "ryggsekk-rekursiv"],
],
T07: [
 ["Rec-Act-Sel (Recursive-Activity-Selector)", "Θ(n)", "", "", "Krever at aktivitetene er sortert etter sluttid.", "rekursiv-aktivitet"],
 ["Greedy-Activity-Selector", "Θ(n)", "", "", "Krever sortert etter sluttid. Med sortering: Θ(n lg n).", "activity"],
 ["Fraksjonell (kontinuerlig) ryggsekk", "Θ(n lg n)", "", "", "Sorteringen dominerer.", "kontinuerlig-ryggsekk"],
 ["Huffman", "O(n lg n)", "", "", "Med binærheap som prioritetskø; n = antall tegn.", "huffman"],
 ["Decode-PFC", "Θ(n)", "", "", "n = antall bit.", "decode-pfc"],
],
T08: [
 ["BFS", "O(V + E)", "", "", "Med naboliste. Med nabomatrise: Θ(V²).", "bfs"],
 ["DFS (med DFS-Visit)", "Θ(V + E)", "", "", "Med naboliste. Med nabomatrise: Θ(V²).", "dfs"],
 ["Traverse′", "Θ(V + E)", "", "", "Med farger: hver node én gang.", "traverse"],
 ["Traverse (uten farger)", "", "", "eksponentiell", "Besøker en node én gang per enkel sti fra starten.", "traverse"],
 ["Topological-Sort", "Θ(V + E)", "", "", "Krever en DAG.", "topologisk-sortering"],
 ["Strongly-Connected-Components", "Θ(V + E)", "", "", "To DFS-er, pluss Θ(V + E) for å lage Gᵀ.", "scc"],
],
T09: [
 ["Make-Set", "Θ(1)", "", "", "", "disjunkte-mengder"],
 ["Union", "amortisert O(α(n))", "", "", "Med union by rank og stikomprimering.", "disjunkte-mengder"],
 ["Link", "Θ(1)", "", "", "", "disjunkte-mengder"],
 ["Find-Set", "Θ(1)", "amortisert O(α(n))", "O(lg n)", "Med union by rank og stikomprimering. m operasjoner: O(m·α(n)).", "disjunkte-mengder"],
 ["Connected-Components", "O((V + E)·α(V))", "", "", "", "sammenhengende-komponenter"],
 ["Same-Component", "amortisert O(α(V))", "", "", "", "sammenhengende-komponenter"],
 ["MST-Kruskal", "O(E lg V)", "", "", "Sorteringen av kantene dominerer.", "kruskal"],
 ["MST-Prim", "O(E lg V)", "", "", "Med binærheap. Fibonacci-heap: O(E + V lg V). Usortert tabell: O(V²).", "prim"],
],
T10: [
 ["Initialize-Single-Source", "Θ(V)", "", "", "", "bellman-ford"],
 ["Relax", "Θ(1)", "", "", "I Dijkstra kommer Decrease-Key i tillegg: O(lg V) med binærheap.", "bellman-ford"],
 ["Bellman-Ford", "Θ(VE)", "", "", "Tillater negative kanter og oppdager negative sykler som kan nås fra s.", "bellman-ford"],
 ["Dag-Shortest-Paths", "Θ(V + E)", "", "", "Krever en DAG. Negative kanter er lov.", "dag-shortest-paths"],
 ["Dijkstra", "O((V + E) lg V)", "", "", "Krever w ≥ 0. Binærheap. Fibonacci-heap: O(E + V lg V). Usortert tabell: O(V²).", "dijkstra"],
],
T11: [
 ["Slow-APSP (Extend-Shortest-Paths)", "Θ(V⁴)", "", "", "Θ(V³) per «multiplikasjon». Med kvadrering: Θ(V³ lg V).", ""],
 ["Floyd-Warshall", "Θ(V³)", "", "", "Negative kanter er lov, men ingen negative sykler. Θ(V³) plass med alle D⁽ᵏ⁾.", "floyd-warshall"],
 ["Floyd-Warshall′ (med Π)", "Θ(V³)", "", "", "Θ(V²) plass: én matrise holder.", "floyd-warshall"],
 ["Transitive-Closure", "Θ(V³)", "", "", "", "transitive-closure"],
 ["Print-All-Pairs-Shortest-Path", "Θ(1)", "", "O(V)", "Lineær i antall noder på veien.", "print-all-pairs"],
 ["Dijkstra fra hver node", "O(VE lg V)", "", "", "Krever w ≥ 0. Binærheap. Bedre enn Θ(V³) for glisne grafer.", ""],
],
T12: [
 ["Ford-Fulkerson", "O(E·|f*|)", "", "", "Krever heltallige kapasiteter; |f*| = verdien av maks-flyten. Med irrasjonale kapasiteter kan den gå evig.", "ford-fulkerson"],
 ["Edmonds-Karp", "O(VE²)", "", "", "Ford-Fulkerson med BFS. Uavhengig av kapasitetene.", "ford-fulkerson"],
 ["Maksimal bipartitt matching (via flyt)", "O(VE)", "", "", "|f*| ≤ V, så Ford-Fulkerson gir O(VE).", "bipartitt-matching"],
],
T13: [
 ["Verify-Short-Path, Verify-Long-Path", "O(n)", "", "", "n = antall noder i sertifikatet, med O(1) kantoppslag (nabomatrise).", "verifiser-sti"],
 ["Find-Path via beslutning", "O(V²)", "", "", "Antall kall til beslutningsalgoritmen: høyst |V| per steg.", "finn-sti-fra-beslutning"],
 ["Find-Shortest-Path", "", "", "|V| kall", "Kall til Find-Path(G, s, t, k) for k = 0, 1, …", "korteste-via-beslutning"],
 ["Find-Shortest-Weighted-Path", "", "", "O(lg w(p)) kall", "Binærsøk på k; polynomisk i antall bit i vektene.", "korteste-via-beslutning"],
],
T14: [
 ["Gale-Shapley", "Θ(n)", "", "O(n²)", "Høyst n² frierier. Beste: alle får førstevalget sitt.", "gale-shapley"],
]};

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const rad = ([f, b, g, v, m, id]) => {
  const navn = id ? `<a href="#/kode/${id}">${esc(f)}</a>` : esc(f);
  const celler = !g && !v && b ? `<td colspan="3" style="text-align:center">${esc(b)}</td>` : `<td>${esc(b || "–")}</td><td>${esc(g || "–")}</td><td>${esc(v || "–")}</td>`;
  return `<tr><td><b>${navn}</b></td>${celler}<td class="small" style="min-width:13rem">${esc(m)}</td></tr>`;
};
let filter = "";
EXT.routes.kjoretider = () => {
  const f = filter.toLowerCase();
  const temaer = Object.keys(K).map(t => [t, K[t].filter(r => !f || r.join(" ").toLowerCase().includes(f))]).filter(([, r]) => r.length);
  const antall = Object.values(K).reduce((s, r) => s + r.length, 0);
  return `<h1>Kjøretider</h1><p class="lead">${antall} funksjoner fra teorien, i samme rekkefølge som der. En verdi over alle tre kolonnene gjelder i alle tilfeller. Klikk på et navn for å se koden steg for steg.</p>
  <div class="card"><input id="kj-sok" type="search" placeholder="Filtrer, f.eks. «heap» eller «V + E»" value="${esc(filter)}" style="width:100%;padding:.5rem .7rem;border:1px solid var(--line);border-radius:7px;background:var(--bg);color:var(--ink);font:inherit"></div>
  ${temaer.map(([t, rader]) => `<h2><a href="#/teori/${t}" style="text-decoration:none">${t}</a> ${esc(APP.temaById[t] ? APP.temaById[t].tittel : "")}</h2><div class="card tablewrap"><table><tr><th>Funksjon</th><th>Beste</th><th>Gjennomsnitt</th><th>Verste</th><th style="min-width:13rem">Krav / merknad</th></tr>${rader.map(rad).join("")}</table></div>`).join("") || '<p class="muted">Ingen treff.</p>'}`;
};
EXT.bind.kjoretider = () => { const s = document.getElementById("kj-sok"); if (s) s.oninput = () => { filter = s.value; const pos = s.selectionStart; APP.route(); const n = document.getElementById("kj-sok"); n.focus(); n.setSelectionRange(pos, pos); }; };
EXT.search.push({h:"#/kjoretider", t:"Kjøretider for alle funksjoner", s:"Øv: beste, gjennomsnitt og verste", x:"kjøretid kjøretider tabell beste gjennomsnitt verste tid kompleksitet"});
Object.entries(K).forEach(([t, r]) => r.forEach(x => EXT.search.push({h:"#/kjoretider", t:`Kjøretid: ${x[0]}`, s:`${t}: ${[x[1], x[2], x[3]].filter(Boolean).join(" / ")}`, x:("kjøretid " + x.join(" ")).toLowerCase()})));
window.KJORETIDER = K;
})();
