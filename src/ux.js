/* Capa de experiencia: modo Tránsitos | Tu ciclo, fichas, "Hoy para ti" / "Tu año en una mirada", índice fijo y app instalable */
(function(){
const lang=()=>window.KL||(()=>{try{return localStorage.getItem('kb-lang')||'es'}catch(e){return 'es'}})();
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
const PL=[['Mercurio','☿','Mercurio','Mercury','#8ec5ff'],['Venus','♀','Venus','Venus','#7fd8b4'],['Marte','♂','Marte','Mars','#ff7a5c'],['Júpiter','♃','Júpiter','Jupiter','#ffa040'],['Saturno','♄','Saturno','Saturn','#c9a27e']];
const SG={es:['Aries','Tauro','Géminis','Cáncer','Leo','Virgo','Libra','Escorpio','Sagitario','Capricornio','Acuario','Piscis'],en:['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces']};
const HS={es:['','identidad y comienzos','dinero y recursos','comunicación y entorno','hogar y raíces','creatividad y romance','trabajo y rutinas','pareja y acuerdos','intimidad y transformación','viajes y estudios','carrera y vocación','amistades y proyectos','descanso y espiritualidad'],en:['','identity and beginnings','money and resources','communication and surroundings','home and roots','creativity and romance','work and routines','partnership and agreements','intimacy and transformation','travel and studies','career and calling','friends and projects','rest and spirituality']};
const ROM=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const PN={es:{Sol:'Sol',Luna:'Luna',Mercurio:'Mercurio',Venus:'Venus',Marte:'Marte','Júpiter':'Júpiter',Saturno:'Saturno',Urano:'Urano',Neptuno:'Neptuno','Plutón':'Plutón',ASC:'Ascendente',MC:'Medio Cielo'},en:{Sol:'Sun',Luna:'Moon',Mercurio:'Mercury',Venus:'Venus',Marte:'Mars','Júpiter':'Jupiter',Saturno:'Saturn',Urano:'Uranus',Neptuno:'Neptune','Plutón':'Pluto',ASC:'Ascendant',MC:'Midheaven'}};
const MES={es:['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']};
const TEC=[['sr','#f0a6c8'],['rl','#e6c3a0'],['prof','#f5d76e'],['prog','#b9a7ff'],['lr','#e9ecf2',1],['tlr','#b8e36a',1],['all','#c9a45c']];
const TX={es:{modes:[['tr','Tránsitos','Lo que el cielo de hoy toca en tu carta'],['ciclo','Tu ciclo','La etapa de vida en la que estás']],
  tec:{sr:'Retorno solar',rl:'Retorno lunar',prof:'Profección',prog:'Progresiones',lr:'SLR 1',tlr:'TLR',all:'Todo junto'},
  tecx:{rl:'Cada mes la Luna vuelve al grado donde estaba cuando naciste. Esa carta marca el tono de tu mes.',sr:'La carta de tu cumpleaños. Marca el tono de tu año, de anticumpleaños a anticumpleaños.',prof:'Cada cumpleaños se enciende una casa, en orden. Es igual para todas las personas y dice qué tema manda en tu año.',prog:'Tu carta avanza un día por cada año de vida. Muestra cómo maduras por dentro.',lr:'Tu primer retorno lunar: la carta de tu primer mes de vida. Habla de tus etapas de los 27 a los 55 años.',tlr:'Cada vuelta de la Luna después de nacer equivale a un capítulo de unos dos años de tu vida.',all:'Las técnicas juntas en la misma rueda, para ver dónde coinciden.'},
  hoy:'Hoy para ti',ano:'Tu año en una mirada',pasa:(p,h,t)=>`${p} pasa por tu casa ${h}, la de ${t}.`,mueve:'Lo que más te mueve:',leer:'Leer',nada:'Hoy no hay aspectos activos fuertes: buen día para observar.',
  prof:(h,t)=>`Año de casa ${h} por profección: el tema que manda es ${t}.`,sr:(y,s,c,own)=>own?`Tu retorno solar de ${y}, trazado en ${c}, tiene Ascendente en ${s}.`:`Aún no hay ciudad registrada para tu cumpleaños de ${y}. Si lo pasaste en ${c}, tu retorno tiene Ascendente en ${s}.`,
  pg:(a,b,d,now)=>now?`Tu ${a} progresado se une a tu ${b} natal: está activo, exacto el ${d}.`:`Próxima progresión: tu ${a} progresado se une a tu ${b} natal el ${d}.`,
  pgf:(a,b,d,now)=>now?`Tu ${a} progresada se une a tu ${b} natal: está activa, exacta el ${d}.`:`Próxima progresión: tu ${a} progresada se une a tu ${b} natal el ${d}.`,
  tlr:n=>`Vas en el capítulo ${n} de tus retornos terciarios.`,lr:'Tu primer retorno lunar marca tu etapa de los 27 a los 55 años.',ver:'Ver',hoyb:'Hoy',hintD:'Este retorno usa tu ciudad natal por defecto. Si ya registraste dónde pasaste tu cumpleaños, <button type="button">abre tu diario</button> para cargar tus ciudades.',hintC:'Este retorno usa tu ciudad natal por defecto. Para cambiarla toca Ver y luego Cambiar.',fecha:'Fecha que estás viendo',
  nav:{tr:[['rueda','Rueda'],['aspectos','Aspectos'],['fechas','Fechas'],['diario','Diario'],['claves','Claves'],['mes','Mes a mes'],['carta','Tu carta']],ciclo:[['rueda','Rueda'],['ciclo','Lectura'],['carta','Tu carta']]}},
 en:{modes:[['tr','Transits','What today’s sky touches in your chart'],['ciclo','Your cycle','The life stage you are in']],
  tec:{sr:'Solar return',rl:'Lunar return',prof:'Profection',prog:'Progressions',lr:'SLR 1',tlr:'TLR',all:'All together'},
  tecx:{rl:'Each month the Moon returns to the degree it held at your birth. That chart sets the tone of your month.',sr:'Your birthday chart. It sets the tone of your year, from anti-birthday to anti-birthday.',prof:'Each birthday one house lights up, in order. It is the same for everyone and tells you which theme leads your year.',prog:'Your chart moves one day for each year of life. It shows how you mature inside.',lr:'Your first lunar return: the chart of your first month of life. It speaks of your stages from 27 to 55.',tlr:'Each lap of the Moon after birth equals a chapter of about two years of your life.',all:'All techniques on the same wheel, to see where they meet.'},
  hoy:'Today for you',ano:'Your year at a glance',pasa:(p,h,t)=>`${p} moves through your house ${h}, ${t}.`,mueve:'What moves you most:',leer:'Read',nada:'No strong aspects active today: a good day to observe.',
  prof:(h,t)=>`House ${h} year by profection: the leading theme is ${t}.`,sr:(y,s,c,own)=>own?`Your ${y} solar return, cast in ${c}, has its Ascendant in ${s}.`:`No city saved yet for your ${y} birthday. If you spent it in ${c}, your return has its Ascendant in ${s}.`,
  pg:(a,b,d,now)=>now?`Your progressed ${a} joins your natal ${b}: active now, exact on ${d}.`:`Next progression: your progressed ${a} joins your natal ${b} on ${d}.`,
  tlr:n=>`You are in chapter ${n} of your tertiary returns.`,lr:'Your first lunar return marks your stage from 27 to 55.',ver:'See',hoyb:'Today',hintD:'This return uses your birth city by default. If you already saved where you spent your birthday, <button type="button">open your journal</button> to load your cities.',hintC:'This return uses your birth city by default. To change it, tap See and then Change.',fecha:'Date you are viewing',
  nav:{tr:[['rueda','Wheel'],['aspectos','Aspects'],['fechas','Dates'],['diario','Journal'],['claves','Keys'],['mes','Month by month'],['carta','Your chart']],ciclo:[['rueda','Wheel'],['ciclo','Reading'],['carta','Your chart']]}}};
TX.en.pgf=TX.en.pg;
const SEL={rueda:'#v-reloj .wheelwrap',aspectos:'#live',fechas:'#v-reloj .side',diario:'#dbox',claves:'#v-reloj .infosec',mes:'#v-reloj .months',carta:'#v-reloj .natal',ciclo:'#lyinfo'};
const $=s=>document.querySelector(s);
const tk=()=>window.KTK||'Marte';
const master=()=>!!(window.KCY&&window.KCY.master());
let MODE=ls('kb-modo')||null,TECN=ls('kb-tec')||'sr';
const iso=d=>d.toISOString().slice(0,10);
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/Mexico_City'});
const cyDate=()=>window.KCYD||today();

function build(){const R=$('#v-reloj'),cap=$('#capas');if(!R||!cap||$('#uxpl')||!window.KCY)return;
  if(!MODE){const LY=window.KCY.LY();MODE=LY.tr===false?'ciclo':'tr'}
  if(!master()&&(TECN=='lr'||TECN=='tlr'))TECN='sr';
  const mk=(id,cls,tag)=>{const e=document.createElement(tag||'div');e.id=id;e.className=cls;return e};
  const mode=mk('uxmode','uxmode'),pl=mk('uxpl','uxpl'),tec=mk('uxtec','uxtec'),hoy=mk('uxhoy','uxhoy','section'),cyb=mk('uxcy','uxcy');
  hoy.setAttribute('aria-live','polite');pl.setAttribute('role','tablist');
  [mode,pl,tec,cyb,hoy].forEach(e=>cap.parentNode.insertBefore(e,cap));
  const br=document.querySelector('.topbar .brand span[data-t=h1]');if(br){const u=document.createElement('span');u.id='uxbrand';br.after(u)}
  const nav=mk('uxnav','uxnav','nav');R.insertBefore(nav,R.firstChild);
  apply(true);
  const re=()=>{clearTimeout(build.t);build.t=setTimeout(()=>{if(MODE=='tr')hoyRender()},60)};
  new MutationObserver(re).observe($('#live'),{childList:true,subtree:true});
  new MutationObserver(()=>{if(MODE!='ciclo')return;clearTimeout(build.u);build.u=setTimeout(anoRender,80)}).observe($('#lyinfo'),{childList:true});
  const dt=$('#date');if(dt)new MutationObserver(re).observe(dt,{childList:true,characterData:true,subtree:true});
  window.addEventListener('scroll',spy,{passive:true});window.addEventListener('resize',pos);pos();
}
function layersFor(){
  const o={tr:MODE=='tr',sr:false,rl:false,prog:false,lr:false,tlr:false};if(MODE=='tr')return o;
  if(TECN=='sr'||TECN=='prof')o.sr=true;else if(TECN=='rl')o.rl=true;else if(TECN=='prog')o.prog=true;else if(TECN=='lr')o.lr=true;else if(TECN=='tlr')o.tlr=true;
  else{o.sr=true;o.rl=true;o.prog=true;if(master()){o.lr=true;o.tlr=true}}
  return o}
function apply(first){window.KCYF=MODE=='ciclo'?(TECN=='sr'?'sr':TECN=='prof'?'prof':null):null;
  document.body.classList.toggle('mode-ciclo',MODE=='ciclo');document.body.classList.toggle('mode-tr',MODE=='tr');
  if(MODE=='tr')window.KCYD=null;else if(!window.KCYD)window.KCYD=today();
  const want=layersFor(),LY=window.KCY.LY();
  const same=Object.keys(want).every(k=>k=='tr'?(LY.tr!==false)===want.tr:!!LY[k]===want[k]);
  if(!same||!first||MODE=='ciclo')window.KCY.set(want);
  paint()}
function paint(){const l=lang(),T=TX[l];const ub=$('#uxbrand');if(ub)ub.textContent=T.modes[1][1];
  $('#uxmode').innerHTML=`<div class="uxseg" role="tablist">${T.modes.map(([k,t])=>`<button type="button" role="tab" aria-selected="${MODE==k}" class="${MODE==k?'on':''}" data-m="${k}">${t}</button>`).join('')}</div><p class="uxsub">${T.modes.find(x=>x[0]==MODE)[2]}</p>`;
  $('#uxmode').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.m==MODE)return;MODE=b.dataset.m;ls('kb-modo',MODE);apply();scrollTo({top:0,behavior:'smooth'})});
  const pl=$('#uxpl');pl.innerHTML=PL.map(p=>`<button type="button" role="tab" aria-selected="${tk()==p[0]}" class="${tk()==p[0]?'on':''}" data-k="${p[0]}" style="--c:${p[4]}"><b>${p[1]}︎</b><span>${l=='en'?p[3]:p[2]}</span></button>`).join('');
  pl.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.k==tk())return;ls('ktr',b.dataset.k);try{sessionStorage.setItem('ktr',b.dataset.k)}catch(e){}b.classList.add('wait');location.reload()});
  const tec=$('#uxtec');tec.innerHTML=`<div class="uxtc">${TEC.filter(x=>!x[2]||master()).map(([k,c])=>`<button type="button" class="${TECN==k?'on':''}" data-t="${k}" style="--c:${c}"><i></i>${T.tec[k]}</button>`).join('')}</div><p class="uxsub">${T.tecx[TECN]}</p>`;
  tec.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.t==TECN)return;TECN=b.dataset.t;ls('kb-tec',TECN);apply()});
  cyRender();
  const nav=$('#uxnav');nav.innerHTML=T.nav[MODE].map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('');
  nav.querySelectorAll('button').forEach(b=>b.onclick=()=>{const el=$(SEL[b.dataset.k]);if(!el)return;const y=el.getBoundingClientRect().top+scrollY-offs()-8;scrollTo({top:y,behavior:'smooth'})});
  if(MODE=='tr')hoyRender();else anoRender();navVis()}
