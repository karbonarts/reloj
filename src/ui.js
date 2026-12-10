// Formulario del demo: ciudad, cálculo y arranque del reloj
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WA='525537170296';
// Liga de pago de Mercado Pago ($500 MXN). Mientras esté vacía, el botón abre WhatsApp.
const PAY='https://mpago.la/1V4QCzL';
// Cupones (guardados como huella, no como texto). Para agregar más, pídelo a Claude.
const CUP=["o01pzn3jc5","5o4atl5syy","11g57m3c1kl","21a2orltan2","1y4oruxcj1d","kg0yuag5hx","1382v8ii4d9","b6i25zyk15","16us78geczh","1y675og8j2b"];
const cyrb=(str,seed=7)=>{let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507);h1^=Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507);h2^=Math.imul(h1^(h1>>>13),3266489909);return (4294967296*(2097151&h2)+(h1>>>0)).toString(36)};
let UNL=false;try{UNL=localStorage.getItem('kb-cupon')==='1'}catch(e){}
window.KUnlocked=()=>UNL;
const ROM=KApp.ROM, PN=KApp.PNAME, MES=KApp.MES;
let L=((navigator.language||'es').slice(0,2)==='en')?'en':'es';
try{const s=localStorage.getItem('kb-lang');if(s)L=s}catch(e){}
window.KL=L;
const T={
 es:{eye:'Karbonarts · reloj de tránsitos',title:'Reloj de <em>tránsitos</em>',
  lead:'Descubre cómo los tránsitos tocan tu carta natal, día por día. Elige el reloj de Mercurio en Sagitario, Venus en Escorpio, Marte en Virgo, Júpiter en Leo o Saturno en Aries, mueve la flecha por el calendario y suma capas: tu retorno solar con su profección, tus progresiones y la temporada de tu vida que más se parece a esta. Escribe tus datos de nacimiento para empezar.',
  name:'Tu nombre (opcional)',date:'Fecha de nacimiento',time:'Hora de nacimiento',notime:'No sé mi hora exacta',city:'Ciudad de nacimiento',bcity:'¿Dónde pasaste tu último cumpleaños? (opcional)',bcityH:'Es para tu retorno solar. Si lo dejas vacío, usamos tu ciudad de nacimiento.',cityPh:'Escribe y elige de la lista',
  go:'Generar mi reloj',priv:'El cálculo se hace en tu navegador. Tus datos no se envían a ningún lado.',
  eAge:'El reloj está disponible solo para personas de 18 años o más.',eDate:'Escribe tu fecha de nacimiento como día/mes/año, por ejemplo 11/02/1980.',eTime:'Escribe tu hora en formato de 24 horas, por ejemplo 13:06, o marca que no la sabes.',hDate:'Día / mes / año',hTime:'Formato de 24 h: la 1:06 pm es 13:06',eCity:'Elige tu ciudad de la lista. Si no aparece, elige la más cercana.',
  edit:'Cambiar datos',noTimeWarn:'Sin hora exacta: usamos las 12:00. El Ascendente, el Medio Cielo y las casas son aproximados.',
  tab1:'Reloj',tab2:'Temporadas',
  ctaH:'¿Quieres tu reloj completo?',ctaP:'Esta es la versión automática. En la versión completa, JC lee tu carta a mano: resúmenes en lenguaje sencillo, el tránsito más parecido explicado, los eclipses y lo que estos cruces han movido en la historia.',ctaB:'Pídelo por WhatsApp',
  sumEye:'Tu temporada en resumen',sumH:'Marte en Virgo en tu carta',sumGo:'Ver mi reloj',sumBtn:'✦ Ver el resumen de tu temporada',
  payH:'¿Quieres conocer tu reloj completo?',payP:'Entiende tus ciclos de mejor manera conociendo cómo este tránsito te ha afectado en el\u00a0pasado.',payB:'Suscríbete',payNote:'$500 MXN · pago con Mercado\u00a0Pago',payNoteWa:'$500 MXN',cupB:'Tengo un cupón',cupL:'Cupón de acceso',cupHint:'Por ahora, el reloj se abre solo con un cupón de Karbonarts.',cupNeed:'Escribe tu cupón de acceso para generar tu reloj.',cupOn:'✓ Cupón activo',cupPh:'Escribe tu cupón',cupGo:'Abrir',cupBad:'Ese cupón no es válido. Revisa que esté bien escrito.',cupOk:'Listo, tu reloj completo está abierto.',
  foot:'José Carlos Barranco Ávila · Karbonarts · Casas Placidus · zodiaco tropical'},
 en:{eye:'Karbonarts · transit clock',title:'Transit <em>clock</em>',
  lead:'Discover how the transits touch your natal chart, day by day. Choose the Mercury in Sagittarius, Venus in Scorpio, Mars in Virgo, Jupiter in Leo or Saturn in Aries clock, move the pointer across the calendar and add layers: your solar return with its profection, your progressions and the season of your life most like this one. Enter your birth data to begin.',
  name:'Your name (optional)',date:'Date of birth',time:'Time of birth',notime:'I don\'t know my exact time',city:'City of birth',bcity:'Where did you spend your last birthday? (optional)',bcityH:'It is for your solar return. If you leave it empty, we use your city of birth.',cityPh:'Type and pick from the list',
  go:'Create my clock',priv:'The calculation happens in your browser. Your data is not sent anywhere.',
  eAge:'The clock is available only to people aged 18 or older.',eDate:'Enter your date of birth as day/month/year, for example 11/02/1980.',eTime:'Enter your time in 24-hour format, for example 13:06, or tick that you don\'t know it.',hDate:'Day / month / year',hTime:'24-hour format: 1:06 pm is 13:06',eCity:'Pick your city from the list. If it is not there, pick the closest one.',
  edit:'Change details',noTimeWarn:'No exact time: we use 12:00. The Ascendant, Midheaven and houses are approximate.',
  tab1:'Clock',tab2:'Seasons',
  ctaH:'Want your full clock?',ctaP:'This is the automatic version. In the full version, JC reads your chart by hand: plain-language summaries, the closest past transit explained, the eclipses and what these crossings have stirred in history.',ctaB:'Ask on WhatsApp',
  sumEye:'Your season at a glance',sumH:'Mars in Virgo in your chart',sumGo:'See my clock',sumBtn:'✦ See your season summary',
  payH:'Want to see your full clock?',payP:'Understand your cycles better by seeing how this transit has touched you in the\u00a0past.',payB:'Subscribe',payNote:'$500 MXN · paid through Mercado\u00a0Pago',payNoteWa:'$500 MXN',cupB:'I have a coupon',cupL:'Access coupon',cupHint:'For now, the clock opens only with a Karbonarts coupon.',cupNeed:'Enter your access coupon to generate your clock.',cupOn:'✓ Coupon active',cupPh:'Enter your coupon',cupGo:'Unlock',cupBad:'That coupon is not valid. Check that it is typed correctly.',cupOk:'Done, your full clock is unlocked.',
  foot:'José Carlos Barranco Ávila · Karbonarts · Placidus houses · tropical zodiac'}};
// ciudades
const C=KCITIES, norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const ALIAS={'ciudad de mexico':'Mexico City','cdmx':'Mexico City','df':'Mexico City','nueva york':'New York City','new york':'New York City','londres':'London','paris':'Paris','roma':'Rome','munich':'Munich','múnich':'Munich','moscu':'Moscow','pekin':'Beijing','tokio':'Tokyo','ginebra':'Geneva','lisboa':'Lisbon','varsovia':'Warsaw','atenas':'Athens','estambul':'Istanbul','el cairo':'Cairo','berlin':'Berlin','viena':'Vienna','bruselas':'Brussels','copenhague':'Copenhagen','estocolmo':'Stockholm','toronto':'Toronto','montreal':'Montréal','los angeles':'Los Angeles','san francisco':'San Francisco','guadalajara':'Guadalajara','monterrey':'Monterrey'};
const IDX=C.c.map(r=>norm(r[0]));
let chosen=null, hl=-1, list=[], chosen2=null, list2=[];
function search(q){q=norm(q.trim());if(q.length<2)return[];const al=ALIAS[q];const out=[];
  C.c.forEach((r,i)=>{const n=IDX[i];if((al&&r[0]===al)||n.startsWith(q))out.push(i)});
  if(out.length<8)C.c.forEach((r,i)=>{if(!out.includes(i)&&IDX[i].includes(q))out.push(i)});
  return out.slice(0,8)}
