"use strict";

const $ = q => document.querySelector(q);
const $$ = q => Array.from(document.querySelectorAll(q));
const paths = {
  fridge:"M4.6 19.3V4.8A2.8 2.8 0 0 1 7.4 2h9.2a2.8 2.8 0 0 1 2.8 2.8v14.5a1.7 1.7 0 0 1-1.7 1.7H6.3a1.7 1.7 0 0 1-1.7-1.7ZM4.6 9.5h14.8M8 5.3v1.2m0 6v3.4M7.5 21v1m9-1v1",
  serve:"M3 16a9 9 0 1 1 18 0H3Zm-1.5 3.5h21M12 7V4.1m-2 0h4m-7.5 9.1a5.8 5.8 0 0 1 3.3-3",
  star:"m12 2.2 3.1 6.35 7.05 1.02-5.1 4.93 1.21 7-6.26-3.32-6.26 3.32 1.2-7-5.09-4.93L8.9 8.55Z",
  heart: "M20.7 5.7a5.5 5.5 0 0 0-7.8 0L12 6.6l-.9-.9a5.5 5.5 0 1 0-7.8 7.8L12 22l8.7-8.5a5.5 5.5 0 0 0 0-7.8Z",
  basket: "m5.9 9 4.2-6.2M18.1 9l-4.2-6.2M2 9h20l-2.6 10.1a2 2 0 0 1-2 1.5H6.6a2 2 0 0 1-2-1.5Z M8 13l.5 3.8M12 13v3.8M16 13l-.5 3.8",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5.5 5.5",
  x: "M5 5l14 14M19 5 5 19",
  sliders: "M2 7h3m5 0h12M2 17h12m5 0h3M10 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM19 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",
  clock: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6.5V12l3.5 2.3",
  people: "M15 20v-1.9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M12.1 7a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0ZM16 3.8a3.6 3.6 0 0 1 0 6.4M18 14a4.3 4.3 0 0 1 4 4.3V20",
  up: "M12 21V3m-7 7 7-7 7 7",
  back: "M21 12H3m7-7-7 7 7 7",
  go: "M3 12h18m-7-7 7 7-7 7",
  minus:"M5 12h14", plus:"M12 5v14M5 12h14",
  done:"m4 12 5 5L20 6",
  copy:"M10 8h9q2 0 2 2v10q0 2-2 2h-9q-2 0-2-2V10q0-2 2-2ZM15 4V3a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v10q0 2 2 2h1",
  share:"M12 15V2m-5 5 5-5 5 5M6 10H4a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2",
  print:"M6 9V3h12v6M6 17H4q-2 0-2-2v-4q0-2 2-2h16q2 0 2 2v4q0 2-2 2h-2M6 14h12v7H6zM17.5 12h1",
  book:"M12 6C10 4 5 3 2 4v15c3-1 8 0 10 2 2-2 7-3 10-2V4c-3-1-8 0-10 2Zm0 0v15",
  dice:"M6 4.7 16 2a2.8 2.8 0 0 1 3.4 2l2.7 10a2.8 2.8 0 0 1-2 3.5L9 20.5a2.8 2.8 0 0 1-3.5-2l-2.7-10A3.1 3.1 0 0 1 5 4.96Z",
  info:"M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 16.3v-5m0-3.6v.2",
  grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  rows:"M9 5h12M9 12h12M9 19h12M3 5h.8M3 12h.8M3 19h.8",
  oven:"M3 3h18v18H3zM3 9h18M7 6h.1M11 6h.1M15 6h.1M8 13h8",
  trash:"M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7"
};
function icon(id) {
  const dots = id === "dice" ? '<g fill="currentColor" stroke="none"><circle cx="7.5" cy="8.6" r="1.25"/><circle cx="14.9" cy="6.6" r="1.25"/><circle cx="12.2" cy="11.25" r="1.25"/><circle cx="9.5" cy="15.9" r="1.25"/><circle cx="16.9" cy="13.9" r="1.25"/></g>' : "";
  return `<svg aria-hidden="true" class="icon icon-${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/>${dots}</svg>`;
}
$$("i[data-icon]").forEach(el => {el.outerHTML=icon(el.dataset.icon)});
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const byId = new Map(recipes.map(r=>[r.id,r]));
const categories = ["Aftensmad","Frokost","Tilbehør","Bagværk","Sødt","Drikke"];
const get = (key, fallback) => {
  try {return JSON.parse(localStorage.getItem("kogebog."+key)) ?? fallback} catch {return fallback}
};
let toastTimer;
function notify(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>el.classList.remove("shown"),2600);
}
function save(k,v){
  try {localStorage.setItem("kogebog."+k,JSON.stringify(v))}
  catch { notify("Browseren kunne ikke gemme dine ændringer på enheden.") }
}
let favs = new Set(get("favoritter",[]));
let basket = get("indkoeb",[]);
let layout = get("visning","grid");
let isFavs, current, factor, filters, shown, lastRandom;
const panel = $("#panel"), page = $("#page"), search = $("#query");
const emptyFilters = () => ({q:"",kategori:"",tid:"",uden:"",komplet:false,sorter:""});
function duration(minutes) {
  if (minutes===172800) return "4 mdr.";
  if (minutes < 60) return minutes+" min.";
  const h=Math.floor(minutes/60), m=minutes%60;
  return h+" t."+(m?" "+m+" min.":"");
}
function meta(r) {
  return `<div class="meta">${r.minutes ? `<span>${icon("clock")}${duration(r.minutes)}</span><b>·</b>` : ""}<span>${r.category}</span>${!r.minutes&&r.missing?' <b>·</b><span>Ufuldstændig</span>':""}</div>`;
}
function likeLabel(r) {
  return (favs.has(r.id)?"Fjern fra favoritter, ":"Gem som favorit, ")+r.title;
}
const likeButton = (r,withText=false) => `<button type="button" class="like ${withText?"text-btn":"icon-button"}" data-like="${r.id}" aria-pressed="${favs.has(r.id)}" aria-label="${esc(likeLabel(r))}">${icon("heart")}${withText?`<span>${favs.has(r.id)?"Gemt":"Gem"}</span>`:""}</button>`;
function tile(r,index,extra="") {
  return `<article class="recipe">
    <a class="open" href="#/opskrift/${r.id}" aria-label="${esc(r.title)}">
      <div class="photo"><img alt="" width="472" height="352" ${index>7?'loading="lazy"':''} src="assets/mad/${r.id}.webp"></div>
      <div class="caption"><h2>${esc(r.short||r.title)}</h2>${meta(r)}</div>
    </a>${likeButton(r)}${typeof extra==="string"?extra:""}
  </article>`;
}
function toggleFav(id){
  const r=byId.get(id);
  if(!r)return;
  if(favs.has(id)) favs.delete(id); else favs.add(id);
  save("favoritter",[...favs]);
  $$('button[data-like="'+id+'"]').forEach(btn=>{
    btn.setAttribute("aria-pressed",favs.has(id));
    btn.setAttribute("aria-label",likeLabel(r));
    if(btn.querySelector("span"))btn.querySelector("span").textContent=favs.has(id)?"Gemt":"Gem";
  });
  if(isFavs&&!current)filterRecipes();
  notify(favs.has(id)?"Gemt i favoritter":"Fjernet fra favoritter");
}
function normalize(s) {
  return s.toLowerCase().replaceAll("å","aa").replaceAll("æ","ae").replaceAll("ø","oe")
    .normalize("NFD").replace(/\p{M}/gu,"").replace(/[-.,/+()–]/g," ").replace(/\s+/g," ").trim();
}
function words(s){return normalize(s).split(" ").filter(Boolean)}
const searchIndex = new Map(recipes.map(r=>{
  const food=normalize(r.ingredients.flatMap(g=>g.items).join(" "));
  const name=normalize(r.title+" "+(r.short||""));
  return [r.id,{food,name,all:normalize([name,...r.tags,r.category,food].join(" "))}];
}));
const plural = n=> n+(n===1?" opskrift":" opskrifter");
function updateBrowseUrl(){
  const p=new URLSearchParams();
  for(const [key,value] of Object.entries(filters))if(value)p.set(key,value===true?"1":value);
  const url=(isFavs?"#/favoritter":"#/")+(p.size?"?"+p:"");
  history.replaceState(history.state,"",url);
}
function readFilters(params){
  const f=emptyFilters();
  for (const key of ["q","uden"]) f[key]=(params.get(key)||"").slice(0,200);
  if (categories.includes(params.get("kategori")))f.kategori=params.get("kategori");
  if (["20","30","45","60"].includes(params.get("tid")))f.tid=params.get("tid");
  if (["navn","tid"].includes(params.get("sorter")))f.sorter=params.get("sorter");
  f.komplet=params.get("komplet")==="1";
  return f;
}
function filterRecipes(update=true) {
  if(update)updateBrowseUrl();
  $("#clear").hidden=!filters.q;
  const terms=words(filters.q), skip=words(filters.uden);
  const base=recipes.filter(r=>!isFavs||favs.has(r.id));
  const result=base.filter(r=>{
    const i=searchIndex.get(r.id);
    return (!filters.komplet||!r.missing)&&(!filters.tid||(r.minutes&&r.minutes<=+filters.tid))
      &&terms.every(t=>i.all.includes(t))&&!skip.some(t=>i.food.includes(t));
  });
  shown=result.filter(r=>!filters.kategori||r.category===filters.kategori);
  if(filters.sorter==="navn")shown.sort((a,b)=>a.title.localeCompare(b.title,"da"));
  else if(filters.sorter==="tid")shown.sort((a,b)=>(a.minutes||Infinity)-(b.minutes||Infinity));
  else if(terms.length) {
    const score=r=>terms.filter(t=>searchIndex.get(r.id).name.includes(t)).length;
    shown.sort((a,b)=>score(b)-score(a));
  }
  $("#categories").querySelectorAll("button").forEach((el,i)=>{
    el.setAttribute("aria-pressed",el.dataset.cat===filters.kategori);
    if(i===0)el.textContent="Alle ("+result.length+")";
    el.disabled=i>0&&el.dataset.cat!==filters.kategori&&!result.some(r=>r.category===el.dataset.cat);
  });
  $("#shuffle").disabled=!shown.some(r=>!r.missing);
  $("#result-count").textContent=plural(shown.length);
  const applied=[filters.tid&&"Højst "+filters.tid+" min.",filters.uden&&"Uden "+filters.uden,
      filters.komplet&&"Kun komplette opskrifter",filters.sorter==="navn"&&"A–Å",filters.sorter==="tid"&&"Hurtigste først"].filter(Boolean);
  $("#filter span").textContent="Filtre"+(applied.length?" ("+applied.length+")":"");
  $("#filter").classList.toggle("on",!!applied.length);
  const status=$("#results-info");
  status.hidden=!shown.length||(!filters.q&&!applied.length);
  status.innerHTML=`<span>${[plural(shown.length),...applied].map(esc).join(" · ")}</span><button data-reset>Nulstil</button>`;
  const c=$("#catalog");
  c.className=layout==="rows"?"rows-view":"grid-view";
  if(shown.length)c.innerHTML=shown.map(tile).join("");
  else if(isFavs&&!base.length)c.innerHTML=emptyState("heart","Du har ingen favoritter endnu","Tryk på hjertet ved en opskrift for at gemme den her.");
  else c.innerHTML=emptyState("search","Ingen opskrifter fundet","Prøv en anden ingrediens, eller fjern et filter.",'<button class="btn" data-reset>Vis alle opskrifter</button>');
}
function emptyState(symbol,title,message,action='<a href="#/" class="btn">Find opskrifter</a>') {
  return `<div class="empty">${icon(symbol)}<h2>${title}</h2><p>${message}</p>${action}</div>`;
}
function buildBrowse(params){
  filters=readFilters(params);
  search.value=filters.q;
  $("#cover-title").textContent=isFavs?"Mine favoritter":"Hvad skal vi lave?";
  search.placeholder=isFavs?"Søg i favoritter…":"Søg på ret eller ingrediens…";
  $("#categories").innerHTML=["",...categories].map(c=>`<button data-cat="${c}">${c}</button>`).join("");
  filterRecipes(false);
  const matching=$("#categories [aria-pressed=true]");
  if(matching)$("#categories").scrollLeft=matching.offsetLeft-$("#categories").offsetLeft-12;
}
function reset(){
  filters=emptyFilters();
  search.value="";
  filterRecipes();
  $("#categories").scrollLeft=0;
}
search.addEventListener("input",()=>{ filters.q=search.value; filterRecipes() });
$(".search").onsubmit=e=>{e.preventDefault();search.blur()};
$("#clear").onclick=()=>{filters.q=search.value="";filterRecipes();search.focus()};
$("#categories").onclick=e=>{
  const btn=e.target.closest("[data-cat]");
  if(!btn)return;
  filters.kategori=btn.dataset.cat;
  filterRecipes();
  btn.scrollIntoView({block:"nearest",inline:"nearest"});
};
$("#shuffle").onclick=()=>{
  const ready=shown.filter(r=>!r.missing);
  const pool=ready.length>1?ready.filter(r=>r!==lastRandom):ready;
  if(pool.length){
    lastRandom=pool[Math.floor(Math.random()*pool.length)];
    navigate("#/opskrift/"+lastRandom.id);
  }
};
function openPanel(title,body,kind=""){
  panel.className=kind;
  panel.innerHTML=`<div class="dialog-heading"><h2 id="dialog-title">${esc(title)}</h2><button class="icon-button" aria-label="Luk" data-close>${icon("x")}</button></div>${body}`;
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
}
panel.addEventListener("click",e=>{
  if(e.target.closest("[data-close]"))panel.close();
  if(e.target===panel){
    const box=panel.getBoundingClientRect();
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)panel.close();
  }
});
$("#filter").onclick=()=>{
  const choices=(key,values)=> values.map(([value,name])=>`<label class="choice"><input type="radio" name="${key}" value="${value}" ${(key==="layout"?layout:filters[key])===value?"checked":""}><span>${name}</span></label>`).join("");
  openPanel("Filtre og visning",`<form id="filters">
    <fieldset><legend>Tid i alt</legend><div class="field-row">${choices("tid",[["","Alle"],...["20","30","45","60"].map(n=>[n,"≤ "+n+" min."])])}</div>
    <p class="hint">Tiderne er vejledende og gælder grundportionen.</p></fieldset>
    <label class="field">Udelad ingredienser<input class="textbox" type="text" name="uden" maxlength="200" value="${esc(filters.uden)}" placeholder="F.eks. løg, mandler"><span class="hint">Søger i ingredienslisten. Tjek altid selv ved allergi.</span></label>
    <label class="tick"><input type="checkbox" name="komplet" ${filters.komplet?"checked":""}>Skjul ufuldstændige opskrifter</label>
    <fieldset><legend>Sortering</legend><div class="field-row">${choices("sorter",[["","Anbefalet"],["tid","Hurtigste først"],["navn","A–Å"]])}</div></fieldset>
    <fieldset><legend>Visning</legend><div class="field-row">${choices("layout",[["grid",icon("grid")+"Billeder"],["rows",icon("rows")+"Liste"]])}</div></fieldset>
    <div class="dialog-actions"><button type="button" class="text-btn" id="reset-filters">Nulstil filtre</button><button class="btn">Vis opskrifter</button></div>
  </form>`);
  $("#reset-filters").onclick=()=>{panel.close();reset()};
  $("#filters").onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(e.target);
    Object.assign(filters,{tid:data.get("tid"),uden:data.get("uden").trim(),komplet:data.has("komplet"),sorter:data.get("sorter")});
    layout=data.get("layout");save("visning",layout);panel.close(); filterRecipes();
  };
};
$("#about").onclick=()=>openPanel("Om opskrifterne",`<div class="prose"><p>Her er ${recipes.length} opskrifter samlet fra en håndskrevet bog, gule opskriftskort og udklip. I bogen er der endda en halv portion, der passer præcis til den lille røde bradepande.</p><p>Vi har bevaret målene, delt opskrifterne op i trin og markeret de steder, hvor noget manglede. Supplerende kilder står ved den enkelte opskrift.</p><p>Madbillederne er AI-genererede serveringsforslag. Tiderne er vejledende og bygger på et skøn, når den samlede tid ikke fremgår af opskriften.</p><p>Tidsplanen gælder én grundportion af hver ret og tager højde for én kok og én ovn. Et menulink deler kun retter og spisetid.</p><p>Favoritter, indkøbsliste, råvarer, menu og køkkenure gemmes i denne browser. Hold siden åben for at få besked fra et ur. Tryk på uret for at slå lyd til.</p></div>`);
$("#top").onclick=()=>{window.scrollTo(0,0);$(".brand").focus({preventScroll:true})};


