/* Value Makers – sito pubblico (prototipo): intestazione, piè di pagina e registrazione comuni a tutte le pagine. */
const VM = "https://www.valuemakers.it";
const LOGO = VM + "/lovable-uploads/5b7761f3-99c5-4d48-861a-18b515a16dae.png";
const PAGES = [
  ["index.html", "Home", "home"],
  ["allenamenti-sprint.html", "Allenamenti e Sprint", "allenamenti"],
  ["corsi-formazione.html", "Corsi e formazione", "corsi"],
  ["contatti.html", "Contatti", "contatti"],
];
const current = document.body.dataset.page;

function header(){
  const links = PAGES.map(([h,t,k])=>`<li><a href="${h}" ${k===current?'aria-current="page"':''}>${t}</a></li>`).join("");
  return `<header class="site-head"><div class="wrap">
    <a class="brand" href="index.html"><img src="${LOGO}" alt="">Value<br>Makers</a>
    <nav aria-label="Menu principale"><ul class="main-nav">${links}</ul></nav>
    <div class="head-actions">
      <a class="login" href="club.html">Accedi</a>
      <button class="btn btn-red" data-register="social">Registrati</button>
    </div>
    <button class="burger" aria-label="Apri il menu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div></header>
  <nav class="mobile-nav" aria-label="Menu">
    ${PAGES.map(([h,t,k])=>`<a href="${h}" ${k===current?'aria-current="page"':''}>${t}</a>`).join("")}
    <div class="btns"><a class="btn btn-light" href="club.html">Accedi</a><button class="btn btn-red" data-register="social">Registrati</button></div>
  </nav>`;
}

function footer(){
  return `<footer class="site-foot"><div class="wrap">
    <div class="foot-grid">
      <div>
        <div class="foot-brand"><img src="${LOGO}" alt="">Value Makers</div>
        <p style="max-width:34ch">La community che ti allena a diventare la versione più potente di te. Con il metodo Wave.</p>
      </div>
      <div><h4>Il sito</h4><ul>
        ${PAGES.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join("")}
        <li><a href="${VM}/blog" target="_blank" rel="noopener">Blog</a></li>
      </ul></div>
      <div><h4>Community</h4><ul>
        <li><a href="club.html">Accedi al Wave Club</a></li>
        <li><a href="#" data-register="wave">Fai la Wave Analisi</a></li>
        <li><a href="contatti.html#partner">Diventa partner</a></li>
      </ul></div>
      <div><h4>Contatti</h4><ul>
        <li><a href="mailto:info@iamwave.coach">info@iamwave.coach</a></li>
        <li>Piazza XX Settembre 1<br>40121 Bologna</li>
      </ul></div>
    </div>
    <div class="foot-legal">
      <span>© 2026 IAM WAVE S.r.l. – Value Makers · P.IVA 03964861201</span>
      <span><a href="${VM}/privacy-policy" target="_blank" rel="noopener">Privacy</a> · <a href="${VM}/cookie-policy" target="_blank" rel="noopener">Cookie</a> · <a href="${VM}/terms-of-service" target="_blank" rel="noopener">Termini</a></span>
    </div>
  </div></footer>`;
}

/* Registrazione: un solo account per tutto. Dopo l'iscrizione si apre il Wave Club
   con la pagina di benvenuto giusta per il punto d'ingresso (doc "Valuemakers_Web"). */