function label(i){const r=C.c[i];return `${r[0]}, ${C.cn[r[1]][L]}`}
function showSug(){const box=$('sug');list=search($('iCity').value);hl=-1;
  box.innerHTML=list.map((i,k)=>{const r=C.c[i];return `<button type="button" data-k="${k}">${esc(r[0])}<small>${esc(C.cn[r[1]][L])}</small></button>`}).join('');
  box.classList.toggle('on',list.length>0)}
function pick(k){const i=list[k];if(i==null)return;chosen=i;$('iCity').value=label(i);$('sug').classList.remove('on')}
function texts(){const t=T[L];$('fEye').textContent=t.eye;$('fTitle').innerHTML=t.title;$('fLead').textContent=t.lead;$('lName').textContent=t.name;$('lDate').textContent=t.date;$('lTime').textContent=t.time;$('hDate').textContent=t.hDate;$('fCup').innerHTML=UNL?`<p class="cupMsg ok">${esc(t.cupOn)}</p>`:`<label class="fld"><span>${esc(t.cupL)}</span><input type="text" id="iCup" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="MARTE-XXXXX"><em class="hint">${esc(t.cupHint)}</em></label>`;$('hTime').textContent=t.hTime;
  $('lNoTime').textContent=t.notime;$('lCity').textContent=t.city;$('lBCity').textContent=t.bcity;$('hBCity').textContent=t.bcityH;$('iBCity').placeholder=t.cityPh;if(chosen2!=null)$('iBCity').value=label(chosen2);$('iCity').placeholder=t.cityPh;$('bGo').textContent=t.go;$('fPriv').textContent=t.priv;$('bEdit').textContent=t.edit;$('footTxt').textContent=t.foot;
  document.querySelectorAll('.langs button').forEach(b=>b.classList.toggle('on',b.dataset.l===L));
  if(chosen!=null)$('iCity').value=label(chosen);
  if(window.KD){renderCta();updWho()}}
function setL(l){L=l;window.KL=l;try{localStorage.setItem('kb-lang',l)}catch(e){}texts();if(window.KD){buildExtras(window.KD);window.KsetLang(l)}}
document.querySelectorAll('.langs button').forEach(b=>b.onclick=()=>setL(b.dataset.l));
$('iCity').addEventListener('input',()=>{chosen=null;showSug()});
$('iCity').addEventListener('keydown',e=>{const b=$('sug').querySelectorAll('button');if(!b.length)return;
  if(e.key==='ArrowDown'){hl=Math.min(b.length-1,hl+1);e.preventDefault()}else if(e.key==='ArrowUp'){hl=Math.max(0,hl-1);e.preventDefault()}else if(e.key==='Enter'&&hl>=0){pick(hl);e.preventDefault();return}else return;
  b.forEach((x,k)=>x.classList.toggle('hl',k===hl))});
$('sug').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.k)});
document.addEventListener('click',e=>{if(!e.target.closest('.city'))$('sug').classList.remove('on');if(!e.target.closest('.city2'))$('sug2').classList.remove('on')});
$('iBCity').addEventListener('input',()=>{chosen2=null;list2=search($('iBCity').value);const box=$('sug2');
  box.innerHTML=list2.map((i,k)=>{const r=C.c[i];return `<button type="button" data-k="${k}">${esc(r[0])}<small>${esc(C.cn[r[1]][L])}</small></button>`}).join('');box.classList.toggle('on',list2.length>0)});
$('sug2').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=list2[+b.dataset.k];if(i==null)return;chosen2=i;$('iBCity').value=label(i);$('sug2').classList.remove('on')});
function maskDate(v){const d=v.replace(/\D/g,'').slice(0,8);return d.length>4?d.slice(0,2)+'/'+d.slice(2,4)+'/'+d.slice(4):d.length>2?d.slice(0,2)+'/'+d.slice(2):d}
function maskTime(v){const d=v.replace(/\D/g,'').slice(0,4);return d.length>2?d.slice(0,2)+':'+d.slice(2):d}
$('iDate').addEventListener('input',e=>{if(e.inputType&&e.inputType.startsWith('delete'))return;e.target.value=maskDate(e.target.value)});
$('iTime').addEventListener('input',e=>{if(e.inputType&&e.inputType.startsWith('delete'))return;e.target.value=maskTime(e.target.value)});
function isoDate(v){const m=v.trim().match(/^(\d{1,2})\D+(\d{1,2})\D+(\d{4})$/);if(!m)return'';const d=+m[1],mo=+m[2],y=+m[3];const dt=new Date(Date.UTC(y,mo-1,d));if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==mo-1||dt.getUTCDate()!==d)return'';return `${y}-${String(mo).padStart(2,'0')}-${String(d).padStart(2,'0')}`}
function isoTime(v){const m=v.trim().match(/^(\d{1,2})\D?(\d{2})$/);if(!m)return'';const h=+m[1],mi=+m[2];if(h>23||mi>59)return'';return `${String(h).padStart(2,'0')}:${m[2]}`}
function showDate(iso){if(!iso)return'';const[y,m,d]=iso.split('-');return `${d}/${m}/${y}`}
$('iNoTime').addEventListener('change',()=>{$('iTime').disabled=$('iNoTime').checked});

