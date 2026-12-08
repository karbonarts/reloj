/* Capa de experiencia: fichas de planetas, "Hoy para ti", índice fijo y app instalable */
(function(){
const lang=()=>window.KL||(()=>{try{return localStorage.getItem('kb-lang')||'es'}catch(e){return 'es'}})();
const PL=[['Mercurio','☿','Mercurio','Mercury','#8ec5ff'],['Venus','♀','Venus','Venus','#7fd8b4'],['Marte','♂','Marte','Mars','#ff7a5c'],['Júpiter','♃','Júpiter','Jupiter','#ffa040'],['Saturno','♄','Saturno','Saturn','#c9a27e']];
const TX={es:{hoy:'Hoy para ti',pasa:(p,h,t)=>`${p} pasa por tu casa ${h}, la de ${t}.`,mueve:'Lo que más te mueve:',leer:'Leer',nada:'Hoy no hay aspectos activos fuertes: buen día para observar.',nav:[['rueda','Rueda'],['aspectos','Aspectos'],['fechas','Fechas'],['diario','Diario'],['claves','Claves'],['mes','Mes a mes'],['carta','Tu carta']],el:'Elige tránsito'},
 en:{hoy:'Today for you',pasa:(p,h,t)=>`${p} moves through your house ${h}, ${t}.`,mueve:'What moves you most:',leer:'Read',nada:'No strong aspects active today: a good day to observe.',nav:[['rueda','Wheel'],['aspectos','Aspects'],['fechas','Dates'],['diario','Journal'],['claves','Keys'],['mes','Month by month'],['carta','Your chart']],el:'Pick a transit'}};
const SEL={rueda:'#v-reloj .wheelwrap',aspectos:'#live',fechas:'#v-reloj .side',diario:'#dbox',claves:'#v-reloj .infosec',mes:'#v-reloj .months',carta:'#v-reloj .natal'};
const $=s=>document.querySelector(s);
function tk(){return window.KTK||'Marte'}

function build(){const R=$('#v-reloj'),cap=$('#capas');if(!R||!cap||$('#uxpl'))return;
  const pl=document.createElement('div');pl.id='uxpl';pl.className='uxpl';pl.setAttribute('role','tablist');
  cap.parentNode.insertBefore(pl,cap);
  const hoy=document.createElement('section');hoy.id='uxhoy';hoy.className='uxhoy';hoy.setAttribute('aria-live','polite');
  cap.parentNode.insertBefore(hoy,cap);
  const nav=document.createElement('nav');nav.id='uxnav';nav.className='uxnav';
  R.insertBefore(nav,R.firstChild);
  paint();
  new MutationObserver(()=>{clearTimeout(build.t);build.t=setTimeout(hoyRender,60)}).observe($('#live'),{childList:true,subtree:true});
  const dt=$('#date');if(dt)new MutationObserver(()=>{clearTimeout(build.t);build.t=setTimeout(hoyRender,60)}).observe(dt,{childList:true,characterData:true,subtree:true});
  window.addEventListener('scroll',spy,{passive:true});window.addEventListener('resize',pos);pos();
}
function paint(){const l=lang(),T=TX[l];
  const pl=$('#uxpl');if(pl)pl.innerHTML=`<span class="uxpll">${T.el}</span>`+PL.map(p=>`<button type="button" role="tab" aria-selected="${tk()==p[0]}" class="${tk()==p[0]?'on':''}" data-k="${p[0]}" style="--c:${p[4]}"><b>${p[1]}︎</b><span>${l=='en'?p[3]:p[2]}</span></button>`).join('');
  pl&&pl.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.k==tk())return;try{sessionStorage.setItem('ktr',b.dataset.k);localStorage.setItem('ktr',b.dataset.k)}catch(e){}b.classList.add('wait');location.reload()});
  const nav=$('#uxnav');if(nav){nav.innerHTML=T.nav.map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('');
    nav.querySelectorAll('button').forEach(b=>b.onclick=()=>{const el=$(SEL[b.dataset.k]);if(!el)return;const y=el.getBoundingClientRect().top+scrollY-offs()-8;scrollTo({top:y,behavior:'smooth'})})}
  navVis();hoyRender()}
function offs(){let o=0;['header','#tabs','#uxnav'].forEach(s=>{const e=$(s);if(e&&getComputedStyle(e).position=='sticky')o=Math.max(o,e.getBoundingClientRect().bottom)});return o}
function pos(){const t=$('#tabs'),n=$('#uxnav');if(!t||!n)return;n.style.top=Math.round(t.getBoundingClientRect().height+(parseFloat(getComputedStyle(t).top)||0))+'px'}
function navVis(){const nav=$('#uxnav');if(!nav)return;nav.querySelectorAll('button').forEach(b=>{const el=$(SEL[b.dataset.k]);b.hidden=!el||el.hidden||el.offsetParent===null||!el.textContent.trim()&&b.dataset.k!='rueda'})}
function spy(){const nav=$('#uxnav');if(!nav||$('#v-reloj').hidden)return;const o=offs()+40;let cur=null;
  nav.querySelectorAll('button:not([hidden])').forEach(b=>{const el=$(SEL[b.dataset.k]);if(el&&el.getBoundingClientRect().top<=o)cur=b});
  nav.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===cur));
  if(cur&&spy.last!==cur){spy.last=cur;const r=cur.getBoundingClientRect(),nr=nav.getBoundingClientRect();if(r.left<nr.left||r.right>nr.right)nav.scrollTo({left:cur.offsetLeft-24,behavior:'smooth'})}}
function hoyRender(){const box=$('#uxhoy');if(!box)return;const l=lang(),T=TX[l];
  const ts=[...document.querySelectorAll('#wheel text')];let h='',topic='';ts.forEach((t,i)=>{const m=t.textContent.match(/^(?:casa|house) ([IVX]+)$/);if(m&&!h){h=m[1];topic=(ts[i+1]&&ts[i+1].textContent)||''}});
  const name=(PL.find(p=>p[0]==tk())||PL[2])[l=='en'?3:2];
  let best=null;document.querySelectorAll('#live .chip').forEach(c=>{const v=parseInt((c.querySelector('.pct')||{}).textContent)||0;if(!best||v>best.v)best={v,c}});
  const d=($('#date')||{}).textContent||'';
  let o=`<div class="uxh1"><span class="eye">${T.hoy}</span><small>${d}</small></div>`;
  if(h)o+=`<p>${T.pasa(name,h,topic)}</p>`;
  if(best){const ct=(best.c.querySelector('.ct')||{}).textContent||'';o+=`<p class="uxtop"><span>${T.mueve} <b>${ct.replace(/ en tránsito| in transit|^Transiting /g,'')}</b></span><span class="uxr"><b class="pct">${best.v}%</b><button type="button" class="uxgo">${T.leer}</button></span></p>`}
  else o+=`<p class="uxtop">${T.nada}</p>`;
  box.innerHTML=o;
  const g=box.querySelector('.uxgo');if(g&&best)g.onclick=()=>best.c.click();
  navVis()}
// re-pintar al cambiar de idioma o de vista
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.langs button,#tabs button,#capas input'))setTimeout(()=>{paint();pos();spy()},80)});
const iv=setInterval(()=>{if($('#live')&&$('#live').children.length){clearInterval(iv);build()}},300);
// app instalable
if('serviceWorker' in navigator&&location.protocol=='https:')addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
})();
