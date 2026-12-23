// @ts-nocheck — interaction layer ported from the approved design (plain JS).
"use client";
import { useEffect } from "react";

/**
 * All scroll motion / interaction for the portfolio:
 * Lenis inertia scrolling, loader, marquee, reveals, hero parallax,
 * project ribbon + Works '26 ring + full-screen stage, periodic-table
 * Toolkit filtering, services 3D tilt, and case-study overlays.
 * Ported faithfully from the approved Portfolio Three design.
 */
export default function PortfolioEffects() {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      let LenisCtor: unknown;
      try {
        LenisCtor = (await import("lenis")).default;
      } catch {
        LenisCtor = undefined; // native scroll fallback
      }
      if (cancelled) return;
      initPortfolio(LenisCtor as never);
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function initPortfolio(LenisCtor: any) {

  "use strict";
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("year").textContent=new Date().getFullYear();

  /* butter-smooth inertia scrolling (native fallback if CDN unavailable) */
  var lenis=null;
  if(!reduced&&typeof LenisCtor!=="undefined"){
    lenis=new LenisCtor({duration:1.25,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t));},smoothWheel:true,touchMultiplier:1.4});
    var rafLenis=function(time){lenis.raf(time);requestAnimationFrame(rafLenis);};
    requestAnimationFrame(rafLenis);
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener("click",function(e){
        var id=a.getAttribute("href");
        if(id.length>1){
          var target=document.querySelector(id);
          if(target){e.preventDefault();lenis.scrollTo(target,{duration:1.5,easing:function(t){return 1-Math.pow(1-t,4);}});}
        }
      });
    });
  }

  /* loader: premium counter tied to fonts ready, then split-open */
  var loader=document.getElementById("loader");
  var loaderCount=document.getElementById("loaderCount"),loaderBar=document.getElementById("loaderBar");
  var loaderDone=false;
  function finishLoader(){
    if(loaderDone)return;loaderDone=true;
    if(loaderCount)loaderCount.textContent="100";
    if(loaderBar)loaderBar.style.transform="scaleX(1)";
    loader.classList.add("done");
    setTimeout(function(){loader.style.display="none";},1000);
  }
  if(reduced){loader.style.display="none";}
  else{
    var loadStart=performance.now(),fontsReady=false;
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){fontsReady=true;});
    else fontsReady=true;
    (function tickLoader(now){
      var elapsed=(now||performance.now())-loadStart;
      var pct=Math.min(fontsReady?100:92,Math.round(elapsed/8.5));
      if(loaderCount)loaderCount.textContent=String(pct);
      if(loaderBar)loaderBar.style.transform="scaleX("+(pct/100)+")";
      if(pct>=100&&elapsed>620)finishLoader();
      else if(elapsed>2200)finishLoader();
      else requestAnimationFrame(tickLoader);
    })(performance.now());
    loader.addEventListener("click",finishLoader);
  }
  /* live Chennai clock in hero proof row */
  var clockEl=document.getElementById("chennaiClock");
  function tickClock(){
    if(!clockEl)return;
    try{clockEl.textContent="Chennai "+new Intl.DateTimeFormat("en-IN",{hour:"2-digit",minute:"2-digit",hour12:true,timeZone:"Asia/Kolkata"}).format(new Date()).toUpperCase();}catch(e){}
  }
  tickClock();setInterval(tickClock,30000);

  /* marquee duplicate for loop */
  var mt=document.getElementById("marqueeTrack");
  mt.innerHTML+=mt.innerHTML;

  /* reveals */
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});
  },{threshold:.14});
  document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});

  /* ---------- data ---------- */
  var PROJECTS=[
   {id:"cosmocartt",name:"Cosmocartt",theme:"light",
    line:"An online store, built from an empty folder.",
    desc:"A Chennai e-commerce site for electronics, remotes and accessories — architecture, database, admin panel, checkout and API integrations, built from scratch.",
    meta:"Role — Original builder & architect · Live",
    stack:["Architecture","Database","Admin panel","Checkout","API integrations"],
    links:[["Visit live — cosmocartt.in ↗","https://cosmocartt.in"]],
    shot:"/images/cosmocartt-live.jpg",shotUrl:"cosmocartt.in",shotAlt:"Screenshot of the live Cosmocartt storefront with electronics categories and product listings",shotCaption:"The live store today — including the company developers’ later design refinements.",
    shot2:"/images/cosmocartt-catalog.jpg",shot2Alt:"Screenshot of Cosmocartt product catalogue and shop-by-brand section",shot2Caption:"Catalogue and brand stores on the live site.",
    challenges:["Designing the architecture for a whole store before writing the first feature — storefront, admin, checkout and APIs all had to agree on one database.","Keeping catalogue, orders and admin views consistent as they read and write the same data."],
    learnings:["Building end to end teaches system thinking: a change in the database shows up in the checkout.","Handing a working system to other developers means the structure has to be understandable without me in the room."],
    overview:"A Chennai e-commerce site for electronics, remotes and accessories. I designed the first version and built its architecture, database layer, admin panel, checkout and API integrations. The company's developers later refined the design and added features — the live site today includes their later work.",
    built:["Architecture for the whole store, from an empty folder","The original design of the storefront","Database integration for catalogue and orders","Admin panel for managing the store","Checkout flow","API integrations"],
    how:"A shopper browses the storefront, which talks to the server and its APIs, which read and write the database. Separately, the admin manages the catalogue through the admin panel, which writes to the same database.",
    next:null},
   {id:"movesync",name:"MoveSync",theme:"dark",
    line:"A browser world you can play with your hands.",
    desc:"An explorable 3D environment with 12 arcade games, camera-based hand tracking and three AI companions — Piku, Tiku and Miku.",
    meta:"Live · Frontend on Vercel, backend on Render",
    stack:["React 19","Vite","Three.js","MediaPipe","Node.js","Groq API"],
    links:[["Visit live — MoveSync ↗","https://movesync-five.vercel.app"],["GitHub ↗","https://github.com/jashwanth-partha/movesync"]],
    shot:"/images/movesync-studio.jpg",shotUrl:"movesync-five.vercel.app/#studio",shotAlt:"Screenshot of MoveSync Creative Studio, with Piku the blob companion on a turntable in the Meadow world and character controls below",shotCaption:"MoveSync live — Creative Studio, customising Piku in the Meadow world.",
    challenges:["Holding a 3D world, 12 arcade games, a creative studio and three AI companions in one browser environment without it falling apart.","Keeping the Groq API key off the browser: a separate Node.js server makes the calls and only accepts allow-listed origins."],
    learnings:["Camera-based hand tracking with MediaPipe runs in the browser — interaction does not need extra hardware.","Splitting frontend (Vercel) and backend (Render) is a design decision, not just a deployment detail."],
    overview:"An explorable 3D environment with 12 arcade games, camera-based hand tracking and three AI companions, Piku, Tiku and Miku, each with its own personality.",
    built:["One environment holding the 3D world, the arcade, a creative studio and the companions","12 arcade games inside the world","Camera-based hand tracking with MediaPipe","Three AI companions — Piku, Tiku and Miku — each with its own personality"],
    how:"The React and Vite frontend runs the 3D world in the browser. A separate Node.js server calls the Groq API so the key never reaches the browser, and it only accepts allow-listed origins. Chat history stays in the browser's local storage.",
    next:null},
   {id:"qswarm",name:"Q-SWARM",theme:"light",
    line:"Choosing which drone to send when time is short.",
    desc:"A team prototype for RIT Quant-A-Thon 2026 coordinating drones for disaster response, with assignment modelled as a QUBO problem in Qiskit.",
    meta:"Role — Team member · RIT Quant-A-Thon 2026",
    stack:["React","TypeScript","FastAPI","Python","Qiskit","Scikit-learn","Groq"],
    links:[["GitHub ↗","https://github.com/jashwanth-partha/Q-swarm"]],
    challenges:["Modelling drone assignment as a QUBO problem in Qiskit while the running pipeline still uses a classical weighted-cost solver — and being honest about which is which.","Building victim prioritisation, assignment, re-planning and explanations as a team prototype under hackathon time."],
    learnings:["A classical baseline first gives the quantum approach something real to beat.","Explanations for each decision matter as much as the assignment itself in disaster response."],
    overview:"A team prototype for RIT Quant-A-Thon 2026 that coordinates drones for disaster response. Drone assignment is modelled as a QUBO problem with Qiskit Optimization. The running pipeline currently uses a classical weighted-cost solver; executing QAOA is the next step.",
    built:["Victim prioritisation","Drone assignment","Re-planning inputs","Explanations for each decision","A dashboard for the mission"],
    builtNote:"Built as a team — my role was team member. The prototype is designed around:",
    how:"Mission data goes through AI analysis, then to the weighted-cost solver — with the QUBO model prepared in Qiskit — and the result is shown on the dashboard. Try the scoring rule below.",
    next:"Run the QUBO with QAOA and compare it with the classical baseline."}
  ];

  var MOTIFS={
   cosmocartt:'<svg viewBox="0 0 320 150" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".75"><rect x="6" y="6" width="308" height="138" rx="6"/><line x1="6" y1="36" x2="314" y2="36"/><circle cx="24" cy="21" r="4" fill="currentColor"/><rect x="24" y="54" width="80" height="72" rx="4"/><rect x="120" y="54" width="80" height="72" rx="4"/><rect x="216" y="54" width="80" height="72" rx="4"/><line x1="36" y1="108" x2="80" y2="108"/><line x1="132" y1="108" x2="176" y2="108"/><line x1="228" y1="108" x2="272" y2="108"/></svg>',
   movesync:'<svg viewBox="0 0 320 150" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".75"><line x1="10" y1="132" x2="310" y2="132"/><path d="M10 132 L120 74 L200 74 L310 132" stroke-dasharray="4 6"/><circle cx="160" cy="52" r="30"/><circle cx="160" cy="52" r="3.5" fill="currentColor"/><path d="M160 52 L138 16 M160 52 L154 10 M160 52 L168 10 M160 52 L184 20 M160 52 L192 44"/><circle cx="138" cy="16" r="3" fill="currentColor"/><circle cx="154" cy="10" r="3" fill="currentColor"/><circle cx="168" cy="10" r="3" fill="currentColor"/><circle cx="184" cy="20" r="3" fill="currentColor"/></svg>',
   qswarm:'<svg viewBox="0 0 320 150" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".75"><path d="M160 34 L84 78 M160 34 L236 78 M84 78 L44 118 M236 78 L276 118" stroke-dasharray="4 6"/><g><circle cx="146" cy="26" r="7"/><circle cx="174" cy="26" r="7"/><circle cx="146" cy="42" r="7"/><circle cx="174" cy="42" r="7"/><circle cx="160" cy="34" r="3" fill="currentColor"/></g><g><circle cx="72" cy="70" r="6"/><circle cx="96" cy="70" r="6"/><circle cx="72" cy="86" r="6"/><circle cx="96" cy="86" r="6"/></g><g><circle cx="224" cy="70" r="6"/><circle cx="248" cy="70" r="6"/><circle cx="224" cy="86" r="6"/><circle cx="248" cy="86" r="6"/></g><circle cx="160" cy="130" r="5" fill="currentColor"/><circle cx="160" cy="130" r="13"/></svg>',
   toolkit:'<svg viewBox="0 0 320 150" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".75"><path d="M110 34 L58 75 L110 116 M210 34 L262 75 L210 116 M182 24 L138 126"/></svg>',
   ai:'<svg viewBox="0 0 320 150" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".75"><path d="M50 30 L130 55 L210 30 M50 75 L130 75 L210 75 M50 120 L130 95 L210 120 M130 55 L270 75 M130 95 L270 75"/><circle cx="50" cy="30" r="6"/><circle cx="50" cy="75" r="6"/><circle cx="50" cy="120" r="6"/><circle cx="130" cy="55" r="6"/><circle cx="130" cy="95" r="6"/><circle cx="210" cy="30" r="6"/><circle cx="210" cy="75" r="6"/><circle cx="210" cy="120" r="6"/><circle cx="270" cy="75" r="7" fill="currentColor"/></svg>',
   now:'<svg viewBox="0 0 320 150" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".75"><circle cx="160" cy="75" r="52"/><circle cx="160" cy="75" r="34" stroke-dasharray="4 6"/><circle cx="160" cy="75" r="4" fill="currentColor"/><path d="M160 23 L160 8 M160 142 L160 127 M108 75 L93 75 M227 75 L212 75"/></svg>'
  };

  /* ---------- ribbon cards ---------- */
  var RIBBON=[
   {k:"cosmocartt",theme:"dark",label:"Project 01 — Live store",title:"Cosmocartt",text:"An online store built from an empty folder: architecture, database, admin, checkout, APIs.",stack:"Original builder & architect",shot:"/images/cosmocartt-live.jpg",shotAlt:"Screenshot of the live Cosmocartt storefront",link:["Visit live ↗","https://cosmocartt.in"]},
   {k:"movesync",theme:"light",label:"Project 02 — 3D world",title:"MoveSync",text:"A browser world with 12 arcade games, hand tracking and three AI companions.",stack:"React 19 · Three.js · MediaPipe · Groq",shot:"/images/movesync-studio.jpg",shotAlt:"Screenshot of MoveSync Creative Studio with Piku on a turntable",link:["Visit live ↗","https://movesync-five.vercel.app"]},
   {k:"qswarm",theme:"dark",label:"Project 03 — Drones",title:"Q-SWARM",text:"Drone dispatch for disaster response, modelled as QUBO in Qiskit. Classical solver today, QAOA next.",stack:"FastAPI · Python · Qiskit · React",link:["GitHub ↗","https://github.com/jashwanth-partha/Q-swarm"]}
  ];
  var ribbonTrack=document.getElementById("ribbonTrack");
  ribbonTrack.innerHTML=RIBBON.map(function(c){
    return '<article class="rcard '+c.theme+'"><div><span class="micro">'+c.label+'</span>'+
      '<h3 class="display" style="margin-top:14px">'+c.title+'</h3><p>'+c.text+'</p></div>'+
      '<div>'+(c.shot?'<img class="shot" src="'+c.shot+'" alt="'+c.shotAlt+'" loading="lazy">':MOTIFS[c.k])+'<div class="stack">'+c.stack+'</div>'+(c.link?'<a class="card-link" href="'+c.link[1]+'" target="_blank" rel="noopener">'+c.link[0]+'</a>':"")+'</div></article>';
  }).join("");

  /* ---------- ring cards ---------- */
  var RING=[
   {t:"Cosmocartt",s:"Live store",p:"Built from an empty folder.",f:"E-commerce",theme:"light"},
   {t:"MoveSync",s:"3D world",p:"Play it with your hands.",f:"Interactive",theme:"dark"},
   {t:"Q-SWARM",s:"Drones",p:"Which drone, when time is short?",f:"Prototype",theme:"light"},
   {t:"AI / ML",s:"Exploring",p:"LLMs, RAG, agents.",f:"Research",theme:"dark"},
   {t:"Full-Stack",s:"Toolkit",p:"React, Node, Python, APIs.",f:"Engineering",theme:"light"},
   {t:"Chennai",s:"Base",p:"Loyola-ICAM, Nungambakkam.",f:"India",theme:"dark"}
  ];
  var ring=document.getElementById("ring");
  ring.innerHTML=RING.map(function(c,i){
    return '<article class="ring-card '+c.theme+'" data-i="'+i+'">'+
      '<div class="ring-top"><span class="micro">'+c.s+'</span></div>'+
      '<h3 class="display">'+c.t+'</h3><p>'+c.p+'</p>'+
      '<div class="ring-foot"><span>'+c.f+'</span></div></article>';
  }).join("");
  var ringCards=Array.prototype.slice.call(ring.children);

  /* ---------- project stage ---------- */
  var stageSecEl=document.getElementById("stageSec");
  var stagePanelsEl=document.getElementById("stagePanels");
  var stageNavEl=document.getElementById("stageNav");
  stagePanelsEl.innerHTML=PROJECTS.map(function(p,i){
    var media=p.shot
      ? '<span class="stage-chrome" aria-hidden="true"><span class="dots"><i></i><i></i><i></i></span><span class="url">'+p.shotUrl+'</span><span class="live"><i></i>Live</span></span>'+
        '<img src="'+p.shot+'" alt="'+p.shotAlt+'" loading="lazy">'
      : '<span class="stage-motif" aria-hidden="true">'+MOTIFS[p.id]+'</span>'+
        '<figcaption class="stage-media-tag micro">Prototype — RIT Quant-A-Thon 2026</figcaption>';
    return '<article class="stage-panel '+p.theme+'" data-i="'+i+'" style="z-index:'+(i+1)+(i>0?';clip-path:inset(0 0 0 100%)':'')+'">'+
      '<span class="stage-ghost" aria-hidden="true">0'+(i+1)+'</span>'+
      '<div class="stage-inner">'+
        '<div class="stage-copy">'+
          '<span class="micro">0'+(i+1)+' / 03 — '+p.meta+'</span>'+
          '<h2 class="display stage-name">'+p.name+'</h2>'+
          '<p class="stage-line">'+p.line+'</p>'+
          '<p class="stage-desc">'+p.desc+'</p>'+
          '<div class="stage-tags">'+p.stack.map(function(t){return "<span>"+t+"</span>";}).join("")+'</div>'+
          '<div class="stage-actions">'+
            '<button class="pill stage-case" type="button" data-case="'+i+'">Read case study →</button>'+
            p.links.map(function(l){return '<a class="pill'+(p.theme==="dark"?" on-dark":"")+'" href="'+l[1]+'" target="_blank" rel="noopener">'+l[0]+'</a>';}).join("")+
          '</div>'+
        '</div>'+
        '<figure class="stage-media">'+media+'</figure>'+
      '</div></article>';
  }).join("");
  stageNavEl.innerHTML=PROJECTS.map(function(p,i){
    return '<button type="button" data-go="'+i+'" aria-label="Go to '+p.name+'">'+
      '<span class="stage-nav-label">0'+(i+1)+' '+p.name+'</span>'+
      '<span class="bar" aria-hidden="true"><i></i></span></button>';
  }).join("")+'<span class="stage-count"><b id="stageCount">01</b> / 03</span>';
  var stagePanelEls=Array.prototype.slice.call(stagePanelsEl.children);
  var stageInnerEls=stagePanelEls.map(function(el){return el.querySelector(".stage-inner");});
  var stageMediaEls=stagePanelEls.map(function(el){return el.querySelector(".stage-media img, .stage-motif");});
  var stageNavBtns=Array.prototype.slice.call(stageNavEl.querySelectorAll("button[data-go]"));
  var stageBarFills=stageNavBtns.map(function(b){return b.querySelector(".bar i");});
  var stageCountEl=document.getElementById("stageCount");
  var lastStageActive=-1,lastStageF=0;
  function stageGoTo(i){
    var total=stageSecEl.offsetHeight-window.innerHeight;
    var top=stageSecEl.getBoundingClientRect().top+window.scrollY;
    var y=top+(PROJECTS.length>1?i/(PROJECTS.length-1):0)*total;
    if(lenis)lenis.scrollTo(y,{duration:1.5,easing:function(t){return 1-Math.pow(1-t,4);}});
    else window.scrollTo({top:y,behavior:reduced?"auto":"smooth"});
  }
  stagePanelsEl.querySelectorAll("[data-case]").forEach(function(btn){
    btn.addEventListener("click",function(){openCase(+btn.dataset.case);});
  });
  stageNavBtns.forEach(function(btn){
    btn.addEventListener("click",function(){stageGoTo(+btn.dataset.go);});
  });
  function renderStage(prog){
    var sr2=stageSecEl.getBoundingClientRect();
    stageSecEl.classList.toggle("stage-live",sr2.top<window.innerHeight*.55&&sr2.bottom>window.innerHeight*.45);
    var f=prog*(PROJECTS.length-1);
    lastStageF=f;
    var active=Math.round(f);
    stagePanelEls.forEach(function(panel,i){
      var d=f-i;
      panel.style.visibility=(d<-1.02||d>1.02)?"hidden":"visible";
      if(d<0){
        /* incoming project wipes in from the right, over the one before it */
        panel.style.clipPath="inset(0 0 0 "+Math.min(100,-d*100)+"%)";
        panel.style.transform="none";
        panel.style.filter="none";
      }else{
        /* the project being left settles back: smaller, darker, under the wipe */
        var past=Math.min(1,d);
        panel.style.clipPath="inset(0 0 0 0%)";
        panel.style.transform="scale("+(1-past*.055)+")";
        panel.style.filter="brightness("+(1-past*.38)+")";
      }
      var drift=Math.max(-1,Math.min(1,d));
      stageInnerEls[i].style.transform="translateX("+(drift*-14)+"px)";
      stageInnerEls[i].style.opacity=String(1-Math.max(0,Math.min(1,d))*.55);
      /* at rest the screenshot sits at scale 1 — the whole frame, nothing cropped */
      if(stageMediaEls[i])stageMediaEls[i].style.transform="scale("+(1+Math.abs(drift)*.03)+")";
      var mediaBox=stagePanelEls[i].querySelector(".stage-media");
      if(mediaBox)mediaBox.style.transform="perspective(1150px) rotateY("+(drift*-6)+"deg) rotateX("+(Math.abs(drift)*2.5)+"deg) translateZ("+(-Math.abs(drift)*36)+"px)";
    });
    stageBarFills.forEach(function(fill,i){
      fill.style.transform="scaleX("+Math.max(0,Math.min(1,f-i+1))+")";
    });
    if(active!==lastStageActive){
      lastStageActive=active;
      stageCountEl.textContent="0"+(active+1);
      stageNavBtns.forEach(function(b,i){b.classList.toggle("active",i===active);});
      stagePanelEls.forEach(function(panel,i){
        var on=i===active;
        panel.style.pointerEvents=on?"auto":"none";
        panel.setAttribute("aria-hidden",on?"false":"true");
        panel.querySelectorAll("a,button").forEach(function(el){el.tabIndex=on?0:-1;});
      });
    }
  }
  if(!reduced)renderStage(0);

  /* ---------- toolkit: the element table ---------- */
  var SERVICES=[
   {t:"Full-Stack Web Apps",p:"Complete products, not demos: storefronts, admin panels, checkout flows and the APIs behind them. Cosmocartt went from an empty folder to a live store this way.",proof:["Cosmocartt","Visit live ↗","https://cosmocartt.in"]},
   {t:"AI / ML Experiments",p:"Working through deep learning and neural networks, then applying them — retrieval-augmented generation, AI agents, and models I understand rather than just call.",note:"PyTorch, LLMs and RAG are currently being explored.",proof:["Q-SWARM","GitHub ↗","https://github.com/jashwanth-partha/Q-swarm"]},
   {t:"Interactive 3D & Interfaces",p:"Browser worlds you can touch: Three.js scenes, camera-based hand tracking, and interfaces that move with intent. MoveSync is the proof — 12 games, three AI companions.",proof:["MoveSync","Visit live ↗","https://movesync-five.vercel.app"]},
   {t:"Backend & System Design",p:"The unglamorous parts that make the rest trustworthy: API design, databases, keeping keys server-side, allow-listed origins, deployment on Vercel and Render.",proof:["MoveSync backend","GitHub ↗","https://github.com/jashwanth-partha/movesync"]}
  ];
  /* d = disciplines (indexes into SERVICES) that use this element */
  var ELEMENTS=[
   {s:"Re",n:"React 19",d:[0,2]},
   {s:"Nx",n:"Next.js",d:[0]},
   {s:"JS",n:"JavaScript",d:[0]},
   {s:"Ht",n:"HTML",d:[0]},
   {s:"Cs",n:"CSS",d:[0]},
   {s:"Nd",n:"Node.js",d:[0]},
   {s:"Py",n:"Python",d:[1]},
   {s:"Np",n:"NumPy",d:[1]},
   {s:"Pd",n:"Pandas",d:[1]},
   {s:"Sk",n:"Scikit-learn",d:[1]},
   {s:"Pt",n:"PyTorch *",d:[1]},
   {s:"Lm",n:"LLMs *",d:[1]},
   {s:"Rg",n:"RAG *",d:[1]},
   {s:"3J",n:"Three.js",d:[2]},
   {s:"Mp",n:"MediaPipe",d:[2]},
   {s:"Vt",n:"Vite",d:[2]},
   {s:"Gq",n:"Groq API",d:[2]},
   {s:"Fa",n:"FastAPI",d:[3]},
   {s:"Jv",n:"Java",d:[3]},
   {s:"C",n:"C",d:[3]},
   {s:"C++",n:"C++",d:[3]},
   {s:"Sy",n:"System design",d:[3],wide:true}
  ];
  var legendEl=document.getElementById("toolLegend");
  var readoutEl=document.getElementById("toolReadout");
  var gridEl=document.getElementById("elementGrid");
  function marksHTML(ds){
    return '<span class="marks" aria-hidden="true">'+ds.map(function(d){return '<span class="mark m'+d+'"></span>';}).join("")+"</span>";
  }
  function discCount(i){return ELEMENTS.filter(function(e){return e.d.indexOf(i)>-1;}).length;}
  legendEl.innerHTML=
    '<button class="legend-btn" type="button" data-disc="-1" aria-pressed="true">'+marksHTML([0,1,2,3])+
    '<span class="lg-name">All elements</span><span class="lg-count">'+ELEMENTS.length+' tools</span></button>'+
    SERVICES.map(function(sv,i){
      return '<button class="legend-btn" type="button" data-disc="'+i+'" aria-pressed="false">'+marksHTML([i])+
        '<span class="lg-name">'+sv.t+'</span><span class="lg-count">'+discCount(i)+' elements</span></button>';
    }).join("");
  gridEl.innerHTML=ELEMENTS.map(function(e,i){
    var dx=Math.round(Math.sin(i*2.39)*46),dy=Math.round(Math.cos(i*1.71)*40),rot=(Math.sin(i*3.13)*7).toFixed(1);
    return '<div class="tile'+(e.wide?" wide":"")+'" role="listitem" data-i="'+i+'" '+
      'style="--dx:'+dx+'px;--dy:'+dy+'px;--rot:'+rot+'deg;--d:'+(i*45)+'ms" '+
      'aria-label="'+e.n+" — used in "+e.d.map(function(d){return SERVICES[d].t;}).join(", ")+'">'+
      '<div class="tile-top">'+marksHTML(e.d)+"</div>"+
      '<div class="sym" aria-hidden="true">'+e.s+"</div>"+
      '<div class="tname">'+e.n+"</div></div>";
  }).join("");
  var legendBtns=Array.prototype.slice.call(legendEl.children);
  var tiles=Array.prototype.slice.call(gridEl.children);
  var lockedDisc=-1,shownDisc=null;
  function readoutHTML(kicker,title,desc,note,proof){
    return '<div><h3 class="display">'+title+"</h3></div>"+
      '<p class="ro-desc">'+desc+(note?' <span class="ro-note">'+note+"</span>":"")+"</p>"+
      '<div class="ro-proof"><div><span class="proof-name">'+proof[0]+'</span></div>'+
      '<a class="pill on-dark" href="'+proof[2]+'" target="_blank" rel="noopener">'+proof[1]+"</a></div>";
  }
  function setReadout(html,animate){
    readoutEl.innerHTML='<div class="readout-in'+(animate?" swap":"")+'">'+html+"</div>";
  }
  function showDisc(i,animate){
    if(i===shownDisc&&!animate)return;
    shownDisc=i;
    tiles.forEach(function(tile,j){
      var member=i<0||ELEMENTS[j].d.indexOf(i)>-1;
      tile.classList.toggle("lit",i>=0&&member);
      tile.classList.toggle("dim",i>=0&&!member);
    });
    if(i<0){
      setReadout(readoutHTML("The full table","All elements",
        "Twenty-two tools across four disciplines — the same set that built a live store, a 3D browser world and a drone-dispatch prototype. Pick a discipline above to see which elements it runs on.",
        "",["GitHub","See the code ↗","https://github.com/jashwanth-partha"]),animate);
    }else{
      var sv=SERVICES[i];
      setReadout(readoutHTML("Discipline 0"+(i+1)+" / 04 · "+discCount(i)+" elements",sv.t,sv.p,sv.note||"",sv.proof),animate);
    }
  }
  function lockDisc(i){
    lockedDisc=i;
    legendBtns.forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.disc===i?"true":"false");});
    showDisc(i,true);
  }
  var finePointer=window.matchMedia("(pointer:fine)").matches;
  legendBtns.forEach(function(btn){
    var i=+btn.dataset.disc;
    btn.addEventListener("click",function(){lockDisc(i);});
    btn.addEventListener("focus",function(){if(lockedDisc!==i)lockDisc(i);});
    if(finePointer){
      btn.addEventListener("pointerenter",function(){if(lockedDisc!==i)lockDisc(i);});
    }
  });
  if(finePointer){
    tiles.forEach(function(tile,j){
      tile.addEventListener("pointerenter",function(){
        var e=ELEMENTS[j],names=e.d.map(function(d){return SERVICES[d].t;});
        shownDisc="tile"+j;
        setReadout(readoutHTML("Element "+(j<9?"0":"")+(j+1)+" / "+ELEMENTS.length,e.n,
          "Used in "+names.join(" and ")+"."+(e.n.indexOf("*")>-1?" Currently being explored.":""),
          "",lockedDisc<0?["GitHub","See the code ↗","https://github.com/jashwanth-partha"]:SERVICES[lockedDisc].proof),false);
      });
      tile.addEventListener("pointerleave",function(){showDisc(lockedDisc,false);});
    });
  }
  if(!reduced&&finePointer){
    tiles.forEach(function(tile){
      tile.addEventListener("pointermove",function(e){
        if(!gridEl.classList.contains("settled"))return;
        var r=tile.getBoundingClientRect();
        var nx=(e.clientX-r.left)/r.width,ny=(e.clientY-r.top)/r.height;
        tile.style.setProperty("--mx",(nx*100)+"%");
        tile.style.setProperty("--my",(ny*100)+"%");
        tile.style.transition="transform .18s ease-out,opacity .45s ease,background .45s ease,color .45s ease,border-color .45s ease";
        tile.style.transform="perspective(720px) rotateX("+((.5-ny)*10).toFixed(2)+"deg) rotateY("+((nx-.5)*12).toFixed(2)+"deg) translateY(-6px) translateZ(14px)";
      },{passive:true});
      tile.addEventListener("pointerleave",function(){
        tile.style.transition="";
        tile.style.transform="";
      });
    });
  }
  showDisc(-1,false);
  /* tiles assemble into the table as the section arrives */
  if(reduced){
    gridEl.classList.add("settled");
  }else{
    gridEl.classList.add("pre");
    var gridIO=new IntersectionObserver(function(es){
      es.forEach(function(en){
        if(en.isIntersecting){
          gridEl.classList.remove("pre");
          gridIO.disconnect();
          setTimeout(function(){gridEl.classList.add("settled");},ELEMENTS.length*45+1000);
        }
      });
    },{threshold:.08});
    gridIO.observe(gridEl);
  }

  /* ---------- case overlay ---------- */
  var overlay=document.getElementById("caseOverlay"),caseBody=document.getElementById("caseBody"),lastFocus=null;
  function openCase(idx){
    var p=PROJECTS[idx];
    lastFocus=document.activeElement;
    document.getElementById("caseBarLabel").textContent="Case study — "+p.name;
    var next=PROJECTS[(idx+1)%PROJECTS.length];
    caseBody.innerHTML=
      '<h2 class="display" id="caseTitle">'+p.name+'</h2>'+
      '<p class="case-line">'+p.line+'</p>'+
      '<div class="case-links">'+p.links.map(function(l){
        return '<a class="pill" href="'+l[1]+'" target="_blank" rel="noopener">'+l[0]+'</a>';
      }).join("")+'</div>'+
      (p.shot?'<figure class="case-shot"><img src="'+p.shot+'" alt="'+p.shotAlt+'"><figcaption class="micro">'+p.shotCaption+'</figcaption></figure>':"")+
      '<div class="case-sec"><h3 class="micro">Overview</h3><div><p>'+p.overview+'</p>'+
        '<p class="micro" style="color:#55554F">'+p.meta+'</p></div></div>'+
      '<div class="case-sec"><h3 class="micro">'+(p.builtNote?"What the prototype does":"What I built")+'</h3><div>'+
        (p.builtNote?'<p>'+p.builtNote+'</p>':"")+
        '<ul>'+p.built.map(function(b){return "<li>"+b+"</li>";}).join("")+'</ul></div></div>'+
      '<div class="case-sec"><h3 class="micro">Stack</h3><div><div class="tags">'+
        p.stack.map(function(s){return "<span>"+s+"</span>";}).join("")+'</div></div></div>'+
      '<div class="case-sec"><h3 class="micro">How it works</h3><div><p>'+p.how+'</p>'+
        (p.id==="qswarm"?droneMiniHTML():"")+'</div></div>'+
      '<div class="case-sec"><h3 class="micro">Challenges</h3><div><ul>'+p.challenges.map(function(c){return "<li>"+c+"</li>";}).join("")+'</ul></div></div>'+
      '<div class="case-sec"><h3 class="micro">What I learned</h3><div><ul>'+p.learnings.map(function(c){return "<li>"+c+"</li>";}).join("")+'</ul></div></div>'+
      (p.shot2?'<figure class="case-shot" style="margin-top:48px"><img src="'+p.shot2+'" alt="'+p.shot2Alt+'" loading="lazy"><figcaption class="micro">'+p.shot2Caption+'</figcaption></figure>':"")+
      (p.next?'<div class="case-sec"><h3 class="micro">What comes next</h3><div><p>'+p.next+'</p></div></div>':"")+
      '<button class="next-project" type="button" id="nextProject">'+
        '<span class="micro" style="color:#55554F;display:block;margin-bottom:10px">Next project</span>'+
        '<span class="np">'+next.name+' →</span></button>';
    overlay.classList.add("open");if(lenis)lenis.stop();
    overlay.scrollTop=0;
    document.body.style.overflow="hidden";
    document.getElementById("caseClose").focus();
    document.getElementById("nextProject").addEventListener("click",function(){openCase((idx+1)%PROJECTS.length);});
    if(p.id==="qswarm")initDroneMini();
  }
  function closeCase(){
    overlay.classList.remove("open");if(lenis)lenis.start();
    document.body.style.overflow="";
    if(lastFocus)lastFocus.focus();
  }
  document.getElementById("caseClose").addEventListener("click",closeCase);
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&overlay.classList.contains("open"))closeCase();
    if(overlay.classList.contains("open"))return;
    if(e.key==="ArrowRight"&&stageInView())stageGoTo(Math.min(PROJECTS.length-1,Math.round(lastStageF)+1));
    if(e.key==="ArrowLeft"&&stageInView())stageGoTo(Math.max(0,Math.round(lastStageF)-1));
  });
  function stageInView(){
    var r=stageSecEl.getBoundingClientRect();
    return r.top<window.innerHeight*.6&&r.bottom>window.innerHeight*.4;
  }

  /* drone mini playground */
  function droneMiniHTML(){
    var defs=[{d:8,b:90,r:.2},{d:4,b:40,r:.5},{d:6,b:75,r:.1}];
    return '<div class="drone-mini"><span class="micro">Try the logic — send a drone</span>'+
      '<p style="color:#C9C9C3;margin:12px 0 0">cost = distance×5 + (100 − battery)×0.2 + risk×50. Lowest cost wins. This is the classical baseline, not a quantum computation.</p>'+
      '<div class="drone-grid">'+defs.map(function(s,i){
        var n=i+1;
        return '<div class="drone-cell" id="dc'+n+'"><h4>D'+n+'<span class="tag">SENDS</span></h4>'+
          slider(n,"d","Distance",0,20,1,s.d)+slider(n,"b","Battery %",0,100,1,s.b)+slider(n,"r","Risk",0,1,.05,s.r)+
          '<p class="micro" style="margin:12px 0 0">Cost <span id="dcost'+n+'"></span></p></div>';
        function slider(n,k,label,min,max,step,val){
          return '<label for="ds'+n+k+'">'+label+'<output id="do'+n+k+'"></output></label>'+
            '<input type="range" id="ds'+n+k+'" data-n="'+(n-1)+'" data-k="'+k+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'">';
        }
      }).join("")+'</div>'+
      '<p class="drone-verdict" id="droneVerdict" aria-live="polite"></p></div>';
  }
  function initDroneMini(){
    var state=[{d:8,b:90,r:.2},{d:4,b:40,r:.5},{d:6,b:75,r:.1}];
    function fmt(n){return Math.round(n*10)/10;}
    function render(){
      var costs=state.map(function(s){return s.d*5+(100-s.b)*.2+s.r*50;});
      var w=0;costs.forEach(function(c,i){if(c<costs[w]-1e-9)w=i;});
      state.forEach(function(s,i){
        var n=i+1;
        document.getElementById("dc"+n).classList.toggle("winner",i===w);
        document.getElementById("dcost"+n).textContent=fmt(costs[i]);
        document.getElementById("do"+n+"d").textContent=s.d;
        document.getElementById("do"+n+"b").textContent=s.b+"%";
        document.getElementById("do"+n+"r").textContent=Number(s.r).toFixed(2);
      });
      document.getElementById("droneVerdict").textContent="Send D"+(w+1)+" — lowest cost at "+fmt(costs[w])+".";
    }
    overlay.querySelectorAll(".drone-cell input[type=range]").forEach(function(inp){
      inp.addEventListener("input",function(){
        state[+inp.dataset.n][inp.dataset.k]=parseFloat(inp.value);render();
      });
    });
    render();
  }

  /* ---------- scroll-driven motion (smoothed / lerped) ---------- */
  function clamp01(v){return Math.max(0,Math.min(1,v));}
  function sectionProgress(el){
    var r=el.getBoundingClientRect(),total=el.offsetHeight-window.innerHeight;
    if(total<=0)return clamp01((window.innerHeight-r.top)/(window.innerHeight+r.height));
    return clamp01(-r.top/total);
  }
  function enterProgress(el){
    var r=el.getBoundingClientRect();
    return clamp01((window.innerHeight-r.top)/(window.innerHeight*.92));
  }
  var ghostWrap=document.getElementById("ghostWrap"),
      manifesto=document.getElementById("manifesto"),
      featuredPanel=document.getElementById("featuredPanel"),
      featured=document.querySelector(".featured"),
      ribbonSec=document.getElementById("ribbonSec"),
      ringSec=document.getElementById("ringSec"),
      heroTitle=document.querySelector(".hero-title3d"),
      heroLetters=Array.prototype.slice.call(document.querySelectorAll(".hero-letter")),
      heroRings=document.querySelector(".hero-rings"),
      heroCubes=document.querySelector(".hero-cubes"),
      aboutImg=document.querySelector(".about-img"),
      aboutHeadings=Array.prototype.slice.call(document.querySelectorAll(".about-grid h2")),
      marqueeEl=document.querySelector(".marquee"),
      footTitle=document.querySelector("footer.site h2"),
      aboutGrid=document.querySelector(".about-grid"),
      footIn=document.querySelector(".foot-in"),
      aboutSec=document.getElementById("about"),
      footSec=document.getElementById("contact");

  /* services motion state: scroll-linked 3D plus a lerped pointer tilt per item */
  var servicesSec=document.getElementById("services");
  var svcMotion=[];
  function addSvcMotion(selector,type,maxRx,maxRy,maxLift){
    document.querySelectorAll(selector).forEach(function(el,i){
      svcMotion.push({el:el,type:type,i:i,img:el.querySelector("img"),
        maxRx:maxRx,maxRy:maxRy,maxLift:maxLift,
        rx:0,ry:0,lift:0,trx:0,tryY:0,tlift:0});
    });
  }
  addSvcMotion(".svc-row","row",3,2.4,0);
  addSvcMotion(".proof-card","proof",4,5,-7);
  addSvcMotion(".svc-steps>div","step",3.5,4,-5);
  if(!reduced&&finePointer){
    svcMotion.forEach(function(m){
      m.el.addEventListener("pointermove",function(e){
        var r=m.el.getBoundingClientRect();
        var nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;
        m.tryY=nx*2*m.maxRy;
        m.trx=-ny*2*m.maxRx;
        m.tlift=m.maxLift;
        requestTick();
      },{passive:true});
      m.el.addEventListener("pointerleave",function(){
        m.trx=0;m.tryY=0;m.tlift=0;
        requestTick();
      });
    });
  }

  /* pointer parallax targets (desktop, fine pointer only) */
  var px=0,py=0,pxT=0,pyT=0,heroMouseX=-9999,heroMouseY=-9999;
  if(!reduced&&window.matchMedia("(pointer:fine)").matches){
    document.querySelector(".hero").addEventListener("pointermove",function(e){
      pxT=(e.clientX/window.innerWidth-.5)*2;
      pyT=(e.clientY/window.innerHeight-.5)*2;
      heroMouseX=e.clientX;heroMouseY=e.clientY;
    },{passive:true});
    document.querySelector(".hero").addEventListener("pointerleave",function(){pxT=0;pyT=0;heroMouseX=-9999;heroMouseY=-9999;requestTick();});
    /* magnetic CTA pills */
    document.querySelectorAll(".pill.magnetic,.foot-pills .pill,.svc-cta .pill").forEach(function(el){
      el.addEventListener("pointermove",function(e){
        var r=el.getBoundingClientRect();
        var dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
        el.style.transition="transform .18s ease-out,background .25s,color .25s";
        el.style.transform="translate("+(dx*.22).toFixed(1)+"px,"+(dy*.32).toFixed(1)+"px)";
      },{passive:true});
      el.addEventListener("pointerleave",function(){
        el.style.transition="transform .55s cubic-bezier(.22,1,.36,1),background .25s,color .25s";
        el.style.transform="";
      });
    });
    /* About photo tilt + glare, headings counter-parallax */
    if(aboutImg){
      aboutImg.addEventListener("pointermove",function(e){
        var r=aboutImg.getBoundingClientRect();
        var nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;
        aboutImg.style.transition="transform .18s ease-out,filter .3s";
        aboutImg.style.transform="perspective(900px) rotateX("+(-ny*9).toFixed(2)+"deg) rotateY("+(nx*11).toFixed(2)+"deg) translateZ(16px) scale(1.015)";
        aboutImg.style.filter="grayscale(1) contrast(1.08) brightness("+(1.04-Math.abs(nx)*.08)+")";
        aboutHeadings.forEach(function(h,i){
          h.style.transition="transform .35s cubic-bezier(.22,1,.36,1)";
          h.style.transform="translate3d("+(nx*(i===0?-16:16))+"px,"+(ny*8)+"px,0)";
        });
      },{passive:true});
      aboutImg.addEventListener("pointerleave",function(){
        aboutImg.style.transition="transform .7s cubic-bezier(.22,1,.36,1),filter .4s";
        aboutImg.style.transform="";aboutImg.style.filter="";
        aboutHeadings.forEach(function(h){h.style.transform="";});
      });
    }
  }

  var cur=null,lastTime=0,running=false,scrollVel=0,lastScrollY=window.scrollY;
  function targets(){
    var vh=window.innerHeight,sy=window.scrollY;
    var mr=manifesto.getBoundingClientRect();
    var fr=featured.getBoundingClientRect();
    var sr=servicesSec.getBoundingClientRect();
    return {
      hero:clamp01(sy/vh),
      ghost:clamp01((vh-mr.top)/(vh+mr.height)),
      featured:clamp01((vh-fr.top)/(vh*.85)),
      ribbon:sectionProgress(ribbonSec),
      ring:sectionProgress(ringSec),
      about:enterProgress(aboutSec),
      stage:sectionProgress(stageSecEl),
      svc:clamp01((vh-sr.top)/(vh+sr.height)),
      foot:enterProgress(footSec)
    };
  }
  /* each services item tilts in 3D as it travels through the viewport, settling
     flat at centre; the pointer tilt (m.rx/m.ry/m.lift) rides on top of that */
  function renderServices(vh){
    var sr=servicesSec.getBoundingClientRect();
    if(sr.bottom<-120||sr.top>vh+120)return;
    var rects=svcMotion.map(function(m){return m.el.getBoundingClientRect();});
    svcMotion.forEach(function(m,idx){
      var r=rects[idx];
      var d=(r.top+r.height/2-vh/2)/vh;
      d=Math.max(-.85,Math.min(.85,d));
      var srx,sry=0,ty,sc;
      if(m.type==="row"){
        srx=d*4.5;ty=d*12;sc=1-Math.min(Math.abs(d),.7)*.01;
      }else if(m.type==="proof"){
        srx=d*5;sry=(m.i===0?-1:1)*d*2.6;ty=d*16;sc=1-Math.min(Math.abs(d),.7)*.014;
      }else{
        srx=d*5;sry=(m.i-1)*d*3;ty=d*14;sc=1;
      }
      m.el.style.transform="perspective(1050px) rotateX("+(srx+m.rx).toFixed(3)+"deg) rotateY("+(sry+m.ry).toFixed(3)+"deg) translateY("+(ty+m.lift).toFixed(2)+"px) scale("+sc.toFixed(4)+")";
      if(m.img){
        var id=Math.max(-.7,Math.min(.7,d));
        m.img.style.transform="translateY("+(-id*6).toFixed(2)+"px) scale("+(1.04+Math.abs(m.lift)*.002).toFixed(4)+")";
      }
    });
  }
  var progressEl=document.getElementById("scrollProgress"),
      ribbonCountEl=document.getElementById("ribbonCount"),lastRibbonIdx=-1;
  function render(t){
    var vh=window.innerHeight,viewW=window.innerWidth;
    var docH=document.documentElement.scrollHeight-vh;
    progressEl.style.transform="scaleX("+(docH>0?clamp01(window.scrollY/docH):0)+")";
    /* hero: extruded name tilts in 3D, letters lift near cursor, layers parallax */
    var hp=t.hero;
    if(heroTitle){
      heroTitle.style.transform="perspective(1200px) rotateX("+(-py*4.5-hp*7).toFixed(3)+"deg) rotateY("+(px*5.5).toFixed(3)+"deg) translate3d("+(px*-8)+"px,"+(hp*vh*-.1)+"px,0) scale("+(1-hp*.035)+")";
      heroTitle.style.opacity=String(1-hp*.55);
    }
    heroLetters.forEach(function(letter){
      var r=letter.getBoundingClientRect();
      var dx=heroMouseX-(r.left+r.width/2),dy=heroMouseY-(r.top+r.height/2);
      var dist=Math.sqrt(dx*dx+dy*dy);
      var lift=Math.max(0,1-dist/240);
      letter.style.transform=lift>0.01
        ? "translateY("+(-lift*20).toFixed(2)+"px) rotateX("+(lift*-14).toFixed(2)+"deg) rotateY("+(Math.max(-1,Math.min(1,dx/120))*lift*10).toFixed(2)+"deg) scale("+(1+lift*.045)+")"
        : "";
    });
    if(heroRings)heroRings.style.transform="translate(calc(-50% + "+(px*20)+"px), calc(-50% + "+(py*14+hp*40)+"px)) rotate("+(hp*18)+"deg) scale("+(1+hp*.08)+")";
    if(heroCubes)heroCubes.style.transform="translate3d("+(px*-26)+"px,"+(py*-18+hp*60)+"px,0)";

    /* manifesto ghost slide + scroll-velocity warp */
    var warp=Math.max(-1,Math.min(1,scrollVel/1400));
    ghostWrap.style.transform="translateX("+((1-t.ghost)*3)+"vw) skewX("+(-warp*3.2).toFixed(3)+"deg)";
    if(marqueeEl)marqueeEl.style.transform="skewX("+(-warp*2.4).toFixed(3)+"deg) scaleY("+(1+Math.abs(warp)*.06)+")";

    /* featured panel slides over, softened */
    featuredPanel.style.transform="translateY("+((1-t.featured)*90)+"px) scale("+(0.985+t.featured*.015)+")";
    featuredPanel.style.opacity=String(.25+t.featured*.75);

    /* soft section transitions: content settles in as each section arrives */
    aboutGrid.style.transform="translateY("+((1-t.about)*46)+"px)";
    aboutGrid.style.opacity=String(.3+t.about*.7);
    renderStage(t.stage);
    footIn.style.transform="translateY("+((1-t.foot)*44)+"px)";
    footIn.style.opacity=String(.3+t.foot*.7);
    if(footTitle)footTitle.style.transform="perspective(1100px) rotateX("+((1-t.foot)*38).toFixed(2)+"deg) translateY("+((1-t.foot)*30)+"px)";
    renderServices(vh);

    /* curved ribbon travel + warp */
    var rp=t.ribbon;
    var trackW=ribbonTrack.scrollWidth;
    var maxX=Math.max(0,trackW-viewW+40);
    var tx=-rp*maxX;
    ribbonTrack.style.transform="translateX("+tx+"px)";
    var rIdx=Math.round(rp*(RIBBON.length-1));
    if(rIdx!==lastRibbonIdx){lastRibbonIdx=rIdx;ribbonCountEl.textContent="0"+(rIdx+1)+" / 0"+RIBBON.length;}
    var cards=ribbonTrack.children;
    for(var i=0;i<cards.length;i++){
      var cw=cards[i].offsetWidth;
      var centre=(cards[i].offsetLeft+tx+cw/2-viewW/2)/(viewW/2);
      var rotY=Math.max(-22,Math.min(22,centre*-20));
      var dip=Math.abs(centre)*16;
      cards[i].style.transform="rotateY("+rotY+"deg) rotateX("+(Math.abs(centre)*3)+"deg) translateY("+dip+"px) translateZ("+(-Math.abs(centre)*70)+"px)";
    }

    /* works ring rotate + collapse */
    var gp=t.ring;
    var radius=Math.max(90,Math.min(viewW*.5-120,vh*.34,430));
    var collapse=clamp01((gp-.8)/.2)*.45;
    var rNow=radius*(1-collapse*.45);
    var base=gp*300;
    ringCards.forEach(function(card,i){
      var ang=(base+i*60)*Math.PI/180;
      var x=Math.cos(ang)*rNow, y=Math.sin(ang)*rNow*.82;
      var depth=Math.sin(ang);
      card.style.transform="translate("+x+"px,"+y+"px) rotateY("+(Math.cos(ang)*-24)+"deg) rotate("+(depth*7)+"deg) scale("+((1-collapse*.12)*(1+depth*.07))+")";
      card.style.opacity=String(1-collapse*.2);
      /* front of the ring passes in front of the title, back passes behind it */
      card.style.zIndex=String(depth>0?41+Math.round(depth*4):10+Math.round(depth*5));
    });
  }
  function frame(now){
    var dt=Math.min(50,now-(lastTime||now));lastTime=now;
    var t=targets();
    if(!cur)cur=t;
    /* frame-rate independent lerp = inertia on every scroll-driven layer */
    var k=1-Math.pow(0.0018,dt/1000);
    var settled=true;
    for(var key in t){
      cur[key]+=(t[key]-cur[key])*k;
      if(Math.abs(t[key]-cur[key])>0.0004)settled=false;
    }
    px+=(pxT-px)*k;py+=(pyT-py)*k;
    var syNow=window.scrollY;
    scrollVel+=(((syNow-lastScrollY)/Math.max(dt,1)*1000)-scrollVel)*Math.min(1,dt/90);
    lastScrollY=syNow;
    if(Math.abs(scrollVel)>18)settled=false;
    if(Math.abs(pxT-px)>0.001||Math.abs(pyT-py)>0.001)settled=false;
    svcMotion.forEach(function(m){
      m.rx+=(m.trx-m.rx)*k;
      m.ry+=(m.tryY-m.ry)*k;
      m.lift+=(m.tlift-m.lift)*k;
      if(Math.abs(m.trx-m.rx)>.01||Math.abs(m.tryY-m.ry)>.01||Math.abs(m.tlift-m.lift)>.05)settled=false;
    });
    render(cur);
    if(!settled){requestAnimationFrame(frame);}
    else{cur=t;render(cur);running=false;lastTime=0;}
  }
  function requestTick(){
    if(reduced||running)return;
    running=true;requestAnimationFrame(frame);
  }
  if(!reduced){
    window.addEventListener("scroll",requestTick,{passive:true});
    window.addEventListener("resize",requestTick);
    document.querySelector(".hero").addEventListener("pointermove",requestTick,{passive:true});
    requestTick();
  }

}