window.KMASTER=(()=>{try{return localStorage.getItem('kb-master')==='1'}catch(e){return false}})();
(()=>{const m=/^#m=(.+)$/.exec(location.hash||'');if(m){const c=decodeURIComponent(m[1]).toUpperCase().replace(/[^A-Z0-9]/g,'');history.replaceState(null,'',location.pathname+location.search);if(typeof cyrb==='function'&&cyrb('km:'+c,31)==='1osikdwkhju'&&cyrb('kq:'+c,97)==='2cgbt6sk7wp'){window.KMASTER=true;UNL=true;try{localStorage.setItem('kb-master','1');localStorage.setItem('kb-cupon','1')}catch(e){}try{if(!localStorage.getItem('kb-diario-tok'))fetch((window.KAPI||'https://karbonarts.com/reloj-api/api.php')+'?a=master',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:c})}).then(r=>r.json()).then(j=>{if(j&&j.token){localStorage.setItem('kb-diario-tok',j.token);localStorage.setItem('kb-diario-ai',j.consent_ai?'1':'0');location.reload()}}).catch(()=>{})}catch(e){}}}})();
window.KTK=(()=>{try{const v=(sessionStorage.getItem('ktr')||localStorage.getItem('ktr'));return ['Venus','Mercurio','Júpiter','Saturno'].includes(v)?v:'Marte'}catch(e){return 'Marte'}})();
function compute(inp){
  const r=C.c[inp.city];const tz=C.tz[r[4]];
  const [y,m,d]=inp.date.split('-').map(Number);const [hh,mi]=(inp.noTime?'12:00':inp.time).split(':').map(Number);
  const utc=KEngine.zonedToUtc(y,m,d,hh,mi,tz);
  const N=KEngine.natal(utc,r[2],r[3],KTABS);
  const B=KApp.build(N.natal,N.cusps,KST,KTX);
  try{B.simM=KApp.similar(inp.date,KST.wins,N.natal,N.cusps,'Marte',{a:'2026-11-25',e:'2027-07-15',r:1,rl:160.43,dl:140.93},B.days.map(d=>d.p.Marte[0]))}catch(e){B.simM=null}
  window.KLYctx={utc,r,N,city:inp.city};try{window.KBIRTH={l:label(inp.city),tz:C.tz[r[4]]}}catch(e){}mkLY(inp.bcity);
  const D={natal:B.natal,cusps:B.cusps,days:B.days,events:B.events,months:B.months,tpl:KTX.tpl,inp,city:r,simM:B.simM};
  buildExtras(D);return D}
function mkLY(bc){const {utc,r,N}=window.KLYctx;const sc=bc!=null&&C.c[bc]?C.c[bc]:r;
  const ok=bc!=null&&!!C.c[bc];window.KSRCITY=label(ok?bc:window.KLYctx.city);window.KSRSAME=!ok;window.KSRTZ=C.tz[sc[4]];
  if(window.KSRMAPK!==window.KPERSON){window.KSRMAPK=window.KPERSON;try{window.KSRMAP=JSON.parse(localStorage.getItem('kb-srmap:'+window.KPERSON)||'{}')}catch(e){window.KSRMAP={}}}
  const M=window.KSRMAP||{};
  window.KLY=KLayers.make({birthUtc:utc,lat:r[2],lon:r[3],srLat:sc[2],srLon:sc[3],natal:N.natal,cusps:N.cusps,tabs:KTABS,srFor:y=>{const i=M[y];return i!=null&&C.c[i]?[C.c[i][2],C.c[i][3]]:null}})}
window.KSRCityOf=y=>{const i=window.KSRMAP&&window.KSRMAP[y];if(i!=null&&C.c[i])return {l:label(i),own:true,tz:C.tz[C.c[i][4]]};return {l:window.KSRCITY,own:false,tz:window.KSRTZ}};
window.KsetSRYearCity=(y,i,quiet)=>{const D=window.KD;if(!D)return;const M=window.KSRMAP=window.KSRMAP||{};if(i==null)delete M[y];else M[y]=i;
  try{localStorage.setItem('kb-srmap:'+window.KPERSON,JSON.stringify(M))}catch(e){}
  if(!quiet&&window.KsrSave)window.KsrSave(y,i);const A=quiet?null:window.KkeepPlace&&window.KkeepPlace(y);mkLY(D.inp.bcity);if(window.KresetLY)window.KresetLY();if(A)A()};
window.KcitySearch=q=>search(q).map(i=>({i,l:label(i)}));
window.KsetSRCity=i=>{const D=window.KD;if(!D)return;D.inp.bcity=i;try{localStorage.setItem('kin',JSON.stringify(D.inp))}catch(e){}
  chosen2=i;$('iBCity').value=i==null?'':label(i);mkLY(i);if(window.KredrawLayers)window.KredrawLayers()};
function houseOf(D,l){return KApp.houseOf(D.cusps,l)}
function buildExtras(D){
  // sección de Marte en Virgo con la casa de cada quien
  const hv=houseOf(D,165),inV=Object.keys(D.natal).filter(k=>k!=='ASC'&&k!=='MC'&&Math.floor(D.natal[k].lon/30)===5);
  const H=KTX.tpl.house;D.info={};
  ['es','en'].forEach(l=>{const P=PN[l];const list=inV.map(k=>P[k]);const j=list.length>1?list.slice(0,-1).join(', ')+(l==='es'?' y ':' and ')+list[list.length-1]:list[0];
    const line=(l==='es'?`En tu carta, Virgo cae en tu casa ${ROM[hv]}, la de ${H.es[hv]}. Ahí es donde Marte se pone a trabajar estos meses.`:`In your chart, Virgo falls in your house ${ROM[hv]}, the house of ${H.en[hv]}. That is where Mars gets to work these months.`)+(list.length?(l==='es'?` Ahí naciste con ${j} en Virgo, así que este tránsito te habla de forma muy directa.`:` You were born with ${j} in Virgo, so this transit speaks to you very directly.`):'');
    const I=KTX.info[l];D.info[l]={eye:I.eye,title:I.title,lead:I.lead,items:I.items.map(([t,h])=>[t,h.replace('{{VIRGOHOUSE}}',esc(line))])}});
  D.hist={es:histTexts(D,'es'),en:histTexts(D,'en')};
}
function fmtD(ds,l){const d=new Date(ds+'T12:00:00Z');const m=MES[l][d.getUTCMonth()];return l==='es'?`${d.getUTCDate()} ${m.slice(0,3)} ${d.getUTCFullYear()}`:`${m.slice(0,3)} ${d.getUTCDate()}, ${d.getUTCFullYear()}`}
function shortD(ds,l){const d=new Date(ds+'T12:00:00Z');const m=MES[l][d.getUTCMonth()];return l==='es'?`${d.getUTCDate()} ${m.slice(0,3)}`:`${m.slice(0,3)} ${d.getUTCDate()}`}
function lj(a,l){return a.length>1?a.slice(0,-1).join(', ')+(l==='es'?' y ':' and ')+a[a.length-1]:(a[0]||'')}
function simText(sim,l,TK,yrs,gap){const P=PN[l],es=l==='es',pl=es?PNAME_ES[TK]:PNAME_EN[TK];const parts=[];
  if(sim){if(sim.shared.length){const nm=sim.shared.map(k=>k==='ASC'?(es?'tu Ascendente':'your Ascendant'):k==='MC'?(es?'tu Medio Cielo':'your Midheaven'):(es?'tu '+P[k]:'your '+P[k]));parts.push(es?`${pl} tocó los mismos puntos de tu carta que toca ahora: ${lj(nm,l)}`:`${pl} touched the same points of your chart it touches now: ${lj(nm,l)}`)}
    if(sim.same.includes('Saturno'))parts.push(es?`Saturno estaba en tu casa ${ROM[sim.hsat]}, igual que hoy`:`Saturn was in your house ${ROM[sim.hsat]}, just like today`);
    if(sim.same.includes('Júpiter'))parts.push(es?`Júpiter estaba en tu casa ${ROM[sim.hjup]}, igual que hoy`:`Jupiter was in your house ${ROM[sim.hjup]}, just like today`);
    if(sim.prof)parts.push(es?`vivías el mismo año de profección, el de tu casa ${ROM[sim.prof]}`:`you were in the same profection year, your house ${ROM[sim.prof]}`)}
  const head=es?`De todas tus temporadas, la que más se parece a esta en tu propia carta es la de ${yrs}, hace ${gap} años.`:`Of all your seasons, the one that most resembles this one in your own chart is ${yrs}, ${gap} years ago.`;
  const pj=parts.length>1?parts.slice(0,-1).join('; ')+(es?'; y ':'; and ')+parts[parts.length-1]:(parts[0]||'');
  return head+(parts.length?(es?' Entonces ':' Back then ')+pj+'.':(es?' Es la que mejor repite el recorrido del tránsito.':' It is the one that best repeats the path of the transit.'))+(es?' Por eso no es la misma para todas las personas: depende de tu carta.':' That is why it is not the same for everyone: it depends on your chart.')}
const PNAME_ES={Marte:'Marte',Venus:'Venus',Mercurio:'Mercurio','Júpiter':'Júpiter',Saturno:'Saturno'},PNAME_EN={Marte:'Mars',Venus:'Venus',Mercurio:'Mercury','Júpiter':'Jupiter',Saturno:'Saturn'};
function histTexts(D,l){
  const birth=D.inp.date, S=KApp.seasons(birth,KST), hv=houseOf(D,165), H=KTX.tpl.house[l], P=PN[l];
  const ageAt=ds=>{const [by,bm,bd]=birth.split('-').map(Number);const [y,m,d]=ds.split('-').map(Number);return Math.max(0,y-by-((m<bm||(m===bm&&d<bd))?1:0))};
  const rows=S.life.map(w=>({a:fmtD(w.a<birth?birth:w.a,l),e:fmtD(w.e,l),age:ageAt(w.a<birth?birth:w.a),r:w.rx,y:w.a.slice(0,4)===w.e.slice(0,4)?w.a.slice(0,4):w.a.slice(0,4)+'–'+w.e.slice(2,4),key:w.a}));
  const inV=Object.keys(D.natal).filter(k=>k!=='ASC'&&k!=='MC'&&Math.floor(D.natal[k].lon/30)===5).map(k=>P[k]);
  const longnote={};let match=null;const sim=D.simM;const b=sim?sim.w:S.best;
  if(b){const bornIn=b.a<=birth&&birth<=b.e;const yrs=b.a.slice(0,4)+(l==='es'?' a ':' to ')+b.e.slice(0,4);const gap=2027-+b.a.slice(0,4);
    longnote[b.a.slice(0,4)]=bornIn?(l==='es'?'El cielo con el que naciste, y la más parecida a este tránsito.':'The sky you were born under, and the closest match to this transit.'):(l==='es'?'La más parecida a este tránsito.':'The closest match to this transit.');
    const SG=KApp.SIGNS[l],deg=x=>`${Math.floor(x%30)}° ${SG[Math.floor(x/30)]}`;
    const cr=[[l==='es'?'Entra en Virgo':'Enters Virgo',fmtD(b.a,l),fmtD('2026-11-25',l)]];if(b.r)cr.push([l==='es'?'Se pone retrógrado':'Turns retrograde',shortD(b.rd,l)+' · '+deg(b.rl),shortD('2027-01-10',l)+' · '+deg(160.43)]);
    if(b.leo)cr.push([l==='es'?'Regresa a Leo':'Back to Leo',shortD(b.back,l),shortD('2027-02-21',l)]);
    if(b.r)cr.push([l==='es'?'Retoma su paso directo':'Turns direct',shortD(b.dd,l)+' · '+deg(b.dl),shortD('2027-04-01',l)+' · '+deg(140.93)]);
    if(b.leo&&b.ret)cr.push([l==='es'?'Vuelve a Virgo':'Returns to Virgo',shortD(b.ret,l),shortD('2027-05-14',l)]);
    cr.push([l==='es'?'Sale de Virgo':'Leaves Virgo',shortD(b.e,l),shortD('2027-07-15',l)]);
    match={eye:l==='es'?'La más parecida':'The closest match',title:(bornIn?(l==='es'?'El cielo con el que naciste, ':'The sky you were born under, '):'')+yrs,
      text:simText(sim,l,'Marte',yrs,gap)+(bornIn?(l==='es'?' Y naciste justo en ella: este tránsito repite el cielo de tu nacimiento.':' And you were born right in it: this transit repeats the sky of your birth.'):''),
      cols:['',yrs,'2026'+(l==='es'?' a ':' to ')+'2027'],rows:cr,
      why:l==='es'?`Por eso esta temporada funciona como un eco: lo que se movió entonces en tu casa ${ROM[hv]}, la de ${H[hv]}, puede volver a aparecer, ahora con la experiencia que tienes hoy.`:`That is why this season works as an echo: what moved back then in your house ${ROM[hv]}, the house of ${H[hv]}, may come back, now with the experience you have today.`};}
  if(rows.length&&rows[0].key<=birth&&!longnote[rows[0].key.slice(0,4)])longnote[rows[0].key.slice(0,4)]=l==='es'?'El cielo con el que naciste.':'The sky you were born under.';
  const n=rows.length;
  return {tab1:T[l].tab1,tab2:T[l].tab2,eye:'',title:'',lead:'',labels:{},cards:[],
   life:{eye:l==='es'?'En tu propia vida':'In your own life',title:l==='es'?'Tus temporadas de Marte en Virgo':'Your Mars in Virgo seasons',
    lead:(l==='es'?`Desde que naciste, Marte ha pasado ${n} ${n===1?'vez':'veces'} por Virgo, más o menos cada dos años. Cada paso cruzó tu casa ${ROM[hv]}, la de ${H[hv]}.`:`Since you were born, Mars has moved through Virgo ${n} ${n===1?'time':'times'}, about every two years. Each pass crossed your house ${ROM[hv]}, the house of ${H[hv]}.`)+(inV.length?(l==='es'?` Y como naciste con ${inV.join(', ')} en Virgo, casi todos esos pasos tocaron también esos puntos de tu carta.`:` And since you were born with ${inV.join(', ')} in Virgo, most of those passes also touched those points of your chart.`):'')+(l==='es'?' Mira hacia atrás: ¿qué recuerdas que se movió en tu vida?':' Look back: what do you remember moving in your life?'),
    qs:l==='es'?[`¿Qué pasó en los temas de tu casa ${ROM[hv]}: ${H[hv]}?`,'¿Empezaste un trabajo, una rutina o una disciplina nueva?','¿Tu cuerpo pidió atención: salud, ejercicio, descanso?','¿Hubo un conflicto o una decisión que tuviste que enfrentar?','¿Qué ordenaste, corregiste o dejaste atrás?']:[`What happened in the themes of your house ${ROM[hv]}: ${H[hv]}?`,'Did you start a new job, routine or discipline?','Did your body ask for attention: health, training, rest?','Was there a conflict or a decision you had to face?','What did you organize, correct or leave behind?'],
    qtitle:l==='es'?'Preguntas para recordar':'Questions to help you remember',long:l==='es'?'Estancias largas, con Marte retrógrado':'Long stays, with Mars retrograde',longnote,
    all:l==='es'?`Todos los pasos (${n})`:`All ${n} passes`,age:l==='es'?'edad':'age',retro:l==='es'?'retrógrado':'retrograde',
    close:n?(l==='es'?'El tránsito actual, de noviembre de 2026 a julio de 2027, es el siguiente de esta lista.':'The current transit, from November 2026 to July 2027, is the next one on this list.'):(l==='es'?'Este es tu primer Marte en Virgo largo: lo que empieces ahora marca el tono de los siguientes.':'This is your first long Mars in Virgo: what you start now sets the tone for the next ones.'),
    match,rows}};
}

// ===== Extras del modo Venus: info y temporadas =====
function buildVenusExtras(D,V){
  const hs=houseOf(D,225),P0=PN;const out={info:{},hist:{}};
  ['es','en'].forEach(l=>{const P=P0[l],H=KTX.tpl.house[l],es=l==='es';
    const inS=Object.keys(D.natal).filter(k=>k!=='ASC'&&k!=='MC'&&Math.floor(D.natal[k].lon/30)===7).map(k=>P[k]);
    const line=(es?`En tu carta, Escorpio cae en tu casa ${ROM[hs]}, la de ${H[hs]}. Ahí es donde Venus revisa lo que amas y lo que vales estos meses.`:`In your chart, Scorpio falls in your house ${ROM[hs]}, the house of ${H[hs]}. That is where Venus reviews what you love and what you are worth these months.`)+(inS.length?(es?` Naciste con ${lj(inS,l)} en Escorpio, así que este tránsito te habla de forma muy directa.`:` You were born with ${lj(inS,l)} in Scorpio, so this transit speaks to you very directly.`):'');
    const I=VINFO[l];out.info[l]={eye:I.eye,title:I.title,lead:I.lead,items:I.items.map(([t,h])=>[t,h.replace('{{SCOHOUSE}}',esc(line))])};
    out.hist[l]=histTextsV(D,l,V,hs)});
  return out}
function histTextsV(D,l,sim,hs){const es=l==='es',H=KTX.tpl.house[l],birth=D.inp.date;
  const ageAt=ds=>{const [by,bm,bd]=birth.split('-').map(Number);const [y,m,d]=ds.split('-').map(Number);return Math.max(0,y-by-((m<bm||(m===bm&&d<bd))?1:0))};
  const life=KSTV.wins.filter(w=>w.e>birth);
  const rows=life.map(w=>({a:fmtD(w.a<birth?birth:w.a,l),e:fmtD(w.e,l),age:ageAt(w.a<birth?birth:w.a),r:w.rx,y:w.a.slice(0,4)===w.e.slice(0,4)?w.a.slice(0,4):w.a.slice(0,4)+'–'+w.e.slice(2,4),key:w.a}));
  const longnote={};let match=null;const b=sim&&sim.w;
  if(b){const bornIn=b.a<=birth&&birth<=b.e;const yrs=b.a.slice(0,4)===b.e.slice(0,4)?b.a.slice(0,4):b.a.slice(0,4)+(es?' a ':' to ')+b.e.slice(0,4);const gap=2026-+b.a.slice(0,4);
    longnote[b.a.slice(0,4)]=bornIn?(es?'El cielo con el que naciste, y la más parecida en tu carta.':'The sky you were born under, and the closest match in your chart.'):(es?'La más parecida en tu carta.':'The closest match in your chart.');
    const SG=KApp.SIGNS[l],deg=x=>`${Math.floor(x%30)}° ${SG[Math.floor(x/30)]}`;
    const cr=[[es?'Entra en Escorpio':'Enters Scorpio',fmtD(b.a,l),fmtD('2026-09-10',l)]];
    if(b.r)cr.push([es?'Se pone retrógrada':'Turns retrograde',shortD(b.rd,l)+' · '+deg(b.rl),shortD('2026-10-03',l)+' · '+deg(218.49)]);
    if(b.lib)cr.push([es?'Regresa a Libra':'Back to Libra',shortD(b.back,l),shortD('2026-10-25',l)]);
    if(b.r)cr.push([es?'Retoma su paso directo':'Turns direct',shortD(b.dd,l)+' · '+deg(b.dl),shortD('2026-11-13',l)+' · '+deg(202.86)]);
    if(b.lib&&b.ret)cr.push([es?'Vuelve a Escorpio':'Returns to Scorpio',shortD(b.ret,l),shortD('2026-12-04',l)]);
    cr.push([es?'Sale de Escorpio':'Leaves Scorpio',shortD(b.e,l),shortD('2027-01-07',l)]);
    match={eye:es?'La más parecida':'The closest match',title:(bornIn?(es?'El cielo con el que naciste, ':'The sky you were born under, '):'')+yrs,
      text:simText(sim,l,'Venus',yrs,gap)+(bornIn?(es?' Y naciste justo en ella.':' And you were born right in it.'):''),
      cols:['',yrs,'2026'+(es?' a ':' to ')+'2027'],rows:cr,
      why:es?`Por eso esta temporada funciona como un eco: lo que se movió entonces en tu casa ${ROM[hs]}, la de ${H[hs]}, y en tus afectos puede volver a aparecer, ahora con la experiencia que tienes hoy.`:`That is why this season works as an echo: what moved back then in your house ${ROM[hs]}, the house of ${H[hs]}, and in your affections may come back, now with the experience you have today.`}}
  if(rows.length&&rows[0].key<=birth&&!longnote[rows[0].key.slice(0,4)])longnote[rows[0].key.slice(0,4)]=es?'El cielo con el que naciste.':'The sky you were born under.';
  const n=rows.length,nr=rows.filter(r=>r.r).length;
  return {tab1:T[l].tab1,tab2:T[l].tab2,eye:'',title:'',lead:'',labels:{},cards:[],
   life:{eye:es?'En tu propia vida':'In your own life',title:es?'Tus temporadas de Venus en Escorpio':'Your Venus in Scorpio seasons',
    lead:es?`Desde que naciste, Venus ha pasado ${n} ${n===1?'vez':'veces'} por Escorpio, casi una vez al año, y ${nr} ${nr===1?'de ellas':'de ellas'} con retro, cada ocho años. Cada paso cruzó tu casa ${ROM[hs]}, la de ${H[hs]}.`:`Since you were born, Venus has moved through Scorpio ${n} ${n===1?'time':'times'}, almost once a year, and ${nr} of them with a retrograde, every eight years. Each pass crossed your house ${ROM[hs]}, the house of ${H[hs]}.`,
    qs:es?[`¿Qué pasó en los temas de tu casa ${ROM[hs]}: ${H[hs]}?`,'¿Empezó, se transformó o terminó una relación importante?','¿Cambió tu manera de ganar, gastar o compartir dinero?','¿Viviste celos, una lucha de poder o un secreto que salió a la luz?','¿Qué aprendiste sobre lo que vales y lo que mereces?']:[`What happened in the themes of your house ${ROM[hs]}: ${H[hs]}?`,'Did an important relationship begin, transform or end?','Did the way you earn, spend or share money change?','Did you go through jealousy, a power struggle or a secret coming to light?','What did you learn about your worth and what you deserve?'],
    qtitle:es?'Preguntas para recordar':'Questions to help you remember',long:es?'Estancias largas, con Venus retrógrada':'Long stays, with Venus retrograde',longnote,
    all:es?`Todos los pasos (${n})`:`All ${n} passes`,age:es?'edad':'age',retro:es?'retrógrada':'retrograde',
    close:es?'El tránsito actual, de septiembre de 2026 a enero de 2027, es el siguiente de esta lista.':'The current transit, from September 2026 to January 2027, is the next one on this list.',
    match,rows}}}
// ===== Extras del modo Mercurio: info y temporadas =====
function buildMercuryExtras(D,V){
  const hs=houseOf(D,255);const out={info:{},hist:{}};
  ['es','en'].forEach(l=>{const P=PN[l],H=KTX.tpl.house[l],es=l==='es';
    const h0=houseOf(D,240.2),hx=houseOf(D,269.9);
    const inS=Object.keys(D.natal).filter(k=>k!=='ASC'&&k!=='MC'&&Math.floor(D.natal[k].lon/30)===8).map(k=>P[k]);
    const line=(h0===hx?(es?`En tu carta, Sagitario cae en tu casa ${ROM[h0]}, la de ${H[h0]}. Ahí es donde Mercurio abre tu mente y te pide decir tu verdad estas tres semanas.`:`In your chart, Sagittarius falls in your house ${ROM[h0]}, the house of ${H[h0]}. That is where Mercury opens your mind and asks you to speak your truth these three weeks.`):(es?`En tu carta, Sagitario empieza en tu casa ${ROM[h0]}, la de ${H[h0]}, y termina en tu casa ${ROM[hx]}, la de ${H[hx]}. Ahí es donde Mercurio abre tu mente y te pide decir tu verdad estas tres semanas.`:`In your chart, Sagittarius begins in your house ${ROM[h0]}, the house of ${H[h0]}, and ends in your house ${ROM[hx]}, the house of ${H[hx]}. That is where Mercury opens your mind and asks you to speak your truth these three weeks.`))+(inS.length?(es?` Naciste con ${lj(inS,l)} en Sagitario, así que este tránsito te habla de forma muy directa.`:` You were born with ${lj(inS,l)} in Sagittarius, so this transit speaks to you very directly.`):'');
    const I=MINFO[l];out.info[l]={eye:I.eye,title:I.title,lead:I.lead,items:I.items.map(([t,h])=>[t,h.replace('{{SAGHOUSE}}',esc(line))])};
    out.hist[l]=histTextsM(D,l,V,hs)});
  return out}
function histTextsM(D,l,sim,hs){const es=l==='es',H=KTX.tpl.house[l],birth=D.inp.date;
  const ageAt=ds=>{const [by,bm,bd]=birth.split('-').map(Number);const [y,m,d]=ds.split('-').map(Number);return Math.max(0,y-by-((m<bm||(m===bm&&d<bd))?1:0))};
  const life=KSTM.wins.filter(w=>w.e>birth);
  const rows=life.map(w=>({a:fmtD(w.a<birth?birth:w.a,l),e:fmtD(w.e,l),age:ageAt(w.a<birth?birth:w.a),r:w.r,y:w.a.slice(0,4)===w.e.slice(0,4)?w.a.slice(0,4):w.a.slice(0,4)+'–'+w.e.slice(2,4),key:w.a}));
  const longnote={};let match=null;const b=sim&&sim.w;
  if(b){const bornIn=b.a<=birth&&birth<=b.e;const yrs=b.a.slice(0,4)===b.e.slice(0,4)?b.a.slice(0,4):b.a.slice(0,4)+(es?' a ':' to ')+b.e.slice(0,4);const gap=2026-+b.a.slice(0,4);
    if(b.r)longnote[b.a.slice(0,4)]=bornIn?(es?'El cielo con el que naciste, y la más parecida en tu carta.':'The sky you were born under, and the closest match in your chart.'):(es?'La más parecida en tu carta.':'The closest match in your chart.');
    const SG=KApp.SIGNS[l],deg=x=>`${Math.floor(x%30)}° ${SG[Math.floor(x/30)]}`;
    const cr=[[es?'Entra en Sagitario':'Enters Sagittarius',fmtD(b.a,l),fmtD('2026-12-06',l)]];
    if(b.r)cr.push([es?'Se pone retrógrado':'Turns retrograde',shortD(b.rd,l)+' · '+deg(b.rl),'']);
    if(b.sco)cr.push([es?'Regresa a Escorpio':'Back to Scorpio',shortD(b.back,l),'']);
    if(b.r&&b.dd)cr.push([es?'Retoma su paso directo':'Turns direct',shortD(b.dd,l)+' · '+deg(b.dl),'']);
    if(b.sco&&b.ret)cr.push([es?'Vuelve a Sagitario':'Returns to Sagittarius',shortD(b.ret,l),'']);
    cr.push([es?'Sale de Sagitario':'Leaves Sagittarius',shortD(b.e,l),shortD('2026-12-25',l)]);
    match={eye:es?'La más parecida':'The closest match',title:(bornIn?(es?'El cielo con el que naciste, ':'The sky you were born under, '):'')+yrs,
      text:simText(sim,l,'Mercurio',yrs,gap)+(bornIn?(es?' Y naciste justo en ella.':' And you were born right in it.'):''),
      cols:['',yrs,'2026'],rows:cr,
      why:es?`Por eso esta temporada funciona como un eco: las ideas, los estudios y las conversaciones que se movieron entonces en tu casa ${ROM[hs]}, la de ${H[hs]}, pueden volver a aparecer, ahora con la experiencia que tienes hoy.`:`That is why this season works as an echo: the ideas, studies and conversations that moved back then in your house ${ROM[hs]}, the house of ${H[hs]}, may come back, now with the experience you have today.`}}
  if(rows.length&&rows[0].key<=birth&&!longnote[rows[0].key.slice(0,4)])longnote[rows[0].key.slice(0,4)]=es?'El cielo con el que naciste.':'The sky you were born under.';
  const n=rows.length,nr=rows.filter(r=>r.r).length;
  return {tab1:T[l].tab1,tab2:T[l].tab2,eye:'',title:'',lead:'',labels:{},cards:[],
   life:{eye:es?'En tu propia vida':'In your own life',title:es?'Tus temporadas de Mercurio en Sagitario':'Your Mercury in Sagittarius seasons',
    lead:es?`Desde que naciste, Mercurio ha pasado ${n} ${n===1?'vez':'veces'} por Sagitario, una vez al año, siempre entre finales de octubre y mediados de enero. En ${nr} de esas temporadas hizo una retro cerca y se quedó unos dos meses; en las demás lo cruzó en unas tres semanas, como ahora. Cada paso movió tu casa ${ROM[hs]}, la de ${H[hs]}.`:`Since you were born, Mercury has moved through Sagittarius ${n} ${n===1?'time':'times'}, once a year, always between late October and mid-January. In ${nr} of those seasons it made a retrograde nearby and stayed about two months; in the rest it crossed in about three weeks, as it does now. Each pass stirred your house ${ROM[hs]}, the house of ${H[hs]}.`,
    qs:es?[`¿Qué pasó en los temas de tu casa ${ROM[hs]}: ${H[hs]}?`,'¿Empezaste un estudio, un curso o un proyecto de escritura?','¿Hiciste un viaje que te cambió la manera de ver las cosas?','¿Tuviste una conversación honesta que marcó un antes y un después?','¿Qué creencia tuya cambió o se confirmó?']:[`What happened in the themes of your house ${ROM[hs]}: ${H[hs]}?`,'Did you begin a course of study, a class or a writing project?','Did you take a trip that changed the way you see things?','Did you have an honest conversation that marked a before and after?','Which of your beliefs changed or was confirmed?'],
    qtitle:es?'Preguntas para recordar':'Questions to help you remember',long:es?'Estancias largas, con Mercurio retrógrado':'Long stays, with Mercury retrograde',longnote,
    all:es?`Todos los pasos (${n})`:`All ${n} passes`,age:es?'edad':'age',retro:es?'retrógrado':'retrograde',
    close:es?'El tránsito actual, del 6 al 25 de diciembre de 2026, es el siguiente de esta lista.':'The current transit, from December 6 to 25, 2026, is the next one on this list.',
    match,rows}}}
// ===== Extras de Júpiter y Saturno: info y temporadas =====
function buildSlowExtras(D,V,TK,ST){const C=window.TCFG[TK],s0=C.sign*30;const hs=houseOf(D,s0+15);const out={info:{},hist:{}};
  ['es','en'].forEach(l=>{const P=PN[l],H=KTX.tpl.house[l],es=l==='es';const h0=houseOf(D,s0+0.2),hx=houseOf(D,s0+29.9);
    const inS=Object.keys(D.natal).filter(k=>k!=='ASC'&&k!=='MC'&&Math.floor(D.natal[k].lon/30)===C.sign).map(k=>P[k]);
    const line=(h0===hx?(es?`En tu carta, ${C.sg.es} cae en tu casa ${ROM[h0]}, la de ${H[h0]}. Ahí es donde se juega este tránsito.`:`In your chart, ${C.sg.en} falls in your house ${ROM[h0]}, the house of ${H[h0]}. That is where this transit plays out.`):(es?`En tu carta, ${C.sg.es} empieza en tu casa ${ROM[h0]}, la de ${H[h0]}, y termina en tu casa ${ROM[hx]}, la de ${H[hx]}. Ahí es donde se juega este tránsito.`:`In your chart, ${C.sg.en} begins in your house ${ROM[h0]}, the house of ${H[h0]}, and ends in your house ${ROM[hx]}, the house of ${H[hx]}. That is where this transit plays out.`))+(inS.length?(es?` Naciste con ${lj(inS,l)} en ${C.sg.es}, así que este tránsito te habla de forma muy directa.`:` You were born with ${lj(inS,l)} in ${C.sg.en}, so this transit speaks to you very directly.`):'');
    const I=C.info[l];out.info[l]={eye:I.eye,title:I.title,lead:I.lead,items:I.items.map(([t,h])=>[t,h.replace('{{SIGNHOUSE}}',esc(line))])};
    out.hist[l]=histTextsS(D,l,V,hs,TK,ST)});
  return out}
function histTextsS(D,l,sim,hs,TK,ST){const C=window.TCFG[TK],es=l==='es',H=KTX.tpl.house[l],birth=D.inp.date,nm=C.name[l];
  const ageAt=ds=>{const [by,bm,bd]=birth.split('-').map(Number);const [y,m,d]=ds.split('-').map(Number);return Math.max(0,y-by-((m<bm||(m===bm&&d<bd))?1:0))};
  const life=ST.wins.filter(w=>w.e>birth);
  const rows=life.map(w=>({a:fmtD(w.a<birth?birth:w.a,l),e:fmtD(w.e,l),age:ageAt(w.a<birth?birth:w.a),r:w.prev,y:w.a.slice(0,4)===w.e.slice(0,4)?w.a.slice(0,4):w.a.slice(0,4)+'–'+w.e.slice(2,4),key:w.a}));
  const longnote={};let match=null;const b=sim&&sim.w;
  if(b){const bornIn=b.a<=birth&&birth<=b.e;const yrs=b.a.slice(0,4)===b.e.slice(0,4)?b.a.slice(0,4):b.a.slice(0,4)+(es?' a ':' to ')+b.e.slice(0,4);const gap=+C.a.slice(0,4)-+b.a.slice(0,4);
    const SG=KApp.SIGNS[l],deg=x=>`${Math.floor(x%30)}° ${SG[Math.floor(x/30)]}`;
    const cr=[[es?`Entra en ${C.sg.es}`:`Enters ${C.sg.en}`,fmtD(b.a,l),fmtD(C.a,l)]];
    if(b.r)cr.push([es?'Se pone retrógrado':'Turns retrograde',shortD(b.rd,l)+' · '+deg(b.rl),'']);
    if(b.r&&b.dd)cr.push([es?'Retoma su paso directo':'Turns direct',shortD(b.dd,l)+' · '+deg(b.dl),'']);
    cr.push([es?`Sale de ${C.sg.es}`:`Leaves ${C.sg.en}`,shortD(b.e,l),shortD(C.e,l)]);
    match={eye:es?'La más parecida':'The closest match',title:(bornIn?(es?'El cielo con el que naciste, ':'The sky you were born under, '):'')+yrs,
      text:simText(sim,l,TK,yrs,gap)+(bornIn?(es?' Y naciste justo en ella.':' And you were born right in it.'):''),cols:['',yrs,C.a.slice(0,4)],rows:cr,
      why:es?`Por eso esta temporada funciona como un eco: lo que se movió entonces en tu casa ${ROM[hs]}, la de ${H[hs]}, puede volver a aparecer, ahora con la experiencia que tienes hoy.`:`That is why this season works as an echo: what moved back then in your house ${ROM[hs]}, the house of ${H[hs]}, may come back, now with the experience you have today.`}}
  if(rows.length&&rows[0].key<=birth)longnote[rows[0].key.slice(0,4)]=es?'El cielo con el que naciste.':'The sky you were born under.';
  const n=rows.length;
  return {tab1:T[l].tab1,tab2:T[l].tab2,eye:'',title:'',lead:'',labels:{},cards:[],
   life:{eye:es?'En tu propia vida':'In your own life',title:es?`Tus temporadas de ${nm}`:`Your ${nm} seasons`,
    lead:n?(es?`Desde que naciste, ${PNAME_ES[TK]} ha pasado ${n} ${n===1?'vez':'veces'} por ${C.sg.es}. Vuelve ${C.hist.every.es} y se queda ${C.hist.dur.es}. Cada paso movió tu casa ${ROM[hs]}, la de ${H[hs]}.`:`Since you were born, ${PNAME_EN[TK]} has moved through ${C.sg.en} ${n} ${n===1?'time':'times'}. It comes back ${C.hist.every.en} and stays ${C.hist.dur.en}. Each pass stirred your house ${ROM[hs]}, the house of ${H[hs]}.`):(es?`Es la primera vez en tu vida que ${PNAME_ES[TK]} recorre ${C.sg.es}: vuelve ${C.hist.every.es}.`:`This is the first time in your life that ${PNAME_EN[TK]} moves through ${C.sg.en}: it comes back ${C.hist.every.en}.`),
    qs:[(es?`¿Qué pasó en los temas de tu casa ${ROM[hs]}: ${H[hs]}?`:`What happened in the themes of your house ${ROM[hs]}: ${H[hs]}?`)].concat(C.hist.qs[l]),
    qtitle:es?'Preguntas para recordar':'Questions to help you remember',long:C.hist.long[l],longnote,
    all:es?`Todos los pasos (${n})`:`All ${n} passes`,age:es?'edad':'age',retro:es?'regresó al signo anterior':'went back to the previous sign',
    close:es?`El tránsito actual, del ${fmtD(C.a,l)} al ${fmtD(C.e,l)}, es el siguiente de esta lista.`:`The current transit, from ${fmtD(C.a,l)} to ${fmtD(C.e,l)}, is the next one on this list.`,
    match,rows}}}
function updWho(){const D=window.KD;if(!D)return;const r=D.city;$('whoName').textContent=D.inp.name||'';
  $('whoData').textContent=`${fmtD(D.inp.date,L)} · ${D.inp.noTime?(L==='es'?'hora desconocida':'time unknown'):D.inp.time} · ${r[0]}, ${C.cn[r[1]][L]}`}
function payHref(){const D=window.KD;const r=D.city;
  const msg=(L==='es'?`Hola JC, quiero mi reloj completo de Marte en Virgo ($500). Mis datos: ${D.inp.date}, ${D.inp.noTime?'hora desconocida':D.inp.time}, ${r[0]}.`:`Hi JC, I want my full Mars in Virgo clock ($500). My details: ${D.inp.date}, ${D.inp.noTime?'time unknown':D.inp.time}, ${r[0]}.`);
  return PAY||`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`}
function payBox(){const t=T[L];return `<h2>${esc(t.payH)}</h2><p>${esc(t.payP)}</p>${cupBox()}`}
function cupBox(){const t=T[L];return `<div class="cup"><button type="button" class="cupT">${esc(t.cupB)}</button><div class="cupF" hidden><input type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${esc(t.cupPh)}"><button type="button" class="cupGo">${esc(t.cupGo)}</button></div><p class="cupMsg" aria-live="polite"></p></div>`}
function isMaster(c){return cyrb('km:'+c,31)==='1osikdwkhju'&&cyrb('kq:'+c,97)==='2cgbt6sk7wp'}
function tryCup(code){const c=String(code).toUpperCase().replace(/[^A-Z0-9]/g,'');if(!c)return false;if(isMaster(c)){UNL=true;window.KMASTER=true;try{localStorage.setItem('kb-cupon','1');localStorage.setItem('kb-master','1')}catch(e){}return true}if(!CUP.includes(cyrb('kb:'+c)))return false;
  UNL=true;try{localStorage.setItem('kb-cupon','1');localStorage.setItem('kb-cup-code',String(code).toUpperCase().trim())}catch(e){}return true}
function afterUnlock(){if(window.KrenderMonths)window.KrenderMonths();if(window.KD)renderCta()}
document.addEventListener('click',ev=>{const b=ev.target.closest('.cupT');if(b){const f=b.nextElementSibling;f.hidden=!f.hidden;if(!f.hidden)f.querySelector('input').focus();return}
  const g=ev.target.closest('.cupGo');if(g){const box=g.closest('.cup');const ok=tryCup(box.querySelector('input').value);const m=box.querySelector('.cupMsg');m.textContent=ok?T[L].cupOk:T[L].cupBad;m.className='cupMsg '+(ok?'ok':'bad');if(ok&&window.KD)setTimeout(afterUnlock,700)}});
document.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.closest('.cupF')){ev.preventDefault();ev.target.closest('.cupF').querySelector('.cupGo').click()}});
window.KSUMM=l=>{const D=window.KD;if(!D)return null;if(window.TCFG&&window.TCFG[window.KTK]&&window.KDV){const C=window.TCFG[window.KTK],V=window.KDV;let LY=null;if(window.KLY){const td=new Date().toLocaleDateString('en-CA',{timeZone:'America/Mexico_City'});const ref=td<C.a?C.a:td>C.e?C.e:td;LY={a:window.KLY.at(ref)}}return KApp.summaryT(V,V.simV&&V.simV.w,D.inp.date,l,KTX,LY)}if(window.KTK==='Mercurio'&&window.KDV){const V=window.KDV;let LY=null;if(window.KLY){const td=new Date().toLocaleDateString('en-CA',{timeZone:'America/Mexico_City'});const ref=td<'2026-12-06'?'2026-12-06':td>'2026-12-25'?'2026-12-25':td;LY={a:window.KLY.at(ref)}}return KApp.summaryM(V,V.simV&&V.simV.w,D.inp.date,l,KTX,LY)}if(window.KTK==='Venus'&&window.KDV){const V=window.KDV;let LY=null;if(window.KLY){const td=new Date().toLocaleDateString('en-CA',{timeZone:'America/Mexico_City'});const ref=td<'2026-09-10'?'2026-09-10':td>'2027-01-07'?'2027-01-07':td;LY={a:window.KLY.at(ref)}}return KApp.summaryV(V,V.simV&&V.simV.w,D.inp.date,l,KTX,LY)}const S=KApp.seasons(D.inp.date,KST);if(D.simM)S.best=D.simM.w;let LY=null;if(window.KLY){const td=new Date().toLocaleDateString('en-CA',{timeZone:'America/Mexico_City'});const ref=td<'2026-11-25'?'2026-11-25':td>'2027-07-14'?'2027-07-14':td;LY={a:window.KLY.at(ref),z:window.KLY.at('2027-07-14')}}
  return KApp.summary(D,S.best,D.inp.date,l,KTX,LY)};
