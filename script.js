let projects;
const $=id=>document.getElementById(id);
const pic=([file,label],title)=>`<div class="ph">${label}<br>images/${file}.jpg<img src="images/${file}.jpg" alt="${title}" onerror="this.remove()"></div>`;
const slug=t=>t.toLowerCase().replaceAll(" ","-");
let tags=["All"];

function show(tag){
  $("tabs").innerHTML=tags.map(t=>`<button aria-pressed="${t===tag}" data-tag="${t}">${t}</button>`).join("");
  $("projects").innerHTML=projects.map((p,i)=>tag==="All"||p.tags.includes(tag)?
    `<article class="card">${pic(p.images[0],p.title)}<h3>${p.title}</h3><p>${p.summary}</p><p class="mute">${p.tags.join(", ")}</p><button data-open="${i}">View details</button></article>`:"").join("");
}
$("tabs").onclick=e=>{const t=e.target.dataset.tag;if(t){show(t);history.replaceState(null,"","?tag="+slug(t))}};
$("projects").onclick=e=>{
  const p=projects[e.target.dataset.open];if(!p)return;
  $("detail").innerHTML=`<form method="dialog"><button>Close</button></form><h2>${p.title}</h2>${p.images.slice(1).map(x=>pic(x,p.title)).join("")}<dl><dt>My role</dt><dd>${p.role}</dd><dt>Technologies</dt><dd>${p.tech}</dd><dt>Results</dt><dd>${p.result}</dd></dl><p><a href="${p.link}">View code on GitHub</a></p>`;
  $("detail").showModal();
};
// Close the popup when clicking outside its box
$("detail").onclick=e=>{
  const r=$("detail").getBoundingClientRect();
  if(e.target===$("detail")&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))$("detail").close();
};
$("slide").oninput=e=>$("after").style.clipPath=`inset(0 0 0 ${e.target.value}%)`;
fetch("projects.json")
  .then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})
  .then(data=>{
    projects=data;
    tags=["All",...new Set(projects.flatMap(p=>p.tags))];
    const q=new URLSearchParams(location.search).get("tag");
    show(tags.find(t=>slug(t)===q)||"All");
  })
  .catch(err=>{console.error(err);$("projects").textContent="Projects could not be loaded."});