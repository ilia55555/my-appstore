const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ico=(n,c="")=>`<svg class="${c}"><use href="#i-${n}"/></svg>`;
const isUrl=i=>/^(https?:|\.?\/|[\w-]+\/.+\.\w+$)/.test(i||"");
const sv=n=>ico(document.getElementById("i-"+n)?n:"spark");
const icon=a=>a.logo?`<img src="${esc(a.logo)}" alt="${esc(a.name)}" onerror="this.parentNode.classList.remove('has-logo');this.outerHTML=this.dataset.f" data-f='${sv(a.icon)}'>`:isUrl(a.icon)?`<img src="${esc(a.icon)}" alt="">`:sv(a.icon);
let filter="";

function dl(kind,arr){
  if(!arr||!arr.length)return"";
  const name=kind==="android"?"اندروید":"ویندوز";
  return `<div class="dl ${kind}"><div class="dl-h">${ico(kind)}<span>دانلود برای ${name}</span></div>
  <div class="dl-b">${arr.map(d=>`<a class="btn ${kind}" href="${esc(d.url)}" download rel="noopener">${ico("download")}<span>${esc(d.label)}</span></a>`).join("")}</div></div>`;
}
function req(a){
  const r=[];
  if(a.minAndroid)r.push(`<li class="a">${ico("android")}<span>حداقل نسخه اندروید: <b>${esc(a.minAndroid)}</b></span></li>`);
  if(a.minWindows)r.push(`<li class="w">${ico("windows")}<span>حداقل ویندوز: <b>${esc(a.minWindows)}</b></span></li>`);
  return r.length?`<ul class="req">${r.join("")}</ul>`:"";
}
function card(a){
  const f=a.featured;
  return `<article class="card featured"><div class="mainc">
    ${f?`<span class="badge">${ico("spark")}اپ ویژه</span>`:""}
    <div class="top"><div class="icon${a.logo?" has-logo":""}">${icon(a)}</div>
      <div><h2>${esc(a.name)}</h2>${a.tagline?`<p class="tag">${esc(a.tagline)}</p>`:""}<span class="cat">${esc(a.category)}</span></div></div>
    <p class="desc">${esc(a.description)}</p>
    ${a.sections?`<div class="sections">${a.sections.map(s=>`<div class="sec"><div class="sec-i">${ico(s.icon||"spark")}</div><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></div>`).join("")}${a.unified?`<p class="unified">${ico("check")}${esc(a.unified)}</p>`:""}</div>`:""}
    ${a.features?`<ul class="feat">${a.features.map(x=>`<li>${ico("check")}${esc(x)}</li>`).join("")}</ul>`:""}
    </div><div class="side">${req(a)}
    ${a.website?`<a class="btn site" href="${esc(a.website)}" target="_blank" rel="noopener">${ico("globe")}<span>ورود به سایت ${esc(a.name)}</span></a>`:""}
    <div class="dls">${dl("android",a.downloads?.android)}${dl("windows",a.downloads?.windows)}</div></div>
  </article>`;
}
function render(){
  const q=$("#q").value.trim().toLowerCase();
  const apps=(window.APPS||[]).filter(a=>(!q||[a.name,a.tagline,a.description,a.category].join(" ").toLowerCase().includes(q))&&(!filter||(a.downloads?.[filter]||[]).length))
    .sort((a,b)=>(b.featured?1:0)-(a.featured?1:0));
  $("#list").innerHTML=apps.length?apps.map(card).join(""):`<p class="empty">${ico("info")}اپی پیدا نشد.</p>`;
}
$("#q").oninput=render;
$("#f").onclick=e=>{const b=e.target.closest("button");if(!b)return;document.querySelectorAll("#f button").forEach(x=>x.classList.toggle("on",x===b));filter=b.dataset.v;render()};
$("#theme").onclick=()=>{const t=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=t;try{localStorage.setItem("theme",t)}catch(e){}};
$("#y").textContent=new Date().getFullYear();
render();
