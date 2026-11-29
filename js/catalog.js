const WA_ADMIN="6285190666685";
const picked=new Set();
const $=s=>document.querySelector(s);
let active=BYLAW_COLORS[0].id;
function chip(cat,code){const k=cat.name+" "+code;const b=document.createElement("button");b.type="button";b.className="chip"+(picked.has(k)?" sel":"");b.textContent=code;b.onclick=()=>{picked.has(k)?picked.delete(k):picked.add(k);renderPicked();render()};return b}
function render(){
  const q=$("#q").value.trim().toLowerCase(),box=$("#catalog");box.innerHTML="";
  $("#tabs").querySelectorAll(".tab").forEach(t=>t.classList.toggle("on",t.dataset.id===active&&!q));
  if(q){const hits=BYLAW_COLORS.flatMap(c=>c.codes.filter(x=>x.toLowerCase().includes(q)).map(x=>[c,x]));
    const w=document.createElement("div");w.className="codes";
    hits.forEach(([c,x])=>{const b=chip(c,x);b.innerHTML=x+"<small>"+c.name+"</small>";w.append(b)});
    box.append(hits.length?w:Object.assign(document.createElement("p"),{className:"note",textContent:"Kode tidak ditemukan."}));return}
  const c=BYLAW_COLORS.find(x=>x.id===active);
  const wrap=document.createElement("div");wrap.className="cat";
  wrap.innerHTML='<div class="imgs">'+c.pages.map(p=>`<img loading="lazy" src="img/p${p}.jpg" alt="Katalog ${c.name}">`).join("")+"</div>";
  const side=document.createElement("div");
  side.innerHTML=`<h3>${c.name}</h3>`+(c.note?`<p class="note">${c.note}</p>`:'<p class="note">Semua bisa Cat Eye · jelly &amp; solid</p>');
  const w=document.createElement("div");w.className="codes";c.codes.forEach(x=>w.append(chip(c,x)));
  if(!c.codes.length)side.insertAdjacentHTML("beforeend","<p>Lihat swatch di samping, lalu tulis nama warna di catatan pesanan.</p>");
  side.append(w);wrap.append(side);box.append(wrap)}
function renderPicked(){const p=$("#picked");p.innerHTML="";
  if(!picked.size){p.innerHTML='<span class="note">Belum ada. Pilih di Katalog Warna di atas.</span>';return}
  picked.forEach(k=>{const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=k+" ✕";b.onclick=()=>{picked.delete(k);renderPicked();render()};p.append(b)})}
BYLAW_COLORS.forEach(c=>{const t=document.createElement("button");t.className="tab";t.dataset.id=c.id;t.textContent=c.name;t.onclick=()=>{active=c.id;$("#q").value="";render()};$("#tabs").append(t)});
$("#q").addEventListener("input",render);render();
