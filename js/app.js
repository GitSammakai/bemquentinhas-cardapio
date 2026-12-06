// Cardápio interativo: abas por categoria, carrinho e mensagem pronta para o WhatsApp.
// Depende de js/config.js (WHATSAPP, WHATSAPP_EXIBIR, ENDERECO, CATS, FOTOS, P).

const $ = s => document.querySelector(s);
const brl = n => n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const TODOS = {}; CATS.forEach(c=>c.itens.forEach(i=>TODOS[i.id]=i));
document.querySelectorAll(".zap-num").forEach(e=>e.textContent=WHATSAPP_EXIBIR);
$("#zap-link").href = "https://wa.me/" + WHATSAPP;
const LOGO = document.querySelector(".brand img").src;

let cat = 0; const cart = {};
function renderTabs(){
  $("#tabs").innerHTML = CATS.map((c,i)=>`<button class="tab" role="tab" aria-selected="${i===cat}" data-i="${i}">${c.nome}</button>`).join("");
}
function controle(id){
  const q = cart[id]||0;
  return q ? `<span class="step"><button type="button" data-a="menos" data-id="${id}" aria-label="Remover um">−</button><output>${q}</output><button type="button" data-a="mais" data-id="${id}" aria-label="Adicionar mais um">+</button></span>`
           : `<button class="add" type="button" data-a="mais" data-id="${id}">Adicionar</button>`;
}
function renderItens(){
  const c = CATS[cat];
  const n = $("#cat-nota"); n.hidden = !c.nota; n.textContent = c.nota||"";
  $("#itens").innerHTML = c.itens.map(i=>`<article class="item"><img class="foto${FOTOS[i.id]?'':' vazio'}" src="${FOTOS[i.id]||LOGO}" alt="${FOTOS[i.id]?i.nome:''}" width="360" height="360" loading="lazy"><h3>${i.nome}</h3>${i.desc?`<p>${i.desc}</p>`:'<p></p>'}<div class="base"><span class="preco">${brl(i.preco)}</span>${controle(i.id)}</div></article>`).join("");
}
function renderCesta(){
  const ids = Object.keys(cart).filter(id=>cart[id]>0);
  $("#cesta").innerHTML = ids.length ? ids.map(id=>`<div class="linha"><span>${TODOS[id].nome}</span><span class="step"><button type="button" data-a="menos" data-id="${id}" aria-label="Remover um">−</button><output>${cart[id]}</output><button type="button" data-a="mais" data-id="${id}" aria-label="Adicionar mais um">+</button></span><b>${brl(cart[id]*TODOS[id].preco)}</b></div>`).join("")
    : `<div class="vazia">Nenhum item ainda. Escolha no cardápio acima.</div>`;
  const total = ids.reduce((s,id)=>s+cart[id]*TODOS[id].preco,0);
  const qtd = ids.reduce((s,id)=>s+cart[id],0);
  const end=$("#f-end").value.trim(), obs=$("#f-obs").value.trim();
  const retirada = document.querySelector('input[name="modo"]:checked').value==="retirada";
  $("#box-end").hidden = retirada;
  const txt = ["Olá, Bem Quentinhas! Quero fazer um pedido:",
    ...(ids.length? ids.map(id=>`• ${cart[id]}x ${TODOS[id].nome} – ${brl(cart[id]*TODOS[id].preco)}`) : ["(nenhum item escolhido)"]),
    retirada?`Retirada no local (${ENDERECO})`:`Entrega – Endereço: ${end||"(informar)"}`,
    `Pagamento: ${$("#f-pag").value}`, obs?`Obs.: ${obs}`:null, `Total dos itens: ${brl(total)}`].filter(Boolean).join("\n");
  $("#msg").textContent = txt; $("#total").textContent = brl(total);
  $("#zap").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`;
  $("#barra").hidden = qtd===0; $("#b-qtd").textContent = qtd; $("#b-total").textContent = brl(total);
}
function mudar(e){
  const b = e.target.closest("button[data-a]"); if(!b) return;
  const id=b.dataset.id; cart[id]=Math.max(0,(cart[id]||0)+(b.dataset.a==="mais"?1:-1));
  renderItens(); renderCesta();
}
$("#itens").addEventListener("click",mudar);
$("#cesta").addEventListener("click",mudar);
$("#tabs").addEventListener("click",e=>{const b=e.target.closest(".tab"); if(!b) return; cat=+b.dataset.i; renderTabs(); renderItens();});
$("#tabs").addEventListener("keydown",e=>{
  if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft") return;
  cat=(cat+(e.key==="ArrowRight"?1:-1)+CATS.length)%CATS.length; renderTabs(); renderItens(); document.querySelector(".tab[aria-selected=true]").focus();
});
["#f-end","#f-obs","#f-pag"].forEach(s=>$(s).addEventListener("input",renderCesta));
document.querySelectorAll('input[name="modo"]').forEach(r=>r.addEventListener("change",renderCesta));

function copiar(txt,btn,ok){
  const done=()=>{const o=btn.textContent;btn.textContent=ok;setTimeout(()=>btn.textContent=o,1600)};
  const sel=()=>{const r=document.createRange();r.selectNodeContents($("#msg"));const s=getSelection();s.removeAllRanges();s.addRange(r);};
  try{navigator.clipboard.writeText(txt).then(done,sel);}catch(_){sel()}
}
$("#copiar").onclick=e=>copiar($("#msg").textContent,e.currentTarget,"Copiado");
$("#copiar-num").onclick=e=>copiar(WHATSAPP_EXIBIR,e.currentTarget,"Copiado");

renderTabs(); renderItens(); renderCesta();
