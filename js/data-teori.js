// Teori per tema. Skrevet for denne siden, bygget på pensumheftet 2026 og CLRS 4. utg.
// status: "v1" = dekket, "todo" = ikke dekket ennå
window.TEMA = [
{
id:"T01", f:"F1", tittel:"Asymptotisk notasjon og analyse", kort:"O, Ω, Θ, o, ω, beste/verste tilfelle, løkkeinvarianter",
status:"v1", kap:"CLRS 1, 2.1–2.2, 3.1–3.2",
maal:["Bruke O, Ω, Θ, o og ω riktig, og vite at alle kan brukes om alle tilfeller (beste, verste, gjennomsnitt)","Regne kjøretid for nøstede løkker, også når den indre løkka avhenger av den ytre","Bruke løkkeinvarianter (initialisering, vedlikehold, terminering) til å vise korrekthet","Kunne Insertion-Sort og kjøretidene dens"],
ide:`<p><b>O</b> er en øvre grense, <b>Ω</b> en nedre og <b>Θ</b> begge deler. <b>o</b> og <b>ω</b> er strenge varianter: f = o(g) betyr at f vokser <i>ekte</i> saktere enn g (f/g → 0).</p>
<p>Notasjonen sier noe om en <i>funksjon</i>. «Verste tilfelle» er et valg av hvilken funksjon vi ser på, ikke det samme som O. Insertion-Sort har kjøretid Θ(n²) i verste tilfelle og Θ(n) i beste. Over alle input kan vi bare si O(n²) og Ω(n). Θ for «alle tilfeller» finnes bare når beste og verste har samme vekst.</p>
<p>En <b>løkkeinvariant</b> er en påstand som er sann før hver iterasjon. Vis tre ting: den holder før første runde (<i>initialisering</i>), én runde bevarer den (<i>vedlikehold</i>), og når løkka stopper gir den det vi vil vise (<i>terminering</i>).</p>`,
pseudo:`INSERTION-SORT(A, n)
1  for i = 2 to n
2      key = A[i]
3      j = i − 1
4      while j > 0 and A[j] > key
5          A[j+1] = A[j]
6          j = j − 1
7      A[j+1] = key
// Invariant: A[1..i−1] er de opprinnelige elementene fra
// A[1..i−1], nå i sortert rekkefølge.`,
tid:`<table><tr><th>Situasjon</th><th>Insertion-Sort</th></tr>
<tr><td>Beste (allerede sortert)</td><td>Θ(n)</td></tr>
<tr><td>Verste (baklengs sortert)</td><td>Θ(n²)</td></tr>
<tr><td>Gjennomsnitt (tilfeldig permutasjon)</td><td>Θ(n²)</td></tr>
<tr><td>Alle input samlet</td><td>O(n²) og Ω(n)</td></tr></table>`,
feil:["Å tro at O betyr «verste tilfelle» og Ω «beste tilfelle». Notasjon og tilfelle er uavhengige valg.","2ⁿ⁺¹ = O(2ⁿ) stemmer (konstant faktor 2), men 4ⁿ ≠ O(2ⁿ) fordi 4ⁿ/2ⁿ = 2ⁿ → ∞.","Å gange antall iterasjoner i ytre og indre løkke når indre løkke avhenger av ytre. Summer heller: Σ_{i=1}^{n} i = Θ(n²), men en indre løkke som dobler j går bare lg n ganger.","Å glemme at f = Θ(n²) og g = O(n³) gir f + g = Ω(n²) og O(n³), ikke Θ(n³)."],
eks:`<p><b>Oppgave:</b> Hva er kjøretiden?</p><pre>for i = 1 to n
    j = 1
    while j < n
        j = 2·j</pre>
<p><b>Løsning:</b> Den indre løkka dobler j til den når n, altså ⌈lg n⌉ runder. Den kjører n ganger. Totalt Θ(n lg n).</p>`,
usikker:""
},
{
id:"T02", f:"F2a", tittel:"Datastrukturer og hashing", kort:"Tabeller, lister, stakk, kø, hashtabeller, dynamiske tabeller",
status:"todo", kap:"CLRS 10.1–10.2, 11–11.3.1, 16 s. 460–463 (støttelitteratur)"
},
{
id:"T03", f:"F3", tittel:"Splitt og hersk og rekurrenser", kort:"Merge-Sort, Quicksort, Bisect, masterteoremet, rekursjonstrær",
status:"v1", kap:"CLRS 2.3, 4 (4.3–4.5), 7, App. C og D i heftet",
maal:["Løse rekurrenser med masterteoremet, rekursjonstrær, substitusjon og iterasjonsmetoden","Kjenne Merge-Sort, Quicksort, Randomized-Quicksort og binærsøk (Bisect)","Vite når splitt og hersk ikke har overlappende delproblemer (og memoisering ikke hjelper)"],
ide:`<p>Del problemet i delproblemer, løs dem rekursivt, kombiner. Kjøretiden blir en rekurrens T(n) = a·T(n/b) + f(n): a delproblemer av størrelse n/b, og f(n) arbeid for å dele og kombinere.</p>
<p><b>Masterteoremet</b> (CLRS 4. utg.) sammenligner f(n) med «vannskillet» n^(log_b a):</p>
<ol><li>f(n) = O(n^(log_b a − ε)) for en ε &gt; 0 ⇒ T(n) = Θ(n^(log_b a))</li>
<li>f(n) = Θ(n^(log_b a) · lgᵏ n) for k ≥ 0 ⇒ T(n) = Θ(n^(log_b a) · lgᵏ⁺¹ n)</li>
<li>f(n) = Ω(n^(log_b a + ε)) og a·f(n/b) ≤ c·f(n) for en c &lt; 1 ⇒ T(n) = Θ(f(n))</li></ol>
<p>Når masterteoremet ikke passer, for eksempel T(n) = T(n−1) + n eller T(n) = T(n/5) + T(4n/5) + n, bruk <b>iterasjon</b> (brett ut og summer) eller et <b>rekursjonstre</b> (summer arbeid per nivå × antall nivåer).</p>`,
pseudo:`MERGE-SORT(A, p, r)
1  if p ≥ r                      // høyst ett element
2      return
3  q = ⌊(p + r)/2⌋
4  MERGE-SORT(A, p, q)
5  MERGE-SORT(A, q + 1, r)
6  MERGE(A, p, q, r)             // Θ(n) fletting

MERGE(A, p, q, r)                 // med vaktposter ∞
1  L = ⟨A[p..q], ∞⟩;  R = ⟨A[q+1..r], ∞⟩;  i = 1;  j = 1
2  for k = p to r
3      if L[i] ≤ R[j]
4          A[k] = L[i]
5          i = i + 1
6      else A[k] = R[j]
7          j = j + 1

PARTITION(A, p, r)                // Lomuto, pivot = A[r]
1  x = A[r]
2  i = p − 1
3  for j = p to r − 1
4      if A[j] ≤ x
5          i = i + 1
6          bytt A[i] og A[j]
7  bytt A[i + 1] og A[r]
8  return i + 1

QUICKSORT(A, p, r)
1  if p < r
2      q = PARTITION(A, p, r)
3      QUICKSORT(A, p, q − 1)
4      QUICKSORT(A, q + 1, r)

BISECT(A, p, r, v)                // binærsøk i sortert A
1  if p ≤ r
2      q = ⌊(p + r)/2⌋
3      if v == A[q]
4          return q
5      elseif v < A[q]
6          return BISECT(A, p, q − 1, v)
7      else return BISECT(A, q + 1, r, v)
8  return NIL`,
tid:`<table><tr><th>Algoritme</th><th>Beste</th><th>Gjennomsnitt</th><th>Verste</th></tr>
<tr><td>Merge-Sort</td><td>Θ(n lg n)</td><td>Θ(n lg n)</td><td>Θ(n lg n)</td></tr>
<tr><td>Quicksort</td><td>Θ(n lg n)</td><td>Θ(n lg n)</td><td>Θ(n²)</td></tr>
<tr><td>Randomized-Quicksort</td><td colspan="2">forventet Θ(n lg n)</td><td>Θ(n²)</td></tr>
<tr><td>Bisect</td><td>Θ(1)</td><td>Θ(lg n)</td><td>Θ(lg n)</td></tr></table>
<p class="small muted">Vanlige rekurrenser: T = 2T(n/2) + n → Θ(n lg n). T = T(n/2) + 1 → Θ(lg n). T = T(n−1) + n → Θ(n²). T = 2T(n−1) + 1 → Θ(2ⁿ). T = 3T(n/2) + n → Θ(n^(lg 3)) ≈ Θ(n^1,585).</p>`,
feil:["Å glemme lgᵏ-faktoren i tilfelle 2: T = 4T(n/2) + n² lg n gir Θ(n² lg² n), ikke Θ(n² lg n).","Quicksort med Lomuto-partisjon på bare like elementer gir Θ(n²), og randomisering hjelper ikke, fordi alle pivoter er like.","Å bruke masterteoremet på T(n) = T(n−1) + …: b må være en konstant &gt; 1 som deler n.","Rekursjonstre med ujevn deling (n/5 og 4n/5): hvert fulle nivå koster n, og det er Θ(lg n) nivåer, så Θ(n lg n)."],
eks:`<p><b>Oppgave:</b> Løs T(n) = 2T(n/4) + √n · lg² n.</p>
<p><b>Løsning:</b> a = 2, b = 4, så n^(log₄ 2) = n^(1/2) = √n. f(n) = √n · lg² n = Θ(n^(1/2) lg² n), altså tilfelle 2 med k = 2. Svar: T(n) = Θ(√n · lg³ n).</p>`,
usikker:""
},
{
id:"T04", f:"F4", tittel:"Sortering i lineær tid og seleksjon", kort:"Ω(n lg n)-grensen, Counting-, Radix- og Bucket-Sort, Select",
status:"v1", kap:"CLRS 8, 9",
maal:["Forklare hvorfor sammenligningsbasert sortering er Ω(n lg n) i verste tilfelle (beslutningstre)","Kunne Counting-Sort, Radix-Sort og Bucket-Sort med antakelser og kjøretid","Vite hva stabil sortering er, og hvorfor Radix-Sort trenger det","Kjenne Randomized-Select (forventet lineær) og Select (verste tilfelle lineær)"],
ide:`<p>En sammenligningssortering kan modelleres som et <b>beslutningstre</b> med minst n! løvnoder. Høyden er da minst lg(n!) = Θ(n lg n). Ingen sammenligningssortering kan derfor være raskere enn Ω(n lg n) i verste tilfelle.</p>
<p>For å slå grensen må vi vite noe om nøklene. <b>Counting-Sort</b> forutsetter heltall i 0..k. <b>Radix-Sort</b> sorterer siffer for siffer, <i>minst signifikante først</i>, med en stabil sortering. <b>Bucket-Sort</b> forutsetter uniformt fordelte verdier i [0, 1).</p>
<p><b>Stabil</b>: like nøkler beholder innbyrdes rekkefølge. Counting-Sort er stabil fordi den siste løkka går <i>baklengs</i>.</p>
<p><b>Seleksjon</b> (finn i-te minste): Randomized-Select partisjonerer som Quicksort, men rekurserer bare på én side. Det gir forventet Θ(n). Select (median av medianer) garanterer Θ(n) i verste tilfelle.</p>`,
pseudo:`COUNTING-SORT(A, n, k)            // A[1..n] med verdier i 0..k
1  la B[1..n] og C[0..k] være nye tabeller
2  for i = 0 to k
3      C[i] = 0
4  for j = 1 to n
5      C[A[j]] = C[A[j]] + 1         // C[i] = antall like i
6  for i = 1 to k
7      C[i] = C[i] + C[i − 1]        // C[i] = antall ≤ i
8  for j = n downto 1                // baklengs ⇒ stabil
9      B[C[A[j]]] = A[j]
10     C[A[j]] = C[A[j]] − 1
11 return B

RADIX-SORT(A, n, d)
1  for i = 1 to d                    // siffer 1 = minst signifikante
2      sorter A stabilt på siffer i`,
tid:`<table><tr><th>Algoritme</th><th>Kjøretid</th><th>Antakelse / merknad</th></tr>
<tr><td>Counting-Sort</td><td>Θ(n + k)</td><td>heltall 0..k, stabil</td></tr>
<tr><td>Radix-Sort</td><td>Θ(d(n + k))</td><td>d siffer med k mulige verdier</td></tr>
<tr><td>Bucket-Sort</td><td>gj.sn. Θ(n), verste Θ(n²)</td><td>uniform i [0,1)</td></tr>
<tr><td>Randomized-Select</td><td>forventet Θ(n), verste Θ(n²)</td><td></td></tr>
<tr><td>Select</td><td>verste Θ(n)</td><td>median av medianer (grupper på 5)</td></tr></table>`,
feil:["Å kjøre den siste løkka i Counting-Sort forlengs. Resultatet blir fortsatt sortert, men ikke stabilt, og da virker ikke Radix-Sort.","Å starte Radix-Sort med mest signifikante siffer.","Å tro at k i Counting-Sort er antall elementer. k er største mulige verdi.","Å si at Ω(n lg n) gjelder alle sorteringer. Den gjelder bare sammenligningsbaserte."],
eks:`<p><b>Oppgave:</b> Radix-Sort på ⟨110, 011, 100, 001⟩. Hva er rekkefølgen etter andre runde?</p>
<p><b>Løsning:</b> Runde 1 (siste siffer, stabilt): 110, 100 (0) og så 011, 001 (1) ⇒ ⟨110, 100, 011, 001⟩. Runde 2 (midterste siffer): 100, 001 har 0 og 110, 011 har 1. Stabilt gir det ⟨100, 001, 110, 011⟩.</p>`,
usikker:""
},
{
id:"T05", f:"F5", tittel:"Heap og binære søketrær", kort:"Max-heap, prioritetskø, Heapsort, BST og høyde",
status:"v1", kap:"CLRS 6, 10.3, 12",
maal:["Kunne heap-egenskapen og operasjonene med kjøretid","Vite hvorfor Build-Max-Heap er O(n) og ikke Θ(n lg n)","Bruke binære søketrær: søk, min/maks, etterfølger, innsetting, sletting, inorder-gjennomgang","Vite at høyden h bestemmer BST-kjøretid, og at forventet høyde for tilfeldig bygd tre er Θ(lg n)"],
ide:`<p>En <b>binær heap</b> er et nesten komplett binærtre lagret i en tabell. Indeksene er Parent(i) = ⌊i/2⌋, Left(i) = 2i og Right(i) = 2i + 1. <b>Max-heap-egenskapen</b> er A[Parent(i)] ≥ A[i], så det største elementet ligger i roten.</p>
<p><b>Max-Heapify</b> lar et element «synke» ned til riktig plass, O(lg n). <b>Build-Max-Heap</b> kaller Max-Heapify fra ⌊n/2⌋ ned til 1. De fleste nodene ligger lavt og synker kort, så summen blir O(n).</p>
<p>Et <b>binært søketre</b> har venstre deltre ≤ x.key ≤ høyre deltre. Alle operasjoner er O(h). Inorder-gjennomgang gir nøklene sortert, Θ(n).</p>`,
pseudo:`MAX-HEAPIFY(A, i)
1  l = LEFT(i)
2  r = RIGHT(i)
3  if l ≤ A.heap-size and A[l] > A[i]
4      m = l
5  else m = i
6  if r ≤ A.heap-size and A[r] > A[m]
7      m = r
8  if m ≠ i
9      bytt A[i] og A[m]
10     MAX-HEAPIFY(A, m)

BUILD-MAX-HEAP(A, n)
1  A.heap-size = n
2  for i = ⌊n/2⌋ downto 1
3      MAX-HEAPIFY(A, i)

HEAPSORT(A, n)
1  BUILD-MAX-HEAP(A, n)
2  for i = n downto 2
3      bytt A[1] og A[i]
4      A.heap-size = A.heap-size − 1
5      MAX-HEAPIFY(A, 1)

ITERATIVE-TREE-SEARCH(x, k)
1  while x ≠ NIL and k ≠ x.key
2      if k < x.key
3          x = x.left
4      else x = x.right
5  return x

TREE-SEARCH(x, k)                 // rekursiv
1  if x == NIL or k == x.key
2      return x
3  if k < x.key
4      return TREE-SEARCH(x.left, k)
5  else return TREE-SEARCH(x.right, k)`,
tid:`<table><tr><th>Operasjon</th><th>Kjøretid</th></tr>
<tr><td>Max-Heapify, Insert, Extract-Max, Increase-Key</td><td>O(lg n)</td></tr>
<tr><td>Maximum</td><td>Θ(1)</td></tr>
<tr><td>Build-Max-Heap</td><td>O(n)</td></tr>
<tr><td>Heapsort</td><td>O(n lg n), ikke stabil, på stedet</td></tr>
<tr><td>BST: søk, min, maks, etterfølger, insert, delete</td><td>O(h). h er Θ(lg n) forventet, Θ(n) verst</td></tr>
<tr><td>Inorder-Tree-Walk</td><td>Θ(n)</td></tr></table>
<p class="small muted">En heap med høyde h har mellom 2ʰ og 2ʰ⁺¹ − 1 noder.</p>`,
feil:["Å si at Build-Max-Heap er Θ(n lg n). Det er en gyldig øvre grense, men ikke tett. Svaret er O(n).","Å tro at en max-heap er sortert. Bare forelder ≥ barn er garantert, ikke venstre ≤ høyre.","Å si at BST-søk er O(lg n) i verste tilfelle. Et ubalansert tre kan ha h = n.","Å gjøre min-heap om til max-heap med n innsettinger (O(n lg n)) når Build-Max-Heap gjør det på O(n)."],
eks:`<p><b>Oppgave:</b> Kjør Build-Max-Heap på A = ⟨4, 1, 3, 2, 16, 9, 10⟩.</p>
<p><b>Løsning:</b> n = 7, start på i = 3. i=3: 3 mot barna 9 og 10 ⇒ bytt med 10: ⟨4,1,10,2,16,9,3⟩. i=2: 1 mot 2 og 16 ⇒ bytt med 16: ⟨4,16,10,2,1,9,3⟩. i=1: 4 mot 16 og 10 ⇒ bytt med 16, så 4 mot 2 og 1 ⇒ ferdig: ⟨16,4,10,2,1,9,3⟩.</p>`,
usikker:""
},
{
id:"T06", f:"F6", tittel:"Dynamisk programmering", kort:"Delproblemgraf, memoisering, stavkutting, LCS, 0/1-ryggsekk",
status:"v1", kap:"CLRS 14.1, 14.3–14.4, App. E i heftet",
maal:["Kjenne kravene: optimal delstruktur og overlappende delproblemer","Skrive en rekursiv ligning og løse den med memoisering eller nedenfra-og-opp","Rekonstruere løsningen fra hjelpetabeller","Kunne stavkutting, LCS og 0/1-ryggsekk, og vite hvorfor Θ(nW) er pseudopolynomisk"],
ide:`<p>DP er splitt og hersk der delproblemene <b>overlapper</b>. Lagre svarene, så løses hvert delproblem bare én gang. Tenk på en <b>delproblemgraf</b>: noder er delproblemer, kanter er avhengigheter. Kjøretiden er omtrent antall noder × arbeid per node, altså antall kanter.</p>
<p>Oppskrift: (1) Definer delproblemet med parametere. (2) Skriv rekursiv ligning med basistilfeller. (3) Velg en rekkefølge der avhengighetene er løst først, eller memoiser. (4) Lagre valgene for å rekonstruere løsningen.</p>
<p><b>Stavkutting:</b> r(n) = max over 1 ≤ i ≤ n av (p(i) + r(n−i)), r(0) = 0.<br>
<b>LCS:</b> c[i,j] = 0 hvis i = 0 eller j = 0; c[i−1,j−1] + 1 hvis xᵢ = yⱼ; ellers max(c[i−1,j], c[i,j−1]).<br>
<b>0/1-ryggsekk:</b> K[i,w] = max(K[i−1,w], vᵢ + K[i−1, w−wᵢ]), der andre ledd bare gjelder når wᵢ ≤ w.</p>`,
pseudo:`MEMOIZED-CUT-ROD(p, n)
1  la r[0..n] være en ny tabell
2  for i = 0 to n
3      r[i] = −∞
4  return MEMOIZED-CUT-ROD-AUX(p, n, r)

MEMOIZED-CUT-ROD-AUX(p, n, r)
1  if r[n] ≥ 0                   // allerede regnet ut?
2      return r[n]
3  if n == 0
4      q = 0
5  else q = −∞
6      for i = 1 to n
7          q = max(q, p[i] + MEMOIZED-CUT-ROD-AUX(p, n − i, r))
8  r[n] = q
9  return q

LCS-LENGTH(X, Y, m, n)
1  la b[1..m, 1..n] og c[0..m, 0..n] være nye tabeller
2  for i = 1 to m
3      c[i, 0] = 0
4  for j = 0 to n
5      c[0, j] = 0
6  for i = 1 to m
7      for j = 1 to n
8          if X[i] == Y[j]
9              c[i, j] = c[i − 1, j − 1] + 1
10             b[i, j] = "↖"
11         elseif c[i − 1, j] ≥ c[i, j − 1]
12             c[i, j] = c[i − 1, j]
13             b[i, j] = "↑"
14         else c[i, j] = c[i, j − 1]
15             b[i, j] = "←"
16 return c og b`,
tid:`<table><tr><th>Problem</th><th>Delproblemer</th><th>Kjøretid</th></tr>
<tr><td>Stavkutting</td><td>n + 1</td><td>Θ(n²)</td></tr>
<tr><td>LCS</td><td>(m+1)(n+1)</td><td>Θ(mn)</td></tr>
<tr><td>0/1-ryggsekk</td><td>(n+1)(W+1)</td><td>Θ(nW), pseudopolynomisk</td></tr></table>`,
feil:["Å kalle Θ(nW) polynomisk. W tar bare lg W bits i input, så Θ(nW) er eksponentielt i inputstørrelsen.","Å memoisere en ren splitt og hersk-algoritme som Merge-Sort. Delproblemene overlapper ikke, så ingenting gjenbrukes.","Å bruke grådig valg på 0/1-ryggsekk. Det virker bare for fraksjonell ryggsekk.","Å glemme basistilfellene, for eksempel c[0, j] = 0, slik at tabellen leser udefinerte verdier."],
eks:`<p><b>Oppgave:</b> Finn LCS-lengden for X = ABCB og Y = BDCAB.</p>
<p><b>Løsning:</b> Fyll c-tabellen rad for rad. c[4,5] = 3, og én LCS er BCB (X: posisjon 2, 3, 4; Y: posisjon 1, 3, 5). Lengde 4 er umulig: hele ABCB måtte vært en delsekvens av Y, men etter A (posisjon 4) har Y bare B igjen.</p>`,
usikker:""
},
{
id:"T07", f:"F7", tittel:"Grådige algoritmer", kort:"Grådig valg, aktivitetsutvelgelse, fraksjonell ryggsekk, Huffman",
status:"todo", kap:"CLRS 15.1–15.3"
},
{
id:"T08", f:"F8", tittel:"Traversering av grafer", kort:"BFS, DFS, kantklassifisering, topologisk sortering, SCC",
status:"v1", kap:"CLRS 20, App. F i heftet",
maal:["Kjenne naboliste og nabomatrise med plassbruk og kjøretider","Spore BFS (d og π) og DFS (oppdagelses- og ferdigtid)","Klassifisere kanter (tre-, bak-, forover-, kryss-) og bruke parentesteoremet og hvit sti-teoremet","Kunne Topological-Sort og Strongly-Connected-Components"],
ide:`<p><b>BFS</b> bruker en FIFO-kø og finner korteste veier (antall kanter) fra s. <b>DFS</b> bruker rekursjon eller en LIFO-stakk og gir hver node en oppdagelsestid u.d og en ferdigtid u.f.</p>
<p><b>Parentesteoremet:</b> intervallene [u.d, u.f] og [v.d, v.f] er enten disjunkte eller nøstet. <b>Hvit sti-teoremet:</b> v blir etterkommer av u hvis og bare hvis det finnes en sti av hvite noder fra u til v når u oppdages.</p>
<p>En rettet graf har en sykel hvis og bare hvis DFS finner en <b>bakkant</b>. I en urettet graf finnes bare tre- og bakkanter.</p>
<p><b>Topologisk sortering</b> (bare for DAG-er): kjør DFS og list nodene i synkende ferdigtid. <b>SCC</b>: kjør DFS på G, så DFS på Gᵀ i synkende ferdigtid. Hvert tre i andre runde er én sterkt sammenhengende komponent.</p>`,
pseudo:`BFS(G, s)
1  for hver u ∈ G.V − {s}
2      u.color = WHITE
3      u.d = ∞
4      u.π = NIL
5  s.color = GRAY
6  s.d = 0
7  s.π = NIL
8  Q = ∅
9  ENQUEUE(Q, s)
10 while Q ≠ ∅
11     u = DEQUEUE(Q)
12     for hver v ∈ G.Adj[u]
13         if v.color == WHITE
14             v.color = GRAY
15             v.d = u.d + 1
16             v.π = u
17             ENQUEUE(Q, v)
18     u.color = BLACK

DFS(G)
1  for hver u ∈ G.V
2      u.color = WHITE
3      u.π = NIL
4  time = 0
5  for hver u ∈ G.V
6      if u.color == WHITE
7          DFS-VISIT(G, u)

DFS-VISIT(G, u)
1  time = time + 1
2  u.d = time
3  u.color = GRAY
4  for hver v ∈ G.Adj[u]
5      if v.color == WHITE
6          v.π = u
7          DFS-VISIT(G, v)
8  time = time + 1
9  u.f = time
10 u.color = BLACK

TOPOLOGICAL-SORT(G)
1  kall DFS(G) for å finne v.f for hver node v
2  når en node er ferdig, sett den inn først i en lenket liste
3  return den lenkede listen

STRONGLY-CONNECTED-COMPONENTS(G)
1  kall DFS(G) for å finne u.f for hver node u
2  lag Gᵀ (alle kanter snudd)
3  kall DFS(Gᵀ), og ta nodene i hovedløkka i synkende u.f
4  skriv ut hvert tre i DFS-skogen fra linje 3 som én komponent`,
tid:`<table><tr><th>Algoritme</th><th>Naboliste</th><th>Nabomatrise</th></tr>
<tr><td>BFS, DFS</td><td>Θ(V + E)</td><td>Θ(V²)</td></tr>
<tr><td>Topological-Sort</td><td>Θ(V + E)</td><td></td></tr>
<tr><td>Strongly-Connected-Components</td><td>Θ(V + E)</td><td></td></tr>
<tr><td>Plass</td><td>Θ(V + E)</td><td>Θ(V²)</td></tr></table>`,
feil:["Å sortere på oppdagelsestid i stedet for synkende ferdigtid i topologisk sortering.","Å tro at BFS finner korteste vei i vektet graf. Den teller bare kanter.","Å glemme at én ny kant kan slå sammen mange SCC-er. En rettet sti med n noder har n SCC-er, men blir én når du legger til kanten fra siste til første node.","En DAG med Hamilton-sti har nøyaktig én topologisk ordning. Stien tvinger fram hele rekkefølgen."],
eks:`<p><b>Oppgave:</b> Gitt kanter a→b, a→c, b→d, c→d. DFS fra a, naboer i alfabetisk rekkefølge. Gi (d, f) og en topologisk ordning.</p>
<p><b>Løsning:</b> a(1, 8), b(2, 5), d(3, 4), c(6, 7). Synkende f: a (8), c (7), b (5), d (4). Topologisk ordning: a, c, b, d.</p>`,
usikker:""
},
{
id:"T09", f:"F9", tittel:"Minimale spenntrær", kort:"Disjunkte mengder, Generic-MST, trygge kanter, Kruskal, Prim",
status:"v1", kap:"CLRS 19.1, 19.3, 21",
maal:["Kjenne disjunkte mengder med skoger: Make-Set, Find-Set (stikomprimering), Union (union by rank)","Forklare Generic-MST: lett kant over et snitt som respekterer A er trygg","Kunne Kruskal og Prim med kjøretider","Vite hva som skjer på ikke-sammenhengende grafer"],
ide:`<p><b>Generic-MST</b> bygger en kantmengde A som alltid er en delmengde av et MST. En kant er <b>trygg</b> hvis den er en <i>lett kant</i> (lavest vekt) over et snitt (S, V−S) som <i>respekterer</i> A, det vil si at ingen kant i A krysser snittet.</p>
<p><b>Kruskal</b> sorterer kantene og legger til den letteste kanten som ikke lager sykel. Sykelsjekken gjøres med disjunkte mengder. <b>Prim</b> vokser ett tre fra en rot og legger alltid til den letteste kanten ut av treet, med en min-prioritetskø over nøkkelverdier.</p>
<p><b>Disjunkte mengder:</b> Find-Set med <i>stikomprimering</i> lar alle noder på stien peke direkte til roten. Sammen med union by rank blir m operasjoner O(m·α(n)), praktisk talt lineært.</p>`,
pseudo:`MAKE-SET(x)
1  x.p = x
2  x.rank = 0

UNION(x, y)
1  LINK(FIND-SET(x), FIND-SET(y))

LINK(x, y)
1  if x.rank > y.rank
2      y.p = x
3  else x.p = y
4      if x.rank == y.rank
5          y.rank = y.rank + 1

FIND-SET(x)
1  if x ≠ x.p
2      x.p = FIND-SET(x.p)         // stikomprimering
3  return x.p

MST-KRUSKAL(G, w)
1  A = ∅
2  for hver node v ∈ G.V
3      MAKE-SET(v)
4  la E′ være en liste med kantene i G.E
5  sorter E′ stigende etter vekt w
6  for hver kant (u, v) i E′, i sortert rekkefølge
7      if FIND-SET(u) ≠ FIND-SET(v)
8          A = A ∪ {(u, v)}
9          UNION(u, v)
10 return A

MST-PRIM(G, w, r)
1  for hver u ∈ G.V
2      u.key = ∞
3      u.π = NIL
4  r.key = 0
5  Q = ∅                             // min-prioritetskø på key
6  for hver u ∈ G.V
7      INSERT(Q, u)
8  while Q ≠ ∅
9      u = EXTRACT-MIN(Q)
10     for hver v ∈ G.Adj[u]
11         if v ∈ Q and w(u, v) < v.key
12             v.π = u
13             v.key = w(u, v)
14             DECREASE-KEY(Q, v, w(u, v))`,
tid:`<table><tr><th>Algoritme</th><th>Kjøretid</th></tr>
<tr><td>Kruskal</td><td>O(E lg V)</td></tr>
<tr><td>Prim, binærheap</td><td>O(E lg V)</td></tr>
<tr><td>Prim, Fibonacci-heap</td><td>O(E + V lg V)</td></tr>
<tr><td>m operasjoner på disjunkte mengder</td><td>O(m·α(n))</td></tr></table>`,
feil:["Å tro at Prim finner et spenntre for en ikke-sammenhengende graf. Den dekker bare komponenten til roten. Kruskal gir en minimal spennskog.","Å bytte w(u, v) med u.key + w(u, v) i Prim. Da blir algoritmen Dijkstra og gir et korteste-vei-tre, ikke nødvendigvis et MST.","Å si at snittet må respektere hele grafen. Det er A (kantene valgt så langt) som ikke kan krysse snittet.","Å glemme at MST-et er unikt når alle vekter er forskjellige."],
eks:`<p><b>Oppgave:</b> Kanter: a–b 1, b–c 2, a–c 3, c–d 4, b–d 5. Kjør Kruskal.</p>
<p><b>Løsning:</b> Ta a–b (1) og b–c (2). Hopp over a–c (3), fordi a og c allerede er i samme mengde. Ta c–d (4). Hopp over b–d (5). MST har vekt 1 + 2 + 4 = 7.</p>`,
usikker:""
},
{
id:"T10", f:"F10", tittel:"Korteste vei fra én til alle", kort:"Relax, Bellman-Ford, DAG-Shortest-Paths, Dijkstra",
status:"v1", kap:"CLRS 22.1–22.3",
maal:["Kjenne varianter, negative sykler og korteste-vei-tre","Bruke Relax og egenskapene (trekantulikhet, øvre grense, konvergens, sti-relaksering)","Kunne Bellman-Ford, DAG-Shortest-Paths og Dijkstra med krav og kjøretid","Se sammenhengen med DP: DAG-SP er DP på delproblemgrafen"],
ide:`<p>Alle algoritmene bruker <b>Relax(u, v, w)</b>: hvis v.d &gt; u.d + w(u, v), sett v.d = u.d + w(u, v) og v.π = u. Forskjellen er <i>rekkefølgen</i> kantene relakseres i.</p>
<p><b>Sti-relaksering:</b> relakseres kantene på en korteste sti s → … → v i rekkefølge (med andre relakseringer imellom), blir v.d riktig. <b>Bellman-Ford</b> relakserer alle kanter V − 1 ganger, slik at alle stier med ≤ V − 1 kanter dekkes. En ekstra runde avslører negative sykler som kan nås fra s.</p>
<p><b>DAG-Shortest-Paths</b> relakserer i topologisk rekkefølge, én gang per kant. <b>Dijkstra</b> er grådig: plukk noden med minst d og relakser kantene ut. Det krever ikke-negative vekter. Med en negativ kant kan en node som allerede er tatt ut, senere få et lavere estimat.</p>`,
pseudo:`INITIALIZE-SINGLE-SOURCE(G, s)
1  for hver v ∈ G.V
2      v.d = ∞
3      v.π = NIL
4  s.d = 0

RELAX(u, v, w)
1  if v.d > u.d + w(u, v)
2      v.d = u.d + w(u, v)
3      v.π = u

BELLMAN-FORD(G, w, s)
1  INITIALIZE-SINGLE-SOURCE(G, s)
2  for i = 1 to |G.V| − 1
3      for hver kant (u, v) ∈ G.E
4          RELAX(u, v, w)
5  for hver kant (u, v) ∈ G.E
6      if v.d > u.d + w(u, v)
7          return FALSE              // negativ sykel
8  return TRUE

DAG-SHORTEST-PATHS(G, w, s)
1  sorter nodene i G topologisk
2  INITIALIZE-SINGLE-SOURCE(G, s)
3  for hver u ∈ G.V, i topologisk rekkefølge
4      for hver v ∈ G.Adj[u]
5          RELAX(u, v, w)

DIJKSTRA(G, w, s)
1  INITIALIZE-SINGLE-SOURCE(G, s)
2  S = ∅
3  Q = ∅                             // min-prioritetskø på d
4  for hver u ∈ G.V
5      INSERT(Q, u)
6  while Q ≠ ∅
7      u = EXTRACT-MIN(Q)
8      S = S ∪ {u}
9      for hver v ∈ G.Adj[u]
10         RELAX(u, v, w)
11         if RELAX endret v.d
12             DECREASE-KEY(Q, v, v.d)`,
tid:`<table><tr><th>Algoritme</th><th>Krav</th><th>Kjøretid</th></tr>
<tr><td>Bellman-Ford</td><td>alle vekter, oppdager negative sykler</td><td>O(VE)</td></tr>
<tr><td>DAG-Shortest-Paths</td><td>asyklisk graf</td><td>Θ(V + E)</td></tr>
<tr><td>Dijkstra, binærheap</td><td>w ≥ 0</td><td>O((V + E) lg V)</td></tr>
<tr><td>Dijkstra, Fibonacci-heap</td><td>w ≥ 0</td><td>O(E + V lg V)</td></tr>
<tr><td>Dijkstra, usortert tabell</td><td>w ≥ 0</td><td>O(V²)</td></tr></table>`,
feil:["Å bruke Dijkstra med negative kanter. Det kan gi feil svar selv uten negative sykler.","Å tro at Bellman-Ford finner alle negative sykler. Den finner bare dem som kan nås fra s.","Lengste vei: å negere vektene virker i en DAG, men i generelle grafer blir positive sykler negative sykler. Lengste enkle sti er NP-hard.","Korteste vei fra alle til ett mål t: snu alle kanter og kjør én gang fra t."],
eks:`<p><b>Oppgave:</b> s→a (4), s→b (1), b→a (2), a→c (1). Kjør Dijkstra fra s.</p>
<p><b>Løsning:</b> Ta ut s: a.d = 4, b.d = 1. Ta ut b: a.d = min(4, 1+2) = 3. Ta ut a: c.d = 4. Ta ut c. Svar: s 0, b 1, a 3, c 4. Verdiene a.d tok: ∞, 4, 3.</p>`,
usikker:""
},
{
id:"T11", f:"F11", tittel:"Korteste vei fra alle til alle", kort:"Slow-APSP, Floyd-Warshall, Transitive-Closure, forgjengermatrise",
status:"v1", kap:"CLRS 23.2 (Slow-APSP fra 23.1 forekommer på eksamen)",
maal:["Bruke forgjengermatrisen Π til å skrive ut stier","Kunne Floyd-Warshall og rekursjonen bak","Kunne Transitive-Closure og varianter (telle stier, oddetallssykler o.l.)"],
ide:`<p><b>Floyd-Warshall</b> er DP over hvilke noder som er lov som mellomnoder. d⁽ᵏ⁾ᵢⱼ er korteste vei fra i til j med mellomnoder bare i {1, …, k}:</p>
<p>d⁽ᵏ⁾ᵢⱼ = min(d⁽ᵏ⁻¹⁾ᵢⱼ, d⁽ᵏ⁻¹⁾ᵢₖ + d⁽ᵏ⁻¹⁾ₖⱼ), med d⁽⁰⁾ᵢⱼ = w(i, j).</p>
<p>Negative kanter er lov, men ikke negative sykler. En negativ verdi på diagonalen avslører en negativ sykel. <b>Transitive-Closure</b> er samme mønster med ∨ og ∧ i stedet for min og +.</p>
<p><b>Slow-APSP</b> (matrise-«multiplikasjon») regner l⁽ᵐ⁾ᵢⱼ, korteste vei med høyst m kanter: l⁽ᵐ⁾ᵢⱼ = minₖ(l⁽ᵐ⁻¹⁾ᵢₖ + wₖⱼ).</p>`,
pseudo:`FLOYD-WARSHALL(W, n)
1  D⁽⁰⁾ = W
2  for k = 1 to n
3      la D⁽ᵏ⁾ = (dᵢⱼ⁽ᵏ⁾) være en ny n × n-matrise
4      for i = 1 to n
5          for j = 1 to n
6              dᵢⱼ⁽ᵏ⁾ = min(dᵢⱼ⁽ᵏ⁻¹⁾, dᵢₖ⁽ᵏ⁻¹⁾ + dₖⱼ⁽ᵏ⁻¹⁾)
7  return D⁽ⁿ⁾

FLOYD-WARSHALL′(W, n)             // én matrise D, pluss forgjengere Π
1  D = W;  Π = forgjengere for direkte kanter
2  for k = 1 to n
3      for i = 1 to n
4          for j = 1 to n
5              if dᵢⱼ > dᵢₖ + dₖⱼ
6                  dᵢⱼ = dᵢₖ + dₖⱼ
7                  πᵢⱼ = πₖⱼ
8  return D og Π

TRANSITIVE-CLOSURE(G, n)
1  la T⁽⁰⁾ = (tᵢⱼ⁽⁰⁾) være en ny n × n-matrise
2  for i = 1 to n
3      for j = 1 to n
4          if i == j or (i, j) ∈ G.E
5              tᵢⱼ⁽⁰⁾ = 1
6          else tᵢⱼ⁽⁰⁾ = 0
7  for k = 1 to n
8      la T⁽ᵏ⁾ = (tᵢⱼ⁽ᵏ⁾) være en ny n × n-matrise
9      for i = 1 to n
10         for j = 1 to n
11             tᵢⱼ⁽ᵏ⁾ = tᵢⱼ⁽ᵏ⁻¹⁾ ∨ (tᵢₖ⁽ᵏ⁻¹⁾ ∧ tₖⱼ⁽ᵏ⁻¹⁾)
12 return T⁽ⁿ⁾`,
tid:`<table><tr><th>Algoritme</th><th>Kjøretid</th></tr>
<tr><td>Floyd-Warshall, Transitive-Closure</td><td>Θ(V³)</td></tr>
<tr><td>Slow-APSP (én «multiplikasjon» per m)</td><td>Θ(V³) per steg, Θ(V⁴) totalt</td></tr>
<tr><td>Alternativ: Dijkstra fra hver node (w ≥ 0)</td><td>O(V E lg V) med binærheap</td></tr></table>`,
feil:["Å ha k innerst i løkkene. k (tillatte mellomnoder) må være ytterst.","Å tro at Floyd-Warshall tåler negative sykler. Den krever at det ikke finnes noen.","Å blande l⁽ᵐ⁾ (høyst m kanter) i Slow-APSP med d⁽ᵏ⁾ (mellomnoder ≤ k) i Floyd-Warshall."],
eks:`<p><b>Oppgave:</b> Kanter 1→2 (1), 2→3 (3), 1→3 (5), 3→4 (1). Hva er d⁽²⁾₁₃ og d⁽³⁾₁₄?</p>
<p><b>Løsning:</b> d⁽⁰⁾₁₃ = 5. Med node 2 tillatt: 1→2→3 = 4, så d⁽²⁾₁₃ = 4. d⁽³⁾₁₄: 1→…→3→4 = 4 + 1 = 5.</p>`,
usikker:""
},
{
id:"T12", f:"F12", tittel:"Maksimal flyt", kort:"Restnett, flytforøkende stier, Ford-Fulkerson, Edmonds-Karp, min-snitt",
status:"v1", kap:"CLRS 24",
maal:["Kjenne flytnett, kapasitets- og bevaringskravet, antiparallelle kanter, flere kilder og sluk","Regne restkapasiteter og finne flytforøkende stier, også via bakoverkanter","Kunne maks-flyt/min-snitt-teoremet og heltallsteoremet","Redusere problemer (bipartitt matching m.m.) til maks flyt"],
ide:`<p><b>Restnettet</b> G_f viser hvor mye mer flyt vi kan sende. For en kant (u, v) ∈ E er c_f(u, v) = c(u, v) − f(u, v) (mer framover), og c_f(v, u) = f(u, v) (vi kan <i>oppheve</i> flyt).</p>
<p>En <b>flytforøkende sti</b> er en s–t-sti i G_f. Send flaskehalsen langs den. <b>Ford-Fulkerson</b> gjentar til ingen sti finnes. <b>Edmonds-Karp</b> velger alltid korteste sti (BFS, færrest kanter).</p>
<p><b>Maks-flyt/min-snitt:</b> f er maksimal ⇔ G_f har ingen forøkende sti ⇔ |f| = c(S, T) for et snitt. Etter siste runde er S = nodene som kan nås fra s i G_f. <b>Heltallsteoremet:</b> med heltallskapasiteter gir Ford-Fulkerson en maksimal flyt der all flyt er heltall. Andre maksimale flyter kan likevel ha brøkverdier.</p>
<p>Modellering: antiparallelle kanter fjernes ved å dele den ene med en ny node. Flere kilder og sluk får en superkilde og et supersluk med uendelig kapasitet. Bipartitt matching: s → venstre, venstre → høyre, høyre → t, alle med kapasitet 1.</p>`,
pseudo:`FORD-FULKERSON-METHOD(G, s, t)
1  sett flyten f til 0
2  while det finnes en forøkende sti p i restnettet G_f
3      øk flyten f langs p
4  return f

FORD-FULKERSON(G, s, t)
1  for hver kant (u, v) ∈ G.E
2      (u, v).f = 0
3  while det finnes en sti p fra s til t i restnettet G_f
4      c_f(p) = min{ c_f(u, v) : (u, v) er på p }
5      for hver kant (u, v) på p
6          if (u, v) ∈ G.E
7              (u, v).f = (u, v).f + c_f(p)
8          else (v, u).f = (v, u).f − c_f(p)    // opphev flyt
9  return f
// Edmonds-Karp: finn p med BFS i G_f`,
tid:`<table><tr><th>Algoritme</th><th>Kjøretid</th></tr>
<tr><td>Ford-Fulkerson (heltall)</td><td>O(E·|f*|)</td></tr>
<tr><td>Edmonds-Karp</td><td>O(V E²)</td></tr>
<tr><td>Bipartitt matching via Ford-Fulkerson</td><td>O(V E)</td></tr></table>`,
feil:["Å glemme bakoverkantene i restnettet. Da kan algoritmen sette seg fast før maks flyt.","Å tro at alle maksimale flyter er heltallige når kapasitetene er det. Teoremet sier bare at det <i>finnes</i> en, og at Ford-Fulkerson finner den.","Å regne snittkapasitet med kanter fra T til S. Bare kanter fra S til T teller.","Edmonds-Karp velger korteste sti i antall kanter, ikke etter kapasitet."],
eks:`<p><b>Oppgave:</b> Kant (u, v) har c = 5 og f = 3. Det finnes ingen kant (v, u). Hva er restkapasitetene?</p>
<p><b>Løsning:</b> c_f(u, v) = 5 − 3 = 2 og c_f(v, u) = 3. Finnes det også en kant (v, u) i G, kommer den kapasiteten i tillegg, så les alltid figuren nøye.</p>`,
usikker:""
},
{
id:"T13", f:"F13–14", tittel:"NP-kompletthet og reduksjoner", kort:"P, NP, co-NP, NP-hard, NPC, reduksjonsretning, kjente NPC-problemer",
status:"v1", kap:"CLRS 34.1–34.5, App. B og E i heftet",
maal:["Kjenne P, NP, co-NP, NP-hard og NP-komplett, og den vanlige hypotesen P ≠ NP","Bruke reduksjoner riktig vei: kjent vanskelig A ≤ₚ nytt problem B","Kunne definisjonene av CIRCUIT-SAT, SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM","Vite hvorfor 0/1-ryggsekk med Θ(nW) ikke er polynomisk"],
ide:`<p><b>P:</b> beslutningsproblemer som kan løses i polynomisk tid. <b>NP:</b> ja-svar kan <i>verifiseres</i> i polynomisk tid gitt et sertifikat. <b>co-NP:</b> nei-svar kan verifiseres. <b>NP-hard:</b> alle problemer i NP kan reduseres til det. <b>NP-komplett:</b> NP-hard <i>og</i> i NP.</p>
<p><b>Reduksjonsretning:</b> A ≤ₚ B betyr at A kan løses med B. B er da minst like vanskelig som A. For å vise at B er vanskelig, reduser et kjent NPC-problem <i>til</i> B. For å vise at B er lett, reduser B til et lett problem.</p>
<p>Bevis for NPC: (1) B ∈ NP (gi en sertifikatsjekker). (2) Velg kjent NPC-problem A. (3) Lag en polynomisk transformasjon x ↦ f(x). (4) Vis at x ∈ A ⇔ f(x) ∈ B.</p>
<p>Reduksjonskjeden i boka: CIRCUIT-SAT → SAT → 3-CNF-SAT → CLIQUE → VERTEX-COVER → HAM-CYCLE → TSP, og 3-CNF-SAT → SUBSET-SUM. Ifølge pensumheftet kreves ikke bevisdetaljene, men du må kunne definisjonene.</p>`,
pseudo:`// Mal for NP-kompletthetsbevis for B
1  Vis B ∈ NP: gitt sertifikat y, sjekk i polynomisk tid
2  Velg kjent NPC-problem A
3  Gitt instans x av A, konstruer f(x) av B i polynomisk tid
4  Vis: x er ja-instans av A  ⇔  f(x) er ja-instans av B

// Eksempel: HAM-PATH ≤ₚ «spenntre med ≤ 2 løvnoder»
//   Et spenntre med ≤ 2 løv er en sti som innom alle noder,
//   altså en Hamilton-sti. Bruk samme graf: f(G) = G.`,
tid:`<table><tr><th>Problem</th><th>Ja-instans</th></tr>
<tr><td>SAT / 3-CNF-SAT</td><td>formelen (3-CNF: hver klausul har 3 literaler) kan oppfylles</td></tr>
<tr><td>CLIQUE</td><td>G har en klikk med k noder</td></tr>
<tr><td>VERTEX-COVER</td><td>G har en nodemengde med k noder som dekker alle kanter</td></tr>
<tr><td>HAM-CYCLE</td><td>G har en sykel innom hver node nøyaktig én gang</td></tr>
<tr><td>TSP</td><td>en tur innom alle byer med kostnad ≤ k</td></tr>
<tr><td>SUBSET-SUM</td><td>en delmengde av S summerer til t</td></tr></table>`,
feil:["Å redusere feil vei: å redusere det nye problemet til SUBSET-SUM sier ingenting om hvor vanskelig det er.","Å glemme å vise B ∈ NP når oppgaven ber om NP-komplett (ikke bare NP-hard).","Å kalle optimaliseringsproblemer NP-komplette. NPC gjelder beslutningsproblemer, optimeringsversjonen er NP-hard.","Å anta at «ligner på et NPC-problem» betyr vanskelig. Graf-homomorfi til K₃,₃ er for eksempel bare tosidighetstesting."],
eks:`<p><b>Oppgave:</b> Er «finnes en spilleliste med total lengde nøyaktig T?» vanskelig?</p>
<p><b>Løsning:</b> Ja, det er SUBSET-SUM i forkledning. Reduser SUBSET-SUM ≤ₚ spilleliste ved å la hvert tall bli en sanglengde og t bli T. Problemet ligger i NP (sjekk summen). Med små T går det likevel an å løse det pseudopolynomisk med DP, slik som ryggsekk.</p>`,
usikker:""
},
{
id:"T14", f:"(F1/kap. 25)", tittel:"Stabil matching", kort:"Gale-Shapley, blokkerende par, hvem som får sitt beste valg",
status:"todo", kap:"CLRS 25.2 (usikker pensumplassering)"
}
];
