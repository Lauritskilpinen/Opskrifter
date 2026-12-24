// Mængder og fremgangsmåder gælder grundportionen. Tider er i minutter.
const recipes = [
  {
    "id": "marokkansk-suppe",
    "title": "Marokkansk suppe med søde kartofler og kikærter",
    "category": "Aftensmad",
    "tags": [
      "suppe",
      "marokkansk",
      "sød kartoffel",
      "kikærter",
      "harissa",
      "karry"
    ],
    "yield": "4 personer",
    "ingredients": [
      {
        "heading": "Suppe",
        "items": [
          "2 store løg",
          "300 g søde kartofler",
          "1 spsk. olivenolie",
          "1 tsk. stødt spidskommen",
          "1 dåse afdryppede kikærter",
          "1 liter hønse- eller grøntsagsbouillon",
          "2 spsk. rosa harissa (blandingskrydderi) eller karry",
          "3 spsk. citronsaft",
          "Salt og peber"
        ]
      },
      {
        "heading": "Tilbehør",
        "items": [
          "Hakket persille",
          "Græsk yoghurt",
          "Fladbrød eller pitabrød"
        ]
      }
    ],
    "steps": [
      "Hak løgene. Skræl de søde kartofler, og skær dem i skiver.",
      "Svits løg og søde kartofler i olivenolien et par minutter. Lad spidskommen svitse kort med.",
      "Tilsæt kikærter, bouillon og rosa harissa eller karry. Bring suppen i kog, og lad den simre under låg i ca. 20 minutter.",
      "Blend suppen jævn, for eksempel med en stavblender. Varm den op igen under omrøring, og smag til med citronsaft, salt og peber.",
      "Server suppen med hakket persille, græsk yoghurt og lune fladbrød eller pitabrød."
    ],
    "tips": [
      "Sæt en stærk chilisovs på bordet, så hver især kan bestemme, hvor stærk suppen skal være."
    ],
    "missing": "",
    "source": "Hendes Verden, nr. 40, 2023, s. 26",
    "minutes": 35,
    "estimated": true,
    "short": "Marokkansk suppe"
  },
  {
    "id": "bostonkage",
    "title": "Bostonkage med kanel",
    "category": "Bagværk",
    "tags": [
      "gærkage",
      "smørkage",
      "kanelsnegle",
      "springform",
      "fryseegnet",
      "sødt",
      "kage"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "Dej",
        "items": [
          "1 æg",
          "100 g sukker",
          "2½ dl mælk",
          "25 g gær",
          "1 tsk. salt",
          "Ca. 450 g hvedemel",
          "150 g blødt smør"
        ]
      },
      {
        "heading": "Fyld og pynt",
        "items": [
          "1 dl smeltet smør",
          "Sukker",
          "Kanel",
          "Æg til pensling",
          "2 spsk. perlesukker"
        ]
      }
    ],
    "steps": [
      "Pisk æg og sukker til skum. Lun mælken, til den er håndvarm, og rør gæren ud i den. Tilsæt salt, og hæld blandingen i æggeskummet.",
      "Rør melet i lidt ad gangen. Hold lidt tilbage, så dejen ikke bliver for fast. Rør det bløde smør i, og lad dejen hæve et lunt sted til dobbelt størrelse.",
      "Ælt dejen let igennem. Tag en klump fra, og fordel den i bunden af en smurt springform.",
      "Rul resten af dejen ud til en aflang plade. Pensl med smeltet smør, drys med sukker og kanel, og rul dejen sammen som en roulade.",
      "Skær rullen i 4–5 cm tykke skiver, og læg dem i springformen. Lad kagen efterhæve.",
      "Pensl med sammenpisket æg, og drys med perlesukker. Bag kagen ved 200 °C i ca. 30 min."
    ],
    "tips": [
      "Husk stanniol!",
      "Beregn ca. 2 timer i alt, heraf ca. 30 min. i ovnen.",
      "Kagen kan holde sig 3–4 måneder i fryseren."
    ],
    "missing": "",
    "source": "Det gode Køkken, Forlaget Skandinavisk Press, J37",
    "minutes": 120
  },
  {
    "id": "aertesalat",
    "title": "Fræk frisk ærtesalat",
    "category": "Tilbehør",
    "tags": [
      "salat",
      "romaine",
      "mynte",
      "vegetarisk",
      "vegansk",
      "ærtesalat",
      "ærter",
      "salater"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "Dressing",
        "items": [
          "1 håndfuld friske mynteblade",
          "2 tørrede dadler",
          "2 spsk. citronsaft",
          "Lidt økologisk citronskal",
          "Evt. lidt frisk chili"
        ]
      },
      {
        "heading": "Salat",
        "items": [
          "3–4 dl friske ærter",
          "1 romainesalat i strimler",
          "1 dl ristede græskarkerner"
        ]
      }
    ],
    "steps": [
      "Blend ingredienserne til dressingen i en foodprocessor. Tilsæt lidt vand, hvis dressingen er for tyk.",
      "Kog ærterne ganske kort, og køl dem i koldt vand.",
      "Vend salat og ærter med dressingen, og drys til sidst med de ristede græskarkerner."
    ],
    "tips": [],
    "missing": "",
    "source": "Håndskrevet",
    "minutes": 15,
    "estimated": true
  },
  {
    "id": "santa-fe-lasagne",
    "title": "Santa Fe-lasagne med kylling",
    "category": "Aftensmad",
    "tags": [
      "tortillalasagne",
      "kyllingelasagne",
      "tex-mex",
      "mexicansk",
      "ovnret"
    ],
    "yield": "10 personer",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "10–12 hvedetortillas (10 tommer)",
          "1 kg kyllingefilet i små stykker",
          "2 store løg, hakkede",
          "2 grønne peberfrugter, hakkede",
          "50 g smør eller margarine",
          "2½ spsk. hvedemel",
          "2 dl Santa Maria Tex krydderimix (100 g)",
          "5 dl Santa Maria Tex Salsa Garlic (500 g)",
          "4½ dl vand",
          "2½ dl piskefløde",
          "12 dl revet ost (500 g)"
        ]
      }
    ],
    "steps": [
      "Svits kylling, løg og peberfrugt i smørret eller margarinen.",
      "Drys mel og krydderimix over. Spæd med vand, fløde og salsa, og lad fyldet koge i 5–10 min.",
      "Læg tortillas, ost og kyllingefyld i lag i et ildfast fad. Begynd og slut med tortillas.",
      "Drys rigeligt med ost over de øverste tortillas, og gratinér lasagnen i ovnen ved 200 °C i ca. 20 min. Tjek, at kyllingen er gennemstegt."
    ],
    "tips": [],
    "missing": "",
    "source": "Håndskrevet",
    "related": [
      "salsa"
    ],
    "minutes": 50,
    "estimated": true,
    "short": "Santa Fe-lasagne"
  },
  {
    "id": "jordbaersmoothie",
    "title": "Jordbærsmoothie",
    "category": "Drikke",
    "tags": [
      "smoothie",
      "jordbær",
      "banan",
      "morgenmad",
      "drikkevarer"
    ],
    "yield": "4 glas",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "1 stor moden banan",
          "250 g frosne jordbær",
          "75 g sukker",
          "¼ l appelsinjuice",
          "¼ l yoghurt naturel eller A38"
        ]
      }
    ],
    "steps": [
      "Hvis du bruger færdigpakkede frosne jordbær, så kog dem i mindst 1 minut, og lad dem køle helt af.",
      "Kom banan, jordbær, sukker, appelsinjuice og yoghurt i en blender. Blend, til smoothien er cremet.",
      "Hæld smoothien i glas, og servér straks."
    ],
    "tips": [
      "Hvis jordbærrene skal koges, kommer afkølingen oveni."
    ],
    "missing": "",
    "source": "Håndskrevet. Rådet om frosne bær er tilføjet fra",
    "reference": {
      "label": "Fødevarestyrelsen",
      "url": "https://www.foedevarestyrelsen.dk/kost-og-foedevarer/alt-om-mad/god-koekkenhygiejne/saadan-goer-du/frosne-baer"
    },
    "minutes": 15,
    "estimated": true
  },
  {
    "id": "risruder",
    "title": "Risruder med fars",
    "category": "Aftensmad",
    "tags": [
      "risret",
      "hakket svinekød",
      "hakket gris",
      "ovnret",
      "billig"
    ],
    "yield": "4 personer",
    "ingredients": [
      {
        "heading": "Risruder",
        "items": [
          "2 dl langkornede ris (160 g)",
          "4 dl vand",
          "1 løg",
          "2 spsk. smør eller margarine",
          "400 g magert, hakket flæskekød",
          "1 tsk. salt",
          "¼ tsk. sort peber",
          "2 æg",
          "1½ tsk. krydderurter, f.eks. merian, timian og oregano",
          "2 dl ketchup",
          "150 g ost, f.eks. Port Salut eller Danbo"
        ]
      },
      {
        "heading": "Til servering",
        "items": [
          "Ærter",
          "Tomater",
          "Grøn salat"
        ]
      }
    ],
    "steps": [
      "Kog risene i usaltet vand under låg ved svag varme i 18 min.",
      "Pil og hak løget. Svits det i smør eller margarine.",
      "Brun det hakkede kød let sammen med løget under omrøring i nogle minutter. Krydr med salt og peber.",
      "Pisk æggene let sammen. Bland ris, kød, æg og krydderurter. Tilsæt eventuelt lidt mere salt.",
      "Kom blandingen i en usmurt, firkantet form på 20 × 20 cm. Hæld ketchup over, og drys med oregano.",
      "Bag retten ved 200 °C i ca. 20 min.",
      "Skær osten i små, tynde trekanter, læg dem oven på ketchuppen, og bag i yderligere 5 min.",
      "Skær retten i portionsstykker, og servér den varm med ærter, tomater og grøn salat."
    ],
    "tips": [
      "Beregn ca. 1 time i alt, heraf ca. 25 min. i ovnen.",
      "Risruderne egner sig ikke til frysning."
    ],
    "missing": "",
    "source": "Det gode Køkken, Forlaget Skandinavisk Press, L37",
    "minutes": 60
  },
  {
    "id": "marinerede-kinarejer",
    "title": "Marinerede kinarejer med avocado og mango",
    "category": "Frokost",
    "tags": [
      "rejer",
      "skaldyr",
      "avocado",
      "mango",
      "lime",
      "ingefær"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "300 g kinarejer eller rejer",
          "3 modne avocadoer",
          "1 stor eller 2 små mangofrugter"
        ]
      },
      {
        "heading": "Marinade",
        "items": [
          "1 spsk. smagsneutral olie",
          "4 tsk. friskpresset limesaft",
          "2 tsk. tamari eller kinesisk soja",
          "2 tsk. revet limeskal",
          "2 tsk. revet frisk ingefær",
          "Peber"
        ]
      }
    ],
    "steps": [
      "Riv limeskallen fint. Skræl ingefæren, og riv også den fint.",
      "Bland limeskal og ingefær med olie, limesaft, tamari eller soja og peber. Smag marinaden til.",
      "Lad kogte, afkølede rejer trække i marinaden på køl i mindst 1 time."
    ],
    "tips": [],
    "missing": "",
    "source": "Håndskrevet. Brugen af kogte rejer og serveringsforslaget er fra en lignende opskrift hos",
    "suggestion": "Skær avocado og mango i tern lige før servering. Vend dem forsigtigt med rejerne og marinaden.",
    "reference": {
      "label": "Rimmers Køkken",
      "url": "https://hellerimmer.blogspot.com/2015/05/hader-avocado-marinerede-kinarejer-med.html"
    },
    "minutes": 80,
    "estimated": true,
    "short": "Kinarejer med avocado og mango"
  },
  {
    "id": "knaekbroed",
    "title": "Knækbrød",
    "category": "Bagværk",
    "tags": [
      "brød",
      "kerner",
      "morgenmad",
      "snack",
      "vegansk"
    ],
    "yield": "2 plader",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "1 dl havregryn",
          "1 dl sesamfrø",
          "1 dl hørfrø",
          "1 dl solsikkekerner",
          "1 dl græskarkerner, gerne ristede",
          "3½ dl hvedemel",
          "2 dl vand",
          "1¼ dl olie",
          "1 tsk. bagepulver",
          "2½ tsk. salt"
        ]
      }
    ],
    "steps": [
      "Rør alle ingredienserne sammen, og del dejen i 2 portioner.",
      "Rul hver portion ud mellem 2 stykker bagepapir på en bageplade.",
      "Fjern det øverste stykke bagepapir. Rids dejen med en kniv, hvor knækbrødet skal deles efter bagning.",
      "Bag midt i ovnen ved 200 °C i 15–20 min., til knækbrødet er gyldent.",
      "Lad knækbrødet køle helt af på en bagerist, og knæk det i stykker."
    ],
    "tips": [
      "Brug eventuelt lidt mindre salt."
    ],
    "missing": "",
    "source": "Håndskrevet",
    "minutes": 35,
    "estimated": true,
    "short": "Knækbrød med kerner"
  },
  {
    "id": "kagen-du-ved-nok",
    "title": "Kagen du ved nok!",
    "category": "Bagværk",
    "tags": [
      "bradepandekage",
      "chokoladekage",
      "kaffe",
      "kokos",
      "den du ved nok",
      "sødt",
      "kage"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "Dej",
        "items": [
          "500 g sukker",
          "4 æg",
          "450 g mel",
          "4 tsk. vaniljesukker",
          "3 spsk. kakao",
          "4 tsk. bagepulver",
          "3¾ dl mælk",
          "300 g smeltet margarine"
        ]
      },
      {
        "heading": "Fyld",
        "items": [
          "200 g smeltet margarine",
          "7 spsk. kaffe",
          "2½ spsk. kakao",
          "3 tsk. vaniljesukker",
          "100 g kokosmel",
          "375 g flormelis"
        ]
      }
    ],
    "steps": [
      "Pisk sukker og æg sammen.",
      "Bland mel, vaniljesukker, kakao og bagepulver. Rør blandingen og mælken i de piskede æg. Rør til sidst den smeltede margarine i.",
      "Bag kagen ved 190 °C i 40–50 minutter. Dæk den eventuelt med stanniol efter 20 minutter."
    ],
    "tips": [
      "En halv portion passer til den lille røde bradepande."
    ],
    "missing": "Bogen angiver kun ingredienserne til fyldet.",
    "source": "Håndskrevet",
    "suggestion": "Rør den smeltede margarine sammen med kaffe, kakao, vaniljesukker, kokosmel og flormelis. Fordel fyldet på den lune kage.",
    "minutes": 75,
    "estimated": true
  },
  {
    "id": "kartoffelsuppe",
    "title": "Kartoffelsuppe med hakket kød",
    "category": "Aftensmad",
    "tags": [
      "suppe",
      "kartofler",
      "hakket kød",
      "billig",
      "hverdagsmad"
    ],
    "yield": "4 personer",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "2 løg",
          "Smør eller margarine",
          "¾ kg kartofler",
          "Salt og peber",
          "1 tsk. paprika",
          "1 liter bouillon",
          "250 g hakket kød",
          "1 spsk. mild chilisauce eller 3 spsk. tomatpuré",
          "1 bundt persille"
        ]
      }
    ],
    "steps": [
      "Hak løgene groft, og svits dem i smør eller margarine i en gryde.",
      "Skræl kartoflerne, og skær dem i skiver. Kom dem i gryden sammen med salt, peber, paprika og bouillon.",
      "Lad suppen koge under låg ved svag varme i ca. 10 min., til kartoflerne begynder at blive møre.",
      "Brun kødet på en pande. Del det med en gaffel undervejs, så det ikke klumper.",
      "Kom kødet og chilisaucen eller tomatpuréen i suppen. Kog videre i 10 min., til kartoflerne begynder at koge ud.",
      "Spæd eventuelt med lidt ekstra bouillon, hvis suppen er blevet for tyk. Den skal stadig være fyldig. Smag til med salt og peber.",
      "Hak persillen, og servér suppen med et stort drys på toppen."
    ],
    "tips": [
      "Beregn ca. 45 min. i alt.",
      "Suppen egner sig ikke til frysning."
    ],
    "missing": "",
    "source": "Det gode Køkken, Forlaget Skandinavisk Press, H54",
    "minutes": 45
  },
  {
    "id": "kalkunsalat",
    "title": "Mexicanskinspireret kalkunsalat",
    "category": "Frokost",
    "tags": [
      "mexicansk",
      "salat",
      "kalkun",
      "majs",
      "spinat",
      "rosiner"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "300 g kalkunbryst"
        ]
      },
      {
        "heading": "Marinade",
        "items": [
          "3 spsk. smagsneutral olie",
          "1 fed hvidløg",
          "1 spsk. stødt koriander",
          "½ tsk. stødt chili eller cayennepeber",
          "1 tsk. stødt anis",
          "1 nip stødt kanel",
          "Salt"
        ]
      },
      {
        "heading": "Salat",
        "items": [
          "40 g rosiner (4 spsk.)",
          "4 tsk. friskpresset citronsaft",
          "300 g tomater (ca. 2 stk.)",
          "200 g frisk spinat eller anden grøn salat",
          "1–2 majskolber eller 125 g minimajs (1 bakke)",
          "Salt"
        ]
      }
    ],
    "steps": [
      "Rør olie, hvidløg, krydderier og salt sammen til en marinade. Skær kalkunen i 2 cm brede strimler, og lad dem trække i marinaden på køl i ca. ½ time, gerne længere.",
      "Skær majskolberne i 3 cm tykke skiver, og kog dem i saltet vand. Skær tomaterne i små tern og spinaten i grove strimler.",
      "Svits kalkunen i marinaden sammen med rosinerne ved stærk varme i ca. 3 minutter, til kødet er gennemstegt. Tag det af varmen, og tilsæt citronsaften.",
      "Lad kød og marinade køle af, og bland det hele med de øvrige ingredienser."
    ],
    "tips": [],
    "missing": "",
    "source": "Håndskrevet",
    "minutes": 60,
    "estimated": true,
    "short": "Mexicansk kalkunsalat"
  },
  {
    "id": "vafler",
    "title": "Vafler",
    "category": "Sødt",
    "tags": [
      "vafler",
      "kærnemælk",
      "morgenmad",
      "dessert",
      "brunch",
      "søde sager"
    ],
    "yield": "6–10 stk.",
    "ingredients": [
      {
        "heading": "Dej",
        "items": [
          "250 g mel",
          "85 g smeltet smør",
          "15 g sukker",
          "2 æg",
          "1½ dl mælk",
          "1½ dl kærnemælk",
          "2 stiftpiskede æggehvider"
        ]
      },
      {
        "heading": "Smag",
        "items": [
          "Kardemomme",
          "Vaniljesukker",
          "Revet citronskal"
        ]
      }
    ],
    "steps": [
      "Bland mel og sukker. Tilsæt mælk, kærnemælk og smeltet smør, og tilsæt derefter æggene.",
      "Pisk det hele godt sammen. Smag til med kardemomme, vaniljesukker og citronskal. Vend de stiftpiskede æggehvider i."
    ],
    "tips": [],
    "missing": "Bogen slutter, når æggehviderne er vendt i. Den nævner kærnemælk og smagsgiverne i ingredienslisten. Tidspunktet for at tilsætte dem er et forslag.",
    "source": "Håndskrevet",
    "suggestion": "Bag vaflerne i et varmt vaffeljern, til de er gyldne.",
    "minutes": 30,
    "estimated": true
  },
  {
    "id": "aubergineret",
    "title": "Persisk aubergineret",
    "category": "Aftensmad",
    "tags": [
      "persisk",
      "aubergine",
      "tomater",
      "mynte",
      "vegetarisk"
    ],
    "yield": "4 personer",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "1 aubergine",
          "2 spsk. groft salt",
          "1 spsk. olivenolie",
          "2 løg",
          "4 fed hvidløg",
          "½–1 tsk. stødt kanel",
          "½–1 tsk. stødt spidskommen",
          "½–1 tsk. stødt paprika",
          "½–1 tsk. stødt gurkemeje",
          "6 tomater",
          "½ dl vand",
          "1 lille håndfuld frisk mynte"
        ]
      }
    ],
    "steps": [
      "Skær auberginen i tern på ca. 2 × 2 cm. Størrelsen behøver ikke at være præcis. Kom ternene i en skål med koldt vand, drys groft salt i vandet, og rør rundt. Lad ternene stå i 15 minutter.",
      "Hak løg og hvidløg. Varm olivenolien op på en pande ved middel varme, og steg løgene, til de er klare.",
      "Kom hvidløg og krydderier på panden, og steg videre i 1–2 minutter. Hæld saltvandet fra auberginen.",
      "Steg aubergineternene i ca. 10 minutter, til de begynder at blive bløde.",
      "Halver tomaterne, og fjern kernerne. Skær de halve tomater over igen, og kom dem på panden. Tilsæt vand.",
      "Læg låg på, og lad retten simre i ca. 20 minutter ved lav varme. Tilsæt lidt ekstra vand efter behov. Smag til med salt, og vend hakket mynte i."
    ],
    "tips": [
      "Server retten varm, gerne i de indiske madpandekager med persisk dip."
    ],
    "missing": "",
    "source": "Udklip. De manglende trin er suppleret fra",
    "reference": {
      "label": "FOF Aarhus",
      "url": "https://www.fof.dk/aarhus/fof-inspiration/opskrifter/verdenskoekkenet/persisk-mad"
    },
    "related": [
      "indiske-madpandekager",
      "persisk-dip"
    ],
    "minutes": 55,
    "estimated": true
  },
  {
    "id": "persisk-dip",
    "title": "Persisk dip",
    "category": "Tilbehør",
    "tags": [
      "persisk",
      "dip",
      "spinat",
      "yoghurt",
      "valnødder",
      "vegetarisk"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "250 g frisk spinat",
          "3 dl græsk yoghurt eller en anden tyk yoghurt",
          "1 fed hvidløg",
          "100 g valnødder",
          "1 spsk. olivenolie",
          "½ tsk. stødt kanel",
          "½ tsk. salt"
        ]
      }
    ],
    "steps": [
      "Skyl spinaten, og damp den under låg i et par minutter ved høj varme. Lad den køle af i en si, og klem væden ud.",
      "Hak valnødderne groft, og riv hvidløget. Rør begge dele i yoghurten sammen med olie, kanel og salt.",
      "Vend spinaten i yoghurten. Smag til, stil skålen på køl i 15 minutter, og rør rundt før servering."
    ],
    "tips": [],
    "missing": "",
    "source": "Udklip. Fremgangsmåden er suppleret fra",
    "reference": {
      "label": "FOF Aarhus",
      "url": "https://www.fof.dk/aarhus/fof-inspiration/opskrifter/verdenskoekkenet/persisk-mad"
    },
    "related": [
      "aubergineret",
      "indiske-madpandekager"
    ],
    "minutes": 25,
    "estimated": true
  },
  {
    "id": "indiske-madpandekager",
    "title": "Indiske madpandekager",
    "category": "Tilbehør",
    "tags": [
      "indisk",
      "pandekager",
      "kikærtemel",
      "vegetarisk"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "3 dl kikærtemel",
          "2½ dl hvedemel",
          "6 dl koldt vand",
          "1 tsk. bagepulver",
          "Salt",
          "Olie til stegning"
        ]
      }
    ],
    "steps": [
      "Rør kikærtemel, hvedemel, koldt vand, bagepulver og salt sammen i en skål. Brug et piskeris, hvis der er klumper i dejen.",
      "Kom olie på en varm pande. Hæld lidt dej på panden, og fordel den som til en almindelig pandekage.",
      "Steg pandekagen, til den er gylden. Vend den, og steg den på den anden side."
    ],
    "tips": [],
    "missing": "",
    "source": "Persisk mad, s. 3 ·",
    "reference": {
      "label": "FOF Aarhus",
      "url": "https://www.fof.dk/aarhus/fof-inspiration/opskrifter/verdenskoekkenet/persisk-mad"
    },
    "related": [
      "aubergineret",
      "persisk-dip"
    ],
    "minutes": 25,
    "estimated": true
  },
  {
    "id": "mandelmazariner",
    "title": "Mandelmazariner",
    "category": "Bagværk",
    "tags": [
      "mazariner",
      "mørdej",
      "mandler",
      "tærte",
      "konditorkager",
      "fryseegnet",
      "sødt",
      "kage"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "Mørdej",
        "items": [
          "125 g hvedemel",
          "85 g smør eller margarine ved stuetemperatur",
          "60 g flormelis",
          "1 æggeblomme"
        ]
      },
      {
        "heading": "Fyld og pynt",
        "items": [
          "1½ dl mandler",
          "90 g flormelis",
          "75 g smør eller margarine",
          "1–2 æg",
          "Smuttede, snittede mandler til pynt"
        ]
      }
    ],
    "steps": [
      "Smuldr det bløde smør eller margarinen i melet. Tilsæt flormelis og æggeblomme, og ælt dejen sammen med let hånd. Lad den hvile køligt i ca. 1 time.",
      "Smør linseformene, og tryk dejen ud i dem.",
      "Smut mandlerne til fyldet, og mal dem i en mandelkværn.",
      "Rør flormelis og smør eller margarine hvidt. Pisk æggene sammen, og rør dem i lidt ad gangen.",
      "Bland de malede mandler i. Fyldet må ikke blive for fast, så tilsæt eventuelt lidt mere æg.",
      "Kom ca. 1 tsk. fyld i hver form, og drys med de snittede mandler.",
      "Bag mazarinerne ved 200 °C i ca. 20 min., til de er let gyldne."
    ],
    "tips": [
      "Beregn 1 time og 45 min. i alt, heraf 1 times hviletid.",
      "Har du ingen linseforme, kan du bage én stor tærte og skære den i snitter.",
      "Ekstra mørdej kan holde sig ca. 1 uge i køleskabet eller fryses ned.",
      "De færdige mazariner kan også fryses."
    ],
    "missing": "",
    "source": "Det gode Køkken, Forlaget Skandinavisk Press, B12",
    "minutes": 105
  },
  {
    "id": "spidskaalssalat",
    "title": "Spidskålssalat med æbler og stegt kylling",
    "category": "Frokost",
    "tags": [
      "spidskålsalat",
      "salat",
      "kylling",
      "æble",
      "mandler",
      "ingefær"
    ],
    "yield": "4 personer",
    "ingredients": [
      {
        "heading": "Kylling",
        "items": [
          "4 kyllingebryster med skind",
          "3–4 kviste timian",
          "1 fed hvidløg",
          "Olivenolie",
          "Salt og peber"
        ]
      },
      {
        "heading": "Salat",
        "items": [
          "Spidskål",
          "Æbler",
          "Mandler",
          "Mynte",
          "Purløg"
        ]
      },
      {
        "heading": "Dressing",
        "items": [
          "1 citron",
          "3 spsk. fintrevet ingefær",
          "4 spsk. olivenolie",
          "Salt og peber"
        ]
      }
    ],
    "steps": [
      "Tænd ovnen på 200 °C. Kom olivenolie i en skål. Pil og pres hvidløget. Skyl og hak timian. Rør hvidløg og timian i olien, og krydr med salt og peber.",
      "Pensl kyllingebrysterne med krydderolien, og steg dem i ovnen, til de er møre og gennemstegte.",
      "Snit spidskålen fint, og kom den i en skål. Skyl æblerne, og skær dem i tern. Hak mandlerne groft og mynte og purløg helt fint.",
      "Bland æbletern, mandler og de hakkede krydderurter med spidskålen.",
      "Pres saften af citronen ned i en skål. Riv ingefæren fint, og rør den i citronsaften sammen med olivenolien. Krydr med salt og peber.",
      "Hæld dressingen over salaten, og bland godt. Server den stegte kylling til."
    ],
    "tips": [],
    "missing": "Mængderne til salaten, mængden af olie til kyllingen og stegetiden er skjult på udklippet.",
    "source": "Bladudklip",
    "minutes": null,
    "short": "Spidskålssalat med kylling"
  },
  {
    "id": "salsa",
    "title": "Salsa",
    "category": "Tilbehør",
    "tags": [
      "tomatsalsa",
      "kyllingelasagne",
      "Santa Fe",
      "tex-mex",
      "vegetarisk"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "1 dåse flåede tomater",
          "1 finthakket løg",
          "1 fed knust hvidløg",
          "½ grøn peberfrugt, meget finthakket",
          "½ tsk. koriander",
          "Chili"
        ]
      }
    ],
    "steps": [
      "Kog alle ingredienserne sammen."
    ],
    "tips": [
      "Brug for eksempel salsaen til kyllingelasagne."
    ],
    "missing": "",
    "source": "Håndskrevet",
    "related": [
      "santa-fe-lasagne"
    ],
    "minutes": 15,
    "estimated": true
  },
  {
    "id": "daddelkugler",
    "title": "Daddelkugler",
    "category": "Sødt",
    "tags": [
      "konfekt",
      "dadler",
      "appelsin",
      "chokolade",
      "uden bagning",
      "søde sager"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "Daddelmasse",
        "items": [
          "300 g udstenede dadler (ca. 1 pose)",
          "3–4 spsk. kakao, alt efter hvor kraftig den er",
          "1–2 tsk. vaniljesukker",
          "2–3 spsk. Nutella",
          "Revet skal af økologisk appelsin",
          "Ca. 1–1½ dl havregryn",
          "Evt. lidt appelsinsaft"
        ]
      },
      {
        "heading": "Overtræk",
        "items": [
          "Smeltet chokolade",
          "Lidt flagesalt"
        ]
      }
    ],
    "steps": [
      "Blend dadler, kakao, vaniljesukker, Nutella, appelsinskal og havregryn i en foodprocessor eller lignende. Pres lidt appelsinsaft i, hvis massen er for tør.",
      "Stil massen på køl i mindst 1 time. Tril den derefter til kugler.",
      "Vend kuglerne i smeltet chokolade, og drys med lidt flagesalt, inden chokoladen størkner."
    ],
    "tips": [
      "Målene er omtrentlige, især mængden af havregryn."
    ],
    "missing": "",
    "source": "Privat opskrift",
    "minutes": 90,
    "estimated": true
  },
  {
    "id": "kidneyboennegratin",
    "title": "Kidneybønnegratin",
    "category": "Aftensmad",
    "tags": [
      "vegetarisk",
      "bønner",
      "svampe",
      "ovnret",
      "gratin"
    ],
    "yield": "2–3 personer",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "150 g tørrede røde kidneybønner (ca. 300 g kogte)",
          "250 g champignoner",
          "1–2 løg",
          "½ citron",
          "1 spsk. olie",
          "2½ dl fløde (13 %)",
          "3 æg",
          "150 g mild revet ost",
          "Salt",
          "Peber",
          "Paprika"
        ]
      }
    ],
    "steps": [
      "Læg bønnerne i blød i køleskabet natten over, ca. 12 timer. Hæld udblødningsvandet væk, og kog bønnerne i frisk vand i mindst 30 min., til de er helt møre.",
      "Skær champignonerne i skiver, og dryp dem med citronsaft. Hak løgene.",
      "Svits løg og champignoner ved kraftig varme i olien. Kom dem i et smurt gratinfad sammen med de kogte bønner.",
      "Pisk fløde og æg sammen, krydr med salt og peber, og rør den revne ost i.",
      "Hæld æggeblandingen over bønner og champignoner, og drys med paprika.",
      "Gratinér retten midt i ovnen ved 210 °C i ca. 30 min. Mærk efter med en stegegaffel, om gratinen er færdig."
    ],
    "tips": [
      "I den håndskrevne opskrift står der 25–30 min. til bønnerne. Kogetiden er her justeret til mindst 30 min. efter Fødevarestyrelsens råd om kidneybønner."
    ],
    "missing": "",
    "source": "Håndskrevet. Kogetiden for bønner er tilpasset efter råd fra",
    "reference": {
      "label": "Fødevarestyrelsen",
      "url": "https://www.foedevarestyrelsen.dk/kost-og-foedevarer/alt-om-mad/kemi-i-maden/mad-med-uoensket-kemi/boenner"
    },
    "minutes": 810,
    "estimated": true
  },
  {
    "id": "citronkage",
    "title": "Citron- og kokoskage med mokkaglasur",
    "category": "Bagværk",
    "tags": [
      "bradepandekage",
      "kage",
      "citron",
      "glasur",
      "sødt",
      "kage"
    ],
    "yield": "8 personer",
    "ingredients": [
      {
        "heading": "Kage",
        "items": [
          "250 g smør",
          "2 citroner",
          "5 dl sukker",
          "5 æg",
          "5 dl hvedemel",
          "2 dl revet kokos",
          "3 tsk. bagepulver",
          "2 tsk. vaniljesukker"
        ]
      },
      {
        "heading": "Mokkaglasur",
        "items": [
          "100 g smør",
          "5 dl flormelis",
          "3 spsk. kakao",
          "2 tsk. vaniljesukker",
          "½ dl espresso",
          "3 spsk. knuste kaffebønner til pynt"
        ]
      }
    ],
    "steps": [
      "Tænd ovnen på 200 °C. Smelt smørret til kagen i en lille gryde, og stil det til side.",
      "Tag strimler af citronskallen med et juliennejern, og hak dem fint. Skær resten af skallen og den hvide hinde af, og smid det ud. Skær citronerne i skiver og derefter i små tern.",
      "Pisk æg og sukker i en skål. Tilsæt citrontern og hakket skal, og pisk det hele ensartet.",
      "Vend de tørre ingredienser sammen i en anden skål. Pisk dem i æggesnapsen, til dejen er jævn. Tilsæt til sidst det smeltede smør, og pisk igen.",
      "Beklæd en bradepande med bagepapir, og hæld dejen i. Bag kagen midt i ovnen i 20–25 minutter. Tjek med en gaffel, at kagen er tør i midten, inden du tager den ud. Lad den køle helt af.",
      "Smelt smørret til glasuren. Rør espresso, flormelis, kakao og vaniljesukker i. Fordel glasuren på den kolde kage."
    ],
    "tips": [
      "I Samvirkes udgave drysses kagen med knuste kaffebønner og stilles på køl, til glasuren har sat sig.",
      "Beregn også tid til afkøling."
    ],
    "missing": "",
    "source": "Håndskrevet. Navn, mængder, pynt og ovntemperatur er suppleret fra en opskrift med samme fremgangsmåde i",
    "reference": {
      "label": "Samvirke",
      "url": "https://samvirke.dk/opskrifter/citron-og-kokoskage-med-mokkaglasur"
    },
    "minutes": 70,
    "estimated": true
  },
  {
    "id": "mosters-paella",
    "title": "Mosters paella fra Torremolinos",
    "category": "Aftensmad",
    "tags": [
      "spansk",
      "risret",
      "skaldyr",
      "kylling",
      "muslinger"
    ],
    "yield": "6 personer",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "1 hel kylling, skåret i stykker, eller 12 kyllingelår",
          "12 blåmuslinger",
          "½ flaske hvidvin",
          "2 røde peberfrugter i strimler",
          "2 kopper ærter",
          "2 citroner, heraf 1 til saft",
          "6 jomfruhummere",
          "200 g små rejer",
          "½ hvidløg, hakket",
          "8 dl vand med hønsebouillon",
          "6 dl ris"
        ]
      },
      {
        "heading": "Desuden nævnt i fremgangsmåden",
        "items": [
          "Olivenolie til bruning",
          "Løg",
          "Safran",
          "Salt",
          "Peber",
          "¼ kop olivenolie"
        ]
      }
    ],
    "steps": [
      "Brun kyllingestykkerne let i olivenolie, og tag dem op.",
      "Steg løg, peberfrugt og hvidløg. Tilsæt safran, salt, peber og saften af den ene citron.",
      "Tilsæt ¼ kop olivenolie, hønsebouillon og ris. Læg kyllingestykkerne i."
    ],
    "tips": [
      "Opskriften slutter, inden retten er spiseklar. Kyllingen skal være gennemstegt, og skaldyrene skal tilberedes før servering."
    ],
    "missing": "Den sidste side mangler. Tilberedningen af skaldyrene og resten af kogetiden for ris og kylling er ikke med. Løgmængden er ikke angivet.",
    "source": "Håndskrevet",
    "minutes": null,
    "short": "Mosters paella"
  },
  {
    "id": "fastelavnsboller",
    "title": "Fastelavnsboller",
    "category": "Bagværk",
    "tags": [
      "fastelavn",
      "boller",
      "gærdej",
      "vaniljecreme",
      "ymer",
      "sødt",
      "kage"
    ],
    "yield": "Ca. 20 stk.",
    "ingredients": [
      {
        "heading": "Dej",
        "items": [
          "175 g margarine",
          "1 dl vand",
          "50 g gær",
          "½ tsk. salt",
          "1 spsk. sukker",
          "1 dl ymer",
          "1 æg",
          "Ca. 8½ dl hvedemel"
        ]
      },
      {
        "heading": "Creme",
        "items": [
          "4 æg",
          "4 spsk. sukker",
          "2 spsk. Maizena",
          "5 dl mælk",
          "1 tsk. vaniljesukker"
        ]
      },
      {
        "heading": "Pensling",
        "items": [
          "Æg"
        ]
      }
    ],
    "steps": [
      "Smelt margarinen, og tilsæt vandet. Opløs gæren i blandingen, når den er lillefingervarm.",
      "Tilsæt salt, sukker, ymer, æg og halvdelen af melet. Tilsæt mere mel, indtil dejen slipper. Lad dejen hæve i 45 minutter.",
      "Pisk æg, sukker, Maizena og mælk sammen i en gryde. Kog cremen op under piskning, og smag den til med vaniljesukker.",
      "Rul dejen ud, og skær den i ca. 20 firkanter på 10 × 10 cm.",
      "Læg 1 spsk. creme på hver firkant. Fold hjørnerne sammen, og sæt bollerne på en bageplade med sammenføjningerne nedad.",
      "Lad bollerne efterhæve i 10 minutter. Pensl dem med æg."
    ],
    "tips": [],
    "missing": "Bogen slutter med penslingen. Bagetid og ovntemperatur er ikke angivet.",
    "source": "Håndskrevet",
    "minutes": null
  },
  {
    "id": "tunmousse",
    "title": "Tunmousse",
    "category": "Frokost",
    "tags": [
      "forret",
      "fisk",
      "tun",
      "dild",
      "kaviar"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "Mousse",
        "items": [
          "2 dåser tun",
          "1 spsk. dild",
          "50 g mayonnaise",
          "50 g cremefraiche",
          "Salt og peber",
          "1 spsk. revet løg",
          "Saft af 1 citron",
          "Husblas i blade",
          "¼ dl piskefløde"
        ]
      },
      {
        "heading": "Pynt",
        "items": [
          "Kaviar",
          "Persille"
        ]
      }
    ],
    "steps": [
      "Mos tunen. Bland den med dild, mayonnaise, cremefraiche, salt, peber, revet løg og citronsaft.",
      "Hæld husblassen i. Pisk fløden, og vend den i moussen.",
      "Pynt med kaviar og persille."
    ],
    "tips": [],
    "missing": "Antallet af blade husblas er skåret af. Mængderne for tun, dild, mayonnaise, cremefraiche og løg er aflæst gennem papiret og er usikre.",
    "source": "Håndskrevet",
    "minutes": null
  },
  {
    "id": "chokoladesnitter",
    "title": "Sprøde chokoladesnitter",
    "category": "Bagværk",
    "tags": [
      "småkager",
      "chokolade",
      "kakao",
      "kaffe",
      "fryseegnet",
      "sødt",
      "kage"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "Dej",
        "items": [
          "300 g hvedemel",
          "1 tsk. bagepulver",
          "200 g sukker",
          "1 tsk. vaniljesukker",
          "2 spsk. kakao",
          "200 g smør",
          "1 æg"
        ]
      },
      {
        "heading": "Pensling og drys",
        "items": [
          "1 æggehvide",
          "Sukker til drys"
        ]
      }
    ],
    "steps": [
      "Bland hvedemel, bagepulver, sukker, vaniljesukker og kakao i en skål.",
      "Hak smørret ud i melblandingen med en kniv, og smuldr det med fingrene.",
      "Pisk ægget sammen, og tilsæt det. Ælt dejen, til den er ret lind.",
      "Tril dejen til stænger på ca. 3 cm i tykkelsen. Tryk dem let flade, og læg dem på en bageplade med bagepapir.",
      "Pisk æggehviden sammen, pensl stængerne med den, og drys med sukker.",
      "Bag stængerne ved 200 °C i 15–20 minutter. Skær dem straks i skrå snitter, når de kommer ud af ovnen.",
      "Lad snitterne køle af, og opbevar dem i en kagedåse."
    ],
    "tips": [
      "Beregn ca. 1 time i alt, heraf 15–20 minutter i ovnen.",
      "Server gerne snitterne til en kop mokka. De kan fryses."
    ],
    "missing": "",
    "source": "Det gode Køkken, Forlaget Skandinavisk Press, A11",
    "minutes": 60
  },
  {
    "id": "hyldeblomstdrik",
    "title": "Hyldeblomstdrik",
    "category": "Drikke",
    "tags": [
      "hyldeblomster",
      "hyldeblomstsaft",
      "saft",
      "citron",
      "sommer",
      "drikkevarer"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "Hyldeblomstklaser uden stilk",
          "Citronsyre",
          "Saft af 2 citroner",
          "500 g melis",
          "500 g farin",
          "Kogende vand"
        ]
      }
    ],
    "steps": [
      "Bland hyldeblomster, citronsyre, citronsaft, melis og farin. Hæld kogende vand over."
    ],
    "tips": [],
    "missing": "På siden mangler mængderne af hyldeblomster, citronsyre og vand samt trækketiden. Målene for melis og farin er aflæst gennem papiret og er usikre.",
    "source": "Håndskrevet",
    "minutes": null
  },
  {
    "id": "mandelsnitter",
    "title": "Trekantede mandelsnitter",
    "category": "Bagværk",
    "tags": [
      "mandeltrekanter",
      "mørdej",
      "småkager",
      "chokolade",
      "fryseegnet",
      "sødt",
      "kage"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "Mørdej",
        "items": [
          "300 g mel",
          "75 g malede mandler",
          "1 stort æg",
          "100 g sukker",
          "1 tsk. vaniljesukker",
          "150 g smør eller margarine"
        ]
      },
      {
        "heading": "Til udrulning og pensling",
        "items": [
          "Bagepapir",
          "2 spsk. mælk eller fløde til pensling"
        ]
      },
      {
        "heading": "Fyld og pynt",
        "items": [
          "5 spsk. honning",
          "100 g smør",
          "125 g sukker",
          "200 g smuttede mandler i skiver eller strimler",
          "150 g overtrækschokolade (valgfrit)"
        ]
      }
    ],
    "steps": [
      "Bland ingredienserne til mørdejen, og ælt hurtigt dejen sammen. Lad den hvile i køleskabet i ½ time.",
      "Rul dejen ud på bagepapir til en firkantet plade, 2–3 mm tyk. Læg papiret med dejen på en bageplade, og pensl med mælk eller fløde.",
      "Kom honning, smør og sukker i en gryde, og varm det op under omrøring. Tilsæt mandlerne, giv fyldet et opkog, og lad det køle lidt af.",
      "Smør fyldet på dejen. Lad en fingerbred kant være fri hele vejen rundt.",
      "Bag kagen i en forvarmet ovn ved 200 °C i ca. 20 min.",
      "Lad kagen køle lidt af. Skær den i trekanter med en skarp kniv, mens den stadig er lun.",
      "Lad snitterne køle helt af på en bagerist. Dyp eventuelt hjørnerne i smeltet chokolade."
    ],
    "tips": [
      "Snitterne kan fryses. Tag dem op af fryseren 1 time før brug."
    ],
    "missing": "",
    "source": "Håndskrevet",
    "minutes": 80,
    "estimated": true
  },
  {
    "id": "medaljer",
    "title": "Medaljer",
    "category": "Bagværk",
    "tags": [
      "mørdej",
      "kagecreme",
      "konditorkager",
      "glasur",
      "ribsgelé",
      "sødt",
      "kage"
    ],
    "yield": "Ca. 25 stk.",
    "ingredients": [
      {
        "heading": "Mørdej",
        "items": [
          "250 g hvedemel",
          "190 g smør eller margarine",
          "125 g flormelis",
          "2 æggeblommer"
        ]
      },
      {
        "heading": "Kagecreme til halvdelen",
        "items": [
          "6 æggeblommer",
          "3 spsk. sukker",
          "3 spsk. mel",
          "2½ dl mælk",
          "Saft af ½ citron",
          "½ vaniljestang"
        ]
      },
      {
        "heading": "Glasur og pynt",
        "items": [
          "Vand",
          "Flormelis",
          "Ribsgelé"
        ]
      }
    ],
    "steps": [
      "Smuldr smør eller margarine i melet, og bland flormelis i. Tilsæt æggeblommerne, og saml dejen.",
      "Lad dejen hvile i ½–1 time. Lav kagecremen imens.",
      "Pisk æggeblommer og sukker til cremen, til massen er lys og skummende.",
      "Rør mel, mælk, citronsaft og vanilje i. Varm forsigtigt cremen op under omrøring, og lad den køle af.",
      "Rul dejen tyndt ud, og stik runde bunde ud. Læg dem på en smurt bageplade, og bag dem gyldne ved 200 °C i 5–7 min.",
      "Rør en glasur af vand og flormelis. Pynt halvdelen af de bunde, du vil bruge, med glasur og ribsgelé.",
      "Fordel kagecremen på den anden halvdel, og læg de pyntede bunde ovenpå."
    ],
    "tips": [
      "Cremen rækker til omtrent halvdelen af kagerne. Lav en dobbelt portion creme, hvis du vil samle alle medaljerne på én gang.",
      "Beregn ca. 1 time i alt, heraf 5–7 min. i ovnen.",
      "De bagte bunde kan holde sig længe i en kagedåse. Vent med at samle medaljerne, til de skal bruges.",
      "De færdige medaljer egner sig ikke til frysning."
    ],
    "missing": "",
    "source": "Det gode Køkken, Forlaget Skandinavisk Press, K10",
    "minutes": 60
  },
  {
    "id": "havregrynskugler",
    "title": "Havregrynskugler",
    "category": "Sødt",
    "tags": [
      "konfekt",
      "jul",
      "havregryn",
      "portvin",
      "uden bagning",
      "søde sager"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "250 g havregryn",
          "150 g melis",
          "50 g kakao",
          "50 g margarine eller smør",
          "2 spsk. vin (portvin)",
          "1 dl fløde",
          "Mandelessens"
        ]
      }
    ],
    "steps": [],
    "tips": [],
    "missing": "Den håndskrevne opskrift har kun en ingrediensliste.",
    "source": "Håndskrevet",
    "suggestion": "Rør ingredienserne sammen med blødt smør eller margarine. Smag forsigtigt til med mandelessens. Lad massen sætte sig på køl, og tril små kugler.",
    "minutes": null
  },
  {
    "id": "linser",
    "title": "Linser",
    "category": "Bagværk",
    "tags": [
      "mørdej",
      "kager",
      "vaniljecreme",
      "cremelinser",
      "fryseegnet",
      "sødt",
      "kage"
    ],
    "yield": "Ca. 20 stk.",
    "ingredients": [
      {
        "heading": "Mørdej",
        "items": [
          "250 g hvedemel",
          "190 g smør eller margarine",
          "120 g flormelis",
          "2 æggeblommer"
        ]
      },
      {
        "heading": "Creme",
        "items": [
          "3 æggeblommer",
          "3 spsk. sukker",
          "½ spsk. maizena",
          "1½ dl mælk",
          "Korn af ½ vaniljestang"
        ]
      }
    ],
    "steps": [
      "Smuldr smør eller margarine i melet. Tilsæt flormelis og æggeblommer, og ælt dejen hurtigt sammen.",
      "Lad dejen hvile køligt i ca. 1 time, så den bliver lettere at arbejde med.",
      "Pisk æggeblommer og sukker til cremen, til massen er lys og skummende. Tilsæt maizena, mælk og vaniljekorn, og varm cremen op under piskning.",
      "Smør linseformene, og tryk dejen ud i dem. Gem noget af dejen til låg. Kom 1 tsk. creme i hver form.",
      "Rul resten af dejen ud, og stik runde låg ud med et glas. Tryk lågene fast på linserne.",
      "Bag linserne ved 200 °C i ca. 15 min. Tag dem straks ud af formene."
    ],
    "tips": [
      "Beregn ca. 1 time til tilberedning og yderligere 1 time til at lade dejen hvile.",
      "Bag gerne en stor portion. Linserne kan holde sig ca. 2 måneder i fryseren."
    ],
    "missing": "",
    "source": "Det gode Køkken, Forlaget Skandinavisk Press, F60",
    "minutes": 120
  },
  {
    "id": "ruths-klejner",
    "title": "Ruths klejner",
    "category": "Bagværk",
    "tags": [
      "jul",
      "klejner",
      "småkager",
      "kardemomme",
      "appelsin",
      "sødt",
      "kage"
    ],
    "yield": "Stor portion",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "125 g margarine",
          "1 kop melis",
          "1 kop fløde",
          "2 æg",
          "½ tsk. hjortetaksalt",
          "Evt. kardemomme og skal af 1 appelsin eller lidt citronsaft",
          "Mel, så meget som dejen kan tage"
        ]
      }
    ],
    "steps": [
      "Ælt ingredienserne sammen med så meget mel, som dejen kan tage."
    ],
    "tips": [
      "Kardemomme og appelsinskal eller lidt citronsaft kan tilsættes efter smag."
    ],
    "missing": "Opskriften dækker kun dejen. Udskæring, vridning og kogning er ikke beskrevet.",
    "source": "Håndskrevet",
    "minutes": null
  },
  {
    "id": "fransk-chokoladekage",
    "title": "Fransk chokoladekage",
    "category": "Bagværk",
    "tags": [
      "chokolade",
      "kage",
      "cremefraiche",
      "sødt",
      "kage"
    ],
    "yield": "6 personer",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "100 g mel",
          "60 g kakao",
          "2 tsk. bagepulver",
          "1 tsk. salt",
          "275 g mørk chokolade (70 %)",
          "120 g smør i små stykker",
          "6 æg",
          "500 g sukker",
          "Korn af 1 vaniljestang",
          "1½ dl cremefraiche",
          "Smør og mel til formen"
        ]
      }
    ],
    "steps": [
      "Varm ovnen op til 170 °C. Smør en springform eller sandkageform, og drys den med mel. Bank det løse mel ud.",
      "Sigt kakao, mel, salt og bagepulver sammen.",
      "Hak chokoladen fint. Lad den smelte sammen med smørret over et vandbad, og hæld blandingen i en skål.",
      "Pisk æggene med sukker og vaniljekorn. Vend æggeskummet i den smeltede chokolade.",
      "Vend forsigtigt melblandingen i chokolademassen. Tilsæt cremefraiche, og rør dejen glat.",
      "Kom dejen i formen. Bag kagen i ca. 35–40 minutter, alt efter formens størrelse."
    ],
    "tips": [],
    "missing": "",
    "source": "Håndskrevet. Ingredienser, temperatur og de første trin er suppleret fra en opskrift med samme slutning i",
    "reference": {
      "label": "Værtens bedste mad, s. 63",
      "url": "https://www.lakune.dk/wp-content/uploads/2021/03/jprestaurant.pdf#page=63"
    },
    "minutes": 60,
    "estimated": true
  },
  {
    "id": "pinjekernekonfekt",
    "title": "Pinjekernekonfekt med abrikoser",
    "category": "Sødt",
    "tags": [
      "konfekt",
      "karamel",
      "chokolade",
      "pinjekerner",
      "jul",
      "søde sager"
    ],
    "yield": "Ca. 20 stk.",
    "ingredients": [
      {
        "heading": "",
        "items": [
          "100 g rørsukker",
          "100 g pinjekerner",
          "½ tsk. stødt kanel",
          "25 g smør",
          "125 g tørrede abrikoser, skåret i grove stykker",
          "Smeltet mørk chokolade til overtræk"
        ]
      }
    ],
    "steps": [
      "Varm rørsukkeret på en pande ved middel varme. Rør med en træske, mens sukkeret smelter.",
      "Tilsæt pinjekerner og kanel, når sukkeret er flydende og mørkt gyldent. Rør rundt, og tilsæt smørret.",
      "Vent et par sekunder, og tilsæt abrikoserne. Rør massen grundigt sammen.",
      "Kom konfekten på en plade eller tallerken beklædt med bagepapir. Lad den køle af.",
      "Skær konfekten i stykker i den ønskede størrelse, og dyp dem i smeltet mørk chokolade."
    ],
    "tips": [],
    "missing": "",
    "source": "Håndskrevet",
    "minutes": 50,
    "estimated": true
  },
  {
    "id": "valnoeddesnaps",
    "title": "Valnøddeessens og valnøddesnaps",
    "category": "Drikke",
    "tags": [
      "snaps",
      "valnødder",
      "essens",
      "Brøndum",
      "vodka",
      "drikkevarer"
    ],
    "yield": "",
    "ingredients": [
      {
        "heading": "Essens",
        "items": [
          "11 grønne valnødder",
          "70 cl Brøndum Snaps",
          "2–3 håndfulde rosiner"
        ]
      },
      {
        "heading": "Til den færdige snaps",
        "items": [
          "6–8 cl valnøddeessens, efter smag",
          "70 cl vodka"
        ]
      }
    ],
    "steps": [
      "Pluk de grønne valnødder senest den 14. august. Del dem i kvarte, så der er 44 stykker.",
      "Kom valnødderne i et glas med tætsluttende låg. Hæld Brøndum Snaps over, og lad det stå i 3 måneder.",
      "Filtrér væsken, og lad den stå i yderligere 1 måned. Filtrér igen.",
      "Kom rosinerne i essensen. Lad dem blive i glasset fremover.",
      "Bland 6–8 cl essens med 70 cl vodka, alt efter smag. Så er valnøddesnapsen klar."
    ],
    "tips": [
      "Én flaske laves med 6–8 cl essens til 70 cl vodka."
    ],
    "missing": "",
    "source": "Håndskrevet",
    "minutes": 172800,
    "short": "Valnøddesnaps"
  },
  {
    "id": "karamelstaenger",
    "title": "Karamelstænger",
    "category": "Bagværk",
    "tags": [
      "småkager",
      "bradepande",
      "karamel",
      "chokolade",
      "kokos",
      "sødt",
      "kage"
    ],
    "yield": "Ca. 50 stk.",
    "ingredients": [
      {
        "heading": "Dej",
        "items": [
          "225 g smør eller margarine",
          "140 g farin (2 dl)",
          "1 æggeblomme",
          "300 g hvedemel (5 dl)",
          "2 tsk. vaniljesukker",
          "Smør eller margarine til bradepanden"
        ]
      },
      {
        "heading": "Overtræk",
        "items": [
          "200 g lys chokolade",
          "40 g kokosmel (1 dl)"
        ]
      }
    ],
    "steps": [
      "Rør smør eller margarine godt sammen med farin. Rør æggeblommen i.",
      "Tilsæt mel og vaniljesukker, og saml hurtigt dejen.",
      "Smør en lille bradepande på ca. 30 × 20 cm, og bred dejen ud i den.",
      "Bag kagen ved 175 °C i ca. 20 min.",
      "Bræk chokoladen i små stykker, og fordel dem over den varme, nybagte kage. Smør chokoladen ud, når den er smeltet, og drys med kokosmel.",
      "Lad kagen køle af, og skær den i firkanter."
    ],
    "tips": [
      "Beregn ca. 40 min. i alt, heraf ca. 20 min. i ovnen.",
      "Farin og vanilje giver småkagerne deres karamelsmag.",
      "Har du kun en stor bradepande, kan du dele den op med sammenfoldet smørrebrødspapir eller folie.",
      "Karamelstængerne egner sig ikke til frysning."
    ],
    "missing": "",
    "source": "Det gode Køkken, Forlaget Skandinavisk Press, H58",
    "minutes": 40
  }
];