// En opskrifts mængder gemmes først i indkøbslisten, når brugeren vælger det.
function factorStep(r){
  const count=r.yield.match(/^(\d+) (?:personer|glas)$/);
  return count? 1/Number(count[1]) : 0.5;
}
function quantities(r,factor) {
  return r.ingredients.map(group=>({heading:group.heading,items:group.items.map(item=>Maengde.vare(item,factor))}));
}
function ingredients(r, f, selected, interactive=true){
  let i=0;
  return quantities(r,f).map(g=>
    (g.heading?`<h3>${esc(g.heading)}</h3>`:"")+g.items.map(item=>{
      const id=i++;
      return interactive?`<label class="tick line"><input type="checkbox" data-got="${id}" ${selected.has(id)?"checked":""}><span>${esc(item)}</span></label>`:`<p>${esc(item)}</p>`;
    }).join("")
  ).join("");
}
const have = new Map();
const alreadyHave = r=> {
  if(!have.has(r.id))have.set(r.id,new Set());
  return have.get(r.id);
};
function source(r){
  return `<p class="source">${esc(r.source)}${r.reference?` <a href="${esc(r.reference.url)}" rel="noopener noreferrer" target="_blank">${esc(r.reference.label)}</a>`:""}</p>`;
}
const warming = r=>r.steps.join(" ").match(/(\d+) °C/)?.[0];
function displayRecipe(r){
  const oven = warming(r);
  const related=(r.related||[]).map(id=>byId.get(id)).filter(Boolean);
  const from=history.state?.from?.split("?")[0];
  const back=({"#/favoritter":"Favoritter","#/indkoeb":"Indkøbsliste","#/menu":"Tidsplan","#/koeleskab":"Køleskab"})[from] || (from?.startsWith("#/opskrift/")?"Tilbage":"Opskrifter");
  page.innerHTML=`<div class="detail">
    <div class="detail-bar"><button class="text-btn" data-back>${icon("back")}${back}</button>
      <div class="detail-actions">${likeButton(r,true)}<button class="text-btn" data-share aria-label="Del opskrift">${icon("share")}<span>Del</span></button><button class="text-btn" data-print aria-label="Udskriv opskrift">${icon("print")}<span>Udskriv</span></button></div>
    </div>
    <div class="detail-lead">
      <img class="main-photo" src="assets/mad/${r.id}.webp" width="472" height="352" alt="">
      <div class="detail-intro">
        <h1>${esc(r.title)}</h1>
        <div class="details-meta">
          ${r.minutes?`<span>${icon("clock")}${r.estimated?"Ca. ":""}${duration(r.minutes)}</span>`:""}
          ${r.yield?`<span>${icon("people")}<span id="serving">${esc(Maengde.udbytte(r.yield,factor))}</span></span>`:""}
          ${oven?`<span>${icon("oven")}${oven}</span>`:""}
        </div>
        ${r.missing?`<p class="annotation">${icon("info")}<span>${esc(r.missing)}</span></p>`:""}
        <div class="recipe-actions">
          ${r.steps.length?`<button class="btn" id="cook">${icon("book")}Vis trin for trin</button>`:""}
          ${Tidsplan.kan(r)?`<button class="text-btn" id="plan-dish">${icon("serve")}${Menu.indgaar(r)?"Se tidsplan":"Planlæg spisetid"}</button>`:""}
        </div>
      </div>
    </div>
    <div class="columns">
      <section class="ingredients">
        <h2>Ingredienser</h2>
        <div class="stepper">
          <button data-change="-1" aria-label="Formindsk portionen">${icon("minus")}</button>
          <output id="measure" aria-live="polite"></output>
          <button data-change="1" aria-label="Forøg portionen">${icon("plus")}</button>
        </div>
        ${r.id==="medaljer"?'<p id="cream" class="hint"></p>':""}
        <div id="at-home" hidden></div>
        <div id="ingredients"></div>
        <button id="add-items" class="btn secondary">${icon("basket")}<span>Føj til indkøbsliste</span></button>
        <p id="basket-hint" class="hint"></p>
        <button type="button" class="text-btn" id="uncheck" hidden>Fjern flueben</button>
      </section>
      <section class="method">
        ${r.steps.length?'<h2>Sådan gør du</h2><ol id="steps"></ol>':""}
        ${r.suggestion?`<div class="note"><h3>${r.id==="marinerede-kinarejer"?"Serveringsforslag":"Forslag til fremgangsmåde"}</h3><p>${esc(r.suggestion)}</p></div>`:""}
        ${r.tips.length?`<div class="note"><h3>Godt at vide</h3>${r.tips.map(t=>`<p>${esc(t)}</p>`).join("")}</div>`:""}
        ${source(r)}
      </section>
    </div>
    ${related.length?`<section class="related"><h2>Passer godt til</h2><div class="grid-view">${related.map(tile).join("")}</div></section>`:""}
  </div>`;
  updateRecipe();
  if($("#plan-dish"))$("#plan-dish").onclick=()=>Menu.tilfoej(r);
  if($("#cook"))$("#cook").onclick=()=>startCooking(r);
  $("#uncheck").onclick=()=>{alreadyHave(r).clear();updateRecipe()};
  $("#add-items").onclick=()=>addRecipe(r);
  $("#ingredients").onchange=e=>{
    const checked=alreadyHave(r),item=+e.target.dataset.got;
    if(e.target.checked) checked.add(item); else checked.delete(item);
    changeBasketAction(r);
  };
  $$("[data-change]").forEach(b=>b.onclick=()=>{
    const step=factorStep(r);
    factor=Math.round(factor/step+Number(b.dataset.change))*step;
    if(Math.abs(factor-1)<1e-8)factor=1;
    history.replaceState({...history.state,factor},"",location.href);
    updateRecipe();
  });
}
function updateRecipe(){
  const r=current;
  $("#measure").textContent=Maengde.udbytte(r.yield,factor);
  if($("#serving"))$("#serving").textContent=$("#measure").textContent;
  if($("#cream"))$("#cream").textContent="Heraf creme til "+Maengde.udbytte("ca. 12 stk.",factor);
  $('[data-change="-1"]').disabled=factor<=factorStep(r)+1e-8;
  $('[data-change="1"]').disabled=factor>=5-1e-8;
  $("#ingredients").innerHTML=ingredients(r,factor,alreadyHave(r));
  if($("#steps"))$("#steps").innerHTML=r.steps.map((_,i)=>`<li>${Ure.tekst(r,i,Maengde.trin(r,i,factor))}</li>`).join("");
  changeBasketAction(r);
}
function changeBasketAction(r) {
  Koeleskab.visVedOpskrift(r);
  const count=alreadyHave(r).size;
  const total=r.ingredients.flatMap(g=>g.items).length;
  const has=basket.some(b=>b.id===r.id);
  $("#uncheck").hidden=!count;
  $("#add-items").disabled=total===count;
  $("#add-items span").textContent=has?"Opdater indkøbsliste":"Føj til indkøbsliste";
  $("#basket-hint").textContent=total===count?"Du har krydset alle varer af.":count?"Kun varer uden flueben kommer med.":"Sæt flueben ved det, du allerede har.";
}

