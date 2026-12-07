# TODO

Eksamen: onsdag 09.12.2026 kl. 15:00 (4 t, kode E: ingen hjelpemidler).

## Versjon 1 (05.12) – ferdig
- [x] Oppsett som ligner TTK4155-siden: toppmeny, sidemeny, mestringskart, mørk modus, søk, mobilmeny
- [x] Pensum, eksamensform og hjelpemidler
- [x] Eksamensanalyse av 7 eksamener (2022-des til 2026-aug), per tema og oppgavetype
- [x] Teori og quiz for T01, T03, T04, T05, T06, T08, T09, T10, T11, T12, T13 (71 spørsmål, forklaring på hvert alternativ)
- [x] Formelark med kjøretider
- [x] Øvingsplan 05.12–09.12 med avkrysning
- [x] Gamle eksamensoppgaver: lenker og egen oppgaveoversikt
- [x] Fremdrift lagret i localStorage (quiz, plan, «lest»)

## Versjon 2 (05.12) – ferdig
- [x] Resten av pensum: T02 datastrukturer/hashing, T07 grådighet (Huffman), T14 stabil matching (91 spørsmål totalt)
- [x] app.js med utvidelsespunkter (EXT/APP), så nye funksjoner kan ligge i egne filer

## Versjon 3 (05.12) – ferdig
- [x] 11 oppgavegeneratorer (js/gen.js): masterteoremet, løkker, Radix, Build-Max-Heap, Huffman, topologisk sortering, Dijkstra, Bellman-Ford, Floyd-Warshall, restkapasitet, maks flyt. Fasit regnes ut av koden og er stresstestet (3000 runder per generator).

## Versjon 4 (05.12) – ferdig
- [x] Eksamenssimulator (js/sim.js): full (20 × 5 %, 4 t) og kort (10 × 10 %, 2 t), trukket fra banken og generatorene etter eksamensanalysen, 7 egne designoppgaver med rettenøkkel, historikk

## Versjon 5 (05.12) – ferdig
- [x] Visualiseringer (js/vis.js): BFS, DFS, Dijkstra, Prim, Kruskal, Build-Max-Heap og Edmonds-Karp (med min-snitt), steg for steg, med «Nye tall»

## Versjon 6 (05.12) – ferdig
- [x] Fremdrift (js/ekstra.js): mestring per tema, «Anbefalt nå» vektet etter eksamensandel, eksport/import/nullstilling
- [x] Ordliste norsk–engelsk (76 begreper)
- [x] Øvingsplanen bruker nå alle temaer og verktøyene

## Versjon 7 (05.12) – ferdig
- [x] Ny gjennomgang av fagsiden: lysark F1–F14, øvingssiden (temaplan), FAQ (eksamensråd), eksamenene 2023-aug, 2019-nov og 2018-des. Notater i notater/forelesninger.md.
- [x] Mer teori på alle 14 temaer (js/data-teori-3.js): «Mer teori», «Må kunne»-liste og typiske eksamensspørsmål med svar
- [x] Eksamensråd fra FAQ-en på teorisiden
- [x] 3 eksamener til i analysen og oppgaveoversikten (10 totalt, 2018–2026)

## Versjon 8 (05.12) – ferdig
- [x] «Fra læreboka» på alle 14 temaer (js/data-teori-4.js), sjekket mot CLRS 4. utg.: teoremer, lemmaer og detaljer fra delkapitlene i pensum
- [x] Rettet hashing-begrep til «uavhengig uniform hashing» (4. utg.) og fjernet perfekt hashing (ikke i 4. utg.)
- [x] «Fra øvingene» på alle temaer og 58 nye quizspørsmål bygget på øvingene i INGInious (js/data-ovinger.js), 149 spørsmål totalt
- [x] Stabil matching plassert under F7 (øving 7 viser til CLRS 25.2)
- Kompendiet (Haugum 2018) bygger på 3. utg. og et eldre pensum. Det er bare skummet, ikke brukt som kilde.

## Versjon 9 (06.12) – ferdig
- [x] Ny side «Kodevisualisering» under Øv (`js/kode.js`): 25 visualiseringer som kjører pseudokoden fra teorisidene linje for linje (aktiv linje markert) og viser tabeller, grafer, trær, tabeller for DP, kallstakk og variabler.
- [x] Dekker all pseudokode i T01–T12 og T14 (T13 har bare en bevismal, ingen algoritme).
- [x] Egne tall eller tilfeldige tall for tabellbaserte algoritmer; faste CLRS-eksempler for grafene (BFS, DFS, Bellman-Ford, Dijkstra, Floyd-Warshall, flyt).
- [x] Knapper «▶ Navn» under pseudokoden på hver teoriside lenker til riktig visualisering.
- [x] Testet: alle linjenumre finnes i teorien, 25 tilfeldige kjøringer per algoritme uten feil, regresjon 29 ruter i lys/mørk.

