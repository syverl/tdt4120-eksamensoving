// Teori, versjon 4: «Fra læreboka» for hvert tema.
// Kilde: Cormen mfl., Introduction to Algorithms, 4. utg. (CLRS), bare de delkapitlene pensumheftet 2026 viser til.
// Tar med det boka sier som ikke alt står i idé/mer teori, med boka sine navn på teoremer og lemmaer.
(function(){
const B = {

T01: `<h3>Egenskaper ved asymptotisk notasjon (3.2)</h3>
<ul>
<li><b>Transitivitet</b>: f = Θ(g) og g = Θ(h) gir f = Θ(h). Det samme gjelder O, Ω, o og ω.</li>
<li><b>Refleksivitet</b>: f = Θ(f), f = O(f), f = Ω(f).</li>
<li><b>Symmetri</b>: f = Θ(g) hvis og bare hvis g = Θ(f).</li>
<li><b>Transponert symmetri</b>: f = O(g) ⇔ g = Ω(f), og f = o(g) ⇔ g = ω(f).</li>
<li>Teorem 3.1: f = Θ(g) ⇔ f = O(g) og f = Ω(g).</li>
<li>Ikke alle funksjoner kan sammenlignes. n og n^(1 + sin n) er hverken O eller Ω av hverandre, fordi eksponenten svinger mellom 0 og 2.</li>
</ul>
<h3>Notasjon i likninger</h3>
<p>Står notasjonen alene til høyre, betyr «=» medlemskap: n = O(n²). Inne i et uttrykk står den for en anonym funksjon: 2n² + 3n + 1 = 2n² + Θ(n). Står den på venstre side, betyr det at for <i>enhver</i> funksjon på venstre side finnes en funksjon på høyre side som gjør likheten sann. Derfor er 2n² + Θ(n) = Θ(n²) riktig, men ikke omvendt.</p>
<h3>Analyse av Insertion-Sort (2.2)</h3>
<p>Boka teller kostnaden linje for linje med t_j = antall ganger while-testen kjøres for element j. Beste tilfelle (sortert input) gir t_j = 1 og lineær tid. Verste tilfelle (omvendt sortert) gir t_j = j og kvadratisk tid. I snitt må halvparten av elementene foran flyttes, så t_j ≈ j/2, og snittet er også kvadratisk. Boka bruker verste tilfelle fordi det er en garanti for alle input, det inntreffer ofte, og snittet er ofte like ille.</p>`,

T02: `<h3>Tabeller og matriser (10.1)</h3>
<p>Element i i en tabell som starter på indeks s, ligger på adressen a + b(i − s), der a er startadressen og b er størrelsen på hvert element. Derfor er oppslag Θ(1). En m × n-matrise lagres <b>radvis</b> (rad for rad) eller <b>kolonnevis</b>. Radvis med indekser fra 0 ligger M[i, j] på plass i·n + j.</p>
<h3>Direkte adressering (11.1)</h3>
<p>Når universet U = {0, …, m − 1} er lite, lagres nøkkel k på plass k. Search, Insert og Delete er Θ(1) i <i>verste</i> tilfelle. Ulempen er at tabellen må ha |U| plasser selv om det lagres få nøkler.</p>
<h3>Kjeding (11.2)</h3>
<ul>
<li>Insert legger elementet først i listen T[h(k)]: O(1) i verste tilfelle (når nøkkelen ikke alt finnes).</li>
<li>Delete er O(1) hvis du har pekeren til elementet og listen er dobbeltlenket.</li>
<li>Search tar tid proporsjonal med lengden på listen.</li>
<li>Teorem 11.1 og 11.2: under <b>uavhengig uniform hashing</b> (hver nøkkel havner like sannsynlig på hver plass, uavhengig av de andre) tar både mislykket og vellykket søk Θ(1 + α) i snitt. Boka bruker dette navnet. Eldre utgaver kalte det «enkel uniform hashing».</li>
</ul>
<h3>Statisk hashing (11.3.1)</h3>
<p>Én fast hashfunksjon. Den eneste tilfeldigheten kommer fra fordelingen av nøklene.</p>
<ul>
<li><b>Divisjonsmetoden</b>: h(k) = k mod m. Rask, men m bør være et primtall langt fra en toerpotens. Det finnes ingen garanti for god snittytelse.</li>
<li><b>Multiplikasjonsmetoden</b>: h(k) = ⌊m·(kA mod 1)⌋ med 0 &lt; A &lt; 1. Valget av m er ikke kritisk.</li>
<li><b>Multiply-shift</b>: spesialtilfellet m = 2^ℓ. Med ordlengde w og a = A·2^w er h(k) = (k·a mod 2^w) &gt;&gt; (w − ℓ). Det er de ℓ øverste bitene av den nedre halvdelen av produktet, og det krever bare tre maskininstruksjoner.</li>
<li>Svakheten ved statisk hashing: en motstander som kjenner h, kan velge n nøkler som alle havner på samme plass. Da blir søk Θ(n). Boka anbefaler derfor tilfeldig (universell) hashing, men det står i 11.3.2, som ikke er pensum.</li>
</ul>
<h3>Dynamiske tabeller (16.4, s. 460–463)</h3>
<p>Fyllingsgraden α(T) = T.num / T.size. Med dobling ved full tabell er α alltid minst 1/2, så høyst halve plassen står tom. Kostnaden for n Table-Insert er høyst n + Σ 2^j (j fra 0 til ⌊lg(n − 1)⌋) &lt; n + 2n = 3n. Det gir amortisert kostnad 3 per innsetting.</p>`,

T03: `<h3>Masterteoremet slik boka formulerer det (4.5)</h3>
<ul>
<li>T(n) = aT(n/b) + f(n) med konstanter <b>a &gt; 0</b> og b &gt; 1. a trenger ikke være et heltall eller ≥ 1. f(n) kalles <b>drivfunksjonen</b>, og n^(log_b a) kalles <b>vannskillefunksjonen</b>.</li>
<li>Gulv og tak spiller ingen rolle: aT(n/b) kan bety en blanding av T(⌊n/b⌋) og T(⌈n/b⌉).</li>
<li>I tilfelle 1 og 3 må forskjellen være <b>polynomisk</b>, minst en faktor n^ε. T(n) = 4T(n/2) + n^1.99 er tilfelle 1, men n²/lg n er ikke polynomisk mindre enn n².</li>
<li>Tolkning via rekursjonstreet: tilfelle 1 betyr at kostnaden per nivå vokser geometrisk mot bladene, og bladene dominerer. Tilfelle 2 betyr at hvert nivå koster omtrent det samme, og det er Θ(lg n) nivåer. Tilfelle 3 betyr at kostnaden synker geometrisk, og roten dominerer.</li>
<li>Eksempel på tilfelle 2 med k = 1: T(n) = 2T(n/2) + n lg n gir Θ(n lg² n).</li>
</ul>
<h3>Substitusjonsmetoden (4.3)</h3>
<p>Gjett formen, og bevis den med induksjon med eksplisitte konstanter. Ikke bruk asymptotisk notasjon i induksjonshypotesen («T(n) = O(n)» kan ikke brukes som hypotese). Går beviset nesten opp, kan du trekke fra et lavere ledd: prøv T(n) ≤ cn − d i stedet for T(n) ≤ cn.</p>
<h3>Quicksort (7.2–7.4)</h3>
<ul>
<li>Verste tilfelle er når Partition gir delproblemer med n − 1 og 0 elementer hver gang: T(n) = T(n − 1) + Θ(n) = Θ(n²). Det skjer for eksempel når input allerede er sortert.</li>
<li>Fordelingen 9 til 1 gir et rekursjonstre med dybde log_{10/9} n = Θ(lg n) og kostnad høyst cn per nivå, altså O(n lg n). Enhver konstant andel gir det samme.</li>
<li>Veksler gode og dårlige oppdelinger, blir kostnaden for den dårlige «absorbert» av den gode, og snittet blir fortsatt O(n lg n).</li>
<li>Lemma 7.1: kjøretiden er O(n + X), der X er antall sammenligninger.</li>
<li>Lemma 7.2 og 7.3: z_i og z_j (i &lt; j, sortert rekkefølge) sammenlignes hvis og bare hvis en av dem er den første pivoten som velges blant z_i, …, z_j. Sannsynligheten er 2/(j − i + 1). To elementer sammenlignes høyst én gang. Summen over alle par gir forventet O(n lg n) (Teorem 7.4).</li>
</ul>`,

T04: `<h3>Beslutningstreet (8.1)</h3>
<p>Teorem 8.1: enhver sammenligningsbasert sortering bruker Ω(n lg n) sammenligninger i verste tilfelle. Korollar 8.2: Heapsort og Merge-Sort er derfor asymptotisk optimale. Bladene i treet må dekke alle n! permutasjoner, ellers finnes en input som sorteres feil.</p>
<h3>Radix-Sort (8.3)</h3>
<ul>
<li>Lemma 8.3: n tall med d siffer, hvert siffer med k mulige verdier, sorteres i Θ(d(n + k)) med en stabil Θ(n + k)-sortering per siffer.</li>
<li>Lemma 8.4: n tall med b bits og r-bits siffer (r ≤ b) sorteres i Θ((b/r)(n + 2^r)).</li>
<li>Valg av r: er b &lt; ⌊lg n⌋, velg r = b og få Θ(n). Ellers velg r = ⌊lg n⌋ og få Θ(bn / lg n).</li>
</ul>
<h3>Bucket-Sort (8.4)</h3>
<p>Kjøretiden er Θ(n) + Σ O(n_i²), der n_i er antall elementer i bøtte i og hver bøtte sorteres med Insertion-Sort. Med uniform fordeling er E[n_i²] = 2 − 1/n, så forventet tid blir Θ(n). Det holder at summen av kvadratene av bøttestørrelsene er lineær, så fordelingen trenger ikke være helt uniform.</p>
<h3>Seleksjon (9.1–9.3)</h3>
<ul>
<li>Minimum og maksimum samtidig: ta elementene parvis, sammenlign paret med hverandre, så den minste med minimum og den største med maksimum. Det gir høyst 3⌊n/2⌋ sammenligninger.</li>
<li>Randomized-Select: en oppdeling er «hjelpsom» hvis høyst 3/4 av elementene fortsatt er med etterpå, det vil si at pivoten havner i den midtre halvdelen. Det skjer med sannsynlighet minst 1/2 (Lemma 9.1). I snitt trengs to oppdelinger per hjelpsom oppdeling, og det gir forventet Θ(n) (Teorem 9.2).</li>
<li>Select: del i grupper på 5, sorter hver gruppe, finn medianen av gruppemedianene rekursivt og bruk den som pivot. Minst omtrent 3/10 av elementene havner på hver side, så T(n) ≤ T(n/5) + T(7n/10) + Θ(n). Fordi 1/5 + 7/10 &lt; 1, blir T(n) = Θ(n) (Teorem 9.3).</li>
</ul>`,

T05: `<h3>Haug (kap. 6)</h3>
<ul>
<li>En haug med n elementer har høyde ⌊lg n⌋. Det finnes høyst ⌈n/2^(h+1)⌉ noder med høyde h.</li>
<li>Max-Heapify: hvert undertre har høyst 2n/3 noder (verst når nederste nivå er halvfullt), så T(n) ≤ T(2n/3) + Θ(1) = O(lg n).</li>
<li>Invariant for Build-Max-Heap: ved starten av hver iterasjon er nodene i + 1, …, n røtter i max-hauger.</li>
<li>Invariant for Heapsort: A[1 : i] er en max-haug med de i minste elementene, og A[i + 1 : n] inneholder de n − i største i sortert rekkefølge.</li>
<li>Prioritetskø (6.5): Max-Heap-Maximum Θ(1), Max-Heap-Extract-Max, Max-Heap-Increase-Key og Max-Heap-Insert O(lg n). Boka lagrer objekter i haugen og bruker et <b>håndtak</b> (en kobling mellom objektet og indeksen i tabellen). Det er dette Dijkstra og Prim trenger.</li>
</ul>
<h3>Representasjon av rotfaste trær (10.3)</h3>
<ul>
<li>Binærtre: hver node har pekere p, left og right. T.root peker på roten.</li>
<li>Med høyst k barn kan man ha child₁, …, child_k, men det sløser plass hvis de fleste nodene har få barn.</li>
<li><b>Venstre barn, høyre søsken</b>: hver node har x.left-child (barnet lengst til venstre) og x.right-sibling (søsknet rett til høyre). Det gir O(n) plass for et tre med vilkårlig mange barn per node.</li>
<li>Andre representasjoner: haugen er et tre lagret i en tabell, og disjunkte mengder (kap. 19) har bare foreldrepekere.</li>
</ul>
<h3>Binære søketrær (kap. 12)</h3>
<ul>
<li>Teorem 12.1: Inorder-Tree-Walk tar Θ(n). Preorder skriver roten før undertrærne, postorder etter.</li>
<li>Teorem 12.2 og 12.3: Search, Minimum, Maximum, Successor, Predecessor, Insert og Delete er O(h).</li>
<li>Predecessor er symmetrisk med Successor: maksimum i venstre undertre, eller første forfar der x ligger i høyre undertre.</li>
<li>Tree-Delete(z): har z ikke venstre barn, erstattes z av høyre barn (Transplant). Har z ikke høyre barn, erstattes z av venstre barn. Har z to barn, er y = Tree-Minimum(z.right). Er y ikke z sitt høyre barn, erstattes y først av y.right, og y overtar z.right. Så erstattes z av y, og y overtar z.left.</li>
<li>Tilfeldig bygde søketrær er fjernet fra 4. utgave. Resultatet om forventet høyde Θ(lg n) kommer fra forelesningen og eksamen 2018.</li>
</ul>`,

T06: `<h3>Stavkapping (14.1)</h3>
<p>En stav med lengde n kan kappes på 2^(n−1) måter. Både Memoized-Cut-Rod (top-down) og Bottom-Up-Cut-Rod er Θ(n²). Extended-Bottom-Up-Cut-Rod lagrer også s[j], lengden på første bit i en optimal oppkapping av en stav med lengde j. Print-Cut-Rod-Solution skriver ut bitene ved å følge s.</p>
<h3>Elementer i DP (14.3)</h3>
<ul>
<li><b>Optimal delstruktur</b> vises med et «klipp og lim»-argument: anta at en delløsning ikke er optimal, bytt den ut med en bedre, og få en bedre helhet. Det er en motsigelse.</li>
<li>Delproblemene må være <b>uavhengige</b>: løsningen av ett delproblem må ikke bruke ressurser (for eksempel noder) som det andre trenger. Det holder for korteste vei uten vekter, men ikke for lengste enkle vei.</li>
<li><b>Delproblemgrafen</b> har én node per delproblem og en kant til hvert delproblem det avhenger av. Bottom-up behandler nodene i omvendt topologisk rekkefølge. Kjøretiden er typisk lineær i antall noder og kanter.</li>
<li>Memoisering lønner seg når ikke alle delproblemene trengs. Bottom-up er ofte raskere med en konstant faktor når alle trengs.</li>
</ul>
<h3>LCS (14.4)</h3>
<p>Teorem 14.1 (optimal delstruktur): la Z være en LCS av X og Y. (1) Er x_m = y_n, er z_k = x_m og Z_(k−1) en LCS av X_(m−1) og Y_(n−1). (2) Er x_m ≠ y_n og z_k ≠ x_m, er Z en LCS av X_(m−1) og Y. (3) Er x_m ≠ y_n og z_k ≠ y_n, er Z en LCS av X og Y_(n−1).</p>
<p>Pil-tabellen b trengs ikke: du kan rekonstruere fra c i O(m + n). Trenger du bare lengden, holder to rader, altså O(min(m, n)) ekstra plass.</p>`,

T07: `<h3>Aktivitetsutvelgelse (15.1)</h3>
<p>Teorem 15.1: for et ikke-tomt delproblem S_k er aktiviteten a_m med tidligst sluttid med i en største mengde kompatible aktiviteter. Boka viser både Recursive-Activity-Selector og Greedy-Activity-Selector. Begge er Θ(n) når aktivitetene er sortert på sluttid.</p>
<h3>Grådig eller DP? (15.2)</h3>
<p>Begge krever optimal delstruktur. DP løser delproblemene først og velger så. En grådig algoritme velger først og løser så det ene delproblemet som er igjen. Brøk-ryggsekk løses grådig på verdi per vekt i O(n lg n). 0-1-ryggsekk kan ikke løses grådig, for en ledig rest i sekken kan senke verdien per vekt.</p>
<h3>Huffman (15.3)</h3>
<ul>
<li>En kode med fast lengde trenger ⌈lg n⌉ bits per tegn. Variabel lengde lønner seg når frekvensene er ujevne.</li>
<li>Et optimalt prefiksfritt kodetre er fullt: |C| blader og |C| − 1 interne noder.</li>
<li>Lemma 15.2 (grådig valg): de to tegnene x og y med lavest frekvens kan ha like lange kodeord som bare skiller seg i siste bit.</li>
<li>Lemma 15.3 (optimal delstruktur): erstatt x og y med et nytt tegn z der z.freq = x.freq + y.freq. Et optimalt tre for det nye alfabetet gir et optimalt tre for det gamle når z byttes ut med en intern node med x og y som barn.</li>
<li>Teorem 15.4: Huffman gir en optimal prefiksfri kode. Med binærhaug er kjøretiden O(n lg n).</li>
</ul>`,

T08: `<h3>Representasjon (20.1)</h3>
<p>Summen av lengdene på nabolistene er |E| for rettede grafer og 2|E| for urettede. Nabomatrisen til en urettet graf er symmetrisk, så halve matrisen holder. Gᵀ kan lages i Θ(V + E) med nabolister.</p>
<h3>BFS (20.2)</h3>
<ul>
<li>Lemma 20.1: δ(s, v) ≤ δ(s, u) + 1 for hver kant (u, v).</li>
<li>Lemma 20.3: køen inneholder til enhver tid noder med d-verdier som ikke synker fra hode til hale, og halen har høyst hodets verdi + 1. Det er altså høyst to ulike d-verdier i køen.</li>
<li>Teorem 20.5: BFS oppdager alle noder som kan nås fra s, og v.d = δ(s, v) når algoritmen er ferdig.</li>
<li>Lemma 20.6: π-pekerne danner et bredde-først-tre.</li>
</ul>
<h3>DFS (20.3–20.4)</h3>
<ul>
<li>Kjøretiden Θ(V + E) vises ved aggregert analyse: DFS-Visit kalles én gang per node, og nabolistene skannes til sammen én gang.</li>
<li>Korollar 20.8: v er en ekte etterkommer av u hvis og bare hvis u.d &lt; v.d &lt; v.f &lt; u.f.</li>
<li>Teorem 20.10: i en urettet graf er hver kant en tre- eller bakoverkant. Klassifiser etter første type som passer i rekkefølgen tre, bakover, forover, kryss.</li>
<li>Lemma 20.11: en rettet graf er asyklisk hvis og bare hvis DFS ikke finner bakoverkanter. Teorem 20.12: Topological-Sort er korrekt.</li>
</ul>
<h3>SCC (20.5)</h3>
<p>For en mengde noder U er d(U) den tidligste oppdagelsestiden og f(U) den seneste ferdigtiden i U. Lemma 20.13: komponentgrafen er en DAG. Lemma 20.14: går det en kant fra komponent C til C′, er f(C) &gt; f(C′). Korollar 20.15: i Gᵀ går kanter mellom komponenter derfor bare fra komponenter med lavere f til høyere f. Når andre søk starter i komponenten med høyest f, kommer det ikke ut av den.</p>`,

T09: `<h3>Disjunkte mengder (19.1 og 19.3)</h3>
<ul>
<li>Operasjonene er Make-Set, Union og Find-Set. Et eksempel er sammenhengende komponenter: to noder er i samme komponent hvis og bare hvis Find-Set gir samme representant.</li>
<li>Lemma 19.4: rangen til en node er mindre enn rangen til forelderen (unntatt roten). Rangen øker bare så lenge noden er rot. Korollar 19.5: rangene øker strengt oppover mot roten.</li>
<li>Rangen er høyst ⌊lg n⌋ (øving 19.4-2), så union by rank alene gir høyde O(lg n) og O(m lg n) for m operasjoner.</li>
<li>Stikomprimering endrer ikke rangene. Begge teknikkene sammen gir O(m·α(n)).</li>
</ul>
<h3>Snittegenskapen (21.1)</h3>
<p>Teorem 21.1: la A være en delmengde av et MST, la (S, V − S) være et snitt som respekterer A, og la (u, v) være en lett kant over snittet. Da er (u, v) trygg for A. Korollar 21.2: la C være en komponent i skogen G_A = (V, A). Er (u, v) en lett kant mellom C og en annen komponent, er den trygg. Det er dette Kruskal bruker. A er alltid asyklisk, så G_A er en skog, og løkka kjøres |V| − 1 ganger.</p>
<h3>Kruskal og Prim (21.2)</h3>
<p>Kruskal: sorteringen tar O(E lg E). Fordi |E| &lt; |V|², er lg E = O(lg V), så totalt O(E lg V). Prim: alle noder starter i køen med key = ∞ (roten 0). Etter Extract-Min(u) oppdateres hver nabo v som fortsatt er i køen, hvis w(u, v) &lt; v.key. Med binærhaug O(E lg V), med Fibonacci-haug O(E + V lg V).</p>`,

T10: `<h3>Grunnlaget (innledningen til kap. 22)</h3>
<ul>
<li>Lemma 22.1: delstier av korteste stier er korteste stier. Det er optimal delstruktur, og både DP og grådige algoritmer bygger på det.</li>
<li>En negativ sykel som kan nås fra s, gir δ(s, v) = −∞ for alle noder som kan nås via sykelen. Noder som ikke kan nås fra s, har δ = ∞.</li>
<li>En korteste sti inneholder aldri en positiv sykel, og en sykel med vekt 0 kan fjernes. Derfor kan vi anta at korteste stier er enkle, med høyst |V| − 1 kanter.</li>
<li>Initialize-Single-Source setter v.d = ∞ og v.π = nil for alle noder, og s.d = 0. Θ(V).</li>
</ul>
<p>Boka samler egenskapene ved relaksering i én liste:</p>
<ul>
<li><b>Trekantulikheten</b>: δ(s, v) ≤ δ(s, u) + w(u, v).</li>
<li><b>Øvre grense</b>: v.d ≥ δ(s, v) alltid, og v.d endres ikke etter at likhet er nådd.</li>
<li><b>Ingen sti</b>: kan ikke v nås fra s, er v.d = δ(s, v) = ∞ hele tiden.</li>
<li><b>Konvergens</b>: er s ⇝ u → v en korteste sti og u.d = δ(s, u) før (u, v) relakseres, er v.d = δ(s, v) etterpå.</li>
<li><b>Stirelaksering</b>: relakseres kantene på en korteste sti i rekkefølge, blir v_k.d = δ(s, v_k), uansett hvilke andre relakseringer som skjer innimellom.</li>
<li><b>Forgjengersubgrafen</b>: når v.d = δ(s, v) for alle v, er forgjengersubgrafen et korteste-vei-tre med rot s.</li>
</ul>
<h3>Algoritmene</h3>
<ul>
<li>Korollar 22.3: Bellman-Ford gir v.d &lt; ∞ hvis og bare hvis det finnes en sti fra s til v. Teorem 22.4: uten negative sykler som kan nås fra s, returnerer den TRUE og riktige avstander. Ellers returnerer den FALSE.</li>
<li>DAG-SP (22.2) brukes til å finne den kritiske stien i en PERT-graf: den <i>lengste</i> stien. Negér vektene, eller bytt ∞ med −∞ og &gt; med &lt; i Relax.</li>
<li>Dijkstra (22.3): invarianten er at v.d = δ(s, v) for alle v i S ved starten av hver iterasjon. Den ligner både BFS (S svarer til de svarte nodene) og Prim (begge plukker minste nøkkel fra en prioritetskø).</li>
<li>Kjøretid for Dijkstra: tabell O(V²), binærhaug O((V + E) lg V). Binærhaugen er bedre når E = o(V²/lg V).</li>
</ul>`,

T11: `<h3>Korteste vei via matrisemultiplikasjon (23.1)</h3>
<p>l_ij⁽ʳ⁾ er minste vekt på en sti fra i til j med <i>høyst</i> r kanter. l_ij⁽ʳ⁾ = min over k av (l_ik⁽ʳ⁻¹⁾ + w_kj). Én slik utvidelse (Extend-Shortest-Paths) ser ut som matrisemultiplikasjon med min i stedet for + og + i stedet for ·, og tar Θ(n³). Uten negative sykler er L⁽ʳ⁾ = L⁽ⁿ⁻¹⁾ for alle r ≥ n − 1. Slow-APSP gjør n − 2 utvidelser: Θ(n⁴). Faster-APSP kvadrerer: L⁽¹⁾, L⁽²⁾, L⁽⁴⁾, …, til r ≥ n − 1. Det tar ⌈lg(n − 1)⌉ produkter, altså Θ(n³ lg n).</p>
<h3>Floyd-Warshall (23.2)</h3>
<p>Algoritmen deler opp etter <i>mellomnoder</i>, ikke etter antall kanter. Teorien bak er at en korteste sti fra i til j med mellomnoder i {1, …, k} enten ikke går innom k, eller består av to korteste stier i ⇝ k og k ⇝ j med mellomnoder i {1, …, k − 1}. Transitive-Closure bruker ∨ og ∧ på bits i stedet for min og +, og sparer både tid og plass i praksis.</p>`,

T12: `<h3>Flytnettverk (24.1)</h3>
<p>Kapasitetsbegrensning: 0 ≤ f(u, v) ≤ c(u, v). Flytbevaring: for alle u ∈ V − {s, t} er flyt inn lik flyt ut. Er (u, v) ∉ E, er c(u, v) = 0 og f(u, v) = 0. Boka antar ingen selvløkker, ingen antiparallelle kanter og at hver node ligger på en sti fra s til t. Flere kilder og sluk løses med en superkilde s med kanter (s, s_i) og en supersluk t med kanter (t_i, t), alle med kapasitet ∞.</p>
<h3>Ford-Fulkerson-metoden (24.2)</h3>
<ul>
<li>Restnettet G_f har høyst 2|E| kanter.</li>
<li>Lemma 24.1: er f′ en flyt i G_f, er forøkningen f ↑ f′ en flyt i G med verdi |f| + |f′|. Korollar 24.3: forøkning langs en sti p gir verdien |f| + c_f(p).</li>
<li>Lemma 24.4: netto flyt over ethvert snitt er |f|. Korollar 24.5: |f| ≤ c(S, T) for alle snitt.</li>
<li>Teorem 24.6 (maks-flyt/min-snitt): f er maksimal ⇔ G_f har ingen forøkende sti ⇔ |f| = c(S, T) for et snitt.</li>
<li>Med heltallskapasiteter øker hver forøkning flyten med minst 1. Det gir høyst |f*| iterasjoner à O(E), altså O(E|f*|).</li>
<li>Edmonds-Karp: Lemma 24.7 sier at avstanden δ_f(s, v) i restnettet aldri synker. En kant er <b>kritisk</b> når den er flaskehalsen. Hver kant kan være kritisk høyst |V|/2 ganger, så det blir O(VE) forøkninger (Teorem 24.8).</li>
</ul>
<h3>Bipartitt matching (24.3)</h3>
<p>Lemma 24.9: en matching M svarer til en heltallsflyt med |f| = |M|, og omvendt. Teorem 24.10 (heltallsteoremet): med heltallskapasiteter er flyten fra Ford-Fulkerson heltallig på hver kant. Korollar 24.11: størst matching = maks flyt. Siden |f*| ≤ min(|L|, |R|) = O(V), går Ford-Fulkerson i O(VE) her.</p>`,

T13: `<h3>Problemer og koding (34.1)</h3>
<ul>
<li>Et <b>abstrakt problem</b> er en relasjon mellom instanser og løsninger. Et <b>beslutningsproblem</b> har svarene ja/nei. Et optimeringsproblem gjøres om til et beslutningsproblem med en terskel k.</li>
<li>Er optimeringsversjonen lett, er beslutningsversjonen også lett. Motsatt: er beslutningsversjonen vanskelig, er optimeringsversjonen også det.</li>
<li>Kjøretiden avhenger av kodingen. En algoritme som bruker Θ(k) på heltallet k, er polynomisk hvis k gis <b>unært</b> (k enere), men eksponentiell, Θ(2ⁿ), hvis k gis binært med n = ⌊lg k⌋ + 1 bits. Det er grunnen til at Θ(nW) for ryggsekk ikke er polynomisk.</li>
<li>Lemma 34.1: to <b>polynomisk relaterte</b> kodinger gir samme svar på om problemet er i P. Unær koding er ikke polynomisk relatert til binær.</li>
<li>Formelt er et beslutningsproblem et <b>språk</b> L ⊆ {0, 1}*. En algoritme <b>aksepterer</b> L hvis den svarer 1 på alle x ∈ L. Den <b>avgjør</b> L hvis den i tillegg svarer 0 på alle x ∉ L. Teorem 34.2: P er både språkene som kan avgjøres og språkene som kan aksepteres i polynomisk tid.</li>
</ul>
<h3>Verifisering (34.2)</h3>
<p>L ∈ NP hvis det finnes en polynomisk verifiseringsalgoritme A(x, y) og en konstant c slik at x ∈ L hvis og bare hvis det finnes et sertifikat y med |y| = O(|x|^c) og A(x, y) = 1. For HAM-CYCLE er sertifikatet nodene i sykelen i rekkefølge.</p>
<p>co-NP er språkene L der komplementet er i NP. P er lukket under komplement, så P ⊆ NP ∩ co-NP. Ingen vet om NP = co-NP, eller om P = NP ∩ co-NP. Boka viser fire mulige bilder. Det vanligste synet er at NP ≠ co-NP og at P ≠ NP ∩ co-NP. Det minst sannsynlige er at P = NP = co-NP.</p>
<h3>Reduksjoner og NPC (34.3)</h3>
<ul>
<li>L₁ ≤ₚ L₂ betyr at det finnes en funksjon f, beregnbar i polynomisk tid, slik at x ∈ L₁ ⇔ f(x) ∈ L₂.</li>
<li>Lemma 34.3: L₁ ≤ₚ L₂ og L₂ ∈ P gir L₁ ∈ P.</li>
<li>L er NP-komplett hvis (1) L ∈ NP og (2) L′ ≤ₚ L for alle L′ ∈ NP. Oppfyller L bare (2), er L NP-hard.</li>
<li>Teorem 34.4: kan ett NP-komplett problem løses i polynomisk tid, er P = NP.</li>
<li>Lemma 34.8 er metoden for alle NPC-bevis: L′ ≤ₚ L for en L′ ∈ NPC gjør L NP-hard, og hvis i tillegg L ∈ NP, er L ∈ NPC.</li>
</ul>
<h3>Konstruksjonene (34.4–34.5), i grove trekk</h3>
<ul>
<li>3-CNF-SAT → CLIQUE: én node per literal i hver klausul. Kant mellom to literaler i ulike klausuler hvis de ikke er hverandres negasjon. Formelen kan oppfylles ⇔ grafen har en klikk med k = antall klausuler.</li>
<li>CLIQUE → VERTEX-COVER: G har en klikk av størrelse k ⇔ komplementet Ḡ har et nodedekke av størrelse |V| − k.</li>
<li>VERTEX-COVER → HAM-CYCLE bruker byggeklosser («widgets») for hver kant. Detaljene er ikke pensum.</li>
<li>HAM-CYCLE → TSP: komplett graf der kanter i G koster 0 og andre koster 1, med k = 0.</li>
<li>3-CNF-SAT → SUBSET-SUM: tall i base 10 med ett siffer per variabel og ett per klausul.</li>
</ul>`,

T14: `<h3>Slik boka gjør det (25.2)</h3>
<ul>
<li>Boka bruker kvinner og menn. I den kvinneorienterte versjonen er det kvinnene som frir. Den menneorienterte er speilvendt.</li>
<li>Gale-Shapley: så lenge en kvinne w er ledig, frir hun til den første mannen m på listen sin som hun ikke har fridd til. Er m ledig, forlover de seg. Foretrekker m w framfor den han er forlovet med, bryter han forlovelsen, og den forrige blir ledig. Ellers avviser han w.</li>
<li>Teorem 25.9: algoritmen terminerer alltid og gir en stabil matching. Hver kvinne frir til hver mann høyst én gang, så det blir høyst n² iterasjoner.</li>
<li>Korollar 25.10: med preferanselister og rangeringstabeller kan den implementeres i O(n²).</li>
<li>Teorem 25.11: uansett hvilken ledig kvinne som velges, blir resultatet det samme, og hver kvinne får den beste partneren hun kan ha i noen stabil matching.</li>
<li>Korollar 25.12: det kan finnes stabile matchinger som Gale-Shapley ikke returnerer. Bokas eksempel med tre kvinner og tre menn har tre stabile matchinger: én der alle kvinner får førstevalget, én der alle menn får det, og én der alle får andrevalget.</li>
<li>Korollar 25.13: hver mann får den dårligste partneren han kan ha i noen stabil matching.</li>
</ul>`
};
TEMA.forEach(t => { if (B[t.id]) t.bok = B[t.id]; });
const T14 = TEMA.find(t => t.id === "T14");
if (T14) T14.usikker = "Gale-Shapley står i CLRS 4. utg. kap. 25.2, der kvinnene frir. Pensumheftet nevner bare kap. 25 kort, men stabil matching har kommet på 5 av 10 analyserte eksamener.";
})();
