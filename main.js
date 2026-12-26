(()=>{
/* WhatsApp do estúdio, só números com 55. Vazio: os botões levam ao Instagram. */
const ZAP="5511974958838";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],PARADO=matchMedia("(prefers-reduced-motion: reduce)").matches,lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const zap=(el,msg)=>{if(!ZAP)return;el.href=`https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`;el.target="_blank";el.rel="noopener"};
$$("[data-wa]").forEach(a=>zap(a,"Olá! Vi o site do Studio B e quero marcar uma aula."));
$("[data-ano]").textContent=new Date().getFullYear();

/* abertura: tocar na logo repete */
$(".topo__l").addEventListener("click",()=>$(".logo").getAnimations({subtree:true}).forEach(a=>{a.currentTime=0;a.play()}));

/* Horário no fuso de Itu. ?quando=2026-12-28T10:00 simula */
const NOME=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],FIM=[0,20,20,20,20,20,11],teste=new URLSearchParams(location.search).get("quando");
const agora=()=>{if(teste)return new Date(teste+":00Z");const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return new Date(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00Z`)};
const feriado=d=>{const a=d.getUTCFullYear(),k=d.toISOString().slice(5,10);if(["01-01","04-21","05-01","07-09","09-07","10-12","11-02","11-15","11-20","12-25"].includes(k))return true;
  const c=Math.floor(a/100),g=a%19,e=(c-Math.floor(c/4)-Math.floor((8*c+13)/25)+19*g+15)%30,i=e-Math.floor(e/28)*(1-Math.floor(29/(e+1))*Math.floor((21-g)/11)),j=(a+Math.floor(a/4)+i+2-c+Math.floor(c/4))%7,l=i-j,m=3+Math.floor((l+40)/44);
  return Date.UTC(a,d.getUTCMonth(),d.getUTCDate())==Date.UTC(a,m-1,l+28-31*Math.floor(m/4))-2*864e5};
const abre=d=>FIM[d.getUTCDay()]&&!feriado(d);
function relogio(){const d=agora(),dia=d.getUTCDay(),h=d.getUTCHours(),st=$("[data-st]"),s2=$("[data-st2]");
  if(feriado(d)){st.textContent="Hoje é feriado";s2.textContent="confirme pelo WhatsApp"}
  else if(abre(d)&&h>=7&&h<FIM[dia]){st.textContent="Aberto agora";s2.textContent=`até as ${FIM[dia]}h`}
  else{let n=abre(d)&&h<7?0:1;while(!abre(new Date(+d+n*864e5)))n++;const q=(dia+n)%7;st.textContent="Fechado agora";s2.textContent=`abre ${n==0?"hoje":n==1?"amanhã":(q==6?"no ":"na ")+NOME[q]}, às 7h`}
  $$("[data-dia]").forEach(l=>l.classList.toggle("hoje",l.dataset.dia==dia))}
relogio();setInterval(relogio,30000);

const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");o.unobserve(e.target)}}),{threshold:.18});$$("[data-v]").forEach(e=>PARADO?e.classList.add("v"):o.observe(e));
const barra=$(".barra"),rola=()=>{const on=scrollY>innerHeight*.72;barra.classList.toggle("on",on);$$(".barra__l,.barra__b").forEach(a=>on?a.removeAttribute("tabindex"):a.tabIndex=-1)};
addEventListener("scroll",rola,{passive:true});rola();
})();
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