function regDialog(){
  return `<dialog class="reg" id="reg">
    <div class="reg-head">
      <button class="reg-close" data-close aria-label="Chiudi">×</button>
      <h2 id="regTitle">Entra nel Wave Club</h2>
      <p id="regSub">Un account gratuito per allenarti ogni settimana, vedere il tuo profilo emotivo e trovare gli eventi vicino a te.</p>
    </div>
    <div class="reg-body">
      <form class="vm" id="regForm">
        <label>Nome e cognome <input name="nome" required autocomplete="name"></label>
        <label>Email <input type="email" name="email" required autocomplete="email"></label>
        <label>Password <input type="password" name="pw" required minlength="6" autocomplete="new-password"></label>
        <label class="check"><input type="checkbox" required> Ho letto e accetto la Privacy Policy</label>
        <label class="check"><input type="checkbox" checked> Voglio ricevere l'allenamento della settimana e le novità su eventi e corsi</label>
        <button class="btn btn-red btn-big" type="submit" id="regBtn">Crea il mio account</button>
      </form>
      <p class="reg-switch">Hai già un account? <a href="club.html">Accedi</a></p>
    </div>
  </dialog>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
}

document.body.insertAdjacentHTML("afterbegin", header());
document.body.insertAdjacentHTML("beforeend", footer() + regDialog());

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let tt; function toast(t){ const el=$("#toast"); el.textContent=t; el.classList.add("show"); clearTimeout(tt); tt=setTimeout(()=>el.classList.remove("show"),2800); }

// menu su telefono
const burger = $(".burger");
burger.onclick = () => { const o = $(".mobile-nav").classList.toggle("open"); burger.setAttribute("aria-expanded", o); };

// apertura della registrazione da qualsiasi bottone con data-register
let entry = "social";
document.addEventListener("click", e=>{
  const b = e.target.closest("[data-register]");
  if(!b) return;
  e.preventDefault();
  entry = b.dataset.register;
  const wave = entry === "wave", ex = entry === "esercizio";
  if(ex) entry = "social";
  $("#regTitle").textContent = wave ? "Inizia ad allenarti e scopri i tuoi superpoteri" : ex ? "Registrati per fare l'esercizio" : "Entra nel Wave Club";
  $("#regSub").textContent = wave
    ? "Crea il tuo account gratuito: subito dopo parte la Wave Analisi, e i risultati li trovi nel tuo Wave Club."
    : ex ? "Gli esercizi sono riservati agli iscritti. L'account è gratuito e ti dà accesso a tutti e 10."
    : "Un account gratuito per allenarti ogni settimana, vedere il tuo profilo emotivo e trovare gli eventi vicino a te.";
  $("#regBtn").textContent = wave ? "Crea l'account e inizia la Wave Analisi" : "Crea il mio account";
  $(".mobile-nav").classList.remove("open");
  $("#reg").showModal();
});
$("#reg [data-close]").onclick = () => $("#reg").close();
$("#reg").addEventListener("click", e=>{ if(e.target.id==="reg") $("#reg").close(); });
$("#regForm").onsubmit = e => { e.preventDefault(); location.href = "club.html?benvenuto=" + entry; };

// bottoni "solo prototipo"
document.addEventListener("click", e=>{ const a=e.target.closest("[data-toast]"); if(a){ e.preventDefault(); toast(a.dataset.toast); } });

// caroselli
$$(".carousel").forEach(c=>{
  const track = c.querySelector(".track");
  const step = () => (track.querySelector(".slide")?.offsetWidth || 300) + 18;
  c.querySelector("[data-prev]")?.addEventListener("click", ()=>track.scrollBy({left:-step(), behavior:"smooth"}));
  c.querySelector("[data-next]")?.addEventListener("click", ()=>track.scrollBy({left: step(), behavior:"smooth"}));
  // scorrimento automatico (si ferma col mouse sopra o col dito)
  if (track.hasAttribute("data-auto") && !matchMedia("(prefers-reduced-motion: reduce)").matches){
    let pausa=false;
    ["mouseenter","touchstart","focusin"].forEach(ev=>track.addEventListener(ev,()=>pausa=true,{passive:true}));
    ["mouseleave","focusout"].forEach(ev=>track.addEventListener(ev,()=>pausa=false));
    track.addEventListener("touchend",()=>setTimeout(()=>pausa=false,4000),{passive:true});
    setInterval(()=>{
      if (pausa || document.hidden) return;
      const fine = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      track.scrollTo({left: fine ? 0 : track.scrollLeft + step(), behavior:"smooth"});
    }, 3500);
  }
});

// filtri a schede (pagina corsi)
$$(".tabs[data-filter]").forEach(t=>{
  const target = document.querySelector(t.dataset.filter);
  t.querySelectorAll("button").forEach(b=>b.onclick=()=>{
    t.querySelectorAll("button").forEach(x=>x.setAttribute("aria-selected", x===b));
    const k = b.dataset.k;
    target.querySelectorAll("[data-k]").forEach(card=> card.hidden = !(k==="all" || card.dataset.k===k));
  });
});
