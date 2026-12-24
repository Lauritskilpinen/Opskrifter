// Ét navn pr. råvare. Efter | står andre stavemåder, bøjninger og betegnelser
// i kogebogen. Match på hele ord, så fx “løg” ikke findes i “hvidløg”.
const Raavarer = (() => {
  const ordliste = [
    "Løg|løgene", "Hvidløg", "Purløg", "Søde kartofler|sød kartoffel|sødkartoffel|sødkartofler",
    "Kartofler|kartoffel", "Tomater|tomat", "Flåede tomater|dåsetomater|tomater på dåse",
    "Peberfrugt|peberfrugter", "Spinat", "Spidskål", "Aubergine|auberginer",
    "Champignon|champignoner|svampe", "Romainesalat|romaine", "Salat|grøn salat",
    "Ærter|ært", "Majs|majskolber|majskolbe|minimajs", "Kikærter|kikært",
    "Kidneybønner|kidneybønne|kidney bønner|røde bønner", "Avocado|avocadoer|avokado",
    "Mango|mangofrugt|mangofrugter", "Æbler|æble", "Banan|bananer", "Jordbær",
    "Citron|citroner|citronsaft|citronskal", "Lime|limefrugt|limesaft|limeskal",
    "Appelsin|appelsiner|appelsinskal|appelsinsaft", "Appelsinjuice",
    "Dadler|daddel", "Rosiner|rosin", "Abrikoser|abrikos", "Hyldeblomster|hyldeblomstklaser",
    "Mynte|mynteblade", "Dild", "Persille", "Timian", "Krydderurter|krydderurt",
    "Merian", "Oregano", "Ingefær", "Koriander", "Kanel", "Anis", "Kardemomme",
    "Gurkemeje", "Spidskommen", "Safran", "Karry", "Harissa", "Paprika", "Chili",
    "Cayennepeber", "Salt", "Flagesalt", "Peber|sort peber", "Tex krydderimix|krydderimix|tacokrydderi",
    "Hakket kød|hakkekød|fars", "Hakket flæskekød|flæskekød|hakket svinekød|hakket gris",
    "Kalkun|kalkunbryst", "Kylling|kyllingefilet|kyllingebryst|kyllingebryster|kyllingelår",
    "Tun|dåsetun|tunfisk", "Kaviar", "Rejer|reje|kinarejer", "Blåmuslinger|blåmusling|muslinger",
    "Jomfruhummere|jomfruhummer", "Æg|æggeblomme|æggeblommer|æggehvide|æggehvider",
    "Smør", "Margarine", "Mælk|sødmælk|letmælk", "Kærnemælk", "Fløde", "Piskefløde",
    "Ost|revet ost|danbo|port salut", "Ymer", "A38", "Cremefraiche|creme fraiche",
    "Yoghurt|yoghurt naturel", "Græsk yoghurt|tyk yoghurt", "Mayonnaise|mayo",
    "Olie|smagsneutral olie|rapsolie", "Olivenolie", "Soja|sojasauce|soya", "Tamari",
    "Bouillon|hønsebouillon|grøntsagsbouillon|hønse|grøntbouillon", "Ketchup", "Salsa",
    "Chilisauce|chilisovs", "Tomatpuré|tomat pure", "Vand", "Ris", "Tortillas|hvedetortillas|tortilla",
    "Fladbrød", "Pitabrød", "Hvedemel|mel", "Kikærtemel", "Maizena|majsstivelse",
    "Havregryn", "Gær", "Bagepulver", "Hjortetaksalt", "Husblas", "Citronsyre", "Bagepapir",
    "Sesamfrø|sesam", "Solsikkekerner|solsikkefrø", "Hørfrø", "Græskarkerner",
    "Valnødder|valnød", "Grønne valnødder|grøn valnød", "Mandler|mandel", "Pinjekerner",
    "Kokosmel|kokos|revet kokos", "Sukker|melis", "Flormelis", "Farin|brun farin",
    "Rørsukker", "Perlesukker", "Vaniljesukker|vanillesukker", "Vaniljestang|vanilje|vaniljestænger",
    "Honning", "Mandelessens", "Ribsgelé", "Kakao|kakaopulver", "Nutella",
    "Chokolade|overtrækschokolade", "Mørk chokolade", "Lys chokolade|mælkechokolade",
    "Kaffe", "Espresso", "Kaffebønner", "Hvidvin", "Portvin", "Snaps|brøndum snaps", "Vodka",
    "Valnøddeessens"
  ];
  function normal(text) {
    return text.toLowerCase().replaceAll("æ","ae").replaceAll("ø","oe").replaceAll("å","aa")
      .normalize("NFD").replace(/\p{M}/gu,"").replace(/[^a-z0-9]+/g," ").trim();
  }
  const navne = new Map(), opslag = new Map();
  for (const linje of ordliste) {
    const ord = linje.split("|"), navn = ord[0];
    const former = ord.map(normal);
    navne.set(navn, former);
    for (const form of former) opslag.set(form, navn);
  }
  const alle = [...navne.keys()].sort((a,b) => a.localeCompare(b,"da"));
  // Længste navn først. “Søde kartofler” er én råvare, adskilt fra “kartofler”.
  const moenster = new RegExp("\\b(?:" + [...opslag.keys()].sort((a,b)=>b.length-a.length).join("|") + ")\\b", "g");
  const popularitet = new Map(alle.map(navn=>[navn,0]));
  const indeks = new WeakMap();

  // En linje kan kræve flere varer (salt OG peber). Alternativer på samme
  // linje (smør ELLER margarine) dækker ét behov, også hvis begge er valgt.
  function laes(opskrift) {
    if (indeks.has(opskrift)) return indeks.get(opskrift);
    const linjer = opskrift.ingredients.flatMap(gruppe => gruppe.items.map(tekst => {
      const fri = gruppe.heading === "Pynt" || /^(evt\.|valgfri)|\btil pynt\b|\bvalgfrit\b/i.test(tekst)
        || (gruppe.heading?.includes("pynt") && /perlesukker|ribsgelé/i.test(tekst))
        || (opskrift.id === "valnoeddesnaps" && /valnøddeessens/i.test(tekst)); // laves i samme opskrift
      const dele = tekst.includes("f.eks.") ? [tekst] : tekst.split(/\s+og\s+/i);
      const behov = dele.flatMap(del => {
        const fund = normal(del).match(moenster) || [];
        const valg = [...new Set(fund.map(form=>opslag.get(form)))].sort();
        // Ukendte varer må aldrig tælle som dækket.
        if (!valg.length) return [[del]];
        // “Vand med hønsebouillon” kræver begge varer. “Kylling med skind”
        // indeholder kun én vare fra ordlisten.
        return /\beller\b|f\.eks\./i.test(del) ? [valg] : valg.map(v=>[v]);
      });
      return {fri, behov};
    }));
    indeks.set(opskrift,linjer);
    return linjer;
  }
  for (const opskrift of recipes) {
    const unikke = new Set(laes(opskrift).flatMap(l=>l.behov.flat()));
    for (const navn of unikke) {
      if (popularitet.has(navn)) popularitet.set(navn,popularitet.get(navn)+1);
    }
  }

  // Start med hyppige friske råvarer, som man kan have brug for at få spist.
  const friske = new Set(["Æg","Smør","Mælk","Ost","Kylling","Tomater","Løg","Citron",
    "Hvidløg","Spinat","Æbler","Peberfrugt","Fløde","Græsk yoghurt","Avocado","Banan"]);
  function find(query="", limit=12) {
    const q = normal(query);
    const rang = navn => {
      const ord = navne.get(navn);
      if (!q) return friske.has(navn) ? 2 : 1;
      if (ord.includes(q)) return 5;
      if (ord[0].startsWith(q)) return 4;
      if (ord[0].includes(q)) return 3;
      if (ord.some(s=>s.startsWith(q))) return 2;
      if (ord.some(s=>s.includes(q))) return 1;
      return 0;
    };
    return alle.filter(rang).sort((a,b)=>rang(b)-rang(a) || popularitet.get(b)-popularitet.get(a))
      .slice(0, Math.max(0,limit));
  }

  function match(recipe, valgte, foerst="") {
    const valgt = new Set(valgte);
    const brugt = new Set(), har = [], krav = new Map();
    laes(recipe).forEach(({fri,behov},i) => {
      let daekket = true;
      for (const valg of behov) {
        const fund = valgt.has(foerst) && valg.includes(foerst) ? foerst : valg.find(v=>valgt.has(v));
        if (fund) brugt.add(fund);
        else daekket = false;
        if (!fri) krav.set(valg.join("|"),valg);
      }
      if (daekket) har.push(i);
    });

    // Dubletter og overlappende valg tælles kun én gang. Hvis smør allerede
    // er nødvendigt til fyldet, giver “smør eller margarine” ikke en ekstra vare.
    const alleKrav = [...krav.values()];
    const unikke = alleKrav.filter(valg=>!alleKrav.some(andet=>
      andet.length < valg.length && andet.every(v=>valg.includes(v))));
    const savner = unikke.filter(valg=>!valg.some(v=>valgt.has(v)));
    const mangler = savner.length;
    const andel = unikke.length ? 1-mangler/unikke.length : 0;
    // “Brug først” vinder, derefter antal valgte råvarer, andel og færrest køb.
    const score = brugt.size ? (brugt.has(foerst)?1e6:0)+brugt.size*1000+andel*100-mangler : 0;
    return {brugt:[...brugt],har,mangler,savner,score};
  }

  return {alle, find, match};
})();
