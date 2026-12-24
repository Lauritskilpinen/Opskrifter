"use strict";

// Udvalget bliver på enheden. Kun en bekræftet ingredienslinje krydses af.
const Koeleskab = (() => {
  const eksempler = [
    ["marokkansk-suppe", "Søde kartofler", "Kikærter", "Løg"],
    ["persisk-dip", "Spinat", "Græsk yoghurt", "Hvidløg"],
    ["bostonkage", "Hvedemel", "Smør", "Æg", "Mælk"]
  ];
  const dansk = new Intl.ListFormat("da");
  const eller = new Intl.ListFormat("da",{type:"disjunction"});
  const liste = varer => dansk.format(varer.map(v=>v.toLocaleLowerCase("da")));
  function laes(){
    const fraLager = get("koeleskab",null);
    const valgt = Array.isArray(fraLager?.valgt) ?
      [...new Set(fraLager.valgt.filter(v=>Raavarer.alle.includes(v)))] : [];
    return {valgt, foerst:valgt.includes(fraLager?.foerst)?fraLager.foerst:""};
  }

  function vis(){
    let {valgt, foerst} = laes();
    let alle = false;
    page.innerHTML = `<div class="workspace pantry">
      <div class="workbar"><a class="text-btn" href="#/">${icon("back")}Opskrifter</a>
        <a class="text-btn" href="#/menu">${icon("serve")}Planlæg måltidet</a></div>
      <h1>Tøm køleskabet</h1>
      <p class="lead">Vælg det, du har. Giv en stjerne til det, der skal bruges først.</p>
      <div class="workgrid">
        <section class="picker" aria-label="Råvarer hjemme">
          <form id="pantry-form" class="search">
            ${icon("search")}<input type="search" id="food" placeholder="Find en råvare…" aria-label="Find en råvare" autocomplete="off" maxlength="60" enterkeyhint="done">
            <button type="button" class="icon-button" id="food-clear" aria-label="Ryd råvaresøgning" hidden>${icon("x")}</button>
          </form>
          <div id="options"></div>
          <div id="chosen"></div>
        </section>
        <section id="matches" aria-label="Forslag"></section>
        <div class="sr" id="report" role="status"></div>
      </div>
    </div>`;
    const field=$("#food"), results=$("#matches"), options=$("#options"), chosen=$("#chosen");
    function foreslaa(){
      const q=field.value.trim();
      const kandidater=(alle&&!q ? Raavarer.alle : Raavarer.find(q,Raavarer.alle.length)).filter(v=>!valgt.includes(v));
      const visAntal = q?24:valgt.length?6:14;
      $("#food-clear").hidden=!field.value;
      const navne=alle ? kandidater : kandidater.slice(0,visAntal);
      options.innerHTML=`<div class="chips">
        ${navne.map(v=>`<button data-food="${esc(v)}">${icon("plus")}${esc(v)}</button>`).join("")}
        ${!navne.length?`<span class="hint">${q?(Raavarer.find(q).length?"Allerede valgt.":"Den råvare findes ikke i bogen."):"Alle råvarer er valgt."}</span>`:""}
        ${kandidater.length>visAntal||alle?`<button class="more" aria-expanded="${alle}" id="all-food">${alle?"Vis færre":"Vis alle"}</button>`:""}
      </div>`;
    }
    function tegn(){
      foreslaa();
      chosen.innerHTML=valgt.length?`<div class="heading-row"><h2>Jeg har</h2><button class="text-btn" id="clear-food">Ryd alle</button></div>
        <div class="chips selected">${valgt.map(v=>`<span>
          <button data-first="${esc(v)}" aria-pressed="${v===foerst}" aria-label="Brug ${esc(v.toLowerCase())} først">${icon("star")}${esc(v)}</button>
          <button data-drop="${esc(v)}" aria-label="Fjern ${esc(v.toLowerCase())}">${icon("x")}</button>
        </span>`).join("")}</div>`:"";
      if(!valgt.length){
        $("#report").textContent="";
        results.innerHTML=`<h2>Har du for eksempel …</h2>
          <div class="food-examples">${eksempler.map(([id,...varer],i)=>`<button class="example" data-example="${i}">
            <img src="assets/mad/${id}.webp" alt=""><span>${esc(varer[0]+liste(varer).slice(varer[0].length))}?</span>${icon("go")}
          </button>`).join("")}</div>`;
        return;
      }
      const hits=recipes.map(r=>({r,m:Raavarer.match(r,valgt,foerst)}))
        .filter(({m})=>m.brugt.length).sort((a,b)=>b.m.score-a.m.score);
      const titel=foerst?"Brug "+foerst.toLowerCase()+" først":"Med dine råvarer";
      $("#report").textContent=plural(hits.length)+" · "+titel;
      results.innerHTML=`<div class="heading-row"><h2>${esc(titel)}</h2><span class="hint">${plural(hits.length)}</span></div>
        <p class="hint">Vi tæller råvarer uden pynt og valgfrit tilbehør. Tjek selv mængderne.</p>
        <div class="grid-view matches">${hits.map(({r,m},i)=>{
          const varer=m.brugt.slice().sort((a,b)=>Number(b===foerst)-Number(a===foerst));
          const note=varer.length>3 ? liste(varer.slice(0,2))+" og "+(varer.length-2)+" mere" : liste(varer);
          const behov=r.missing?(r.minutes?"<strong>Ufuldstændig opskrift</strong>":""):m.mangler?
            `<details class="needs"><summary>Mangler ${m.mangler}${m.mangler===1?" vare":" varer"}</summary>
              <ul>${m.savner.map(valg=>`<li>${esc(eller.format(valg))}</li>`).join("")}</ul>
            </details>`:"<strong>Alle nødvendige varer valgt</strong>";
          return tile(r,i,`<div class="match-note">${varer.includes(foerst)?icon("star"):""}Bruger ${esc(note)}${behov}</div>`);
        }).join("")}</div>
        ${hits.length?"":'<p class="hint">Ingen opskrifter bruger de valgte råvarer.</p>'}`;
    }
    function aktiver(){
      if(!valgt.includes(foerst))foerst="";
      save("koeleskab",{valgt,foerst});
      field.value="";alle=false;
      tegn();
    }
    field.oninput=()=>{alle=false;foreslaa()};
    $("#food-clear").onclick=()=>{field.value="";field.oninput();field.focus()};
    $("#pantry-form").onsubmit=e=>{
      e.preventDefault();
      if(field.value.trim()) options.querySelector("[data-food]")?.click();
    };
    $(".pantry").addEventListener("click",e=>{
      const btn=e.target.closest("button");
      if(!btn)return;
      const {food,first,drop,example}=btn.dataset;
      if(btn.id==="all-food"){
        alle=!alle;foreslaa();if(!alle)field.scrollIntoView({block:"nearest"});return;
      }
      if(food)valgt.unshift(food);
      else if(first)foerst=foerst===first?"":first;
      else if(drop)valgt=valgt.filter(v=>v!==drop);
      else if(btn.id==="clear-food")valgt=[];
      else if(example!==undefined)valgt=eksempler[Number(example)].slice(1);
      else return;
      aktiver();
      if(first)chosen.querySelector(`[data-first="${first}"]`)?.focus({preventScroll:true});
      if(food && e.detail===0)field.focus({preventScroll:true});
      if(example!==undefined || (food && field.getBoundingClientRect().top<0))results.scrollIntoView({block:"start"});
    });
    tegn();
  }

  function visVedOpskrift(r){
    const target=$("#at-home");
    if(!target)return;
    const {valgt,foerst}=laes();
    const fund=Raavarer.match(r,valgt,foerst);
    target.hidden=!fund.har.length;
    if(target.hidden)return;
    const checked=alreadyHave(r);
    const mulighed=fund.har.some(i=>!checked.has(i));
    target.innerHTML=`<p>${icon("fridge")}<span>Du har valgt ${esc(liste(fund.brugt))}. Har du nok?</span></p>
      <div>${mulighed?'<button class="text-btn" id="mark-food">Kryds af i opskriften</button>':'<strong>Varerne er krydset af</strong>'}
      <a href="#/koeleskab" class="text-btn">Ret valg</a></div>`;
    if(mulighed)$("#mark-food").onclick=()=>{fund.har.forEach(i=>checked.add(i));updateRecipe()};
  }
  return {vis,visVedOpskrift,laes};
})();
