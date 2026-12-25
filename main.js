const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5518991127031",calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da VidAtiva e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.72);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// ritmo: cada treino é um desenho de linha [posição, altura], largura do ciclo em px e se a curva é macia
const R={natacao:[[[0,0],[.12,-.35],[.3,.8],[.42,0],[.5,0],[.62,.35],[.8,-.8],[.92,0],[1,0]],300,0,"a natação","Braçada, respira, braçada."],hidro:[[[0,-.32],[.5,.32],[1,-.32]],340,1,"a hidro","Devagar, dentro d'água."],musculacao:[[[0,0],[.34,0],[.42,-.55],[.55,1],[.66,-.3],[.72,0],[1,0]],270,0,"a musculação","Força, pausa, força."],pilates:[[[0,-.5],[.42,.62],[.58,.62],[1,-.5]],620,1,"o pilates","Respira, alonga, respira."],infantil:[[[0,0],[.25,.42],[.75,-.42],[1,0]],62,0,"a natação infantil","Pé batendo na água."],kids:[[[0,0],[.12,.75],[.24,0],[.36,.35],[.48,0],[.6,1],[.74,0],[1,0]],250,0,"o Funcional Kids","Pula, corre, pula de novo."]};
const cv=$(".mon canvas"),cx=cv.getContext("2d"),P=3;let t="natacao",w=0,h=0,n=0,buf=[],f=0,roda=0,vis=false,ant=0,sobra=0;
const alt=(k,x)=>{const[p,,m]=R[k];x-=Math.floor(x);let i=1;while(p[i][0]<x)i++;let u=(x-p[i-1][0])/(p[i][0]-p[i-1][0]);if(m)u=(1-Math.cos(Math.PI*u))/2;return p[i-1][1]+(p[i][1]-p[i-1][1])*u};
const passo=()=>{f+=P/R[t][1];buf.push(alt(t,f));if(buf.length>n)buf.shift()};
const pinta=()=>{cx.clearRect(0,0,w,h);const c=h/2,a=h*.36,r=w-Math.min(w*.12,150)-n*P;cx.beginPath();buf.forEach((v,i)=>cx.lineTo(r+i*P,c-v*a));cx.strokeStyle="#A8DC3C";cx.lineWidth=w<700?5:7;cx.lineJoin=cx.lineCap="round";cx.stroke();cx.beginPath();cx.arc(r+(buf.length-1)*P,c-buf.at(-1)*a,w<700?9:12,0,7);cx.fillStyle="#E6DBC7";cx.fill()};
const mede=()=>{const b=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!b.width)return;w=b.width;h=b.height;cv.width=w*d;cv.height=h*d;cx.setTransform(d,0,0,d,0,0);n=Math.ceil((w-Math.min(w*.12,150))/P)+4;buf=buf.slice(-n);while(buf.length<n)passo();pinta()};
const volta=a=>{if(!vis){roda=0;return}sobra+=Math.min(a-ant,50)*.2;ant=a;while(sobra>=P){sobra-=P;passo()}pinta();roda=requestAnimationFrame(volta)};
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!calmo&&!roda){ant=performance.now();roda=requestAnimationFrame(volta)}}).observe(cv);mede();addEventListener("resize",mede);
// toque na linha: ela responde com o V e o A da logo
$(".mon").addEventListener("click",e=>{const x=Math.round((e.clientX-cv.getBoundingClientRect().left-(w-Math.min(w*.12,150)-n*P))/P)-26,g=[[0,0],[7,.95],[18,-.75],[26,.5],[32,0],[37,0],[45,.8],[56,-1],[61,0]];for(let i=1;i<g.length;i++)for(let k=g[i-1][0];k<=g[i][0];k++){const j=x+k;if(j>=0&&j<buf.length)buf[j]=g[i-1][1]+(g[i][1]-g[i-1][1])*(k-g[i-1][0])/(g[i][0]-g[i-1][0])}cv.dataset.toques=+(cv.dataset.toques||0)+1;pinta()});
const troca=k=>{if(k!=t)f=0;t=k;$$("[data-t]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t==k));$("[data-nome]").textContent=$(`[data-t=${k}]`).textContent;$("[data-diz]").textContent=R[k][4];liga($("[data-envia]"),`Olá! Vi o site da VidAtiva e quero saber sobre ${R[k][3]}. Como funciona?`);if(calmo){buf=[];while(buf.length<n)passo();pinta()}};
$$("[data-t]").forEach(b=>b.onclick=()=>troca(b.dataset.t));troca(t);
// horário de Birigui
const H={0:null,1:[5,22],2:[5,22],3:[5,22],4:[5,22],5:[5,22],6:[8,12]},ND=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),m=+p.hour+p.minute/60,o=H[d],on=!!o&&m>=o[0]&&m<o[1];
let s;if(on)s=`até as ${o[1]}h de hoje`;else if(o&&m<o[0])s=`abre hoje às ${o[0]}h`;else{let k=1;while(!H[(d+k)%7])k++;s=`abre ${k==1?"amanhã":ND[(d+k)%7]} às ${H[(d+k)%7][0]}h`}
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",on));
$$(".dias li").forEach(l=>{const e=l.dataset.d.split(",").includes(""+d);l.classList.toggle("hoje",e);let j=$(".ja",l);if(e){if(!j){j=document.createElement("i");j.className="ja";$(".sin",l).append(j)}j.style.left=m/24*100+"%"}else j?.remove()})};hora();setInterval(hora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vi");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});$$("[data-v]").forEach(e=>io.observe(e));
