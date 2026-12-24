const assert = require('node:assert/strict');
const fs = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');
const js = ['opskrifter','maengder'].map(name=>fs.readFileSync(join(__dirname,'..',name+'.js'),'utf8')).join('\n');
const {recipes,Maengde:M} = vm.runInNewContext(js+'\n;({recipes,Maengde})');
const get = id=>recipes.find(r=>r.id===id);
const cases = [
  ['1 stor eller 2 små mangofrugter',.5,'½ stor eller 1 lille mangofrugt'],
  ['1 stor eller 2 små mangofrugter',2,'2 store eller 4 små mangofrugter'],
  ['1 hel kylling, skåret i stykker, eller 12 kyllingelår',.5,'½ kylling, skåret i stykker, eller 6 kyllingelår'],
  ['1 hel kylling, skåret i stykker, eller 12 kyllingelår', 2,'2 hele kyllinger, skåret i stykker, eller 24 kyllingelår'],
  ['1–2 majskolber eller 125 g minimajs (1 bakke)', 2,'2–4 majskolber eller 250 g minimajs (2 bakker)'],
  ['1 spsk. mild chilisauce eller 3 spsk. tomatpuré',.75,'¾ spsk. mild chilisauce eller 2¼ spsk. tomatpuré'],
  ['12 dl revet ost (500 g)',.1,'1,2 dl revet ost (50 g)'],
  ['2 dl langkornede ris (160 g)',.75,'1½ dl langkornede ris (120 g)'],
  ['Ca. 1–1½ dl havregryn',.5,'Ca. ½–¾ dl havregryn'],
  ['1–2 æg',.5,'½–1 æg'],
  ['10–12 hvedetortillas (10 tommer)',1.5,'15–18 hvedetortillas (10 tommer)'],
  ['2½ dl fløde (13 %)',.5,'1¼ dl fløde (13 %)'],
  ['Korn af ½ vaniljestang',4,'Korn af 2 vaniljestænger'],
  ['2 citroner, heraf 1 til saft',.5,'1 citron, heraf ½ til saft'],
  ['300 g udstenede dadler (ca. 1 pose)',2,'600 g udstenede dadler (ca. 2 poser)'],
  ['¼ l yoghurt naturel eller A38',.5,'⅛ l yoghurt naturel eller A38'],
  ['275 g mørk chokolade (70 %)',2,'550 g mørk chokolade (70 %)'],
  ['2 store løg, hakkede',.5,'1 stort løg, hakket'],
  ['2 grønne peberfrugter, hakkede',.5,'1 grøn peberfrugt, hakket'],
  ['½ grøn peberfrugt, meget finthakket',4,'2 grønne peberfrugter, meget finthakkede'],
  ['150 g tørrede røde kidneybønner (ca. 300 g kogte)',2,'300 g tørrede røde kidneybønner (ca. 600 g kogte)'],
  ['1½ dl cremefraiche',5/6,'1¼ dl cremefraiche'],
  ['2,5 dl vand',2,'5 dl vand'],
  ['1 1/2 dl vand',2,'3 dl vand'],
  ['¼ kop olivenolie',5/6,'5/24 kop olivenolie'],
  ['250 g mel',1/3,'83⅓ g mel']
];
for(const [input,n,expected] of cases) assert.equal(M.vare(input,n),expected);
for (const [s,n,res] of [
  ['',1,'1 portion'],['Stor portion',1,'Stor portion'],['Stor portion',.5,'½ portion'],
  ['',2,'2 portioner'],['6 personer',5/6,'5 personer'],['4 personer',.25,'1 person'],
  ['6–10 stk.',.5,'3–5 stk.'],['4 glas',.75,'3 glas'],['2 plader',.5,'1 plade'],
  ['Ca. 20 stk.',2,'Ca. 40 stk.']
]) assert.equal(M.udbytte(s,n),res);

assert.match(M.trin(get('mosters-paella'),1,5/6), /saften af ⅚ citron\./);
assert.match(M.trin(get('mosters-paella'),2,5/6), /5\/24 kop olivenolie/);
assert.match(M.trin(get('knaekbroed'),0,.5), /til 1 portion/);
assert.match(M.trin(get('knaekbroed'),0,2), /4 portioner/);
assert.match(M.trin(get('valnoeddesnaps'),0,1.5), /14\. august.*66 stykker/);
assert.match(M.trin(get('valnoeddesnaps'),4,.5), /3–4 cl essens med 35 cl vodka/);
assert.match(M.trin(get('fastelavnsboller'),3,.5), /10 firkanter på 10 × 10 cm/);
const mutable = {'mosters-paella':[1,2],'valnoeddesnaps':[0,4],knaekbroed:[0],fastelavnsboller:[3]};
let items=0,steps=0;
for(const r of recipes){
  const count = Number(/^(\d+) (?:personer|glas)$/.exec(r.yield)?.[1]) || 2;
  for(let n=1;n<=count*5;n++){
    const f=n/count;
    for(const text of r.ingredients.flatMap(g=>g.items)) {
      items++;
      const result=M.vare(text,f);
      assert.equal(typeof result, 'string');
      assert.doesNotMatch(result,/NaN|undefined|Infinity/);
      if(f===1 || !/[\d½¼¾]/.test(text)) assert.equal(result,text);
      else assert.notEqual(result,text);
      if(text.includes('%')) assert.equal(result.match(/\d+ %/)[0],text.match(/\d+ %/)[0]);
    }
    r.steps.forEach((text,i)=>{
      steps++;
      if(f===1 || !mutable[r.id]?.includes(i)) assert.equal(M.trin(r,i,f),text);
    });
  }
}
console.log('OK',recipes.length,'opskrifter,',items,'mængder,',steps,'trin');