function cyRender(){const box=$('#uxcy');if(!box)return;const l=lang(),T=TX[l],d=new Date(cyDate()+'T12:00:00Z');
  box.innerHTML=`<span class="uxcyl">${T.fecha}</span><div class="uxcyr"><button type="button" data-y="-1" aria-label="-1 año">«</button><button type="button" data-mo="-1" aria-label="-1 mes">‹</button><b>${d.getUTCDate()} ${MES[l][d.getUTCMonth()]} ${d.getUTCFullYear()}</b><button type="button" data-mo="1" aria-label="+1 mes">›</button><button type="button" data-y="1" aria-label="+1 año">»</button></div>${cyDate()!=today()?`<button type="button" class="uxcyh">${T.hoyb}</button>`:''}`;
  box.querySelectorAll('button[data-y],button[data-mo]').forEach(b=>b.onclick=()=>{const x=new Date(cyDate()+'T12:00:00Z');if(b.dataset.y)x.setUTCFullYear(x.getUTCFullYear()+ +b.dataset.y);else x.setUTCMonth(x.getUTCMonth()+ +b.dataset.mo);window.KCYD=iso(x);redrawCy()});
  const h=box.querySelector('.uxcyh');if(h)h.onclick=()=>{window.KCYD=today();redrawCy()}}
