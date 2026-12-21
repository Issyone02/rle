"use strict";
/* ---- Content: edit these lists to update the site. Leave photo/src/video empty until files are hosted. ---- */
const IMG={h1:"assets/h1.webp",h2:"assets/h2.webp",h3:"assets/h3.webp",h4:"assets/h4.webp",h5:"assets/h5.webp",g3:"assets/g3.webp",g5:"assets/g5.webp",g6:"assets/g6.webp",g7:"assets/g7.webp",g8:"assets/g8.webp",g9:"assets/g9.webp",crew:"assets/crew.webp",ceo:"assets/ceo.webp"}; /* picture files live in the assets folder */
const SERVICES=[["Residential solar","Power your home with clean, reliable and affordable solar energy. Our systems cut electricity bills, remove your dependence on generators and give uninterrupted power through high-efficiency panels and smart battery storage."],["Commercial and industrial solar","We design large solar systems for businesses, factories, estates, schools and corporate sites. They cut running costs, improve reliability and help you meet sustainability goals."],["Repairs, upgrades and maintenance","Keep your investment performing at its best. We offer maintenance, troubleshooting, battery upgrades, panel cleaning, inverter replacement and system optimisation to extend lifespan and output."],["EV charging","Power the future of transport with renewable-powered charging stations. We install home, commercial and public charging points designed for convenience, compatibility and clean mobility."]];
const FEATURES=[["Solar for every setting","Solar PV, hybrid solar-diesel and grid-connected systems, with rooftop or ground-mounted panels, efficient inverters and battery storage."],["Reliable performance","Real-time monitoring and proactive maintenance keep your system producing. We use quality inverters, MPPT technology and batteries from globally recognised brands."],["Off-grid and weak-grid power","Off-grid systems and hybrid mini-grids combine solar panels, batteries and optional backup generators for places with unstable grid power."],["Flexible payment","Power Purchase Agreements and Power Lease services let you use solar without paying a large amount upfront. You pay for the energy you use, or a rental fee."],["Expert consultancy","Our technical consultants help you choose the right system size and use less energy, so you get the best efficiency from your investment."],["Good for communities","Our systems reduce reliance on diesel generators, lower CO₂ emissions and create local jobs in installation, maintenance and operations."]];
const FAQ=[["What types of solar systems does RLE offer?","We specialise in solar PV systems, hybrid solar-diesel systems and grid-connected solar. We supply custom-designed rooftop and ground-mounted panels, high-efficiency inverters and battery storage for homes, businesses and industry, and manage the whole project from design and installation to monitoring and maintenance."],["How does RLE keep its systems reliable?","We use real-time performance monitoring and proactive maintenance to protect energy output and system life. Installations use quality inverters, MPPT technology and batteries from globally recognised brands, and our consultants help you size your system correctly."],["Can RLE power off-grid or weak-grid locations?","Yes. We design off-grid solar systems and hybrid mini-grids that combine solar panels, battery storage and optional backup generators. They provide dependable power for lighting, appliances and essential services in peri-urban and rural areas."],["What payment options are available?","RLE offers flexible Power Purchase Agreements (PPA) and Power Lease services, so you can use solar energy without a large upfront investment. You pay only for the energy you use, or a rental fee."],["How does RLE help the environment and local economy?","Our solar systems reduce reliance on diesel generators and lower CO₂ emissions. Our projects also create local jobs in installation, maintenance and operations, supporting economic growth in communities across Nigeria."]];
const TEAM=[["Mr Seun Oluwalade","Chief Executive Officer (CEO)","Mr Seun Oluwalade leads Renewable Lifestyle Engineering. He believes that access to clean, reliable energy is the foundation of sustainable development.\nHis focus is on making a lasting difference by empowering communities and advancing Nigeria’s renewable energy future.",IMG.ceo],["Team member name","Head of Engineering","Placeholder profile. Add a short biography and photo.\nThis role leads system design and technical review on every project.",""],["Team member name","Project Manager","Placeholder profile. Add a short biography and photo.\nThis role plans each project and keeps it on schedule and within budget.",""],["Team member name","Lead Installation Technician","Placeholder profile. Add a short biography and photo.\nThis role leads the crews who install our systems safely on site.",""],["Team member name","Customer Care Lead","Placeholder profile. Add a short biography and photo.\nThis role is the first point of contact for clients and ongoing support.",""],["Team member name","Maintenance Engineer","Placeholder profile. Add a short biography and photo.\nThis role keeps installed systems performing through checks and repairs.",""]];
const PROJECTS=[{t:"Home solar and battery system",loc:"Lekki, Lagos",start:"3 March 2026",end:"28 March 2026",d:"Sample entry: replace with the real project. Describe the system size, the equipment used, the problem the client had and the results, such as fewer generator hours and lower bills.",v:"",img:"h2"},{t:"School solar installation",loc:"Ajah, Lagos",start:"10 June 2026",end:"4 July 2026",d:"Sample entry: replace with the real project. Describe the system size, the equipment used, the problem the client had and the results, such as fewer generator hours and lower bills.",v:"",img:"g5"},{t:"Business hybrid power system",loc:"Abuja",start:"1 August 2026",end:"29 August 2026",d:"Sample entry: replace with the real project. Describe the system size, the equipment used, the problem the client had and the results, such as fewer generator hours and lower bills.",v:"",img:"h1"}];
const GALLERY=[["Residential","Family reviewing a rooftop system",IMG.h5],["Residential","Panels on a tiled roof",IMG.h2],["Residential","Solar glazing on a modern home",IMG.g3],["Commercial","Large ground-mounted solar farm",IMG.h1],["Commercial","Engineers surveying a commercial roof",IMG.g5],["Commercial","Crew installing a rooftop array",IMG.g6],["Maintenance","Cleaning solar panels",IMG.g7],["Maintenance","Technician servicing a roof system",IMG.g8],["Maintenance","Inspecting installed panels",IMG.g9],["Installation","Team lifting a panel into place",IMG.h3],["Installation","Field engineer at a solar and wind site",IMG.h4],["Installation","Installation crew on a rooftop",IMG.crew]].map((g,i)=>({c:g[0],t:g[1],src:g[2],i}));
const HERO=[{src:IMG.h1,a:"#0f4a39",b:"#06201b",cap:"Solar farms and large-scale power"},{src:IMG.h2,a:"#1b3a5c",b:"#0b3a30",cap:"Rooftop solar for homes"},{src:IMG.h3,a:"#5a4308",b:"#0f4a39",cap:"Skilled, safety-trained installation crews"},{src:IMG.h4,a:"#0b3a30",b:"#3aa6a0",cap:"Engineers who keep every system performing"},{src:IMG.h5,a:"#0f4a39",b:"#1a8a5f",cap:"Clean, reliable energy for families"}]; /* background slider: src is a picture, cap is the caption */
/* ---- Helpers (user text is only ever inserted with textContent) ---- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a))n==="class"?e.className=v:n.startsWith("on")?e.addEventListener(n.slice(2),v):e.setAttribute(n,v);k.flat().forEach(x=>e.append(x));return e};
const hue=i=>[["#0f4a39","#1a8a5f"],["#1b3a5c","#2fd48a"],["#4a3a0a","#ffb627"],["#0b3a30","#3aa6a0"]][i%4];
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const dg=$("#dg"),db=$("#db");
let sw,step=null;const openDlg=n=>{db.style.opacity=1;db.replaceChildren(n);document.body.classList.add("dlg");dg.showModal()};
const swapDlg=n=>{if(!dg.open||calm){openDlg(n);return}db.style.opacity=0;clearTimeout(sw);sw=setTimeout(()=>{db.replaceChildren(n);db.style.opacity=1},280)};
dg.addEventListener("keydown",e=>{if(step&&e.key==="ArrowRight")step(1);if(step&&e.key==="ArrowLeft")step(-1)});
$("#dx").onclick=()=>dg.close();dg.addEventListener("click",e=>{if(e.target===dg)dg.close()});dg.addEventListener("close",()=>{step=null;db.style.opacity=1;document.body.classList.remove("dlg");$$("video",db).forEach(v=>v.pause())});
const ICON={home:`<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>`,building:`<path d="M5 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17"/><path d="M15 9h3a1 1 0 0 1 1 1v11"/><path d="M3 21h18"/><path d="M9 7h2M9 11h2M9 15h2"/>`,factory:`<path d="M3 21V12l6 4v-4l6 4V5h4a2 2 0 0 1 2 2v14z"/><path d="M8 21v-3M12 21v-3M16 21v-3"/>`,community:`<path d="M2 21v-8l5-4 5 4v8"/><path d="M12 21V11l5-4 5 4v10"/><path d="M1 21h22"/>`,globe:`<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>`,ev:`<rect x="5" y="3" width="10" height="18" rx="2"/><path d="M11 8l-2.5 4h3L10 16"/><path d="M15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9"/>`,wrench:`<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>`,card:`<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/>`,panel:`<path d="M4 9h16l2 10H2z"/><path d="M8 9l-1 10M12 9v10M16 9l1 10M3 14h18"/><path d="M12 2v2M5 4l1.4 1.4M19 4l-1.4 1.4"/>`,inverter:`<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M6.5 12c1.2-3 2.5-3 3.7 0s2.5 3 3.7 0 2-2 3.6 0"/>`,battery:`<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2"/><path d="M11 9l-2 3h3l-1 3"/>`,chart:`<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>`,sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`,play:`<path d="M8 5v14l11-7z"/>`,left:`<path d="M15 6l-6 6 6 6"/>`,right:`<path d="M9 6l6 6-6 6"/>`,up:`<path d="M12 19V5M5 12l7-7 7 7"/>`,down:`<path d="M6 9l6 6 6-6"/>`,contrast:`<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>`,facebook:`<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>`,instagram:`<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>`,x:`<path fill="currentColor" stroke="none" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>`};
const icon=(n,c="")=>{const s=document.createElement("span");s.className="ic "+c;s.setAttribute("aria-hidden","true");s.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</svg>`;return s};
const later=f=>document.readyState==="complete"?f():addEventListener("load",f,{once:true});
const thumb=(o,icon)=>{const[a,b]=hue(o.i||0);const t=h("button",{class:"thumb",type:"button","aria-label":"View "+o.t,style:`--c1:${a};--c2:${b}`});o.src?t.append(h("img",{src:o.src,alt:o.t,loading:"lazy"})):t.append(icon);if(o.c)t.append(h("small",{},o.c));return t};
/* ---- Services, features, questions and pictures ---- */
$("#svc").append(...SERVICES.map(s=>h("div",{class:"card"},h("h3",{},s[0]),h("p",{},s[1]))));
$("#why").append(...FEATURES.map(s=>h("div",{class:"card"},h("h3",{},s[0]),h("p",{},s[1]))));
$("#faq").append(...FAQ.map(q=>h("details",{},h("summary",{},q[0]),h("p",{},q[1]))));
const MAP=[["Home","home","Our services, how going solar works and answers to common questions.",[["Our services","svc"],["How going solar works","how"],["Why choose RLE","why"],["Our installation crews","crew"],["Questions answered","faq"]]],["About and team","about","Who we are, what we stand for and the people behind RLE.",[["Message from our CEO","ceoimg"],["Our team","team"]]],["Services","services","Domestic, commercial, industrial and community solar, the equipment we install and installation pictures.",[["Services for every customer","svcs"],["Reliable, strong and affordable","pil"],["Equipment we install","prod"],["Installation pictures","sl-home"]]],["Projects","projects","Project videos with locations, start dates and completion dates.",[["All projects","prj"]]],["Gallery","gallery","Photos of our work, sorted by category.",[["Browse the gallery","gal"]]],["Newsletter","newsletter","Read our customer newsletter issues and join the mailing list.",[["Latest issues","news"],["Join the newsletter","nf2"]]],["Contact","contact","How to reach RLE and send us a message.",[["Send a message","cf"]]],["Terms and conditions","terms","The rules for using this website.",[]],["Privacy policy","privacy","How we handle your personal information.",[]]];
$("#map").append(...MAP.map(p=>h("div",{class:"card"},h("h3",{},h("a",{href:"#"+p[1]},p[0])),h("p",{},p[2]),p[3].length?h("ul",{class:"sm"},...p[3].map(s=>h("li",{},h("a",{href:"#"+p[1],"data-v":p[1],"data-sec":s[1]},s[0])))):"")));
$("#crew").src=IMG.crew;$("#ceoimg").src=IMG.ceo;
$$("[data-p]").forEach(e=>e.style.setProperty("--p",`url('${IMG[e.dataset.p]}')`));
/* ---- Team ---- */
const avatar=m=>h("div",{class:"av"},m[3]?h("img",{src:m[3],alt:m[0],loading:"lazy"}):(m[0].startsWith("Team")?"?":m[0].replace(/^Mr |^Mrs |^Dr /,"").split(" ").map(w=>w[0]).slice(0,2).join("")));
const renderTeam=()=>$("#team").replaceChildren(...TEAM.map(m=>h("button",{class:"card tv",type:"button",onclick:()=>openDlg(h("div",{class:"bio"},avatar(m),h("div",{},h("h2",{},m[0]),h("p",{},h("b",{},m[1])),...m[2].split("\n").map(t=>h("p",{},t)))))},avatar(m),h("h3",{},m[0]),h("p",{},m[1]),h("p",{class:"more"},"View profile"))));renderTeam();
const setTeam=on=>{$("#tf").classList.toggle("open",on);$("#tt").setAttribute("aria-expanded",String(on));$("#ttl").textContent=on?"Hide our team":"View our team"};
$("#tt").onclick=()=>setTeam($("#tt").getAttribute("aria-expanded")!=="true");
/* ---- Projects: previous and next fade from one video to the next ---- */
const pic=p=>p.src||IMG[p.img]||"";
const meta=p=>h("dl",{class:"meta"},h("dt",{},"Location"),h("dd",{},p.loc),h("dt",{},"Started"),h("dd",{},p.start),h("dt",{},"Completed"),h("dd",{},p.end));
const pbtn=(l,f)=>h("button",{class:"btn g",type:"button",onclick:f},l);
const showP=i=>{const p=PROJECTS[i],n=PROJECTS.length;step=d=>showP((i+d+n)%n);
let m;if(p.v)m=h("video",{controls:"",preload:"none",playsinline:"",src:p.v,poster:pic(p),"aria-label":p.t});else{m=thumb({t:p.t,src:pic(p),c:"Video coming soon",i},icon("play"));m.style.cursor="default"}
swapDlg(h("div",{},m,h("h2",{style:"margin-top:14px"},p.t),meta(p),h("p",{},p.d.replace(/^Sample entry: /,"")),h("div",{class:"btns"},pbtn("Previous project",()=>step(-1)),pbtn("Next project",()=>step(1)))))};
const renderProjects=()=>$("#prj").replaceChildren(...PROJECTS.map((p,i)=>{const th=thumb({t:p.t,src:pic(p),c:p.v?"Watch video":"Video coming soon",i},icon("play"));th.onclick=()=>showP(i);
return h("article",{class:"card"},th,h("h3",{style:"margin-top:14px"},p.t),meta(p),h("p",{},p.d.replace(/^Sample entry: /,"")),/^Sample/.test(p.d)?h("span",{class:"tag"},"Sample entry"):"")}));renderProjects();
/* ---- Gallery: filters, and pictures fade from one to the next ---- */
let cats,cur="All";
const showG=(L,k)=>{const g=L[k],n=L.length;step=d=>showG(L,(k+d+n)%n);const im=thumb({t:g.t,src:g.src,i:g.i},icon("sun"));im.style.cursor="default";
swapDlg(h("div",{},im,h("h3",{style:"margin-top:12px"},g.t+" ("+g.c+")"),h("div",{class:"btns"},pbtn("Previous",()=>step(-1)),pbtn("Next",()=>step(1)))))};
const drawG=()=>{const L=GALLERY.filter(g=>cur==="All"||g.c===cur);$("#gal").replaceChildren(...L.map((g,k)=>{const t=thumb(g,icon("sun"));t.onclick=()=>showG(L,k);return t}));window.rvAgain&&rvAgain()};
const renderGallery=()=>{cats=["All",...new Set(GALLERY.map(g=>g.c))];cur="All";$("#chips").replaceChildren(...cats.map(c=>h("button",{class:"chip",type:"button","aria-pressed":String(c===cur),onclick:e=>{cur=c;$$(".chip").forEach(x=>x.setAttribute("aria-pressed","false"));e.currentTarget.setAttribute("aria-pressed","true");drawG()}},c)));drawG()};renderGallery();
/* ---- Content added in the admin panel (used only when config.js is filled in) ---- */
const CFG=window.RLE_CONFIG||{},safe=u=>/^https:\/\//.test(u||"")?u:"";
const fmt=d=>d?new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}):"";
if(CFG.supabaseUrl&&CFG.supabaseKey){const get=t=>fetch(`${CFG.supabaseUrl}/rest/v1/${t}?select=*&order=${t==="team"?"is_leader.desc,sort.asc,created_at.asc":t==="newsletters"?"issue_date.desc,created_at.desc":"sort.asc,created_at.desc"}`,{headers:{apikey:CFG.supabaseKey,Authorization:"Bearer "+CFG.supabaseKey}}).then(r=>r.ok?r.json():[]).catch(()=>[]);
Promise.all([get("projects"),get("gallery"),get("team"),get("newsletters")]).then(([p,g,t,nw])=>{
if(p.length){PROJECTS.splice(0,PROJECTS.length,...p.map(r=>({t:r.title,loc:r.location,start:fmt(r.start_date),end:fmt(r.end_date),d:r.description||"",v:safe(r.video_url),src:safe(r.image_url)})));renderProjects()}
if(g.length){GALLERY.splice(0,GALLERY.length,...g.map((r,i)=>({c:r.category,t:r.title,src:safe(r.image_url),i})));renderGallery()}
if(t.length){TEAM.splice(0,TEAM.length,...t.map(r=>[r.name,r.role,r.bio||"",safe(r.photo_url)]));renderTeam()}
if(nw.length){NEWS.splice(0,NEWS.length,...nw.map(r=>({t:r.title,date:fmt(r.issue_date),s:r.summary,body:r.body,src:safe(r.cover_url)})));renderNews()}})}
/* ---- Services page: edit these lists to change the cards. n = Reliable, Strong, Affordable ---- */
const SVC=[
{ic:"home",t:"Domestic solar",s:"Clean, quiet power for your home.",best:"Houses, flats and small estates",list:["A site visit and a system sized to your daily energy use","Rooftop or ground-mounted panels","Hybrid inverter with battery backup","Installation by certified crews","Monitoring and after-sales support"],n:["Smart battery storage keeps essentials running during outages","Quality parts, secure mounting and safe wiring built to last","Lower electricity bills and far less money spent on generator fuel"]},
{ic:"building",t:"Commercial solar",s:"Lower running costs for offices, shops and schools.",best:"Offices, shops, schools, clinics and estates",list:["An energy audit of your daily load","Roof or ground systems sized for business hours","Hybrid options so work never stops","Phased installation to limit disruption","Monitoring reports for your finance team"],n:["Systems stay online through grid cuts, so staff and customers are not left in the dark","Commercial-grade equipment and professional installation for heavy daily use","Lower monthly energy spend, with payment plans that avoid a large upfront cost"]},
{ic:"factory",t:"Industrial solar",s:"Large-scale power for factories and plants.",best:"Factories, warehouses, processing plants and large sites",list:["A detailed load study and engineering design","Large rooftop and ground-mounted arrays","Hybrid solar-diesel systems to cut fuel use","Grid-connected and off-grid options","Maintenance plans for long-term output"],n:["Hybrid design keeps production running when the grid fails","Engineered mounting and protection built for heavy, continuous operation","Less diesel and lower energy costs at scale, so savings build up every month"]},
{ic:"community",t:"Off-grid and communities",s:"Dependable power where the grid is weak or missing.",best:"Peri-urban and rural homes, clinics, schools and villages",list:["Off-grid solar systems","Hybrid mini-grids with battery storage","Optional backup generator","Power for lighting, appliances and essential services","Remote monitoring"],n:["Battery storage and optional backup keep power steady day and night","Simple, robust systems chosen to cope with remote sites","Lower running costs than fuel-only power, and fewer trips for fuel"]},
{ic:"globe",t:"Clean energy for the planet",s:"Cleaner air, lower emissions and local jobs.",best:"Every community we work in",list:["Less reliance on diesel generators","Lower CO₂ emissions","Local jobs in installation, maintenance and operations","Support for Nigeria’s renewable energy future","Systems built to last, so less waste"],n:["Solar is a dependable source of energy that does not run out","Quality parts and regular care keep systems working for years","Lower energy costs leave more money for families and businesses"]},
{ic:"ev",t:"EV charging",s:"Charge vehicles with renewable power.",best:"Homes, businesses, estates and public sites",list:["Home charging points","Commercial and fleet chargers","Public charging stations","Solar-powered charging where possible","Compatibility checks before installation"],n:["Safe, tested installation protects your vehicle and your property","Equipment chosen for daily use outdoors","Charging from your own solar cuts the cost of every trip"]},
{ic:"wrench",t:"Repairs and maintenance",s:"Keep your system performing for years.",best:"Any solar system, including ones installed by others",list:["Troubleshooting and fault repair","Battery upgrades and replacement","Panel cleaning","Inverter replacement","Performance checks and optimisation"],n:["Regular checks catch problems before they cause outages","Worn parts are replaced with quality equipment","Maintenance costs less than replacing a neglected system"]},
{ic:"card",t:"Flexible payment",s:"Use solar without a large upfront payment.",best:"Homes and businesses that prefer to spread the cost",list:["Power Purchase Agreement (PPA): pay only for the energy you use","Power Lease: pay a rental fee","Outright purchase","Right-sized systems, so you do not pay for unused capacity","A clear written quote before any work starts"],n:["Clear written terms, so you know what you are paying for","Choose the plan that fits your cash flow","Start saving on energy with a smaller upfront payment"]}];
const PROD=[
{ic:"panel",t:"Solar panels",s:"The part that turns sunlight into power.",best:"Matching the panel type to your roof, space and budget",list:["Monocrystalline: high output from a small area, good for limited roof space","Polycrystalline: lower cost, suited to large, open areas","Bifacial: also collects reflected light, suited to ground-mounted arrays","We recommend the type after a site visit"],n:["High-efficiency panels chosen for your site","Strong frames and secure mounting that stand up to sun, heat and rain","The right type gives the best output for your budget"]},
{ic:"inverter",t:"Inverters",s:"Turn solar power into power your appliances can use.",best:"Choosing an inverter that fits your system and your loads",list:["String inverter: simple and affordable, for systems without shade","Hybrid inverter: manages solar, battery and grid or generator together","Off-grid inverter-charger: for sites with no grid","Micro-inverter: panel-level control, helpful where part of the roof is shaded","Three-phase inverter: for commercial and industrial loads"],n:["MPPT technology gets the most from your panels","Quality inverters from globally recognised brands","Matching the type to your needs means you do not overpay"]},
{ic:"battery",t:"Batteries",s:"Store solar power for the evening and for outages.",best:"Sizing storage to the hours of backup you need",list:["Lithium-ion (LiFePO4): long life and low maintenance","Gel or lead-acid: lower upfront cost for smaller budgets","Size chosen by how many hours of backup you need","Charge and health monitoring"],n:["Batteries from globally recognised brands","Safe installation with the right protection and cabling","Choose the chemistry that fits your budget and how you use power"]},
{ic:"chart",t:"Mounting and monitoring",s:"Keeps the system secure and visible.",best:"Keeping your system safe and performing",list:["Roof and ground mounting for different buildings and land","Quality cabling, earthing and surge protection","Real-time performance monitoring","Alerts and proactive maintenance"],n:["Real-time monitoring shows how your system is performing","Secure mounting and protection built to last","Spotting problems early avoids costly repairs"]}];
const PIL=[["Reliable","Power that is there when you need it. Real-time monitoring, proactive maintenance, MPPT technology, and batteries and inverters from globally recognised brands keep your system producing."],["Strong","Built to last. High-quality components, secure mounting and installation by certified, safety-trained crews mean the system holds up in daily use."],["Affordable","Value over time. Right-sized systems, flexible Power Purchase Agreement and Power Lease options, and lower bills mean solar pays you back."]];
const SLIDES={home:[
{src:IMG.h2,t:"Rooftop panels on a tiled roof",d:"Panels sized to your roof and your daily energy use."},
{src:IMG.h5,t:"Planning the system with the family",d:"We explain the options, the savings and the equipment before we install."},
{src:IMG.g3,t:"Solar built into a modern home",d:"Neat, secure mounting that suits the building."},
{ic:"inverter",t:"Hybrid inverter and home battery",d:"Switches between solar, battery and grid or generator, so the lights stay on.",a:"#1b3a5c",b:"#0b3a30"},
{ic:"battery",t:"Home battery storage",d:"Stores daytime solar for the evening and for power cuts.",a:"#5a4308",b:"#0f4a39"}],
biz:[
{src:IMG.g5,t:"Surveying a commercial roof",d:"Every business system starts with a survey and a study of your load."},
{src:IMG.g6,t:"Crew installing a rooftop array",d:"Certified, safety-trained crews install on schedule."},
{src:IMG.h1,t:"Large ground-mounted solar farm",d:"Ground-mounted arrays for factories, estates and large sites."},
{ic:"inverter",t:"Three-phase commercial inverter",d:"Built for heavy commercial and industrial loads.",a:"#1b3a5c",b:"#0b3a30"},
{ic:"chart",t:"Monitoring for business systems",d:"Real-time performance data and alerts for your team.",a:"#0b3a30",b:"#3aa6a0"}]};
const NL=["Reliable","Strong","Affordable"],sIn=(e,k)=>{e.style.setProperty("--k",k);return e};
const showCard=(L,i,bl)=>{const c=L[i],n=L.length;step=d=>showCard(L,(i+d+n)%n,bl);
swapDlg(h("div",{class:"svd"},sIn(h("div",{class:"ico"},icon(c.ic)),0),sIn(h("h2",{},c.t),1),sIn(h("p",{class:"lead"},c.s),2),sIn(h("h3",{},bl),3),sIn(h("p",{},c.best),3),sIn(h("h3",{},"What is included"),4),h("ul",{},...c.list.map((x,j)=>sIn(h("li",{},x),5+j))),sIn(h("div",{class:"tags"},...c.n.map((x,k)=>h("p",{},h("b",{},NL[k]+": "),x))),10),sIn(h("div",{class:"btns"},h("button",{class:"btn",type:"button",onclick:()=>{$("#cf").elements.s.value="Enquiry about: "+c.t;dg.close();location.hash="#contact"}},"Ask about this"),pbtn("Previous",()=>step(-1)),pbtn("Next",()=>step(1))),11)))};
const card=(L,bl)=>(c,i)=>h("button",{class:"card sc",type:"button",onclick:()=>showCard(L,i,bl)},h("div",{class:"ico"},icon(c.ic)),h("h3",{},c.t),h("p",{},c.s),h("p",{class:"more"},"Learn more ",h("span",{},"→")));
$("#svcs").append(...SVC.map(card(SVC,"Best for")));$("#prod").append(...PROD.map(card(PROD,"Why it matters")));
$("#pil").append(...PIL.map(p=>h("div",{class:"card"},h("h3",{},p[0]),h("p",{},p[1]))));
/* Picture slider: arrows, dots, swipe, keyboard, and a gentle automatic change */
const makeSlider=(box,label,S)=>{let i=0,tm,pause=false,x0=null;const vp=h("div",{class:"vp"}),cpt=h("h3"),cpd=h("p"),cp=h("div",{class:"cp"},cpt,cpd),dd=h("div",{class:"dd"});
const its=S.map((s,k)=>{const it=h("div",{class:"it",style:`--a:${s.a||"#0f4a39"};--b:${s.b||"#1a8a5f"}`},s.src?h("img",{src:s.src,alt:s.t,loading:"lazy"}):[icon(s.ic||"sun","big"),h("small",{},"Photo coming soon")]);vp.append(it);dd.append(h("button",{type:"button","aria-label":"Show picture "+(k+1),onclick:()=>{go(k);auto()}}));return it});
const go=k=>{i=(k+S.length)%S.length;its.forEach((x,n)=>x.classList.toggle("on",n===i));[...dd.children].forEach((x,n)=>x.setAttribute("aria-current",String(n===i)));cp.classList.remove("in");setTimeout(()=>{cpt.textContent=S[i].t;cpd.textContent=S[i].d;cp.classList.add("in")},calm?0:300)};
const auto=()=>{clearInterval(tm);if(!calm)tm=setInterval(()=>{if(!pause&&box.offsetParent)go(i+1)},6000)};
const nb=(l,a,d)=>h("button",{type:"button",class:"ar2","aria-label":a,onclick:()=>{go(i+d);auto()}},l);
box.append(vp,cp,h("div",{class:"bar"},nb(icon("left"),"Previous picture",-1),dd,nb(icon("right"),"Next picture",1)));
box.setAttribute("role","region");box.setAttribute("aria-roledescription","carousel");box.setAttribute("aria-label",label);
box.addEventListener("mouseenter",()=>pause=true);box.addEventListener("mouseleave",()=>pause=false);box.addEventListener("focusin",()=>pause=true);box.addEventListener("focusout",()=>pause=false);
box.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){go(i+1);auto()}if(e.key==="ArrowLeft"){go(i-1);auto()}});
vp.addEventListener("pointerdown",e=>x0=e.clientX);vp.addEventListener("pointerup",e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40){go(i+(e.clientX<x0?1:-1));auto()}x0=null});
go(0);auto()};
makeSlider($("#sl-home"),"Domestic installations",SLIDES.home);makeSlider($("#sl-biz"),"Commercial installations",SLIDES.biz);
/* ---- Newsletter page: issues. The admin can add more; these show until then ---- */
const NEWS=[{t:"Powering a Brighter Christmas",date:"1 December 2026",s:"Season’s greetings from RLE, a few tips to prepare your system for the holidays, and a look at planning a brighter 2027.",src:IMG.h5,body:"## Season’s greetings from RLE\nAs the year draws to a close, all of us at Renewable Lifestyle Engineering would like to thank you for being part of our journey. Whether you are an existing customer, have worked with us in the past, or are considering solar for the first time, we appreciate your interest and confidence in cleaner, more reliable energy.\n\nChristmas is a time for family, rest, celebration and connection. It is also a time when dependable electricity makes a real difference, from lighting and cooling to keeping homes, offices and businesses running smoothly.\n\nOur wish for you this season is simple: more comfort, more peace of mind and a brighter year ahead.\n\n## A little preparation goes a long way\nBefore the holiday period, take a few minutes to review your energy use. Avoid connecting appliances beyond the capacity of your inverter, check that battery and inverter displays show normal operation, and keep solar panels clear of avoidable shade or dirt. If your system has been giving warning alerts, reduced backup time or unusual performance, arrange a professional check rather than waiting for a complete breakdown.\n\nFor customers who will be away, follow the operating and shutdown guidance supplied for your particular system. Different installations have different requirements, so contact your installer if you are unsure.\n\n## Planning a brighter 2027?\nIf rising energy costs, generator dependence or unreliable electricity have been challenges for your home or organisation, the new year is a good time to review your options. RLE provides tailored residential and commercial solar solutions, system maintenance and upgrades, and EV charging infrastructure.\n\nOur process begins with understanding your energy needs. A proper assessment helps determine the loads to support, the system size required and the most suitable combination of solar panels, inverter and battery storage.\n\n## Thank you for being part of our year\nTo our customers, partners and everyone who has followed our work: thank you. We look forward to supporting your energy goals in the coming year.\n\n## Your next step\nThinking about solar, a system upgrade or a maintenance visit? Contact RLE to arrange a conversation or request a site assessment. Let us help you plan for a more dependable 2027.\n\nCall or WhatsApp: +234 815 483 0850\n3B Iron Bar Street, Lekki Phase 1, Lagos, Nigeria"}];
const blocks=t=>String(t||"").split(/\n\s*\n/).map(b=>b.trim()).filter(Boolean).flatMap(b=>{if(b.startsWith("## ")){const[a,...r]=b.split("\n");return[h("h3",{},a.slice(3)),...(r.length?[h("p",{},r.join(" "))]:[])]}const L=b.split("\n");if(L.every(l=>l.startsWith("- ")))return[h("ul",{},...L.map(l=>h("li",{},l.slice(2))))];return[h("p",{},...L.flatMap((l,k)=>k?[h("br"),l]:[l]))]});
const showN=i=>{const n=NEWS[i],L=NEWS.length;step=d=>showN((i+d+L)%L);
swapDlg(h("div",{class:"svd issue"},n.src?h("img",{src:n.src,alt:"",style:"width:100%;border-radius:12px;aspect-ratio:16/9;object-fit:cover"}):"",h("p",{class:"msg",style:"margin:12px 0 0;color:var(--mut)"},n.date),h("h2",{},n.t),...blocks(n.body),h("div",{class:"btns"},pbtn("Previous issue",()=>step(-1)),pbtn("Next issue",()=>step(1)),h("button",{class:"btn",type:"button",onclick:()=>{dg.close();location.hash="#contact"}},"Contact RLE"))))};
const renderNews=()=>$("#news").replaceChildren(...NEWS.map((n,i)=>h("button",{class:"card sc",type:"button",onclick:()=>showN(i)},n.src?h("img",{src:n.src,alt:"",loading:"lazy",style:"width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;margin-bottom:10px"}):"",h("p",{class:"msg",style:"margin:0;color:var(--mut)"},n.date),h("h3",{},n.t),h("p",{},n.s),h("p",{class:"more"},"Read the issue ",h("span",{},"→")))));renderNews();
let pend=null;
const goSec=id=>{if(id==="team")setTeam(true);const t=$("#"+id);if(t)(t.closest(".wrap")||t).scrollIntoView({behavior:calm?"auto":"smooth"})};
document.addEventListener("click",e=>{const a=e.target instanceof Element?e.target.closest("a[data-sec]"):null;if(!a)return;e.preventDefault();const v=a.dataset.v;if((location.hash||"#home")==="#"+v)goSec(a.dataset.sec);else{pend=a.dataset.sec;location.hash="#"+v}});
const swap=v=>{const n=$("#v-"+v),o=$(".view.on");if(o===n)return;const fin=()=>{if(o)o.classList.remove("on","show");n.classList.add("on");scrollTo(0,0);requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.add("show")));if(pend){const id=pend;pend=null;setTimeout(()=>goSec(id),calm?0:150)}};if(o&&!calm){o.classList.remove("show");setTimeout(fin,300)}else fin()};
/* ---- Navigation by #hash ---- */
const V=["home","about","services","projects","gallery","newsletter","contact","terms","privacy","sitemap"];const TT={about:"About and team",terms:"Terms and conditions",privacy:"Privacy policy",sitemap:"Site map"};
const route=()=>{const k=location.hash.slice(1);const v=V.includes(k)?k:"home";swap(v);$$("nav a").forEach(a=>a.getAttribute("href")==="#"+v?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));$("#nv").classList.remove("open");$("#mb").setAttribute("aria-expanded","false");document.title=(v==="home"?"":(TT[v]||v[0].toUpperCase()+v.slice(1))+" | ")+"RLE | Renewable Lifestyle Engineering"};
addEventListener("hashchange",route);route();
$("#mb").onclick=()=>{const o=$("#nv").classList.toggle("open");$("#mb").setAttribute("aria-expanded",o)};
$("#th").onclick=()=>{const r=document.documentElement,d=matchMedia("(prefers-color-scheme:dark)").matches,c=r.dataset.theme||(d?"dark":"light");r.dataset.theme=c==="dark"?"light":"dark"};
/* ---- Secure contact form (browser-side checks) ---- */
const f=$("#cf"),t0=Date.now();let last=0;
const clean=s=>String(s).replace(/[\u0000-\u001f\u007f]+/g," ").replace(/[<>]/g,"").trim();
const rules={n:v=>v.length<2?"Enter your full name.":"",e:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?"":"Enter a valid email address.",p:v=>v&&!/^\+?[0-9 ()-]{7,20}$/.test(v)?"Enter a valid phone number, or leave it empty.":"",s:v=>v.length<3?"Tell us briefly what you need.":"",m:v=>v.length<10?"Write at least 10 characters.":"",c:()=>f.c.checked?"":"Tick the box so we may reply to you."};
f.addEventListener("submit",e=>{e.preventDefault();const st=$("#st");st.textContent="";
if(f.w.value||Date.now()-t0<3000){st.textContent="Message could not be sent. Please try again.";return}
if(Date.now()-last<30000){st.textContent="Please wait 30 seconds before sending another message.";return}
const d={};let bad=false;for(const k of Object.keys(rules)){d[k]=k==="c"?"":clean(f[k].value);const m=rules[k](d[k]);$(`[data-e=${k}]`).textContent=m;if(m&&!bad){bad=true;f[k].focus()}}
if(bad)return;last=Date.now();
st.textContent = "Sending message...";

// Prepare data for Supabase
const payload = {
  name: d.n,
  email: d.e,
  phone: d.p || null,
  subject: d.s,
  body: d.m
};

if(CFG.supabaseUrl && CFG.supabaseKey) {
  fetch(`${CFG.supabaseUrl}/rest/v1/messages`, {
    method: "POST",
    headers: {
      "apikey": CFG.supabaseKey,
      "Authorization": `Bearer ${CFG.supabaseKey}`,
      "Content-Type": "application/json",
      "Prefer": "return=minimal"
    },
    body: JSON.stringify(payload)
  })
  .then(r => {
    if(r.ok) {
      st.textContent = "Message sent! We will reply to " + d.e + " shortly.";
      st.style.color = "var(--acc)"; // Green success color
      f.reset();
    } else {
      throw new Error("Server error");
    }
  })
  .catch(() => {
    st.textContent = "Something went wrong. Please email director@rleng.net directly.";
    st.style.color = "#d33"; // Red error color
  });
} else {
  // Fallback if keys are missing (for local testing without config)
  const body= `Name: ${d.n}\nEmail: ${d.e}\nPhone: ${d.p||"not given"}\n\n${d.m}`;
  location.href= "mailto:director@rleng.net?subject= "+encodeURIComponent(d.s)+ "&body= "+encodeURIComponent(body);
  st.textContent= "Your email app is opening...";
  f.reset();
}});

