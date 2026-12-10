/* Taller (experimental y privado): calendario térmico de cruces entre tránsitos y tus cartas natal, revolución solar, SLR y TLR */
(function(){
const lang=()=>{try{return localStorage.getItem('kb-lang')||'es'}catch(e){return 'es'}};
const $=s=>document.querySelector(s);
const ORB=3,ORBS=1,orbOf=tp=>SLOW.includes(tp)?ORBS:ORB;
const TR=['Sol','Mercurio','Venus','Marte','Júpiter','Saturno','Urano','Neptuno','Plutón'];
const PTS=['Sol','Luna','Mercurio','Venus','Marte','Júpiter','Saturno','Urano','Neptuno','Plutón','ASC','MC'];
const SLOW=['Júpiter','Saturno','Urano','Neptuno','Plutón'];
const PW={Sol:.8,Mercurio:.7,Venus:.8,Marte:1,'Júpiter':1.2,Saturno:1.4,Urano:1.2,Neptuno:1.1,'Plutón':1.2};
const ASP={0:'conj',60:'sext',90:'cuad',120:'trig',180:'opos'};
const CH={N:{c:'#f5d76e'},RS:{c:'#f0a6c8'},RL:{c:'#e6c3a0'},TR:{c:'#5ad1e6'},SLR:{c:'#e9ecf2'},TLR:{c:'#b8e36a'},PR:{c:'#b9a7ff'}},TRC='#5ad1e6';
const GLY={Sol:'☉',Luna:'☽',Mercurio:'☿',Venus:'♀',Marte:'♂','Júpiter':'♃',Saturno:'♄',Urano:'♅',Neptuno:'♆','Plutón':'♇',ASC:'AC',MC:'MC'};
const TX={es:{tab:'Taller',eye:'Taller · experimental y privado',h:'Tu calendario térmico',
  lead:'Tránsitos sobre natal, revo, retorno lunar, tránsito, SLR, TLR y progresiones. Cada cuadrito es un día: entre más brillante, más actividad. Toca un día para ver sus contactos.',
  ch:{N:'natal',RS:'revo',RL:'retorno lunar',TR:'tránsito',SLR:'SLR',TLR:'TLR',PR:'prog'},trn:'tránsito',
  legend:'Colores de las cartas',heat:['tranquilo','se mueve','activo','muy activo','máximo'],
  orb:'Orbes: ☉ ☿ ♀ ♂ ±3°; ♃ ♄ ♅ ♆ ♇ ±1°. Natal, revo, retorno lunar (RL) y tránsito: ☌ ⚹ □ △ ☍. SLR, TLR y prog: solo ☌. Prioridad por carta: natal 1 · prog 0.85 · revo 0.7 · RL 0.55 · SLR 0.45 · TLR 0.4 · tránsito 0.3; cada contacto suma el peso de las cartas que toca, por su cercanía a exacto. Los colores comparan los días del mes entre sí; la pila es qué tan cerca está de exacto. El número romano es la casa natal.',
  hot:'Tus grados calientes',hotL:'Son los puntos donde dos o más de tus cartas coinciden. Cuando un tránsito pasa por ahí, se siente más fuerte.',
  top:'Los días más encendidos del mes',day:'Lo que se enciende el',none:'Este día está tranquilo: ningún tránsito toca tus cartas de cerca.',
  asp:{conj:'en conjunción',sext:'en sextil',cuad:'en cuadratura',trig:'en trígono',opos:'en oposición'},prep:{conj:'con',sext:'a',cuad:'a',trig:'a',opos:'a'},
  aspK:{conj:'se junta: el tema se enciende',sext:'abre una oportunidad',cuad:'tensa y empuja a moverte',trig:'fluye y ayuda',opos:'jala hacia dos lados'},
  al:'al',a:'a',y:'y',de:'de',en:'en',retro:'retrógrado',tr:'en tránsito',
  exact:'exacto el',back:'se aleja por ahora; vuelve a ser exacto el',was:'se aleja; fue exacto el',app:'se acerca',sep:'se aleja',ex:'exacto hoy',orbT:o=>`a ${o}° de exacto`,
  pn:{Sol:'Sol',Luna:'Luna',Mercurio:'Mercurio',Venus:'Venus',Marte:'Marte','Júpiter':'Júpiter',Saturno:'Saturno',Urano:'Urano',Neptuno:'Neptuno','Plutón':'Plutón',ASC:'Ascendente',MC:'Medio Cielo'},
  sg:['Aries','Tauro','Géminis','Cáncer','Leo','Virgo','Libra','Escorpio','Sagitario','Capricornio','Acuario','Piscis'],
  mes:['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],dw:['L','M','M','J','V','S','D'],
  cnt:n=>n==1?'1 contacto':n+' contactos',cruce:'cruce de cartas',nota:'Este es un espacio de prueba: los cálculos y los textos pueden cambiar.'},
 en:{tab:'Lab',eye:'Lab · experimental and private',h:'Your heat calendar',
  lead:'Transits over natal, SR, SLR and TLR. Each square is a day: the brighter, the more activity. Tap a day to see its contacts.',
  ch:{N:'natal',RS:'SR',RL:'lunar return',TR:'transit',SLR:'SLR',TLR:'TLR',PR:'prog'},trn:'transit',
  legend:'Chart colors',heat:['calm','stirring','active','very active','peak'],
  orb:'Orbs: ☉ ☿ ♀ ♂ ±3°; ♃ ♄ ♅ ♆ ♇ ±1°. Colors compare the days of the month with each other. The battery shows how close to exact.',
  hot:'Your hot degrees',hotL:'These are the points where two or more of your charts meet. When a transit crosses them, it feels stronger.',
  top:'The hottest days of the month',day:'What lights up on',none:'This day is calm: no transit touches your charts closely.',
  asp:{conj:'conjunct',sext:'sextile',cuad:'square',trig:'trine',opos:'opposite'},prep:{conj:'',sext:'',cuad:'',trig:'',opos:''},
  aspK:{conj:'joins: the theme lights up',sext:'opens an opportunity',cuad:'tenses and pushes you to move',trig:'flows and helps',opos:'pulls two ways'},
  al:'to',a:'to',y:'and',de:'of',en:'in',retro:'retrograde',tr:'in transit',
  exact:'exact on',back:'separating for now; exact again on',was:'separating; was exact on',app:'applying',sep:'separating',ex:'exact today',orbT:o=>`${o}° from exact`,
  pn:{Sol:'Sun',Luna:'Moon',Mercurio:'Mercury',Venus:'Venus',Marte:'Mars','Júpiter':'Jupiter',Saturno:'Saturn',Urano:'Uranus',Neptuno:'Neptune','Plutón':'Pluto',ASC:'Ascendant',MC:'Midheaven'},
  sg:['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'],
  mes:['January','February','March','April','May','June','July','August','September','October','November','December'],dw:['M','T','W','T','F','S','S'],
  cnt:n=>n==1?'1 contact':n+' contacts',cruce:'chart crossing',nota:'This is a test space: calculations and texts may change.'}};
let MON=null,SEL=null,CACHE={};
const n360=x=>((x%360)+360)%360,sepOf=(a,b)=>Math.abs(((a-b+540)%360)-180);
const noon=(y,m,d)=>new Date(Date.UTC(y,m,d,18));
const iso=d=>d.toISOString().slice(0,10);
const DUP=['Luna','Urano','Neptuno','Plutón'];
function charts(d){const K=window.KLY,X=K.at(iso(d)),E=window.KEngine;const out={N:window.KD.natal,RS:(()=>{const o={};for(const k in X.sr.natal)if(!['Urano','Neptuno','Plutón'].includes(k))o[k]=X.sr.natal[k];return o})()};
  const strip=c=>{const o={};for(const k in c)if(!DUP.includes(k))o[k]=c[k];return o};
  try{const b=new Date(window.KD.inp.date+'T12:00:00Z'),age=(d-b)/31556926e3;if(age>=27&&age<=55)out.SLR=strip(K.firstLR().natal)}catch(e){}
  try{out.TLR=strip(K.tlr(K.tlrAt(d)).natal)}catch(e){}
  try{const Q=K.rlAt(d),o={};for(const k in Q.natal)if(!['Luna','Júpiter','Saturno','Urano','Neptuno','Plutón'].includes(k))o[k]=Q.natal[k];out.RL=o}catch(e){}
  try{out.PR=X.prog.p}catch(e){}
  const tr={};TR.forEach(k=>tr[k]={lon:E.bodyLon(k,d)});out.TR=tr;return out}
const FULL=['N','RS','RL','TR'];
const CW={N:1,PR:.85,RS:.7,RL:.55,SLR:.45,TLR:.4,TR:.3};
function dayData(d){const E=window.KEngine,C=charts(d),raw=[];
  for(const tp of TR){const l=C.TR[tp].lon,l2=E.bodyLon(tp,new Date(d.getTime()+864e5)),spd=((l2-l+540)%360)-180;
    for(const cn in C)for(const pt in C[cn]){const P=C[cn][pt];if(!P||P.lon==null)continue;if(!PTS.includes(pt))continue;
      if(cn==='RS'&&pt===tp&&SLOW.includes(tp))continue;
      if(cn==='TR'&&(TR.indexOf(pt)<=TR.indexOf(tp)))continue;
      const s=sepOf(l,P.lon);
      for(const a in ASP){if(!FULL.includes(cn)&&+a!==0)continue;const o=Math.abs(s-a);if(o<=orbOf(tp)){const s2=sepOf(l2,P.lon);raw.push({tp,l,spd,a:ASP[a],ang:+a,cn,pt,plon:P.lon,o,app:Math.abs(s2-a)<o})}}}}
  const grp=[];raw.sort((x,y)=>x.plon-y.plon).forEach(r=>{const g=grp.find(g=>g.tp===r.tp&&g.a===r.a&&g.its.some(i=>sepOf(i.plon,r.plon)<=1.5));if(g)g.its.push(r);else grp.push({tp:r.tp,a:r.a,ang:r.ang,l:r.l,spd:r.spd,its:[r]})});
  let heat=0;grp.forEach(g=>{g.o=Math.min(...g.its.map(i=>i.o));g.app=g.its.find(i=>i.o===g.o).app;g.names=new Set(g.its.map(i=>i.pt)).size;g.nch=new Set(g.its.map(i=>i.cn)).size;
    g.pc=Math.round((1-g.o/orbOf(g.tp))*100);g.cw=[...new Set(g.its.map(i=>i.cn))].reduce((a,c)=>a+CW[c],0);g.w=PW[g.tp]*Math.pow(1-g.o/orbOf(g.tp),2);g.sc=g.w*g.cw;heat+=g.sc});
  grp.sort((a,b)=>b.sc-a.sc);return {d,heat,grp,moon:lunation(d)}}
function lunation(d){const E=window.KEngine,a=new Date(d.getTime()-12*36e5),b=new Date(d.getTime()+12*36e5);
  const el=t=>n360(E.bodyLon('Luna',t)-E.bodyLon('Sol',t)),e1=el(a),e2=el(b);let ph=null;
  if(e1>300&&e2<60)ph='new';else if(e1<180&&e2>=180)ph='full';if(!ph)return null;
  let node=null;try{node=E.natal(d,0,0,window.KD.tabs||undefined).natal.Nodo.lon}catch(e){}
  if(node==null)return {ph};const m=E.bodyLon('Luna',d),dn=Math.min(sepOf(m,node),sepOf(m,node+180));
  return {ph,ecl:ph==='new'?dn<17:dn<11.5}}
function month(y,m){const k=y+'-'+m;if(CACHE[k])return CACHE[k];const n=new Date(Date.UTC(y,m+1,0)).getUTCDate(),days=[];for(let i=1;i<=n;i++)days.push(dayData(noon(y,m,i)));return CACHE[k]=days}
function exactDay(g,plon){const E=window.KEngine;let best=null;const t0=SEL.getTime();for(let k=-40;k<=40;k++){const t=t0+k*864e5,o=Math.abs(sepOf(E.bodyLon(g.tp,new Date(t)),plon)-g.ang);if(!best||o<best.o)best={o,t}}return new Date(best.t)}
function hotDegrees(d){const C=charts(d),it=[];for(const cn in C)for(const pt of PTS)if(C[cn][pt])it.push({cn,pt,lon:C[cn][pt].lon});
  const trivial=['Luna','Saturno','Urano','Neptuno','Plutón'],cl=[];
  it.sort((a,b)=>a.lon-b.lon).forEach(p=>{const c=cl.find(c=>c.some(q=>sepOf(q.lon,p.lon)<=1.2));if(c)c.push(p);else cl.push([p])});
  return cl.filter(c=>new Set(c.map(p=>p.cn)).size>1&&new Set(c.map(p=>p.pt)).size>1||(new Set(c.map(p=>p.cn)).size>1&&!trivial.includes(c[0].pt)&&new Set(c.map(p=>p.pt)).size>1))}
function ptName(i,T,es){const nm=T.pn[i.pt];if(es)return i.cn==='N'?`tu ${nm} natal`:`tu ${nm} ${i.cn==='RS'?'de la revolución solar':'del '+T.ch[i.cn]}`;return i.cn==='N'?`your natal ${nm}`:`your ${T.ch[i.cn]} ${nm}`}
function degTxt(lon,T,es){return `${Math.floor(lon%30)}° ${es?'de ':''}${T.sg[Math.floor(lon/30)]}`}
const SGG=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'],AG={conj:'☌',sext:'⚹',cuad:'□',trig:'△',opos:'☍'},CHL={N:'natal',RS:'revo',RL:'RL',TR:'tránsito',SLR:'SLR',TLR:'TLR',PR:'prog'},VS='︎';
const ROMN=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
function sHouse(lon){const c=window.KD.cusps,sg=Math.floor(lon/30),hs=[];for(let i=0;i<12;i++)if(Math.floor(c[i]/30)===sg)hs.push(i+1);if(!hs.length){for(let i=0;i<12;i++){const a=c[i],b=c[(i+1)%12];if(n360(lon-a)<n360(b-a))return i+1}return 12}let h=hs[0];hs.forEach(x=>{if(lon%30>=c[x-1]%30)h=x});return h}
function grpLine(g,T,es){const R=g.spd<0&&g.tp!=='Sol',deg=l=>`${Math.floor(l%30)}°${SGG[Math.floor(l/30)]}${VS}`;
  const hs=l=>`<span class="thz">${ROMN[sHouse(l)]}</span>`;const head=`<b class="ttr">${GLY[g.tp]}${VS}${R?' ℞':''} ${deg(g.l)}</b>${hs(g.l)} <b class="tag">${AG[g.a]}${VS}</b>`;
  const pts=g.its.map(i=>`<span class="tch" style="--c:${CH[i.cn].c}">${GLY[i.pt]}${VS} ${CHL[i.cn]}</span> <span class="tdeg">${deg(i.plon)}</span>${hs(i.plon)}`).join('<span class="tsep"> · </span>');
  const ex=exactDay(g,g.its.find(i=>i.o===g.o).plon),dd=`${ex.getUTCDate()} ${T.mes[ex.getUTCMonth()].slice(0,3)}`;
  const mv=g.o<.15?(es?'exacto hoy':'exact today'):g.app?`↗ ${es?'exacto':'exact'} ${dd}`:(iso(ex)>iso(SEL)?`↘ ${es?'vuelve exacto':'exact again'} ${dd}`:`↘ ${es?'fue exacto':'was exact'} ${dd}`);
  return `<li class="tli${g.names>1?' cruce':''}"><p class="tln">${head} ${pts}</p><p class="tmeta"><span class="tbat"><i style="width:${Math.max(4,g.pc)}%"></i></span><b>${g.pc}%</b> · ${g.o.toFixed(1)}° · ${mv}</p></li>`}
let MN=0;function houseWheel(sd,T,es){const c=window.KD.cusps,asc=c[0],C=170,r1=150,r0=72,rT=162;
  const ang=l=>Math.PI/180*(180+n360(l-asc)),P=(l,r)=>[C+r*Math.cos(ang(l)),C-r*Math.sin(ang(l))];
  const hh=new Array(13).fill(0);sd.grp.forEach(g=>{const W=g.w*(1+.8*(g.nch-1));new Set(g.its.map(i=>sHouse(i.plon))).forEach(h=>hh[h]+=W);hh[sHouse(g.l)]+=W*.5});
  const mx=Math.max(...hh.slice(1)),mn=Math.min(...hh.slice(1)),lv=h=>{if(mx<=0)return 0;const r=(hh[h]-mn)/((mx-mn)||1);return hh[h]<=0?0:r<.2?0:r<.4?1:r<.6?2:r<.8?3:4};
  let o='';for(let i=0;i<12;i++){const a=c[i],b=c[(i+1)%12],span=n360(b-a),[x1,y1]=P(a,r1),[x2,y2]=P(b,r1),[x3,y3]=P(b,r0),[x4,y4]=P(a,r0),lg=span>180?1:0;
    o+=`<path class="hw h${lv(i+1)}" d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r1},${r1} 0 ${lg} 0 ${x2.toFixed(1)},${y2.toFixed(1)} L${x3.toFixed(1)},${y3.toFixed(1)} A${r0},${r0} 0 ${lg} 1 ${x4.toFixed(1)},${y4.toFixed(1)} Z"/>`;
    const [tx,ty]=P(a+span/2,(r1+r0)/2);o+=`<text class="hwn${lv(i+1)>=4?' dk':''}" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}">${ROMN[i+1]}</text>`}
  for(let i=0;i<12;i++){const [x,y]=P(c[i],r0),[x2,y2]=P(c[i],r1+(i%3===0?14:0));o+=`<line class="hwl${i%3===0?' ax':''}" x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`}
  const E=window.KEngine,used=[];TR.forEach(k=>{let l=E.bodyLon(k,sd.d),rr=rT;used.forEach(u=>{if(sepOf(u,l)<5)rr+=0});const [x,y]=P(l,rT+(used.filter(u=>sepOf(u,l)<6).length*-14));used.push(l);o+=`<text class="hwt" x="${x.toFixed(1)}" y="${y.toFixed(1)}">${GLY[k]}${VS}</text>`});
  const [ax,ay]=P(asc,r1+22);o+=`<text class="hwa" x="${ax.toFixed(1)}" y="${ay.toFixed(1)}">AC</text>`;
  const top=hh.map((v,i)=>[v,i]).slice(1).sort((a,b)=>b[0]-a[0]).filter(x=>x[0]>0).slice(0,3).map(x=>ROMN[x[1]]);
  o+=`<text class="hwc" x="${C}" y="${C-6}">${sd.d.getUTCDate()} ${T.mes[sd.d.getUTCMonth()].slice(0,3)}</text><text class="hwc2" x="${C}" y="${C+14}">${top.join(' · ')}</text>`;
  return `<div class="twheel"><h3 class="tsub">${es?'Casas natales que se encienden':'Natal houses lighting up'}</h3><svg viewBox="-20 -20 380 380" role="img" aria-label="${es?'Casas activas':'Active houses'}">${o}</svg></div>`}
function lvl(h,mx){if(mx<=MN)return 0;const r=(h-MN)/(mx-MN);return r<.2?0:r<.4?1:r<.6?2:r<.8?3:4}
/* Predicciones: cruza lo que escribiste en tu diario con las activaciones de esos días y busca fechas futuras con activaciones parecidas */
const THEMES={es:[['mudanza',/mud(o|é|ó|a|an|amos|ar|anza)\b|casa nueva|depa|departamento|cambio de casa|renta/],['trabajo',/trabaj|chamba|jefe|emple|cliente|oficina|contrat|junta|proyecto|responsable|batuta|cargo|puesto|empresa|negocio|l[ií]der|dirig|equipo/],['encuentros',/conoc[ií]|conozco|presentaron|me present/],['astrología',/carta natal|astrolog|hor[oó]scopo|tr[aá]nsito/],['dinero',/diner|pago|pagu|deuda|ingres|cobr|factur|venta|vend|gast|invers/],['pareja y afectos',/pareja|relaci[oó]n con|novi|amor|cita|ruptura|salir con|andar con|me declar|nos besamos|romp|beso|enamor|ex |mi ex/],['familia',/mam[aá]|pap[aá]|famil|herman|hij|abuel|t[ií][ao]s? /],['salud',/salud|enferm|doctor|m[eé]dic|hospital|dolor|operaci|gripa|cirug/],['viajes',/viaj|vuelo|aeropuerto|hotel|playa|maleta/],['estudio y escritura',/curso|clase|estudi|examen|aprend|libro|escrib|public/],['vida social',/amig|fiesta|evento|reuni|boda|cumple/],['conflictos',/pelea|pele[eé]|discus|conflict|enoj|problema|choque|grit/],['pérdidas y cierres',/muri|falleci|p[eé]rdida|duelo|despedi|cierre|termin/],['creatividad',/cre[eé]|crear|arte|dise[nñ]|podcast|lanz|grab/],['trámites',/tr[aá]mite|abogad|legal|sat\b|notar|firm/],['logros',/premio|logr|ascen|reconoc|[eé]xito|gan[eé]/],['vida interior',/medit|terapia|so[nñ][eé]|ritual|tarot|intuici/]],
 en:[['moving',/mov(e|ed|ing)|new home|apartment|rent/],['work',/work|job|boss|client|office|contract|meeting|project|lead|manag|company|business|team/],['encounters',/\bmet\b|meet/],['astrology',/natal chart|astrolog|horoscope|transit/],['money',/money|pay|debt|income|invoice|sale|sold|spend|invest/],['love',/partner|relationship|dating|date|love|breakup|kiss|ex /],['family',/mom|dad|family|brother|sister|son|daughter|grand/],['health',/health|sick|doctor|hospital|pain|surgery/],['travel',/travel|trip|flight|airport|hotel|beach/],['study and writing',/course|class|study|exam|learn|book|writ|publish/],['social life',/friend|party|event|wedding|birthday/],['conflict',/fight|argu|conflict|angry|problem/],['endings',/died|death|loss|grief|goodbye|ended/],['creativity',/creat|art|design|podcast|launch|record/],['paperwork',/paperwork|lawyer|legal|notary|sign/],['achievements',/award|achiev|promot|recogni|success|won/],['inner life',/meditat|therapy|dream|ritual|tarot|intuit/]]};
const SRCL={es:{dia:'Mi diario',n:'Retorno lunar',l:'Regente del año',q:'Terciaria',p:'Progresión'},en:{dia:'My journal',n:'Lunar return',l:'Year ruler',q:'Tertiary',p:'Progression'}};
let PRED=null,PREDRUN=false,TAB='cal';
function noteList(){const K=window.KDIARY&&window.KDIARY();if(!K)return null;const out=[];
  for(const r in K.dia){const t=K.dia[r];if(t&&/^\d{4}-\d{2}-\d{2}$/.test(r))out.push({d:r,src:'dia',t})}
  for(const r in K.temp){const t=K.temp[r],m=r.match(/^([nlqp])-.*?(\d{8})$/);if(t&&m)out.push({d:m[2].slice(0,4)+'-'+m[2].slice(4,6)+'-'+m[2].slice(6),src:m[1],t})}
  const td=new Date().toLocaleDateString('en-CA');return out.filter(n=>n.d<=td).sort((a,b)=>a.d<b.d?1:-1).slice(0,25)}
function themesOf(t,l){const x=t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');const raw=t.toLowerCase();return THEMES[l].filter(([n,re])=>re.test(raw)||re.test(x)).map(x=>x[0])}
function sigOf(dd){const m=new Map();dd.grp.forEach(g=>g.its.forEach(i=>{const w=CW[i.cn]*PW[g.tp]*(1-i.o/orbOf(g.tp)+.25);const k1=g.tp+'|'+g.a+'|'+i.cn+'|'+i.pt,k2=g.tp+'|'+i.cn+'|'+i.pt,k3=i.cn+'|'+i.pt;
  m.set(k1,Math.max(m.get(k1)||0,w));m.set('~'+k2,Math.max(m.get('~'+k2)||0,w));m.set('^'+k3,Math.max(m.get('^'+k3)||0,w))}));return m}
function simil(a,b){let tot=0,hit=0;for(const [k,w] of a){if(k[0]==='~'||k[0]==='^')continue;tot+=w;const [tp,as,cn,pt]=k.split('|');
  if(b.has(k))hit+=w;else if(b.has('~'+tp+'|'+cn+'|'+pt))hit+=.6*w;else if(b.has('^'+cn+'|'+pt))hit+=.3*w}return tot?hit/tot:0}
function sharedLines(a,b,dd,T,es){const keep=SEL;SEL=dd.d;try{return dd.grp.map(g=>({g,sc:g.its.reduce((m,i)=>Math.max(m,a.has(g.tp+'|'+g.a+'|'+i.cn+'|'+i.pt)?3:a.has('~'+g.tp+'|'+i.cn+'|'+i.pt)?2:a.has('^'+i.cn+'|'+i.pt)?1:0),0)})).filter(x=>x.sc).sort((x,y)=>y.sc-x.sc||y.g.sc-x.g.sc).map(x=>x.g).slice(0,3).map(g=>grpLine(g,T,es)).join('')}finally{SEL=keep}}
function runPred(T,es,done,prog){const notes=noteList();if(!notes||!notes.length){done({notes:notes||[]});return}
  const S=notes.map(n=>{const dd=dayData(new Date(n.d+'T18:00:00Z'));return Object.assign({},n,{sig:sigOf(dd)})});
  const start=new Date();start.setUTCHours(18,0,0,0);const N=180,best=[];let i=0;
  const step=()=>{const end=Math.min(N,i+6);for(;i<end;i++){const d=new Date(start.getTime()+(i+1)*864e5),dd=dayData(d),sg=sigOf(dd);best.push({d,dd,sg,v:S.map(n=>(d-new Date(n.d+'T18:00:00Z'))<45*864e5?0:simil(n.sig,sg))})}
    prog(i,N);if(i<N)setTimeout(step,0);else{const all=[];
      S.forEach((n,j)=>{const vs=best.map(b=>b.v[j]).sort((a,b)=>b-a),thr=Math.max(.25,vs[Math.floor(vs.length*.1)]||0),win=[];
        best.forEach(b=>{const v=b.v[j];if(v<thr)return;const w=win[win.length-1];if(w&&(b.d-w.end)<=1.5*864e5){w.end=b.d;if(v>w.v){w.v=v;w.peak=b}}else win.push({j,start:b.d,end:b.d,v,peak:b})});
        win.sort((a,b)=>b.v-a.v).slice(0,2).forEach(w=>all.push(w))});
      done({notes:S,win:all.sort((a,b)=>a.start-b.start)})}};
  step()}
function predHTML(R,T,es){const l=es?'es':'en';if(!(window.KDIARY&&window.KDIARY().open))return `<p class="lead">${es?'Abre tu diario para que pueda leer lo que escribiste.':'Open your journal so I can read what you wrote.'}</p>`;
  if(!R)return `<p class="lead tprog">${es?'Analizando…':'Analyzing…'}</p>`;
  if(!R.notes.length)return `<p class="lead">${es?'Todavía no hay notas con fecha en tu diario. Escribe en Mi diario, en el retorno lunar o en las etapas del regente, y aquí aparecerán tus predicciones.':'There are no dated notes in your journal yet.'}</p>`;
  const fd=d=>`${d.getUTCDate()} ${T.mes[d.getUTCMonth()].slice(0,3)} ${d.getUTCFullYear()}`,fdi=s=>fd(new Date(s+'T12:00:00Z'));
  const lab=n=>themesOf(n.t,l);const fact=n=>{const f=n.t.split(/[.;:\n]/)[0].trim();return f.length>70?f.slice(0,67)+'…':f};
  const rowLab=n=>{const th=lab(n);return th.length?th.map(esc2).join(' · '):`<span class="pfact">${es?'Hecho del':'Fact from'} ${fdi(n.d)}: “${esc2(fact(n))}”</span>`};
  const rng=w=>`${w.start.getUTCDate()}${+w.end!==+w.start?'–'+(w.end.getUTCMonth()!==w.start.getUTCMonth()?w.end.getUTCDate()+' '+T.mes[w.end.getUTCMonth()].slice(0,3):w.end.getUTCDate()):''} ${T.mes[w.start.getUTCMonth()].slice(0,3)}`;
  const months={};(R.win||[]).forEach(w=>{const k=w.start.getUTCFullYear()*12+w.start.getUTCMonth();(months[k]=months[k]||[]).push(w)});
  const monthHTML=k=>{const ws=months[k].sort((a,b)=>b.v-a.v),y=Math.floor(k/12),m=k%12;const byN={};ws.forEach(w=>{(byN[w.j]=byN[w.j]||{j:w.j,ws:[],v:0}).ws.push(w);byN[w.j].v=Math.max(byN[w.j].v,w.v)});
    const items=Object.values(byN).sort((a,b)=>b.v-a.v),allT=[...new Set(items.flatMap(x=>lab(R.notes[x.j])))],nf=items.filter(x=>!lab(R.notes[x.j]).length).length;
    return `<section class="pmon"><h3>${T.mes[m]} ${y}</h3><p class="pth">${es?'Se activan':'Activated'}: ${allT.map(t=>`<span class="pchip">${esc2(t)}</span>`).join('')}${nf?`<span class="pmore">${allT.length?'+ ':''}${nf} ${es?(nf>1?'hechos que se parecen':'hecho que se parece'):(nf>1?'similar facts':'similar fact')}</span>`:''}</p>
      <ul class="prow">${items.map(x=>`<li><b>${rowLab(R.notes[x.j])}</b><span>${[...x.ws].sort((a,b)=>a.start-b.start).map(rng).join(' · ')}</span><span class="tbat"><i style="width:${Math.round(x.v*100)}%"></i></span><small>${Math.round(x.v*100)}%</small></li>`).join('')}</ul>
      <details class="pglos"><summary>${es?'Glosario de activaciones repetidas':'Glossary of repeating activations'}</summary>${ws.map(w=>{const n=R.notes[w.j];return `<div class="pgi"><p class="psrc"><b>${rng(w)}</b> · ${es?'se parece a':'resembles'} ${fdi(n.d)} · ${SRCL[l][n.src]}: <q>${esc2(n.t.length>200?n.t.slice(0,197)+'…':n.t)}</q></p><ul class="tlist">${sharedLines(n.sig,w.peak.sg,w.peak.dd,T,es)}</ul></div>`}).join('')}</details></section>`};
  return `<p class="lead">${es?`Tomé ${R.notes.length} notas con fecha de tu diario y busqué en los próximos 6 meses los periodos con activaciones parecidas. Son hipótesis: no repiten los hechos, señalan temas que podrían volver.`:`I took ${R.notes.length} dated notes from your journal and searched the next 6 months for periods with similar activations. These are hypotheses.`}</p>${Object.keys(months).length?Object.keys(months).sort((a,b)=>a-b).map(monthHTML).join(''):`<p>${es?'No encontré periodos suficientemente parecidos en los próximos 6 meses.':'No similar enough periods in the next 6 months.'}</p>`}<p class="tnote">${es?'Todo se calcula en tu teléfono con tus notas; nada se manda a otro lado.':'Everything is computed on your device with your notes.'}</p>`}
const esc2=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function wireSubs(box){box.querySelectorAll('.tsubs button').forEach(b=>b.onclick=()=>{TAB=b.dataset.tab;render();window.scrollTo(0,0)})}
function render(){const box=$('#v-taller');if(!box||!window.KLY||!window.KEngine)return;const l=lang(),es=l==='es',T=TX[l];
  const now=new Date();if(!MON)MON={y:now.getFullYear(),m:now.getMonth()};
  const days=month(MON.y,MON.m),mx=Math.max(...days.map(d=>d.heat));MN=Math.min(...days.map(d=>d.heat));
  if(!SEL||SEL.getUTCMonth()!==MON.m||SEL.getUTCFullYear()!==MON.y){const td=days.find(d=>iso(d.d)===now.toLocaleDateString('en-CA'));SEL=(td||days.reduce((a,b)=>b.heat>a.heat?b:a)).d}
  const first=(new Date(Date.UTC(MON.y,MON.m,1)).getUTCDay()+6)%7;
  let cal=T.dw.map(d=>`<span class="tdw">${d}</span>`).join('')+'<span></span>'.repeat(first);
  days.forEach(d=>{const lv=lvl(d.heat,mx),dd=d.d.getUTCDate(),isT=iso(d.d)===now.toLocaleDateString('en-CA');const mo=d.moon,mc=mo?(mo.ecl?' ecl':'')+(mo.ph==='new'?' mnew':' mfull'):'',mg=mo?`<i class="tmg">${mo.ecl?'◐':mo.ph==='new'?'●':'○'}</i>`:'';cal+=`<button type="button" class="tday h${lv}${mc}${iso(d.d)===iso(SEL)?' sel':''}${isT?' today':''}" data-d="${iso(d.d)}" aria-label="${dd} ${T.mes[MON.m]}: ${T.heat[lv]}">${dd}${mg}</button>`});
  const sd=days.find(d=>iso(d.d)===iso(SEL)),slv=lvl(sd.heat,mx);
  const top=[...days].sort((a,b)=>b.heat-a.heat).slice(0,5);
  const hot=hotDegrees(noon(MON.y,MON.m,15));
  const sub=`<div class="tsubs"><button type="button" data-tab="cal" class="${TAB==='cal'?'on':''}">${es?'Calendario térmico':'Heat calendar'}</button><button type="button" data-tab="pred" class="${TAB==='pred'?'on':''}">${es?'Predicciones':'Predictions'}</button></div>`;
  if(TAB==='pred'){box.innerHTML=`<section class="taller"><span class="teye">${T.eye}</span>${sub}<h2 class="sec">${es?'Predicciones desde tu diario':'Predictions from your journal'}</h2><div id="predbox">${predHTML(PRED,T,es)}</div></section>`;wireSubs(box);
    if(!PRED&&!PREDRUN&&window.KDIARY&&window.KDIARY().open){PREDRUN=true;runPred(T,es,r=>{PRED=r;PREDRUN=false;if(TAB==='pred')render()},(i,n)=>{const e=box.querySelector('.tprog');if(e)e.textContent=(es?'Analizando día ':'Analyzing day ')+i+' / '+n+'…'})}return}
  box.innerHTML=`<section class="taller"><span class="teye">${T.eye}</span>${sub}<h2 class="sec">${T.h}</h2><p class="lead">${T.lead}</p>
   <div class="tleg"><span class="tlh">${T.legend}</span>${Object.keys(CH).map(k=>`<span class="tch" style="--c:${CH[k].c}">${T.ch[k]}</span>`).join('')}</div>
   <div class="tmon"><button type="button" data-m="-1" aria-label="-1">‹</button><b>${T.mes[MON.m]} ${MON.y}</b><button type="button" data-m="1" aria-label="+1">›</button></div>
   <div class="tcal">${cal}</div>
   <div class="theat">${T.heat.map((h,i)=>`<span><i class="h${i}"></i>${h}</span>`).join('')}</div><div class="tmoonleg"><span><b class="mk mnew">●</b>${es?'luna nueva':'new moon'}</span><span><b class="mk mfull">○</b>${es?'luna llena':'full moon'}</span><span><b class="mk ecl">◐</b>${es?'eclipse':'eclipse'}</span></div><button type="button" class="ttoday">${es?'Volver a hoy':'Back to today'}</button>
   <p class="torb">${T.orb}</p>
   <div class="tdaybox"><h3>${T.day} ${SEL.getUTCDate()} ${es?'de ':''}${T.mes[SEL.getUTCMonth()]}</h3><p class="tlv h${slv}">${T.heat[slv]} · ${T.cnt(sd.grp.length)}</p>${sd.moon?`<p class="tmoonday">${sd.moon.ecl?(sd.moon.ph==='new'?(es?'◐ Eclipse solar (luna nueva)':'◐ Solar eclipse (new moon)'):(es?'◐ Eclipse lunar (luna llena)':'◐ Lunar eclipse (full moon)')):sd.moon.ph==='new'?(es?'● Luna nueva':'● New moon'):(es?'○ Luna llena':'○ Full moon')} ${(()=>{const l=n360(window.KEngine.bodyLon('Sol',sd.d)+(sd.moon.ph==='full'?180:0));return `${Math.floor(l%30)}°${SGG[Math.floor(l/30)]}${VS} ${ROMN[sHouse(l)]}`})()}</p>`:''}
    ${sd.grp.length?`<ul class="tlist">${sd.grp.slice(0,14).map(g=>grpLine(g,T,es)).join('')}</ul>`:`<p>${T.none}</p>`}</div>
   <h3 class="tsub">${T.top}</h3><ol class="ttop">${top.map(d=>`<li><button type="button" class="tday2" data-d="${iso(d.d)}"><b>${d.d.getUTCDate()} ${T.mes[MON.m].slice(0,3)}</b><span class="tbar"><i class="h${lvl(d.heat,mx)}" style="width:${Math.max(4,Math.round((d.heat-MN)/(mx-MN||1)*100))}%"></i></span><small>${T.cnt(d.grp.length)}</small></button></li>`).join('')}</ol>
   ${hot.length?`<h3 class="tsub">${T.hot}</h3><p class="tsmall">${T.hotL}</p><ul class="thot">${hot.map(c=>`<li><b>${Math.floor(c[0].lon%30)}°${SGG[Math.floor(c[0].lon/30)]}${VS}</b> ${c.map(p=>`<span class="tch" style="--c:${CH[p.cn].c}">${GLY[p.pt]}${VS} ${CHL[p.cn]}</span>`).join(' ')}</li>`).join('')}</ul>`:''}
   <p class="tnote">${T.nota}</p></section>`;
  box.querySelectorAll('.tday,.tday2').forEach(b=>b.onclick=()=>{SEL=new Date(b.dataset.d+'T18:00:00Z');render();const t=box.querySelector('.tdaybox');if(t&&b.classList.contains('tday2'))t.scrollIntoView({behavior:'smooth',block:'start'})});
  wireSubs(box);
  const tb=box.querySelector('.ttoday');if(tb)tb.onclick=()=>{const n=new Date();MON={y:n.getFullYear(),m:n.getMonth()};SEL=new Date(n.toLocaleDateString('en-CA')+'T18:00:00Z');render()};
  box.querySelectorAll('.tmon button').forEach(b=>b.onclick=()=>{let m=MON.m+ +b.dataset.m,y=MON.y;if(m<0){m=11;y--}if(m>11){m=0;y++}MON={y,m};SEL=null;box.innerHTML='<p class="lead" style="padding:20px">…</p>';setTimeout(render,30)})}
function setup(){const tabs=$('#tabs'),app=$('#app');if(!tabs||!app||$('#tabTaller'))return;
  if(!(window.KCY&&window.KCY.master()))return;
  const b=document.createElement('button');b.id='tabTaller';b.dataset.t='taller';b.textContent=TX[lang()].tab;tabs.appendChild(b);tabs.classList.add('t5');
  const v=document.createElement('div');v.id='v-taller';v.hidden=true;app.appendChild(v);
  b.onclick=()=>{['v-resumen','v-reloj','v-historia','v-diario'].forEach(id=>{const e=document.getElementById(id);if(e)e.hidden=true});v.hidden=false;tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));document.body.classList.add('in-taller');window.scrollTo(0,0);render()};
  tabs.addEventListener('click',e=>{const x=e.target.closest('button[data-v]');if(x){v.hidden=true;b.classList.remove('on');document.body.classList.remove('in-taller')}},true);
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.langs button'))setTimeout(()=>{b.textContent=TX[lang()].tab;if(!v.hidden)render()},120)})}
const iv=setInterval(()=>{if(window.KCY&&window.KLY&&window.KD&&document.getElementById('app')&&!document.getElementById('app').hidden){clearInterval(iv);setup()}},400);
})();
