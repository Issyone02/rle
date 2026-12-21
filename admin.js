"use strict";
/* RLE admin: sign in, then add or remove projects, gallery pictures and team members. */
const C=window.RLE_CONFIG||{},$=(s,r=document)=>r.querySelector(s);
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a))n==="class"?e.className=v:n.startsWith("on")?e.addEventListener(n.slice(2),v):e.setAttribute(n,v);k.flat().forEach(x=>e.append(x));return e};
const app=$("#app");let tok=sessionStorage.getItem("rle_at");
const call=async(path,o={})=>{const r=await fetch(C.supabaseUrl+path,{method:o.method||"GET",headers:{apikey:C.supabaseKey,Authorization:"Bearer "+(tok||C.supabaseKey),...(o.json?{"Content-Type":"application/json"}:{}),...o.headers},body:o.json?JSON.stringify(o.json):o.body});
if(r.status===401&&tok){logout(true);throw new Error("Your session ended. Please sign in again.")}
if(!r.ok){let m="";try{m=(await r.json()).message||""}catch{}throw new Error(m||"Something went wrong ("+r.status+").")}
return(r.headers.get("content-type")||"").includes("json")?r.json():null};
const SCHEMA={
messages: {
  label: "Messages",
  pic: null, // No image for messages
  name: r => r.subject + " (from " + r.name + ")",
  f: [
    ["name", "Sender Name", "text", 1],
    ["email", "Sender Email", "text", 1],
    ["phone", "Phone", "text", 0],
    ["subject", "Subject", "text", 1],
    ["body", "Message Body", "longtext", 1],
    ["read", "Mark as Read", "check", 0]
  ]
},
projects:{label:"Projects",pic:"image_url",name:r=>r.title+" ("+r.location+")",f:[["title","Project title","text",1],["location","Location","text",1],["start_date","Start date","date",1],["end_date","Completion date","date",1],["description","Description","textarea",1],["video_url","Video (MP4 or WebM, up to 50 MB)","video",0],["image_url","Cover picture (JPG, PNG or WebP, up to 5 MB)","image",0],["sort","Order (1 shows first)","number",0]]},
gallery:{label:"Gallery",pic:"image_url",name:r=>r.title+" ("+r.category+")",f:[["category","Category, for example Residential","text",1],["title","Picture title","text",1],["image_url","Picture (JPG, PNG or WebP, up to 5 MB)","image",1],["sort","Order (1 shows first)","number",0]]},
team:{label:"Team",pic:"photo_url",name:r=>r.name+", "+r.role+(r.is_leader?" (shown first)":""),f:[["name","Full name","text",1],["role","Job title","text",1],["bio","Biography","textarea",0],["photo_url","Photo (JPG, PNG or WebP, up to 5 MB)","image",0],["is_leader","Show this person first on the team list (for the CEO or main leader; only one person)","check",0],["sort","Order after that (1 shows first)","number",0]]}};
SCHEMA.newsletters={label:"Newsletter issues",pic:"cover_url",name:r=>r.title+" ("+(r.published?"published":"draft")+")",f:[["title","Issue title","text",1],["issue_date","Issue date","date",1],["summary","Short summary (shown on the card)","textarea",1],["body","The issue text. Leave a blank line between paragraphs. Start a line with ## for a heading.","longtext",1],["cover_url","Cover picture (JPG, PNG or WebP, up to 5 MB)","image",0],["published","Show on the website (untick to keep it as a draft)","check",0]]};
const LIM={image:[5,{"image/jpeg":"jpg","image/png":"png","image/webp":"webp"}],video:[50,{"video/mp4":"mp4","video/webm":"webm"}]};
const upload=async(file,kind,folder)=>{const[mb,types]=LIM[kind];if(!types[file.type])throw new Error("This file type is not allowed. Use "+Object.values(types).join(", ")+".");if(file.size>mb*1048576)throw new Error("The file is larger than "+mb+" MB.");
const p=folder+"/"+crypto.randomUUID()+"."+types[file.type];await call("/storage/v1/object/media/"+p,{method:"POST",body:file,headers:{"Content-Type":file.type}});return C.supabaseUrl+"/storage/v1/object/public/media/"+p};
const rmFile=u=>{const p=(u||"").split("/object/public/media/")[1];if(p)call("/storage/v1/object/media/"+p,{method:"DELETE"}).catch(()=>{})};
const friendly=x=>/team_one_leader/.test(x.message)?"Only one team member can be shown first. Edit the current one and untick that box first.":/duplicate key/i.test(x.message)?"An item with this name already exists. Use a different name, or edit the existing one.":x.message;
const panel=key=>{
  const S=SCHEMA[key],msg=h("p",{role:"status","aria-live":"polite",class:"msg"}),list=h("div",{class:"grid"}),note=h("p",{class:"msg"}),title=h("h3",{});let ed=null;
  const go=h("button",{class:"btn",type:"submit"},"Save"),cancel=h("button",{class:"btn g",type:"button",hidden:"",onclick:()=>setMode(null)},"Cancel editing");
  
  // Standard Form (for Projects, Team, etc.)
  const form=h("form",{class:"card",style:"margin-bottom:28px"},title,...S.f.map(([n,l,t,req])=>h("label",{},l+(req?" *":""),(t==="textarea"||t==="longtext")?h("textarea",{name:n,rows:t==="longtext"?"14":"4",maxlength:t==="longtext"?"10000":"2000"}):t==="check"?h("input",{type:"checkbox",name:n}):(t==="image"||t==="video")?h("input",{type:"file",name:n,accept:Object.keys(LIM[t][1]).join(",")}):h("input",{type:t,name:n,maxlength:"150",...(t==="number"?{min:"0",max:"9999"}:{})}))),note,go,cancel,msg);
  
  const setMode=r=>{ed=r;title.textContent=r?"Edit: "+S.name(r):"Add to "+S.label.toLowerCase();go.textContent=r?"Save changes":"Save";cancel.hidden=!r;note.textContent=r?"Pictures and videos stay as they are unless you choose a new file.":"";
  for(const[n,,t,req]of S.f){const el=form.elements[n];if(t==="image"||t==="video"){el.value="";el.required=!r&&!!req}else{el.required=!!req;if(t==="check")el.checked=r?!!r[n]:false;else el.value=r?(r[n]??""):""}}
  if(r)form.scrollIntoView({behavior:"smooth",block:"start"})};
  
  const del=async r=>{if(!confirm("Delete this item? This cannot be undone."))return;try{await call("/rest/v1/"+key+"?id=eq."+encodeURIComponent(r.id),{method:"DELETE"});S.f.forEach(([n,,t])=>{if(t==="image"||t==="video")rmFile(r[n])});if(ed&&ed.id===r.id)setMode(null);load()}catch(x){msg.textContent=friendly(x)}};

  // --- CUSTOM MESSAGES VIEWER ---
  const viewMessage = (r) => {
    const replyBody = `Dear ${r.name},\n\nThank you for contacting RLE. Regarding your enquiry "${r.subject}":\n\n[YOUR REPLY HERE]\n\nBest regards,\nRLE Team`;
    const mailtoLink = `mailto:${r.email}?subject=Re: ${r.subject}&body=${encodeURIComponent(replyBody)}`;
    
    const viewContainer = h("div", {class:"card", style:"margin-bottom:28px"},
      h("h3", {}, "Message from " + r.name),
      h("p", {style:"color:var(--mut);margin-bottom:4px"}, "Email: " + r.email + (r.phone ? " | Phone: " + r.phone : "")),
      h("p", {style:"color:var(--mut);margin-bottom:16px"}, "Date: " + new Date(r.created_at).toLocaleString()),
      h("div", {style:"background:var(--bg2);padding:16px;border-radius:8px;margin-bottom:16px;white-space:pre-wrap"}, r.body),
      h("div", {class:"btns"},
        h("a", {href:mailtoLink, class:"btn", style:"text-decoration:none;display:inline-block"}, "Reply via Email App"),
        h("button", {class:"btn g", type:"button", onclick:()=>setMode(null)}, "Back to Inbox"),
        h("button", {class:"btn g", type:"button", style:"color:#d33;border-color:#d33", onclick:()=>del(r)}, "Delete Message")
      )
    );
    
    // Mark as read visually in DB (optional, requires update call)
    if(!r.read) {
       call("/rest/v1/messages?id=eq."+r.id, {method:"PATCH", json:{read:true}, headers:{Prefer:"return=minimal"}}).catch(()=>{});
    }
    
    list.replaceChildren(viewContainer);
    form.hidden = true; // Hide the edit form
  };

  const load=async()=>{
    list.replaceChildren(h("p",{},"Loading…"));
    form.hidden = false; // Show form by default for other tabs
    
    try{
      const orderQuery=key==="team"?"is_leader.desc,sort.asc,created_at.asc":key==="newsletters"?"issue_date.desc,created_at.desc":key==="messages"?"created_at.desc":"sort.asc,created_at.desc";
      const rows=await call("/rest/v1/"+key+"?select=*&order="+orderQuery);
      
      // If Messages Tab, Render Custom Inbox
      if(key === "messages") {
        form.hidden = true; // Hide the "Add Message" form (admins don't add messages manually)
        if(!rows.length) {
          list.replaceChildren(h("p", {}, "No messages yet."));
          return;
        }
        
        list.replaceChildren(...rows.map(r => h("div", {class:"card", style: r.read ? "opacity:0.7" : "border-left:4px solid var(--acc)"},
          h("div", {style:"display:flex;justify-content:space-between;align-items:start"},
             h("h3", {style:"margin:0"}, r.subject),
             h("small", {style:"color:var(--mut)"}, new Date(r.created_at).toLocaleDateString())
          ),
          h("p", {style:"margin:4px 0 12px;font-weight:600"}, r.name + " (" + r.email + ")"),
          h("p", {style:"display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:var(--mut);margin-bottom:12px"}, r.body),
          h("div", {class:"btns"},
            h("button", {class:"btn", type:"button", onclick:()=>viewMessage(r)}, r.read ? "View & Reply" : "New Message"),
            h("button", {class:"btn g", type:"button", onclick:()=>del(r)}, "Delete")
          )
        )));
        return;
      }

      // Standard Grid for other tabs
      list.replaceChildren(...(rows.length?rows.map(r=>h("div",{class:"card"},r[S.pic]?h("img",{src:r[S.pic],alt:"",loading:"lazy",style:"width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:10px;margin-bottom:10px"}):"",h("h3",{},S.name(r)),h("div",{class:"btns",style:"margin:12px 0 0"},h("button",{class:"btn g",type:"button",onclick:()=>setMode(r)},"Edit"),h("button",{class:"btn g",type:"button",onclick:()=>del(r)},"Delete")))):[h("p",{},"Nothing added yet. The website shows the sample content from script.js until you add something here.")]))
    }catch(x){list.replaceChildren(h("p",{},x.message))}
  };

  form.addEventListener("submit",async e=>{e.preventDefault();go.disabled=true;msg.textContent="Saving…";const fresh=[],old=[];
  try{const row={};for(const[n,,t]of S.f){const el=form.elements[n];
  if(t==="image"||t==="video"){if(el.files[0]){const u=await upload(el.files[0],t,key);fresh.push(u);row[n]=u;if(ed&&ed[n])old.push(ed[n])}else if(!ed)row[n]=null}
  else if(t==="check")row[n]=el.checked;else if(t==="number")row[n]=el.value?parseInt(el.value,10):0;else row[n]=el.value.trim()||null}
  await call("/rest/v1/"+key+(ed?"?id=eq."+encodeURIComponent(ed.id):""),{method:ed?"PATCH":"POST",json:row,headers:{Prefer:"return=minimal"}});
  old.forEach(rmFile);const was=!!ed;setMode(null);msg.textContent=was?"Changes saved.":"Saved. The website shows it straight away.";load()}catch(x){fresh.forEach(rmFile);msg.textContent=friendly(x)}go.disabled=false});
  
  setMode(null);load();return h("div",{},form,h("h3",{},"Already added"),list)
};
const go=h("button",{class:"btn",type:"submit"},"Save"),cancel=h("button",{class:"btn g",type:"button",hidden:"",onclick:()=>setMode(null)},"Cancel editing");
const form=h("form",{class:"card",style:"margin-bottom:28px"},title,...S.f.map(([n,l,t,req])=>h("label",{},l+(req?" *":""),(t==="textarea"||t==="longtext")?h("textarea",{name:n,rows:t==="longtext"?"14":"4",maxlength:t==="longtext"?"10000":"2000"}):t==="check"?h("input",{type:"checkbox",name:n}):(t==="image"||t==="video")?h("input",{type:"file",name:n,accept:Object.keys(LIM[t][1]).join(",")}):h("input",{type:t,name:n,maxlength:"150",...(t==="number"?{min:"0",max:"9999"}:{})}))),note,go,cancel,msg);
const setMode=r=>{ed=r;title.textContent=r?"Edit: "+S.name(r):"Add to "+S.label.toLowerCase();go.textContent=r?"Save changes":"Save";cancel.hidden=!r;note.textContent=r?"Pictures and videos stay as they are unless you choose a new file.":"";
for(const[n,,t,req]of S.f){const el=form.elements[n];if(t==="image"||t==="video"){el.value="";el.required=!r&&!!req}else{el.required=!!req;if(t==="check")el.checked=r?!!r[n]:false;else el.value=r?(r[n]??""):""}}
if(r)form.scrollIntoView({behavior:"smooth",block:"start"})};
const del=async r=>{if(!confirm("Delete this item? This cannot be undone."))return;try{await call("/rest/v1/"+key+"?id=eq."+encodeURIComponent(r.id),{method:"DELETE"});S.f.forEach(([n,,t])=>{if(t==="image"||t==="video")rmFile(r[n])});if(ed&&ed.id===r.id)setMode(null);load()}catch(x){msg.textContent=friendly(x)}};
const load=async()=>{list.replaceChildren(h("p",{},"Loading…"));try{const orderQuery=key==="team"?"is_leader.desc,sort.asc,created_at.asc":key==="newsletters"?"issue_date.desc,created_at.desc":key==="messages"?"created_at.desc":"sort.asc,created_at.desc";const rows=await call("/rest/v1/"+key+"?select=*&order="+orderQuery);
list.replaceChildren(...(rows.length?rows.map(r=>h("div",{class:"card"},r[S.pic]?h("img",{src:r[S.pic],alt:"",loading:"lazy",style:"width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:10px;margin-bottom:10px"}):"",h("h3",{},S.name(r)),h("div",{class:"btns",style:"margin:12px 0 0"},h("button",{class:"btn g",type:"button",onclick:()=>setMode(r)},"Edit"),h("button",{class:"btn g",type:"button",onclick:()=>del(r)},"Delete")))):[h("p",{},"Nothing added yet. The website shows the sample content from script.js until you add something here.")]))}catch(x){list.replaceChildren(h("p",{},x.message))}};
form.addEventListener("submit",async e=>{e.preventDefault();go.disabled=true;msg.textContent="Saving…";const fresh=[],old=[];
try{const row={};for(const[n,,t]of S.f){const el=form.elements[n];
if(t==="image"||t==="video"){if(el.files[0]){const u=await upload(el.files[0],t,key);fresh.push(u);row[n]=u;if(ed&&ed[n])old.push(ed[n])}else if(!ed)row[n]=null}
else if(t==="check")row[n]=el.checked;else if(t==="number")row[n]=el.value?parseInt(el.value,10):0;else row[n]=el.value.trim()||null}
await call("/rest/v1/"+key+(ed?"?id=eq."+encodeURIComponent(ed.id):""),{method:ed?"PATCH":"POST",json:row,headers:{Prefer:"return=minimal"}});
old.forEach(rmFile);const was=!!ed;setMode(null);msg.textContent=was?"Changes saved.":"Saved. The website shows it straight away.";load()}catch(x){fresh.forEach(rmFile);msg.textContent=friendly(x)}go.disabled=false});
setMode(null);load();return h("div",{},form,h("h3",{},"Already added"),list)};
const subsPanel=()=>{const msg=h("p",{role:"status","aria-live":"polite",class:"msg"}),list=h("div",{class:"grid"});let rows=[];
const safe=s=>(/^[=+\-@\t\r]/.test(s)?"'"+s:s).replace(/"/g,'""');
const csv=()=>{const t="email,joined\n"+rows.map(r=>'"'+safe(r.email)+'",'+r.created_at.slice(0,10)).join("\n");const a=h("a",{href:URL.createObjectURL(new Blob([t],{type:"text/csv"})),download:"rle-newsletter-subscribers.csv"});document.body.append(a);a.click();a.remove()};
const load=async()=>{list.replaceChildren(h("p",{},"Loading…"));try{rows=await call("/rest/v1/subscribers?select=*&order=created_at.desc");msg.textContent=rows.length+(rows.length===1?" subscriber":" subscribers");
list.replaceChildren(...(rows.length?rows.map(r=>h("div",{class:"card"},h("h3",{style:"word-break:break-all"},r.email),h("p",{},"Joined "+r.created_at.slice(0,10)),h("div",{class:"btns",style:"margin:12px 0 0"},h("button",{class:"btn g",type:"button",onclick:async()=>{if(!confirm("Remove this subscriber?"))return;try{await call("/rest/v1/subscribers?id=eq."+encodeURIComponent(r.id),{method:"DELETE"});load()}catch(x){msg.textContent=x.message}}},"Remove")))):[h("p",{},"No subscribers yet.")]))}catch(x){list.replaceChildren(h("p",{},x.message))}};
load();return h("div",{},h("h3",{},"Newsletter subscribers"),msg,h("p",{},h("button",{class:"btn g",type:"button",onclick:csv},"Download list (CSV)")),list)};
const dash=()=>{const tabs=h("div",{class:"chips",role:"group","aria-label":"Sections"}),body=h("div");
const show=k=>{[...tabs.children].forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.k===k)));body.replaceChildren(k==="subscribers"?subsPanel():panel(k))};
Object.entries(SCHEMA).forEach(([k,s])=>tabs.append(h("button",{class:"chip",type:"button","data-k":k,"aria-pressed":"false",onclick:()=>show(k)},s.label)));
tabs.append(h("button",{class:"chip",type:"button","data-k":"subscribers","aria-pressed":"false",onclick:()=>show("subscribers")},"Subscribers"));
app.replaceChildren(h("h1",{},"Website admin"),h("p",{},"Add, edit or remove projects, gallery pictures and team members, and see newsletter subscribers. Changes appear on the website straight away."),h("p",{},h("button",{class:"btn g",type:"button",onclick:()=>logout()},"Sign out")),tabs,body);show("projects")};
const login=()=>{const msg=h("p",{role:"alert",class:"msg"});
const f=h("form",{class:"card",style:"max-width:420px"},h("h2",{},"Admin sign in"),h("label",{},"Email",h("input",{type:"email",name:"e",required:"",autocomplete:"username"})),h("label",{},"Password",h("input",{type:"password",name:"p",required:"",autocomplete:"current-password"})),h("button",{class:"btn",type:"submit"},"Sign in"),msg);
f.addEventListener("submit",async e=>{e.preventDefault();const b=f.querySelector("button");b.disabled=true;msg.textContent="";
try{const r=await call("/auth/v1/token?grant_type=password",{method:"POST",json:{email:f.elements.e.value.trim(),password:f.elements.p.value}});tok=r.access_token;sessionStorage.setItem("rle_at",tok);dash();return}
catch{msg.textContent="Sign-in failed. Check your email and password.";await new Promise(r=>setTimeout(r,1500))}b.disabled=false;f.elements.p.value=""});
app.replaceChildren(f)};
const logout=async quiet=>{try{if(tok&&!quiet)await call("/auth/v1/logout",{method:"POST"})}catch{}tok=null;sessionStorage.removeItem("rle_at");login()};
C.supabaseUrl&&C.supabaseKey?(tok?dash():login()):app.replaceChildren(h("div",{class:"card"},h("h2",{},"Admin is not set up yet"),h("p",{},"Open config.js and add your Supabase URL and key. The steps are in README.txt.")));
