// Spørsmålsbank. a: [tekst, riktig?, forklaring]. Alle forklaringer er skrevet for denne siden.
// n: nivå (1 grunnleggende, 2 middels, 3 eksamensnivå)
window.QUIZ = [
// ---------- T01 Asymptotikk ----------
{id:"T01-1",t:"T01",n:1,sp:"Du vet at f(n) = O(n³), f(n) = Ω(n³) og f(n) = Θ(n³). Hvilket utsagn sier mest?",a:[
["f(n) = O(n³)",false,"Bare en øvre grense. Den følger av Θ, men sier mindre."],
["f(n) = Ω(n³)",false,"Bare en nedre grense. Den følger av Θ, men sier mindre."],
["f(n) = Θ(n³)",true,"Θ gir både øvre og nedre grense og impliserer de to andre."]]},
{id:"T01-2",t:"T01",n:1,sp:"Er 2ⁿ⁺¹ = O(2ⁿ)?",a:[
["Ja",true,"2ⁿ⁺¹ = 2·2ⁿ, og en konstant faktor forsvinner i O."],
["Nei",false,"Eksponenten øker bare med 1, så forholdet 2ⁿ⁺¹/2ⁿ = 2 er konstant."]]},
{id:"T01-3",t:"T01",n:1,sp:"Er 4ⁿ = O(2ⁿ)?",a:[
["Ja",false,"4ⁿ/2ⁿ = 2ⁿ vokser ubegrenset, så ingen konstant c gir 4ⁿ ≤ c·2ⁿ."],
["Nei",true,"4ⁿ = (2ⁿ)², og forholdet 2ⁿ → ∞."]]},
{id:"T01-4",t:"T01",n:2,sp:"Hva er den beste beskrivelsen av kjøretiden til Insertion-Sort over alle input?",a:[
["Θ(n²)",false,"Beste tilfelle (sortert input) er Θ(n), så Θ(n²) holder ikke for alle input."],
["O(n²) og Ω(n)",true,"Verste tilfelle gir øvre grense n², beste tilfelle gir nedre grense n."],
["Θ(n lg n)",false,"Det er Merge-Sort. Insertion-Sort flytter elementer én og én plass."],
["O(n) og Ω(n²)",false,"Grensene er byttet om. Det er umulig å ha en nedre grense over den øvre."]]},
{id:"T01-5",t:"T01",n:2,sp:"Hva er kjøretiden?<pre>for i = 1 to n\n    j = 1\n    while j &lt; n\n        j = 2·j</pre>",a:[
["Θ(n)",false,"Den indre løkka gjør mer enn konstant arbeid: den kjører omtrent lg n ganger."],
["Θ(n lg n)",true,"n ytre runder, hver med ⌈lg n⌉ doblinger."],
["Θ(n²)",false,"Det hadde vært riktig om j økte med 1, men j dobles."],
["Θ(lg n)",false,"Den ytre løkka kjører n ganger uansett."]]},
{id:"T01-6",t:"T01",n:3,sp:"f(n) = Θ(n²) og g(n) = O(n³). Hva er det sterkeste du kan si om f(n) + g(n)?",a:[
["Θ(n³)",false,"g kan være så liten som 0, så n³ er ikke en nedre grense."],
["Ω(n²) og O(n³)",true,"f gir nedre grense n² (g ≥ 0). Øvre grense er max(n², n³) = n³."],
["Θ(n²)",false,"g kan være opptil n³, så n² er ikke en øvre grense."],
["O(n²)",false,"g kan være n³."]]},
{id:"T01-7",t:"T01",n:2,sp:"Hvilket utsagn om notasjon og tilfeller stemmer?",a:[
["O brukes for verste tilfelle og Ω for beste tilfelle",false,"Vanlig misforståelse. Notasjonen beskriver en funksjon, uansett hvilket tilfelle funksjonen er for."],
["Verste tilfelle for Insertion-Sort er Ω(n²)",true,"Verste tilfelle er Θ(n²), og dermed også Ω(n²). Det er en helt gyldig påstand."],
["Θ kan bare brukes om gjennomsnittstilfellet",false,"Θ kan brukes om alle tilfeller, for eksempel er beste tilfelle for Insertion-Sort Θ(n)."]]},

// ---------- T03 Splitt og hersk / rekurrenser ----------
{id:"T03-1",t:"T03",n:1,sp:"Løs T(n) = 2T(n/2) + n.",a:[
["Θ(n)",false,"n^(log₂2) = n og f = Θ(n) er tilfelle 2, som gir en ekstra lg-faktor."],
["Θ(n lg n)",true,"Tilfelle 2 med k = 0: Θ(n lg n). Det er Merge-Sort."],
["Θ(n²)",false,"Det ville vært 4T(n/2) + n."]]},
{id:"T03-2",t:"T03",n:2,sp:"Løs T(n) = 3T(n/2) + n.",a:[
["Θ(n lg n)",false,"Med a = 3 er vannskillet n^(lg 3) ≈ n^1,585, som er større enn f = n."],
["Θ(n^(lg 3))",true,"Tilfelle 1: f(n) = n = O(n^(lg 3 − ε)), så bladene dominerer."],
["Θ(n²)",false,"lg 3 ≈ 1,585 < 2."],
["Θ(n^1,5)",false,"lg 3 ≈ 1,585, ikke 1,5."]]},
{id:"T03-3",t:"T03",n:3,sp:"Løs T(n) = 4T(n/2) + n² lg n.",a:[
["Θ(n² lg n)",false,"Tilfelle 2 med k = 1 gir lgᵏ⁺¹ = lg². Den ekstra faktoren er lett å glemme."],
["Θ(n² lg² n)",true,"n^(log₂4) = n², f = Θ(n² lg¹ n), altså k = 1 og svaret n² lg² n."],
["Θ(n³)",false,"f er bare n² lg n, langt under n³."]]},
{id:"T03-4",t:"T03",n:2,sp:"Løs T(n) = T(n−1) + 2n − 1 med T(0) = 0 eksakt.",a:[
["T(n) = n²",true,"Summen 1 + 3 + 5 + … + (2n−1) av de n første oddetallene er n²."],
["T(n) = 2n²",false,"Prøv n = 1: T(1) = 0 + 1 = 1, ikke 2."],
["T(n) = n(n+1)",false,"Prøv n = 1: gir 2, men T(1) = 1."]]},
{id:"T03-5",t:"T03",n:3,sp:"Løs T(n) = T(n/5) + T(4n/5) + n.",a:[
["Θ(n)",false,"Hvert fulle nivå i rekursjonstreet koster n, og det er mer enn konstant mange nivåer."],
["Θ(n lg n)",true,"Nivåsummen er n, og dybden er mellom log₅ n og log_{5/4} n, begge Θ(lg n)."],
["Θ(n²)",false,"Delproblemene summerer til n på hvert nivå, så kostnaden vokser ikke per nivå."]]},
{id:"T03-6",t:"T03",n:2,sp:"Quicksort (Lomuto-partisjon) på n like elementer. Kjøretid, og hjelper randomisering?",a:[
["Θ(n lg n), og randomisering er unødvendig",false,"Alle elementer er ≤ pivot, så partisjonen blir maksimalt skjev."],
["Θ(n²), og randomisering hjelper ikke",true,"Hver partisjon gir delproblemer på n−1 og 0. Alle pivoter er like, så tilfeldig valg endrer ingenting."],
["Θ(n²), men randomisering gir forventet Θ(n lg n)",false,"Randomisering hjelper mot uheldig rekkefølge, ikke mot like nøkler."]]},
{id:"T03-7",t:"T03",n:2,sp:"Hvorfor gir memoisering ingen gevinst for Merge-Sort?",a:[
["Fordi Merge-Sort allerede er lineær",false,"Merge-Sort er Θ(n lg n)."],
["Fordi delproblemene ikke overlapper",true,"Hvert delintervall sorteres bare én gang, så ingenting kan gjenbrukes."],
["Fordi Merge-Sort ikke er rekursiv",false,"Den er rekursiv. Det er overlapp som mangler."]]},
{id:"T03-8",t:"T03",n:2,sp:"Løs T(n) = 2T(n/4) + √n · lg² n.",a:[
["Θ(√n lg² n)",false,"Tilfelle 2 legger til én lg-faktor: k = 2 gir lg³."],
["Θ(√n lg³ n)",true,"n^(log₄2) = √n og f = Θ(√n lg² n). Tilfelle 2 med k = 2."],
["Θ(√n)",false,"f er større enn √n med en lg²-faktor, så det er ikke tilfelle 1."]]},

// ---------- T04 Lineær sortering ----------
{id:"T04-1",t:"T04",n:1,sp:"Hva er k i Counting-Sort?",a:[
["Antall elementer",false,"Det er n."],
["Største mulige nøkkelverdi (verdiene er i 0..k)",true,"Hjelpetabellen C har indekser 0..k, så kjøretiden blir Θ(n + k)."],
["Antall siffer",false,"Det er d i Radix-Sort."]]},
{id:"T04-2",t:"T04",n:2,sp:"Den siste løkka i Counting-Sort endres fra «for j = n downto 1» til «for j = 1 to n». Hva skjer?",a:[
["Den sorterer ikke lenger",false,"Elementene havner fortsatt på riktige posisjoner etter verdi."],
["Den blir ustabil",true,"Like nøkler plasseres nå i omvendt rekkefølge."],
["Ingenting",false,"Stabiliteten forsvinner, og Radix-Sort er avhengig av den."]]},
{id:"T04-3",t:"T04",n:2,sp:"Hvorfor er sammenligningsbasert sortering Ω(n lg n) i verste tilfelle?",a:[
["Fordi Merge-Sort er Θ(n lg n)",false,"At én algoritme har en kjøretid, sier ingenting om nedre grense for alle."],
["Beslutningstreet har minst n! løv, så høyden er ≥ lg(n!) = Θ(n lg n)",true,"Hver permutasjon må være et eget løv, og et binærtre med L løv har høyde ≥ lg L."],
["Fordi hvert element må sammenlignes med alle andre",false,"Det ville gitt Ω(n²), som ikke stemmer (Merge-Sort er raskere)."]]},
{id:"T04-4",t:"T04",n:1,sp:"Hvilken antakelse gjør Bucket-Sort vanligvis om input?",a:[
["Heltall i 0..k",false,"Det er Counting-Sort."],
["Uavhengige verdier, uniformt fordelt i [0, 1)",true,"Da havner forventet konstant mange i hver bøtte, og gjennomsnittstiden blir Θ(n)."],
["Input er nesten sortert",false,"Det er der Insertion-Sort er rask."]]},
{id:"T04-5",t:"T04",n:2,sp:"Hva er forventet og verste kjøretid for Randomized-Select?",a:[
["Forventet Θ(n), verste Θ(n²)",true,"Den rekurserer bare på én side. Uheldige pivoter gir likevel n + (n−1) + …"],
["Forventet Θ(n lg n), verste Θ(n²)",false,"Det er Randomized-Quicksort, som rekurserer på begge sider."],
["Θ(n) i verste tilfelle",false,"Det er Select (median av medianer), ikke den randomiserte."]]},
{id:"T04-6",t:"T04",n:3,sp:"Radix-Sort på ⟨110, 011, 100, 001⟩. Hvordan ser tabellen ut etter <i>andre</i> runde?",a:[
["⟨100, 001, 110, 011⟩",true,"Runde 1 (siste siffer): ⟨110, 100, 011, 001⟩. Runde 2 (midterste), stabilt: 0-ere 100, 001, så 1-ere 110, 011."],
["⟨001, 100, 011, 110⟩",false,"Rett midtsiffer, men stabiliteten fra runde 1 er brutt."],
["⟨001, 011, 100, 110⟩",false,"Det er ferdig sortert, etter tredje runde."]]},
{id:"T04-7",t:"T04",n:3,sp:"En sammenligningsbasert sortering består av en forbehandling «Init» fulgt av «Main», som bruker O(n) tid. Til sammen sorterer de vilkårlig input. Hva må Init koste i verste fall?",a:[
["Ω(n lg n)",true,"Hele sorteringen må bruke Ω(n lg n) sammenligninger i verste fall. Main bidrar bare O(n), så resten må ligge i Init."],
["O(n)",false,"Da ville hele sorteringen vært lineær og brutt den nedre grensen."],
["Ingenting kan sies",false,"Den nedre grensen for sammenligningssortering gir nettopp en grense her."]]},

// ---------- T05 Heap og BST ----------
{id:"T05-1",t:"T05",n:1,sp:"Hva er kjøretiden til Build-Max-Heap?",a:[
["Θ(n lg n)",false,"n/2 kall à O(lg n) gir en gyldig øvre grense, men den er ikke tett."],
["O(n)",true,"De fleste nodene ligger nær bunnen og synker kort. Summen Σ h·n/2ʰ⁺¹ = O(n)."],
["Θ(lg n)",false,"Den må i det minste se på halvparten av nodene."]]},
{id:"T05-2",t:"T05",n:1,sp:"Hvilket krav gjelder i en max-heap for forelder x og barna y og z?",a:[
["y ≤ x og z ≤ x",true,"Max-heap-egenskapen: forelder er minst like stor som hvert barn."],
["y ≤ x ≤ z",false,"Det er BST-egenskapen."],
["y ≤ z",false,"Det er ingen ordning mellom søsken i en heap."]]},
{id:"T05-3",t:"T05",n:2,sp:"Hvor mange noder kan en binær heap med høyde h ha?",a:[
["Mellom 2ʰ og 2ʰ⁺¹ − 1",true,"Fullt til nivå h−1 (2ʰ − 1 noder) pluss minst én node på nivå h. Maks er et fullt tre."],
["Nøyaktig 2ʰ",false,"Heapen trenger ikke være full på siste nivå."],
["Mellom h og 2ʰ",false,"En heap er nesten komplett, så bare siste nivå kan mangle noder."]]},
{id:"T05-4",t:"T05",n:2,sp:"Søk etter en nøkkel i et binært søketre med n noder. Beste, verste og gjennomsnitt (tilfeldig bygd tre)?",a:[
["Θ(1), Θ(n), Θ(lg n)",true,"Nøkkelen kan ligge i roten. Et degenerert tre er en lenket liste. Tilfeldig bygd har forventet høyde Θ(lg n)."],
["Θ(lg n) i alle tilfeller",false,"Bare for balanserte trær, og beste tilfelle er uansett Θ(1)."],
["Θ(1), Θ(lg n), Θ(lg n)",false,"Uten balansering kan høyden bli n."]]},
{id:"T05-5",t:"T05",n:2,sp:"Kan du gjøre en min-heap om til en max-heap på O(n) tid?",a:[
["Ja, kjør Build-Max-Heap på tabellen",true,"Build-Max-Heap virker på vilkårlig tabell i O(n)."],
["Nei, du må sette inn alt på nytt: Θ(n lg n)",false,"Det virker, men er tregere enn nødvendig."],
["Nei, du må sortere først",false,"En heap trenger ikke være sortert."]]},
{id:"T05-6",t:"T05",n:3,sp:"Du vil simulere en stakk (LIFO) med en max-prioritetskø. Hvordan?",a:[
["Gi hvert nytt element prioritet én høyere enn forrige (en teller)",true,"Sist innsatt har høyest prioritet og tas ut først med Extract-Max."],
["Bruk elementets verdi som prioritet",false,"Da tas største verdi ut, ikke den sist innsatte."],
["Gi hvert nytt element lavere prioritet enn forrige",false,"Det gir FIFO (kø), ikke stakk."]]},

// ---------- T06 DP ----------
{id:"T06-1",t:"T06",n:1,sp:"Hvilke to egenskaper gjør DP egnet?",a:[
["Optimal delstruktur og overlappende delproblemer",true,"Optimal delstruktur gir rekursjonen. Overlapp gjør det lønnsomt å lagre svar."],
["Grådig valg og optimal delstruktur",false,"Det er kravene for grådige algoritmer."],
["Uavhengige delproblemer og lineær kombinasjon",false,"Uavhengige (ikke-overlappende) delproblemer er splitt og hersk."]]},
{id:"T06-2",t:"T06",n:2,sp:"0/1-ryggsekk løses i Θ(nW). Er det polynomisk?",a:[
["Ja, det er et produkt av to tall",false,"W er en verdi i input, men tar bare ⌈lg W⌉ bits å skrive."],
["Nei, det er pseudopolynomisk: eksponentielt i antall bits for W",true,"Inputstørrelsen vokser med lg W, så W = 2^(lg W) er eksponentielt i den."],
["Ja, fordi problemet er i P",false,"0/1-ryggsekk (beslutningsversjonen) er NP-komplett."]]},
{id:"T06-3",t:"T06",n:2,sp:"Hva er LCS-lengden for X = ABCB og Y = BDCAB?",a:[
["2",false,"BCB er en felles delsekvens med lengde 3."],
["3",true,"BCB finnes i begge (X: 2,3,4; Y: 1,3,5). Lengde 4 er umulig."],
["4",false,"Da måtte ABCB vært en delsekvens av BDCAB, men etter A har Y bare B igjen."]]},
{id:"T06-4",t:"T06",n:2,sp:"I LCS er xᵢ = yⱼ. Hvorfor holder det å se på c[i−1, j−1] + 1?",a:[
["Fordi det alltid er minst like bra å matche de to siste tegnene",true,"En optimal LCS som ikke bruker dem, kan byttes til en som gjør det, uten å bli kortere."],
["Fordi c[i−1, j] og c[i, j−1] alltid er 0",false,"De kan være store."],
["Fordi tabellen fylles diagonalt",false,"Rekkefølgen avgjør ikke hvilke valg som er optimale."]]},
{id:"T06-5",t:"T06",n:3,sp:"Stavkutting med priser p = 1, 5, 8, 9, 10, 17, 17, 20 for lengde 1..8. Hva er r₄?",a:[
["9",false,"Uten kutt får du 9, men 2 + 2 gir 5 + 5 = 10."],
["10",true,"Delene 2 + 2 gir 10, som slår 4 (9), 1+3 (9) og 1+1+2 (7)."],
["8",false,"Det er r₃."]]},
{id:"T06-6",t:"T06",n:2,sp:"Hvordan finner du kjøretiden til en DP-løsning ved hjelp av delproblemgrafen?",a:[
["Antall noder (delproblemer) ganger arbeid per node, omtrent antall kanter",true,"Hvert delproblem løses én gang, og arbeidet er å se på dets avhengigheter."],
["Dybden av rekursjonen",false,"Dybden sier noe om minnebruk på stakken, ikke total tid."],
["Antall basistilfeller",false,"Basistilfeller er bare startpunktene."]]},

// ---------- T08 Traversering ----------
{id:"T08-1",t:"T08",n:1,sp:"Kjøretiden til BFS med nabolister?",a:[
["O(V + E)",true,"Hver node settes i køen høyst én gang og hver naboliste skannes én gang."],
["O(V²)",false,"Det er med nabomatrise."],
["O(E lg V)",false,"BFS bruker vanlig FIFO-kø, ikke prioritetskø."]]},
{id:"T08-2",t:"T08",n:1,sp:"Hva er en topologisk sortering?",a:[
["En ordning av nodene der alle kanter peker framover",true,"For hver kant (u, v) kommer u før v. Finnes bare for DAG-er."],
["Nodene sortert etter grad",false,"Grad har ingenting med topologisk ordning å gjøre."],
["BFS-rekkefølgen fra en kilde",false,"BFS-rekkefølgen er ikke nødvendigvis topologisk."]]},
{id:"T08-3",t:"T08",n:2,sp:"Hvordan avslører DFS at en rettet graf har en sykel?",a:[
["Den finner en bakkant (til en grå forfar)",true,"Bakkant ⇔ sykel."],
["Den finner en kryss-kant",false,"Kryss-kanter kan forekomme i asykliske grafer."],
["Et tre i DFS-skogen har mer enn én node",false,"Det skjer i nesten alle grafer."]]},
{id:"T08-4",t:"T08",n:3,sp:"Hvor mye kan antall sterkt sammenhengende komponenter endres når du legger til én kant?",a:[
["Høyst med 1",false,"Én kant kan lukke en lang sykel."],
["Fra n til 1 i ytterste fall",true,"En rettet sti v₁→…→vₙ har n SCC-er. Kanten vₙ→v₁ gjør alt til én komponent."],
["Den kan øke",false,"Flere kanter kan bare slå sammen komponenter, aldri splitte dem."]]},
{id:"T08-5",t:"T08",n:3,sp:"«En DAG kan ha flere topologiske ordninger og samtidig en Hamilton-sti.» Stemmer det?",a:[
["Ja",false,"Hamilton-stien v₁→v₂→…→vₙ tvinger vᵢ foran vᵢ₊₁ for alle i, så rekkefølgen er låst."],
["Nei, en Hamilton-sti gir nøyaktig én topologisk ordning",true,"Kantene på stien bestemmer rekkefølgen på alle nodene."]]},
{id:"T08-6",t:"T08",n:2,sp:"Hvilket felt bruker BFS, DFS, Dijkstra, Bellman-Ford og Prim alle?",a:[
["v.π (forgjenger)",true,"Alle bygger et tre via forgjengerpekere."],
["v.f (ferdigtid)",false,"Bare DFS har ferdigtider."],
["v.key",false,"key brukes av Prim, ikke av BFS og DFS."]]},
{id:"T08-7",t:"T08",n:2,sp:"Korteste vei (antall kanter) fra <i>alle</i> noder til én målnode t i en uvektet rettet graf. Beste metode?",a:[
["Kjør BFS fra hver node",false,"Det virker, men tar O(V(V + E))."],
["Snu alle kanter og kjør BFS fra t",true,"Vei u→t i G er vei t→u i Gᵀ. Én BFS, O(V + E)."],
["Floyd-Warshall",false,"Θ(V³) er unødvendig for uvektet, én-mål."]]},

// ---------- T09 MST ----------
{id:"T09-1",t:"T09",n:1,sp:"Kjøretiden til Kruskal?",a:[
["O(E lg V)",true,"Sorteringen er O(E lg E) = O(E lg V), og disjunkte mengder er nesten lineære."],
["O(V²)",false,"Det er Prim med tabell (eller Dijkstra med tabell)."],
["O(E + V lg V)",false,"Det er Prim med Fibonacci-heap."]]},
{id:"T09-2",t:"T09",n:2,sp:"Generic-MST legger til den letteste kanten over et snitt. Hvilket krav må snittet oppfylle?",a:[
["Ingen kant i A krysser snittet",true,"Snittet må respektere A. Da er den lette kanten trygg."],
["Snittet må dele V i to like store deler",false,"Størrelsen spiller ingen rolle."],
["Ingen kant i G krysser snittet",false,"Da finnes det ingen kant å legge til."]]},
{id:"T09-3",t:"T09",n:2,sp:"Hva gjør Find-Set med stikomprimering med foreldrepekerne?",a:[
["Alle noder på stien til roten peker direkte til roten etterpå",true,"Det flater ut treet og gjør senere søk raskere."],
["Ingenting, den leser bare",false,"Stikomprimering endrer nettopp pekerne."],
["Roten peker til den søkte noden",false,"Roten er fortsatt rot."]]},
{id:"T09-4",t:"T09",n:2,sp:"Kruskal og Prim på en graf som ikke er sammenhengende. Hva skjer?",a:[
["Kruskal gir minimal spennskog, Prim dekker bare rotens komponent",true,"Kruskal ser på alle kanter. Prim vokser ett tre og kommer ikke over til andre komponenter."],
["Begge feiler",false,"Kruskal fungerer helt fint."],
["Begge gir en spennskog",false,"Prim kan ikke krysse til en annen komponent."]]},
{id:"T09-5",t:"T09",n:3,sp:"I Prim bytter du «v.key = w(u, v)» med «v.key = u.key + w(u, v)» (og sammenligner med det). Hva får du?",a:[
["Fortsatt et MST",false,"Nøkkelen blir avstand fra roten, ikke kantvekt."],
["Et korteste-vei-tre som Dijkstra, ikke nødvendigvis et MST",true,"Det er nettopp Dijkstra. Resultatet er et spenntre, men ikke nødvendigvis minimalt."],
["Ikke et tre",false,"Hver node får fortsatt én forelder, så det blir et spenntre."]]},
{id:"T09-6",t:"T09",n:2,sp:"Kanter: a–b 1, b–c 2, a–c 3, c–d 4, b–d 5. Vekten til MST?",a:[
["7",true,"Kruskal tar 1, 2 og 4, og hopper over 3 og 5 fordi de lager sykler."],
["6",false,"1 + 2 + 3 lager en sykel a–b–c–a og dekker ikke d."],
["8",false,"a–c (3) er unødvendig når a–b og b–c er med."]]},

// ---------- T10 SSSP ----------
{id:"T10-1",t:"T10",n:1,sp:"Hva krever Dijkstra for å gi riktig svar?",a:[
["Ingen negative kantvekter",true,"Grådigheten forutsetter at en ferdig node aldri kan få lavere estimat senere."],
["Ingen sykler",false,"Det er DAG-Shortest-Paths."],
["Ingen negative sykler",false,"Det er nok for Bellman-Ford, men Dijkstra kan feile også med negative kanter uten negative sykler."]]},
{id:"T10-2",t:"T10",n:1,sp:"Kjøretiden til Bellman-Ford?",a:[
["O(VE)",true,"|V| − 1 runder der hver kant relakseres én gang."],
["O(E lg V)",false,"Det er omtrent Dijkstra med binærheap."],
["Θ(V + E)",false,"Det er DAG-Shortest-Paths."]]},
{id:"T10-3",t:"T10",n:2,sp:"Hvorfor kan Dijkstra feile med negative kanter?",a:[
["En node med lavest estimat kan senere få enda lavere estimat via en negativ kant",true,"Da er det grådige valget allerede gjort og noden ferdigbehandlet."],
["Prioritetskøen støtter ikke negative nøkler",false,"Køen bryr seg ikke om fortegn."],
["Den går i evig løkke",false,"Hver node tas ut én gang, så den terminerer, men svaret kan være feil."]]},
{id:"T10-4",t:"T10",n:2,sp:"Hvordan finner du lengste vei fra s i en DAG?",a:[
["Neger alle vekter og kjør DAG-Shortest-Paths",true,"Uten sykler blir det ingen negative sykler, så korteste vei med negerte vekter er lengste vei."],
["Det er NP-hardt",false,"I generelle grafer er lengste enkle sti NP-hard, men i en DAG er det lett."],
["Kjør Dijkstra og ta maks i stedet for min",false,"Grådigheten virker ikke for maks."]]},
{id:"T10-5",t:"T10",n:3,sp:"s→a (4), s→b (1), b→a (2), a→c (1). Dijkstra fra s. Hvilke verdier tar a.d underveis?",a:[
["∞, 4, 3",true,"Start ∞. Når s tas ut: 4. Når b tas ut: 1 + 2 = 3."],
["∞, 3",false,"s tas ut før b, så a.d blir 4 først."],
["∞, 4",false,"b (d = 1) tas ut før a og relakserer b→a."]]},
{id:"T10-6",t:"T10",n:3,sp:"Bellman-Ford med prioritetskø i stedet for vanlige runder. Hva skjer med negative sykler, og hva er kjøretiden uten negative kanter?",a:[
["Terminerer ikke med negative sykler. Uten negative kanter oppfører den seg som Dijkstra, O(E lg V)",true,"Estimatene kan synke for alltid rundt en negativ sykel. Med w ≥ 0 tas hver node ut én gang."],
["Oppdager negative sykler som vanlig",false,"Uten den faste rundegrensen finnes ingen sjekk etterpå."],
["Alltid O(VE)",false,"Kjøretiden avhenger av hvor mange ganger noder settes inn på nytt."]]},

// ---------- T11 APSP ----------
{id:"T11-1",t:"T11",n:1,sp:"Hva krever Floyd-Warshall for korrekte resultater?",a:[
["Ingen negative sykler",true,"Negative kanter er lov, men ikke negative sykler."],
["Ingen negative kanter",false,"Det er Dijkstra."],
["At grafen er en DAG",false,"Floyd-Warshall håndterer sykler."]]},
{id:"T11-2",t:"T11",n:2,sp:"I hvilken rekkefølge må løkkene i Floyd-Warshall stå?",a:[
["k ytterst, så i og j",true,"Hele D⁽ᵏ⁻¹⁾ må være ferdig før node k tillates som mellomnode."],
["i ytterst, så j, så k",false,"Da regnes dᵢⱼ med ufullstendige verdier for dᵢₖ og dₖⱼ."],
["Rekkefølgen er likegyldig",false,"k må være ytterst. i og j kan byttes."]]},
{id:"T11-3",t:"T11",n:2,sp:"Kanter 1→2 (1), 2→3 (3), 1→3 (5). Hva er d⁽²⁾₁₃ i Floyd-Warshall?",a:[
["5",false,"Det er d⁽⁰⁾ og d⁽¹⁾. Med node 2 tillatt finnes en kortere vei."],
["4",true,"1→2→3 = 1 + 3 = 4 < 5."],
["∞",false,"Det finnes en direkte kant."]]},
{id:"T11-4",t:"T11",n:3,sp:"Hvordan teller du antall stier fra i til j i en DAG med Floyd-Warshall-mønsteret?",a:[
["tᵢⱼ = tᵢⱼ + tᵢₖ · tₖⱼ for hver k",true,"Stier gjennom k som høyeste mellomnode er kombinasjoner av en sti i→k og en sti k→j. Asyklisitet hindrer dobbelttelling."],
["tᵢⱼ = min(tᵢⱼ, tᵢₖ + tₖⱼ)",false,"Det gir korteste vei, ikke antall."],
["tᵢⱼ = tᵢⱼ ∨ (tᵢₖ ∧ tₖⱼ)",false,"Det gir bare om det finnes en sti."]]},

// ---------- T12 Flyt ----------
{id:"T12-1",t:"T12",n:1,sp:"Kant (u, v) har kapasitet 5 og flyt 3, og det finnes ingen kant (v, u). Hva er c_f(u, v) og c_f(v, u)?",a:[
["2 og 3",true,"Framover: 5 − 3 = 2. Bakover: 3 (flyten kan oppheves)."],
["2 og 0",false,"Du har glemt bakoverkanten."],
["5 og 3",false,"Framover må trekke fra flyten som allerede går."]]},
{id:"T12-2",t:"T12",n:1,sp:"Hvordan velger Edmonds-Karp den flytforøkende stien?",a:[
["Korteste sti i antall kanter (BFS i restnettet)",true,"Det gir O(VE²) uavhengig av kapasitetene."],
["Stien med størst flaskehals",false,"Det er en annen variant (fattest path)."],
["Vilkårlig (DFS)",false,"Det er generell Ford-Fulkerson."]]},
{id:"T12-3",t:"T12",n:2,sp:"Alle kapasiteter er heltall. Må <i>alle</i> maksimale flyter da være heltallige?",a:[
["Ja, ifølge heltallsteoremet",false,"Teoremet sier at det finnes en heltallig maks flyt, og at Ford-Fulkerson finner den."],
["Nei, men det finnes alltid en heltallig maksimal flyt",true,"To parallelle stier kan for eksempel dele flyten 0,5/0,5 og fortsatt være maksimal."],
["Nei, det finnes ikke nødvendigvis noen heltallig",false,"Ford-Fulkerson sender bare heltall når kapasitetene er heltall."]]},
{id:"T12-4",t:"T12",n:2,sp:"Etter Ford-Fulkerson: hvordan finner du et minimalt snitt?",a:[
["S = nodene som kan nås fra s i restnettet",true,"Det finnes ingen restkapasitet ut av S, så alle kanter S→T er fulle og c(S, T) = |f|."],
["S = nodene med inngående flyt",false,"Det har ingen sammenheng med snittet."],
["Ta kantene med minst kapasitet",false,"Det er ikke nødvendigvis et snitt."]]},
{id:"T12-5",t:"T12",n:2,sp:"Hvordan fjerner du antiparallelle kanter (u, v) og (v, u) i et flytnett?",a:[
["Del den ene med en ny node v′: u→v′→v, begge med opprinnelig kapasitet",true,"Nettverket blir uten antiparallelle kanter, og maks flyt er uendret."],
["Slett den med minst kapasitet",false,"Da kan maks flyt bli feil."],
["Slå dem sammen til én kant med summen",false,"Retningene er ulike, så de kan ikke summeres."]]},
{id:"T12-6",t:"T12",n:3,sp:"Hva er Edmonds-Karps kjøretid?",a:[
["O(VE²)",true,"O(VE) forøkninger, hver med en BFS på O(E)."],
["O(E|f*|)",false,"Det er generell Ford-Fulkerson med heltallskapasiteter."],
["O(V³)",false,"Det er push-relabel-varianter (ikke pensum)."]]},

// ---------- T13 NP ----------
{id:"T13-1",t:"T13",n:1,sp:"Hva skiller NP-komplett fra NP-hard (for beslutningsproblemer)?",a:[
["NP-komplette problemer må også ligge i NP",true,"NPC = NP-hard ∩ NP. Et NP-hardt problem kan være enda vanskeligere."],
["NP-harde problemer kan løses i polynomisk tid",false,"Det vet vi ikke, og hvis ett kan det, er P = NP."],
["Det er det samme",false,"For eksempel er stoppeproblemet NP-hardt, men ikke i NP."]]},
{id:"T13-2",t:"T13",n:2,sp:"Du vil vise at problem B er NP-hardt. Hvilken reduksjon trenger du?",a:[
["Et kjent NP-komplett problem A ≤ₚ B",true,"Kan B løses raskt, kan A løses raskt. Altså er B minst like vanskelig."],
["B ≤ₚ et kjent NP-komplett problem",false,"Det viser bare at B ikke er vanskeligere enn NP (B ∈ NP hvis reduksjonen er polynomisk)."],
["B ≤ₚ et problem i P",false,"Det ville vist at B er lett."]]},
{id:"T13-3",t:"T13",n:2,sp:"En venn har redusert sitt problem X til SUBSET-SUM i polynomisk tid. Hva vet vi om X?",a:[
["At X er NP-komplett",false,"Feil retning. Det viser at X ikke er vanskeligere enn SUBSET-SUM."],
["At X er i NP, men ingenting nytt om at X er vanskelig",true,"X ≤ₚ SUBSET-SUM gir en øvre grense, ikke en nedre."],
["At X er i P",false,"SUBSET-SUM er ikke kjent å være i P."]]},
{id:"T13-4",t:"T13",n:1,sp:"Hva er en vertex cover (nodedekke) i en graf G = (V, E)?",a:[
["En delmengde V′ ⊆ V slik at hver kant har minst ett endepunkt i V′",true,"Beslutningsversjonen spør om det finnes en med høyst k noder."],
["En delmengde der alle par av noder er naboer",false,"Det er en klikk."],
["En sykel innom alle noder",false,"Det er en Hamilton-sykel."]]},
{id:"T13-5",t:"T13",n:3,sp:"Er «spenntre med færrest mulig løvnoder» lett?",a:[
["Ja, bruk et MST",false,"MST minimerer vekt, ikke antall løv."],
["Sannsynligvis ikke: et spenntre med 2 løv er en Hamilton-sti, så problemet er NP-hardt",true,"HAM-PATH ≤ₚ problemet, fordi samme graf og spørsmålet «≤ 2 løv?» avgjør Hamilton-sti."],
["Ja, DFS-treet har alltid færrest løv",false,"DFS-treet kan ha mange løv."]]},
{id:"T13-6",t:"T13",n:2,sp:"Hvilket problem er <i>ikke</i> NP-komplett (som beslutningsproblem, gitt P ≠ NP)?",a:[
["HAM-CYCLE",false,"NP-komplett (CLRS 34.5)."],
["2-farging (er grafen bipartitt?)",true,"Kan avgjøres i lineær tid med BFS, altså i P."],
["3-CNF-SAT",false,"NP-komplett."],
["CLIQUE",false,"NP-komplett."]]},
{id:"T13-7",t:"T13",n:2,sp:"Hva betyr A ≤ₚ B?",a:[
["A kan løses ved hjelp av B, med polynomisk ekstra arbeid for å oversette instansen",true,"Derfor er B minst like vanskelig som A: en rask løsning for B gir en rask løsning for A."],
["B kan løses ved hjelp av A",false,"Retningen er omvendt. Pilen peker mot problemet som brukes som verktøy."],
["A og B er like vanskelige",false,"Det krever reduksjon begge veier."]]},
{id:"T13-8",t:"T13",n:3,sp:"Graf-homomorfi til K₃,₃: finnes en avbildning av G til K₃,₃ som sender kanter til kanter? Hvor vanskelig er det?",a:[
["NP-komplett, som 3-farging",false,"K₃,₃ er bipartitt. Homomorfi til en bipartitt graf (med minst én kant) svarer til at G er bipartitt."],
["Polynomisk: sjekk om G er bipartitt (BFS/DFS), lineær tid",true,"Er G bipartitt, send den ene siden til den ene siden av K₃,₃. Er den ikke det, finnes en oddetallssykel som ikke kan avbildes."],
["Uavgjørbart",false,"Det kan alltid sjekkes ved å prøve, og det finnes også en lineær algoritme."]]}
];
