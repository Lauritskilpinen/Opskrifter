"use strict";

const Menu = (() => {
  const samlinger=[
    {navn:"Suppe med sprødt til",ids:["marokkansk-suppe","knaekbroed"],tip:"Knækbrødet kan køle af på risten, mens suppen simrer."},
    {navn:"Aften med venner",ids:["santa-fe-lasagne","salsa","aertesalat"],tip:"Servér salsaen i en skål, så alle selv kan vælge, hvor meget de vil have."},
    {navn:"To kager, ét delt æg",ids:["karamelstaenger","chokoladesnitter"],tip:"Brug blommen i karamelstængerne og hviden til at pensle chokoladesnitterne."}
  ];
  const tidOK=t=>typeof t==="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t);
  const gyldige=ids=>[...new Set(Array.isArray(ids)?ids:[])].filter(id=>byId.has(id)&&Tidsplan.kan(byId.get(id))).slice(0,4);
  const planTid=r=>-Tidsplan.lav([r])[0].start;
  function laes(params){
    const lokal=get("menu",null);
    const link=params?.has("retter");
    const tid=link?params.get("kl"):lokal?.tid;
    const ids=gyldige(link?params.get("retter").split(","):lokal?.ids);
    return {tid:tidOK(tid)?tid:"18:30",ids};
  }
  const linkTil=({tid,ids})=>"#/menu"+(ids.length?"?kl="+tid+"&retter="+ids.join(","):"");
  const heltal=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
  function klokke(min){
    const m=(min%1440+1440)%1440;
    return [Math.floor(m/60),m%60].map(n=>String(n).padStart(2,"0")).join(":");
  }
  function seneste(){
    const fra=history.state?.from||"";
    return laes(fra.startsWith("#/menu?")?new URLSearchParams(fra.split("?")[1]):null);
  }
  function indgaar(r){return seneste().ids.includes(r.id)}
  function tilfoej(r){
    const m=seneste();
    if(!Tidsplan.kan(r))return;
    if(m.ids.includes(r.id)){navigate(linkTil(m));return}
    const confirm=ids=>{
      m.ids=ids;
      if(ids.length===1)save("plantrin",null);
      save("menu",m);
      navigate(linkTil(m));
    };
    if(m.ids.length===0){confirm([r.id]);return}
    openPanel("Planlæg spisetid",`<p>${m.ids.length===4?"Der er allerede fire retter i din menu.":"Tilføj "+esc(r.short||r.title)+" til menuen kl. "+m.tid+", eller start forfra."}</p>
      <p class="hint">${m.ids.map(id=>esc(byId.get(id).short||byId.get(id).title)).join(" · ")}</p>
      <div class="dialog-actions"><button class="text-btn" id="new-plan">Ny menu</button>
      ${m.ids.length<4?'<button class="btn" id="add-plan">Føj til menu</button>':`<a href="${linkTil(m)}" class="btn">Ret menu</a>`}</div>`);
    $("#new-plan").onclick=()=>confirm([r.id]);
    if($("#add-plan"))$("#add-plan").onclick=()=>confirm([...m.ids,r.id]);
  }

  function valg(ids,skift){
    const valgt=new Set(ids);
    const muligheder=recipes.filter(Tidsplan.kan);
    openPanel("Vælg op til fire retter",`<input class="textbox" id="menu-search" type="search" placeholder="Søg efter opskrift…" aria-label="Søg i retter" autocomplete="off">
      <div id="menu-options"></div><div class="dialog-actions"><span id="menu-count" role="status"></span>
      <button class="btn" id="save-menu">Vis tidsplan</button></div>`,"menu-picker");
    function tegn(){
      const q=words($("#menu-search").value);
      const hits=muligheder.filter(r=>q.every(t=>searchIndex.get(r.id).all.includes(t)));
      $("#menu-options").innerHTML=hits.map(r=>`<label class="tick line option">
        <img src="assets/mad/${r.id}.webp" width="56" height="48" alt="">
        <span>${esc(r.title)}<small>${esc(r.category)} · ${duration(planTid(r))} i planen</small></span>
        <input type="checkbox" value="${r.id}" ${valgt.has(r.id)?"checked":""}>
      </label>`).join("")+(hits.length?"":'<p class="hint">Ingen retter matcher søgningen.</p>')+
        '<p class="hint">Her vises opskrifter med en tidsplan. Ufuldstændige opskrifter og valnøddesnaps er udeladt.</p>';
      tjek();
    }
    function tjek(){
      $("#menu-count").textContent=valgt.size+" af 4 valgt";
      $("#save-menu").disabled=!valgt.size;
      $$("#menu-options input").forEach(el=>{el.disabled=valgt.size===4&&!el.checked});
    }
    $("#menu-search").oninput=tegn;
    $("#menu-options").onchange=e=>{
      if(e.target.checked)valgt.add(e.target.value);
      else valgt.delete(e.target.value);
      tjek();
    };
    $("#save-menu").onclick=()=>{panel.close();skift([...valgt])};
    tegn();
  }

  function indkoeb(retter){
    const her=Koeleskab.laes().valgt;
    const tilfoej=retter.filter(r=>!basket.some(g=>g.id===r.id));
    const gamle=retter.length-tilfoej.length;
    const har=tilfoej.map(r=>Raavarer.match(r,her).har);
    const antal=har.reduce((n,a)=>n+a.length,0);
    const hjemme=tilfoej.flatMap((r,i)=>{
      const ingredienser=r.ingredients.flatMap(g=>g.items);
      return har[i].map(n=>ingredienser[n]);
    });
    openPanel("Indkøb til menuen",`<p>${tilfoej.length?"Føj grundportionerne til indkøbslisten.":"Alle retterne er allerede på indkøbslisten."}</p>
      ${tilfoej.map(r=>`<p class="menu-line">${esc(r.short||r.title)}<span>${esc(Maengde.udbytte(r.yield,1))}</span></p>`).join("")}
      ${antal?`<label class="tick skip-home"><input type="checkbox" id="skip-food"><span>Jeg har nok derhjemme<small>Udelad disse varer fra indkøbslisten.</small></span></label>
        <ul class="skip-list">${hjemme.map(v=>`<li>${esc(v)}</li>`).join("")}</ul>`:""}
      ${gamle&&tilfoej.length?'<p class="hint">Opskrifter, du allerede har på listen, beholder deres mængder og flueben.</p>':""}
      <div class="dialog-actions"><button class="text-btn" data-close>Tilbage</button><button class="btn" id="menu-to-cart">${tilfoej.length?"Føj til liste":"Se indkøbsliste"}</button></div>`);
    $("#menu-to-cart").onclick=()=>{
      const udelad=$("#skip-food")?.checked;
      const nye=tilfoej.filter(r=>!basket.some(g=>g.id===r.id)).map(r=>
        shoppingGroup(r,1,new Set(udelad?har[tilfoej.indexOf(r)]:[]))).filter(g=>g.items.length);
      basket.push(...nye);
      if(nye.length)storeBasket();
      if(!nye.length&&!gamle){panel.close();notify("Du har allerede alle varerne i køleskabet.");return}
      navigate("#/indkoeb");
    };
  }

  function vis(params){
    const menu=laes(params);
    let {tid,ids}=menu;
    let aktiviteter=[],valgte=[];
    function skift(retter){
      if(!retter.length || !ids.length)save("plantrin",null);
      ids=gyldige(retter);
      tid=tidOK($("#dinnertime").value)?$("#dinnertime").value:tid;
      save("menu",{tid,ids});
      history.replaceState({...history.state,pos:0},"",linkTil({tid,ids}));
      tegn();
      window.scrollTo(0,0);
    }
    function tegn(){
      valgte=ids.map(id=>byId.get(id));
      aktiviteter=Tidsplan.lav(valgte).filter(a=>!(a.id==="kidneyboennegratin"&&a.varighed===720));
      page.innerHTML=`<div class="workspace menu-page">
        <div class="workbar"><a href="#/" class="text-btn">${icon("back")}Opskrifter</a>
          ${ids.length?`<div><button id="share-menu" class="text-btn">${icon("share")}Del menu</button><button class="icon-button" data-print aria-label="Udskriv tidsplan">${icon("print")}</button></div>`:`<a href="#/koeleskab" class="text-btn">${icon("fridge")}Tøm køleskabet</a>`}
        </div>
        <div class="menu-top">
          <h1>${ids.length?"Din tidsplan":"Planlæg måltidet"}</h1>
          <label for="dinnertime">Vi spiser kl. <input id="dinnertime" required type="time" value="${tid}"></label>
        </div>
        <div id="meal"></div>
      </div>`;
      const time=$("#dinnertime");
      time.onchange=()=>{
        if(!tidOK(time.value)){time.value=tid;return}
        tid=time.value;
        save("menu",{tid,ids});
        history.replaceState(history.state,"",linkTil({tid,ids}));
        if(ids.length)lavListe();
      };
      if(!ids.length){
        $("#meal").innerHTML=`<p class="lead">Vælg op til fire retter. Vi regner baglæns fra spisetid og fordeler arbejdet, så én kok med én ovn kan følge med.</p>
          <button class="btn" id="choose">${icon("plus")}Vælg retter</button>
          <section class="menu-inspiration"><h2>Prøv en menu</h2>
            <div class="menus">${samlinger.map(({navn,ids},i)=>`<button data-set="${i}">
              <span class="pair">${ids.slice(0,2).map(id=>`<img src="assets/mad/${id}.webp" alt="">`).join("")}</span>
              <span class="preset">${navn}${icon("go")}</span>
              <span class="hint">${ids.map(id=>esc(byId.get(id).short||byId.get(id).title)).join(" · ")}</span></button>`).join("")}
            </div>
          </section>`;
        $$("[data-set]").forEach(b=>b.onclick=()=>skift(samlinger[Number(b.dataset.set)].ids));
      }else{
        const match=samlinger.find(s=>s.ids.length===ids.length&&s.ids.every(id=>ids.includes(id)));
        $("#meal").innerHTML=`<div class="workgrid">
          <div class="chosen-menu">
            <div class="heading-row"><h2>Menu</h2><button class="text-btn" id="choose">${icon("plus")}Ret menu</button></div>
            ${valgte.map(r=>`<div class="menu-row">
              <a href="#/opskrift/${r.id}"><img width="66" height="58" alt="" src="assets/mad/${r.id}.webp">
              <span>${esc(r.short||r.title)}<small>${esc(Maengde.udbytte(r.yield,1))}</small></span></a>
              <button data-omit="${r.id}" aria-label="Fjern ${esc(r.title)}" class="icon-button">${icon("x")}</button></div>`).join("")}
            ${match?`<p class="pair-tip">${match.tip}</p>`:""}
            <div class="menu-buttons"><button class="btn secondary" id="menu-cart">${icon("basket")}Indkøb til menuen</button>
              <button class="text-btn" id="reset-menu">Ny menu</button></div>
          </div>
          <section class="schedule" id="schedule"></section>
        </div>`;
        lavListe();
        $("#menu-cart").onclick=()=>indkoeb(valgte);
        $("#share-menu").onclick=()=>share("Tidsplan til kl. "+tid,new URL(linkTil({tid,ids}),location.href).href,true);
        $("#reset-menu").onclick=()=>skift([]);
        $$("[data-omit]").forEach(btn=>btn.onclick=()=>skift(ids.filter(id=>id!==btn.dataset.omit)));
      }
      $("#choose").onclick=()=>valg(ids,skift);
    }

    function lavListe(){
      const end=heltal(tid);
      const start=a=>end+a.start;
      const nat=a=>a.id==="kidneyboennegratin"&&a.tekst.startsWith("Læg bønnerne i blød");
      const navn=a=>klokke(start(a))+(start(a)<0?" dagen før":"");
      const key=ids.join(",");
      const saved=get("plantrin",null);
      const gjort=new Set(saved?.key===key&&Array.isArray(saved.trin)?saved.trin:[]);
      const linje=(a,i)=>{
        const r=byId.get(a.id);
        const label=klokke(start(a));
        const type=a.type==="ovn"?"i ovnen":a.type==="vent"?"ventetid":"";
        const tidsrum=nat(a)?"ca. 12 timer i blød":duration(a.varighed)+(type?" "+type:"");
        return `<li class="event ${a.type}">
            <span class="time">${label}${start(a)<0?"<small>Dagen før</small>":""}</span>
            <label class="tick"><input type="checkbox" data-phase="${i}" aria-label="Afslut ${esc(a.tekst)}" ${gjort.has(i)?"checked":""}></label>
            <button type="button" class="event-action" data-instruction="${i}">
              <strong>${esc(a.tekst)}</strong>
              <span>${esc(r.short||r.title)}${tidsrum?" · "+tidsrum:""}</span>
              ${icon("go")}
            </button>
          </li>`;
      };
      const foerste=aktiviteter[0];
      $("#schedule").innerHTML=`<div class="heading-row">
        <h2>Start kl. ${navn(foerste)}</h2>
        <button id="reset-phases" class="text-btn" ${gjort.size?"":"hidden"}>Fjern flueben</button>
        </div>
        <p class="hint">Tiderne er skøn for én grundportion af hver ret, inkl. ventetid. Tryk på et punkt for at se trinnet i opskriften.</p>
        <ol class="timeline">${aktiviteter.map(linje).join("")}
          <li class="event serve"><span class="time">${tid}</span>${icon("serve")}<strong>Velbekomme!</strong></li>
        </ol>`;
      const husk=()=>{
        save("plantrin",{key,trin:[...gjort]});$("#reset-phases").hidden=!gjort.size;
      };
      $("#reset-phases").onclick=()=>{
        gjort.clear();husk();$$("[data-phase]").forEach(box=>box.checked=false);
      };
      $$("[data-phase]").forEach(box=>box.onchange=()=>{
        if(box.checked)gjort.add(+box.dataset.phase);else gjort.delete(+box.dataset.phase);
        husk();
      });
      $$("[data-instruction]").forEach(btn=>btn.onclick=()=>{
        const a=aktiviteter[+btn.dataset.instruction];
        startCooking(byId.get(a.id),a.trin,1);
      });
    }
    tegn();
  }

  return {vis,indgaar,tilfoej};
})();