// Trinvisning med store trykflader. Kun denne visning anmoder om vågen skærm.
let wake=null;
async function requestWake(){
  if(!panel.open||!panel.classList.contains("cooking")||!navigator.wakeLock)return;
  try {
    const lock=await navigator.wakeLock.request("screen");
    if(!panel.open||!panel.classList.contains("cooking")){lock.release();return}
    wake=lock;
    const label=$("#wake-label");
    if(label)label.hidden=false;
    lock.addEventListener("release",()=>{if(label)label.hidden=true;});
  }catch{}
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)requestWake()});
panel.addEventListener("close",()=>{wake?.release().catch(()=>{});wake=null;panel.className="";panel.innerHTML=""});
function startCooking(r,index=0,scale=factor) {
  const steps=r.steps.map((_,i)=>Maengde.trin(r,i,scale));
  if(r.suggestion)steps.push(r.suggestion);
  openPanel(r.title,`<div class="cook-main">
    <div id="progress"></div><div id="instruction" aria-live="polite"></div>
    <details id="cook-items"><summary>Ingredienser · ${esc(Maengde.udbytte(r.yield,scale))}</summary>${ingredients(r,scale,new Set(),false)}</details>
    <p id="wake-label" class="hint" hidden>Skærmen holdes tændt, mens du følger trinene.</p>
    </div><div class="cook-actions"><button class="btn secondary" id="prev">${icon("back")}Forrige</button><button class="btn" id="next"></button></div>`,"cooking");
  const show=()=>{
    $("#cook-items").open=false;
    $(".cook-main").scrollTop=0;
    $("#progress").innerHTML=steps.map((_,i)=>`<i class="${i<=index?"passed":""}"></i>`).join("");
    $("#instruction").innerHTML=`<strong>Trin ${index+1} af ${steps.length}${index>=r.steps.length?" · Forslag":""}</strong>
      <p>${Ure.tekst(r,index,steps[index])}</p>${r.missing?`<small>${esc(r.missing)}</small>`:""}`;
    $("#prev").disabled=!index;
    $("#next").innerHTML=index===steps.length-1?"Afslut"+icon("done"):"Næste"+icon("go");
  };
  $("#prev").onclick=()=>{if(index){index--;show()}};
  $("#next").onclick=()=>{if(index+1===steps.length)panel.close();else{index++;show()}};
  panel.onkeydown=e=>{
    if(!panel.classList.contains("cooking"))return;
    if(e.key==="ArrowLeft")$("#prev").click();
    if(e.key==="ArrowRight")$("#next").click();
  };
  show();
  requestWake();
}