function renderCta(){const D=window.KD;if(!D)return;const t=T[L];
  if(UNL){$('cta').hidden=true;return}
  $('cta').innerHTML=payBox()+(D.inp.noTime?`<p class="warn" style="margin-top:1.2em">${esc(t.noTimeWarn)}</p>`:'')}
function renderPay(){const box=$('paywall');if(!window.KD||!box)return;box.innerHTML=payBox()}
window.KrenderPay=renderPay;
function start(inp){
  window.KPERSON=[inp.date,inp.noTime?'':inp.time,inp.city].join('|');
  const D=compute(inp);window.KD=D;
  $('intro').hidden=true;$('app').hidden=false;$('tabs').hidden=false;$('bEdit').hidden=false;
  let BD=D;if(window.KTK==='Venus'){const N=window.KLYctx.N;const V=KApp.build(N.natal,N.cusps,KSTV,KTX,'Venus');let sv=null;try{sv=KApp.similar(D.inp.date,KSTV.wins,N.natal,N.cusps,'Venus',{a:'2026-09-10',e:'2027-01-07',r:1,rl:218.49,dl:202.86},V.days.filter(x=>x.d>='2026-09-10').map(x=>x.p.Venus[0]))}catch(e){}
    const VX=buildVenusExtras(D,sv);BD=Object.assign({},D,{days:V.days,events:V.events,months:V.months,info:VX.info,hist:VX.hist,simV:sv});window.KDV=BD}
  else if(window.TCFG&&window.TCFG[window.KTK]){const TK=window.KTK,C=window.TCFG[TK],ST=TK==='Júpiter'?KSTJ:KSTS,N=window.KLYctx.N;const V=KApp.build(N.natal,N.cusps,ST,KTX,TK);let sv=null;
    try{const ds=V.days.filter(x=>x.d>=C.a&&x.d<=C.e&&Math.floor(x.p[TK][0]/30)===C.sign);sv=KApp.similar(D.inp.date,ST.wins,N.natal,N.cusps,TK,{a:C.a,e:C.e,r:1},ds.map(x=>x.p[TK][0]))}catch(e){console.error(e)}
    const VX=buildSlowExtras(D,sv,TK,ST);BD=Object.assign({},D,{days:V.days,events:V.events,months:V.months,info:VX.info,hist:VX.hist,simV:sv});window.KDV=BD}
  else if(window.KTK==='Mercurio'){const N=window.KLYctx.N;const V=KApp.build(N.natal,N.cusps,KSTM,KTX,'Mercurio');let sv=null;try{sv=KApp.similar(D.inp.date,KSTM.wins,N.natal,N.cusps,'Mercurio',{a:'2026-12-06',e:'2026-12-25',r:0},V.days.filter(x=>x.d>='2026-12-06'&&x.d<='2026-12-25').map(x=>x.p.Mercurio[0]))}catch(e){console.error(e)}
    const VX=buildMercuryExtras(D,sv);BD=Object.assign({},D,{days:V.days,events:V.events,months:V.months,info:VX.info,hist:VX.hist,simV:sv});window.KDV=BD}else window.KDV=null;
  updWho();renderCta();boot(BD);window.scrollTo(0,0);
}
$('f').addEventListener('submit',e=>{e.preventDefault();const t=T[L];
  const inp={name:$('iName').value.trim().slice(0,40),date:isoDate($('iDate').value),time:isoTime($('iTime').value),noTime:$('iNoTime').checked,city:chosen,bcity:chosen2};
  if(chosen2==null&&$('iBCity').value.trim()){const s2=search($('iBCity').value);if(s2.length===1)inp.bcity=s2[0];else{$('err').textContent=t.eCity;return}}
  if(!inp.date||inp.date<'1920-01-01'||inp.date>'2026-12-31'){$('err').textContent=t.eDate;return}
  if(!inp.noTime&&!inp.time){$('err').textContent=t.eTime;return}
  {const td=new Date().toLocaleDateString('en-CA',{timeZone:'America/Mexico_City'});const y=+td.slice(0,4)-18;if(inp.date>String(y)+td.slice(4)){$('err').textContent=t.eAge;return}}
  if(inp.city==null){const s=search($('iCity').value);if(s.length===1){inp.city=s[0]}else{$('err').textContent=t.eCity;return}}
  if(!UNL){if(!tryCup(($('iCup')||{}).value||'')){$('err').textContent=($('iCup')&&$('iCup').value.trim())?t.cupBad:t.cupNeed;return}texts()}
  $('err').textContent='';
  try{localStorage.setItem('kin',JSON.stringify(inp))}catch(e){}
  if(window.KD){location.reload();return}
  start(inp)});
