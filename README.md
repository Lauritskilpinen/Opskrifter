# [Lones opskrifter](https://lauritskilpinen.github.io/Opskrifter/)

I 40 år har Lone samlet på opskrifter. Her er 35 fra hendes håndskrevne bog, gule opskriftskort og udklip. [Læs historien bag samlingen](https://lauritskilpinen.github.io/Opskrifter/#/historien) og find den lille røde bradepande.

Søg efter flere ingredienser på én gang, vælg kategori, udelad råvarer eller sæt en grænse for tilberedningstiden. Terningen vælger en komplet opskrift blandt de viste.

## I køkkenet

- **[Tøm køleskabet](https://lauritskilpinen.github.io/Opskrifter/#/koeleskab)** matcher 134 råvarer med de 35 opskrifter. Giv én råvare en stjerne for at bruge den først. Åbn listen over manglende varer under en ret, og tjek selv, om mængderne rækker.
- **[Planlæg måltidet](https://lauritskilpinen.github.io/Opskrifter/#/menu)** regner baglæns fra spisetid for én kok og én ovn. Vælg op til fire af 25 retter, eller prøv [suppe med knækbrød kl. 18.30](https://lauritskilpinen.github.io/Opskrifter/#/menu?kl=18:30&retter=marokkansk-suppe,knaekbroed). Planen gælder grundportioner og medregner bl.a. afkøling og bagning i flere hold. Tiderne er vejledende. Tryk på en aktivitet for at gå direkte til det markerede punkt i den fulde opskrift. Et delt link indeholder kun tidspunkt og retter.
- **Køkkenure** starter ved et tryk på en understreget tid, fx i [risruder med fars](https://lauritskilpinen.github.io/Opskrifter/#/opskrift/risruder). Ved 15–20 min. giver uret et første tjek efter 15 min. Du kan lægge de sidste fem minutter til. Tryk på bjælken for at se alle ure og slå lyd til. Hold siden åben og synlig. En lukket side eller låst telefon kan ikke give pålidelige påmindelser. Urene bevarer deres sluttid ved genindlæsning, mens lyd skal slås til igen.

- Skift antal personer eller portioner med plus og minus.
- Sæt flueben ved de varer, du har i forvejen. Resten kan føjes til indkøbslisten, som også kan rumme dine egne varer.
- Gem favoritter med hjertet. Favoritter, indkøb, valgte råvarer, menu og ure gemmes lokalt i browseren.
- Brug **Del** eller **Udskriv** ved en opskrift. Siden kan føjes til telefonens hjemmeskærm og fungerer offline efter en fuld første indlæsning i en browser, der understøtter service workers.

## Udgivelse og lokal visning

Siden er statisk. GitHub Pages udgiver roden af `gh-pages`, der opdateres med den testede version fra `main`. Der er ingen byggetrin eller eksterne kørselsafhængigheder. Alle links til opskrifter bruger hash-navigation, så de virker i undermapper.

Start en lokal webserver fra projektets rod med `python3 -m http.server 8000` og åbn [localhost](http://localhost:8000/). Test data, portionsberegning og billedstier med Node.js.

```sh
node test/opskrifter.cjs
node test/maengder.cjs
node test/raavarer.cjs
node test/tidsplan.cjs
node test/ure.cjs
```

## Redigering

Hver opskrift har en post i `opskrifter.js` og et WebP-billede i `assets/mad/` med samme id. Bevar id'et ved redigering for at bevare direkte links og favoritter. Ret ved behov mængder i vejledningen i `maengder.js`. Opdatér versionen i `sw.js` ved udgivelse af ændringer, så offlinekopien opdateres.

Tilføj nye råvarer og stavemåder i `raavarer.js`. I `tidsplan.js` angives aktive trin, ventetid og ovntid med henvisning til opskriftens trin. Testen gennemgår alle kombinationer med en til fire retter, inklusive forvarmning. Urene finder tidsangivelser direkte i opskriftens tekst. Klokken i `assets/koekkenur.mp3` er en kort, AI-genereret lydeffekt.

## Kilder

Opskrifterne er renskrevet og redigeret til trin. Kilden står på hver opskrift. Supplerende kilder, usikre mål og manglende trin er markeret. Tilberedningstider uden en angivet samlet tid er skøn. Madbillederne er AI-genererede serveringsforslag. Illustrationerne af bogen og bradepanden er AI-genererede. Noterne på historiesiden er tegnet efter originalerne. De originale fotografier er udeladt. Skrifterne Fraunces og DM Sans er med under SIL Open Font License i `assets/skrift/`.
