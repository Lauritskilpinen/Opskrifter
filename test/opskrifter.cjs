const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const code = fs.readFileSync(path.join(root,"opskrifter.js"),"utf8");
const recipes = vm.runInNewContext(code + "\nrecipes");
const ids = new Set(recipes.map(r=>r.id));
assert.equal(ids.size,recipes.length);
for (const r of recipes) {
  assert.match(r.id,/^[a-z0-9-]+$/);
  assert(r.title && r.category && r.source);
  assert(r.ingredients.length && r.ingredients.every(g=>g.items.length && g.items.every(Boolean)));
  assert((r.steps.length || r.missing) && r.steps.every(Boolean));
  assert((r.related||[]).every(k=>ids.has(k)));
  assert(!r.reference || new URL(r.reference.url).protocol==="https:");
  assert(fs.statSync(path.join(root,"assets/mad",r.id+".webp")).size>0);
}
const scope = {registration:{scope:"https://example.org/Opskrifter/"},addEventListener(){}};
const sw = fs.readFileSync(path.join(root,"sw.js"),"utf8");
const files = vm.runInNewContext(code+"\n"+sw+"\npaths",{self:scope,importScripts(){}});
files.forEach(name=>assert(fs.existsSync(path.join(root,name)),name));
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const app=JSON.parse(fs.readFileSync(path.join(root,"manifest.webmanifest"),"utf8"));
assert(html.includes(`<title>${app.name}</title>`));
assert(html.includes(`property="og:title" content="${app.name}"`));
const preview=new URL(html.match(/property="og:image" content="([^"]+)"/)[1]);
assert(fs.statSync(path.join(root,preview.pathname.slice("/Opskrifter/".length))).size>0);
for(const [,id] of html.matchAll(/href="#\/opskrift\/([^"]+)"/g))assert(ids.has(id),id);
for(const [,name] of html.matchAll(/(?:src|href)="([^"#]+\.(?:js|css|svg|png|webp|woff|webmanifest))"/g)){
  assert(files.includes("./"+name),"Mangler offline: "+name);
}
console.log("Alle billeder, offlinefiler og interne henvisninger er på plads.");
console.log(recipes.length,"opskrifter,",recipes.filter(r=>r.missing).length,"med åbne spørgsmål.");
