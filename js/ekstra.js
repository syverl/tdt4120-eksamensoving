// Fremdrift (utvidet) og ordliste.
(function(){
"use strict";
const EXT = window.EXT = window.EXT || {}; EXT.routes = EXT.routes || {}; EXT.bind = EXT.bind || {}; EXT.search = EXT.search || [];

// ---------- Ordliste: [norsk, engelsk, tema, forklaring] ----------
const ORD = [
["asymptotisk notasjon","asymptotic notation","T01","O, Ω, Θ, o og ω: hvordan en funksjon vokser når n blir stor, uten konstantfaktorer."],
["øvre grense (O)","upper bound","T01","f = O(g): f vokser ikke raskere enn g (opp til en konstant)."],
["nedre grense (Ω)","lower bound","T01","f = Ω(g): f vokser minst like raskt som g."],
["tett grense (Θ)","tight bound","T01","Både O og Ω."],
["verste tilfelle","worst case","T01","Input av størrelse n som gir lengst kjøretid."],
["løkkeinvariant","loop invariant","T01","Påstand som er sann før hver iterasjon. Brukes til å bevise korrekthet."],
["innsettingssortering","insertion sort","T01","Setter inn ett og ett element i den sorterte delen. Θ(n²) verst, Θ(n) best."],
["tabell","array","T02","Sammenhengende lagring med Θ(1) oppslag på indeks."],
["lenket liste","linked list","T02","Noder med pekere. Θ(1) innsetting gitt posisjon, Θ(n) søk."],
["stakk","stack","T02","LIFO: sist inn, først ut."],
["kø","queue","T02","FIFO: først inn, først ut."],
["hashtabell","hash table","T02","Tabell der nøkkel k lagres på plass h(k)."],
["kollisjon","collision","T02","To ulike nøkler med samme hashverdi."],
["kjeding","chaining","T02","Kollisjonshåndtering med en lenket liste per plass."],
["fyllingsgrad","load factor","T02","α = n/m, elementer per plass."],
["amortisert kjøretid","amortized running time","T02","Gjennomsnittlig kostnad per operasjon over en hel sekvens, garantert."],
["splitt og hersk","divide and conquer","T03","Del i delproblemer, løs rekursivt, kombiner."],
["rekurrens","recurrence","T03","Ligning som uttrykker T(n) ved T av mindre verdier."],
["masterteoremet","master theorem","T03","Løser T(n) = aT(n/b) + f(n) ved å sammenligne f(n) med n^(log_b a)."],
["rekursjonstre","recursion tree","T03","Tegning av rekursive kall med arbeid per nivå."],
["iterasjonsmetoden","iteration method","T03","Brett ut rekurrensen og summer."],
["binærsøk","binary search (Bisect)","T03","Halverer søkeområdet i en sortert tabell. Θ(lg n)."],
["stabil sortering","stable sort","T04","Like nøkler beholder innbyrdes rekkefølge."],
["sammenligningsbasert sortering","comparison sort","T04","Sortering som bare sammenligner elementer. Ω(n lg n)."],
["beslutningstre","decision tree","T04","Modell av en sammenligningssortering. Gir den nedre grensen."],
["tellesortering","counting sort","T04","Sorterer heltall i 0..k i Θ(n + k)."],
["seleksjon","selection","T04","Finne det i-te minste elementet."],
["haug / heap","heap","T05","Nesten komplett binærtre med heap-egenskapen."],
["prioritetskø","priority queue","T05","Insert og Extract-Max/Min. Ofte implementert med heap."],
["binært søketre","binary search tree","T05","Venstre ≤ node ≤ høyre. Operasjoner O(h)."],
["inorder-gjennomgang","inorder tree walk","T05","Venstre, node, høyre. Gir sortert rekkefølge i et BST."],
["etterfølger","successor","T05","Neste nøkkel i sortert rekkefølge."],
["dynamisk programmering","dynamic programming","T06","Splitt og hersk med lagring av svar på overlappende delproblemer."],
["memoisering","memoization","T06","Lagre svar fra rekursive kall så de ikke regnes ut på nytt."],
["optimal delstruktur","optimal substructure","T06","Optimal løsning består av optimale løsninger på delproblemer."],
["overlappende delproblemer","overlapping subproblems","T06","De samme delproblemene dukker opp mange ganger."],
["delproblemgraf","subproblem graph","T06","Noder = delproblemer, kanter = avhengigheter."],
["lengste felles delsekvens","longest common subsequence (LCS)","T06","Lengste sekvens som er delsekvens av begge strengene."],
["pseudopolynomisk","pseudo-polynomial","T06","Polynomisk i tallverdien (f.eks. W), men eksponentielt i antall bits."],
["grådig valg-egenskapen","greedy-choice property","T07","Et lokalt optimalt valg kan utvides til en global optimal løsning."],
["aktivitetsutvelgelse","activity selection","T07","Velg flest mulig ikke-overlappende aktiviteter: tidligst sluttid først."],
["prefikskode","prefix code","T07","Ingen kode er prefiks av en annen. Huffman gir en optimal prefikskode."],
["naboliste","adjacency list","T08","Liste over naboer for hver node. Θ(V + E) plass."],
["nabomatrise","adjacency matrix","T08","V × V-matrise. Θ(V²) plass."],
["bredde-først-søk","breadth-first search (BFS)","T08","Utforsker lag for lag med en FIFO-kø."],
["dybde-først-søk","depth-first search (DFS)","T08","Går så dypt som mulig først. Gir oppdagelses- og ferdigtider."],
["bakkant","back edge","T08","Kant til en forfar i DFS-treet. Finnes hvis og bare hvis grafen har en sykel."],
["foroverkant / krysskant","forward edge / cross edge","T08","Kant til en etterkommer som ikke er barn / kant mellom ubeslektede noder."],
["topologisk sortering","topological sort","T08","Ordning av nodene i en DAG der alle kanter peker framover."],
["sterkt sammenhengende komponent","strongly connected component (SCC)","T08","Maksimal nodemengde der alle kan nå alle."],
["spenntre","spanning tree","T09","Tre som inneholder alle nodene i grafen."],
["minimalt spenntre","minimum spanning tree (MST)","T09","Spenntre med minst total kantvekt."],
["snitt","cut","T09","Oppdeling av nodene i (S, V − S)."],
["lett kant","light edge","T09","Kanten med lavest vekt som krysser et snitt."],
["trygg kant","safe edge","T09","Kant som kan legges til A uten at A slutter å være del av et MST."],
["disjunkte mengder","disjoint sets (union-find)","T09","Make-Set, Find-Set og Union. Brukes i Kruskal."],
["stikomprimering","path compression","T09","Find-Set lar alle noder på stien peke direkte til roten."],
["relaksering","relaxation","T10","Forbedre v.d via kanten (u, v) hvis u.d + w(u, v) er mindre."],
["negativ sykel","negative-weight cycle","T10","Sykel med negativ totalvekt. Da finnes ingen korteste vei."],
["forgjenger","predecessor (π)","T10","Noden før i den beste kjente stien."],
["transitiv tillukning","transitive closure","T11","Om det finnes en sti fra i til j, for alle par."],
["flytnett","flow network","T12","Rettet graf med kapasiteter, kilde s og sluk t."],
["restnett","residual network","T12","Viser hvor mye mer flyt som kan sendes, også bakover."],
["flytforøkende sti","augmenting path","T12","s–t-sti i restnettet."],
["minimalt snitt","minimum cut","T12","Snitt med minst kapasitet. Lik maks flyt."],
["heltallsteoremet","integrality theorem","T12","Heltallskapasiteter ⇒ det finnes en heltallig maks flyt."],
["bipartitt matching","bipartite matching","T12","Matching i en todelt graf. Kan løses med maks flyt."],
["beslutningsproblem","decision problem","T13","Problem med ja/nei-svar."],
["reduksjon","reduction","T13","A ≤ₚ B: løs A ved hjelp av B med polynomisk oversettelse."],
["sertifikat","certificate","T13","Bevis for et ja-svar som kan sjekkes i polynomisk tid."],
["NP-komplett","NP-complete","T13","I NP og NP-hard."],
["nodedekke","vertex cover","T13","Nodemengde som berører alle kanter."],
["klikk","clique","T13","Nodemengde der alle par er naboer."],
["Hamilton-sykel","Hamiltonian cycle","T13","Sykel innom hver node nøyaktig én gang."],
["stabil matching","stable matching","T14","Matching uten blokkerende par."],
["blokkerende par","blocking pair","T14","To som begge foretrekker hverandre framfor partnerne sine."]
];
let filter = "";
EXT.routes.ordliste = () => {
  const f = filter.toLowerCase();
  const vis = ORD.filter(o => !f || o.join(" ").toLowerCase().includes(f));
  const grupper = {}; vis.forEach(o => (grupper[o[2]] = grupper[o[2]] || []).push(o));
  return `<h1>Ordliste</h1><p class="lead">${ORD.length} begreper på norsk og engelsk. Eksamen gis på norsk, men boka er på engelsk, og du kan svare på engelsk.</p>
  <div class="card"><input id="ord-sok" type="search" placeholder="Filtrer, f.eks. «snitt» eller «cut»" value="${APP.esc(filter)}" style="width:100%;padding:.5rem .7rem;border:1px solid var(--line);border-radius:7px;background:var(--bg);color:var(--ink);font:inherit"></div>
  ${Object.keys(grupper).sort().map(t => `<h2><a href="#/teori/${t}" style="text-decoration:none">${t}</a> ${APP.esc(APP.temaById[t].tittel)}</h2><div class="card tablewrap"><table><tr><th>Norsk</th><th>Engelsk</th><th>Forklaring</th></tr>${grupper[t].map(o => `<tr><td><b>${o[0]}</b></td><td><i>${o[1]}</i></td><td>${o[3]}</td></tr>`).join("")}</table></div>`).join("") || '<p class="muted">Ingen treff.</p>'}`;
};
EXT.bind.ordliste = () => { const s = document.getElementById("ord-sok"); if (s) { s.oninput = () => { filter = s.value; const pos = s.selectionStart; APP.route(); const n = document.getElementById("ord-sok"); n.focus(); n.setSelectionRange(pos, pos); }; } };
ORD.forEach(o => EXT.search.push({h:"#/ordliste", t:`${o[0]} = ${o[1]}`, s:"Ordliste", x:o.join(" ").toLowerCase()}));

// ---------- Fremdrift ----------
function vekter(){
  const p = {}; EKSAMENER.forEach(e => e.o.forEach(o => p[o[1]] = (p[o[1]] || 0) + 100 / e.o.length / EKSAMENER.length)); return p;
}
EXT.routes.fremdrift = () => {
  const S = APP.S, V = vekter(), gen = S.gen || {}, sim = (S.sim && S.sim.hist) || [];
  const rader = TEMA.map(t => {
    const q = APP.quizStat(t.id); const gs = (window.GEN || []).filter(g => g.t === t.id).reduce((a, g) => { const x = gen[g.id] || {n: 0, r: 0}; return {n: a.n + x.n, r: a.r + x.r}; }, {n: 0, r: 0});
    const n = q.svart + gs.n, r = q.riktig + gs.r; const andel = q.n ? q.svart / q.n : 0; const treff = n ? r / n : 0;
    const mestring = Math.round(100 * (n ? treff * Math.min(1, .4 + andel) : 0));
    return {t, q, gs, mestring, vekt: V[t.id] || 0, lest: !!S.lest[t.id], prioritet: (V[t.id] || 0) * (1 - mestring / 100)};
  });
  const neste = rader.slice().sort((a, b) => b.prioritet - a.prioritet).slice(0, 3);
  const q = APP.quizStat(), p = APP.planStat(); const gTot = Object.values(gen).reduce((a, x) => ({n: a.n + x.n, r: a.r + x.r}), {n: 0, r: 0});
  const feil = QUIZ.filter(x => S.quiz[x.id] && !S.quiz[x.id].ok);
  const sist = sim[sim.length - 1], best = sim.reduce((m, x) => Math.max(m, x.p), 0);
  return `<h1>Fremdrift</h1><p class="lead">Alt lagres bare i denne nettleseren. Bruk eksport og import nederst for å flytte fremdriften til en annen enhet.</p>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">
   <div class="card" style="margin:0"><b style="font-size:1.4rem">${q.svart}/${q.n}</b><div class="small muted">quizspørsmål besvart, ${q.svart ? Math.round(100 * q.riktig / q.svart) : 0} % riktig</div></div>
   <div class="card" style="margin:0"><b style="font-size:1.4rem">${gTot.n}</b><div class="small muted">genererte oppgaver, ${gTot.n ? Math.round(100 * gTot.r / gTot.n) : 0} % riktig</div></div>
   <div class="card" style="margin:0"><b style="font-size:1.4rem">${sim.length}</b><div class="small muted">øvingseksamener${sim.length ? `. Sist ${sist.p.toFixed(0)} %, best ${best.toFixed(0)} %` : ""}</div></div>
   <div class="card" style="margin:0"><b style="font-size:1.4rem">${p.ferdig}/${p.n}</b><div class="small muted">blokker i øvingsplanen</div></div>
  </div>
  <h2>Anbefalt nå</h2><div class="card"><p class="small muted">Temaene der du har mest å hente: høy eksamensvekt ganger lav mestring.</p><div class="row">${neste.map(x => `<a class="btn" href="#/teori/${x.t.id}">${x.t.id} ${APP.esc(x.t.tittel)} <span class="muted small">(${x.vekt.toFixed(0)} % av eksamen, mestring ${x.mestring} %)</span></a>`).join("")}</div></div>
  <h2>Per tema</h2><div class="card tablewrap"><table><tr><th>Tema</th><th>Eksamensvekt</th><th>Quiz</th><th>Generatorer</th><th>Teori</th><th>Mestring</th></tr>
  ${rader.map(x => `<tr><td><a href="#/teori/${x.t.id}">${x.t.id} ${APP.esc(x.t.tittel)}</a></td><td>${x.vekt.toFixed(1)} %</td><td>${x.q.svart}/${x.q.n}${x.q.svart ? ` · ${Math.round(100 * x.q.riktig / x.q.svart)} %` : ""}</td><td>${x.gs.n ? `${x.gs.r}/${x.gs.n}` : "–"}</td><td>${x.lest ? '<span class="chip ok">lest</span>' : '<span class="chip">ikke lest</span>'}</td><td style="min-width:120px"><div class="progress"><i style="width:${x.mestring}%;background:var(--${x.mestring >= 80 ? "ok" : x.mestring >= 50 ? "warn" : x.mestring ? "bad" : "line"})"></i></div><span class="small muted">${x.mestring} %</span></td></tr>`).join("")}</table>
  <p class="small muted">Mestring = andel riktig (quiz og generatorer), vektet ned når du har svart på lite av quizen for temaet. Eksamensvekt er snittet fra eksamensanalysen.</p></div>
  <h2>Spørsmål du har svart feil på (${feil.length})</h2>${feil.length ? feil.map((x, i) => APP.quizHTML(x, i + 1, feil.length)).join("") : '<p class="muted">Ingen ennå.</p>'}
  <h2>Eksporter, importer, nullstill</h2><div class="card"><div class="row">
   <a class="btn" id="fr-eksport" download="tdt4120-fremdrift.json">Last ned fremdrift (JSON)</a>
   <label class="btn" style="cursor:pointer">Importer fra fil<input type="file" id="fr-import" accept=".json,application/json" style="display:none"></label>
   <button class="btn" id="fr-null">Nullstill all fremdrift</button></div><p class="small" id="fr-msg"></p></div>`;
};
EXT.bind.fremdrift = () => {
  const S = APP.S, msg = document.getElementById("fr-msg");
  const ek = document.getElementById("fr-eksport"); ek.href = "data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(S));
  const erstatt = data => { Object.keys(S).forEach(k => delete S[k]); Object.assign(S, {quiz: {}, plan: {}, lest: {}}, data); APP.save(); };
  document.getElementById("fr-import").onchange = ev => {
    const f = ev.target.files[0]; if (!f) return; const r = new FileReader();
    r.onload = () => { try { const d = JSON.parse(r.result); if (typeof d !== "object" || !d || !("quiz" in d)) throw 0; erstatt(d); APP.route(); } catch (e) { msg.textContent = "Fila ser ikke ut som en eksport fra denne siden."; } };
    r.readAsText(f);
  };
  const nb = document.getElementById("fr-null");
  nb.onclick = () => { if (nb.dataset.ok) { erstatt({}); APP.route(); } else { nb.dataset.ok = 1; nb.textContent = "Klikk igjen for å slette alt"; } };
};
})();
