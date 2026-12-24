const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const code = ["opskrifter.js","raavarer.js"].map(file =>
  fs.readFileSync(path.join(__dirname, "..", file),"utf8")).join("\n");
const [recipes, {alle, find, match}] = vm.runInNewContext(code + "\n[recipes, Raavarer]");
const bog = new Map(recipes.map(r=>[r.id,r]));
const tjek = (id,varer=[],foerst) => match(bog.get(id),varer,foerst);

assert.equal(new Set(alle).size, alle.length);
assert.equal(find("").length,12);
assert.equal(find("",3).length,3);
assert.equal(find("xyzxyz").length,0);
for (const navn of alle) assert.equal(find(navn,1)[0],navn);
for (const [q,navn] of Object.entries({
  LOEG:"Løg", "æg": "Æg", aerte:"Ærter", "crème fraiche":"Cremefraiche",
  mel:"Hvedemel", bananer:"Banan", "sød kartoffel":"Søde kartofler",
  kyllingefilet:"Kylling", mayo:"Mayonnaise", "blomme":"Æg"
})) assert.equal(find(q)[0],navn,q);

// Hver eneste ingredienslinje i bogen skal kunne dækkes af kataloget.
for (const r of recipes) {
  const alt = match(r,alle);
  assert.equal(alt.har.length,r.ingredients.flatMap(g=>g.items).length,r.id);
  assert.equal(alt.mangler,0,r.id);
  assert.equal(match(r,[]).score,0);
}
for (const [id,varer] of [
  ["persisk-dip",["Løg"]], ["marokkansk-suppe",["Ærter","Kartofler"]],
  ["indiske-madpandekager",["Kikærter"]], ["hyldeblomstdrik",["Lime"]],
  ["chokoladesnitter",["Ærter","Kokosmel"]]
]) assert.equal(tjek(id,varer).brugt.length,0,id);

const dip = tjek("persisk-dip",["Spinat","Græsk yoghurt","Hvidløg","Løg"]);
assert.deepEqual([...dip.har],[0,1,2]);
assert.deepEqual([...dip.brugt],["Spinat","Græsk yoghurt","Hvidløg"]);
assert.equal(dip.mangler,4);
assert.deepEqual(Array.from(dip.savner,valg=>valg.join(" eller ")),["Valnødder","Olivenolie","Kanel","Salt"]);
assert(tjek("persisk-dip",["Spinat"],"Spinat").score > dip.score);
assert(dip.score > tjek("persisk-dip",["Spinat","Hvidløg"]).score);
assert.equal(tjek("persisk-dip",["Løg"],"Spinat").score,0);
assert.equal(tjek("indiske-madpandekager").mangler,6); // Også vand, olie og salt.
assert.equal(tjek("aertesalat").mangler,6); // Saft og skal fra én citron. Chili er valgfri.
assert.equal(tjek("aertesalat",["Chili"]).mangler,6);
assert.equal(tjek("bostonkage").mangler,8); // Smør, sukker og æg tæller kun én gang.
assert.equal(tjek("tunmousse",["Kaviar"]).mangler,tjek("tunmousse").mangler);
assert.equal(tjek("mandelsnitter",["Chokolade"]).mangler,tjek("mandelsnitter").mangler);

const to = ["Smør","Margarine"];
assert.equal(tjek("santa-fe-lasagne",to).mangler,tjek("santa-fe-lasagne",["Smør"]).mangler);
assert.deepEqual([...tjek("santa-fe-lasagne",to,"Smør").brugt],["Smør"]);
assert(!tjek("marokkansk-suppe",["Salt"]).har.includes(8));
assert(tjek("marokkansk-suppe",["Salt","Peber"]).har.includes(8));
assert(!tjek("mosters-paella",["Bouillon"]).har.includes(9));
assert(tjek("mosters-paella",["Vand","Bouillon"]).har.includes(9));
assert.equal(match({ingredients:[{items:["2 pastinakker"]}]},alle).mangler,1);
console.log(alle.length,"råvarer dækker alle ingredienslinjer i",recipes.length,"opskrifter.");
