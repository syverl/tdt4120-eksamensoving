// Teori, versjon 3: mer teori, «må kunne»-lister og typiske eksamensspørsmål for hvert tema.
// Bygget på en ny gjennomgang av lysarkene (F1–F14), FAQ-en på fagsiden og eksamenene 2018–2026.
// Felt: mer (HTML), pugg (liste), eksamen (liste av [spørsmål, svar]).
(function(){
const X = {

T01: {
mer:`<h3>Definisjonene</h3>
<p>Alle fem notasjonene er <b>mengder</b> av funksjoner. «f(n) = O(g(n))» betyr egentlig f ∈ O(g).</p>
<ul>
<li><b>O(g)</b>: det finnes c &gt; 0 og n₀ slik at 0 ≤ f(n) ≤ c·g(n) for alle n ≥ n₀ (øvre grense).</li>
<li><b>Ω(g)</b>: det finnes c &gt; 0 og n₀ slik at f(n) ≥ c·g(n) ≥ 0 for alle n ≥ n₀ (nedre grense).</li>
<li><b>Θ(g)</b> = O(g) ∩ Ω(g) (tett grense).</li>
<li><b>o(g)</b>: for <i>alle</i> c &gt; 0 finnes n₀ slik at f(n) &lt; c·g(n). Tilsvarer f/g → 0.</li>
<li><b>ω(g)</b>: for alle c &gt; 0 er f(n) &gt; c·g(n) fra et punkt. Tilsvarer f/g → ∞.</li>
</ul>
<p>Likhetstegnet er <b>asymmetrisk</b>: n² + O(n) = O(n²) er sant (venstre side er en delmengde av høyre), men O(n²) = n² + O(n) er usant.</p>
<h3>Aritmetikk med blandede notasjoner</h3>
<p>Regn ut øvre og nedre grense hver for seg. O-ledd bidrar bare til øvre grense (og 0 nedover), Ω-ledd bare til nedre grense (og ingenting oppover), Θ-ledd til begge.</p>
<ul>
<li>O(n) + O(n²) = O(n²).</li>
<li>O(n²) + Θ(n) = O(n²) og Ω(n), men ingen Θ.</li>
<li>O(n) + Ω(n²) = Ω(n²). Øvre grense finnes ikke.</li>
<li>O(n) + Ω(n) + Θ(n) + o(n) + ω(n) = ω(n) (eksamen 2019).</li>
</ul>
<h3>Notasjon er ikke det samme som tilfelle</h3>
<p>Beste, verste og gjennomsnittlige tilfelle er tre <i>funksjoner</i>. Hver av dem kan beskrives med O, Ω eller Θ. Insertion-Sort har verste tilfelle Θ(n²) og beste tilfelle Θ(n). Da kan vi si at kjøretiden (for alle input) er O(n²) og Ω(n), men ikke Θ(n²). Når tilfellet ikke er oppgitt, bruker vi O for verste og Ω for beste.</p>
<p>Gjennomsnitt kan bety tre ting: snitt over input (Bucket-Sort), forventet tid for en randomisert algoritme (Randomized-Quicksort) og amortisert tid over en sekvens av operasjoner (tabelldobling).</p>
<h3>Hva kjøretiden er en funksjon av</h3>
<p>Kjøretid måles som funksjon av <b>inputstørrelsen</b>, i prinsippet antall bits. I RAM-modellen er heltall på c·lg n bits, og operasjoner på dem er Θ(1). Et tall W tar lg W bits, så Θ(nW) er <b>pseudopolynomisk</b>: polynomisk i verdien, eksponentiell i lengden.</p>
<h3>Løkkeinvarianter og induksjon</h3>
<p>En invariant bevises som induksjon: <b>initialisering</b> (sann før første iterasjon), <b>vedlikehold</b> (bevares av én iterasjon) og <b>terminering</b> (sier noe nyttig når løkka stopper). Sterk induksjon antar at påstanden holder for alle mindre verdier, ikke bare n − 1. Det er det splitt og hersk og DP trenger.</p>
<h3>Teknikk for løkker</h3>
<ul>
<li>Uavhengige nøstede løkker 1..n: Θ(n²). Indre løkke fra i til n: Σ(n − i + 1) = n(n+1)/2 = Θ(n²).</li>
<li>Telleren dobles (i = 2i) eller halveres: Θ(lg n) iterasjoner.</li>
<li>Indre løkke som dobles opp til n inne i en ytre løkke 1..n: Θ(n lg n).</li>
<li>Indre løkke j = 1..i der i dobles: 1 + 2 + 4 + … + n = Θ(n) (geometrisk rekke).</li>
<li>Σ 1/i = Θ(lg n) (harmonisk rekke). Σ lg i = lg(n!) = Θ(n lg n).</li>
</ul>`,
pugg:["Vekstrekkefølge: 1 &lt; lg lg n &lt; lg n &lt; lgᵏ n &lt; n^ε &lt; n &lt; n lg n &lt; n² &lt; n³ &lt; 2ⁿ &lt; 3ⁿ &lt; n! &lt; nⁿ","lg(n!) = Θ(n lg n) (Stirling)","2^(lg n) = n, 4^(lg n) = n², n^(1/lg n) = 2","logaritmer med ulikt grunntall skiller seg bare med en konstant, men 2ⁿ og 3ⁿ er ulike klasser","Θ = O ∩ Ω, og f = o(g) ⇔ f/g → 0","Insertion-Sort: beste Θ(n), verste og snitt Θ(n²), verste har n(n−1)/2 sammenligninger","Ukjent tilfelle: O for verste, Ω for beste","Pseudopolynomisk: polynomisk i tallverdien W, ikke i lg W"],
eksamen:[
["Hva er O(n) + Ω(n) + Θ(n) + o(n) + ω(n)?","ω(n). ω-leddet gjør hele summen ω(n), og ingenting gir en øvre grense. (2019)"],
["Er kjøretiden til Insertion-Sort Θ(n²)?","Verste tilfelle er Θ(n²), men beste er Θ(n). Uten tilfelle kan vi bare si O(n²) og Ω(n)."],
["Har Insertion-Sort beste tilfelle Ω(n lg n)?","Nei. Sortert input gir Θ(n). Den nedre grensen Ω(n lg n) gjelder verste tilfelle for sammenligningsbasert sortering. (2019)"],
["Hvor mange passord av lengde n over et alfabet med k tegn må prøves?","kⁿ i verste tilfelle, altså O(kⁿ). (aug. 2023)"],
["Gi kjøretiden til en løkke der i går fra 1 og dobles til n, med en indre løkke 1..i.","1 + 2 + 4 + … + n = 2n − 1 = Θ(n). Geometrisk rekke, ikke n lg n."],
["Hva skal stå på en løkkeinvariant-oppgave?","Formuler invarianten, vis at den holder før første iterasjon, at én iterasjon bevarer den, og hva den sier ved terminering."],
["Gi et eksempel der gjennomsnittet er lik beste eller verste tilfelle.","Merge-Sort: alle tre er Θ(n lg n). Insertion-Sort: snitt = verste = Θ(n²). (2025)"]
]},

T02: {
mer:`<h3>Lister, stakker og køer</h3>
<ul>
<li>Dobbeltlenket liste: List-Insert foran Θ(1), List-Delete gitt node Θ(1), List-Search Θ(n). Sletting gitt <i>nøkkel</i> koster Θ(n) fordi du må søke først. En vaktpost (sentinel) fjerner spesialtilfeller i kanten, men endrer ikke kjøretiden.</li>
<li>Stakk i tabell: S.top peker på øverste element. Pop på tom stakk gir underflyt.</li>
<li>Kø i tabell med n plasser brukes sirkulært. Med bokas konvensjon kan den holde n − 1 elementer, slik at tom (head = tail) og full skilles.</li>
</ul>
<h3>Hashing</h3>
<p><b>Direkte adressering</b> gir Θ(1) for alt, men bruker Θ(|U|) minne. Hashtabellen bruker Θ(m) plasser og hashfunksjonen h: U → {0, …, m − 1}.</p>
<p>Med <b>kjeding</b> og antakelsen om uavhengig uniform hashing er forventet tid for både mislykket og vellykket søk Θ(1 + α), der α = n/m. Hvis m vokser i takt med n (α = O(1)), er alle operasjoner forventet Θ(1). Verste tilfelle er fortsatt Θ(n): alle nøkler i samme liste.</p>
<p>En god hashfunksjon sprer nøklene jevnt og bruker <i>hele</i> nøkkelen. Divisjonsmetoden k mod m er dårlig hvis m = 2ᵖ, for da ser den bare på de p laveste bitene. Vurderingsoppgaver handler ofte om dette (2024).</p>
<h3>Dynamiske tabeller og amortisert analyse</h3>
<p>Når tabellen er full, lag en ny med dobbel størrelse og kopier. Én innsetting kan koste Θ(n), men n innsettinger koster til sammen under 3n. Det gir <b>amortisert</b> Θ(1) per innsetting. Amortisert betyr gjennomsnitt over en <i>sekvens</i> i verste tilfelle, ikke snitt over tilfeldige input. Øker du størrelsen med en konstant i stedet for å doble, blir det Θ(n) amortisert.</p>`,
pugg:["Tabell: indeks Θ(1), innsetting i midten Θ(n)","Lenket liste: innsetting/sletting gitt node Θ(1), søk Θ(n)","Stakk LIFO, kø FIFO, alle operasjoner Θ(1)","Hashing med kjeding: forventet Θ(1 + α), verste Θ(n)","α = n/m","Tabelldobling: amortisert Θ(1) per innsetting, verste enkeltoperasjon Θ(n)","Divisjonsmetoden: velg m primtall langt fra en toerpotens"],
eksamen:[
["Table-Insert er O(1) amortisert, men Θ(n) i verste tilfelle. Hva betyr det?","Over enhver sekvens av n operasjoner er total kostnad O(n), så snittet per operasjon er konstant. (2018)"],
["En full sirkulær kø ligger i en tabell. Hvordan finner du hode og hale raskt?","Innholdet er en rotert sortert sekvens. Binærsøk etter knekkpunktet gir Θ(lg n). (2018)"],
["Er h(k) = k mod 2ᵖ en god hashfunksjon?","Nei. Den ser bare på de p laveste bitene, så nøkler som bare skiller seg i høye biter kolliderer."],
["Hva er verste tilfelle for søk i en hashtabell med kjeding?","Θ(n), når alle nøkler hasher til samme plass."],
["Hvorfor er dobling bedre enn å øke med en konstant c?","Med +c skjer en kopi hver c-te innsetting, til sammen Θ(n²/c). Med dobling blir total kopiering under 2n."]
]},

T03: {
mer:`<h3>Splitt og hersk</h3>
<p>Del instansen i <b>uavhengige</b> delinstanser, løs dem rekursivt og kombiner. Korrekthet vises med (sterk) induksjon på størrelsen. Hvis delproblemene overlapper, kan kjøretiden bli eksponentiell. Da skal du bruke DP i stedet (2019).</p>
<h3>Fire måter å løse rekurrenser på</h3>
<ol>
<li><b>Iterasjon</b> (utbretting): skriv ut T(n) = T(n−1) + … noen ganger og se mønsteret. T(n) = T(n−1) + 2ⁿ⁻¹, T(1) = 1 gir T(n) = 2ⁿ − 1.</li>
<li><b>Rekursjonstre</b>: summer kostnaden nivå for nivå. Gir en gjetning, også der masterteoremet ikke gjelder.</li>
<li><b>Substitusjon</b>: gjett svaret og bevis det med induksjon. Konstanten må være <i>den samme</i> før og etter. Fra T(n) ≤ cn kan du ikke konkludere med T(n) ≤ cn + 1. Da må hypotesen styrkes, for eksempel til T(n) ≤ cn − d. Sjekk alltid basistilfellet.</li>
<li><b>Masterteoremet</b> for T(n) = aT(n/b) + f(n).</li>
</ol>
<h3>Masterteoremet (som i pensum)</h3>
<p>Sammenlign f(n) med n^(log_b a):</p>
<ul>
<li><b>Tilfelle 1</b>: f(n) = O(n^(log_b a − ε)) for en ε &gt; 0 ⇒ T(n) = Θ(n^(log_b a)).</li>
<li><b>Tilfelle 2</b>: f(n) = Θ(n^(log_b a) · lgᵏ n) med k ≥ 0 ⇒ T(n) = Θ(n^(log_b a) · lg^(k+1) n).</li>
<li><b>Tilfelle 3</b>: f(n) = Ω(n^(log_b a + ε)) og regularitet a·f(n/b) ≤ c·f(n) for en c &lt; 1 ⇒ T(n) = Θ(f(n)).</li>
</ul>
<p>Mellomrom: f(n) = n/lg n med a = b = 2 gir k = −1, som ikke er dekket. Rekursjonstreet gir Σ n/lg(n/2ⁱ) = n·Σ 1/j = Θ(n lg lg n) (aug. 2023). Beviset bak teoremet er rekursjonstreet: bladene er a^(log_b n) = n^(log_b a).</p>
<h3>Rekurrenser som går igjen</h3>
<table><tr><th>Rekurrens</th><th>Løsning</th><th>Eksempel</th></tr>
<tr><td>T(n) = T(n/2) + 1</td><td>Θ(lg n)</td><td>Binærsøk</td></tr>
<tr><td>T(n) = 2T(n/2) + n</td><td>Θ(n lg n)</td><td>Merge-Sort</td></tr>
<tr><td>T(n) = 2T(n/2) + n²</td><td>Θ(n²)</td><td>Merge-Sort med kvadratisk fletting (2019)</td></tr>
<tr><td>T(n) = T(n−1) + n</td><td>Θ(n²)</td><td>Quicksort verste</td></tr>
<tr><td>T(n) = T(n−1) + 1</td><td>Θ(n)</td><td></td></tr>
<tr><td>T(n) = 2T(n−1) + 1</td><td>Θ(2ⁿ)</td><td>Tårnene i Hanoi</td></tr>
<tr><td>T(n) = T(n/3) + lg n</td><td>Θ(lg² n)</td><td>Tilfelle 2 med k = 1 (2017)</td></tr>
<tr><td>T(n) = T(n/3) + T(2n/3) + n</td><td>Θ(n lg n)</td><td>Rekursjonstre</td></tr>
<tr><td>T(n) = T(√n) + 1</td><td>Θ(lg lg n)</td><td>Variabelskifte m = lg n</td></tr></table>
<h3>Quicksort i detalj</h3>
<p>Partition (Lomuto) bruker A[r] som pivot og gir Θ(n) per kall. Verste tilfelle Θ(n²) kommer når pivoten alltid er minst eller størst: sortert input, omvendt sortert, og alle like. Enhver fast andel i oppdelingen (for eksempel 1:9) gir Θ(n lg n). Randomized-Quicksort bytter A[r] med et tilfeldig element og har forventet Θ(n lg n) for alle input. Snittanalysen antar distinkte elementer. Quicksort er in-place, men ikke stabil.</p>`,
pugg:["Masterteoremet: sammenlign f(n) med n^(log_b a), tilfelle 2 har lg^(k+1)","Tilfelle 3 krever regularitetsbetingelsen","n/lg n og lignende faller i et hull og løses med rekursjonstre","Merge-Sort Θ(n lg n) alltid, stabil, Θ(n) ekstra minne","Quicksort verste Θ(n²), snitt og randomisert Θ(n lg n), ikke stabil","Binærsøk: lg n + 1 sammenligninger i verste tilfelle","Splitt og hersk krever uavhengige delproblemer","Substitusjon: samme konstant, og sjekk basistilfellet"],
eksamen:[
["Løs T(n) = 2T(n/2) + n/lg n.","Masterteoremet gjelder ikke (k = −1). Rekursjonstreet gir Θ(n lg lg n). (aug. 2023)"],
["Merge-Sort bruker en fletting som tar Θ(n²). Hva blir kjøretiden?","T(n) = 2T(n/2) + n² gir tilfelle 3: Θ(n²). (2019)"],
["Løs T(1) = 1, T(n) = T(n−1) + 2ⁿ⁻¹ eksakt.","T(n) = 1 + 2 + … + 2ⁿ⁻¹ = 2ⁿ − 1. (2019)"],
["Bør splitt og hersk unngås når delproblemene overlapper?","Ja. Samme delproblem løses mange ganger, og kjøretiden kan bli eksponentiell. Bruk memoisering eller DP. (2019)"],
["Lurvik-Sort er Θ(n²) og Smartnes-Sort kjører Merge-Sort først. Hvilken har best verste tilfelle?","Den som er Θ(n lg n) i verste tilfelle, altså Smartnes-Sort. (aug. 2023)"],
["Hva er galt med «bevist» T(n) = T(n−1) + 1 = O(1) via T(n) ≤ c + 1 = O(1)?","Konstanten vokser i hvert steg. Hypotesen må være T(n) ≤ c med samme c, og det holder ikke."],
["Når er Quicksort Θ(n²)?","Når partisjoneringen gir 0 og n−1 elementer hver gang, for eksempel sortert input eller alle like elementer med Lomuto."]
]},

T04: {
mer:`<h3>Nedre grense for sammenligningsbasert sortering</h3>
<p>Enhver sammenligningsbasert sortering kan tegnes som et <b>beslutningstre</b>. Hvert blad er én permutasjon, så treet har minst n! blader. Et binærtre med n! blader har høyde minst lg(n!) = Ω(n lg n). Høyden er antall sammenligninger i verste tilfelle. Grensen gjelder også gjennomsnittet.</p>
<p>Samme argument virker for andre problemer. Tell hvor mange svar som er mulige, og ta lg av antallet. Det gir en nedre grense for antall ja/nei-spørsmål:</p>
<ul>
<li>n tårn på et brett: n! plasseringer ⇒ Ω(n lg n) spørsmål (2018).</li>
<li>Dele i k like segmenter (sortert mellom segmentene, ikke inni): n!/((n/k)!)ᵏ utfall ⇒ Ω(n lg k).</li>
<li>Søk i sortert tabell: n + 1 utfall ⇒ Ω(lg n).</li>
</ul>
<h3>Lineære sorteringer</h3>
<p>De slår grensen fordi de ikke bare sammenligner, men bruker verdiene som indekser. Det krever antakelser om input.</p>
<ul>
<li><b>Counting-Sort</b>: heltall i 0..k. Tell forekomster, ta prefikssummer, og plasser fra <i>høyre mot venstre</i> (j = n ned til 1) for å være stabil. Θ(n + k), lineær når k = O(n).</li>
<li><b>Radix-Sort</b>: d siffer, sorter på minst signifikante siffer først med en <i>stabil</i> sortering. Θ(d(n + k)). Med b-bits tall og r-bits siffer blir det Θ((b/r)(n + 2ʳ)), best med r ≈ lg n. MSD-først eller ustabil delsortering gir feil svar.</li>
<li><b>Bucket-Sort</b>: verdier uniformt fordelt i [0, 1). Θ(n) i snitt over input, men Θ(n²) i verste tilfelle når alt havner i samme bøtte.</li>
</ul>
<h3>Seleksjon</h3>
<p>Finne i-te minste element. Minimum krever n − 1 sammenligninger, og både minimum og maksimum samtidig kan gjøres med 3⌊n/2⌋. <b>Randomized-Select</b> partisjonerer og rekurserer bare på én side: forventet Θ(n), verste Θ(n²). <b>Select</b> (median av medianer, grupper på 5) er Θ(n) i verste tilfelle, men pensum krever bare at du kjenner til den. Alle seleksjonsalgoritmer trenger Ω(n), fordi hvert element må ses.</p>`,
pugg:["Beslutningstre: n! blader ⇒ høyde ≥ lg(n!) = Ω(n lg n)","Counting-Sort Θ(n + k), stabil, baklengs gjennomløp","Radix: LSD først, stabil delsortering, Θ(d(n + k))","Bucket-Sort: snitt Θ(n) ved uniform fordeling, verste Θ(n²)","Randomized-Select: forventet Θ(n), verste Θ(n²)","Select: Θ(n) verste, bare «kjenne til»","Stabil: Insertion, Merge, Counting, Radix. Ikke stabil: Quicksort, Heapsort"],
eksamen:[
["Hvilket krav til input gjør Counting-Sort rask?","Heltall fra et lite verdiområde, 0..k med k = O(n). (aug. 2023)"],
["Hvorfor kan Counting-Sort slå Merge-Sort?","Den sammenligner ikke elementer, så grensen Ω(n lg n) gjelder ikke. Den bruker verdiene som indekser. (2025)"],
["Fyll inn løkkegrensen i siste løkke av Counting-Sort.","for j = n downto 1, slik at like nøkler beholder rekkefølgen (stabil). (aug. 2023)"],
["Hvor mange ja/nei-spørsmål trengs i verste tilfelle for å finne én av n! muligheter?","lg(n!) = Ω(n lg n). (2018)"],
["Hva antar Bucket-Sort?","At input er uniformt fordelt over [0, 1). (2024)"],
["Hvorfor må Radix-Sort bruke en stabil delsortering?","Sortering på et høyere siffer må bevare rekkefølgen fra de lavere sifrene når sifrene er like."]
]},

T05: {
mer:`<h3>Haug lagret i tabell</h3>
<p>Parent(i) = ⌊i/2⌋, Left(i) = 2i, Right(i) = 2i + 1. En haug med n elementer har høyde ⌊lg n⌋, og bladene ligger på indeksene ⌊n/2⌋ + 1 til n. Max-haug-egenskapen: A[Parent(i)] ≥ A[i].</p>
<ul>
<li><b>Max-Heapify(i)</b> antar at begge undertrærne er hauger og lar A[i] synke ned. O(h) = O(lg n).</li>
<li><b>Build-Max-Heap</b> kaller Max-Heapify for i = ⌊n/2⌋ ned til 1. Det ser ut som O(n lg n), men de fleste nodene er lave: Σ ⌈n/2^(h+1)⌉·O(h) = O(n). Svaret er <b>Θ(n)</b>.</li>
<li><b>Heapsort</b>: bygg haugen, og gjenta n − 1 ganger: bytt A[1] med siste element, reduser heap-size og kall Max-Heapify(1). Θ(n lg n), in-place, ikke stabil. Hvis alle elementene er like, går Max-Heapify i Θ(1), og beste tilfelle blir Θ(n).</li>
<li><b>Prioritetskø</b>: Maximum Θ(1). Extract-Max flytter siste element til roten og kaller Max-Heapify(1): O(lg n). Increase-Key bobler opp: O(lg n). Insert setter inn −∞ bakerst og kaller Increase-Key: O(lg n). Dijkstra og Prim trenger at hvert element vet sin indeks i haugen, ellers finner ikke Decrease-Key elementet.</li>
</ul>
<h3>Binære søketrær</h3>
<p>For hver node x: nøkler i venstre undertre ≤ x.key ≤ nøkler i høyre undertre. Inorder-gjennomgang gir sortert rekkefølge i Θ(n).</p>
<ul>
<li>Search, Minimum, Maximum, Successor, Insert og Delete er O(h).</li>
<li><b>Successor(x)</b>: har x et høyre undertre, er svaret minimum der. Ellers går du opp til første forfar der x ligger i venstre undertre.</li>
<li><b>Insert</b> går ned med en etterfølgende peker y og henger den nye noden under y.</li>
<li><b>Delete</b> har tre tilfeller. Uten barn fjernes noden. Med ett barn erstattes noden av barnet. Med to barn erstattes noden av etterfølgeren y (minimum i høyre undertre) med Transplant.</li>
<li>Høyden h ligger mellom ⌊lg n⌋ og n − 1. Sortert innsetting gir en «pinne» med h = n − 1. Tilfeldig innsettingsrekkefølge gir forventet høyde Θ(lg n). Balanserte trær (rød-svarte trær) finnes, men detaljene er ikke pensum.</li>
</ul>
<h3>Trær generelt</h3>
<p>Et fritt tre med n noder har n − 1 kanter. Dybde er avstand fra roten, høyde er lengste vei ned til et blad. Et fullt binærtre (alle interne noder har to barn) med L blader har L − 1 interne noder.</p>`,
pugg:["Parent ⌊i/2⌋, Left 2i, Right 2i+1","Build-Max-Heap Θ(n), ikke Θ(n lg n)","Heapsort Θ(n lg n), in-place, ikke stabil","Extract-Max: siste til roten, så Max-Heapify(1)","Insert: −∞ bakerst, så Increase-Key","BST-operasjoner O(h), h mellom ⌊lg n⌋ og n − 1","Tilfeldig BST: forventet høyde Θ(lg n)","Delete med to barn: bruk etterfølgeren"],
eksamen:[
["Er kjøretiden til Build-Max-Heap Θ(n lg n)?","Nei, Θ(n). Summen over høydene konvergerer. (2019, 2025)"],
["Hvordan ser tabellen ut etter første iterasjon av Heapsort?","Bytt A[1] og A[n], reduser heap-size, kall Max-Heapify(1). Det største elementet står da bakerst. (aug. 2023)"],
["Hva blir de første elementene etter én Heap-Extract-Max?","Flytt siste element til A[1], reduser størrelsen og kjør Max-Heapify(1) trinnvis. Følg prosedyren selv om input ikke er en gyldig haug. (2019)"],
["Forventet høyde for et BST bygget fra 1..n i tilfeldig rekkefølge, n = 2ᵏ − 1?","Θ(lg n) = Θ(k). (2018)"],
["Lag en stakk med en prioritetskø.","Bruk en max-haug med nøkkel = innsettingstidspunkt (en teller som øker). Siste innsatte har størst nøkkel. (2024)"],
["Hva gjør en løkke som går til venstre barn til det er nil?","Den finner minimum i (under)treet. Til høyre gir maksimum. Kjenn igjen slike biter av BST-koden (jf. 2024)."]
]},

T06: {
mer:`<h3>Når virker DP?</h3>
<p>Problemet må kunne dekomponeres <b>velfundert</b>: delinstansene er mindre, avhengighetene danner en DAG (delproblemgrafen), og det er <b>optimal delstruktur</b> (en optimal løsning består av optimale løsninger på delinstansene, Bellmans prinsipp). DP lønner seg når delinstansene <b>overlapper</b>. Uten overlapp er det bare splitt og hersk.</p>
<p>Moteksempel: lengste <i>enkle</i> sti har ikke optimal delstruktur. To lengste delstier kan dele noder, så sammensetningen er ikke en enkel sti. Korteste sti har optimal delstruktur.</p>
<h3>Oppskriften i fire steg</h3>
<ol><li>Beskriv strukturen til en optimal løsning.</li><li>Definer verdien rekursivt.</li><li>Regn ut verdien, enten top-down med memoisering eller bottom-up i topologisk rekkefølge av delproblemgrafen.</li><li>Konstruer løsningen ved å lagre valget i hvert delproblem og følge valgene baklengs.</li></ol>
<p>Kjøretid ≈ (antall delproblemer) × (antall valg per delproblem), altså antall kanter i delproblemgrafen. Memoisering er ingen gratis løsning: er tilstandsrommet eksponentielt stort, blir tabellen det også (aug. 2023).</p>
<h3>Pensumproblemene</h3>
<ul>
<li><b>Stavkapping</b>: r_n = max over 1 ≤ i ≤ n av (p_i + r_{n−i}), r_0 = 0. Θ(n²). Naiv rekursjon er Θ(2ⁿ). Med priser 1, 5, 8, 9, 10, 17, 17, 20 blir r₄ = 10, r₅ = 13, r₆ = 17.</li>
<li><b>LCS</b>: c[i, j] = 0 hvis i = 0 eller j = 0. c[i, j] = c[i−1, j−1] + 1 hvis x_i = y_j. Ellers max(c[i−1, j], c[i, j−1]). Tabellen tar Θ(mn), og utskriften O(m + n). Diagonalsteget brukes bare når tegnene er like.</li>
<li><b>0-1-ryggsekk</b>: K[i, w] = K[i−1, w] hvis w_i &gt; w, ellers max(K[i−1, w], v_i + K[i−1, w − w_i]). Θ(nW) er pseudopolynomisk, og problemet er NP-hardt. Brøk-ryggsekk løses grådig.</li>
</ul>
<h3>Mønstre for designoppgaver</h3>
<ul>
<li><b>Prefiks eller suffiks</b>: D[i] = beste for de første i tegnene. Eksempel: dele tekst i ord ved å prøve hvert gyldige første ord og rekursere på resten (aug. 2023, 2025).</li>
<li><b>To sekvenser</b>: D[i, j] over prefikser, som LCS. Eksempel: er X en fletting av A og B? T[i, j] = sant hvis (A[i] = X[i+j] og T[i−1, j]) eller (B[j] = X[i+j] og T[i, j−1]) (2019).</li>
<li><b>Posisjon × tid</b>: P(x, y, i) = sannsynlighet for å være på brettet etter i trekk = (1/8)·Σ P over lovlige trekk (2018).</li>
<li><b>Intervall</b>: D[i, j] over delintervaller.</li>
</ul>
<p>Svar på designoppgaver med: hva delproblemet betyr, rekurrensen med basistilfeller, rekkefølgen tabellen fylles i, hvor svaret står, og kjøretid.</p>`,
pugg:["Krav: optimal delstruktur og overlappende delproblemer","Kjøretid ≈ delproblemer × valg","Bottom-up = topologisk rekkefølge i delproblemgrafen","Stavkapping Θ(n²), LCS Θ(mn), ryggsekk Θ(nW)","Θ(nW) er pseudopolynomisk","Lengste enkle sti mangler optimal delstruktur","Rekonstruksjon: lagre valget, følg baklengs"],
eksamen:[
["Fullfør LCS-rekurrensen.","c[i−1, j−1] + 1 hvis x_i = y_j, ellers max(c[i−1, j], c[i, j−1]), og 0 når i = 0 eller j = 0. (2025)"],
["Hva er kjøretiden for 0-1-ryggsekk med n gjenstander og kapasitet m?","Θ(nm). (2018)"],
["Fordeler og ulemper med memoisering når du teller permutasjoner?","Fordel: overlappende delproblemer regnes bare én gang. Ulempe: tabellen kan bli eksponentielt stor. (aug. 2023)"],
["Er det lett å utvide DP-en til å si hvilke valg som ble tatt?","Ja. Lagre valget for hvert delproblem og følg det baklengs fra svaret. (2019)"],
["Avgjør om X er en fletting av A og B.","DP over prefikser T[i, j] som over. Θ(|A|·|B|). (2019)"],
["Hvorfor kan vi ikke bruke DP direkte på lengste enkle sti?","Optimal delstruktur mangler: delstiene kan overlappe."]
]},

T07: {
mer:`<h3>Hva som må bevises</h3>
<p>En grådig algoritme tar ett lokalt valg og løser så ett gjenstående delproblem. Det må vises at:</p>
<ol><li><b>Grådig valg-egenskapen</b>: det finnes en optimal løsning som inneholder det <i>første</i> grådige valget. Den gjelder bare første valg. Boka formulerer det litt misvisende.</li><li><b>Optimal delstruktur</b>: grådig valg + optimal løsning av restproblemet er optimalt.</li><li>Med induksjon følger det at hele algoritmen er optimal.</li></ol>
<p>Standardteknikken er et <b>byttebevis</b>: ta en vilkårlig optimal løsning, bytt ut ett element med det grådige valget, og vis at løsningen fortsatt er gyldig og ikke dårligere. Alternativet er «greedy stays ahead»: vis med induksjon at grådig er minst like langt fremme etter hvert steg.</p>
<h3>Aktivitetsutvelgelse</h3>
<p>Velg aktiviteten som <b>slutter først</b>, fjern dem som overlapper, og gjenta. Bevis: la a_m være aktiviteten i en optimal løsning som slutter først. Bytt den med a₁, som slutter tidligst av alle. Den nye mengden er fortsatt kompatibel og like stor. Θ(n) hvis aktivitetene er sortert på sluttid, ellers Θ(n lg n). Grensen er s[m] ≥ f[k], slik at en aktivitet kan starte idet den forrige slutter. Feil grådige valg (korteste, tidligst start, færrest konflikter) har alle moteksempler.</p>
<h3>Ryggsekk</h3>
<p>Brøk-ryggsekk: sorter på verdi per vekt og fyll. Bare én gjenstand blir delt. 0-1-ryggsekk kan ikke løses grådig. Med W = 50 og (vekt, verdi) = (10, 60), (20, 100), (30, 120) velger grådig på forhold 10 + 20 = 160, mens optimum er 20 + 30 = 220.</p>
<h3>Huffman</h3>
<p>Prefikskode: ingen kode er prefiks av en annen, så dekoding er entydig. Kostnaden er B(T) = Σ c.freq · d_T(c). Algoritmen legger alle tegn i en min-prioritetskø og slår sammen de to minste n − 1 ganger. O(n lg n).</p>
<ul>
<li>Lemma (grådig valg): de to minst frekvente tegnene kan være søsken på dypeste nivå. Bevis: bytt dem med de to dypeste søsknene. Det øker ikke kostnaden.</li>
<li>Optimal delstruktur: slå x og y sammen til et nytt tegn z med frekvens x.freq + y.freq. B(T) = B(T') + x.freq + y.freq.</li>
<li>Et optimalt kodetre er alltid fullt (alle interne noder har to barn).</li>
<li>Kodeordlengden for ett tegn er mellom 1 og n − 1 (2018). Med bare ett tegn får du et tre med høyde 0, og det er et spesialtilfelle.</li>
<li>Like frekvenser gir flere gyldige trær. Vurder om et gitt tre kan komme ut av algoritmen (2024).</li>
</ul>
<h3>Andre grådige algoritmer i pensum</h3>
<p>Prim, Kruskal og Dijkstra er grådige. Myntveksling er grådig-optimal for 1, 5, 10, 20, men ikke generelt: med mynter 1, 3, 4 gir grådig 4 + 1 + 1 for 6, mens 3 + 3 er bedre.</p>`,
pugg:["Grådig valg-egenskap + optimal delstruktur","Byttebevis eller «greedy stays ahead»","Aktivitetsutvelgelse: tidligst slutt, Θ(n) etter sortering","Brøk-ryggsekk grådig, 0-1-ryggsekk ikke","Huffman: slå sammen de to minste, n − 1 ganger, O(n lg n)","Optimalt prefikstre er fullt","Kodeordlengde mellom 1 og n − 1"],
eksamen:[
["Hvilken algoritme og hvilket problem handler lemmaet om at de to minst frekvente tegnene kan være søsken på dypeste nivå?","Huffman, optimal prefikskode. (2019)"],
["Minste og største kodeordlengde i et Huffman-tre med n tegn?","1 og n − 1. (2018)"],
["Hvilke trær er gyldige Huffman-trær?","Treet må være fullt, og de to minste frekvensene må kunne slås sammen først på hvert trinn. (2024)"],
["Hvorfor er «korteste aktivitet først» feil?","Moteksempel: en kort aktivitet som overlapper to lange, ikke-overlappende aktiviteter."],
["Bevis grådig valg for aktivitetsutvelgelse.","Bytt den første aktiviteten i en optimal løsning med den som slutter først. Løsningen er fortsatt gyldig og like stor."]
]},

T08: {
mer:`<h3>Representasjon</h3>
<p>Nabolister bruker Θ(V + E) minne, og det tar Θ(deg u) å sjekke om (u, v) er en kant. Nabomatrise bruker Θ(V²) minne og Θ(1) per kantsjekk. Traversering med nabomatrise koster Θ(V²) fordi hele raden må leses.</p>
<h3>BFS</h3>
<p>Bruker en FIFO-kø. v.d blir korteste avstand i <b>antall kanter</b> fra s, og π-pekerne danner et bredde-først-tre. Korrektheten avhenger av FIFO, fordi noder tas ut i ikke-synkende avstand. Θ(V + E). Noder som ikke kan nås, får d = ∞. Beste tilfelle Θ(V) når s ikke har naboer, men initialiseringen må gå over alle noder.</p>
<h3>DFS</h3>
<p>Gir oppdagelsestid u.d og ferdigtid u.f. Θ(V + E). Sentrale egenskaper:</p>
<ul>
<li><b>Parentesteoremet</b>: intervallene [u.d, u.f] og [v.d, v.f] er enten disjunkte eller det ene ligger inni det andre.</li>
<li><b>Hvit sti-teoremet</b>: v blir etterkommer av u hvis og bare hvis det fins en sti av hvite noder fra u til v når u oppdages.</li>
<li><b>Kantklassifisering</b> når (u, v) undersøkes. Hvit v: trekant. Grå v: bakoverkant. Svart v med v.d &gt; u.d: foroverkant. Svart v ellers: krysskant.</li>
<li>Rettet graf er asyklisk hvis og bare hvis DFS ikke gir bakoverkanter. På en DAG gir DFS bare tre-, forover- og krysskanter (2018).</li>
<li>Urettet graf gir bare tre- og bakoverkanter.</li>
</ul>
<h3>Topologisk sortering</h3>
<p>Kjør DFS og sett hver node <b>først</b> i en lenket liste når den blir ferdig. Det gir synkende ferdigtid, ikke synkende oppdagelsestid (2019). Bevis: for hver kant (u, v) i en DAG er u.f &gt; v.f. Θ(V + E).</p>
<h3>Sterkt sammenhengende komponenter</h3>
<p>Kjør DFS på G. Kjør så DFS på Gᵀ (alle kanter snudd), og ta nodene i synkende ferdigtid fra første kjøring. Hvert tre i andre kjøring er én SCC. Det virker fordi komponenten med høyest ferdigtid er en kilde i komponentgrafen, og i Gᵀ kommer man ikke ut av den. Komponentgrafen er alltid en DAG. Θ(V + E). Én ny kant kan slå sammen mange komponenter, men aldri dele dem (2025).</p>
<h3>Felles mønster</h3>
<p>Alle traverseringene i pensum er varianter av samme mal. Velg en grå node fra en datastruktur (kø gir BFS, stakk gir DFS, prioritetskø gir Prim eller Dijkstra), og utforsk naboene. Feltet v.π er felles for dem alle og gir treet eller stien (2025).</p>`,
pugg:["BFS og DFS Θ(V + E) med nabolister, Θ(V²) med matrise","BFS gir korteste vei i antall kanter","Kanttyper: hvit = tre, grå = bakover, svart og v.d &gt; u.d = forover, ellers kryss","Syklisk ⇔ bakoverkant","Topologisk: synkende ferdigtid","SCC: DFS på G, DFS på Gᵀ i synkende f","Parentesteoremet og hvit sti-teoremet"],
eksamen:[
["Sorteres nodene i topologisk sortering etter synkende oppdagelsestid?","Nei, etter synkende ferdigtid. (2019)"],
["Hvilke kanttyper kan DFS gi på en DAG?","Tre-, forover- og krysskanter. Bakoverkanter betyr en sykel. (2018)"],
["Fyll inn d/f-tider for DFS på en gitt graf.","Følg nabolistene i oppgitt rekkefølge. Tiden økes ved hver oppdagelse og hver ferdigstilling, fra 1 til 2V. (2024)"],
["Hvor mye kan antall SCC-er endres når du legger til eller fjerner én kant?","En ny kant kan slå sammen mange komponenter (fra k til 1 hvis den lukker en sykel gjennom alle), men aldri dele. En fjernet kant kan dele én komponent i mange, men aldri slå sammen. (jf. 2025)"],
["Hvilket felt har alle grafalgoritmene i pensum felles?","Forgjengeren v.π, som bygger opp treet eller stien. (2025)"]
]},

T09: {
mer:`<h3>Definisjoner</h3>
<p>Et <b>spenntre</b> er et asyklisk, sammenhengende utspennende delgraf. Det har alltid nøyaktig |V| − 1 kanter (2018). Et minimalt spenntre (MST) har minst total vekt. MST er definert for sammenhengende, urettede grafer. Negative vekter går fint.</p>
<h3>Generic-MST og snittegenskapen</h3>
<p>Invariant: A er en delmengde av et MST. En kant er <b>trygg</b> hvis den bevarer invarianten. <b>Teorem</b>: la (S, V − S) være et snitt som <i>respekterer</i> A (ingen kant i A krysser det). Da er en lett kant over snittet (en kant med minst vekt blant dem som krysser) trygg. Bevis: ta et MST T uten kanten (u, v). Stien fra u til v i T krysser snittet i en kant (x, y). Bytt (x, y) med (u, v). Vekten øker ikke, så det nye treet er også et MST.</p>
<p>Med distinkte vekter er MST unikt, og den letteste kanten over <i>ethvert</i> snitt må være med (2019). Sykelegenskapen: den tyngste kanten på en sykel er ikke med i noe MST hvis den er unikt tyngst.</p>
<h3>Kruskal</h3>
<p>Sorter kantene stigende. Legg til en kant hvis endepunktene ligger i ulike komponenter (Find-Set(u) ≠ Find-Set(v)), og slå sammen med Union. Kanten er lett over snittet rundt den ene komponenten. O(E lg E) = O(E lg V), dominert av sorteringen.</p>
<h3>Prim</h3>
<p>Vokser ett tre fra r. v.key er vekten på den letteste kanten fra treet til v. Extract-Min gir neste node, og naboene oppdateres med Decrease-Key. Med binærhaug O(E lg V). Med Fibonacci-haug O(E + V lg V), fordi Decrease-Key er amortisert O(1). Med usortert tabell O(V²), som er best for tette grafer.</p>
<h3>Disjunkte mengder</h3>
<p>Hver mengde er et tre med foreldrepekere, og roten representerer mengden. Union by rank henger den laveste roten under den høyeste. Stikomprimering lar alle noder på søkestien peke rett på roten. Rangen oppdateres ikke ved stikomprimering, så den er bare en øvre grense for høyden. Med begge teknikkene koster m operasjoner O(m·α(n)), og α(n) ≤ 4 i praksis.</p>
<h3>Nyttige observasjoner</h3>
<ul>
<li>Å legge til en konstant på alle kantvekter endrer ikke hvilket tre som er MST, fordi alle spenntrær har like mange kanter. Det gjelder ikke korteste vei.</li>
<li>Maksimalt spenntre: negér vektene, eller sorter synkende i Kruskal.</li>
<li>Prim og Kruskal er grådige instanser av Generic-MST. De skiller seg bare i hvilket snitt de bruker.</li>
</ul>`,
pugg:["Spenntre: |V| − 1 kanter","Lett kant over et snitt som respekterer A er trygg","Distinkte vekter ⇒ unikt MST","Kruskal O(E lg V), Prim binærhaug O(E lg V), Fibonacci O(E + V lg V)","Union by rank + stikomprimering: O(m α(n))","Konstant på alle vekter endrer ikke MST","Rang er øvre grense på høyde"],
eksamen:[
["Hva er et spenntre?","En delmengde av kantene som danner et tre og når alle nodene. Det trenger ikke være minimalt. (aug. 2023)"],
["Minste og største antall kanter i et spenntre for en sammenhengende graf med n noder?","Begge er n − 1. (2018)"],
["Kjøretid for Kruskal?","O(E lg V), dominert av sorteringen. (2024)"],
["Hvilket krav stilles til snittet i Generic-MST?","Det må respektere A, altså at ingen kant i A krysser det. (2024)"],
["Hva gjør stikomprimering i Find-Set?","Alle nodene på stien til roten får roten som forelder. (2025)"],
["Med distinkte vekter, må MST inneholde den letteste kanten mellom to vilkårlige deler X og Y?","Ja, ved byttebeviset. (2019)"]
]},

T10: {
mer:`<h3>Problemet</h3>
<p>Gitt en rettet graf med vekter w og en kilde s, finn δ(s, v) for alle v. Uten negative sykler er korteste vei enkel og har høyst |V| − 1 kanter. Med en negativ sykel som kan nås fra s, finnes ingen korteste vei. Korteste <i>enkle</i> vei finnes da fortsatt, men å finne den er NP-hardt.</p>
<h3>Relaksering</h3>
<p>Relax(u, v): hvis v.d &gt; u.d + w(u, v), sett v.d = u.d + w(u, v) og v.π = u. Relaksering er alltid trygt. En unødvendig relaksering koster tid, men gjør ingen skade. Algoritmene skiller seg bare i <b>rekkefølgen</b> kantene relakseres i. Egenskaper:</p>
<ul>
<li><b>Øvre grense</b>: v.d ≥ δ(s, v) hele tiden, og når likhet først er nådd, endres v.d ikke mer.</li>
<li><b>Trekantulikheten</b>: δ(s, v) ≤ δ(s, u) + w(u, v).</li>
<li><b>Stirelaksering</b>: relakseres kantene på en korteste sti i rekkefølge, eventuelt med andre relakseringer imellom, blir v.d riktig. Derfor holder |V| − 1 runder i Bellman-Ford.</li>
</ul>
<h3>De tre algoritmene</h3>
<table><tr><th>Algoritme</th><th>Krav</th><th>Kjøretid</th></tr>
<tr><td>DAG-Shortest-Paths</td><td>Ingen sykler, negative kanter OK</td><td>Θ(V + E)</td></tr>
<tr><td>Bellman-Ford</td><td>Alt, finner negative sykler</td><td>Θ(VE)</td></tr>
<tr><td>Dijkstra</td><td>Ingen negative kanter</td><td>O(E lg V) binærhaug, O(V lg V + E) Fibonacci, O(V²) tabell</td></tr></table>
<p><b>DAG-SP</b> relakserer utkantene i topologisk rekkefølge. Det er DP der grafen er sin egen delproblemgraf. Negerer du vektene, finner den lengste vei i en DAG.</p>
<p><b>Bellman-Ford</b> relakserer alle kanter |V| − 1 ganger og sjekker så én gang til. Kan en kant fortsatt forbedres, finnes en negativ sykel som kan nås fra s. Å stoppe tidlig når ingenting endres, forbedrer ikke verste tilfelle.</p>
<p><b>Dijkstra</b> velger alltid noden med minst d-estimat og ferdigstiller den. Med ikke-negative kanter kan en ferdig node aldri få kortere avstand senere. Én negativ kant (uten negativ sykel) er nok til å gi feil svar. Nodene settes inn med d = ∞, så Build-Heap trengs ikke.</p>
<h3>Kjøretid med en annen prioritetskø</h3>
<p>Dijkstra gjør V × Insert, V × Extract-Min og opptil E × Decrease-Key. Sett inn kostnadene til den aktuelle køen. Eksempel fra 2018: Extract-Min O(n²) og Decrease-Key O(n³) gir O(V·V² + E·V³) = O(EV³) for sammenhengende grafer.</p>
<h3>Triks med vekter</h3>
<ul>
<li>Å gange alle vekter med en positiv konstant bevarer korteste stier.</li>
<li>Å legge til en konstant endrer dem, fordi stier med mange kanter straffes.</li>
<li>Blant korteste stier, finn den med flest kanter: bruk w'(u, v) = |V|·w(u, v) − 1 (2019).</li>
<li>Alle-til-én: snu alle kanter og kjør én-til-alle fra målet.</li>
<li>Korteste vei med rekursjon uten memoisering: v.d = min over innkanter (u, v) av u.d + w(u, v). Det er eksponentielt (aug. 2023), men blir DAG-SP med memoisering.</li>
</ul>`,
pugg:["Relax: v.d &gt; u.d + w ⇒ oppdater d og π","DAG-SP Θ(V + E), BF Θ(VE), Dijkstra O(E lg V)","Dijkstra: ingen negative kanter","BF: |V| − 1 runder, så sjekk for negativ sykel","Negativ sykel som ikke kan nås fra s, påvirker ikke svaret","Konstant lagt til alle kanter endrer korteste vei","Dijkstra velger noden med minst d"],
eksamen:[
["Hvilke algoritmer i pensum løser én-til-alle korteste vei i vektede rettede grafer?","Bellman-Ford, Dijkstra og DAG-Shortest-Paths. (2019)"],
["Tillater Dijkstra negative kanter?","Nei. Bellman-Ford gjør det. (2019, 2025)"],
["Hvilken node velger Dijkstra i hver iterasjon?","Noden i køen med lavest d-estimat. (aug. 2023)"],
["Hvorfor feiler Dijkstra med negative kanter?","En node som er ferdigstilt, kan senere få kortere avstand via en negativ kant, men blir aldri oppdatert igjen. (2025)"],
["Vis d-verdiene etter én runde Bellman-Ford.","Relakser kantene i nøyaktig oppgitt rekkefølge. Oppdaterte verdier brukes med en gang i samme runde. (2025)"],
["Hvordan finner du den korteste stien med flest kanter?","w' = |V|·w − 1, og kjør vanlig korteste vei. (2019)"],
["Fyll inn DAG-SP trinn for trinn.","Gå i topologisk rekkefølge og relakser utkantene til hver node. (2018)"]
]},

T11: {
mer:`<h3>Problemet og løsningsmåter</h3>
<p>Alle-til-alle gir en avstandsmatrise D og en forgjengermatrise Π. π_ij er forgjengeren til j på en korteste sti fra i (2018). Print-All-Pairs-Shortest-Path(Π, i, j) skriver ut stien rekursivt via π_ij.</p>
<table><tr><th>Metode</th><th>Kjøretid</th><th>Negative kanter?</th></tr>
<tr><td>Dijkstra fra hver node</td><td>O(VE lg V) binærhaug, O(V² lg V + VE) Fibonacci, O(V³) tabell</td><td>Nei</td></tr>
<tr><td>Bellman-Ford fra hver node</td><td>O(V²E), O(V⁴) for tette grafer</td><td>Ja</td></tr>
<tr><td>Slow-APSP (min-pluss-matriseprodukt)</td><td>Θ(V⁴), Θ(V³ lg V) med gjentatt kvadrering</td><td>Ja</td></tr>
<tr><td>Floyd-Warshall</td><td>Θ(V³)</td><td>Ja, men ikke negative sykler</td></tr>
<tr><td>BFS/DFS fra hver node (transitiv lukning)</td><td>O(VE + V²)</td><td>–</td></tr></table>
<h3>Floyd-Warshall</h3>
<p>Delproblem d_ij⁽ᵏ⁾: korteste sti fra i til j der alle <i>mellomnoder</i> er i {1, …, k}. Spørsmålet er om stien skal innom k eller ikke:</p>
<p>d_ij⁽⁰⁾ = w_ij, og d_ij⁽ᵏ⁾ = min(d_ij⁽ᵏ⁻¹⁾, d_ik⁽ᵏ⁻¹⁾ + d_kj⁽ᵏ⁻¹⁾).</p>
<p>Forgjengere: π_ij⁽⁰⁾ = i hvis i ≠ j og w_ij &lt; ∞, ellers nil. Ved forbedring via k settes π_ij = π_kj (ikke π_ik, 2019). Én tabell holder, fordi rad k og kolonne k ikke endres i runde k (d_kk = 0). Løkkene må ha k ytterst. Negative sykler oppdages ved at d_ii &lt; 0 for en i til slutt.</p>
<p>Floyd-Warshall generaliserer Relax: «kanten» k ⇝ j er her en hel sti fra et annet delproblem.</p>
<h3>Transitiv lukning</h3>
<p>t_ij⁽⁰⁾ = 1 hvis i = j eller (i, j) ∈ E. t_ij⁽ᵏ⁾ = t_ij⁽ᵏ⁻¹⁾ ∨ (t_ik⁽ᵏ⁻¹⁾ ∧ t_kj⁽ᵏ⁻¹⁾). Θ(V³), men med bitoperasjoner og en lavere konstant enn Floyd-Warshall. Sporingsoppgaver gir T⁽ᵏ⁻¹⁾ og ber om T⁽ᵏ⁾ (2018). Rad i får en ener i kolonne j hvis i når k og k når j.</p>`,
pugg:["d_ij⁽ᵏ⁾ = min(d_ij⁽ᵏ⁻¹⁾, d_ik⁽ᵏ⁻¹⁾ + d_kj⁽ᵏ⁻¹⁾)","π_ij oppdateres til π_kj","k i ytterste løkke","Floyd-Warshall Θ(V³), negative kanter OK, negative sykler ikke","Negativ sykel ⇔ d_ii &lt; 0","Transitiv lukning: ∨ og ∧ i stedet for min og +","Slow-APSP Θ(V⁴), med kvadrering Θ(V³ lg V)"],
eksamen:[
["Hvilket problem løser Floyd-Warshall?","Korteste vei mellom alle par i en vektet, rettet graf uten negative sykler. (aug. 2023)"],
["Hva betyr π_ij i forgjengermatrisen?","Forgjengeren til j på en korteste sti fra i til j. (2018)"],
["Settes π_ij til π_ik når d_ij forbedres via k?","Nei, til π_kj. (2019)"],
["Regn ut T⁽²⁾ fra T⁽¹⁾.","T_ij blir 1 hvis den alt er 1, eller hvis T_i2 = 1 og T_2j = 1. (2018)"],
["Hvorfor kan Floyd-Warshall bruke én tabell?","Rad og kolonne k endres ikke i runde k, så det spiller ingen rolle om verdiene er fra runde k − 1 eller k."]
]},

T12: {
mer:`<h3>Flytnettverk og flyt</h3>
<p>Rettet graf med kapasiteter c(u, v) &gt; 0, kilde s og sluk t. Antiparallelle kanter er ikke tillatt, men det er ingen reell begrensning: legg en ny node midt på den ene kanten (aug. 2023). Flere kilder eller sluk håndteres med en superkilde eller supersluk. Flyt f må oppfylle <b>kapasitetsbegrensningen</b> 0 ≤ f(u, v) ≤ c(u, v) og <b>flytbevaring</b> i alle noder unntatt s og t. Verdien er |f| = flyt ut av s minus flyt inn til s.</p>
<h3>Restnett og forøkende stier</h3>
<p>c_f(u, v) = c(u, v) − f(u, v) for kanter i E (forover), og c_f(v, u) = f(u, v) (bakover). Bakoverkanter lar algoritmen <i>oppheve</i> flyt og sende den en annen vei. De er nødvendige for korrekthet. Restkapasitetene 9 forover og 3 bakover betyr f = 3 og c = 12 (2019). En forøkende sti er en s–t-sti i G_f. Flaskehalsen c_f(p) er minste restkapasitet på stien.</p>
<h3>Snitt og maks-flyt/min-snitt</h3>
<p>Et snitt (S, T) deler V med s ∈ S og t ∈ T (2018). Kapasiteten c(S, T) summerer bare kanter fra S til T. Netto flyt over ethvert snitt er |f|, så |f| ≤ c(S, T) for alle snitt.</p>
<p><b>Teorem</b>: følgende er ekvivalente: (1) f er maksimal, (2) G_f har ingen forøkende sti, (3) |f| = c(S, T) for et snitt. Bevis for (2) ⇒ (3): la S være nodene som kan nås fra s i G_f. Alle kanter S → T er mettet, og alle kanter T → S har flyt 0. Da er |f| = c(S, T). Etter siste iterasjon finner du altså et minimalt snitt ved å se hva som kan nås fra s.</p>
<h3>Algoritmer</h3>
<ul>
<li><b>Ford-Fulkerson</b> er en metode, ikke én algoritme: øk langs en vilkårlig forøkende sti til det ikke finnes flere. Med heltallskapasiteter O(E·|f*|), som er pseudopolynomisk. Med irrasjonale kapasiteter kan den la være å terminere.</li>
<li><b>Edmonds-Karp</b> bruker BFS og tar alltid korteste forøkende sti målt i antall kanter. Avstandene i restnettet minker aldri, hver kant kan være flaskehals O(V) ganger, og det gir O(VE) forøkninger à O(E). Totalt <b>O(VE²)</b>.</li>
<li><b>Heltallsteoremet</b>: med heltallskapasiteter finnes en maksimal flyt med heltallsverdier, og Ford-Fulkerson finner den. Det er grunnlaget for alle matching-reduksjoner.</li>
</ul>
<h3>Modellering (designoppgavene)</h3>
<ul>
<li><b>Bipartitt matching</b>: s → venstre (kapasitet 1), venstre → høyre (1), høyre → t (1). Maks flyt = størst matching.</li>
<li><b>Tilordning med kvoter</b>: s → ansatte (1) → roller → prosjekter (kapasitet = behov) → t (aug. 2023). Navn til maskiner (2018): s → maskin (1) → forbokstav (1) → t.</li>
<li><b>Nodekapasitet</b>: del v i v_inn → v_ut med kapasiteten på kanten mellom.</li>
<li><b>Tid</b>: lag én kopi av grafen per tidssteg (tidsutvidet graf), med kanter fra tid i til i + 1 (2019).</li>
<li><b>Disjunkte stier</b>: kapasitet 1 på alle kanter. Maks flyt = antall kantdisjunkte stier.</li>
<li><b>Min-snitt-problemer</b>: segmentering, veisperringer og «hvem må ut» løses ved å finne S i det siste restnettet.</li>
</ul>
<p>Øker du alle kapasiteter med k, øker ikke maks flyt nødvendigvis med et multiplum av k. Det nye minimale snittet kan være et annet snitt med færre kanter.</p>`,
pugg:["Kapasitetsbegrensning og flytbevaring","c_f forover = c − f, bakover = f","|f| ≤ c(S, T) for alle snitt","Maks flyt = min snitt ⇔ ingen forøkende sti","Min snitt: S = alt som kan nås fra s i G_f til slutt","Ford-Fulkerson O(E|f*|), Edmonds-Karp O(VE²) med BFS","Heltallskapasiteter ⇒ heltallsflyt","Antiparallelle kanter: legg inn en ekstra node"],
eksamen:[
["Gitt restkapasitet 9 fra u til v og 3 fra v til u med f(u, v) &gt; 0. Hva er flyt og kapasitet?","f = 3 og c = 12, altså 3/12. (2019)"],
["Hvor stor begrensning er det at antiparallelle kanter er forbudt?","Ingen reell begrensning: legg en ny node på den ene kanten. (aug. 2023)"],
["Hva er et snitt i et flytnettverk?","En partisjon (S, T) av V med s ∈ S og t ∈ T. (2018)"],
["Finn en forøkende sti med Edmonds-Karp.","Kjør BFS i restnettet (husk bakoverkanter) og ta den korteste stien målt i antall kanter. (2025)"],
["Bemann byggeprosjekter med folk som har ulike roller.","Flytnettverk s → ansatt (1) → rolle → prosjekt (behov) → t. Gyldig hvis maks flyt = sum av behov. (aug. 2023)"],
["Flytt k brikker til mål på høyst n steg uten kollisjoner.","Tidsutvidet graf med n + 1 kopier, nodekapasitet 1, superkilde og supersluk. Mulig hvis maks flyt = k. (2019)"],
["Hvorfor bruker Edmonds-Karp BFS og ikke DFS?","BFS gir den polynomiske grensen O(VE) for antall forøkninger. DFS kan gi O(|f*|) forøkninger."]
]},

T13: {
mer:`<h3>Klassene</h3>
<ul>
<li><b>P</b>: beslutningsproblemer som kan løses i polynomisk tid.</li>
<li><b>NP</b>: ja-instanser har et sertifikat som kan <i>verifiseres</i> i polynomisk tid. Det handler om verifisering, ikke om å finne svaret. P ⊆ NP.</li>
<li><b>co-NP</b>: komplementene til problemene i NP.</li>
<li><b>NP-hard</b>: alle problemer i NP kan reduseres til det. Problemet trenger ikke være i NP, eller være et beslutningsproblem.</li>
<li><b>NP-komplett</b> = NP ∩ NP-hard.</li>
</ul>
<p>Om P = NP er ukjent. Hvis et NP-komplett problem kan løses i polynomisk tid, er P = NP (aug. 2023). Hvis P ≠ NP, finnes det problemer i NP som verken er i P eller NP-komplette (NP-intermediære). Faktorisering antas å være et slikt problem.</p>
<h3>Reduksjoner og retning</h3>
<p>A ≤ₚ B betyr at A kan løses med en polynomisk transformasjon og én bruk av en algoritme for B. Da er B <i>minst like vanskelig</i> som A. For å vise at et nytt problem X er vanskelig, reduserer du <b>fra</b> et kjent vanskelig problem <b>til</b> X. Å redusere fra noe lett, eller til noe vanskelig, viser ingenting. Dette er den vanligste feilen på eksamen (2025).</p>
<p>Oppskrift for å vise at X er NP-komplett:</p>
<ol><li>Vis at X ∈ NP: beskriv sertifikatet og hvordan det sjekkes i polynomisk tid.</li><li>Velg et kjent NP-komplett problem Y.</li><li>Gi en polynomisk funksjon f slik at y ∈ Y ⇔ f(y) ∈ X, og bevis begge retninger.</li></ol>
<p>Ethvert problem i NP kan reduseres til ethvert NP-komplett problem. Derfor kan for eksempel «finnes et MST med vekt ≤ k?» reduseres til TSP i polynomisk tid (2019), selv om det i seg selv er lett.</p>
<h3>Reduksjonskjeden i pensum</h3>
<p>CIRCUIT-SAT → SAT → 3-CNF-SAT → CLIQUE → VERTEX-COVER → HAM-CYCLE → TSP, og 3-CNF-SAT → SUBSET-SUM.</p>
<ul>
<li><b>CIRCUIT-SAT</b>: kretsen simulerer verifikatoren A(x, y) for fast x. Inputen til kretsen er sertifikatet y (aug. 2023).</li>
<li><b>CLIQUE → VERTEX-COVER</b>: G har en k-klikk ⇔ komplementet Ḡ har et nodedekke av størrelse |V| − k.</li>
<li><b>HAM-CYCLE → TSP</b>: eksisterende kanter koster 0, manglende koster 1, og k = 0.</li>
<li><b>SUBSET-SUM → 0-1-ryggsekk</b>: vekt = verdi, så ryggsekk er NP-hard. Begge har pseudopolynomiske algoritmer, fordi tallene i reduksjonen blir store.</li>
<li><b>HAM-CYCLE → lengste enkle sti</b>: derfor er lengste enkle sti NP-hard.</li>
</ul>
<p>Du trenger ikke kunne bevisene i detalj, men du må forstå problemene og stilen i reduksjonene.</p>
<h3>Beslutning, optimering og søk</h3>
<ul>
<li>Optimering → terskel: binærsøk på k med beslutningsversjonen. Det virker selv om verdiområdet er eksponentielt stort.</li>
<li>Søk → beslutning: bygg løsningen bit for bit og spør orakelet om den delvise løsningen kan utvides. For et minimalt nodedekke: finn minste k med binærsøk, og prøv å fjerne én node om gangen. Behold noden hvis resten ikke har dekke av størrelse k − 1 (aug. 2023).</li>
</ul>
<h3>Definisjoner som spørres om</h3>
<p><b>Nodedekke</b>: V' ⊆ V slik at hver kant har minst ett endepunkt i V' (2018). <b>Klikk</b>: nodemengde der alle par er naboer. <b>Uavhengig mengde</b>: ingen par er naboer. <b>Hamiltonsykel</b>: sykel innom alle noder nøyaktig én gang.</p>`,
pugg:["NPC = NP ∩ NPH","NP: polynomisk verifiserbar","Reduser FRA kjent vanskelig TIL nytt problem","NPC i P ⇒ P = NP","Kjeden: CIRCUIT-SAT → SAT → 3-CNF → CLIQUE → VC → HAM → TSP, og 3-CNF → SUBSET-SUM","k-klikk i G ⇔ nodedekke |V| − k i Ḡ","Ryggsekk og SUBSET-SUM er NP-harde, men pseudopolynomiske","Søk via beslutningsorakel: bygg løsningen bit for bit"],
eksamen:[
["Hva følger av en polynomisk algoritme for et NP-komplett problem?","P = NP. (aug. 2023)"],
["Er det realistisk med en effektiv generell algoritme for en togrute innom alle stasjoner én gang?","Nei. Den ville løse HAM-CYCLE, som er NP-komplett. (aug. 2023)"],
["Hva er inputen til kretsen i NP-hardhetsbeviset for CIRCUIT-SAT?","Sertifikatet y. (aug. 2023)"],
["Kan «MST med vekt ≤ k» reduseres til TSP i polynomisk tid?","Ja. Problemet er i NP, og TSP er NP-komplett. (2019)"],
["A kan reduseres til SUBSET-SUM. Hva betyr det?","SUBSET-SUM er minst like vanskelig som A. Det sier ingenting om at A er vanskelig. (2024)"],
["Finn et minimalt nodedekke med et orakel som bare svarer ja/nei.","Binærsøk etter minste k, fjern så noder én og én, og behold dem som må være med. (aug. 2023)"],
["Hva er et nodedekke?","En nodemengde V' der hver kant har minst ett endepunkt i V'. (2018)"]
]},

T14: {
mer:`<h3>Stabilitet</h3>
<p>En perfekt matching er <b>ustabil</b> hvis det finnes et <b>blokkerende par</b> (m, w) som ikke er matchet med hverandre, men der begge foretrekker hverandre framfor partnerne sine. Å sjekke stabilitet tar O(n²): gå gjennom alle par og sammenlign rangeringene (med inverterte preferanselister for oppslag i Θ(1)).</p>
<h3>Gale-Shapley</h3>
<ul>
<li>Hver ledig frier frier til den høyest rangerte han ikke har fridd til. Mottakeren sier foreløpig ja hvis hun er ledig eller foretrekker ham framfor nåværende partner.</li>
<li>Terminerer etter høyst n² frierier, fordi ingen frier to ganger til samme. Med riktige datastrukturer O(n²).</li>
<li>Resultatet er alltid en perfekt, stabil matching. En stabil matching finnes derfor alltid.</li>
<li>Den friende siden får sin <b>beste gyldige</b> partner, mottakersiden sin <b>verste gyldige</b>. Resultatet er det samme uansett rekkefølgen frierne tas i.</li>
<li>Mottakere bytter bare opp, frierne går bare nedover sine lister.</li>
</ul>
<h3>Typiske oppgaver</h3>
<p>Spor algoritmen trinn for trinn, avgjør om en gitt matching er stabil og pek ut et blokkerende par (aug. 2023), eller argumenter for egenskapene over.</p>`,
pugg:["Blokkerende par: begge foretrekker hverandre framfor egne partnere","Gale-Shapley: høyst n² frierier, O(n²)","Resultatet er perfekt og stabilt","Friende side får beste gyldige partner","Sjekk av stabilitet: O(n²)"],
eksamen:[
["Er matchingen stabil? Hvis ikke, hvilket par blokkerer?","Sjekk hvert par som ikke er matchet: foretrekker begge hverandre? Oppgi paret. (aug. 2023)"],
["Hvor mange frierier gjør Gale-Shapley høyst?","n², fordi hver frier frier til hver mottaker høyst én gang."],
["Hvem tjener på å være den som frier?","Den friende siden får sin beste gyldige partner."]
]}
};
TEMA.forEach(t => { if (X[t.id]) Object.assign(t, X[t.id]); });

// Råd fra FAQ-en på fagsiden (algdat.idi.ntnu.no/faq), gjengitt med egne ord.
window.EKSAMENSRAD = [
"Du kan beskrive algoritmer med kode, pseudokode, formler, tekst eller figurer, så lenge det er klart hva du mener.",
"Matematisk notasjon er ikke påkrevd. Theta(n) skrevet som tekst går fint.",
"Korte svar er ofte bedre enn lange. Et svar på nivå med løsningsforslaget gir full score.",
"Irrelevant stoff gir ikke uttelling og kan trekke ned hvis det inneholder feil.",
"Du trenger ikke pugge pseudokode ordrett, men du må kunne kjenne igjen biter av den og fylle inn det som mangler.",
"Kjøretidene er læringsmål for alle algoritmene. Forstå hvordan de regnes ut, så slipper du å pugge dem.",
"Formatet (antall oppgaver, flervalg, vekting) blir vanligvis ikke kjent før eksamen. Håndtegninger er normalt ikke mulig."
];
})();