async function share(title, text, isUrl=false) {
  if (navigator.share) {
    try {await navigator.share(isUrl?{title,url:text}:{title,text});return}
    catch(e){if(e.name==="AbortError")return}
  }
  try {
    await navigator.clipboard.writeText(text);
    notify(isUrl?"Link kopieret":"Indkøbslisten er kopieret");
  } catch {
    openPanel(isUrl?"Kopiér linket":"Kopiér listen",`<textarea readonly rows="${isUrl?3:12}" class="textbox">${esc(text)}</textarea>`);
    panel.querySelector("textarea").select();
  }
}

function shoppingGroup(r,scale,have){
  const idx=basket.findIndex(g=>g.id===r.id);
  const items=quantities(r,scale).flatMap(g=>g.items)
    .map((text,key)=>({text,key,done:idx>=0&&basket[idx].items.some(it=>it.key===key&&it.text===text&&it.done)}))
    .filter(it=>!have.has(it.key));
  return {id:r.id, yield:Maengde.udbytte(r.yield,scale),items,factor:scale};
}
function addRecipe(r){
  const group=shoppingGroup(r,factor,alreadyHave(r));
  const {items}=group;
  if(!items.length)return;
  const idx=basket.findIndex(g=>g.id===r.id);
  if(idx>=0)basket[idx]=group;else basket.push(group);
  storeBasket();
  openPanel(idx>=0?"Indkøbslisten er opdateret":"Føjet til indkøbslisten",`<p>${items.length===1?"1 vare":items.length+" varer"} til ${esc(r.title)} · ${esc(group.yield.toLowerCase())}</p><div class="dialog-actions"><button class="text-btn" data-close>Tilbage</button><a class="btn" href="#/indkoeb">Se indkøbsliste</a></div>`);
}
function tally(){
  const items=basket.flatMap(g=>g.items);
  const pending=items.filter(i=>!i.done).length;
  $("#basket-count").hidden=!pending;
  $("#basket-count").textContent=pending;
  if($("#purchased"))$("#purchased").textContent=`${items.length-pending} af ${items.length} varer købt`;
  if($("#remove-done"))$("#remove-done").disabled=pending===items.length;
}
function storeBasket(){
  save("indkoeb",basket);
  tally();
}
function basketText(){
  return basket.map(g=>[g.id==="own"?"Egne varer":byId.get(g.id).title+" · "+g.yield,
    ...g.items.filter(i=>!i.done).map(i=>"• "+i.text)].filter(Boolean)).filter(a=>a.length>1).map(a=>a.join("\n")).join("\n\n");
}
function confirmRemove(title, message, action){
  openPanel(title,`<p>${esc(message)}</p><div class="dialog-actions"><button class="text-btn" data-close>Fortryd</button><button class="btn" id="confirm">Fjern</button></div>`);
  $("#confirm").onclick=()=>{action();panel.close();storeBasket();displayBasket()};
}
function displayBasket(){
  page.innerHTML=`<div class="shopping">
    <div class="heading-row"><h1>Indkøbsliste</h1>
      ${basket.length?`<div class="detail-actions"><button data-copy class="text-btn">${icon("share")}Del</button><button class="text-btn" data-print aria-label="Udskriv indkøbsliste">${icon("print")}</button></div>`:""}
    </div>
    <form class="new-item"><input type="text" name="new" id="new" placeholder="Tilføj en vare…" maxlength="120" class="textbox" aria-label="Tilføj en vare" required><button class="btn">${icon("plus")}Tilføj</button></form>
    ${basket.length?`<div class="purchase"><span id="purchased" aria-live="polite"></span><button class="text-btn" id="remove-done">Fjern købte</button></div>`:""}
    ${!basket.length?emptyState("basket","Listen er tom","Tilføj varerne fra en opskrift, eller skriv dine egne her."):basket.map((group,i)=>{
      const r=byId.get(group.id);
      return `<section class="basket-group">
        <div class="heading-row">
          ${r?`<a href="#/opskrift/${r.id}"><h2>${esc(r.title)}</h2><span>${esc(group.yield)}</span></a>`:"<h2>Egne varer</h2>"}
          <button class="icon-button" data-remove="${i}" aria-label="Fjern ${esc(r?.title||"egne varer")}">${icon("trash")}</button>
        </div>
        ${group.items.map((it,j)=>`<label class="tick line"><input data-group="${i}" data-item="${j}" type="checkbox" ${it.done?"checked":""}><span>${esc(it.text)}</span></label>`).join("")}
      </section>`;
    }).join("")}
    ${basket.length?`<div class="dialog-actions"><button class="text-btn" id="empty">Tøm listen</button><a class="btn secondary" href="#/">Find flere retter</a></div>`:""}
  </div>`;
  tally();
  $(".new-item").onsubmit=e=>{
    e.preventDefault();
    const text=$("#new").value.trim();
    if(!text)return;
    let group=basket.find(g=>g.id==="own");
    if(!group){group={id:"own",items:[]};basket.unshift(group)}
    group.items.unshift({text,done:false});
    storeBasket();displayBasket();$("#new").focus();
  };
  if(!basket.length)return;
  $$(".basket-group input").forEach(box=>box.onchange=()=>{
    basket[+box.dataset.group].items[+box.dataset.item].done=box.checked;
    storeBasket();
  });
  $("#empty").onclick=()=>confirmRemove("Tøm indkøbslisten?","Alle varer fjernes fra listen.",()=>basket=[]);
  $("#remove-done").onclick=()=>confirmRemove("Fjern købte varer?","Kun varer med flueben fjernes.",()=>{
    basket=basket.map(g=>({...g,items:g.items.filter(it=>!it.done)})).filter(g=>g.items.length);
  });
  $$("[data-remove]").forEach(button=>button.onclick=()=>{
    const i=+button.dataset.remove, r=byId.get(basket[i].id);
    confirmRemove("Fjern fra listen?",r?"Alle varer til "+r.title+" fjernes.":"Alle dine egne varer fjernes.",()=>basket.splice(i,1));
  });
  $("[data-copy]").onclick=()=>{
    const text=basketText();
    if(text)share("Indkøbsliste",text);else notify("Alle varer er købt.");
  };
}


