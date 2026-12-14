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
/* Luna fuera de curso 2027: desde el último aspecto mayor de la Luna (☌ ⚹ □ △ ☍) hasta que entra al signo siguiente. Hora de Ciudad de México. Calculado con astronomy-engine. */
const VOC=[[1798774037,1798798549,7,4,60,1798774037,4,60],[1798983177,1799009813,8,4,90,1798983177,4,90],[1799198576,1799227028,9,4,120,1799198576,4,120],[1799385061,1799446250,10,1,0,1799385061,1,0],[1799632710,1799663743,11,4,180,1799632710,4,180],[1799825533,1799874809,0,0,60,1799825533,0,60],[1800045264,1800074622,1,0,90,1800045264,0,90],[1800248247,1800261163,2,0,120,1800248247,0,120],[1800406870,1800436855,3,4,60,1800406870,4,60],[1800492322,1800607511,4,3,60,1800492322,3,60],[1800747193,1800780292,5,4,0,1800747193,4,0],[1800899758,1800961934,6,2,90,1800899758,2,90],[1801122360,1801156869,7,1,120,1801122360,1,120],[1801355755,1801365216,8,1,90,1801355755,1,90],[1801573508,1801582373,9,2,0,1801573508,2,0],[1801659135,1801801710,10,5,90,1801659135,5,90],[1801964800,1802017898,11,4,180,1801964800,4,180],[1802058760,1802227712,0,1,0,1802058760,1,0],[1802382522,1802429065,1,0,60,1802382522,0,60],[1802591903,1802620713,2,0,90,1802591903,0,90],[1802789388,1802803099,3,0,120,1802789388,0,120],[1802900944,1802979058,4,2,180,1802900944,2,180],[1803139302,1803153538,5,1,180,1803139302,1,180],[1803282809,1803332660,6,2,120,1803282809,2,120],[1803513509,1803522251,7,3,60,1803513509,3,60],[1803710109,1803725547,8,3,90,1803710109,3,90],[1803917945,1803940524,9,3,120,1803917945,3,120],[1804037819,1804159895,10,5,90,1804037819,5,90],[1804341624,1804375521,11,3,180,1804341624,3,180],[1804498165,1804582949,0,0,0,1804498165,0,0],[1804741579,1804781769,1,3,120,1804741579,3,120],[1804944764,1804973423,2,1,90,1804944764,1,90],[1805143927,1805159435,3,1,120,1805143927,1,120],[1805323907,1805341234,4,0,120,1805323907,0,120],[1805472993,1805521010,5,2,180,1805472993,2,180],[1805535214,1805702492,6,6,90,1805533838,1,180],[1805875125,1805890691,7,2,120,1805875125,2,120],[1806030244,1806090185,8,3,90,1806030244,3,90],[1806237540,1806301975,9,3,120,1806237540,3,120],[1806423135,1806520781,10,5,90,1806423135,5,90],[1806672518,1806737099,11,3,180,1806672518,3,180],[1806902496,1806943697,0,1,0,1806902496,1,0],[1807082467,1807139373,1,3,120,1807082467,3,120],[1807273326,1807327271,2,3,90,1807273326,3,90],[1807459799,1807511510,3,0,60,1807459799,0,60],[1807656996,1807694993,4,0,90,1807656996,0,90],[1807854724,1807879156,5,0,120,1807854724,0,120],[1808052983,1808065304,6,2,180,1808052983,2,180],[1808210356,1808256031,7,3,60,1808210356,3,60],[1808410354,1808455030,8,3,90,1808410354,3,90],[1808621674,1808664712,9,3,120,1808621674,3,120],[1808810328,1808882613,10,5,90,1808810328,5,90],[1809066682,1809100333,11,3,180,1809066682,3,180],[1809204425,1809308561,0,1,60,1809204425,1,60],[1809482923,1809503555,1,3,120,1809482923,3,120],[1809672505,1809687988,2,3,90,1809672505,3,90],[1809856494,1809867546,3,3,60,1809856494,3,60],[1810021526,1810047628,4,2,90,1810021526,2,90],[1810229505,1810231530,5,3,0,1810229505,3,0],[1810385277,1810420406,6,0,120,1810385277,0,120],[1810565703,1810614791,7,5,180,1810565703,5,180],[1810810738,1810816035,8,0,180,1810810738,0,180],[1810976293,1811025753,9,5,120,1810976293,5,120],[1811194167,1811243089,10,5,90,1811194167,5,90],[1811456601,1811462100,11,1,120,1811456601,1,120],[1811588603,1811673555,0,2,60,1811588603,2,60],[1811833294,1811871177,1,5,0,1811833294,5,0],[1812018180,1812055390,2,2,0,1812018180,2,0],[1812199453,1812231530,3,5,60,1812199453,5,60],[1812401713,1812406370,4,2,60,1812401713,2,60],[1812554489,1812585627,5,5,120,1812554489,5,120],[1812711366,1812772625,6,0,90,1812711366,0,90],[1812936795,1812968232,7,5,180,1812936795,5,180],[1813121148,1813172004,8,4,90,1813121148,4,90],[1813365859,1813383325,9,0,180,1813365859,0,180],[1813570598,1813600826,10,5,90,1813570598,5,90],[1813791721,1813820447,11,5,60,1813791721,5,60],[1814033300,1814034916,0,1,90,1814033300,1,90],[1814228875,1814237176,1,1,60,1814228875,1,60],[1814395300,1814424947,2,4,90,1814395300,4,90],[1814587518,1814601498,3,1,0,1814587518,1,0],[1814754930,1814773213,4,5,90,1814754930,5,90],[1814933462,1814947010,5,1,60,1814933462,1,60],[1815118117,1815128612,6,1,90,1815118117,1,90],[1815317389,1815321277,7,1,120,1815317389,1,120],[1815520125,1815525165,8,3,60,1815520125,3,60],[1815723675,1815737937,9,4,120,1815723675,4,120],[1815937556,1815956128,10,5,90,1815937556,5,90],[1816168663,1816175646,11,4,180,1816168663,4,180],[1816357673,1816391360,0,2,120,1816357673,2,120],[1816587807,1816597668,1,2,90,1816587807,2,90],[1816723687,1816790997,2,1,60,1816723687,1,60],[1816958899,1816971887,3,5,60,1816958899,5,60],[1817135635,1817144692,4,1,0,1817135635,1,0],[1817303434,1817315819,5,5,120,1817303434,5,120],[1817369165,1817492079,6,6,90,1817326172,4,0],[1817665465,1817679157,7,5,180,1817665465,5,180],[1817787248,1817879738,8,0,90,1817787248,0,90],[1818076706,1818092059,9,5,120,1818076706,5,120],[1818295043,1818310772,10,5,90,1818295043,5,90],[1818514099,1818529896,11,5,60,1818514099,5,60],[1818599523,1818744858,0,6,90,1818565054,4,180],[1818947754,1818952363,1,0,120,1818947754,0,120],[1819032157,1819149990,2,1,120,1819032157,1,120],[1819322408,1819336839,3,5,60,1819322408,5,60],[1819500345,1819514549,4,5,90,1819500345,5,90],[1819680057,1819687422,5,3,60,1819680057,3,60],[1819848524,1819861617,6,1,0,1819848524,1,0],[1820027141,1820043838,7,5,180,1820027141,5,180],[1820171151,1820239269,8,2,60,1820171151,2,60],[1820428077,1820448700,9,5,120,1820428077,5,120],[1820644931,1820666989,10,5,90,1820644931,5,90],[1820863156,1820885927,11,5,60,1820863156,5,60],[1821049407,1821099373,0,0,180,1821049407,0,180],[1821281979,1821305110,1,5,0,1821281979,5,0],[1821489190,1821503141,2,0,120,1821489190,0,120],[1821670496,1821693727,3,5,60,1821670496,5,60],[1821866611,1821877223,4,1,90,1821866611,1,90],[1822031704,1822055284,5,5,120,1822031704,5,120],[1822160909,1822231824,6,3,60,1822160909,3,60],[1822386260,1822412719,7,5,180,1822386260,5,180],[1822545739,1822604152,8,3,0,1822545739,3,0],[1822791677,1822809556,9,2,60,1822791677,2,60],[1822990837,1823026175,10,5,90,1822990837,5,90],[1823220200,1823245289,11,3,90,1823220200,3,90],[1823447036,1823458173,0,3,120,1823447036,3,120],[1823625431,1823661405,1,5,0,1823625431,5,0],[1823776575,1823856375,2,4,120,1823776575,4,120],[1824025732,1824045887,3,0,120,1824025732,0,120],[1824226146,1824231769,4,0,90,1824226146,0,90],[1824377763,1824414822,5,5,120,1824377763,5,120],[1824552780,1824596467,6,2,60,1824552780,2,60],[1824740363,1824780163,7,5,180,1824740363,5,180],[1824962409,1824971052,8,2,0,1824962409,2,0],[1825126776,1825173634,9,5,120,1825126776,5,120],[1825339453,1825387992,10,1,90,1825339453,1,90],[1825582183,1825607333,11,1,120,1825582183,1,120],[1825763488,1825821499,0,4,180,1825763488,4,180],[1825974938,1826024261,1,5,0,1825974938,5,0],[1826168810,1826216060,2,4,120,1826168810,4,120],[1826358032,1826401162,3,3,180,1826358032,3,180],[1826560649,1826584052,4,0,120,1826560649,0,120],[1826758088,1826767508,5,0,90,1826758088,0,90],[1826940398,1826952746,6,3,90,1826940398,3,90],[1827140714,1827141008,7,2,60,1827140714,2,60],[1827314496,1827334833,8,1,0,1827314496,1,0],[1827500549,1827537499,9,4,90,1827500549,4,90],[1827713842,1827750360,10,4,120,1827713842,4,120],[1827906366,1827969596,11,5,60,1827906366,5,60],[1828154385,1828186224,0,4,180,1828154385,4,180],[1828333015,1828391735,1,5,0,1828333015,5,0],[1828558675,1828583675,2,4,120,1828558675,4,120],[1828742643,1828765440,3,4,90,1828742643,4,90],[1828921329,1828942857,4,4,60,1828921329,4,60],[1829120202,1829121403,5,1,120,1829120202,1,120],[1829293849,1829304792,6,0,90,1829293849,0,90],[1829437206,1829494825,7,5,180,1829437206,5,180],[1829671898,1829692201,8,4,60,1829671898,4,60],[1829877225,1829897445,9,4,90,1829877225,4,90],[1830090531,1830110639,10,4,120,1830090531,4,120],[1830264085,1830329561,11,5,60,1830264085,5,60]];
let VM=null,VMODE=(()=>{try{return localStorage.getItem('kb-voc')||'mod'}catch(e){return 'mod'}})();
const VPG=['☉','☿','♀','♂','♃','♄','♅','♆','♇'],VAG={0:'☌',60:'⚹',90:'□',120:'△',180:'☍'},VSG=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
const VSN={es:['Aries','Tauro','Géminis','Cáncer','Leo','Virgo','Libra','Escorpio','Sagitario','Capricornio','Acuario','Piscis'],en:['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces']};
const VOFF=-6*3600;// Ciudad de México, sin horario de verano desde 2022
function vocList(){return VOC.map(v=>{const tr=VMODE==='trad';return {s:tr?v[5]:v[0],e:v[1],sg:v[2],p:tr?v[6]:v[3],a:tr?v[7]:v[4]}})}
function vocHTML(es){const L=es?'es':'en',now=Date.now()/1e3,MES=es?['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']:['January','February','March','April','May','June','July','August','September','October','November','December'];
  if(VM===null){const d=new Date();VM=d.getFullYear()===2027?d.getMonth():0}
  const DW=es?['L','M','M','J','V','S','D']:['M','T','W','T','F','S','S'],DWL=es?['dom','lun','mar','mié','jue','vie','sáb']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const MS=es?['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const loc=t=>new Date((t+VOFF)*1e3);const hm=t=>{const d=loc(t);return d.getUTCHours()+':'+String(d.getUTCMinutes()).padStart(2,'0')};
  const dl=t=>{const d=loc(t);return `${DWL[d.getUTCDay()]} ${d.getUTCDate()} ${MS[d.getUTCMonth()]}${d.getUTCFullYear()!==2027?' '+d.getUTCFullYear():''}`};
  const dur=x=>{const m=Math.round(x/60),h=Math.floor(m/60);return h?`${h} h${m%60?' '+(m%60)+' min':''}`:`${m} min`};
  const all=vocList(),m0=Date.UTC(2027,VM,1)/1e3-VOFF,m1=Date.UTC(2027,VM+1,1)/1e3-VOFF;
  const inM=all.filter(v=>v.e>m0&&v.s<m1);
  const nd=new Date(Date.UTC(2027,VM+1,0)).getUTCDate(),first=(new Date(Date.UTC(2027,VM,1)).getUTCDay()+6)%7;
  const todayL=new Date((now+VOFF)*1e3);
  let g=DW.map(d=>`<span class="tdw">${d}</span>`).join('')+'<span></span>'.repeat(first);
  for(let d=1;d<=nd;d++){const a=Date.UTC(2027,VM,d)/1e3-VOFF,b=a+86400;let segs='',tot=0;
    inM.concat(all.filter(v=>v.e>a&&v.s<b&&!inM.includes(v))).forEach(v=>{if(v.e<=a||v.s>=b)return;const x=Math.max(v.s,a),y=Math.min(v.e,b);tot+=y-x;segs+=`<i style="left:${((x-a)/864).toFixed(2)}%;width:${Math.max(2,(y-x)/864).toFixed(2)}%"></i>`});
    const isT=todayL.getUTCFullYear()===2027&&todayL.getUTCMonth()===VM&&todayL.getUTCDate()===d;
    g+=`<div class="vday${tot?' von':''}${tot>=43200?' vlong':''}${isT?' today':''}"><b>${d}</b><span class="vbar">${segs}</span>${tot?`<small>${dur(tot)}</small>`:''}</div>`}
  const rows=inM.map(v=>{const len=v.e-v.s,cur=now>=v.s&&now<v.e;return `<li class="${len>=86400?'vl':''}${cur?' vnow':''}"><span class="vd">${dl(v.s)} · ${hm(v.s)}</span><span class="va">→</span><span class="vd">${dl(v.e)===dl(v.s)?'':dl(v.e)+' · '}${hm(v.e)}</span><span class="vdur">${dur(len)}${len>=86400?(es?' · larga':' · long'):''}${cur?(es?' · ahora':' · now'):''}</span><span class="vasp">${v.p>=0?`☽ ${VAG[v.a]} ${VPG[v.p]}`:'·'}</span><span class="vin">${es?'entra a':'enters'} ${VSG[v.sg]} ${VSN[L][v.sg]}</span></li>`}).join('');
  const yl=all.filter(v=>v.e>Date.UTC(2027,0,1)/1e3-VOFF&&v.s<Date.UTC(2028,0,1)/1e3-VOFF);const longest=yl.reduce((a,b)=>b.e-b.s>a.e-a.s?b:a);
  return `<h2 class="sec">${es?'Luna fuera de curso · 2027':'Void-of-course Moon · 2027'}</h2>
  <p class="lead">${es?'Desde el último aspecto mayor de la Luna hasta que entra al signo siguiente. Hora de Ciudad de México.':'From the Moon\'s last major aspect until it enters the next sign. Mexico City time.'}</p>
  <div class="vmode"><button type="button" data-vm="mod" class="${VMODE==='mod'?'on':''}">${es?'Moderna (con Urano, Neptuno y Plutón)':'Modern (with Uranus, Neptune, Pluto)'}</button><button type="button" data-vm="trad" class="${VMODE==='trad'?'on':''}">${es?'Tradicional (hasta Saturno)':'Traditional (to Saturn)'}</button></div>
  <p class="vsum">${yl.length} ${es?'periodos en el año · el más largo':'periods this year · longest'}: ${dl(longest.s)} → ${dl(longest.e)} (${dur(longest.e-longest.s)})</p>
  <div class="tmon"><button type="button" class="vprev"${VM===0?' disabled':''}>‹</button><b>${MES[VM]} 2027</b><button type="button" class="vnext"${VM===11?' disabled':''}>›</button></div>
  <div class="vcal">${g}</div>
  <p class="vkey"><span class="vk"></span>${es?'la barra marca las horas del día en que la Luna está fuera de curso (0 a 24 h)':'the bar marks the hours of the day when the Moon is void (0–24 h)'}</p>
  <ol class="vlist">${rows}</ol>`}
function wireVoc(box){const q=s=>box.querySelector(s);const go=d=>{VM=Math.min(11,Math.max(0,VM+d));render()};if(q('.vprev'))q('.vprev').onclick=()=>go(-1);if(q('.vnext'))q('.vnext').onclick=()=>go(1);
  box.querySelectorAll('.vmode button').forEach(b=>b.onclick=()=>{VMODE=b.dataset.vm;try{localStorage.setItem('kb-voc',VMODE)}catch(e){}render()})}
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
  const sub=`<div class="tsubs"><button type="button" data-tab="cal" class="${TAB==='cal'?'on':''}">${es?'Calendario térmico':'Heat calendar'}</button><button type="button" data-tab="pred" class="${TAB==='pred'?'on':''}">${es?'Predicciones':'Predictions'}</button><button type="button" data-tab="voc" class="${TAB==='voc'?'on':''}">${es?'Luna fuera de curso 2027':'Void Moon 2027'}</button><a href="/vinos/">${es?'Viñedos y festivales':'Wineries & festivals'}</a></div>`;
  if(TAB==='voc'){box.innerHTML=`<section class="taller"><span class="teye">${T.eye}</span>${sub}${vocHTML(es)}</section>`;wireSubs(box);wireVoc(box);return}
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
