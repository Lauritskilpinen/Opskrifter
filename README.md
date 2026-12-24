# Kogebogen

En dansk kogebog med 35 opskrifter fra en håndskrevet bog, opskriftskort og udklip. Søg efter flere ingredienser på én gang, vælg kategori, udelad råvarer eller sæt en grænse for tilberedningstiden. Terningen vælger en komplet opskrift blandt de viste.

## I køkkenet

- Skift antal personer eller portioner med plus og minus.
- Sæt flueben ved de varer, du har i forvejen. Resten kan føjes til indkøbslisten, som også kan rumme dine egne varer.
- Åbn **Vis trin for trin** for at følge opskriften i stort format. Hvis browseren understøtter det, holdes skærmen tændt.
- Gem favoritter med hjertet. Favoritter og indkøbsliste findes kun i den browser, hvor de er gemt.
- Brug **Del** eller **Udskriv** ved en opskrift. Siden kan føjes til telefonens hjemmeskærm og fungerer offline efter en fuld første indlæsning i en browser, der understøtter service workers.

## Udgivelse og lokal visning

Siden er statisk og kan ligge i roden af en GitHub Pages-gren. Vælg **Deploy from a branch** og **/(root)** i [Settings → Pages](https://github.com/Lauritskilpinen/Opskrifter/settings/pages). Der er ingen byggetrin eller eksterne kørselsafhængigheder. Alle links til opskrifter bruger hash-navigation, så de virker i undermapper.

Start en lokal webserver fra projektets rod med `python3 -m http.server 8000` og åbn [localhost](http://localhost:8000/). Test data, portionsberegning og billedstier med Node.js.

```sh
node test/opskrifter.cjs
node test/maengder.cjs
```

## Redigering

Hver opskrift har en post i `opskrifter.js` og et WebP-billede i `assets/mad/` med samme id. Bevar id'et ved redigering for at bevare direkte links og favoritter. Ret ved behov mængder i vejledningen i `maengder.js`. Opdatér versionen i `sw.js` ved udgivelse af ændringer, så offlinekopien opdateres.

## Kilder

Opskrifterne er renskrevet og redigeret til trin. Kilden står på hver opskrift. Supplerende kilder, usikre mål og manglende trin er markeret. Tilberedningstider uden en angivet samlet tid er skøn. Billederne er AI-genererede serveringsforslag. De originale fotografier er udeladt. Skrifterne Fraunces og DM Sans er med under SIL Open Font License i `assets/skrift/`.
