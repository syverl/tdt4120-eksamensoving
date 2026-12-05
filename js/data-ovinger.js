// Fra øvingene: poenger og spørsmål laget med utgangspunkt i øvingsoppgavene i INGInious (høsten 2026).
// Spørsmålene er omskrevet med egne ord, og der det passer med egne tall. Fasit er regnet ut på nytt.
(function(){
const OV = {
T01:`<ul>
<li>Ved produkter mister du lett grensene: O(n³) · Ω(n) gir ingen øvre grense (Ω-faktoren kan vokse vilkårlig) og ingen nedre grense utover 0 (O-faktoren kan være 0). Derfor er O(n³) · Ω(n) + Θ(lg lg n) = Ω(lg lg n).</li>
<li>Ω(n²) + Θ(n² lg n) kan erstattes med Ω(n² lg n) på høyre side, men ikke med Θ(n² lg n) eller O(n⁴), fordi Ω-leddet ikke har noen øvre grense.</li>
<li>Kjenner du bare gjennomsnittet A(n), kan du ikke si noe med O eller Ω om kjøretiden for en vilkårlig input: noen input er raskere og noen tregere enn snittet.</li>
<li>En samlet beskrivelse som Ω(n) + Θ(n² lg n) + O(n³) gir både beste og verste tilfelle Ω(n² lg n). Ingen av dem har en kjent øvre grense, fordi Ω-leddet kan være vilkårlig stort.</li>
<li>Når en løkke går over en del av tabellen som krymper med to per runde (som Dual-Sort), blir summen n + (n − 2) + … = Θ(n²).</li>
</ul>`,
T02:`<ul>
<li>Angrefunksjon (siste endring først) passer til en <b>stakk</b>. En strøm der leseren skal få elementene i samme rekkefølge som de ble skrevet, passer til en <b>kø</b>. Begge kan også lages med en lenket liste.</li>
<li>Sletting når du har en peker til elementet: O(1) i en dobbeltlenket liste, O(n) i en enkeltlenket liste (du må finne forgjengeren).</li>
<li>List-Search endrer ikke listen. List-Prepend setter elementet først.</li>
<li>En hashfunksjon må være deterministisk: samme nøkkel gir alltid samme plass. h(k) = 0 er en (dårlig) hashfunksjon. En funksjon som bruker tilfeldige tall eller klokka, er det ikke.</li>
<li>Kollisjon betyr at ulike nøkler får samme hashverdi. En god hashfunksjon sprer nøklene omtrent uniformt, men kan ikke hindre kollisjoner.</li>
<li>I RAM-modellen tar det like lang (konstant) tid å lese enhver plass i en tabell.</li>
<li>Amortisert analyse brukes fordi verste tilfelle per operasjon kan være for pessimistisk for en hel sekvens.</li>
</ul>`,
T03:`<ul>
<li>Quicksort gjør sorteringsarbeidet (Partition) <i>før</i> de rekursive kallene. Merge-Sort gjør det (Merge) <i>etter</i>.</li>
<li>Partition med pivot A[r]: er A[r] større enn alle andre, endres ikke tabellen. Partition alene sorterer ikke, og tar Θ(n), ikke Θ(n²).</li>
<li>Quicksort (bokas versjon) er Θ(n²) både på stigende og synkende sortert input. Den sorterer på stedet. Merge-Sort gjør ikke det, men er Θ(n lg n) uansett input.</li>
<li>Randomized-Quicksort bytter den tilfeldige pivoten med det <i>siste</i> elementet. En sortert tabell gir da ikke alltid Θ(n²), men verste tilfelle er fortsatt Θ(n²).</li>
<li>Substitusjon for en nedre grense: med hypotesen T(n) ≥ cn³ er beviset ferdig hvis du ender med cn³ + n eller cn⁴ + 5n², men ikke med cn³ − 5n² eller cn³ − 1.</li>
<li>Rekursjonstreet til T(n) = T(n/10) + T(n/5) + T(n/π) + n³ har høyde Θ(lg n). For T(n) = 4T(√n) + n³ er høyden Θ(lg lg n), fordi lg n halveres for hvert nivå.</li>
<li>Rekurrensulikheter gir bare én side: T(n) ≥ 7T(n/4) + Θ(n lg n) gir T(n) = Ω(n^(log₄ 7)), og T(n) ≤ 3T(n/4) + Θ(n lg n) gir T(n) = O(n lg n).</li>
</ul>`,
T04:`<ul>
<li>En sortering er stabil når like nøkler beholder rekkefølgen fra input. Stabile: Insertion-, Merge- og Counting-Sort, Radix og Bucket med en stabil delsortering. Ikke stabile: Quicksort, Heapsort, og Radix eller Bucket med Quicksort inni.</li>
<li>Nedre grense med flervalgsspørsmål: med a svaralternativer per spørsmål trengs minst ⌈log_a(antall muligheter)⌉ spørsmål.</li>
<li>Counting-Sort med k ≫ n tar Θ(k). Da kan Radix-Sort (som sorterer på sifre) være bedre.</li>
<li>Valg av sortering: få ulike verdier (terningkast) → Counting-Sort. Nesten sortert → Insertion-Sort. Korte strenger med fast alfabet → Radix-Sort.</li>
<li>Bucket-Sort med et <i>fast</i> antall bøtter (for eksempel 512) gir n/512 elementer per bøtte og Θ(n²) med Insertion-Sort.</li>
<li>Select er bedre enn Randomized-Select i verste tilfelle fordi den velger en pivot som garantert er nær medianen.</li>
<li>Heltall i 0..n³ − 1 kan sorteres i O(n) med Radix-Sort i base n (tre sifre).</li>
</ul>`,
T05:`<ul>
<li>En binærhaug er ikke et binært søketre (med minst tre ulike elementer), men en stigende sortert tabell er alltid en min-haug.</li>
<li>De største elementene i en min-haug ligger ikke nødvendigvis i bladene: et blad i ett undertre kan være mindre enn en intern node i et annet.</li>
<li>BST-sortering (sett inn alt, så Inorder) tar Θ(n lg n) i beste tilfelle og i snitt, men Θ(n²) i verste tilfelle. Den er stabil hvis like nøkler settes til høyre.</li>
<li>Høyden til et BST med n noder er O(n) og Ω(lg n). En haug med n! elementer har høyde Θ(lg n!) = Θ(n lg n).</li>
<li>Et tre der hver node kan ha opptil c barn (c konstant), har høyde Θ(lg n). Får en node med k etterkommere ha ⌊√k⌋ barn, blir høyden Θ(lg lg n).</li>
<li>I ethvert binærtre er antall blader én mer enn antall noder med to barn.</li>
<li>Hauger med Increase-Key holder én node per deltaker. Setter du inn en ny node ved hver oppdatering, vokser haugen til n + k noder, og hver operasjon blir O(lg(n + k)).</li>
</ul>`,
T06:`<ul>
<li>DP krever optimal delstruktur og overlappende delinstanser. Det har ingenting å si om input er heltall eller om løsningen er unik.</li>
<li>Memoisering kan løse færre delinstanser (bare dem som trengs). Iterasjon (bottom-up) har mindre ekstraarbeid. Ingen av dem gir generelt bedre asymptotisk kjøretid.</li>
<li>Memoisering hjelper ikke Quicksort: delinstansene overlapper ikke.</li>
<li>Har en optimal løsning for n = 6 en bestemt oppdeling, må oppdelinger for større n som inneholder et 6-segment med en annen oppdeling, være suboptimale (optimal delstruktur).</li>
<li>Antall stier i et rutenett der du bare går ned eller til høyre: f(i, j) = f(i − 1, j) + f(i, j − 1), og 0 i sperrede ruter.</li>
<li>Lengste vei uten å bruke samme strekning to ganger har ikke optimal delstruktur i en generell graf, men i en DAG har den det, og DP virker.</li>
<li>Varianter av ryggsekk: ubegrenset ryggsekk løses med K[w] = max over i av (v_i + K[w − w_i]) i O(nW). Brøk-ryggsekk løses grådig i O(n lg n).</li>
</ul>`,
T07:`<ul>
<li>Grådighet krever optimal delstruktur og grådig valg-egenskapen: det finnes en optimal løsning der <i>første</i> valg er det grådige.</li>
<li>Aktivitetsutvelgelse med verdier (maksimer sum av verdier) løses ikke av den grådige algoritmen. Det krever DP.</li>
<li>Myntsystemet {1, 2, 5, 10, 20, 50, 100} er grådig-optimalt. {1, 15, 30, 45, 50, 60, 100} er det ikke: 65 gir grådig 60 + 5 · 1 (6 mynter), mens 50 + 15 er 2 mynter.</li>
<li>Huffman: et tegn får aldri lengre kode enn et tegn med strengt lavere frekvens. Har ett tegn høyere frekvens enn alle de andre til sammen, får det kode med lengde 1. Like frekvenser gir ikke nødvendigvis like lange koder, og høyden er ikke alltid Θ(lg n).</li>
<li>Å fjerne kanter fra en urettet graf slik at den blir asyklisk med størst mulig gjenværende sum, er det samme som et maksimalt spenntre, og kan løses grådig.</li>
<li>Stabil matching (CLRS 25.2) hører til øving 7 om grådighet.</li>
</ul>`,
T08:`<ul>
<li>BFS bruker en kø, DFS en stakk (eller rekursjon). Bytter du køen i BFS med en stakk, får du et dybde-først-søk av nodene som kan nås fra startnoden.</li>
<li>Færrest trekk i et puslespill (som 8-spillet): BFS i tilstandsgrafen. Rekkefølge av emner med forkunnskapskrav: topologisk sortering.</li>
<li>Er A underordnet B i et hierarki? Kjør DFS fra toppen og lagre d og f. Etter parentesteoremet er A en etterkommer av B hvis og bare hvis B.d &lt; A.d og A.f &lt; B.f. Det er O(1) per spørsmål etter O(n) forarbeid.</li>
<li>BFS og DFS fra én node besøker bare nodene som kan nås. Begge virker på grafer med sykler. BFS gir korteste vei bare når alle kanter teller likt.</li>
<li>Har en graf med n noder n SCC-er (en DAG), kan én ny kant redusere antallet med opptil n − 1. Med færre enn n − 1 kanter er grafen ikke engang svakt sammenhengende, så det er mer enn én SCC.</li>
<li>Topological-Sort med en dynamisk tabell i stedet for lenket liste: legg til bakerst og reverser til slutt, så er kjøretiden fortsatt Θ(V + E).</li>
</ul>`,
T09:`<ul>
<li>Rangen er en øvre grense for høyden, ikke lik høyden. Find-Set finner riktig representant også uten stikomprimering.</li>
<li>Distinkte vekter gir alltid ett MST. Like vekter kan gi ett (hvis grafen er et tre) eller mange.</li>
<li>Den unikt letteste kanten er alltid med i MST. Den unikt tyngste kanten kan være med hvis den er en bro (eneste forbindelse).</li>
<li>Prim med maks-prioritetskø og Kruskal med synkende sortering gir et <i>maksimalt</i> spenntre.</li>
<li>Fjerner du en kant fra et MST, er de to delene MST-er for sine nodemengder (klipp og lim). Likevel virker ikke splitt og hersk på MST: en vilkårlig oppdeling av nodene kan tvinge fram en dyr kant mellom delene.</li>
</ul>`,
T10:`<ul>
<li>Delstier av korteste veier er korteste veier: går den korteste veien fra A til C via B, har du også korteste vei fra A til B og fra B til C.</li>
<li>Én-til-én er ikke raskere enn én-til-alle i verste tilfelle med kjente algoritmer. Alle-til-én: snu kantene.</li>
<li>Relax(u, v) endrer bare v.d og v.π, aldri u.d eller u.π.</li>
<li>Mulige verdier for v.d etter algoritmene i pensum er reelle tall (også negative) og ∞. Verdien −∞ settes aldri av algoritmene. Bellman-Ford returnerer i stedet FALSE.</li>
<li>DAG-SP er bedre enn Dijkstra med Fibonacci-haug når E = o(V lg V), og tåler negative kanter.</li>
<li>Decrease-Key er O(lg n) i binærhaug og O(1) amortisert i Fibonacci-haug.</li>
<li>Bellman-Ford med tidlig stopp har beste tilfelle Θ(E) (én runde uten endringer), men verste tilfelle er fortsatt Θ(VE).</li>
</ul>`,
T11:`<ul>
<li>Dijkstra fra hver node: V kjøringer, O(VE lg V) med binærhaug. Bellman-Ford fra hver node: O(V²E).</li>
<li>π_ij er noden man kom fra rett før j på en korteste vei fra i til j. π_ij = nil betyr at i = j, eller at det ikke finnes noen sti fra i til j.</li>
<li>Floyd-Warshall tar Θ(V³) tid og Θ(V²) plass når én matrise gjenbrukes.</li>
<li>Etter Floyd-Warshall kan diagonalen inneholde negative tall (negativ sykel), men aldri positive: d_ii starter på 0 og kan bare synke.</li>
<li>t_ij⁽ᵏ⁾ = 0 betyr at det ikke finnes en sti fra i til j med alle mellomnoder i {1, …, k}.</li>
</ul>`,
T12:`<ul>
<li>Notasjonen 3/6 på kanten (u, v) betyr f(u, v) = 3 og c(u, v) = 6, så c_f(u, v) = 3 og c_f(v, u) = 3.</li>
<li>Fabrikker med produksjonsgrense: legg til en superkilde med kanter til hver fabrikk med kapasitet lik produksjonen, og et supersluk fra hver mottaker. Antiparallelle kanter mellom fabrikker må også splittes.</li>
<li>Maks flyt i en graf der alle kanter har kapasitet 1, er det største antallet kantdisjunkte stier fra u til v.</li>
<li>Edmonds-Karp er Ford-Fulkerson med BFS. Ford-Fulkersons kjøretid O(E|f*|) er eksponentiell i inputstørrelsen, fordi |f*| kan lagres med O(lg |f*|) bits.</li>
<li>En matching er en kantmengde der hver node er med i høyst én kant.</li>
<li>Forkortede filnavn uten kollisjoner er bipartitt matching: filer på den ene siden, gyldige forkortelser på den andre.</li>
</ul>`,
T13:`<ul>
<li>Bevist: P ⊆ NP, P ⊆ co-NP og NPC ⊆ NP-hard. Ikke bevist: P = NP, NP ⊆ co-NP. Usant: NP-hard ⊆ NP (stoppeproblemet er NP-hardt, men ikke i NP).</li>
<li>Et konkret problem har binærstrenger som instanser. Et abstrakt problem bruker objekter som grafer, og trenger en koding for å bli konkret. Kodingen kan avgjøre om kjøretiden er polynomisk (unær mot binær).</li>
<li>En algoritme <i>aksepterer</i> L hvis den svarer 1 på alle x ∈ L. Å svare 0 på alle x ∉ L er det som skiller å <i>avgjøre</i> fra å akseptere.</li>
<li>Et beslutningsproblem som et formelt språk: Σ = {0, 1} og L = {x ∈ Σ* : Q(x) = 1}.</li>
<li>Kjente klasser: sortering, korteste sti ≤ k og 2-CNF-SAT er i P. 3-CNF-SAT, CIRCUIT-SAT, HAM-CYCLE og lengste sti ≥ k er NP-komplette. Største klikk (optimering) er NP-hardt, men ikke i NP. Stoppeproblemet er NP-hardt, men ikke i NP.</li>
<li>Alle NP-komplette problemer kan reduseres til hverandre, også TSP ≤ₚ HAM-CYCLE.</li>
<li>Pseudopolynomisk: O(nW) med W lagret i w bits er O(n · 2^w).</li>
<li>PARTITION er et spesialtilfelle av SUBSET-SUM med t = (summen av S)/2, og kan løses pseudopolynomisk med DP.</li>
</ul>`,
T14:`<ul>
<li>Øving 7 (grådighet) viser til CLRS 25.2-2, 25.2-3 og 25.2-5. Stabil matching hører altså til F7 i pensum.</li>
</ul>`
};
TEMA.forEach(t => { if (OV[t.id]) t.ov = OV[t.id]; });
const T14 = TEMA.find(t => t.id === "T14");
if (T14) {
  T14.kap = "CLRS 25.2 (hører til øving 7, grådighet)";
  T14.usikker = "Gale-Shapley står i CLRS 4. utg. kap. 25.2, der kvinnene frir. Øving 7 (grådighet) viser til oppgaver fra 25.2, så temaet hører til F7. Det har kommet på 5 av 10 analyserte eksamener.";
}

// Spørsmål laget med utgangspunkt i øvingene. Format som data-quiz.js.
const Q = [
{id:"T01-o1",t:"T01",n:2,sp:"Forenkle O(n³) · Ω(n) + Θ(lg lg n).",a:[
["Θ(n⁴)",false,"Produktet har ingen øvre grense (Ω-faktoren kan vokse vilkårlig) og ingen nedre grense (O-faktoren kan være 0)."],
["Ω(n)",false,"Produktet kan være 0, så det gir ingen nedre grense på n."],
["Ω(lg lg n)",true,"Bare Θ(lg lg n)-leddet gir en nedre grense, og ingen ledd gir en øvre grense."],
["Θ(lg lg n)",false,"Produktet kan være vilkårlig stort, så det finnes ingen øvre grense."]]},
{id:"T01-o2",t:"T01",n:2,sp:"Hva er Ω(n²) + Θ(n³)?",a:[
["Θ(n³)",false,"Ω-leddet kan være større enn n³, så det finnes ingen øvre grense."],
["Ω(n³)",true,"Nedre grense fra Θ(n³). Ω-leddet fjerner den øvre grensen."],
["Ω(n²)",false,"Sant, men ikke det mest presise. Θ(n³) gir en høyere nedre grense."],
["Θ(n²)",false,"Θ(n³)-leddet alene er større enn n²."]]},
{id:"T01-o3",t:"T01",n:3,sp:"En algoritme har gjennomsnittlig kjøretid A(n). Hva kan du si om kjøretiden på en vilkårlig input?",a:[
["Den er O(A(n))",false,"Noen input kan være tregere enn snittet."],
["Den er Ω(A(n))",false,"Noen input kan være raskere enn snittet."],
["Den er Θ(A(n))",false,"Det krever at alle input ligger innenfor konstante faktorer av snittet, og det vet vi ikke."],
["Ingen av dem følger generelt",true,"Beste tilfelle ≤ snitt ≤ verste tilfelle, så enkeltinput kan ligge på begge sider av A(n)."]]},
{id:"T01-o4",t:"T01",n:3,sp:"Kjøretiden beskrives som Ω(n) + Θ(n² lg n) + O(n³). Hva stemmer om verste tilfelle W(n)?",a:[
["W(n) = Θ(n² lg n)",false,"Ω(n)-leddet kan være vilkårlig stort, så du har ingen øvre grense."],
["W(n) = O(n³)",false,"Ω(n)-leddet gir ingen øvre grense."],
["W(n) = Ω(n² lg n)",true,"Θ-leddet gir nedre grense n² lg n for alle input, også det verste."],
["W(n) = Θ(n)",false,"Θ(n² lg n)-leddet alene er større enn n."]]},
{id:"T02-o1",t:"T02",n:1,sp:"Et tekstprogram skal ha angrefunksjon: siste endring skal angres først, og nye endringer legges til i O(1). Hvilken datastruktur passer?",a:[
["Kø",false,"En kø gir eldste endring først."],
["Stakk",true,"LIFO: den siste endringen ligger øverst."],
["Hashtabell",false,"Hashtabellen har ingen rekkefølge."],
["Min-haug",false,"En haug gir O(lg n) og ordner etter nøkkel, ikke tid."]]},
{id:"T02-o2",t:"T02",n:1,sp:"Du har en peker til et element som skal slettes fra en lenket liste. Hva er verste tilfelle?",a:[
["O(1) for både enkelt- og dobbeltlenket",false,"I en enkeltlenket liste må du finne forgjengeren først."],
["O(n) for enkeltlenket, O(1) for dobbeltlenket",true,"Dobbeltlenket har x.prev, så pekerne kan oppdateres direkte."],
["O(1) for enkeltlenket, O(n) for dobbeltlenket",false,"Omvendt."],
["O(n) for begge",false,"Den dobbeltlenkede listen trenger ikke søke."]]},
{id:"T02-o3",t:"T02",n:2,sp:"Hvilken av disse er IKKE en hashfunksjon?",a:[
["h(k) = 0",false,"Den er gyldig (alle nøkler til plass 0), bare svært dårlig."],
["h(k) = k mod 17",false,"Divisjonsmetoden."],
["h(k) = ⌊m·(kA mod 1)⌋ med 0 &lt; A &lt; 1",false,"Multiplikasjonsmetoden."],
["h(k) = et tilfeldig tall mellom 0 og m − 1, trukket på nytt ved hvert kall",true,"Samme nøkkel må alltid gi samme plass, ellers finner du aldri elementet igjen."]]},
{id:"T02-o4",t:"T02",n:2,sp:"Matrisen [[1, 2, 3], [4, 5, 6]] lagres kolonnevis. Hvordan ser tabellen ut?",a:[
["⟨1, 2, 3, 4, 5, 6⟩",false,"Det er radvis."],
["⟨1, 4, 2, 5, 3, 6⟩",true,"Kolonne for kolonne: (1, 4), (2, 5), (3, 6)."],
["⟨3, 6, 2, 5, 1, 4⟩",false,"Kolonnene er tatt bakfra."],
["⟨4, 5, 6, 1, 2, 3⟩",false,"Radene er tatt bakfra."]]},
{id:"T03-o1",t:"T03",n:1,sp:"Hvor gjør Quicksort og Merge-Sort det egentlige sorteringsarbeidet?",a:[
["Quicksort før de rekursive kallene, Merge-Sort etter",true,"Partition deler før rekursjonen. Merge fletter etter."],
["Begge før",false,"Merge-Sort deler bare på midten før rekursjonen."],
["Begge etter",false,"Quicksort har ingen kombinasjonssteg."],
["Merge-Sort før, Quicksort etter",false,"Omvendt."]]},
{id:"T03-o2",t:"T03",n:2,sp:"Løs T(n) = 27T(n/3) + n³ + 5n.",a:[
["Θ(n³)",false,"log₃ 27 = 3, så f(n) er like stor som vannskillefunksjonen. Det er tilfelle 2."],
["Θ(n³ lg n)",true,"Tilfelle 2 med k = 0: Θ(n^(log₃ 27) · lg n)."],
["Θ(n⁴)",false,"Det ville krevd at a &gt; 81."],
["Θ(n^(log₃ 27) lg² n)",false,"lg² n kommer bare når f(n) har en lg-faktor (k = 1)."]]},
{id:"T03-o3",t:"T03",n:2,sp:"Løs T(n) = 2T(n/4) + Θ(√n · lg n).",a:[
["Θ(√n · lg n)",false,"f(n) er ikke polynomisk større enn n^(1/2), så det er ikke tilfelle 3."],
["Θ(√n · lg² n)",true,"log₄ 2 = 1/2, og f(n) = Θ(n^(1/2) lg¹ n). Tilfelle 2 med k = 1 gir lg² n."],
["Θ(√n)",false,"f(n) har en ekstra lg-faktor."],
["Θ(n lg n)",false,"Vannskillefunksjonen er √n, ikke n."]]},
{id:"T03-o4",t:"T03",n:3,sp:"Du vil vise T(n) = Ω(n³) med hypotesen T(n) ≥ cn³. Hvilket mellomresultat fullfører beviset?",a:[
["T(n) ≥ cn³ − 4n²",false,"Du får mindre enn cn³, så hypotesen er ikke bevist med samme c."],
["T(n) ≥ cn³ − 1",false,"Også mindre enn cn³."],
["T(n) ≥ cn³ + 2n",true,"cn³ + 2n ≥ cn³, så den samme konstanten holder."],
["T(n) ≥ (c − 1)n³",false,"Konstanten må være den samme, ikke en mindre."]]},
{id:"T03-o5",t:"T03",n:3,sp:"Hva er høyden på rekursjonstreet til T(n) = 2T(⌊√n⌋) + n?",a:[
["Θ(lg n)",false,"Rotutdragning krymper n mye raskere enn halvering."],
["Θ(lg lg n)",true,"lg n halveres på hvert nivå, så det tar Θ(lg lg n) nivåer å komme ned til konstant størrelse."],
["Θ(√n)",false,"Det er antall noder, ikke høyden."],
["Θ(1)",false,"Høyden vokser, men svært sakte."]]},
{id:"T03-o6",t:"T03",n:2,sp:"Hva stemmer om bokas Quicksort på en tabell som er sortert synkende?",a:[
["Θ(n lg n), siden bare stigende input er verst",false,"Synkende input gir også maksimalt skjeve oppdelinger."],
["Θ(n²)",true,"Pivoten A[r] er minst, så Partition gir delproblemer med 0 og n − 1 elementer hver gang."],
["Θ(n)",false,"Partition alene tar Θ(n) per nivå, og det blir n nivåer."],
["Den terminerer ikke",false,"Pivoten fjernes alltid, så delproblemene krymper."]]},
{id:"T04-o1",t:"T04",n:2,sp:"Du skal finne ut hvordan 12 personer sitter rundt et bord, og hvert spørsmål har 3 svaralternativer. Hvor mange spørsmål trengs i verste tilfelle?",a:[
["Minst 12",false,"For lavt. Det finnes 12! plasseringer."],
["Minst 19",true,"log₃(12!) ≈ 18,2, så du trenger minst 19 spørsmål."],
["Høyst 11",false,"Dette er ikke en øvre grense du kan garantere."],
["Minst 29",false,"Det er omtrent lg(12!), altså med to alternativer per spørsmål."]]},
{id:"T04-o2",t:"T04",n:1,sp:"Du skal sortere 1 000 000 terningkast (verdier 1–6). Hva er mest effektivt?",a:[
["Merge-Sort",false,"Θ(n lg n), unødvendig tregt."],
["Counting-Sort",true,"k = 6, så Θ(n + k) = Θ(n)."],
["Insertion-Sort",false,"Θ(n²) i snitt."],
["Bucket-Sort",false,"Verdiene er ikke uniformt fordelt på et intervall, og mange er like."]]},
{id:"T04-o3",t:"T04",n:2,sp:"Bucket-Sort med Insertion-Sort brukes med et fast antall bøtter, 512, uansett n. Hva blir gjennomsnittlig kjøretid?",a:[
["O(n)",false,"Det krever Θ(n) bøtter."],
["O(n lg n)",false,"Insertion-Sort i bøttene gir kvadratisk tid."],
["O(n²)",true,"Hver bøtte får omtrent n/512 elementer, og Insertion-Sort på dem tar Θ((n/512)²)."],
["O(n/512)",false,"Du må uansett se på alle n elementene."]]},
{id:"T04-o4",t:"T04",n:2,sp:"Hvilken kombinasjon er IKKE stabil?",a:[
["Counting-Sort",false,"Stabil, fordi den går baklengs gjennom A."],
["Radix-Sort med Insertion-Sort",false,"Insertion-Sort er stabil, så Radix blir stabil."],
["Bucket-Sort med Quicksort",true,"Quicksort er ikke stabil, så like elementer kan bytte plass i en bøtte."],
["Merge-Sort",false,"Merge tar fra venstre del ved likhet."]]},
{id:"T04-o5",t:"T04",n:2,sp:"Heltallene ligger i 0..k, og du har Radix-Sort med Counting-Sort som delsortering. Når bør du velge den framfor Counting-Sort alene?",a:[
["Når n ≫ k",false,"Da er Counting-Sort alene allerede Θ(n)."],
["Når k ≫ n",true,"Counting-Sort tar Θ(k). Radix deler tallene i sifre med et lite verdiområde."],
["Alltid",false,"Med lite k er Counting-Sort enklest og like rask."],
["Aldri",false,"Radix er bedre når k er stor."]]},
{id:"T05-o1",t:"T05",n:1,sp:"I en binærhaug (indekser fra 1) har en node indeks 13. Hva er indeksen til forelderen og barna?",a:[
["Forelder 6, barn 26 og 27",true,"Parent = ⌊13/2⌋ = 6, Left = 26, Right = 27."],
["Forelder 7, barn 26 og 27",false,"⌊13/2⌋ = 6."],
["Forelder 6, barn 14 og 15",false,"Barna er 2i og 2i + 1."],
["Forelder 6, barn 25 og 26",false,"Med indekser fra 1 er barna 2i og 2i + 1."]]},
{id:"T05-o2",t:"T05",n:2,sp:"Er en stigende sortert tabell en binærhaug?",a:[
["Ja, alltid en min-haug",true,"For hver i er A[⌊i/2⌋] ≤ A[i], fordi ⌊i/2⌋ &lt; i."],
["Ja, alltid en max-haug",false,"Det gjelder synkende sortert."],
["Nei, aldri",false,"Den oppfyller min-haug-egenskapen."],
["Bare hvis n er en toerpotens",false,"Egenskapen holder for alle n."]]},
{id:"T05-o3",t:"T05",n:2,sp:"Du sorterer ved å sette alt inn i et BST og så kjøre Inorder-Tree-Walk. Hva er riktig?",a:[
["Θ(n lg n) i alle tilfeller",false,"Sortert input gir en «pinne» og Θ(n²)."],
["Beste og snitt Θ(n lg n), verste Θ(n²)",true,"Innsetting koster dybden. Balansert tre gir n lg n, pinne gir n²."],
["Beste Θ(n), verste Θ(n²)",false,"Selv et perfekt balansert tre krever Θ(n lg n) for innsettingene."],
["Θ(n²) i alle tilfeller",false,"Et balansert tre gir n lg n."]]},
{id:"T05-o4",t:"T05",n:3,sp:"Hva er den minste mulige høyden til et rotfast tre med n noder der hver node kan ha opptil 1000 barn?",a:[
["Θ(1)",false,"Antall noder på dybde d er høyst 1000^d, så høyden må vokse med n."],
["Θ(lg n)",true,"Høyden er minst log₁₀₀₀ n, og det er Θ(lg n). Grunntallet er bare en konstant."],
["Θ(lg lg n)",false,"Det krever at forgreningen vokser med n."],
["Θ(n)",false,"Det er den største høyden, ikke den minste."]]},
{id:"T05-o5",t:"T05",n:3,sp:"Hvilket utsagn gjelder for alle binærtrær?",a:[
["Antall blader er én mer enn antall noder med to barn",true,"Bevis med induksjon: et nytt blad under en node med ett barn endrer begge tall likt, under et blad endrer ingen av dem."],
["Flere blader enn interne noder gir høyde Θ(lg n)",false,"En lang sti med ett ekstra blad på hver node gir mange blader og lineær høyde."],
["O(1) blader gir alltid høyde Θ(1)",false,"Få blader betyr tvert imot høy høyde, Θ(n)."],
["Et fullt binærtre har ⌊n/2⌋ blader",false,"Et komplett binærtre har ⌈n/2⌉ blader."]]},
{id:"T06-o1",t:"T06",n:1,sp:"Hva fordeler memoisering (top-down) med seg framfor iterasjon (bottom-up)?",a:[
["Alltid bedre asymptotisk kjøretid",false,"Begge løser hvert delproblem én gang."],
["Den kan løse færre delinstanser",true,"Bare delinstansene som faktisk trengs, blir løst."],
["Mindre ekstraarbeid per delinstans",false,"Det er fordelen med bottom-up: ingen rekursjon eller oppslag."],
["Den virker uten optimal delstruktur",false,"Begge krever optimal delstruktur."]]},
{id:"T06-o2",t:"T06",n:2,sp:"Stavkapping med priser p = ⟨1, 5, 8, 9, 10, 17, 17⟩ for lengde 1–7. Hver kapp koster 2. Hva er største inntekt for n = 7?",a:[
["18",false,"Det er svaret uten kostnad (for eksempel 1 + 6 eller 2 + 2 + 3)."],
["17",true,"Uten kapp får du 17. 1 + 6 gir 18 − 2 = 16, og 2 + 2 + 3 gir 18 − 4 = 14."],
["16",false,"Det er 1 + 6 med én kapp, men det er bedre å ikke kappe."],
["15",false,"For eksempel 3 + 4 med én kapp, ikke best."]]},
{id:"T06-o3",t:"T06",n:1,sp:"Hvorfor gir ikke memoisering raskere Quicksort?",a:[
["Quicksort er ikke stabil",false,"Stabilitet har ingenting med memoisering å gjøre."],
["Delinstansene overlapper ikke",true,"Hver deltabell sorteres bare én gang, så det er ingenting å gjenbruke."],
["Quicksort mangler optimal delstruktur",false,"Sorterte deltabeller gir en sortert helhet."],
["Quicksort sorterer på stedet",false,"Det hindrer ikke memoisering i seg selv."]]},
{id:"T06-o4",t:"T06",n:2,sp:"Du skal finne den lengste ruta fra A til B uten å bruke samme strekning to ganger, og alle veier er enveiskjørte uten mulighet til å komme tilbake til et sted (DAG). Gir DP med delinstansen «lengste vei fra X til Y» mening?",a:[
["Ja",true,"I en DAG kan delstiene ikke krysse hverandre på ulovlig vis, så optimal delstruktur holder og delinstansene overlapper."],
["Nei, ingen optimal delstruktur",false,"Det gjelder generelle grafer, ikke DAG-er."],
["Nei, ingen overlappende delinstanser",false,"Mange stier deler endenoder."],
["Nei, problemet er NP-hardt",false,"Lengste vei er NP-hardt generelt, men lineært i en DAG."]]},
{id:"T06-o5",t:"T06",n:2,sp:"I et 4 × 5-rutenett går du fra (1, 1) til (4, 5) bare nedover eller til høyre. Hvor mange stier finnes uten sperrede ruter?",a:[
["20",false,"Det er antall ruter."],
["35",true,"Du tar 3 skritt ned og 4 til høyre i en eller annen rekkefølge: C(7, 3) = 35."],
["12",false,"For lite."],
["70",false,"Det er C(8, 4), som gjelder et 5 × 5-rutenett."]]},
{id:"T07-o1",t:"T07",n:1,sp:"Hva betyr grådig valg-egenskapen?",a:[
["At det alltid er optimalt å ta største eller minste element",false,"Hva som er grådig avhenger av problemet."],
["At det finnes en optimal løsning der første valg er det grådige",true,"Det er det som må bevises, gjerne med et byttebevis."],
["At problemet er et optimeringsproblem",false,"Mange optimeringsproblemer mangler egenskapen."],
["At problemet ikke kan løses med DP",false,"Grådige problemer kan ofte også løses med DP, bare tregere."]]},
{id:"T07-o2",t:"T07",n:2,sp:"Aktiviteter (start, slutt): a₁(1, 4), a₂(3, 5), a₃(0, 6), a₄(5, 7), a₅(3, 9), a₆(5, 9), a₇(6, 10), a₈(8, 11), a₉(8, 12), a₁₀(2, 14). Hvilken aktivitet velger den grådige algoritmen som nummer to?",a:[
["a₂",false,"a₂ starter før a₁ slutter."],
["a₄",true,"a₁ slutter først (4). Første aktivitet som starter ved 4 eller senere og slutter tidligst, er a₄ (5, 7)."],
["a₆",false,"a₆ slutter ved 9, senere enn a₄."],
["a₈",false,"a₈ blir den tredje."]]},
{id:"T07-o3",t:"T07",n:2,sp:"Myntsystemet er {1, 15, 30, 45, 50, 60, 100}. Gir det grådige valget (største mynt som passer) alltid færrest mynter?",a:[
["Ja",false,"Se på beløpet 65."],
["Nei",true,"65: grådig gir 60 + 1 + 1 + 1 + 1 + 1 (6 mynter), men 50 + 15 gir 2."]]},
{id:"T07-o4",t:"T07",n:2,sp:"Frekvenser A = 40, B = 10, C = 25, D = 5, E = 20. Hvor mange bit blir den Huffman-kodede teksten?",a:[
["200",false,"Det er 2 bit per tegn, men koden er ikke fast lengde."],
["210",true,"Lengdene blir A 1, C 2, E 3, B 4, D 4: 40 + 50 + 60 + 40 + 20 = 210."],
["300",false,"Det er 3 bit per tegn, fast lengde."],
["185",false,"Ingen prefikskode klarer så lite her."]]},
{id:"T07-o5",t:"T07",n:2,sp:"Hvilket utsagn om Huffman stemmer alltid?",a:[
["To tegn med samme frekvens får like lange koder",false,"Likheter brytes vilkårlig, og de kan havne på ulike dybder."],
["Et tegn får aldri lengre kode enn et tegn med strengt lavere frekvens",true,"Ellers kunne du byttet dem og fått lavere kostnad."],
["Huffman-treet har alltid høyde Θ(lg n)",false,"Frekvenser som 1, 2, 4, 8, … gir en «pinne» med høyde n − 1."],
["Alle tegn får kode med lengde minst 2",false,"Et tegn med høyere frekvens enn alle andre til sammen får lengde 1."]]},
{id:"T08-o1",t:"T08",n:1,sp:"Hva skjer om du bytter køen i BFS med en stakk?",a:[
["Du får en topologisk sortering",false,"Det krever ferdigtider."],
["Du får et dybde-først-søk av nodene som kan nås fra startnoden",true,"LIFO gjør at du går dypt før bredt. Bare nodene som kan nås fra s, blir besøkt."],
["Du får fortsatt BFS",false,"Rekkefølgen endres."],
["Du får et dybde-først-søk av alle nodene i grafen",false,"BFS starter fra én node og når ikke de andre komponentene."]]},
{id:"T08-o2",t:"T08",n:2,sp:"I et hierarki har alle unntatt toppsjefen én sjef. Du vil kunne svare i O(1) på om A er underordnet B, etter O(n) forarbeid. Hva bruker du?",a:[
["BFS fra toppsjefen og sammenlign avstandene",false,"Lik eller større dybde sier ikke om A ligger under B."],
["DFS fra toppsjefen, lagre d og f, og sjekk B.d &lt; A.d og A.f &lt; B.f",true,"Parentesteoremet: A er etterkommer av B hvis og bare hvis intervallet til A ligger inni intervallet til B."],
["Topologisk sortering og sammenlign posisjonene",false,"Kommer B før A, betyr ikke det at A er under B."],
["Floyd-Warshall",false,"Θ(n³) forarbeid er for mye."]]},
{id:"T08-o3",t:"T08",n:2,sp:"En rettet graf har n &gt; 1 noder og n SCC-er. Hva kan skje med antallet når du legger til én kant?",a:[
["Det endrer seg aldri",false,"En kant kan lukke en sykel."],
["Det kan minke med opptil n − 1",true,"Grafen er en DAG. Lukker kanten en sykel gjennom alle nodene (for eksempel en Hamilton-sti), blir alt én SCC."],
["Det kan øke med 1",false,"Nye kanter kan bare slå sammen komponenter."],
["Det minker alltid med nøyaktig 1",false,"Det kan bli flere eller ingen sammenslåinger."]]},
{id:"T08-o4",t:"T08",n:1,sp:"Du vil finne færrest mulig trekk for å løse et skyvepuslespill. Hvilken algoritme bruker du på tilstandsgrafen?",a:[
["DFS",false,"DFS finner en vei, ikke nødvendigvis den korteste."],
["BFS",true,"Alle trekk koster like mye, så BFS gir færrest trekk."],
["Topologisk sortering",false,"Tilstandsgrafen har sykler."],
["Prim",false,"Spenntre er ikke spørsmålet."]]},
{id:"T09-o1",t:"T09",n:1,sp:"Hva stemmer om rang i disjunkt-mengde-skoger?",a:[
["Rangen er nøyaktig høyden til noden",false,"Stikomprimering kan senke høyden uten å endre rangen."],
["Rangen er en øvre grense for høyden",true,"Rangen oppdateres ikke ved stikomprimering."],
["Find-Set gir feil representant uten stikomprimering",false,"Stikomprimering gjør det bare raskere."],
["Etter Find-Set(x) har alle noder i treet samme forelder",false,"Bare nodene på stien fra x til roten flyttes."]]},
{id:"T09-o2",t:"T09",n:2,sp:"En sammenhengende graf med |E| ≥ |V| har én kant som er strengt tyngre enn alle andre. Er den med i et MST?",a:[
["Aldri",false,"Er kanten en bro, må den være med."],
["Alltid",false,"Ligger den på en sykel, er den aldri med."],
["I noen tilfeller",true,"Den er med hvis og bare hvis den er en bro (eneste forbindelse mellom to deler)."]]},
{id:"T09-o3",t:"T09",n:2,sp:"Kruskal kjøres med kantene sortert synkende i stedet for stigende. Hva får du?",a:[
["Fortsatt et minimalt spenntre",false,"De tyngste kantene velges først."],
["Et maksimalt spenntre",true,"Samme argument som for MST, med motsatt ordning."],
["Ikke nødvendigvis et spenntre",false,"Sykelsjekken sikrer fortsatt et spenntre."]]},
{id:"T09-o4",t:"T09",n:3,sp:"Du deler nodene i to vilkårlige halvdeler, finner MST i hver halvdel rekursivt og kobler dem med den letteste kanten mellom dem. Gir det alltid et MST?",a:[
["Ja, fordi MST har optimal delstruktur",false,"Optimal delstruktur gjelder deltrær av et MST, ikke vilkårlige oppdelinger."],
["Nei",true,"Et MST kan trenge flere kanter mellom halvdelene. Oppdelingen kan tvinge fram dyre kanter inni hver del."]]},
{id:"T10-o1",t:"T10",n:1,sp:"u.d = 4, v.d = 9 og w(u, v) = 3. Hva skjer i Relax(u, v)?",a:[
["v.d = 7 og v.π = u",true,"4 + 3 &lt; 9, så v oppdateres."],
["u.d = 6",false,"Relax endrer aldri u."],
["Ingenting",false,"4 + 3 = 7 &lt; 9."],
["v.d = 12",false,"Relax senker bare d-verdier."]]},
{id:"T10-o2",t:"T10",n:2,sp:"Hvilken verdi kan v.d IKKE få etter Bellman-Ford, DAG-SP eller Dijkstra i pensum?",a:[
["0",false,"For eksempel s selv."],
["−3",false,"Negative kanter kan gi negative avstander."],
["∞",false,"Noder som ikke kan nås."],
["−∞",true,"Algoritmene setter aldri −∞. Bellman-Ford returnerer FALSE ved negativ sykel."]]},
{id:"T10-o3",t:"T10",n:2,sp:"Når har DAG-SP bedre asymptotisk kjøretid enn Dijkstra med Fibonacci-haug?",a:[
["Alltid",false,"Når E = Ω(V lg V), er begge Θ(V + E)."],
["Når E = o(V lg V)",true,"DAG-SP er Θ(V + E), mens Dijkstra er O(V lg V + E). Forskjellen viser seg bare når E er liten."],
["Aldri",false,"For glisne grafer er DAG-SP bedre."],
["Når grafen har negative sykler",false,"En DAG har ingen sykler."]]},
{id:"T10-o4",t:"T10",n:2,sp:"Bellman-Ford stopper når en hel runde ikke endrer noe. Hva er beste og verste tilfelle?",a:[
["Θ(E) og Θ(VE)",true,"Er avstandene riktige etter første runde, stopper den etter to runder. Verste tilfelle krever fortsatt V − 1 runder."],
["Θ(V) og Θ(VE)",false,"Én runde går gjennom alle E kanter."],
["Θ(VE) og Θ(VE)",false,"Tidlig stopp forbedrer beste tilfelle."],
["Θ(E) og Θ(E)",false,"Verste tilfelle krever mange runder."]]},
{id:"T11-o1",t:"T11",n:1,sp:"Hva betyr π_ij = nil i forgjengermatrisen?",a:[
["Det finnes ingen sti fra j til i",false,"Retningen er fra i til j."],
["i = j, eller det finnes ingen sti fra i til j",true,"π_ij er forgjengeren til j på en korteste sti fra i."],
["Korteste vei fra i til j har bare én kant",false,"Da er π_ij = i."],
["Det finnes en negativ sykel",false,"Det vises på diagonalen i D."]]},
{id:"T11-o2",t:"T11",n:2,sp:"Etter Floyd-Warshall: kan diagonalen i D inneholde (1) positive tall, (2) negative tall?",a:[
["Bare (1)",false,"d_ii starter på 0 og kan bare synke."],
["Bare (2)",true,"Negative verdier betyr en negativ sykel. Positive verdier er umulige, fordi d_ii starter på 0 og bare synker."],
["Begge",false,"Positive verdier er umulige."],
["Ingen",false,"En negativ sykel gir negativ diagonal."]]},
{id:"T11-o3",t:"T11",n:1,sp:"Hvor mye plass trenger Floyd-Warshall når du gjenbruker én matrise?",a:[
["Θ(V³)",false,"Det er med én matrise per k."],
["Θ(V²)",true,"Én V × V-matrise holder, fordi rad og kolonne k ikke endres i runde k."],
["Θ(V + E)",false,"Svaret er alle V² avstander."],
["Θ(E)",false,"Svaret er alle V² avstander."]]},
{id:"T12-o1",t:"T12",n:1,sp:"Kanten (u, v) er merket 4/9. Hva er c_f(u, v) og c_f(v, u)?",a:[
["5 og 4",true,"c_f(u, v) = 9 − 4 = 5 og c_f(v, u) = f(u, v) = 4."],
["4 og 5",false,"Omvendt."],
["9 og 4",false,"Restkapasiteten forover er c − f."],
["5 og 0",false,"Bakoverkanten har restkapasitet lik flyten."]]},
{id:"T12-o2",t:"T12",n:2,sp:"Alle kanter i en rettet graf har kapasitet 1. Hva er maks flyt fra u til v?",a:[
["Lengden på korteste vei fra u til v",false,"Flyt teller stier, ikke lengde."],
["Største antall stier fra u til v som ikke deler kanter",true,"Hver flytenhet går langs en egen sti, og kapasitet 1 hindrer at to stier bruker samme kant."],
["Antall stier fra u til v",false,"Stier som deler kanter, telles ikke."],
["Antall kanter ut av u",false,"Det er bare en øvre grense."]]},
{id:"T12-o3",t:"T12",n:2,sp:"Hvorfor regnes O(E|f*|) for Ford-Fulkerson som eksponentiell?",a:[
["Fordi BFS er eksponentiell",false,"BFS er lineær."],
["Fordi |f*| kan lagres med O(lg |f*|) bits, så |f*| er eksponentiell i inputstørrelsen",true,"Kjøretiden er pseudopolynomisk, som for ryggsekk."],
["Fordi den alltid finner korteste forøkende sti",false,"Det gjør Edmonds-Karp, som er polynomisk."],
["Fordi antall snitt er eksponentielt",false,"Algoritmen ser ikke på alle snitt."]]},
{id:"T13-o1",t:"T13",n:1,sp:"Hvilket utsagn er bevist?",a:[
["P = NP",false,"Uavklart."],
["NP ⊆ co-NP",false,"Uavklart."],
["NP-hard ⊆ NP",false,"Usant: stoppeproblemet er NP-hardt, men ikke i NP."],
["P ⊆ NP ∩ co-NP",true,"P er lukket under komplement og P ⊆ NP."]]},
{id:"T13-o2",t:"T13",n:2,sp:"Hvilket problem vet vi er i P?",a:[
["Om en boolsk 2-CNF-formel kan oppfylles",true,"2-SAT løses i lineær tid via SCC i implikasjonsgrafen."],
["Om en boolsk 3-CNF-formel kan oppfylles",false,"3-CNF-SAT er NP-komplett."],
["Om en graf har en sti med lengde ≥ k",false,"Lengste sti er NP-komplett."],
["Om en graf har en Hamilton-sykel",false,"HAM-CYCLE er NP-komplett."]]},
{id:"T13-o3",t:"T13",n:2,sp:"Problemet «finn den største klikken i en graf». Hvilken klasse hører det til?",a:[
["NP-komplett",false,"NPC gjelder beslutningsproblemer. Dette er et optimeringsproblem."],
["NP-hardt, men ikke i NP",true,"Beslutningsversjonen CLIQUE reduseres til det, så det er NP-hardt. Men det er ikke et beslutningsproblem og kan derfor ikke være i NP."],
["P",false,"Da ville CLIQUE vært i P, og P = NP."],
["co-NP",false,"co-NP består av beslutningsproblemer."]]},
{id:"T13-o4",t:"T13",n:3,sp:"Hvilken reduksjon vet vi finnes i polynomisk tid?",a:[
["TSP ≤ₚ HAM-CYCLE",true,"Begge er NP-komplette, og alle NPC-problemer kan reduseres til hverandre."],
["Stoppeproblemet ≤ₚ SAT",false,"Stoppeproblemet er ikke engang avgjørbart, så det kan ikke reduseres til et problem i NP."],
["HAM-CYCLE ≤ₚ 2-CNF-SAT",false,"Det ville gitt P = NP."],
["3-CNF-SAT ≤ₚ sortering",false,"Det ville gitt P = NP."]]},
{id:"T13-o5",t:"T13",n:2,sp:"Hva betyr det at 0-1-ryggsekk løses i O(nW)?",a:[
["At problemet er i P",false,"W kan være eksponentiell i inputstørrelsen."],
["At kjøretiden er O(n · 2^w) når W lagres med w bits",true,"Pseudopolynomisk: polynomisk i verdien W, eksponentiell i antall bits."],
["At DP aldri er raskere enn 2ⁿ",false,"For små W er DP mye raskere."],
["At W kan være uendelig",false,"W er et endelig heltall."]]},
{id:"T13-o6",t:"T13",n:2,sp:"A er i NP og B er NP-hard. Hva har du vist hvis du finner en polynomisk reduksjon fra B til A?",a:[
["At A er NP-komplett",true,"A er i NP, og B ≤ₚ A gjør A NP-hard (Lemma 34.8)."],
["At P = NP",false,"Det krever en polynomisk algoritme for et NPC-problem."],
["At B er i NP",false,"Reduksjonen sier ingenting om B."],
["Ingenting",false,"Det er nettopp slik NPC vises."]]}
];
Q.forEach(q => QUIZ.push(q));
})();
