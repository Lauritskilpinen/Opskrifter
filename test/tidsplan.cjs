const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const code = ["opskrifter", "tidsplan"]
  .map(name => fs.readFileSync(path.join(__dirname, "..", name + ".js"), "utf8"))
  .join("\n");
const { recipes, Tidsplan } = vm.runInNewContext(code + "\n({ recipes, Tidsplan })");
const byId = new Map(recipes.map(r => [r.id, r]));
const lav = (...ids) => Tidsplan.lav(ids.map(id => byId.get(id)));
const slut = p => p.start + p.varighed;
for (const r of recipes) {
  assert.equal(Tidsplan.kan(r), !r.missing && r.id !== "valnoeddesnaps", r.id);
}
const retter = recipes.filter(Tidsplan.kan);
const grundplaner = new Map(retter.map(r => [r.id, lav(r.id)]));
assert.equal(lav("valnoeddesnaps", "mosters-paella").length, 0);
assert.deepEqual(lav("salsa", "salsa", "mosters-paella"), lav("salsa"));
assert.equal(new Set(lav("salsa", "bostonkage", "kalkunsalat", "linser", "risruder").map(p => p.id)).size, 4);

function tjek(menu) {
  const plan = Tidsplan.lav(menu);
  const ovne = new Map();
  const trin = new Map();
  let sidsteStart = -Infinity, kokFri = -Infinity, ovnFri = -Infinity;
  let spiseklar = -Infinity, varm = -Infinity;
  for (const p of plan) {
    const r = byId.get(p.id);
    assert(Number.isInteger(p.start) && p.start < 0 && p.start >= sidsteStart);
    assert(Number.isInteger(p.varighed) && p.varighed > 0 && slut(p) <= 0);
    assert(p.tekst && Number.isInteger(p.trin) && r.steps[p.trin], p.id);
    assert(["aktiv", "ovn", "vent"].includes(p.type));
    sidsteStart = p.start;
    spiseklar = Math.max(spiseklar, slut(p));
    if (r.category === "Aftensmad" || r.id === "indiske-madpandekager") varm = Math.max(varm, slut(p));
    if (p.type === "aktiv") {
      assert(p.start >= kokFri, "Kokken er dobbeltbooket under " + p.id);
      kokFri = slut(p);
    }
    if (p.tekst.startsWith("Tænd ovnen")) ovne.set(p.id, {start:p.start});
    if (p.type === "ovn") {
      assert(p.start >= ovnFri && ovne.has(p.id), p.id);
      ovnFri = slut(p);
      ovne.get(p.id).slut = ovnFri;
    }
    const punkter = trin.get(p.id) || [];
    punkter.push(p);
    trin.set(p.id, punkter);
  }
  ovnFri = -Infinity;
  for (const periode of ovne.values()) {
    assert(periode.start >= ovnFri && periode.slut > periode.start, "Overlap under forvarmning");
    ovnFri = periode.slut;
  }
  assert.equal(spiseklar, 0);
  if (varm !== -Infinity) assert.equal(varm, 0);
  assert.equal(trin.size, menu.length);
  for (const r of menu) {
    // Mellemrum og faser i det enkelte forløb skal bevares, også i en menu.
    const opskrift = grundplaner.get(r.id);
    const planlagt = trin.get(r.id);
    assert.equal(planlagt.length, opskrift.length);
    const forskel = planlagt[0].start - opskrift[0].start;
    for (let i = 0; i < opskrift.length; i++) {
      assert.equal(planlagt[i].start - opskrift[i].start, forskel);
      assert.equal(planlagt[i].tekst, opskrift[i].tekst);
    }
  }
}

assert.equal(lav("kidneyboennegratin")[1].varighed, 720);
assert.equal(lav("kidneyboennegratin")[3].varighed, 30);
assert.equal(lav("knaekbroed").filter(p => p.type === "ovn").length, 2);
assert.equal(lav("risruder").filter(p => p.type === "ovn").reduce((s,p) => s + p.varighed, 0), 25);
assert.equal(lav("aubergineret")[0].start, -55);
assert.equal(lav("marokkansk-suppe")[0].start, -35);
assert(lav("marokkansk-suppe", "aertesalat", "fransk-chokoladekage")[0].start >= -70);
let antal = 0;
function kombinationer(valgte, fra) {
  if (valgte.length) { tjek(valgte); antal++; }
  if (valgte.length === 4) return;
  for (let i = fra; i < retter.length; i++) kombinationer([...valgte, retter[i]], i + 1);
}
kombinationer([], 0);
console.log(retter.length, "retter og", antal, "menuer kontrolleret for tider, trin og overlap.");
