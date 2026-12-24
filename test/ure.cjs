const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file=>fs.readFileSync(path.join(__dirname,"..",file+".js"),"utf8");
const {recipes,Ure,Maengde} = vm.runInNewContext(
  read("opskrifter")+"\n"+read("maengder")+"\n"+read("ure")+"\n({recipes,Ure,Maengde})"
);

const tider = text=>Array.from(Ure.tider(text),t=>[t.min,t.max]);
assert.deepEqual(tider("Bag ved 200 °C i ca. 20 min."),[[1200,1200]]);
assert.deepEqual(tider("Lad den trække i ½ time."),[[1800,1800]]);
assert.deepEqual(tider("12 timer. Kog derefter i mindst 30 min., til de er møre."),[[43200,43200],[1800,1800]]);
assert.deepEqual(tider("5–10 min. eller ½–1 time."),[[300,600],[1800,3600]]);
assert.deepEqual(tider("15 - 20 minutter og derpå 1 minut."),[[900,1200],[60,60]]);
assert.deepEqual(tider("1½ time, 1,5 timer, 1 1/2 time, 1 ½ time."),Array(4).fill([5400,5400]));
assert.deepEqual(tider("3 timer og 15 minutter samt 1 time 2 min. 3 sek."),[[11700,11700],[3723,3723]]);
assert.deepEqual(tider("1 sekund. 1/2 minut. 1 tsk. 1 dl. 1 min"),[[1,1],[30,30],[60,60]]);
assert.deepEqual(tider("1 måned. 3 måneder. 14. august. Et par sekunder. Nogle minutter."),[]);
assert.deepEqual(tider("1–2 majskolber, 2 minimajs, 1 minipizza, 3 miniforme, 4 minuttersglas."),[]);
assert.deepEqual(tider("200 °C. 20 × 20 cm. 10–12 stk. ½ liter. 2½ dl. 1/0 time. 0 minutter."),[]);
const r = {id:"kage"};
const dom = Ure.tekst(r,0,"Bag i 40–50 minutter. Dæk til efter 20 minutter.");
assert.match(dom,/data-ur-start="kage:0:0"/);
assert.match(dom,/data-ur-start="kage:0:1"/);
assert.match(dom,/20 minutter<\/button>\.$/);
assert.match(Ure.tekst(r,0,"Bag i 5 min."),/5 min\.<\/button>$/);
assert.equal(Ure.tekst(r,0,'<img alt="&">'),"&lt;img alt=&quot;&amp;&quot;&gt;");
assert.doesNotMatch(Ure.tekst({id:'"><script>'},1,'20 min. <br>'),/<script>|<br>/);

// Det tidligere ur er uafhængigt af tiden mellem opdateringer og genindlæsning.
const interval = {min:300,max:600};
let ur = Ure.skift(null,interval,"start",1000);
assert.equal(Ure.rest(ur,1000),300000);
assert.equal(Ure.rest(JSON.parse(JSON.stringify(ur)),2500),298500);
ur = Ure.skift(ur,interval,"pause",2500);
assert.equal(Ure.rest(ur,3600000),298500);
ur = Ure.skift(ur,interval,"mere",3600000);
assert.equal(Ure.rest(ur,3650000),598500);
ur = Ure.skift(ur,interval,"pause",3650000);
assert.equal(Ure.rest(ur,3651000),597500);
assert.equal(Ure.rest(ur,4300000),0);
ur = Ure.skift(ur,interval,"mere",4300000);
assert.equal(Ure.rest(ur,4300000),60000);
ur = Ure.skift(ur,interval,"start",5000000);
assert.equal(Ure.rest(ur,5300000),0);
ur = Ure.skift(ur,interval,"mere",5305000);
assert.equal(Ure.rest(ur,5305000),300000);
assert.equal(Ure.skift(ur,interval,"stop",5305000),null);
assert.equal(Ure.urtid(43200),"12:00:00");
assert.equal(Ure.urtid(65),"01:05");
assert.equal(Ure.urtid(0),"00:00");

let count=0,steps=0,ranges=0;
const ids=new Set();
for (const recipe of recipes) recipe.steps.forEach((s,i)=>{
  const all=Ure.tider(s);
  count+=all.length;
  ranges+=all.filter(t=>t.min!==t.max).length;
  if (all.length) {steps++;ids.add(recipe.id)}
  assert.deepEqual(tider(s),tider(Maengde.trin(recipe,i,2)));
  assert.equal(Ure.tekst(recipe,i,s).replace(/<[^>]+>/g,""),s);
});
assert.deepEqual([count,steps,ids.size,ranges],[39,37,23,9]);
console.log(count,"tidsangivelser i",steps,"trin i",ids.size,"opskrifter, heraf",ranges,"intervaller.");
