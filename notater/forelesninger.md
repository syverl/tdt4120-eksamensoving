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