function redrawCy(){window.KCY.redraw();cyRender();anoRender();navVis()}
function offs(){let o=0;['.topbar','#tabs','#uxnav'].forEach(s=>{const e=$(s);if(e&&getComputedStyle(e).position=='sticky')o=Math.max(o,e.getBoundingClientRect().bottom)});return o}
function pos(){const t=$('#tabs'),n=$('#uxnav');if(!t||!n)return;n.style.top=Math.round(t.getBoundingClientRect().height+(parseFloat(getComputedStyle(t).top)||0))+'px'}
function navVis(){const nav=$('#uxnav');if(!nav)return;nav.querySelectorAll('button').forEach(b=>{const el=$(SEL[b.dataset.k]);b.hidden=!el||el.hidden||el.offsetParent===null||(!el.textContent.trim()&&b.dataset.k!='rueda')})}
function spy(){const nav=$('#uxnav');if(!nav||$('#v-reloj').hidden)return;const o=offs()+40;let cur=null;
  nav.querySelectorAll('button:not([hidden])').forEach(b=>{const el=$(SEL[b.dataset.k]);if(el&&el.getBoundingClientRect().top<=o)cur=b});
  nav.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===cur));
  if(cur&&spy.last!==cur){spy.last=cur;const r=cur.getBoundingClientRect(),nr=nav.getBoundingClientRect();if(r.left<nr.left||r.right>nr.right)nav.scrollTo({left:cur.offsetLeft-24,behavior:'smooth'})}}
