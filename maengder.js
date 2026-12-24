// Ingredienser kan have flere mål, fx “2 dl ris (160 g)”. Trin med
// dosering pr. kage, temperaturer og tider beholder altid deres mål.
const Maengde = (() => {
  const broeker = {
    '½': 1 / 2, '¼': 1 / 4, '¾': 3 / 4, '⅓': 1 / 3, '⅔': 2 / 3,
    '⅛': 1 / 8, '⅜': 3 / 8, '⅝': 5 / 8, '⅞': 7 / 8, '⅙': 1 / 6, '⅚': 5 / 6
  };
  const decimal = new Intl.NumberFormat('da-DK', { maximumFractionDigits: 4, useGrouping: false });

  function tal(value) {
    const rest = broeker[value.slice(-1)];
    if (rest) return Number(value.slice(0, -1)) + rest;
    if (value.includes('/')) {
      const [whole, top, bottom] = value.match(/(?:(\d+) )?(\d+)\/(\d+)/).slice(1);
      return Number(whole || 0) + Number(top) / Number(bottom);
    }
    return Number(value.replace(',', '.'));
  }

  function vis(value) {
    const helt = Math.floor(value);
    const rest = value - helt;
    for (const [tegn, del] of Object.entries(broeker)) {
      if (Math.abs(rest - del) < 1e-8) return (helt || '') + tegn;
    }
    // Fx ¼ kop til 5 ud af 6 personer er 5/24 kop.
    if (Math.abs(Math.round(rest * 100) - rest * 100) > 1e-8) {
      for (let d = 2; d <= 48; d++) {
        const n = Math.round(rest * d);
        if (n > 0 && n < d && Math.abs(rest - n / d) < 1e-8) {
          return (helt ? helt + ' ' : '') + n + '/' + d;
        }
      }
    }
    return decimal.format(value);
  }

  // Bøj måleord og de råvarer, der tælles enkeltvis.
  const former = [
    ['person', 'personer'], ['portion', 'portioner'], ['plade', 'plader'],
    ['firkant', 'firkanter'], ['stykke', 'stykker'],
    ['kop', 'kopper'], ['dåse', 'dåser'], ['håndfuld', 'håndfulde'],
    ['lille håndfuld', 'små håndfulde'], ['bundt', 'bundter'],
    ['flaske', 'flasker'], ['pose', 'poser'], ['bakke', 'bakker'],
    ['citron', 'citroner'], ['appelsin', 'appelsiner'], ['kvist', 'kviste'],
    ['tørret daddel', 'tørrede dadler'], ['romainesalat', 'romainesalater'],
    ['moden avocado', 'modne avocadoer'], ['stor moden banan', 'store modne bananer'],
    ['stor', 'store'], ['lille mangofrugt', 'små mangofrugter'],
    ['stort løg, hakket', 'store løg, hakkede'], ['stort løg', 'store løg'],
    ['finthakket løg', 'finthakkede løg'], ['majskolbe', 'majskolber'],
    ['aubergine', 'auberginer'], ['tomat', 'tomater'],
    ['grøn peberfrugt, hakket', 'grønne peberfrugter, hakkede'],
    ['grøn peberfrugt, meget finthakket', 'grønne peberfrugter, meget finthakkede'],
    ['grøn peberfrugt', 'grønne peberfrugter'], ['rød peberfrugt', 'røde peberfrugter'],
    ['hvedetortilla', 'hvedetortillas'], ['hel kylling', 'hele kyllinger'],
    ['kyllingebryst', 'kyllingebryster'], ['blåmusling', 'blåmuslinger'],
    ['jomfruhummer', 'jomfruhummere'], ['grøn valnød', 'grønne valnødder'],
    ['stort æg', 'store æg'], ['æggeblomme', 'æggeblommer'],
    ['æggehvide', 'æggehvider'], ['stiftpisket æggehvide', 'stiftpiskede æggehvider'],
    ['vaniljestang', 'vaniljestænger']
  ];
  const boejning = new Map();
  for (const par of former) for (const ord of par) boejning.set(ord, par);
  const ordliste = [...boejning.keys()].sort((a, b) => b.length - a.length).join('|');

  const broektegn = '[' + Object.keys(broeker).join('') + ']';
  const maal = '(?:(?:\\d+ )?\\d+/\\d+|\\d+(?:[,.]\\d+|' + broektegn + ')?|' + broektegn + ')';
  const maengder = new RegExp(
    '(^|\\(|\\baf |\\beller |\\bheraf )(ca\\. )?(' + maal + ')(?:\\s*[-–]\\s*(' + maal + '))?' +
    '(?=$|[ )])(?!\\s*(?:%|tommer\\b|cm\\b|mm\\b|°|×))' +
    '(?: (' + ordliste + ')(?=$|[ ,.)]))?', 'gi'
  );

  function vare(text, factor = 1) {
    if (factor === 1 || !(factor > 0) || !Number.isFinite(factor)) return text;
    return text.replace(maengder, (match, start, ca, a, b, ord) => {
      const fra = tal(a) * factor;
      const til = b ? tal(b) * factor : fra;
      const antal = vis(fra) + (b ? '–' + vis(til) : '');
      const par = ord && boejning.get(ord.toLowerCase());
      let navneord = par ? par[til > 1 + 1e-8 ? 1 : 0] : '';
      if (par?.[0] === 'hel kylling' && !Number.isInteger(til)) {
        navneord = til > 1 ? 'kyllinger' : 'kylling';
      }
      return start + (ca || '') + antal + (navneord ? ' ' + navneord : '');
    });
  }

  function udbytte(yieldString, factor = 1) {
    if (yieldString === 'Stor portion' && factor === 1) return yieldString;
    const udgangspunkt = !yieldString || yieldString === 'Stor portion' ? '1 portion' : yieldString;
    return vare(udgangspunkt, factor);
  }

  // Kun de markerede mængder i disse trin gælder hele opskriften.
  function trin(recipe, index, factor = 1) {
    const text = recipe.steps[index];
    if (factor === 1 || !text || !(factor > 0) || !Number.isFinite(factor)) return text;
    const skaler = match => vare(match, factor);
    switch (recipe.id) {
      case 'mosters-paella':
        return text.replace('den ene citron', vare('1 citron', factor))
          .replace('¼ kop olivenolie', skaler);
      case 'valnoeddesnaps':
        return text.replace(/44 stykker|6–8 cl essens|70 cl vodka/g, skaler);
      case 'fastelavnsboller':
        return text.replace('20 firkanter', skaler);
      case 'knaekbroed':
        if (factor === 0.5) return text.replace('sammen, og del dejen i 2 portioner', 'sammen til 1 portion');
        return text.replace('2 portioner', skaler);
      default:
        return text;
    }
  }

  return { vare, udbytte, trin };
})();
