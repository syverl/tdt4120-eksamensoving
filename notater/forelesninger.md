# Notater fra algdat-sidene (lest 2026-12-05, runde 2)

## Kilder lest
- Lysark «kort» for forelesning 1, 3–10, 12, 14 og fulle lysark for 11 og 13 (algdat.idi.ntnu.no/lysark/forelesnNN[_kort].pdf)
- Øvingssiden: 14 øvinger, temaene følger forelesningene, 7 må godkjennes høsten 2026. Oppgavene ligger i INGInious (krever innlogging) og er ikke lest.
- FAQ: svar om eksamen (kode/pseudokode ikke nødvendig, korte svar foretrekkes, irrelevant tekst kan trekke ned, kjøretider er læringsmål, pseudokode trenger ikke pugges ordrett)
- Ekstra eksamener analysert: 2023 aug, 2019 nov, 2018 des

## Viktige poeng fra forelesningene (stikkord)
- F1: RAM-modellen, problem/instans/størrelse, sterk induksjon, invariant (init/vedlikehold/terminering), asymmetri i «=» med O, aritmetikk med blandede notasjoner (eks. aug 2022)
- F3: substitusjon må holde konstantene like, basistilfellet må sjekkes, masterteoremet med lgᵏ (k ≥ 0; k < 0 utenfor pensum), Bisect lg n + 1 sammenligninger, Quicksort-snitt antar distinkte elementer
- F4: lg(n!) og Stirling, Ω(n) for seleksjon, Select bare «kjenne til» (D7), Bucket-Sort er gjennomsnitt over input (ikke randomisert), Radix må være LSD + stabil
- F5: fritt tre |E| = |V| − 1, Extract-Max flytter siste til roten, Heapsort, rang vs høyde, tilfeldig BST forventet høyde O(lg n)
- F6: velfundert dekomponering, delproblemgraf = DAG, Bellmans prinsipp, lengste enkle sti dekomponerer ikke, knapsack Θ(nW) pseudopolynomisk
- F7: grådig valg gjelder første valg, byttebevis, «greedy stays ahead», Huffman-bevis (bytte dypeste)
- F8: dualitet sti/snitt, kantklassifisering via farger, topologisk sortering med lenket liste, SCC med Gᵀ i synkende f, BFS best Θ(V)
- F9: rang er bare øvre grense på høyde, α(n) ≤ 4, lett kant over respekterende snitt er trygg, Prim O(E lg V)/O(E + V lg V)
- F10: relaksering skader aldri, DAG-SP Θ(V+E), BF Θ(VE), Dijkstra binærheap O(E lg V), Fibonacci O(V lg V + E)
- F11: t⁽ᵏ⁾ og d⁽ᵏ⁾-rekursjonene, π-oppdatering π_ij = π_kj, én tabell holder, sammenligning med Dijkstra/BF fra alle noder
- F12: kutt-lemma f(S,T) = |f| ≤ c(S,T), maks-flyt/min-snitt-bevis, EK O(VE²) via ikke-synkende avstander, FF pseudopolynomisk, irrasjonale kan gi ikke-terminering, reduksjoner (matching, ferie, segmentering, veisperring, baseball)
- F13: P/NP/co-NP/NPH/NPC, Karp/Cook/Levin, retning, søk → beslutning, optimering → terskel, CIRCUIT-SAT-beviset (sertifikatet y er input til kretsen)
- F14: de åtte NPC-problemene og reduksjonskjeden, knapsack NP-hard fra SUBSET-SUM, lengste enkle sti fra HAM-CYCLE, bevisene er eksempler (ikke pugg)

## Pseudokode på lysarkene (sjekket 2026-12-06)
Navn og antall linjer, brukt for å gjøre kodevisualiseringen lik lysarkene:
- F1: Insertion-Sort(A, n) 7
- F2a: Stack-Empty 3, Push 4, Pop 4, Enqueue 4, Dequeue 5, List-Search 4, List-Prepend 5, List-Insert(x, y) 5, List-Delete 5, Direct-Address-* 1, Chained-Hash-* 1, Rolling-Hash 6 (ikke pensum), Multipop 3, Table-Insert 11
- F3: Bisect 8 (rekursiv, NIL), Merge 7 (vaktposter), Merge-Sort 6, Partition 8, Quicksort 4, Randomized-Partition 3, Randomized-Quicksort 4
- F4: Counting-Sort 11, Radix-Sort 2, Bucket-Sort 9, Rand-Sel 9, Select 19, Partition-Around 5, Xidar-Non-Sort 2, Unstable-Non-Sort 2
- F5: Max-Heapify 10 (m), Build-Max-Heap 3, Heapsort 5, Max-Heap-Maximum 3, Max-Heap-Extract-Max 5, Max-Heap-Increase-Key(A, x, key) 7, Max-Heap-Insert(A, x, n) 7, Inorder-Tree-Walk 4, Tree-Search 5, Iterative-Tree-Search 5, Tree-Insert 13, Heap-Selection-Sort 5, In-Place-Heap-Selection-Sort 3
- F6: Cut-Rod 7, Bottom-Up-Cut-Rod 8, LCS-Length 16 (med b), Print-LCS 8, Knapsack(n, W) 7, Knapsack′ 11
- F7: Greedy 4 (mal), Rec-Act-Sel 7, Greedy-Activity-Selector 7, Decode-PFC 8, Huffman 10
- F8: Traverse 6, Traverse′ 6, DFS 7, DFS-Visit 10, Topological-Sort 3, Strongly-Conn-Comp 4, BFS 18
- F9: Make-Set 2, Link 5, Union 1, Find-Set 3, Connected-Components 5, Same-Component 3, MST-Kruskal 10, MST-Prim 14, Generic-MST 5
- F10: Relax 3, Bellman-Ford 8, Dag-Shortest-Paths 5, Dijkstra 12 (med Decr-Key)
- F11: Transitive-Closure 12, Transitive-Closure′ 6, Floyd-Warshall 7, Floyd-Warshall′ 8 (med Π), Print-All-Pairs-Shortest-Path 6
- F12: Ford-Fulkerson-Method 4, Ford-Fulkerson 9 (Edmonds-Karp og matching bare som tekst og figurer)
- F13: Has-Short-Path 2, Has-Ham-Cycle 6, Verify-Short-Path 8, Verify-Long-Path 8, Find-Path(G, s, t, k) 4, Find-Shortest-Path 4, Find-Shortest-Weighted-Path 9, Find-Path(G, s, t) 6