function hoyRender(){const box=$('#uxhoy');if(!box||MODE!='tr')return;const l=lang(),T=TX[l];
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
function anoRender(){const box=$('#uxhoy');if(!box||MODE!='ciclo'||!window.KLY)return;const l=lang(),T=TX[l],P=PN[l],ds=cyDate();
  const dd=x=>{const d=new Date(x);return `${d.getUTCDate()} ${MES[l][d.getUTCMonth()]} ${d.getUTCFullYear()}`};
  const rows=[],t=new Date(ds+'T12:00:00Z'),pc=(a,b)=>Math.max(0,Math.min(100,Math.round((t-new Date(a))/(new Date(b)-new Date(a))*100)));
  try{const X=window.KLY.at(ds);const pr=X.prof;let pb=null;try{const [,bm,bd]=window.KD.inp.date.split('-').map(Number);let a=new Date(Date.UTC(t.getUTCFullYear(),bm-1,bd));if(a>t)a=new Date(Date.UTC(t.getUTCFullYear()-1,bm-1,bd));pb=pc(a,new Date(Date.UTC(a.getUTCFullYear()+1,bm-1,bd)))}catch(e){}
    let own=true;const cy=(()=>{try{const o=window.KSRCityOf(X.sr.year);own=o.own;return (o.l||'').split(',')[0]}catch(e){return ''}})();
    rows.push(['sr','#f0a6c8',T.sr(X.sr.year,SG[l][X.sr.ascSign],cy,own)+(!own?'':l=='es'?` La regente de tu año es ${P[['Marte','Venus','Mercurio','Luna','Sol','Mercurio','Venus','Marte','Júpiter','Saturno','Saturno','Júpiter'][X.sr.ascSign]]}.`:` The ruler of your year is ${P[['Marte','Venus','Mercurio','Luna','Sol','Mercurio','Venus','Marte','Júpiter','Saturno','Saturno','Júpiter'][X.sr.ascSign]]}.`),pc(X.sr.start,X.sr.end)]);rows.push(['prof','#f5d76e',T.prof(ROM[pr.house],HS[l][pr.house]),pb])}catch(e){}
  try{const Q=window.KLY.rlAt(t),tz=(window.KSRCityOf&&window.KSRCityOf(Q.year).tz)||'UTC',d0=new Date(Q.utc.toLocaleDateString('en-CA',{timeZone:tz})+'T12:00:00Z');rows.splice(1,0,['rl','#e6c3a0',l=='es'?`Tu retorno lunar del ${d0.getUTCDate()} ${MES.es[d0.getUTCMonth()]} tiene Ascendente en ${SG.es[Q.ascSign]}; la Luna cae en la casa ${ROM[Q.moonH]}, la de ${HS.es[Q.moonH]}.`:`Your lunar return of ${MES.en[d0.getUTCMonth()]} ${d0.getUTCDate()} has its Ascendant in ${SG.en[Q.ascSign]}; the Moon falls in house ${ROM[Q.moonH]}, ${HS.en[Q.moonH]}.`,pc(Q.utc,Q.next)])}catch(e){}
  try{const C=window.KLY.progConj(),t=new Date(ds+'T12:00:00Z');const live=C.filter(c=>new Date(c.enter)<=t&&t<=new Date(c.exit));const nx=C.filter(c=>new Date(c.enter)>t).sort((a,b)=>new Date(a.enter)-new Date(b.enter))[0];const c=live[0]||nx;
    if(c){const fem=l=='es'&&['Luna','Venus'].includes(c.p);rows.push(['prog','#b9a7ff',(fem?T.pgf:T.pg)(P[c.p]||c.p,P[c.n]||c.n,dd((c.exact&&c.exact[0])||c.enter),!!live[0]),live[0]?pc(c.enter,c.exit):null])}}catch(e){}
  if(master())try{const b=new Date(window.KD.inp.date+'T12:00:00Z'),age=(t-b)/31556926e3;if(age>=27&&age<=55)rows.push(['lr','#e9ecf2',T.lr,Math.round((age-27)/28*100)])}catch(e){}
  if(master())try{const n=window.KLY.tlrAt(new Date(ds+'T12:00:00Z'));if(n){let tb=null;try{tb=pc(window.KLY.tlr(n).life,window.KLY.tlr(n+1).life)}catch(e){}rows.push(['tlr','#b8e36a',T.tlr(n),tb])}}catch(e){}
  const d=new Date(ds+'T12:00:00Z');let hint='';try{const X=window.KLY.at(ds);if(!window.KSRCityOf(X.sr.year).own)hint=ls('kb-diario-tok')?T.hintC:T.hintD}catch(e){}
  box.innerHTML=`<div class="uxh1"><span class="eye">${T.ano}</span><small>${d.getUTCDate()} ${MES[l][d.getUTCMonth()]} ${d.getUTCFullYear()}</small></div>`+rows.map(([k,c,t,b])=>`<p class="uxrow" style="--c:${c}"><i></i><span><small class="uxrt">${T.tec[k]||k}</small>${t}${b!=null?`<em class="uxbat"><u><s style="width:${Math.max(3,b)}%"></s></u>${b}% ${l=='es'?'de avance':'complete'}</em>`:''}</span><button type="button" class="uxver" data-t="${k}">${T.ver}</button></p>`).join('')+(hint?`<p class="uxhint">${hint}</p>`:'');
  const hb=box.querySelector('.uxhint button');if(hb)hb.onclick=()=>{const b=document.querySelector('#tabs button[data-v=diario]');if(b)b.click()};
  box.querySelectorAll('.uxver').forEach(b=>b.onclick=()=>{if(TECN!=b.dataset.t){TECN=b.dataset.t;ls('kb-tec',TECN);apply()}setTimeout(()=>{const el=$('#lyinfo');if(el){const y=el.getBoundingClientRect().top+scrollY-offs()-8;scrollTo({top:y,behavior:'smooth'})}},120)})}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.langs button,#tabs button'))setTimeout(()=>{if($('#uxmode'))paint();pos();spy()},80)});
const iv=setInterval(()=>{if($('#live')&&window.KCY&&window.KLY){clearInterval(iv);build()}},300);
if('serviceWorker' in navigator&&location.protocol=='https:')addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
})();