$('bEdit').onclick=()=>{try{sessionStorage.setItem('kedit','1')}catch(e){}location.reload()};
texts();
// recuperar datos de esta sesión
let saved=null;try{saved=JSON.parse((localStorage.getItem('kin')||sessionStorage.getItem('kin'))||'null')}catch(e){}
let edit=false;try{edit=sessionStorage.getItem('kedit')==='1';sessionStorage.removeItem('kedit')}catch(e){}
if(saved&&saved.city!=null&&C.c[saved.city]){
  $('iName').value=saved.name||'';$('iDate').value=showDate(saved.date);$('iTime').value=saved.time||'';$('iNoTime').checked=!!saved.noTime;$('iTime').disabled=!!saved.noTime;chosen=saved.city;$('iCity').value=label(chosen);if(saved.bcity!=null&&C.c[saved.bcity]){chosen2=saved.bcity;$('iBCity').value=label(chosen2)}
  if(!edit&&UNL)start(saved);
}

// Pantalla para elegir contraseña nueva desde el enlace del correo
function checkReset(){let tok=null;const m=location.hash.match(/^#reset=([a-f0-9]{64})$/);if(!m)return;tok=m[1];
  try{history.replaceState(null,'',location.pathname+location.search)}catch(e){location.hash=''}
  const es=L==='es';const API=window.KAPI||'https://karbonarts.com/reloj-api/api.php';
  const T=es?{h:'Elige tu contraseña nueva',p1:'Contraseña nueva (mínimo 8 caracteres)',p2:'Repite la contraseña',go:'Guardar contraseña',short:'La contraseña debe tener al menos 8 caracteres.',match:'Las contraseñas no coinciden.',bad:'Este enlace ya no sirve: se usó o pasó más de 1 hora. Pide uno nuevo en "¿Olvidaste tu contraseña?".',net:'No hay conexión con el servidor. Intenta de nuevo.',ok:'Listo, tu contraseña cambió y tu diario ya está abierto en este aparato. Genera tu reloj con tus datos para verlo.',cont:'Continuar'}
    :{h:'Choose your new password',p1:'New password (at least 8 characters)',p2:'Repeat the password',go:'Save password',short:'The password must have at least 8 characters.',match:'The passwords do not match.',bad:'This link no longer works: it was used or more than 1 hour passed. Ask for a new one under "Forgot your password?".',net:'No connection with the server. Try again.',ok:'Done, your password changed and your journal is open on this device. Generate your clock with your details to see it.',cont:'Continue'};
  const w=document.createElement('div');w.className='rsov';
  w.innerHTML=`<div class="rsbox"><span class="eye">Karbonarts</span><h2>${T.h}</h2><label class="dfld"><span>${T.p1}</span><input type="password" class="r1" autocomplete="new-password"></label><label class="dfld"><span>${T.p2}</span><input type="password" class="r2" autocomplete="new-password"></label><p class="dmsg"></p><button type="button" class="dgo">${T.go}</button></div>`;
  document.body.appendChild(w);const q=x=>w.querySelector(x);
  q('.dgo').onclick=async()=>{const a=q('.r1').value,b=q('.r2').value,msg=q('.dmsg');msg.className='dmsg';
    if(q('.dgo').dataset.done){w.remove();return}
    if(a.length<8){msg.textContent=T.short;return}if(a!==b){msg.textContent=T.match;return}
    q('.dgo').disabled=true;let j={};try{const r=await fetch(API+'?a=reset',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:tok,password:a})});j=await r.json()}catch(e){j={error:'net'}}
    q('.dgo').disabled=false;
    if(j.token){try{localStorage.setItem('kb-diario-tok',j.token);localStorage.setItem('kb-diario-ai',j.consent_ai?'1':'0')}catch(e){}
      w.querySelectorAll('.dfld').forEach(x=>x.remove());msg.textContent=T.ok;msg.className='dmsg ok';q('.dgo').textContent=T.cont;q('.dgo').dataset.done='1'}
    else msg.textContent=j.error==='password'?T.short:j.error==='net'?T.net:T.bad}}
