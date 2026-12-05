// Teori for T02, T07 og T14 (versjon 2). Fyller inn temaene som sto som «todo» i data-teori.js.
(function(){
const X = {
T02: {
status:"v1",
maal:["Kjenne tabeller, lenkede lister, stakker og køer (også sirkulær kø i tabell) med kjøretider","Forklare hashtabeller med kjeding, fyllingsgrad α og forventet søketid","Vurdere om en hashfunksjon er god (divisjons- og multiplikasjonsmetoden)","Vite at tabelldobling gir amortisert Θ(1) per innsetting, og at perfekt hashing gir O(1) i verste tilfelle for statiske mengder"],
ide:`<p>En <b>tabell</b> gir Θ(1) oppslag på indeks, men innsetting i midten koster Θ(n). En <b>lenket liste</b> gir Θ(1) innsetting og sletting når du har noden, men søk og indeksoppslag koster Θ(n).</p>
<p><b>Stakk</b> er LIFO (Push og Pop). <b>Kø</b> er FIFO (Enqueue og Dequeue). Begge er Θ(1). En kø i en tabell brukes <i>sirkulært</i>: Q.head og Q.tail går tilbake til starten når de når enden.</p>
<p>En <b>hashtabell</b> lagrer nøkkel k på plass h(k) i en tabell med m plasser. To nøkler <b>kolliderer</b> når h(k₁) = h(k₂). Med <b>kjeding</b> ligger alle elementer med samme hashverdi i en lenket liste. Med <b>fyllingsgrad</b> α = n/m og enkel uniform hashing tar søk forventet Θ(1 + α). I verste tilfelle havner alt i samme liste, og da blir det Θ(n).</p>
<p><b>Divisjonsmetoden</b>: h(k) = k mod m, med m et primtall som ikke ligger nær en toerpotens. <b>Multiplikasjonsmetoden</b>: h(k) = ⌊m · (kA mod 1)⌋ for en konstant 0 &lt; A &lt; 1. En god hashfunksjon sprer nøklene jevnt over alle m plassene.</p>
<p><b>Dynamisk tabell</b>: når tabellen er full, lag en dobbelt så stor og kopier. Én innsetting kan koste Θ(n), men n innsettinger koster Θ(n) totalt, altså <i>amortisert</i> Θ(1) per innsetting.</p>`,
pseudo:`ENQUEUE(Q, x)                     // sirkulær kø i Q[1 : n]
1  Q[Q.tail] = x
2  if Q.tail == Q.size: Q.tail = 1
3  else Q.tail = Q.tail + 1

DEQUEUE(Q)
1  x = Q[Q.head]
2  if Q.head == Q.size: Q.head = 1
3  else Q.head = Q.head + 1
4  return x

CHAINED-HASH-INSERT(T, x):  sett x inn først i listen T[h(x.key)]
CHAINED-HASH-SEARCH(T, k):  søk etter k i listen T[h(k)]
CHAINED-HASH-DELETE(T, x):  fjern x fra listen T[h(x.key)]  // Θ(1) med dobbeltlenket liste`,
tid:`<table><tr><th>Struktur / operasjon</th><th>Kjøretid</th></tr>
<tr><td>Tabell: oppslag på indeks</td><td>Θ(1)</td></tr>
<tr><td>Lenket liste: søk · innsetting først · sletting gitt node (dobbeltlenket)</td><td>Θ(n) · Θ(1) · Θ(1)</td></tr>
<tr><td>Stakk og kø: Push, Pop, Enqueue, Dequeue</td><td>Θ(1)</td></tr>
<tr><td>Hashing med kjeding: søk (forventet) · verste</td><td>Θ(1 + α) · Θ(n)</td></tr>
<tr><td>Hashing med kjeding: innsetting</td><td>Θ(1)</td></tr>
<tr><td>Dynamisk tabell med dobling: innsetting</td><td>amortisert Θ(1), én enkelt Θ(n)</td></tr>
<tr><td>Perfekt hashing (statisk mengde): søk</td><td>O(1) i verste tilfelle</td></tr></table>`,
feil:["Å si at hashtabell-søk er Θ(1) i verste tilfelle. Det er forventet tid. Verste tilfelle er Θ(n), unntatt med perfekt hashing for statiske mengder.","Å velge m som en toerpotens med divisjonsmetoden. Da avhenger h(k) bare av de laveste bitene i k.","Å blande amortisert og forventet tid. Amortisert er et garantert gjennomsnitt over en sekvens operasjoner, mens forventet er gjennomsnitt over tilfeldighet.","Å glemme at køen i en tabell går rundt. Q.tail settes til 1 når den når Q.size."],
eks:`<p><b>Oppgave:</b> Er h(k) = min{m, 2ᵏ} en god hashfunksjon for heltall k ≥ 0?</p>
<p><b>Løsning:</b> Nei. Allerede for k ≥ lg m er 2ᵏ ≥ m, så alle slike nøkler havner på plass m og kolliderer. Bare omtrent lg m plasser blir brukt, og søk blir Θ(n) i praksis.</p>`,
usikker:"Pensumheftet regner F2a som støttelitteratur, men tabeller, køer og hashing har kommet på flere eksamener (2022–2025)."
},
T07: {
status:"v1",
maal:["Forklare grådig valg-egenskapen og optimal delstruktur","Kunne aktivitetsutvelgelse og vise hvorfor tidligst sluttid er riktig valg","Løse fraksjonell ryggsekk grådig, og vite hvorfor 0/1-ryggsekk ikke kan løses slik","Konstruere Huffman-koder og regne kodelengder og total kostnad"],
ide:`<p>En grådig algoritme tar det valget som ser best ut <i>nå</i>, og angrer aldri. Det gir optimal løsning når problemet har <b>grådig valg-egenskapen</b> (et lokalt optimalt valg kan utvides til en global optimal løsning) og <b>optimal delstruktur</b> (det som er igjen etter valget, er et mindre problem av samme type).</p>
<p>Korrekthet vises typisk med et <b>byttebevis</b>: ta en optimal løsning som ikke gjør det grådige valget, bytt inn det grådige valget, og vis at løsningen ikke blir dårligere.</p>
<p><b>Aktivitetsutvelgelse:</b> velg aktiviteten som slutter tidligst, fjern dem som overlapper, og gjenta. <b>Fraksjonell ryggsekk:</b> sorter etter verdi per vekt (vᵢ/wᵢ) og fyll opp. <b>Huffman:</b> slå sammen de to minst hyppige tegnene til én node med summen som frekvens, og gjenta til ett tre gjenstår. Kodeordet til et tegn er stien fra roten (venstre = 0, høyre = 1), så lengden er dybden.</p>`,
pseudo:`GREEDY-ACTIVITY-SELECTOR(s, f, n)    // sortert etter sluttid f
1  A = {a₁};  k = 1
2  for m = 2 to n
3      if s[m] ≥ f[k]               // starter etter forrige valgte
4          A = A ∪ {aₘ};  k = m
5  return A

HUFFMAN(C)                          // C = tegn med frekvenser
1  n = |C|;  Q = min-prioritetskø med C, nøkkel = freq
2  for i = 1 to n − 1
3      la z være ny node
4      z.left = x = EXTRACT-MIN(Q)
5      z.right = y = EXTRACT-MIN(Q)
6      z.freq = x.freq + y.freq
7      INSERT(Q, z)
8  return EXTRACT-MIN(Q)            // roten`,
tid:`<table><tr><th>Algoritme</th><th>Kjøretid</th></tr>
<tr><td>Aktivitetsutvelgelse (allerede sortert)</td><td>Θ(n)</td></tr>
<tr><td>Aktivitetsutvelgelse inkl. sortering</td><td>Θ(n lg n)</td></tr>
<tr><td>Fraksjonell ryggsekk</td><td>Θ(n lg n) (sortering)</td></tr>
<tr><td>Huffman med binærheap</td><td>O(n lg n)</td></tr></table>`,
feil:["Å velge aktiviteten som starter tidligst eller er kortest. Én lang aktivitet som starter først kan blokkere mange. Riktig kriterium er tidligst sluttid.","Å bruke grådig valg på 0/1-ryggsekk. Med (v, w) = (60, 10), (100, 20), (120, 30) og W = 50 gir grådig 160, mens optimum er 220.","Å glemme at Huffman-treet er fullt: hver indre node har to barn. Et tre med en node med ett barn kan ikke være optimalt.","Å tro at Huffman-treet er entydig. Ved like frekvenser kan flere trær være gyldige og like gode."],
eks:`<p><b>Oppgave:</b> Lag Huffman-kode for a:45, b:13, c:12, d:16, e:9, f:5.</p>
<p><b>Løsning:</b> Slå sammen f+e = 14, så c+b = 25, så 14+d = 30, så 25+30 = 55, og til slutt a+55 = 100. Dybder: a 1, b/c/d 3, e/f 4. Én mulig kode: a = 0, c = 100, b = 101, f = 1100, e = 1101, d = 111. Total kostnad: 45·1 + (13+12+16)·3 + (9+5)·4 = 224.</p>`,
usikker:""
},
T14: {
status:"v1",
maal:["Definere stabil matching og blokkerende par","Kjøre Gale-Shapley for hånd","Vite at algoritmen alltid gir en perfekt, stabil matching på O(n²)","Vite at frierne får sin beste stabile partner og mottakerne sin dårligste"],
ide:`<p>Vi har n «friere» og n «mottakere». Hver person rangerer alle på den andre siden. En matching er <b>stabil</b> hvis det ikke finnes et <b>blokkerende par</b>: en frier og en mottaker som ikke er matchet med hverandre, men som begge foretrekker hverandre framfor partneren de har.</p>
<p><b>Gale-Shapley</b>: så lenge det finnes en ledig frier, frir han til den høyeste på listen han ikke har spurt før. Er mottakeren ledig, sier hun ja. Er hun opptatt, beholder hun den av de to hun foretrekker, og den andre blir ledig igjen.</p>
<p>En mottaker blir aldri ledig igjen etter første frieri, og partneren hennes blir bare bedre. Hver frier frir høyst n ganger, så det blir høyst n² frierier. Resultatet er alltid perfekt og stabilt. Det er <b>frier-optimalt</b> (hver frier får sin beste mulige stabile partner) og <b>mottaker-pessimalt</b>.</p>
<p>Med likhet i preferansene kan du bryte likhetene vilkårlig og kjøre Gale-Shapley. Da finnes det fortsatt en matching uten blokkerende par i streng forstand (svak stabilitet).</p>`,
pseudo:`GALE-SHAPLEY(friere F, mottakere M, preferanser)
1  alle er ledige
2  while det finnes en ledig frier a som ikke har fridd til alle
3      b = høyeste på a sin liste som a ikke har fridd til
4      if b er ledig: match (a, b)
5      else if b foretrekker a framfor nåværende a′
6          match (a, b);  a′ blir ledig
7      // ellers avslår b, og a fortsetter med neste
8  return matchingen`,
tid:`<table><tr><th>Egenskap</th><th>Verdi</th></tr>
<tr><td>Antall frierier</td><td>≤ n²</td></tr>
<tr><td>Kjøretid</td><td>O(n²)</td></tr>
<tr><td>Resultat</td><td>perfekt og stabil matching, frier-optimal</td></tr></table>`,
feil:["Å tro at stabil betyr at alle får førstevalget sitt. Det betyr bare at ingen par vil bryte ut sammen.","Å glemme at det er frierne som får den beste stabile løsningen. Bytter du roller, kan du få en annen stabil matching.","Å sjekke stabilitet bare for de matchede parene. Du må se på alle par (a, b) som <i>ikke</i> er matchet sammen.","For å sjekke om et par er matchet i <i>alle</i> stabile matchinger: kjør Gale-Shapley begge veier. Er de matchet i begge, er de matchet i alle."],
eks:`<p><b>Oppgave:</b> A: X &gt; Y. B: X &gt; Y. X: B &gt; A. Y: A &gt; B. Kjør Gale-Shapley med A og B som friere.</p>
<p><b>Løsning:</b> A frir til X, som sier ja. B frir til X, og X foretrekker B, så A blir ledig. A frir til Y, som sier ja. Resultat: (A, Y) og (B, X). Stabilt? A foretrekker X, men X foretrekker B framfor A. Ingen blokkerende par.</p>`,
usikker:"Gale-Shapley står i CLRS 4. utg. kap. 25.2. Pensumheftet nevner bare kap. 25 kort, men stabil matching har kommet på 4 av de 7 siste eksamenene. Hvilken side som frir i bokas versjon er ikke sjekket her. Det endrer ikke idéen."
}
};
TEMA.forEach(t => { if (X[t.id]) Object.assign(t, X[t.id]); });
})();
