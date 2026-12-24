// Minutter regnes fra spisetid. Tallene er for en grundportion og omfatter
// også afkøling, hvile og eventuelle flere hold i samme ovn.
const Tidsplan = (() => {
  const aktiv = (varighed, trin, tekst, grader) => ({
    varighed, trin, type: 'aktiv',
    tekst: grader ? 'Tænd ovnen på ' + grader + ' °C. ' + tekst : tekst,
    forvarm: Boolean(grader)
  });
  const vent = (varighed, trin, tekst) => ({ varighed, trin, tekst, type: 'vent' });
  const ovn = (varighed, trin, tekst) => ({ varighed, trin, tekst, type: 'ovn' });

  // En passiv fase kan rumme arbejde i samme opskrift, fx kagecreme,
  // mens dejen hviler. Resten af ventetiden kan bruges på andre retter.
  const imens = (pause, ...arbejde) => ({ pause, arbejde });

  const faser = {
    'marokkansk-suppe': [
      aktiv(5, 0, 'Hak løg, og skær søde kartofler i skiver'),
      aktiv(5, 1, 'Svits grønt og krydderier, og bring suppen i kog'),
      vent(20, 2, 'Lad suppen simre under låg'),
      aktiv(5, 3, 'Blend, varm op, og smag til. Anret med tilbehør')
    ],
    bostonkage: [
      aktiv(10, 0, 'Lun mælk, opløs gær, og rør dejen sammen'),
      vent(40, 1, 'Lad dejen hæve til dobbelt størrelse'),
      aktiv(17, 2, 'Lav bunden, og fyld formen med kanelsnegle'),
      aktiv(1, 4, 'Sæt kagen til efterhævning', 200),
      vent(19, 4, 'Lad kagen efterhæve'),
      aktiv(2, 5, 'Pensl med æg, og drys med perlesukker'),
      ovn(30, 5, 'Bag kagen ved 200 °C'),
      aktiv(1, 5, 'Tag kagen ud af ovnen')
    ],
    aertesalat: [
      aktiv(6, 0, 'Blend myntedressing med dadler og citron'),
      aktiv(5, 1, 'Kog ærterne kort, og køl dem i koldt vand'),
      aktiv(4, 2, 'Vend salaten, og drys med ristede kerner')
    ],
    'santa-fe-lasagne': [
      aktiv(10, 0, 'Skær og svits kylling, løg og peberfrugt'),
      aktiv(4, 1, 'Rør fyldet sammen', 200),
      vent(10, 1, 'Lad kyllingefyldet koge i 5–10 min.'),
      aktiv(5, 2, 'Læg tortillas, ost og fyld i lag. Slut med ost'),
      ovn(20, 3, 'Gratinér lasagnen ved 200 °C'),
      aktiv(1, 3, 'Tag fadet ud, og tjek at kyllingen er gennemstegt')
    ],
    jordbaersmoothie: [
      aktiv(6, 0, 'Kog færdigpakkede frostbær i mindst 1 min.'),
      vent(30, 0, 'Lad de kogte jordbær køle helt af'),
      aktiv(9, 1, 'Blend smoothien, og hæld den straks i glas')
    ],
    risruder: [
      aktiv(3, 0, 'Sæt risene over i usaltet vand'),
      vent(18, 0, 'Kog risene under låg ved svag varme'),
      aktiv(5, 1, 'Hak og svits løget', 200),
      aktiv(5, 2, 'Brun farsen, og krydr med salt og peber'),
      aktiv(2, 3, 'Bland med ris og æg. Fyld formen, og fordel ketchup'),
      ovn(20, 5, 'Bag risruderne ved 200 °C'),
      aktiv(1, 6, 'Fordel tynde ostetrekanter på retten'),
      ovn(5, 6, 'Bag videre med ost ved 200 °C'),
      aktiv(1, 7, 'Tag fadet ud, og skær risruderne i portioner')
    ],
    'marinerede-kinarejer': [
      aktiv(10, 0, 'Riv lime og ingefær, og rør marinaden sammen'),
      vent(60, 2, 'Lad de kogte rejer trække på køl i mindst 1 time'),
      aktiv(10, 2, 'Vend eventuelt rejerne med avocado og mango')
    ],
    knaekbroed: [
      aktiv(5, 0, 'Bland dejen, og del den i to', 200),
      aktiv(10, 1, 'Rul ud på to plader, og rids dejen i stykker'),
      ovn(18, 3, 'Bag første plade gylden ved 200 °C'),
      aktiv(1, 3, 'Flyt knækbrødet til en rist, og skift plade'),
      ovn(18, 3, 'Bag anden plade gylden ved 200 °C'),
      aktiv(1, 4, 'Tag anden plade ud, og brug en bagerist'),
      vent(15, 4, 'Lad knækbrødet køle helt af'),
      aktiv(2, 4, 'Knæk brødet langs ridserne')
    ],
    kartoffelsuppe: [
      aktiv(5, 0, 'Hak og svits løgene'),
      aktiv(10, 1, 'Skræl og skær kartoflerne. Tilsæt bouillon og krydderier'),
      vent(10, 2, 'Lad suppen koge ved svag varme under låg'),
      aktiv(5, 3, 'Brun kødet, og kom det i suppen med chilisauce eller puré'),
      vent(10, 4, 'Kog videre, til kartoflerne begynder at koge ud'),
      aktiv(5, 5, 'Justér tykkelsen, smag til, og drys med persille')
    ],
    kalkunsalat: [
      aktiv(7, 0, 'Rør marinaden, og skær kalkunen i strimler'),
      imens(vent(30, 0, 'Lad kalkunen trække i marinaden på køl'),
        aktiv(12, 1, 'Kog majs, og skær tomater og spinat')),
      aktiv(3, 2, 'Svits kalkun og rosiner, til kødet er gennemstegt. Tilsæt citron'),
      vent(15, 3, 'Lad kød og marinade køle af'),
      aktiv(5, 3, 'Bland kalkun og grøntsager')
    ],
    aubergineret: [
      aktiv(5, 0, 'Skær auberginen i tern, og læg den i koldt saltvand'),
      imens(vent(15, 0, 'Lad aubergineternene stå i saltvand'),
        aktiv(8, 1, 'Hak løg og hvidløg. Gør tomaterne klar'),
        aktiv(5, 1, 'Steg løgene klare'),
        aktiv(2, 2, 'Tilsæt hvidløg og krydderier')),
      aktiv(10, 3, 'Hæld vandet fra auberginen, og steg ternene bløde'),
      aktiv(2, 4, 'Kom tomater og vand på panden'),
      vent(20, 5, 'Lad retten simre under låg'),
      aktiv(3, 5, 'Smag til, og vend hakket mynte i')
    ],
    'persisk-dip': [
      aktiv(4, 0, 'Skyl og damp spinaten. Lad den køle i en si'),
      aktiv(6, 1, 'Rør yoghurten med nødder og hvidløg. Klem spinaten, og vend den i'),
      vent(15, 2, 'Stil dippen på køl, og rør rundt før servering')
    ],
    'indiske-madpandekager': [
      aktiv(5, 0, 'Pisk dejen glat'),
      aktiv(20, 1, 'Steg pandekagerne gyldne på begge sider')
    ],
    mandelmazariner: [
      aktiv(7, 0, 'Saml mørdejen, og stil den køligt'),
      vent(60, 0, 'Lad mørdejen hvile køligt'),
      aktiv(5, 1, 'Smør formene, og tryk dejen ud', 200),
      aktiv(7, 2, 'Smut og mal mandlerne. Rør fyldet sammen'),
      aktiv(5, 5, 'Fordel fyldet i formene, og drys med mandler'),
      ovn(20, 6, 'Bag mazarinerne let gyldne ved 200 °C'),
      aktiv(1, 6, 'Tag mazarinerne ud')
    ],
    salsa: [
      aktiv(7, 0, 'Hak løg og peberfrugt, og knus hvidløget'),
      vent(7, 0, 'Lad tomater, grønt og krydderier koge sammen'),
      aktiv(1, 0, 'Tag salsaen af varmen')
    ],
    daddelkugler: [
      aktiv(10, 0, 'Blend daddelmassen, og justér med appelsinsaft'),
      vent(60, 1, 'Stil massen på køl i mindst 1 time'),
      aktiv(10, 1, 'Tril kuglerne, og smelt chokoladen'),
      aktiv(7, 2, 'Vend kuglerne i chokolade, og drys med flagesalt'),
      vent(3, 2, 'Lad chokoladen størkne')
    ],
    kidneyboennegratin: [
      aktiv(2, 0, 'Læg bønnerne i blød på køl, gerne aftenen før'),
      vent(720, 0, 'Lad bønnerne stå i blød i køleskabet i ca. 12 timer'),
      aktiv(5, 0, 'Kassér vandet, og bring bønnerne i kog i frisk vand'),
      vent(30, 0, 'Kog bønnerne i mindst 30 min., til de er helt møre'),
      aktiv(8, 1, 'Skær champignon, dryp med citron, og hak løg', 210),
      aktiv(8, 2, 'Svits løg og champignon. Kom dem i fadet med bønnerne'),
      aktiv(6, 3, 'Pisk æg og fløde med ost. Hæld over, og drys med paprika'),
      ovn(30, 5, 'Gratinér midt i ovnen ved 210 °C'),
      aktiv(1, 5, 'Tjek gratinen med en stegegaffel, og tag den ud')
    ],
    citronkage: [
      aktiv(4, 0, 'Smelt smørret til kagen', 200),
      aktiv(7, 1, 'Hak citronskal fint, og skær citronerne i tern'),
      aktiv(9, 2, 'Pisk dejen, og hæld den i bradepanden'),
      ovn(25, 4, 'Bag ved 200 °C. Tjek kagen efter 20 min.'),
      aktiv(1, 4, 'Tjek midten med en gaffel, og tag kagen ud'),
      vent(30, 4, 'Lad kagen køle helt af inden glasering'),
      aktiv(9, 5, 'Rør mokkaglasuren, og fordel den over den kolde kage')
    ],
    chokoladesnitter: [
      aktiv(8, 0, 'Bland det tørre, og smuldr smørret i'),
      aktiv(7, 2, 'Tilsæt æg, og ælt dejen', 200),
      aktiv(7, 3, 'Tril stænger, tryk dem flade, pensl, og drys med sukker'),
      ovn(20, 5, 'Bag ved 200 °C i 15–20 min.'),
      aktiv(3, 5, 'Tag stængerne ud, og skær dem straks på skrå'),
      vent(15, 6, 'Lad snitterne køle af, før de lægges i dåse')
    ],
    mandelsnitter: [
      aktiv(5, 0, 'Ælt mørdejen hurtigt sammen'),
      vent(30, 0, 'Lad dejen hvile i køleskab'),
      aktiv(6, 1, 'Rul dejen ud, og pensl den', 200),
      aktiv(7, 2, 'Kog mandelfyldet op, og lad det køle lidt af'),
      aktiv(2, 3, 'Smør fyldet på, og lad kanten være fri'),
      ovn(20, 4, 'Bag kagen ved 200 °C'),
      aktiv(1, 5, 'Tag kagen ud'),
      vent(4, 5, 'Lad kagen køle lidt af'),
      aktiv(4, 5, 'Skær den lune kage i trekanter'),
      vent(12, 6, 'Lad snitterne køle helt af på en rist'),
      aktiv(4, 6, 'Dyp eventuelt hjørnerne i smeltet chokolade')
    ],
    medaljer: [
      aktiv(5, 0, 'Saml mørdejen, og læg den til hvile'),
      imens(vent(30, 1, 'Lad dejen hvile i mindst 30 min.'),
        aktiv(10, 2, 'Pisk og varm kagecremen, og sæt den til afkøling')),
      aktiv(10, 4, 'Rul dejen ud, og stik runde bunde ud', 200),
      ovn(7, 4, 'Bag bundene gyldne ved 200 °C i 5–7 min.'),
      aktiv(1, 4, 'Tag bundene ud'),
      vent(7, 4, 'Lad bundene køle af'),
      aktiv(10, 5, 'Pynt med glasur og ribsgelé. Saml med kold creme')
    ],
    linser: [
      aktiv(8, 0, 'Ælt mørdejen hurtigt sammen'),
      vent(60, 1, 'Lad mørdejen hvile køligt'),
      aktiv(10, 2, 'Pisk og varm vaniljecremen'),
      aktiv(12, 3, 'Tryk dej ud i formene, og fordel cremen', 200),
      aktiv(10, 4, 'Stik låg ud, og tryk dem fast'),
      ovn(15, 5, 'Bag linserne ved 200 °C'),
      aktiv(5, 5, 'Tag straks linserne ud af formene')
    ],
    'fransk-chokoladekage': [
      aktiv(4, 0, 'Smør formen, og drys den med mel', 170),
      aktiv(2, 1, 'Sigt kakao, mel, salt og bagepulver sammen'),
      aktiv(5, 2, 'Smelt chokolade og smør over vandbad'),
      aktiv(8, 3, 'Pisk æggene, vend dejen sammen, og fyld formen'),
      ovn(40, 5, 'Bag ved 170 °C i 35–40 min. afhængigt af formen'),
      aktiv(1, 5, 'Tag chokoladekagen ud')
    ],
    pinjekernekonfekt: [
      aktiv(5, 0, 'Skær abrikoser i grove stykker, og gør bagepapir klar'),
      aktiv(5, 0, 'Smelt rørsukker på panden under omrøring'),
      aktiv(4, 1, 'Rør kerner, kanel, smør og abrikos i. Bred massen ud'),
      vent(22, 3, 'Lad konfekten køle af på bagepapiret'),
      aktiv(8, 4, 'Skær konfekten i stykker, og dyp i smeltet chokolade'),
      vent(6, 4, 'Lad chokoladen størkne')
    ],
    karamelstaenger: [
      aktiv(5, 0, 'Rør smør, farin og æggeblomme sammen', 175),
      aktiv(5, 1, 'Saml dejen, og bred den ud i bradepanden'),
      ovn(20, 3, 'Bag kagen ved 175 °C'),
      aktiv(5, 4, 'Tag kagen ud. Fordel straks chokolade og kokos på den varme kage'),
      vent(20, 5, 'Lad kagen køle af'),
      aktiv(5, 5, 'Skær kagen i firkanter')
    ]
  };

  // Saml hvert forløb, så en anden ret aldrig skubber til et bestemt
  // tidspunkt midt i stegning, hævning eller bagning.
  function forloeb(id, liste) {
    const punkter = [];
    const blokke = [];
    let tid = 0;
    let tændt, slukket;
    function tilfoej(fase) {
      const { varighed, trin, tekst, type } = fase;
      punkter.push({ id, start: tid, varighed, trin, tekst, type });
      if (fase.forvarm) tændt = tid;
      if (type === 'ovn') slukket = tid + varighed;
      if (type === 'aktiv') {
        const sidste = blokke[blokke.length - 1];
        if (sidste && sidste.slut === tid) sidste.slut += varighed;
        else blokke.push({ type, start: tid, slut: tid + varighed });
      }
      tid += varighed;
    }
    for (const fase of liste) {
      if (!fase.pause) {
        tilfoej(fase);
        continue;
      }
      const start = tid;
      tilfoej(fase.pause);
      const slut = tid;
      tid = start;
      fase.arbejde.forEach(tilfoej);
      tid = Math.max(slut, tid);
    }
    if (tændt !== undefined) blokke.push({ type: 'ovn', start: tændt, slut: slukket });
    return { id, punkter, blokke, tid };
  }
  const retter = new Map(Object.entries(faser).map(([id, liste]) => [id, forloeb(id, liste)]));

  function kan(r) {
    return Boolean(r && !r.missing && retter.has(r.id));
  }

  // Flyt hele forløbet lige forbi en konflikt. Ovnens reservation
  // omfatter forvarmning og pladeskift, også når kokken kan lave andet.
  function placer(ret, optaget) {
    let start = -ret.tid;
    let før;
    do {
      før = start;
      for (const blok of ret.blokke) {
        for (const anden of optaget) {
          if (anden.type === blok.type && start + blok.start < anden.slut && start + blok.slut > anden.start) {
            start = anden.start - blok.slut;
          }
        }
      }
    } while (start < før);
    return start;
  }

  function lav(valgte) {
    const menu = [...new Set(valgte.filter(kan).map(r => r.id))].slice(0, 4);
    if (!menu.length) return [];

    // Ved højst fire retter kan alle 24 rækkefølger afprøves billigt.
    // Prioritér kort ventetid for varm mad og dernæst et kort forløb.
    const varme = new Set(valgte.filter(r => kan(r) && menu.includes(r.id) &&
      (r.category === 'Aftensmad' || r.id === 'indiske-madpandekager')).map(r => r.id));
    const frisk = new Set(['aertesalat', 'marinerede-kinarejer']);
    let bedste = [], pris = Infinity;
    function afproev(rest, plan, optaget, straf, længde) {
      if (straf + længde >= pris) return;
      if (!rest.length) {
        bedste = plan;
        pris = straf + længde;
        return;
      }
      for (const id of rest) {
        if (!plan.length && varme.size && !varme.has(id)) continue;
        const ret = retter.get(id);
        const start = placer(ret, optaget);
        const nye = ret.blokke.map(b => ({type: b.type, start: start + b.start, slut: start + b.slut}));
        const ventetid = -start - ret.tid;
        const vægt = varme.has(id) ? 20 : id === 'jordbaersmoothie' ? 12 : frisk.has(id) ? 4 : 1;
        // Iblødsætningen foregår natten over og binder ikke kokken om dagen.
        const dagensTid = -start - (id === 'kidneyboennegratin' ? 722 : 0);
        afproev(rest.filter(x => x !== id), [...plan, {ret, start}], [...optaget, ...nye],
          straf + vægt * ventetid, Math.max(længde, dagensTid));
      }
    }
    afproev(menu, [], [], 0, 0);
    return bedste.flatMap(({ret, start}) => ret.punkter.map(p => ({...p, start: start + p.start})))
      .sort((a, b) => a.start - b.start);
  }

  return { kan, lav };
})();