// Hash-links virker også direkte fra undermappen på GitHub Pages.
if ("scrollRestoration" in history)history.scrollRestoration="manual";
function navigate(hash) {
  const pos=window.scrollY, from=location.hash||"#/";
  history.replaceState({...history.state,pos},"",location.href);
  if(hash!==from)history.pushState({from},"",hash);
  else history.replaceState({...history.state,pos:0},"",hash);
  route();
}
function route() {
  if(panel.open)panel.close();
  const [path,query]=(location.hash||"#/").split("?");
  isFavs=path==="#/favoritter";
  const list=path==="#/indkoeb";
  const fridge=path==="#/koeleskab",menu=path==="#/menu";
  current=path.startsWith("#/opskrift/")?byId.get(path.slice(11)):null;
  const browse=!list&&!current&&!fridge&&!menu;
  const active=list?"list":(isFavs?"favs":"all");
  $$("[data-section]").forEach(el=>{
    if(el.dataset.section===active)el.setAttribute("aria-current","page");
    else el.removeAttribute("aria-current");
  });
  page.hidden=browse;$("#browse").hidden=!browse;
  page.innerHTML="";
  if(current) {
    factor=history.state?.factor || (history.state?.from==="#/indkoeb"?(basket.find(g=>g.id===current.id)?.factor||1):1);
    displayRecipe(current);
  } else if(list)displayBasket();
  else if(fridge)Koeleskab.vis();
  else if(menu)Menu.vis(new URLSearchParams(query));
  else buildBrowse(new URLSearchParams(query));
  const title=fridge?"Tøm køleskabet":menu?"Planlæg måltidet":list?"Indkøbsliste":current?.title||(isFavs?"Favoritter":"Opskrifter");
  document.title=title+" · Kogebogen";
  $("#indhold").focus({preventScroll:true});
  window.scrollTo(0,history.state?.pos||0);
  tally();
}
window.addEventListener("popstate",route);
document.addEventListener("click",e=>{
  if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||e.button!==0)return;
  const a=e.target.closest('a[href^="#/"]');
  if (a) {
    e.preventDefault();
    navigate(a.getAttribute("href"));
    return;
  }
  if(e.target.closest(".skip")){
    e.preventDefault();$("#indhold").focus();$("#indhold").scrollIntoView();return;
  }
  const b=e.target.closest("button");
  if(!b)return;
  if(b.hasAttribute("data-back")) {
    if(history.state?.from)history.back();else navigate("#/");
  }
  if(b.dataset.like)toggleFav(b.dataset.like);
  if(b.hasAttribute("data-reset"))reset();
  if(b.hasAttribute("data-print"))window.print();
  if(b.hasAttribute("data-share")&&current)share(current.title,location.href,true);
});
window.addEventListener("storage",e=>{
  if(e.key==="kogebog.favoritter"){
    favs=new Set(get("favoritter",[]));
    if(!current&&!$("#browse").hidden)filterRecipes(false);
    else $$("[data-like]").forEach(el=>{
      el.setAttribute("aria-pressed",favs.has(el.dataset.like));
      el.setAttribute("aria-label",likeLabel(byId.get(el.dataset.like)));
      if(el.querySelector("span"))el.querySelector("span").textContent=favs.has(el.dataset.like)?"Gemt":"Gem";
    });
  }
  if(e.key==="kogebog.indkoeb"){
    basket=get("indkoeb",[]);
    if($(".shopping"))displayBasket();
    if(current)changeBasketAction(current);
    tally();
  }
});
route();
if ("serviceWorker" in navigator && location.protocol!=="file:") {
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