checkReset();window.addEventListener('hashchange',checkReset);

})();

// ===== Aviso de privacidad: se acepta una vez por aparato =====
(()=>{const K='kb-aviso-1';let ok=false;try{ok=localStorage.getItem(K)==='1'}catch(e){}if(ok)return;
  let lg='es';try{lg=localStorage.getItem('kb-lang')||((navigator.language||'es').slice(0,2)==='en'?'en':'es')}catch(e){}const es=lg!=='en',URL_='https://karbonarts.com/aviso-de-privacidad/';
  const st=document.createElement('style');st.textContent=`.avbg{position:fixed;inset:0;z-index:9999;background:rgba(3,8,6,.82);display:flex;align-items:flex-end;justify-content:center;padding:16px}
.avbox{max-width:520px;width:100%;background:#0d1714;border:1px solid rgba(245,215,110,.4);border-radius:20px;padding:20px 18px;color:#e8e5da;font:400 1rem/1.6 "Unna",Georgia,serif}
.avbox .eye{display:block;font-family:"Roboto Flex",sans-serif;font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:#c9a45c}
.avbox h2{font-weight:400;color:#f5d76e;margin:.3em 0 .5em;font-size:1.4rem}.avbox a{color:#f5d76e}
.avbox button{display:block;width:100%;margin-top:14px;border:0;border-radius:999px;background:#c9a45c;color:#07100d;font:600 1rem "Roboto Flex",sans-serif;padding:12px}`;
  document.head.appendChild(st);
  const bg=document.createElement('div');bg.className='avbg';bg.setAttribute('role','dialog');bg.setAttribute('aria-modal','true');
  bg.innerHTML=`<div class="avbox"><span class="eye">${es?'Aviso de privacidad':'Privacy notice'}</span><h2>${es?'Antes de empezar':'Before you start'}</h2>
  <p>${es?'Tus datos de nacimiento se usan solo para calcular tu reloj y se quedan en este navegador. Si abres tu diario, tus notas se guardan cifradas en el servidor de Karbonarts.':'Your birth data is used only to calculate your clock and stays in this browser. If you open your journal, your notes are stored encrypted on the Karbonarts server.'}</p>
  <p>${es?`Lee el <a href="${URL_}" target="_blank" rel="noopener">aviso de privacidad completo</a> para saber cómo se tratan tus datos y cuáles son tus derechos.`:`Read the <a href="${URL_}" target="_blank" rel="noopener">full privacy notice</a> to learn how your data is handled and what your rights are.`}</p>
  <button type="button">${es?'He leído el aviso y acepto':'I have read the notice and I accept'}</button></div>`;
  bg.querySelector('button').onclick=()=>{try{localStorage.setItem(K,'1')}catch(e){}bg.remove()};
  const add=()=>document.body.appendChild(bg);if(document.body)add();else document.addEventListener('DOMContentLoaded',add)})();
