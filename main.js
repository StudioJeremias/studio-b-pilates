(()=>{
/* WhatsApp do estúdio, só números com 55. Vazio: os botões levam ao Instagram. */
const ZAP="5511974958838";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],PARADO=matchMedia("(prefers-reduced-motion: reduce)").matches,lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const zap=(el,msg)=>{if(!ZAP)return;el.href=`https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`;el.target="_blank";el.rel="noopener"};
$$("[data-wa]").forEach(a=>zap(a,"Olá! Vi o site do Studio B e quero marcar uma aula."));
$("[data-ano]").textContent=new Date().getFullYear();

/* abertura: tocar na logo repete */
$(".topo__l").addEventListener("click",()=>$(".logo").getAnimations({subtree:true}).forEach(a=>{a.currentTime=0;a.play()}));

/* Janelas: cada par de folhas é uma mola entre 0 (fechada) e 1 (aberta) */
const quero=$("[data-quero]"),vi=$("[data-vi]"),lista=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" e "+a.at(-1);
const J=$$("[data-j]").map(el=>({el,v:el.parentNode,o:el.dataset.o,a:0,vel:0,alvo:0,aberta:false}));let vivo=false,ult=0,pega=null,mexeu=false;
const pinta=j=>j.el.style.setProperty("--a",j.a.toFixed(4));
function passo(ms){const dt=Math.min(.04,(ms-(ult||ms))/1000);ult=ms;let anda=false;
  J.forEach(j=>{const seg=pega&&pega.j==j,k=seg?260:34,am=seg?30:8.2;for(let n=0;n<4;n++){j.vel+=((j.alvo-j.a)*k-j.vel*am)*dt/4;j.a+=j.vel*dt/4}
    if(j.a<0){j.a=0;j.vel*=-.25}if(!seg&&Math.abs(j.alvo-j.a)<.0008&&Math.abs(j.vel)<.004){j.a=j.alvo;j.vel=0}else anda=true;pinta(j)});
  if(anda)requestAnimationFrame(passo);else vivo=false}
const acorda=()=>{if(PARADO)return J.forEach(j=>{j.a=j.alvo;pinta(j)});if(!vivo){vivo=true;ult=0;requestAnimationFrame(passo)}};
function poe(j,ab){j.aberta=ab;j.alvo=ab?1:0;j.v.classList.toggle("on",ab);j.el.setAttribute("aria-pressed",ab);j.el.setAttribute("aria-label",ab?`Janela aberta: ${j.o}. Fechar`:`Janela ${J.indexOf(j)+1} de 3: abrir`);
  const vs=J.filter(x=>x.aberta).map(x=>x.o);vi.textContent=vs.length==3?"Tudo aberto. Só falta você.":vs.length?`Dá para ver ${lista(vs)}.`:"Três janelas para abrir.";
  zap(quero,vs.length?`Olá! Abri as janelas no site do Studio B e vi ${lista(vs)}. Quero ver de perto e marcar uma aula.`:"Olá! Vi o site do Studio B e quero conhecer o estúdio de perto.");acorda()}
J.forEach(j=>{const el=j.el;
  el.addEventListener("pointerdown",e=>{if(e.button||pega)return;const r=el.getBoundingClientRect();mexeu=false;j.alvo=j.a;pega={j,id:e.pointerId,x:e.clientX,a:j.a,l:e.clientX<r.left+r.width/2?-1:1,w:r.width*.55};el.setPointerCapture(e.pointerId)});
  el.addEventListener("pointermove",e=>{if(!pega||pega.id!=e.pointerId)return;const d=e.clientX-pega.x;if(Math.abs(d)>6)mexeu=true;if(!mexeu)return;el.classList.add("pega");j.alvo=lim(pega.a+d*pega.l/pega.w,0,1);acorda()});
  const solta=e=>{if(!pega||pega.id!=e.pointerId)return;const g=pega;pega=null;el.classList.remove("pega");
    /* o dedo que só rola a página cancela o toque: a folha volta para onde estava */
    if(mexeu&&e.type=="pointerup")poe(j,g.a>.5?j.alvo>.72:j.alvo>.28);else poe(j,j.aberta)};
  ["pointerup","pointercancel","lostpointercapture"].forEach(n=>el.addEventListener(n,solta));
  el.addEventListener("click",e=>{if(mexeu&&e.detail){mexeu=false;return}poe(j,!j.aberta)})});
poe(J[0],false);
/* convite: as folhas se entreabrem uma vez quando a parede aparece */
if(!PARADO)new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();J.forEach((j,i)=>setTimeout(()=>{if(j.aberta||pega)return;j.alvo=.2;acorda();setTimeout(()=>{if(!j.aberta&&!(pega&&pega.j==j)){j.alvo=.07;acorda()}},650)},250+i*180))}),{threshold:.6}).observe(J[0].el);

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
window.sb={estado:()=>J.map(j=>[+j.a.toFixed(2),j.aberta])};
})();