## Versjon 10 (06.12) – ferdig
- [x] Kodevisualiseringen er utvidet med 48 funksjoner og algoritmer fra øvingene (`js/kode-2.js` for øving 1–7, `js/kode-3.js` for øving 2b og 8–13), til sammen 73 visualiseringer.
- [x] Med: alle programmeringsoppgavene med en algoritme i (f.eks. max_permutations, sort med stakker, find_maximum, largest_cuboid, k_largest, flexradix, search_tree/build_tree, string_match, longest_repeated_substring, sheet_cutting, find_path, longest_decreasing_subsequence, encoding/encode, build_decision_tree, resolve_and_install, detect_envy_cycle, shortest_road, disjunkte mengder, find_clusters, check, power_grid, building_time, least_energy, earliest_arrival, general_floyd_warshall, schulze_method, allocate, verify_ham_cycle, take_pieces, verify_tsp) og algoritmene øvingene viser til (Bucket-Sort, Quicksort, Randomized-Select, Heapsort, prioritetskø, Tree-Insert, Dual-Sort, Recursive-Activity-Selector, Topological-Sort, SCC, Dag-Shortest-Paths, ryggsekkvariantene, mynter, brønnbygging, rutenettraversering).
- [x] Pseudokoden for øvingsfunksjonene er skrevet med egne ord og egne eksempler; ingen oppgavetekst er kopiert.
- [x] Øvingsfunksjonene er merket «Øving N», står under «fra øvingene» i velgeren og lenkes fra «Fra øvingene» på teorisidene.
- [x] Hver visualisering sjekker svaret sitt mot en enkel referanseløsning (intern feil hvis de er uenige); testet med 25 tilfeldige kjøringer per algoritme.
- Ikke med: Can-Escape (labyrint) og New-SSSP, fordi pseudokoden bare finnes som bilde i øvingen, og ren Edmonds-Karp (max_flow), som allerede er dekket av Ford-Fulkerson.

## Versjon 13 (07.12) – ferdig
- [x] Oppgavegeneratorer for T13: hva følger av en reduksjon, sjekk et sertifikat (HAM-CYCLE, VERTEX-COVER, SUBSET-SUM), oppfyll en 3-CNF-formel, og minste nodedekning / største uavhengige mengde / største klikk.
- [x] Oppgavegeneratorer for T14: Gale-Shapley-resultat, blokkerende par og antall frierier. Gale-Shapley er testet mot alle perfekte matchinger (stabil og frier-optimal).

## Versjon 12 (06.12) – ferdig
- [x] Egen side «Kjøretider» under Øv: alle funksjonene fra teorien med beste, gjennomsnitt og verste kjøretid og krav, i samme rekkefølge som teorien.

## Versjon 11 (06.12) – ferdig
- [x] Gikk gjennom pseudokoden på alle forelesningslysarkene (F1, F2a, F3–F13) og la til det som manglet i kodevisualiseringen (`js/kode-4.js`, merket «Forelesning N»): stakk (Stack-Empty/Push/Pop), dobbeltlenket liste (List-Search/Prepend/Insert/Delete), direkte adressering, Multipop, Table-Insert, Randomized-Quicksort, Randomized-Select, Select med Partition-Around, Xidar-Non-Sort og Unstable-Non-Sort, Heap-Selection-Sort (begge variantene), naiv Cut-Rod, Bottom-Up-Cut-Rod, Print-LCS, Knapsack og Knapsack′, Decode-PFC, Traverse og Traverse′, Connected-Components og Same-Component, Print-All-Pairs-Shortest-Path, Find-Path via beslutning, Find-Shortest-Path og Find-Shortest-Weighted-Path, Verify-Short-Path og Verify-Long-Path. I tillegg bipartitt matching og traversering med kø/stakk/prioritetskø, som lysarkene bare viser med figurer.
- [x] Prosedyrer som fantes fra før, er skrevet om så linjeinndelingen og navnene følger lysarkene (en ting per linje), både i teorien og i visualiseringene: Enqueue/Dequeue, kjedet hashing, Merge-Sort og Merge (med vaktposter, nå også steg for steg), Partition, Quicksort, Bisect, Counting-Sort, Bucket-Sort, Max-Heapify (med m), Build-Max-Heap, prioritetskøen (Max-Heap-Maximum/Extract-Max/Increase-Key/Insert), Tree-Search (iterativ og rekursiv), Tree-Insert, Memoized-Cut-Rod, LCS-Length med b-tabell, Greedy-Activity-Selector, Rec-Act-Sel, Huffman, BFS, DFS og DFS-Visit, Topological-Sort, disjunkte mengder, Kruskal, Prim, Initialize-Single-Source, Relax, Bellman-Ford, Dag-Shortest-Paths, Dijkstra (med Decrease-Key), Floyd-Warshall og Floyd-Warshall′ med Π, Transitive-Closure og Ford-Fulkerson.
- [x] Lysarkene ble lest for struktur (navn, parametere, linjer); teksten i pseudokoden er skrevet med egne ord.
- Avvik: Find-Path har fått et basistilfelle (s == t), som lysarkene ikke viser. LCS-Length og Merge-Sort bruker ≥ (lysarkteksten var uleselig der, så CLRS er fulgt). Generiske maler (Divide-and-Conquer, Greedy, Generic-MST, Ford-Fulkerson-Method) og Rolling-Hash er ikke visualisert.

## Mulige forbedringer senere
- [ ] Flere designoppgaver i simulatoren
- [ ] Flere generatorer (DFS-tider, LCS-tabell, Huffman-kodelengde, Gale-Shapley)
- [ ] Lese eksamener eldre enn 2018
- [ ] Lage quizspørsmål av de typiske eksamensspørsmålene
- [ ] Pensumheftets appendikser (B–F) er ikke lest

## Droppet
- Kodearena: eksamen har ikke programmering (fagsiden).

## Usikkert / sjekk
- Vekter for 2025-aug, 2024-aug, 2023-aug, 2022-des, 2019-nov og 2018-des er antatt like.
- 2018-des oppg. 17 (rekursiv «Beta»): oppsummeringen av løsningsforslaget var uklar, så svaret er ikke gjengitt.
- Stabil matching: øving 7 viser til CLRS 25.2, så temaet hører til F7.
