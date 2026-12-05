// Quiz for T02, T07 og T14 (versjon 2).
QUIZ.push(
// ---------- T02 Datastrukturer og hashing ----------
{id:"T02-1",t:"T02",n:1,sp:"Når kolliderer to nøkler k₁ ≠ k₂ i en hashtabell?",a:[
["Når h(k₁) = h(k₂)",true,"De skal da på samme plass, og kjeding eller åpen adressering må håndtere det."],
["Når k₁ = k₂",false,"Like nøkler er samme nøkkel, ikke en kollisjon."],
["Når tabellen er full",false,"Det er overløp. Kollisjoner skjer også i nesten tomme tabeller."]]},
{id:"T02-2",t:"T02",n:2,sp:"Hashtabell med kjeding, n elementer og m plasser, under uavhengig uniform hashing. Forventet tid for søk?",a:[
["Θ(1 + α), der α = n/m",true,"Θ(1) for å regne hashverdien, pluss forventet listelengde α."],
["Θ(1) i verste tilfelle",false,"I verste tilfelle havner alt i samme liste, og da blir det Θ(n)."],
["Θ(lg n)",false,"Det er et balansert søketre, ikke en hashtabell."]]},
{id:"T02-3",t:"T02",n:2,sp:"Er h(k) = min{m, 2ᵏ} en god hashfunksjon for heltall k ≥ 0?",a:[
["Ja, den gir alltid en verdi i tabellen",false,"Gyldige verdier er ikke nok. Spredningen er elendig."],
["Nei, alle k ≥ lg m havner på plass m",true,"Bare omtrent lg m plasser blir brukt, og nesten alt kolliderer."],
["Ja, fordi 2ᵏ vokser raskt",false,"Rask vekst hjelper ikke når resultatet kuttes til m."]]},
{id:"T02-4",t:"T02",n:2,sp:"Dynamisk tabell som dobles når den er full. Hva koster én innsetting?",a:[
["Amortisert Θ(1), men én enkelt innsetting kan koste Θ(n)",true,"Kopieringene summerer til under 2n over n innsettinger."],
["Θ(n) amortisert",false,"Kopieringen skjer bare ved toerpotenser, så den fordeler seg."],
["Θ(lg n) amortisert",false,"Det er antall doblinger, ikke kostnad per innsetting."]]},
{id:"T02-5",t:"T02",n:1,sp:"Hva er hovedfordelen med en tabell framfor en lenket liste?",a:[
["Oppslag på indeks i Θ(1)",true,"En liste må gås gjennom fra starten, Θ(n)."],
["Innsetting i midten i Θ(1)",false,"Det er lister som kan det, gitt noden."],
["Ubegrenset størrelse",false,"Tabeller har fast størrelse, med mindre de er dynamiske."]]},
{id:"T02-6",t:"T02",n:2,sp:"Sirkulær kø i Q[1 : 10]. Q.tail = 10. Hva er Q.tail etter én Enqueue?",a:[
["1",true,"Køen går rundt: når tail er lik størrelsen, settes den til 1."],
["11",false,"Indeks 11 finnes ikke. Køen bruker tabellen sirkulært."],
["0",false,"Tabellen er 1-indeksert her."]]},
{id:"T02-7",t:"T02",n:2,sp:"Divisjonsmetoden h(k) = k mod m. Hvilken m bør du unngå?",a:[
["En toerpotens",true,"Da bestemmes h(k) bare av de laveste bitene i k."],
["Et primtall",false,"Et primtall som ikke ligger nær en toerpotens er et godt valg."],
["Et oddetall",false,"Oddetall er ikke problemet i seg selv."]]},

// ---------- T07 Grådighet ----------
{id:"T07-1",t:"T07",n:1,sp:"Hvilket grådig kriterium gir optimal aktivitetsutvelgelse?",a:[
["Tidligst sluttid",true,"Det etterlater mest mulig tid til resten, og et byttebevis viser at det er trygt."],
["Tidligst starttid",false,"En lang aktivitet som starter først kan blokkere mange korte."],
["Kortest varighet",false,"En kort aktivitet kan overlappe to som ellers kunne vært med begge."]]},
{id:"T07-2",t:"T07",n:2,sp:"Gjenstander (v, w): (60, 10), (100, 20), (120, 30), kapasitet W = 50. Optimal verdi for <i>fraksjonell</i> ryggsekk?",a:[
["240",true,"Ta (60,10) og (100,20) helt, og 20/30 av den siste: 60 + 100 + 80 = 240."],
["220",false,"Det er optimum for 0/1-ryggsekk."],
["160",false,"Du har glemt å fylle resten med en brøkdel av den siste."]]},
{id:"T07-3",t:"T07",n:2,sp:"Samme gjenstander, men 0/1-ryggsekk. Hva gir grådig valg etter vᵢ/wᵢ, og hva er optimum?",a:[
["Grådig 160, optimum 220",true,"Grådig tar 60 og 100 og har ikke plass til 120. Optimum er 100 + 120."],
["Begge 220",false,"Grådig velger etter forholdstall og tar 60-gjenstanden først."],
["Begge 240",false,"240 krever å ta en brøkdel, som 0/1 ikke tillater."]]},
{id:"T07-4",t:"T07",n:3,sp:"Huffman for a:45, b:13, c:12, d:16, e:9, f:5. Hvor mange bit får f?",a:[
["4",true,"f og e slås sammen først og havner dypest, på dybde 4."],
["3",false,"Det er b, c og d."],
["5",false,"Treet har bare 6 løv og dybde 4."]]},
{id:"T07-5",t:"T07",n:2,sp:"Kjøretiden til Huffman med binærheap for n tegn?",a:[
["O(n lg n)",true,"n − 1 sammenslåinger, hver med Extract-Min og Insert på O(lg n)."],
["O(n)",false,"Det går bare hvis frekvensene allerede er sortert (med to køer)."],
["O(n²)",false,"Det ville vært med en usortert liste uten heap."]]},
{id:"T07-6",t:"T07",n:2,sp:"Hvilken egenskap har et optimalt Huffman-tre alltid?",a:[
["Det er fullt: hver indre node har to barn",true,"En node med ett barn kunne vært fjernet, og da blir alle koder under kortere."],
["Det er balansert",false,"Hyppige tegn ligger høyt og sjeldne dypt, så treet er sjelden balansert."],
["Det er entydig",false,"Ved like frekvenser kan flere trær være optimale."]]},
{id:"T07-7",t:"T07",n:1,sp:"Hva betyr grådig valg-egenskapen?",a:[
["Et lokalt optimalt valg kan alltid utvides til en global optimal løsning",true,"Det er det som gjør det trygt å aldri angre."],
["Delproblemene overlapper",false,"Det er DP-kravet."],
["Alle valg er like gode",false,"Da trengs ingen algoritme."]]},

// ---------- T14 Stabil matching ----------
{id:"T14-1",t:"T14",n:1,sp:"Hva er et blokkerende par i en matching?",a:[
["To som ikke er matchet sammen, men begge foretrekker hverandre framfor partneren sin",true,"Finnes det et slikt par, er matchingen ikke stabil."],
["To som begge har fått førstevalget sitt",false,"Det er et godt par, ikke et blokkerende."],
["Et par der én foretrekker den andre",false,"Det må gjelde begge veier."]]},
{id:"T14-2",t:"T14",n:1,sp:"Kjøretiden til Gale-Shapley med n på hver side?",a:[
["O(n²)",true,"Hver frier frir høyst n ganger, og hvert frieri er O(1) med forhåndsberegnede rangeringer."],
["O(n lg n)",false,"Antall frierier kan bli n² i verste fall."],
["O(n!)",false,"Det er antall mulige matchinger, men algoritmen prøver ikke alle."]]},
{id:"T14-3",t:"T14",n:2,sp:"Hvem får det beste utfallet i Gale-Shapley?",a:[
["Frierne: hver får sin beste mulige stabile partner",true,"Matchingen er frier-optimal og mottaker-pessimal."],
["Mottakerne",false,"De får sin dårligste stabile partner."],
["Ingen side, det er tilfeldig",false,"Resultatet er det samme uansett rekkefølge på frierne."]]},
{id:"T14-4",t:"T14",n:2,sp:"Finnes det alltid en stabil matching når preferansene har likhet (uavgjort)?",a:[
["Ja, bryt likhetene vilkårlig og kjør Gale-Shapley",true,"Matchingen har ingen par som strengt foretrekker hverandre (svak stabilitet)."],
["Nei, likhet kan gjøre det umulig",false,"Vilkårlig likhetsbrudd gir alltid en svakt stabil matching."],
["Bare hvis n er partall",false,"n spiller ingen rolle."]]},
{id:"T14-5",t:"T14",n:3,sp:"A: X &gt; Y. B: X &gt; Y. X: B &gt; A. Y: A &gt; B. Gale-Shapley med A og B som friere. Resultat?",a:[
["(A, Y) og (B, X)",true,"A frir til X (ja). B frir til X, som bytter til B. A frir til Y (ja)."],
["(A, X) og (B, Y)",false,"X foretrekker B og bytter når B frir."],
["Ingen stabil matching finnes",false,"Gale-Shapley finner alltid en."]]},
{id:"T14-6",t:"T14",n:3,sp:"Hvordan sjekker du om et bestemt par er matchet i <i>alle</i> stabile matchinger?",a:[
["Kjør Gale-Shapley med hver side som friere. Er de matchet i begge, er de matchet i alle",true,"Den ene kjøringen gir parets beste stabile utfall for én side og verste for den andre."],
["Kjør Gale-Shapley én gang",false,"Én kjøring viser bare én stabil matching."],
["Det krever å prøve alle n! matchinger",false,"Optimalitetsegenskapene gjør det unødvendig."]]}
);