/* ---- Motion and interaction ---- */
/* Home background slider: picture and caption fade together */
const sl=$(".slides"),dt=$(".dots"),cap=$("#cap");let si=0,tm;
const go=i=>{si=i;$$(".slide").forEach((x,k)=>x.classList.toggle("on",k===i));$$(".dots button").forEach((x,k)=>x.setAttribute("aria-current",String(k===i)));cap.classList.remove("in");setTimeout(()=>{cap.textContent=HERO[i].cap;cap.classList.add("in")},calm?0:500)};
const auto=()=>{clearInterval(tm);if(!calm)tm=setInterval(()=>go((si+1)%HERO.length),6000)};
HERO.forEach((s,i)=>{const d=h("div",{class:"slide",style:`--a:${s.a};--b:${s.b}`});const put=()=>{d.style.backgroundImage=`url('${s.src}')`};if(s.src){i===0?put():later(put)}sl.append(d);dt.append(h("button",{type:"button","aria-label":"Show picture "+(i+1),onclick:()=>{go(i);auto()}}))});
go(0);auto();document.addEventListener("visibilitychange",()=>document.hidden?clearInterval(tm):auto());
/* Scroll progress, back to top, nav that hides while scrolling down */
const hd=$("header"),bt=$("#bt"),pb=$("#pb");let ly=0;
addEventListener("scroll",()=>{const y=scrollY,m=document.documentElement.scrollHeight-innerHeight;pb.style.transform=`scaleX(${m>0?y/m:0})`;bt.classList.toggle("show",y>500);hd.classList.toggle("away",y>ly&&y>160&&!$("#nv").classList.contains("open")&&!hd.querySelector(":focus-visible"));ly=y},{passive:true});
hd.addEventListener("focusin",()=>hd.classList.remove("away"));
bt.onclick=()=>scrollTo({top:0,behavior:calm?"auto":"smooth"});
/* Sections and items fade in one after another the first time they appear */
if(!calm&&"IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add("in");io.unobserve(t);setTimeout(()=>{t.classList.remove("rv","in");t.style.transitionDelay=""},1800)}}),{threshold:.1});
window.rvAgain=()=>$$(".card,.steps li,h2,.split>*,.ceo>*,.faq details,.band .wrap>*,#gal .thumb").forEach(el=>{if(el.classList.contains("rv")||el.closest("dialog"))return;el.classList.add("rv");el.style.transitionDelay=Math.min([...el.parentNode.children].indexOf(el),6)*90+"ms";io.observe(el)});rvAgain()}
/* Pointer effects: custom cursor, spotlight, magnetic buttons, tilting cards */
if(fine&&!calm){
const sp=$("#sp"),cd=$("#cd"),cr=$("#cr");document.body.classList.add("cc");
let m=null,tl=null,cx=-99,cy=-99,rx=-99,ry=-99;
addEventListener("pointermove",e=>{cx=e.clientX;cy=e.clientY;sp.style.setProperty("--mx",cx+"px");sp.style.setProperty("--my",cy+"px");cd.style.transform=`translate(${cx}px,${cy}px)`;
const t=e.target instanceof Element?e.target:null;
const b=t&&t.closest(".btn,.chip,.ib");if(m&&m!==b)m.style.transform="";m=b;
if(b){const r=b.getBoundingClientRect();b.style.transform=`translate(${(cx-r.left-r.width/2)*.3}px,${(cy-r.top-r.height/2)*.3}px)`}
const c=t&&!t.closest("dialog")?t.closest(".card,.thumb"):null;if(tl&&tl!==c)tl.style.transform="";tl=c;
if(c){const r=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateX(${-((cy-r.top)/r.height-.5)*8}deg) rotateY(${((cx-r.left)/r.width-.5)*8}deg) translateY(-4px)`}
cr.classList.toggle("big",!!(t&&t.closest("a,button")))});
const loop=()=>{rx+=(cx-rx)*.15;ry+=(cy-ry)*.15;cr.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(loop)};loop();
document.documentElement.addEventListener("mouseleave",()=>document.body.classList.add("out"));
document.documentElement.addEventListener("mouseenter",()=>document.body.classList.remove("out"));
}
/* Headings: words rise into place one after another */
if(!calm)$$("h1").forEach(el=>{const t=el.textContent.split(" ");el.setAttribute("aria-label",el.textContent);el.replaceChildren(...t.flatMap((w,k)=>[h("span",{class:"w","aria-hidden":"true",style:`--k:${k}`},w),k<t.length-1?" ":""]))});
/* ---- Newsletter sign-up: saved to the database when config.js is filled in, otherwise opens the visitor's email app ---- */
const bindNl=(nf,nm)=>{const t0=Date.now();let last=0;
nf.addEventListener("submit",async e=>{e.preventDefault();nm.textContent="";const em=nf.elements.e.value.trim().toLowerCase();
if(nf.elements.w.value||Date.now()-t0<3000){nm.textContent="Could not subscribe. Please try again.";return}
if(em.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){nm.textContent="Enter a valid email address.";nf.elements.e.focus();return}
if(!nf.elements.c.checked){nm.textContent="Tick the box to agree.";return}
if(Date.now()-last<30000){nm.textContent="Please wait a moment before trying again.";return}last=Date.now();
if(CFG.supabaseUrl&&CFG.supabaseKey){try{const r=await fetch(CFG.supabaseUrl+"/rest/v1/subscribers",{method:"POST",headers:{apikey:CFG.supabaseKey,Authorization:"Bearer "+CFG.supabaseKey,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({email:em})});
if(r.ok||r.status===409){nm.textContent="Thank you. You are on the list.";nf.reset()}else nm.textContent="Sorry, we could not save your email. Please try again later."}catch{nm.textContent="Sorry, we could not connect. Please try again later."}}
else{location.href="mailto:director@rleng.net?subject="+encodeURIComponent("Newsletter sign-up")+"&body="+encodeURIComponent("Please add this email to the RLE newsletter: "+em);nm.textContent="Your email app is opening. Press send there to finish.";nf.reset()}})};
bindNl($("#nf"),$("#nm"));bindNl($("#nf2"),$("#nm2"));
