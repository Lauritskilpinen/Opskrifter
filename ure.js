"use strict";

// Et køkkenur hører til en bestemt tidsangivelse i et trin, også når
// opskriften vises flere steder, eller antallet af portioner ændres.
const Ure = (() => {
  const brøk = {"¼": .25, "½": .5, "¾": .75, "⅓": 1/3, "⅔": 2/3};
  const tal = String.raw`(?:\d+(?:[,.]\d+)?|(?:\d+\s*)?[¼½¾⅓⅔]|(?:\d+\s+)?\d+/\d+)`;
  const varighed = new RegExp(
    String.raw`(^|[\s(])(${tal})(?:\s*[-–—]\s*(${tal}))?\s*(timer?|minutter|minut|min\.?|sekunder|sekund|sek\.?)(?![\p{L}\p{N}])`, "giu"
  );
  function antal(s) {
    const rest = brøk[s.slice(-1)];
    if (rest) return Number(s.slice(0,-1)) + rest;
    if (s.includes("/")) {
      const [,hel,a,b] = s.match(/(?:(\d+)\s+)?(\d+)\/(\d+)/);
      return Number(hel || 0) + Number(a) / Number(b);
    }
    return Number(s.replace(",","."));
  }

  // Kun konkrete tider i fremgangsmåden. "Et par minutter" er et skøn.
  // Position og længde bevares, så tegnsætning ikke ændres.
  function tider(text) {
    const found = [];
    for (const m of text.matchAll(varighed)) {
      const [,before,a,b,unit] = m;
      const scale = unit.match(/^t/i) ? 3600 : unit.match(/^m/i) ? 60 : 1;
      const min = Math.round(antal(a)*scale), max = b ? Math.round(antal(b)*scale) : min;
      if (!(min > 0 && max >= min && Number.isSafeInteger(max))) continue;
      const start = m.index + before.length;
      const end = m.index + m[0].length;
      const prev = found[found.length-1];
      if (prev && scale < prev.scale && /^(?:\s+|\s+og\s+)$/i.test(text.slice(prev.end,start))) {
        prev.end = end;
        prev.min += min;
        prev.max += max;
        prev.scale = scale;
      } else {
        found.push({start,end,min,max,scale});
      }
    }
    return found.map(({start,end,min,max})=>({start,end,min,max,label:text.slice(start,end)}));
  }

  const safe = s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const id = (r,step,n)=>r.id+":"+step+":"+n;
  const symbols = {
    ur:'<circle cx="12" cy="14" r="8"/><path d="M12 14V9M9 2h6m-3 0v3m6.3 2.7 2-2"/>',
    op:'<path d="m6 15 6-6 6 6"/>',
    luk:'<path d="M5 5l14 14m0-14L5 19"/>'
  };
  const svg = name=>`<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;
  function kort(sec) {
    return sec%60 ? Math.floor(sec/60) ? urtid(sec) : sec+" sek." : sec/60+" min.";
  }
  function urtid(sec) {
    const h = Math.floor(sec/3600), m = Math.floor(sec/60)%60;
    const two = n=>String(n).padStart(2,"0");
    return (h ? h+":" : "")+two(m)+":"+two(sec%60);
  }

  function tekst(r,index,text) {
    let html = "", pos = 0;
    tider(text).forEach(({start,end,label,min,max},n)=>{
      const hint = min===max ? "Start køkkenur på "+label : label+" · Start køkkenur til første tjek efter "+kort(min);
      html += safe(text.slice(pos,start));
      html += `<button type="button" class="ur-tid" data-ur-start="${safe(id(r,index,n))}" aria-label="${safe(hint)}" title="${safe(hint)}">${svg("ur")}${safe(label)}</button>`;
      pos = end;
    });
    return html + safe(text.slice(pos));
  }

  // Sluttiden er absolut. En skjult fane eller genindlæsning må aldrig
  // forlænge et ur. Kun et ur på pause har en fast resttid i stedet.
  const rest = (ur,nu)=>ur.slut ? Math.max(0,ur.slut-nu) : ur.pause;
  const ekstra = (ur,t)=>t.max>ur.total ? t.max-ur.total : 60;
  function skift(ur,t,action,nu) {
    if (action==="start") return {slut:nu+t.min*1000,pause:0,total:t.min};
    if (action==="stop") return null;
    const ms = rest(ur,nu);
    if (action==="pause" && ms) return ur.slut ?
      {...ur,slut:0,pause:ms} : {...ur,slut:nu+ms,pause:0};
    if (action==="mere") {
      const add = ekstra(ur,t);
      const left = ms+add*1000;
      return {slut:ur.slut ? nu+left : 0, pause:ur.slut ? 0 : left, total:ur.total+add};
    }
    return ur;
  }

  function monter() {
    const key = "kogebog.ure";
    const tiderPrTrin = new Map();
    for (const r of recipes) r.steps.forEach((s,i)=>tider(s).forEach((t,n)=>{
      tiderPrTrin.set(id(r,i,n),{...t,navn:r.short||r.title,trin:i+1});
    }));
    const aktive = new Map();
    function hent() {
      let data;
      try { data = JSON.parse(localStorage.getItem(key)) } catch { return }
      aktive.clear();
      if (!Array.isArray(data)) return;
      for (const item of data) {
        if (!Array.isArray(item)) continue;
        const [k,ur] = item;
        if (!tiderPrTrin.has(k) || !ur ||
          ![ur.slut,ur.pause,ur.total].every(v=>Number.isSafeInteger(v) && v>=0) ||
          !ur.total || (!ur.slut && !ur.pause)) continue;
        if (ur.slut && Date.now()-ur.slut>86400000) continue;
        aktive.set(k,ur);
      }
    }
    function gem() {
      try { localStorage.setItem(key,JSON.stringify([...aktive])) } catch { /* Virker også uden lokalt lager. */ }
    }

    const panel = document.getElementById("panel");
    const dialog = document.createElement("dialog");
    dialog.id="ur-panel";
    dialog.setAttribute("aria-labelledby","ur-title");
    dialog.innerHTML = `<div class="dialog-heading">
        <h2 id="ur-title">Køkkenure</h2>
        <button type="button" class="icon-button" aria-label="Luk køkkenure" data-ur-close autofocus>${svg("luk")}</button>
      </div>
      <div class="ur-knap"><button type="button" aria-pressed="false" id="ur-lyd">Slå lyd til</button>
        <p id="ur-besked">Hold siden åben. Tryk på lydknappen for at høre klokken.</p>
      </div>
      <div class="ur-liste"></div><span class="sr" role="status"></span>`;
    document.body.append(dialog);
    const liste = dialog.querySelector(".ur-liste");
    // Lyd er et aktivt valg i den åbne fane. Afspil en prøve i samme
    // brugerhandling, så man kan høre, om telefonen tillader afspilning.
    const lyd = dialog.querySelector("#ur-lyd"), forklaring = dialog.querySelector("#ur-besked");
    const klokke = new Audio();
    klokke.preload="none";
    klokke.src="assets/koekkenur.mp3";
    let lydTil = false;
    function ring() {
      klokke.currentTime=0;
      klokke.play().catch(e=>{
        if(e.name==="AbortError" || !lydTil)return;
        saetLyd(false);
        forklaring.textContent="Lyden kunne ikke afspilles. Hold øje med uret her på siden.";
      });
    }
    function saetLyd(til) {
      lydTil=til;
      lyd.setAttribute("aria-pressed",String(til));
      lyd.textContent=til?"Slå lyd fra":"Slå lyd til";
      forklaring.textContent=til?"Hold siden åben. Lyden slås fra, hvis du genindlæser siden.":"Hold siden åben. Tryk på lydknappen for at høre klokken.";
      if(til)ring();else klokke.pause();
      opdater();
    }
    lyd.onclick=()=>saetLyd(!lydTil);

    // En åben modaldialog blokerer betjening af alt udenfor den.
    // Flyt den samme bjælke ind i trinvisningen over navigationsknapperne.
    const dock = document.createElement("div");
    dock.className="ur-dock";
    dock.hidden=true;
    dock.innerHTML=`<button type="button" aria-haspopup="dialog" aria-controls="ur-panel" class="ur-vis">
        ${svg("ur")}<b></b><span role="timer"></span>${svg("op")}
        <small></small></button><span class="sr" role="status"></span>`;
    function placér() {
      const nav = panel?.querySelector(".cook-actions");
      if (panel?.open && panel.classList.contains("cooking") && nav) {
        if (nav.previousElementSibling!==dock) nav.before(dock);
      } else if (dock.parentElement!==document.body) document.body.append(dock);
    }
    if (panel) new MutationObserver(placér).observe(panel,{childList:true,attributes:true,attributeFilter:["open","class"]});
    placér();

    const count = dock.querySelector("b"), next = dock.querySelector('[role="timer"]'), note = dock.querySelector("small");
    let tick, færdige = new Set();
    function besked(text) {
      (dialog.open ? dialog : dock).querySelector('[role="status"]').textContent=text;
    }
    function row(k,ur,nu) {
      const t = tiderPrTrin.get(k);
      const klar = rest(ur,nu)===0;
      const first = ur.total<t.max;
      const desc = first ? `Første tjek efter ${kort(t.min)}` : "";
      const action = (name,label)=>`<button type="button" data-ur-action="${name}">${label}</button>`;
      return `<section class="ur-row" data-ur-key="${safe(k)}" aria-label="${safe(t.navn)} · Trin ${t.trin}">
        <h3>${safe(t.navn)}</h3>
        <p>Trin ${t.trin} · ${safe(t.label)}${desc?" · "+desc:""}</p>
        <div class="ur-nu"><b role="timer"></b><span>${klar ? (first?"Tid til første tjek":"Tiden er gået") : ur.slut ? "Tid tilbage" : "På pause"}</span></div>
        <div class="ur-linje"><i></i></div>
        <div class="ur-valg">
          ${klar ? action("start","Forfra") : action("pause",ur.slut?"Pause":"Genoptag")}
          ${action("mere","+ "+kort(ekstra(ur,t)))}
          ${action("stop",klar?"Afslut":"Stop")}
        </div></section>`;
    }
    function visListe(nu) {
      const fokus = document.activeElement;
      const k = fokus?.closest("[data-ur-key]")?.dataset.urKey;
      const old = fokus?.dataset.urAction;
      liste.innerHTML = Array.from(aktive,([id,ur])=>row(id,ur,nu)).join("");
      if (!k || !dialog.open) return;
      const section = Array.from(liste.children).find(el=>el.dataset.urKey===k);
      const button = Array.from(section?.querySelectorAll("button")||[]).find(el=>el.dataset.urAction===old);
      (button||section?.querySelector("button")||dialog.querySelector("[data-ur-close]")).focus({preventScroll:true});
    }

    function opdater(ændret=false) {
      clearTimeout(tick);
      dock.hidden=!aktive.size;
      if (dock.hidden) {
        færdige.clear();
        if (dialog.open) dialog.close();
        return;
      }
      const nu = Date.now();
      const udløbet = new Set();
      let første, kortest=Infinity, tid=Infinity;
      for (const [k,ur] of aktive) {
        const ms = rest(ur,nu);
        if (!ms) udløbet.add(k);
        if (ms && ur.slut) tid=Math.min(tid,ms);
        if (!første || (ur.slut && ms<kortest)) {
          første=k;
          kortest=ur.slut ? ms : Infinity;
        }
      }
      const nyt = [...udløbet].filter(k=>!færdige.has(k));
      færdige=udløbet;
      const t = tiderPrTrin.get(første), ur = aktive.get(første);
      const s = Math.ceil(rest(ur,nu)/1000);
      const status = !s ? (ur.total<t.max ? "Tjek nu" : "Tiden er gået") : !ur.slut ? "Pause · "+urtid(s) : urtid(s);
      const undertekst = !s ? t.navn+" · Trin "+t.trin :
        (ur.total<t.max ? "Første tjek · " : "") + (lydTil?"Lyd til på åben side":"Tryk her for lyd");
      const set = (el,v)=>{ if (el.textContent!==v) el.textContent=v };
      dock.classList.toggle("ur-klar",!s);
      set(count,aktive.size===1 ? "1 ur" : aktive.size+" ure");
      set(next,status);
      set(note,undertekst);
      if (dialog.open) {
        if (ændret || nyt.length) visListe(nu);
        for (const el of liste.children) {
          const item = aktive.get(el.dataset.urKey);
          const ms = rest(item,nu);
          set(el.querySelector('[role="timer"]'),urtid(Math.ceil(ms/1000)));
          el.classList.toggle("ur-klar",!ms);
          el.querySelector("i").style.width=(100*ms/(item.total*1000))+"%";
        }
      }
      if(nyt.length && lydTil)ring();
      if (nyt.length) besked(nyt.map(k=>{
        const item=tiderPrTrin.get(k);
        return "Tiden er gået. "+item.navn+", trin "+item.trin+".";
      }).join(" "));
      if (Number.isFinite(tid)) tick = setTimeout(()=>opdater(),(tid-1)%1000+1);
    }
    function vis() {
      if (!aktive.size) return;
      if (!dialog.open) dialog.showModal();
      opdater(true);
      dialog.scrollTop=0;
    }
    dock.querySelector("button").onclick=vis;
    dialog.querySelector("[data-ur-close]").onclick=()=>dialog.close();
    dialog.addEventListener("click",e=>{
      if (e.target!==dialog) return;
      const b=dialog.getBoundingClientRect();
      if (e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
    });
    document.addEventListener("click",e=>{
      const btn=e.target.closest("[data-ur-start],[data-ur-action]");
      if (!btn) return;
      const k=btn.dataset.urStart||btn.closest("[data-ur-key]")?.dataset.urKey;
      const t=tiderPrTrin.get(k);
      if (!t) return;
      if (btn.dataset.urStart && aktive.has(k)) { vis(); return }
      const action=btn.dataset.urAction||"start";
      const ny=skift(aktive.get(k),t,action,Date.now());
      if (ny) aktive.set(k,ny);
      else aktive.delete(k);
      if (action==="start" || action==="mere") færdige.delete(k);
      gem();
      opdater(true);
      if (action==="start") besked("Køkkenur startet. "+t.navn+", trin "+t.trin+". "+note.textContent);
    });
    document.addEventListener("visibilitychange",()=>{if(!document.hidden) opdater()});
    window.addEventListener("pageshow",()=>opdater());
    window.addEventListener("storage",e=>{if(e.key===key || !e.key){hent();opdater(true)}});
    window.addEventListener("popstate",()=>{if(dialog.open) dialog.close()});
    hent();
    opdater();
  }
  if (typeof document!=="undefined") monter();
  return {tekst,tider,skift,rest,urtid};
})();
