// Cálculo de cruces, textos y temporadas para cualquier carta
(function(root){
const n360=x=>((x%360)+360)%360, norm=x=>((x+540)%360)-180;
const SIGNS={es:['Aries','Tauro','Géminis','Cáncer','Leo','Virgo','Libra','Escorpio','Sagitario','Capricornio','Acuario','Piscis'],en:['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces']};
const PNAME={es:{Sol:'Sol',Luna:'Luna',Mercurio:'Mercurio',Venus:'Venus',Marte:'Marte','Júpiter':'Júpiter',Saturno:'Saturno',Urano:'Urano',Neptuno:'Neptuno','Plutón':'Plutón',Nodo:'Nodo Norte','Quirón':'Quirón',Lilith:'Lilith',ASC:'Ascendente',MC:'Medio Cielo'},
 en:{Sol:'Sun',Luna:'Moon',Mercurio:'Mercury',Venus:'Venus',Marte:'Mars','Júpiter':'Jupiter',Saturno:'Saturn',Urano:'Uranus',Neptuno:'Neptune','Plutón':'Pluto',Nodo:'North Node','Quirón':'Chiron',Lilith:'Lilith',ASC:'Ascendant',MC:'Midheaven'}};
const GLYPH={Sol:'☉',Luna:'☽',Mercurio:'☿',Venus:'♀',Marte:'♂','Júpiter':'♃',Saturno:'♄',Urano:'♅',Neptuno:'♆','Plutón':'♇',Nodo:'☊','Quirón':'⚷',Lilith:'⚸',ASC:'AC',MC:'MC'};
const SG=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
const AGL={conj:'☌',opp:'☍',sq:'□',tri:'△',sext:'⚹'}, ANG={conj:0,opp:180,sq:90,tri:120,sext:60};
const ROM=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const TP=['Sol','Mercurio','Venus','Marte','Júpiter','Saturno','Urano','Neptuno','Plutón','Nodo'];
const DAYKEYS=['Sol','Luna','Mercurio','Venus','Marte','Júpiter','Saturno','Urano','Neptuno','Plutón','Nodo'];
const FAST=['Sol','Mercurio','Venus'], SLOW=['Júpiter','Saturno','Urano','Neptuno','Plutón','Nodo'];
const MES={es:['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};

function fmt(lon,L){lon=Math.round(lon*60)/60;const s=Math.floor(lon/30)%12;const d=Math.floor(lon%30),m=Math.round((lon%1)*60)%60;return `${d}°${String(m).padStart(2,'0')}′ ${SIGNS[L][s]}`}
function houseOf(cusps,l){for(let i=0;i<12;i++){const a=cusps[i],b=cusps[(i+1)%12];if(n360(l-a)<n360(b-a))return i+1}return 12}
function addDays(ds,f){const t=Date.UTC(+ds.slice(0,4),+ds.slice(5,7)-1,+ds.slice(8,10))+f*864e5;return new Date(t).toISOString().slice(0,10)}

let TK='Marte';
function build(natal,cusps,ST,TX,tk){TK=tk||'Marte';
  const days=ST.days.map(r=>{const p={};DAYKEYS.forEach((k,i)=>p[k]=r[i+1]);return {d:r[0],p}});
  const NP=Object.keys(natal).filter(k=>natal[k]);
  const hOf=l=>houseOf(cusps,l);
  const raw=[];
  // aspectos exactos
  TP.forEach(t=>{const asps=FAST.includes(t)?['conj','opp','sq']:['conj','opp','sq','tri','sext'];
    NP.forEach(n=>{ if(t==='Nodo'&&!['Sol','Luna','ASC','MC','Nodo'].includes(n))return;
      asps.forEach(a=>{ if(t==='Nodo'&&!['conj','opp'].includes(a))return;
        const angs=(a==='conj'||a==='opp')?[ANG[a]]:[ANG[a],-ANG[a]];
        angs.forEach(ang=>{ const target=n360(natal[n].lon+ang); let hits=[];
          for(let i=0;i<days.length-1;i++){ const f0=norm(days[i].p[t][0]-target), f1=norm(days[i+1].p[t][0]-target);
            if(((f0<=0&&f1>0)||(f0>=0&&f1<0))&&Math.abs(f0)<10&&Math.abs(f1)<10){ const fr=f0/(f0-f1); hits.push({i,fr}); } }
          if(t==='Nodo'&&hits.length>1){ const span=(hits[hits.length-1].i-hits[0].i); if(span<30) hits=[hits[Math.floor(hits.length/2)]]; }
          hits.forEach((h,k)=>{ const p0=days[h.i].p[t]; raw.push({date:addDays(days[h.i].d,h.fr>0.5?1:0),kind:'asp',t,n,a,lon:n360(p0[0]+norm(days[h.i+1].p[t][0]-p0[0])*h.fr),r:!!p0[1],pass:hits.length>1?k+1:0,npass:hits.length}); });
        });});});});
  // entradas a casas
  [...new Set([TK,'Marte','Júpiter','Saturno','Urano','Neptuno','Plutón','Nodo'])].forEach(t=>{
    cusps.forEach((c,ci)=>{ for(let i=0;i<days.length-1;i++){ const f0=norm(days[i].p[t][0]-c), f1=norm(days[i+1].p[t][0]-c);
      if(((f0<=0&&f1>0)||(f0>=0&&f1<0))&&Math.abs(f0)<10){ const r=!!days[i].p[t][1]; const hh=(r&&t!=='Nodo')?(ci===0?12:ci):ci+1;
        raw.push({date:days[i+1].d,kind:'house',t,h:hh,lon:c,r}); } } }); });
  // eventos generales del cielo
  ST.gen.forEach(g=>raw.push(Object.assign({t:g.kind==='luna'?null:TK},g)));
  // textos
  const out=raw.filter(e=>e.date>=days[0].d&&e.date<=days[days.length-1].d).map(e=>{
    const it={date:e.date,kind:e.kind,t:e.t||null,n:e.n||null,a:e.a||null,lon:e.lon,h:hOf(e.lon),ecl:e.ecl||null,ph:e.ph||null,r:e.r,pass:e.pass,npass:e.npass,dir:e.dir,sign:e.sign,etype:e.etype};
    ['es','en'].forEach(L=>{const b=texts(it,L,natal,hOf,TX);it[L]={title:b[0],text:b[1],sub:b[2]};it.tags=b[3]});
    let pr=1; if(e.t===TK||(e.kind==='luna'&&e.ecl))pr=3; else if(SLOW.includes(e.t)||e.kind==='station')pr=2; if(e.kind==='luna'&&!e.ecl)pr=1; it.pr=pr;
    let sc=10; const t=e.t,a=e.a,k=e.kind;
    if(k==='luna'&&e.ecl)sc=100; else if(k==='asp'&&t===TK&&['conj','opp','sq'].includes(a))sc=90+(e.n===TK?5:0);
    else if((k==='station'||k==='ingress')&&t===TK)sc=85; else if(k==='house'&&t===TK)sc=80;
    else if(k==='asp'&&SLOW.includes(t)&&['conj','opp','sq'].includes(a))sc=70; else if(k==='luna')sc=60;
    else if(k==='asp'&&t===TK)sc=50; else if(k==='house')sc=40; else if(k==='asp'&&['conj','opp','sq'].includes(a))sc=30;
    it.sc=sc; return it; });
  out.sort((x,y)=>x.date<y.date?-1:x.date>y.date?1:y.pr-x.pr);
  const bym={}; out.forEach(o=>(bym[o.date.slice(0,7)]=bym[o.date.slice(0,7)]||[]).push(o));
  Object.values(bym).forEach(l=>{const seen=new Set();let n=0;l.slice().sort((x,y)=>y.sc-x.sc).forEach(o=>{if(n>=5)return;const key=[o.kind,o.t,o.n,o.a].join('|');if(o.kind==='asp'&&seen.has(key))return;seen.add(key);o.top=true;n++})});
  const months={}; Object.keys(bym).forEach(m=>{months[m]={es:monthSummary(m,bym[m],days,hOf,'es',TX),en:monthSummary(m,bym[m],days,hOf,'en',TX)}});
  addPassDates(raw,out);
  return {days,events:out,months,cusps,natal};
}

// Interpretación "por tanto" para cada aspecto
const ACT={es:['', 'tomar la iniciativa con tu propia vida, cuidar tu cuerpo y mostrarte como eres',
 'ordenar tu dinero, valorar lo que sabes hacer y cobrar lo justo por ello',
 'relacionarte con valentía con tu entorno, emprender un viaje corto o decir eso que tienes pendiente',
 'poner en orden tu casa, sanar algo con tu familia o volver a tus raíces',
 'crear, disfrutar, enamorarte o jugarte por un proyecto propio',
 'ajustar tu rutina, cuidar tu salud y mejorar tu manera de trabajar',
 'fortalecer tus vínculos, cerrar acuerdos o aclarar lo que esperas de tu pareja y tus socios',
 'soltar lo que ya no te sirve, revisar recursos compartidos y vivir la intimidad con honestidad',
 'planear un viaje largo, estudiar algo nuevo o ampliar tu manera de ver el mundo',
 'dar un paso visible en tu carrera, asumir un liderazgo o ir por una meta profesional',
 'acercarte a tus amistades y comunidades, sumar aliados o impulsar un proyecto colectivo',
 'descansar, cerrar ciclos en silencio y escuchar lo que te dice tu intuición'],
 en:['', 'take the initiative in your own life, care for your body and show yourself as you are',
 'put your money in order, value what you know how to do and charge fairly for it',
 'engage your surroundings with courage, take a short trip or say what you have been holding back',
 'put your home in order, heal something with your family or go back to your roots',
 'create, enjoy, fall in love or bet on a project of your own',
 'adjust your routine, look after your health and improve the way you work',
 'strengthen your bonds, close agreements or clarify what you expect from your partner and associates',
 'let go of what no longer serves you, review shared resources and live intimacy honestly',
 'plan a long trip, study something new or widen the way you see the world',
 'take a visible step in your career, take on leadership or go after a professional goal',
 'get closer to your friends and communities, gather allies or push a collective project',
 'rest, close cycles quietly and listen to what your intuition is telling you']};
const FRAME={es:{conj:'este tránsito te invita a',opp:'este tránsito te pide, en diálogo con los demás,',sq:'la tensión de este tránsito te empuja a',tri:'este tránsito te da viento a favor para',sext:'este tránsito te abre la puerta para'},
 en:{conj:'this transit invites you to',opp:'this transit asks you, in dialogue with others, to',sq:'the tension of this transit pushes you to',tri:'this transit gives you a tailwind to',sext:'this transit opens the door for you to'}};
const MODE={es:{Marte:'con coraje y sin dejarlo para después','Júpiter':'con confianza y generosidad',Saturno:'con paciencia y compromiso',Urano:'atreviéndote a hacerlo distinto',Neptuno:'dejándote guiar por la intuición','Plutón':'a fondo y sin miedo a transformarte',Nodo:'porque ahí está tu rumbo de crecimiento',Sol:'con presencia y claridad',Mercurio:'poniéndolo en palabras',Venus:'con gusto y cariño'},
 en:{Marte:'with courage and without putting it off','Júpiter':'with confidence and generosity',Saturno:'with patience and commitment',Urano:'daring to do it differently',Neptuno:'letting your intuition guide you','Plutón':'deeply and without fear of transforming',Nodo:'because that is where your growth lies',Sol:'with presence and clarity',Mercurio:'by putting it into words',Venus:'with pleasure and care'}};
const HARD={es:{Mercurio:'Cuida que la prisa por opinar, exagerar o prometer de más no decida por ti.',Venus:'Cuida que los celos, la necesidad de control o la duda sobre tu valor no decidan por ti.',Marte:'Cuida que la prisa o el enojo no decidan por ti.',Saturno:'Si algo se siente pesado, avanza paso a paso.',Urano:'Si algo cambia de golpe, dale espacio antes de reaccionar.',Neptuno:'Si algo se ve confuso, espera a tener claridad antes de decidir.','Plutón':'Si surge una lucha de poder, elige qué soltar.','Júpiter':'Cuida no prometer más de lo que puedes cumplir.'},
 en:{Mercurio:'Make sure the rush to give your opinion, exaggerate or overpromise does not decide for you.',Venus:'Make sure jealousy, the need for control or doubts about your worth do not decide for you.',Marte:'Make sure haste or anger do not decide for you.',Saturno:'If something feels heavy, move one step at a time.',Urano:'If something changes suddenly, give it room before reacting.',Neptuno:'If something looks unclear, wait for clarity before deciding.','Plutón':'If a power struggle arises, choose what to let go of.','Júpiter':'Be careful not to promise more than you can deliver.'}};
function interp(t,n,a,hn,L){const h=n==='ASC'?1:n==='MC'?10:hn;const pre=L==='es'?'Por tanto, ':'So ';
  let s=`${pre}${FRAME[L][a]} ${ACT[L][h]}, ${MODE[L][t]||''}.`.replace(', .','.');
  const HC=(window.TCFG&&window.TCFG[t]&&t===TK)?window.TCFG[t].hard[L]:HARD[L][t];if((a==='sq'||a==='opp')&&HC)s+=' '+HC;return s}


// Consejo "por tanto" para lunaciones, eclipses, estaciones, cambios de signo y de casa

// En los aspectos que se repiten por el retrógrado, nombrar la fecha de cada paso
function addPassDates(raw,evs){const g={};raw.filter(e=>e.kind==='asp'&&e.npass>1).forEach(e=>{const k=e.t+'|'+e.n+'|'+e.a;(g[k]=g[k]||[]).push(e.date)});
  const fmt=(ds,L)=>{const d=+ds.slice(8),m=MES[L][+ds.slice(5,7)-1],y=ds.slice(0,4);return L==='es'?`el ${d} de ${m} de ${y}`:`${m[0].toUpperCase()+m.slice(1)} ${d}, ${y}`};
  const jn=(a,L)=>a.length>1?a.slice(0,-1).join(', ')+(L==='es'?' y ':' and ')+a[a.length-1]:a[0];
  evs.forEach(e=>{if(e.kind!=='asp'||!(e.npass>1))return;const ds=[...new Set(g[e.t+'|'+e.n+'|'+e.a]||[])].sort();if(ds.length<2)return;
    e.es.text=e.es.text.replace('veces; este paso es',`veces: ${jn(ds.map(d=>fmt(d,'es')),'es')}; este paso es`);
    e.en.text=e.en.text.replace('times; this pass is',`times: ${jn(ds.map(d=>fmt(d,'en')),'en')}; this pass is`)});
  return evs}
function tipOther(e,h,L){const A=ACT[L][h];const es=L==='es';
  if(e.kind==='house')return (es?'Por tanto, es momento de ':'So it is time to ')+A+(MODE[L][e.t]?', '+MODE[L][e.t]:'')+'.';
  if(e.kind==='station')return e.dir==='R'?(es?`Por tanto, baja el ritmo y revisa tus planes antes de ${A}.`:`So slow down and review your plans before you ${A}.`):(es?`Por tanto, retoma con decisión lo que pausaste: es momento de ${A}.`:`So pick up what you paused with decision: it is time to ${A}.`);
  if(e.kind==='ingress'){const s=e.sign;
    const TCx=(window.TCFG&&window.TCFG[TK]);
    if((TK==='Marte'&&s===4)||(TK==='Venus'&&s===6)||(TCx&&s===TCx.prev))return es?`Por tanto, vuelve sobre lo que dejaste a medias y date permiso de ${A}.`:`So go back to what you left half-done and give yourself permission to ${A}.`;
    if((TK==='Marte'&&s===6)||(TK==='Venus'&&s===8)||(TK==='Mercurio'&&s===9)||(TCx&&s===TCx.next))return es?`Por tanto, cierra lo que empezaste y prepárate para ${A}.`:`So close what you started and get ready to ${A}.`;
    if(TCx)return es?`Por tanto, es momento de ${A}, ${TCx.tip.es}.`:`So it is time to ${A}, ${TCx.tip.en}.`;
    if(TK==='Mercurio')return es?`Por tanto, es momento de ${A}, con curiosidad y la mente abierta.`:`So it is time to ${A}, with curiosity and an open mind.`;
    return TK==='Venus'?(es?`Por tanto, es momento de ${A}, con pasión y honestidad.`:`So it is time to ${A}, with passion and honesty.`):(es?`Por tanto, es momento de ${A}, con método y constancia.`:`So it is time to ${A}, with method and consistency.`)}
  if(e.kind==='luna'){const nw=e.ph==='new';
    if(e.ecl)return nw?(es?`Por tanto, abre la puerta a algo nuevo: es momento de ${A}.`:`So open the door to something new: it is time to ${A}.`):(es?`Por tanto, deja ir lo que ya se terminó y haz espacio para ${A}.`:`So let go of what has ended and make room to ${A}.`);
    return nw?(es?`Por tanto, escribe una intención concreta: ${A}.`:`So write down a concrete intention: ${A}.`):(es?`Por tanto, reconoce lo que ya cosechaste y date permiso de ${A}.`:`So acknowledge what you have harvested and give yourself permission to ${A}.`)}
  return ''}
function texts(e,L,natal,hOf,TX){
  const P=PNAME[L],H=TX.tpl.house[L],h=e.h;
  if(e.kind==='asp'){const t=e.t,a=e.a,n=e.n,an=TX.tpl.asp[a][L];
    let title=L==='es'?`${P[t]} en tránsito en ${an} con tu ${P[n]} natal`:`Transiting ${P[t]} ${an} your natal ${P[n]}`;
    const hn=natal[n].h;
    let txt=`${(t==='Mercurio'&&TK==='Mercurio')?MTR[L]:(t===TK&&window.TCFG&&window.TCFG[TK])?window.TCFG[TK].tr[L]:TX.tpl.tr[L][t]} ${TX.tpl.na[L][n]}. ${TX.tpl.feel[L][a]} `+(L==='es'?`Sucede desde tu casa ${ROM[h]}, la de ${H[h]}, y toca tu ${P[n]} natal en la casa ${ROM[hn]}, la de ${H[hn]}.`:`It happens from your house ${ROM[h]}, the house of ${H[h]}, and touches your natal ${P[n]} in house ${ROM[hn]}, the house of ${H[hn]}.`);
    txt+=' '+interp(t,n,a,hn,L);
    if(t==='Venus'&&n==='Venus'&&a==='conj'){title=L==='es'?'Tu retorno de Venus: Venus en tránsito sobre tu Venus natal':'Your Venus return: transiting Venus on your natal Venus';
      txt=(L==='es'?'Venus vuelve al grado exacto donde estaba cuando naciste: empieza un nuevo ciclo anual para tus afectos, tu placer y tu manera de valorarte. ':'Venus returns to the exact degree it held when you were born: a new yearly cycle begins for your affections, your pleasure and the way you value yourself. ')+(L==='es'?`Sucede en tu casa ${ROM[h]}, la de ${H[h]}.`:`It happens in your house ${ROM[h]}, the house of ${H[h]}.`)+' '+interp(t,n,a,hn,L)}
    if(t===TK&&n===TK&&a==='conj'&&window.TCFG&&window.TCFG[TK]){const C=window.TCFG[TK];title=C.ret.t[L];txt=C.ret.b[L]+(L==='es'?` Sucede en tu casa ${ROM[h]}, la de ${H[h]}.`:` It happens in your house ${ROM[h]}, the house of ${H[h]}.`)+' '+interp(t,n,a,hn,L)}
    if(t==='Mercurio'&&n==='Mercurio'&&a==='conj'){title=L==='es'?'Tu retorno de Mercurio: Mercurio en tránsito sobre tu Mercurio natal':'Your Mercury return: transiting Mercury on your natal Mercury';
      txt=(L==='es'?'Mercurio vuelve al grado exacto donde estaba cuando naciste: empieza un nuevo ciclo anual para tu manera de pensar, aprender y comunicarte. ':'Mercury returns to the exact degree it held when you were born: a new yearly cycle begins for the way you think, learn and communicate. ')+(L==='es'?`Sucede en tu casa ${ROM[h]}, la de ${H[h]}.`:`It happens in your house ${ROM[h]}, the house of ${H[h]}.`)+' '+interp(t,n,a,hn,L)}
    if(t==='Marte'&&n==='Marte'&&a==='conj'){title=L==='es'?'Tu retorno de Marte: Marte en tránsito sobre tu Marte natal':'Your Mars return: transiting Mars on your natal Mars';
      txt=(L==='es'?'Marte vuelve al grado exacto donde estaba cuando naciste: empieza un nuevo ciclo de unos dos años para tu deseo, tu fuerza y tu manera de actuar. ':'Mars returns to the exact degree it held when you were born: a new cycle of about two years begins for your desire, your strength and the way you act. ')+(L==='es'?`Sucede en tu casa ${ROM[h]}, la de ${H[h]}.`:`It happens in your house ${ROM[h]}, the house of ${H[h]}.`)+' '+(L==='es'?`Por tanto, es un buen momento para arrancar de nuevo con lo que deseas: ${ACT.es[h]}.`:`So it is a good moment to restart what you desire: ${ACT.en[h]}.`)}
    if(e.npass>1){const ord={es:{1:'el primero',2:'el segundo',3:'el tercero'},en:{1:'the first',2:'the second',3:'the third'}}[L][e.pass]||'';
      txt+=L==='es'?` Por su movimiento retrógrado, ${P[t]} toca este punto ${e.npass} veces; este paso es ${ord}.`:` Because of its retrograde motion, ${P[t]} touches this point ${e.npass} times; this pass is ${ord}.`}
    if(e.r)txt+=' '+TX.tpl.retro[L];
    const sub=e.pass?(TX.tpl.pass[L][e.pass]||'')+(L==='es'?` de ${e.npass}`:` of ${e.npass}`):'';
    return [title,txt,sub,[GLYPH[t],AGL[a],GLYPH[n]]]}
  if(e.kind==='house'){const t=e.t,hh=e.h;e.h=hh;
    const es={'Mercurio':'Ahí se mueven tus ideas, tus conversaciones y lo que aprendes; Sagitario pide amplitud, honestidad y sentido.','Venus':'Ahí se mueven tus afectos, tu placer y tu sentido del propio valor; Escorpio pide hondura y honestidad.','Marte':'Ahí se concentra tu energía y tu impulso de hacer; también ahí puede aparecer la prisa o la fricción. Ponle método, que Virgo lo agradece.','Júpiter':'Ahí se abren oportunidades y crece la confianza.','Saturno':'Ahí toca construir con paciencia y asumir responsabilidades.','Urano':'Ahí llegan cambios repentinos y ganas de libertad.','Neptuno':'Ahí se afina la intuición y conviene cuidar la claridad.','Plutón':'Ahí empieza un proceso profundo de transformación.','Nodo':'Ahí se marca el rumbo de crecimiento de los próximos meses.'};
    const en={'Mercurio':'Your ideas, your conversations and what you learn move there; Sagittarius asks for breadth, honesty and meaning.','Venus':'Your affections, your pleasure and your sense of worth move there; Scorpio asks for depth and honesty.','Marte':'Your energy and drive gather there; haste or friction may show up there too. Give it method, Virgo will thank you.','Júpiter':'Opportunities open and confidence grows there.','Saturno':'It is time to build patiently and take on responsibility there.','Urano':'Sudden changes and a thirst for freedom arrive there.','Neptuno':'Intuition sharpens there; protect your clarity.','Plutón':'A deep process of transformation begins there.','Nodo':'It marks the direction of growth for the coming months.'};
    const title=L==='es'?`${P[t]} entra en tu casa ${ROM[hh]}`:`${P[t]} enters your house ${ROM[hh]}`;
    let txt=(L==='es'?`${P[t]} empieza a recorrer tu casa ${ROM[hh]}: ${H[hh]}. `:`${P[t]} begins moving through your house ${ROM[hh]}: ${H[hh]}. `)+((t===TK&&window.TCFG&&window.TCFG[TK])?window.TCFG[TK].house[L]:(L==='es'?es:en)[t]);
    if(e.r)txt+=L==='es'?' Entra en retrógrado, así que es un regreso a temas que ya habías tocado.':' It enters retrograde, so it is a return to themes you already touched.';
    txt+=' '+tipOther(e,hh,L);
    return [title,txt,'',[GLYPH[t],'→',ROM[hh]]]}
  if(e.kind==='station'){const R=e.dir==='R';
    const title=L==='es'?`${PNAME.es[TK]} ${R?'se pone retrógrad'+(TK==='Venus'?'a':'o'):'retoma su marcha directa'}`:`${PNAME.en[TK]} ${R?'stations retrograde':'stations direct'}`;
    let txt=(L==='es'?`${PNAME.es[TK]} se detiene en tu casa ${ROM[h]} (${H[h]}). `:`${PNAME.en[TK]} stands still in your house ${ROM[h]} (${H[h]}). `)+(R?(L==='es'?'Empieza una etapa de revisión en esos temas: conviene repasar, corregir y bajar el ritmo.':'A review period begins in those areas: revisit, correct and slow down.'):(L==='es'?'Lo que estaba en pausa en esos temas vuelve a avanzar, ahora con lo aprendido en el repaso.':'What was paused in those areas starts moving again, now with the lessons of the review.'));
    const np=near(e.lon,natal,3); if(np.length){const parts=np.map(([n,a])=>L==='es'?`${a==='conj'?'sobre':'frente a'} tu ${P[n]} natal`:`${a==='conj'?'on':'opposite'} your natal ${P[n]}`);
      txt+=L==='es'?` Se detiene ${parts.join(' y ')}, así que ${parts.length>1?'esos puntos se activan':'ese punto se activa'} con fuerza.`:` It stations ${parts.join(' and ')}, so ${parts.length>1?'those points are':'that point is'} strongly activated.`}
    txt+=' '+tipOther(e,h,L);
    return [title,txt,'',[GLYPH[TK],R?'R':'D']]}
  if(e.kind==='ingress'&&window.TCFG&&window.TCFG[TK]){const C=window.TCFG[TK],s=e.sign,sg=SIGNS[L][s];const back=s===C.prev;
    return [L==='es'?`${PNAME.es[TK]} ${back?'regresa a':'entra en'} ${sg}`:`${PNAME.en[TK]} ${back?'returns to':'enters'} ${sg}`,(C.ing[L][s]||'')+(L==='es'?` Lo hace en tu casa ${ROM[h]}, la de ${H[h]}.`:` It does so in your house ${ROM[h]}, the house of ${H[h]}.`)+' '+tipOther(e,h,L),'',[GLYPH[TK],'→',SG[s]]]}
  if(e.kind==='ingress'&&TK==='Mercurio'){const s=e.sign,sg=SIGNS[L][s];
    const T={es:{7:'Mercurio regresa a Escorpio: la mente vuelve a investigar a fondo lo que quedó pendiente.',8:'Mercurio entra en Sagitario: la mente se abre y quiere explorar, aprender y decir la verdad. Pide visión amplia y palabras honestas.',9:'Mercurio sale de Sagitario y entra en Capricornio: las ideas grandes bajan a la tierra y piden plan, estructura y compromiso.'},
      en:{7:'Mercury returns to Scorpio: the mind goes back to digging into what was left pending.',8:'Mercury enters Sagittarius: the mind opens up and wants to explore, learn and tell the truth. It asks for a wide view and honest words.',9:'Mercury leaves Sagittarius and enters Capricorn: big ideas come down to earth and ask for a plan, structure and commitment.'}};
    return [L==='es'?`Mercurio ${s===7?'regresa a':'entra en'} ${sg}`:`Mercury ${s===7?'returns to':'enters'} ${sg}`,(T[L][s]||'')+(L==='es'?` Lo hace en tu casa ${ROM[h]}, la de ${H[h]}.`:` It does so in your house ${ROM[h]}, the house of ${H[h]}.`)+' '+tipOther(e,h,L),'',['☿','→',SG[s]]]}
  if(e.kind==='ingress'&&TK==='Venus'){const s=e.sign,sg=SIGNS[L][s];const first=s===7&&e.date<'2026-11-01';
    const verb=(first||s===8)?(L==='es'?'entra en':'enters'):(L==='es'?'regresa a':'returns to');
    const T={es:{6:'Con la retro, Venus regresa a Libra: la revisión pasa a la pareja, los acuerdos y el equilibrio entre dar y recibir.',7:first?'Venus entra en Escorpio: el amor se vuelve hondo, intenso y magnético. Pide verdad emocional y valor propio.':'Venus vuelve a Escorpio para integrar lo que revisó en la retro: ahora, con claridad, elige lo que de verdad te apasiona.',8:'Venus sale de Escorpio y entra en Sagitario: el deseo se abre a la aventura, al juego y a lo que le da sentido a tu vida.'},
      en:{6:'With the retrograde, Venus returns to Libra: the review moves to partnership, agreements and the balance between giving and receiving.',7:first?'Venus enters Scorpio: love becomes deep, intense and magnetic. It asks for emotional truth and self-worth.':'Venus returns to Scorpio to integrate what it reviewed during the retrograde: now, with clarity, choose what truly moves you.',8:'Venus leaves Scorpio and enters Sagittarius: desire opens to adventure, play and what gives your life meaning.'}};
    return [L==='es'?`Venus ${verb} ${sg}`:`Venus ${verb} ${sg}`,(T[L][s]||'')+(L==='es'?` Lo hace en tu casa ${ROM[h]}, la de ${H[h]}.`:` It does so in your house ${ROM[h]}, the house of ${H[h]}.`)+' '+tipOther(e,h,L),'',['♀','→',SG[s]]]}
  if(e.kind==='ingress'){const s=e.sign,sg=SIGNS[L][s];const first=s===5&&e.date<'2027-01-01';
    const verb=(first||s===6)?(L==='es'?'entra en':'enters'):(L==='es'?'regresa a':'returns to');
    const T={es:{4:'Con el retro, Marte vuelve a Leo: regresa el impulso de brillar, crear y expresarte, ahora para revisar lo que dejaste pendiente.',5:first?'Marte entra en Virgo: la fuerza se vuelve oficio. Pide orden, método, cuidado del cuerpo y ganas de hacer las cosas bien.':'Marte vuelve a Virgo para terminar lo que empezó en noviembre: ahora con dirección clara, ordena y concreta.',6:'Marte sale de Virgo y entra en Libra: termina el ciclo de trabajo y salud y la energía se mueve hacia los vínculos y los acuerdos.'},
      en:{4:'With the retrograde, Mars goes back to Leo: the urge to shine, create and express yourself returns, now to review what was left pending.',5:first?'Mars enters Virgo: strength becomes craft. It asks for order, method, care for the body and the will to do things well.':'Mars returns to Virgo to finish what began in November: now with clear direction, organize and deliver.',6:'Mars leaves Virgo and enters Libra: the cycle of work and health ends and energy moves toward relationships and agreements.'}};
    return [L==='es'?`Marte ${verb} ${sg}`:`Mars ${verb} ${sg}`,T[L][s]+(L==='es'?` Lo hace en tu casa ${ROM[h]}, la de ${H[h]}.`:` It does so in your house ${ROM[h]}, the house of ${H[h]}.`)+' '+tipOther(e,h,L),'',['♂','→',SG[s]]]}
  if(e.kind==='luna'){const nw=e.ph==='new',sg=SIGNS[L][Math.floor(e.lon/30)%12];
    const et={es:{annular:'anular',total:'total',partial:'parcial',penumbral:'penumbral'},en:{annular:'annular',total:'total',partial:'partial',penumbral:'penumbral'}}[L][e.etype]||'';
    let title=e.ecl?(L==='es'?`Eclipse ${e.ecl==='sol'?'solar':'lunar'} ${et} en ${sg}`:`${e.ecl==='sol'?'Solar':'Lunar'} eclipse (${et}) in ${sg}`):(L==='es'?`Luna ${nw?'nueva':'llena'} en ${sg}`:`${nw?'New':'Full'} Moon in ${sg}`);
    let txt=L==='es'?`Cae en tu casa ${ROM[h]}, la de ${H[h]}. `:`It falls in your house ${ROM[h]}, the house of ${H[h]}. `;
    txt+=e.ecl?(L==='es'?'Los eclipses abren y cierran capítulos con rapidez: '+(nw?'lo que empieza ahora en estos temas tiene más fuerza de lo normal.':'algo en estos temas llega a su punto final o se revela.'):'Eclipses open and close chapters quickly: '+(nw?'what starts now in these areas carries extra force.':'something in these areas reaches its end or comes to light.')):(L==='es'?(nw?'Buen momento para sembrar intenciones en estos temas.':'Se ilumina y culmina lo que venías trabajando en estos temas.'):(nw?'A good moment to set intentions in these areas.':'What you have been working on in these areas comes to light and culminates.'));
    near(e.lon,natal,e.ecl?4:3).forEach(([n,a])=>{txt+=L==='es'?` Cae ${a==='conj'?'sobre':'frente a'} tu ${P[n]} natal, así que activa ${TX.tpl.na[L][n]}.`:` It falls ${a==='conj'?'on':'opposite'} your natal ${P[n]}, activating ${TX.tpl.na[L][n]}.`});
    txt+=' '+tipOther(e,h,L);
    return [title,txt,'',[nw?'●':'○']]}
}
function near(lon,natal,orb){const o=[];for(const n in natal){const d=Math.abs(norm(lon-natal[n].lon));if(d<=orb)o.push([n,'conj']);else if(Math.abs(d-180)<=orb)o.push([n,'opp'])}return o}

function monthSummary(m,evs,days,hOf,L,TX){
  const P=PNAME[L],H=TX.tpl.house[L];const [y,mm]=m.split('-').map(Number);
  const dm=days.filter(d=>d.d.startsWith(m));const a=dm[0].p[TK],b=dm[dm.length-1].p[TK];const ha=hOf(a[0]),hb=hOf(b[0]);
  const SH={es:{conj:'se une a',opp:'se opone a',sq:'tensa a',tri:'fluye con',sext:'apoya a'},en:{conj:'joins',opp:'opposes',sq:'squares',tri:'flows with',sext:'supports'}}[L];
  const PE=PNAME.es[TK],PI=PNAME.en[TK];let s=ha===hb?(L==='es'?`${PE} recorre tu casa ${ROM[ha]}, la de ${H[ha]}.`:`${PI} moves through your house ${ROM[ha]}, the house of ${H[ha]}.`):(L==='es'?`${PE} pasa de tu casa ${ROM[ha]} (${H[ha]}) a tu casa ${ROM[hb]} (${H[hb]}).`:`${PI} moves from your house ${ROM[ha]} (${H[ha]}) into your house ${ROM[hb]} (${H[hb]}).`);
  evs.filter(e=>e.t===TK&&(e.kind==='station'||e.kind==='ingress')).forEach(e=>{s+=' '+e[L].title+(L==='es'?` el ${+e.date.slice(8)}.`:` on the ${+e.date.slice(8)}th.`)});
  const ma=evs.filter(e=>e.kind==='asp'&&e.t===TK&&e.a!=='sext');
  if(ma.length){const parts=ma.map(e=>(e.n===TK&&e.a==='conj')?(L==='es'?`vuelve a su punto natal, tu retorno de ${PE} (${+e.date.slice(8)})`:`returns to its natal point, your ${PI} return (${+e.date.slice(8)})`):(L==='es'?`${SH[e.a]} tu ${P[e.n]} natal (${+e.date.slice(8)})`:`${SH[e.a]} your natal ${P[e.n]} (${+e.date.slice(8)})`));
    const j=parts.length>1?parts.slice(0,-1).join(', ')+(L==='es'?' y ':' and ')+parts[parts.length-1]:parts[0]; s+=(L==='es'?` ${PE} en tránsito `:` Transiting ${PI} `)+j+'.'}
  evs.filter(e=>e.kind==='luna'&&e.ecl).forEach(e=>{s+=' '+e[L].title+(L==='es'?` el ${+e.date.slice(8)}, en tu casa ${ROM[e.h]}.`:` on the ${+e.date.slice(8)}th, in your house ${ROM[e.h]}.`)});
  return {title:`${MES[L][mm-1][0].toUpperCase()+MES[L][mm-1].slice(1)} ${y}`,text:s};
}

// Análisis gratuito de toda la temporada en párrafos (máx. 2000 caracteres)
const PROFT={es:['','identidad y comienzos','dinero y recursos','comunicación y entorno','hogar y raíces','creatividad y romance','trabajo y rutina','pareja y asociaciones','transformación y bienes compartidos','viajes, estudios y filosofía','carrera y reputación','amistades y proyectos','retiro e introspección'],
 en:['','identity and beginnings','money and resources','communication and surroundings','home and roots','creativity and romance','work and routine','partnership and associations','transformation and shared resources','travel, study and philosophy','career and reputation','friendships and projects','retreat and introspection']};
const ASCQ={es:['iniciativa, valentía y arranques','constancia, cuerpo y disfrute','curiosidad, palabra y movimiento','cuidado, raíces y emoción','brillo, creatividad y corazón','orden, oficio y salud','vínculos, equilibrio y acuerdos','intensidad, entrega y transformación','búsqueda, viajes y sentido','estructura, metas y responsabilidad','libertad, amistades y futuro','sensibilidad, intuición y entrega'],
 en:['initiative, courage and fresh starts','steadiness, the body and pleasure','curiosity, words and movement','care, roots and emotion','radiance, creativity and heart','order, craft and health','bonds, balance and agreements','intensity, commitment and transformation','searching, travel and meaning','structure, goals and responsibility','freedom, friendship and the future','sensitivity, intuition and surrender']};

const VACT={es:['','mostrarte como eres y amar tu propio reflejo','darte el valor que tienes y revisar lo que ganas y lo que gastas','decir lo que sientes y escuchar de verdad','sanar la raíz de tus afectos y hacer de tu casa un refugio','volver a jugar, a crear y a enamorarte de algo','cuidar tu cuerpo con cariño y disfrutar tu día a día','hablar claro en tus vínculos y elegir con quién te comprometes','abrirte a la intimidad y soltar lo que ya cumplió su ciclo','apasionarte por aprender, viajar o creer en algo','amar tu vocación y pedir el reconocimiento que mereces','encontrar a tu gente y soñar en compañía','sanar en silencio y perdonar lo que pesa'],
 en:['','show up as you are and love your own reflection','give yourself the worth you have and review what you earn and spend','say what you feel and truly listen','heal the root of your affections and make your home a refuge','play, create and fall in love with something again','care for your body with tenderness and enjoy your daily life','speak clearly in your bonds and choose who you commit to','open up to intimacy and let go of what has completed its cycle','grow passionate about learning, travel or believing in something','love your vocation and ask for the recognition you deserve','find your people and dream in company','heal in silence and forgive what weighs on you']};
const MTR={es:'Mercurio en Sagitario abre conversaciones, ideas y búsquedas de sentido sobre',en:'Mercury in Sagittarius opens conversations, ideas and a search for meaning around'};
const MACT={es:['','decir quién eres con tus propias palabras y atreverte a una idea nueva sobre ti','pensar en grande sobre tu dinero y aprender algo que aumente lo que vales','abrir conversaciones honestas con tu gente cercana y estudiar lo que te da curiosidad','hablar en casa de lo que de verdad importa y entender de dónde vienen tus creencias','escribir, crear y jugar con ideas que te entusiasmen','ordenar tu día con una visión más amplia y aprender una manera mejor de trabajar','decir la verdad en tus vínculos y escuchar la perspectiva del otrx','hablar de lo que normalmente callas y entender a fondo un tema que te inquieta','planear un viaje, un estudio o una búsqueda que le dé sentido a tu vida','comunicar tu visión profesional y presentar tus ideas con confianza','compartir tus ideas con tu comunidad y soñar en voz alta tus proyectos','escuchar tu voz interior y escribir lo que tu intuición ya sabe'],
 en:['','say who you are in your own words and dare a new idea about yourself','think big about your money and learn something that increases your worth','open honest conversations with the people close to you and study what makes you curious','talk at home about what truly matters and understand where your beliefs come from','write, create and play with ideas that excite you','organize your day with a wider view and learn a better way of working','tell the truth in your bonds and listen to the other person’s perspective','talk about what you usually keep silent and understand a topic that unsettles you','plan a trip, a course or a quest that gives your life meaning','communicate your professional vision and present your ideas with confidence','share your ideas with your community and dream your projects out loud','listen to your inner voice and write down what your intuition already knows']};
function summaryT(D,best,birthISO,L,TX,LY){const C=window.TCFG[TK];if(!C)return [];
  const P=PNAME[L],n=D.natal,hOf=l=>houseOf(D.cusps,l),HT=TX.tpl.house[L],NA=TX.tpl.na[L],TR=TX.tpl.tr[L];const es=L==='es';const MON=ds=>MES[L][+ds.slice(5,7)-1];
  const join=a=>a.length>1?a.slice(0,-1).join(', ')+(es?' y ':' and ')+a[a.length-1]:a[0];const s0=C.sign*30;
  const hs=hOf(s0+15),h0=hOf(s0+0.2),hx=hOf(s0+29.9),S=[];const nm=C.name[L];const da=dFullL(C.a,L),de=dFullL(C.e,L);
  const inS=Object.keys(n).filter(k=>n[k]&&n[k].lon>=s0&&n[k].lon<s0+30&&!['Nodo','Quirón','Lilith'].includes(k));
  let p1=es?`Del ${da} al ${de}, ${nm} ${h0===hx?`recorre tu casa ${ROM[h0]}, la de ${HT[h0]}`:`pasa de tu casa ${ROM[h0]}, la de ${HT[h0]}, a tu casa ${ROM[hx]}, la de ${HT[hx]}`}. ${C.house.es}`:`From ${da} to ${de}, ${nm} ${h0===hx?`moves through your house ${ROM[h0]}, the house of ${HT[h0]}`:`moves from your house ${ROM[h0]}, the house of ${HT[h0]}, into your house ${ROM[hx]}, the house of ${HT[hx]}`}. ${C.house.en}`;
  if(inS.length)p1+=es?` Naciste con ${join(inS.map(k=>k==='ASC'?'el Ascendente':P[k]))} en ${C.sg.es}, así que este tránsito te habla de forma muy directa.`:` You were born with your ${join(inS.map(k=>P[k]))} in ${C.sg.en}, so this transit speaks to you very directly.`;
  S.push({p:10,t:p1});
  if(LY&&LY.a){const A=LY.a,pr=A.prof,R=A.sr,SG=SIGNS[L];const mR=houseOf(R.cusps,s0+15);
    S.push({p:9.6,t:es?`Este tránsito lo vives dentro de tu año de casa ${ROM[pr.house]} de profección: a tus ${pr.age} años toca ${PROFT[L][pr.house]}. Tu retorno solar vigente, el de ${R.year}, tiene el Ascendente en ${SG[R.ascSign]}: un tono de ${ASCQ.es[R.ascSign]}. ${C.sg.es} cae en su casa ${ROM[mR]}, así que el tránsito también mueve ${HT[mR]}.`:`You live this transit inside your house ${ROM[pr.house]} profection year: at age ${pr.age} the theme is ${PROFT[L][pr.house]}. Your current solar return, the ${R.year} one, has its Ascendant in ${SG[R.ascSign]}: a tone of ${ASCQ.en[R.ascSign]}. ${C.sg.en} falls in its house ${ROM[mR]}, so the transit also stirs ${HT[mR]}.`})}
  S.push({p:8,t:C.stages[L]});
  const PERS=['Sol','Luna','ASC','MC','Mercurio','Venus','Marte',TK];const SH={es:{conj:'se une a',opp:'se opone a',sq:'tensa'},en:{conj:'joins',opp:'opposes',sq:'squares'}}[L];
  const g={};D.events.filter(e=>e.kind==='asp'&&e.t===TK&&PERS.includes(e.n)&&['conj','opp','sq'].includes(e.a)).forEach(e=>{const k=e.n+'|'+e.a;(g[k]=g[k]||[]).push(e)});
  const W={Sol:7,Luna:7,ASC:6,MC:6,Mercurio:5,Venus:4,Marte:4},WA={conj:3,opp:2,sq:1};const top=Object.keys(g).sort((a,b)=>{const[x,y]=a.split('|'),[u,v]=b.split('|');return ((W[u]||8)+WA[v]+g[b].length)-((W[x]||8)+WA[y]+g[a].length)}).slice(0,3);
  const fd=ds=>es?`el ${+ds.slice(8)} de ${MON(ds)} de ${ds.slice(0,4)}`:`on ${MON(ds)} ${+ds.slice(8)}, ${ds.slice(0,4)}`;
  if(top.length){const parts=top.map(k=>{const[nn,a]=k.split('|');const d0=g[k][0].date;if(nn===TK&&a==='conj')return (es?`${fd(d0)} `:`${fd(d0)} `)+C.ret.b[L];return es?`${fd(d0)} ${P[TK]} ${SH[a]} tu ${P[nn]} natal y pone el foco en ${NA[nn]}.`:`${fd(d0)} ${P[TK]} ${SH[a]} your natal ${P[nn]} and focuses on ${NA[nn]}.`});
    const cp=parts.map(x=>x[0].toUpperCase()+x.slice(1));cp[0]=cp[0][0].toLowerCase()+cp[0].slice(1);S.push({p:9,t:(es?'Los momentos más intensos: ':'The most intense moments: ')+cp.join(' ')})}
  const rh=hOf(n[C.ruler.k].lon);S.push({p:7,t:C.ruler[L]+(es?` En tu carta, tu ${P[C.ruler.k]} natal está en tu casa ${ROM[rh]}, la de ${HT[rh]}.`:` In your chart, your natal ${P[C.ruler.k]} is in your house ${ROM[rh]}, the house of ${HT[rh]}.`)});
  if(best){const y=best.a.slice(0,4),y2=best.e.slice(0,4);const yr=y===y2?y:`${y}-${y2.slice(2)}`;const born=birthISO>=best.a&&birthISO<=best.e;
    S.push({p:5,t:born?(es?`Naciste durante una temporada de ${nm} muy parecida a esta: es un regreso a algo muy tuyo.`:`You were born during a ${nm} season very similar to this one: a return to something very much yours.`):(es?`La temporada de ${nm} que más se parece a esta en tu carta fue en ${yr}. Recordar qué vivías entonces te da pistas de lo que puede volver ahora.`:`The ${nm} season most similar to this one in your chart was ${yr}. Remembering what you lived then gives you clues about what may come back now.`)})}
  S.push({p:9.5,t:(es?'Por tanto, este tránsito te invita a ':'So this transit invites you to ')+C.act[L][hs]+(LY&&LY.a?(es?`, con la mirada puesta en ${PROFT[L][LY.a.prof.house]}, que es el tema de tu año`:`, keeping an eye on ${PROFT[L][LY.a.prof.house]}, the theme of your year`):'')+'. '+C.ally[L]});
  const out=S.slice();const len=a=>a.map(x=>x.t).join(' ').length;while(len(out)>3000){let mi=0;out.forEach((x,i)=>{if(x.p<out[mi].p)mi=i});out.splice(mi,1)}
  return out.map(x=>x.t)}
function dFullL(ds,L){const m=MES[L][+ds.slice(5,7)-1];return L==='es'?`${+ds.slice(8)} de ${m} de ${ds.slice(0,4)}`:`${m} ${+ds.slice(8)}, ${ds.slice(0,4)}`}
function summaryM(D,best,birthISO,L,TX,LY){
  const P=PNAME[L],n=D.natal,hOf=l=>houseOf(D.cusps,l),HT=TX.tpl.house[L],NA=TX.tpl.na[L],TR=TX.tpl.tr[L];
  const es=L==='es';const MON=ds=>MES[L][+ds.slice(5,7)-1];
  const join=a=>a.length>1?a.slice(0,-1).join(', ')+(es?' y ':' and ')+a[a.length-1]:a[0];
  const hs=hOf(255),h0=hOf(240.2),hx=hOf(269.9),hc=hOf(270.1),hn=hOf(256.95),jh=hOf(147.02),mh=hOf(155);const S=[];
  const inS=Object.keys(n).filter(k=>n[k]&&n[k].lon>=240&&n[k].lon<270&&!['Nodo','Quirón','Lilith'].includes(k));
  let p1=es?`Del 6 al 25 de diciembre de 2026, Mercurio en Sagitario ${h0===hx?`recorre tu casa ${ROM[h0]}, la de ${HT[h0]}`:`pasa de tu casa ${ROM[h0]}, la de ${HT[h0]}, a tu casa ${ROM[hx]}, la de ${HT[hx]}`}. Ahí piensas en grande, buscas sentido y te dan ganas de decir la verdad, y ahí también puede asomar la exageración o la prisa por opinar.`:`From December 6 to 25, 2026, Mercury in Sagittarius ${h0===hx?`moves through your house ${ROM[h0]}, the house of ${HT[h0]}`:`moves from your house ${ROM[h0]}, the house of ${HT[h0]}, into your house ${ROM[hx]}, the house of ${HT[hx]}`}. That is where you think big, look for meaning and feel like telling the truth, and where exaggeration or the rush to give your opinion may show up too.`;
  if(inS.length)p1+=es?` Naciste con ${join(inS.map(k=>k==='ASC'?'el Ascendente':P[k]))} en Sagitario, así que este tránsito te habla de forma muy directa.`:` You were born with your ${join(inS.map(k=>P[k]))} in Sagittarius, so this transit speaks to you very directly.`;
  S.push({p:10,t:p1});
  if(LY&&LY.a){const A=LY.a,pr=A.prof,R=A.sr,SG=SIGNS[L],ln=pr.lordNat;const mR=houseOf(R.cusps,255);
    let t=es?`Este tránsito lo vives dentro de tu año de casa ${ROM[pr.house]} de profección: a tus ${pr.age} años toca ${PROFT[L][pr.house]}.`:`You live this transit inside your house ${ROM[pr.house]} profection year: at age ${pr.age} the theme is ${PROFT[L][pr.house]}.`;
    t+=es?` Tu retorno solar vigente, el de ${R.year}, tiene el Ascendente del año en ${SG[R.ascSign]}: un tono de ${ASCQ.es[R.ascSign]}. Sagitario, por donde camina Mercurio, cae en su casa ${ROM[mR]}, así que el tránsito también mueve ${HT[mR]}.`:` Your current solar return, the ${R.year} one, has this year's Ascendant in ${SG[R.ascSign]}: a tone of ${ASCQ.en[R.ascSign]}. Sagittarius, where Mercury walks, falls in its house ${ROM[mR]}, so the transit also stirs ${HT[mR]}.`;
    S.push({p:9.6,t})}
  S.push({p:8,t:es?`Abrir, del 6 al 11 de diciembre: Mercurio entra a tu casa ${ROM[h0]} y en pocos días hace trígono a Neptuno, oposición a Urano, sextil a Plutón, cuadratura a Marte en Virgo y trígono a Saturno; la Luna nueva en Sagitario del 8 cae en tu casa ${ROM[hn]}, la de ${HT[hn]}, buen momento para sembrar una idea. Explorar, del 12 al 20: Júpiter, el regente de Sagitario, se pone retrógrado el 12 en tu casa ${ROM[jh]} y te pide revisar en qué crees. Aterrizar, del 21 al 25: Mercurio hace trígono a Júpiter el 23 y el 25 entra en Capricornio por tu casa ${ROM[hc]}, la de ${HT[hc]}.`:`Open, December 6 to 11: Mercury enters your house ${ROM[h0]} and within a few days trines Neptune, opposes Uranus, sextiles Pluto, squares Mars in Virgo and trines Saturn; the New Moon in Sagittarius on the 8th falls in your house ${ROM[hn]}, the house of ${HT[hn]}, a good moment to plant an idea. Explore, December 12 to 20: Jupiter, ruler of Sagittarius, turns retrograde on the 12th in your house ${ROM[jh]} and asks you to review what you believe. Land, December 21 to 25: Mercury trines Jupiter on the 23rd and on the 25th enters Capricorn through your house ${ROM[hc]}, the house of ${HT[hc]}.`});
  const PERS=['Sol','Luna','ASC','MC','Mercurio','Venus','Marte'];
  const SH={es:{conj:'se une a',opp:'se opone a',sq:'tensa'},en:{conj:'joins',opp:'opposes',sq:'squares'}}[L];
  const g={};D.events.filter(e=>e.kind==='asp'&&e.t==='Mercurio'&&PERS.includes(e.n)&&['conj','opp','sq'].includes(e.a)).forEach(e=>{const k=e.n+'|'+e.a;(g[k]=g[k]||[]).push(e)});
  const W={Sol:7,Luna:7,ASC:6,MC:6,Mercurio:5,Venus:4,Marte:4},WA={conj:3,opp:2,sq:1};
  const top=Object.keys(g).sort((a,b)=>{const[x,y]=a.split('|'),[u,v]=b.split('|');return (W[u]+WA[v]+g[b].length)-(W[x]+WA[y]+g[a].length)}).slice(0,3);
  const fd=ds=>es?`el ${+ds.slice(8)} de ${MON(ds)}`:`on ${MON(ds)} ${+ds.slice(8)}`;
  if(top.length){const parts=top.map(k=>{const[nn,a]=k.split('|');const d0=g[k][0].date;
      if(nn==='Mercurio'&&a==='conj')return es?`${fd(d0)} Mercurio vuelve a tu Mercurio natal: es tu retorno de Mercurio, un nuevo ciclo anual para tu mente y tu palabra.`:`${fd(d0)} Mercury returns to your natal Mercury: your Mercury return, a new yearly cycle for your mind and your words.`;
      return es?`${fd(d0)} Mercurio ${SH[a]} tu ${P[nn]} natal y pone en palabras ${NA[nn]}.`:`${fd(d0)} Mercury ${SH[a]} your natal ${P[nn]} and puts ${NA[nn]} into words.`});
    const cp=parts.map(x=>x[0].toUpperCase()+x.slice(1));cp[0]=cp[0][0].toLowerCase()+cp[0].slice(1);S.push({p:9,t:(es?'Los momentos más intensos: ':'The most intense moments: ')+cp.join(' ')})}
  const SL=['Plutón','Neptuno','Urano','Saturno','Júpiter'];const seen=new Set();const byT={};
  D.events.filter(e=>e.kind==='asp'&&SL.includes(e.t)&&['Sol','Luna','ASC','MC','Mercurio'].includes(e.n)&&['conj','opp','sq'].includes(e.a)).forEach(e=>{const k=e.t+e.n;if(seen.has(k))return;seen.add(k);(byT[e.t]=byT[e.t]||[]).push(`${NA[e.n]} (${MON(e.date)})`)});
  const bg=SL.filter(t=>byT[t]).slice(0,2).map(t=>`${TR[t]} ${join(byT[t].slice(0,2))}.`);
  if(bg.length)S.push({p:6,t:(es?'De fondo, el cielo lento también se mueve en tu carta. ':'In the background, the slow planets are also moving in your chart. ')+bg.join(' ')});
  S.push({p:7,t:es?`Sagitario lo rige Júpiter, que camina por Leo en tu casa ${ROM[jh]}, la de ${HT[jh]}: lo que piensas y dices en ${HT[hs]} encuentra su sentido a través de ${HT[jh]}. Y el 9 de diciembre Mercurio tensa a Marte en Virgo, que va por tu casa ${ROM[mh]}: cuida el tono y aterriza las ideas en pasos concretos.`:`Sagittarius is ruled by Jupiter, which walks through Leo in your house ${ROM[jh]}, the house of ${HT[jh]}: what you think and say in ${HT[hs]} finds its meaning through ${HT[jh]}. And on December 9 Mercury squares Mars in Virgo, which is moving through your house ${ROM[mh]}: watch your tone and turn ideas into concrete steps.`});
  if(best){const y=best.a.slice(0,4),y2=best.e.slice(0,4);const yr=y===y2?y:`${y}-${y2.slice(2)}`;const born=birthISO>=best.a&&birthISO<=best.e;
    S.push({p:5,t:born?(es?'Naciste durante una temporada de Mercurio en Sagitario muy parecida a esta: es un regreso a tu manera original de pensar y de decir las cosas.':'You were born during a Mercury in Sagittarius season very similar to this one: a return to your original way of thinking and saying things.'):(es?`La temporada de Mercurio en Sagitario que más se parece a esta en tu carta fue en ${yr}. Recordar qué estudiabas, qué planeabas o qué conversaciones tuviste entonces te da pistas de lo que puede volver ahora.`:`The Mercury in Sagittarius season most similar to this one in your chart was ${yr}. Remembering what you were studying, planning or talking about then gives you clues about what may come back now.`)})}
  S.push({p:9.5,t:(es?'Por tanto, este tránsito te invita a ':'So this transit invites you to ')+MACT[L][hs]+(LY&&LY.a?(es?`, con la mirada puesta en ${PROFT[L][LY.a.prof.house]}, que es el tema de tu año`:`, keeping an eye on ${PROFT[L][LY.a.prof.house]}, the theme of your year`):'')+(es?'. Tu mejor aliada es la curiosidad: pregunta, escucha y di tu verdad con tacto.':'. Your best ally is curiosity: ask, listen and tell your truth with tact.')});
  const out=S.slice();const len=a=>a.map(x=>x.t).join(' ').length;
  while(len(out)>3000){let mi=0;out.forEach((x,i)=>{if(x.p<out[mi].p)mi=i});out.splice(mi,1)}
  return out.map(x=>x.t)}
function summaryV(D,best,birthISO,L,TX,LY){
  const P=PNAME[L],n=D.natal,hOf=l=>houseOf(D.cusps,l),HT=TX.tpl.house[L],NA=TX.tpl.na[L],TR=TX.tpl.tr[L];
  const es=L==='es';const MON=ds=>MES[L][+ds.slice(5,7)-1];
  const join=a=>a.length>1?a.slice(0,-1).join(', ')+(es?' y ':' and ')+a[a.length-1]:a[0];
  const hs=hOf(225),h0=hOf(214),hl=hOf(202.86),hx=hOf(239.9);const S=[];
  const inS=Object.keys(n).filter(k=>n[k]&&n[k].lon>=210&&n[k].lon<240&&!['Nodo','Quirón','Lilith'].includes(k));
  let p1=es?`Del 10 de septiembre de 2026 al 7 de enero de 2027, Venus en Escorpio pasa por tu casa ${ROM[hs]}, la de ${HT[hs]}. Ahí revisas lo que amas, lo que deseas y lo que vales, y ahí también pueden asomar los celos o la necesidad de control.`:`From September 10, 2026 to January 7, 2027, Venus in Scorpio moves through your house ${ROM[hs]}, the house of ${HT[hs]}. That is where you review what you love, what you desire and what you are worth, and where jealousy or the need for control may show up too.`;
  if(inS.length)p1+=es?` Naciste con ${join(inS.map(k=>P[k]))} en Escorpio, así que este tránsito te habla de forma muy directa.`:` You were born with your ${join(inS.map(k=>P[k]))} in Scorpio, so this transit speaks to you very directly.`;
  S.push({p:10,t:p1});
  if(LY&&LY.a){const A=LY.a,pr=A.prof,R=A.sr,SG=SIGNS[L],ln=pr.lordNat;const mR=houseOf(R.cusps,225);
    let t=es?`Este tránsito lo vives dentro de tu año de casa ${ROM[pr.house]} de profección: a tus ${pr.age} años toca ${PROFT[L][pr.house]}.`:`You live this transit inside your house ${ROM[pr.house]} profection year: at age ${pr.age} the theme is ${PROFT[L][pr.house]}.`;
    t+=es?` Tu retorno solar vigente, el de ${R.year}, tiene el Ascendente del año en ${SG[R.ascSign]}: un tono de ${ASCQ.es[R.ascSign]}. Escorpio, por donde camina Venus, cae en su casa ${ROM[mR]}, así que el tránsito también mueve ${HT[mR]}.`:` Your current solar return, the ${R.year} one, has this year's Ascendant in ${SG[R.ascSign]}: a tone of ${ASCQ.en[R.ascSign]}. Scorpio, where Venus walks, falls in its house ${ROM[mR]}, so the transit also stirs ${HT[mR]}.`;
    S.push({p:9.6,t})}
  S.push({p:8,t:es?`Llegar, del 10 de septiembre al 3 de octubre: Venus entra a tu casa ${ROM[h0]} y despierta el deseo de vínculos verdaderos en ${HT[h0]}. Revisar, del 3 de octubre al 13 de noviembre: Venus retrocede${hl!==h0?` hasta tu casa ${ROM[hl]}`:''} y te pide repasar ${HT[hl]}. Integrar, del 13 de noviembre al 7 de enero: retoma su marcha, vuelve a Escorpio el 4 de diciembre y sale hacia Sagitario por tu casa ${ROM[hx]}, la de ${HT[hx]}.`:`Arrive, September 10 to October 3: Venus enters your house ${ROM[h0]} and awakens the wish for true bonds in ${HT[h0]}. Review, October 3 to November 13: Venus moves back${hl!==h0?` into your house ${ROM[hl]}`:''} and asks you to go over ${HT[hl]}. Integrate, November 13 to January 7: it moves forward again, returns to Scorpio on December 4 and leaves for Sagittarius through your house ${ROM[hx]}, the house of ${HT[hx]}.`});
  const PERS=['Sol','Luna','ASC','MC','Mercurio','Venus','Marte'];
  const SH={es:{conj:'se une a',opp:'se opone a',sq:'tensa'},en:{conj:'joins',opp:'opposes',sq:'squares'}}[L];
  const g={};D.events.filter(e=>e.kind==='asp'&&e.t==='Venus'&&PERS.includes(e.n)&&['conj','opp','sq'].includes(e.a)).forEach(e=>{const k=e.n+'|'+e.a;(g[k]=g[k]||[]).push(e)});
  const W={Sol:7,Luna:7,ASC:6,MC:6,Venus:5,Marte:5,Mercurio:4},WA={conj:3,opp:2,sq:1};
  const top=Object.keys(g).sort((a,b)=>{const[x,y]=a.split('|'),[u,v]=b.split('|');return (W[u]+WA[v]+g[b].length)-(W[x]+WA[y]+g[a].length)}).slice(0,3);
  if(top.length){const parts=top.map(k=>{const[nn,a]=k.split('|');const ms=join([...new Set(g[k].map(e=>MON(e.date)))]);
      if(nn==='Venus'&&a==='conj')return es?`En ${ms} Venus vuelve a tu Venus natal: es tu retorno de Venus, un nuevo ciclo anual para tus afectos y tu valor propio.`:`In ${ms} Venus returns to your natal Venus: your Venus return, a new yearly cycle for your affections and self-worth.`;
      return es?`En ${ms} Venus ${SH[a]} tu ${P[nn]} natal y pone en juego ${NA[nn]}.`:`In ${ms} Venus ${SH[a]} your natal ${P[nn]} and puts ${NA[nn]} in play.`});
    parts[0]=parts[0][0].toLowerCase()+parts[0].slice(1);S.push({p:9,t:(es?'Los momentos más intensos: ':'The most intense moments: ')+parts.join(' ')})}
  const SL=['Plutón','Neptuno','Urano','Saturno','Júpiter'];const seen=new Set();const byT={};
  D.events.filter(e=>e.kind==='asp'&&SL.includes(e.t)&&['Sol','Luna','ASC','MC','Venus'].includes(e.n)&&['conj','opp','sq'].includes(e.a)).forEach(e=>{const k=e.t+e.n;if(seen.has(k))return;seen.add(k);(byT[e.t]=byT[e.t]||[]).push(`${NA[e.n]} (${MON(e.date)})`)});
  const bg=SL.filter(t=>byT[t]).slice(0,2).map(t=>`${TR[t]} ${join(byT[t].slice(0,2))}.`);
  if(bg.length)S.push({p:6,t:(es?'De fondo, el cielo lento también se mueve en tu carta. ':'In the background, the slow planets are also moving in your chart. ')+bg.join(' ')});
  const mh=hOf(165);S.push({p:7,t:es?`Escorpio lo rige Marte, que ahora camina por Virgo en tu casa ${ROM[mh]}, la de ${HT[mh]}: lo que deseas en ${HT[hs]} se concreta a través de ${HT[mh]}, con método y paciencia.`:`Scorpio is ruled by Mars, now walking through Virgo in your house ${ROM[mh]}, the house of ${HT[mh]}: what you desire in ${HT[hs]} takes shape through ${HT[mh]}, with method and patience.`});
  if(best){const y=best.a.slice(0,4),y2=best.e.slice(0,4);const yr=y===y2?y:`${y}-${y2.slice(2)}`;const born=birthISO>=best.a&&birthISO<=best.e;
    S.push({p:5,t:born?(es?'Naciste durante una temporada de Venus en Escorpio muy parecida a esta: es un regreso a tu manera original de amar.':'You were born during a Venus in Scorpio season very similar to this one: a return to your original way of loving.'):(es?`La temporada de Venus en Escorpio que más se parece a esta en tu carta fue en ${yr}. Recordar qué vivías entonces en tus afectos te da pistas de lo que puede volver ahora.`:`The Venus in Scorpio season most similar to this one in your chart was ${yr}. Remembering what you lived then in your affections gives you clues about what may come back now.`)})}
  S.push({p:9.5,t:(es?'Por tanto, este tránsito te invita a ':'So this transit invites you to ')+VACT[L][hs]+(LY&&LY.a?(es?`, con la mirada puesta en ${PROFT[L][LY.a.prof.house]}, que es el tema de tu año`:`, keeping an eye on ${PROFT[L][LY.a.prof.house]}, the theme of your year`):'')+(es?'. Tu mejor aliada es la honestidad: con lxs demás y contigo.':'. Your best ally is honesty: with others and with yourself.')});
  const out=S.slice();const len=a=>a.map(x=>x.t).join(' ').length;
  while(len(out)>3000){let mi=0;out.forEach((x,i)=>{if(x.p<out[mi].p)mi=i});out.splice(mi,1)}
  return out.map(x=>x.t)}
function summary(D,best,birthISO,L,TX,LY){
  const P=PNAME[L],n=D.natal,hOf=l=>houseOf(D.cusps,l),HT=TX.tpl.house[L],NA=TX.tpl.na[L],TR=TX.tpl.tr[L];
  const es=L==='es';const MON=ds=>MES[L][+ds.slice(5,7)-1];
  const join=a=>a.length>1?a.slice(0,-1).join(', ')+(es?' y ':' and ')+a[a.length-1]:a[0];
  const hv=hOf(165),hs=hOf(150),hr=hOf(160.43),hl=hOf(140.93),hli=hOf(180);const S=[];
  // 1. dónde trabaja Marte
  const inV=Object.keys(n).filter(k=>n[k]&&n[k].lon>=150&&n[k].lon<180&&!['Nodo','Quirón','Lilith'].includes(k));
  let p1=es?`Del 25 de noviembre de 2026 al 14 de julio de 2027, Marte en Virgo trabaja en tu casa ${ROM[hv]}, la de ${HT[hv]}. Ahí vas a poner tu energía estos ocho meses, y ahí también puede asomar la prisa.`:`From November 25, 2026 to July 14, 2027, Mars in Virgo works in your house ${ROM[hv]}, the house of ${HT[hv]}. That is where your energy goes for these eight months, and where haste may show up too.`;
  if(inV.length)p1+=es?` Naciste con ${join(inV.map((k,i)=>(i===0&&k==='Sol'?'el ':i===0&&k==='Luna'?'la ':'')+P[k]))} en Virgo, así que esta temporada te habla de forma muy directa.`:` You were born with your ${join(inV.map(k=>P[k]))} in Virgo, so this season speaks to you very directly.`;
  S.push({p:10,t:p1});
  // 1b. el marco del año: profección y retorno solar vigente
  if(LY&&LY.a){const A=LY.a,Z=LY.z,pr=A.prof,R=A.sr,SG=SIGNS[L],ln=pr.lordNat,fd=d=>{const x=typeof d==='string'?d:d.toISOString().slice(0,10);return es?`${+x.slice(8)} de ${MES[L][+x.slice(5,7)-1]} de ${x.slice(0,4)}`:`${MES[L][+x.slice(5,7)-1]} ${+x.slice(8)}, ${x.slice(0,4)}`};
    const mR=houseOf(R.cusps,165);
    let t=es?`Esta temporada la vives dentro de tu año de casa ${ROM[pr.house]} de profección: a tus ${pr.age} años toca ${PROFT[L][pr.house]}.`
      :`You live this season inside your house ${ROM[pr.house]} profection year: at age ${pr.age} the theme is ${PROFT[L][pr.house]}.`;
    if(Z&&Z.prof.house!==pr.house)t+=es?` Desde tu cumpleaños pasas a tu año de casa ${ROM[Z.prof.house]} y el acento se mueve hacia ${PROFT[L][Z.prof.house]}.`:` From your birthday you move into your house ${ROM[Z.prof.house]} year and the focus shifts to ${PROFT[L][Z.prof.house]}.`;
    t+=es?` Tu retorno solar vigente, el de ${R.year}, tiene el Ascendente del año en ${SG[R.ascSign]}: un tono de ${ASCQ.es[R.ascSign]}. Su Sol cae en la casa ${ROM[R.sunH]} del retorno, la de ${HT[R.sunH]}, y Virgo, por donde camina Marte, cae en su casa ${ROM[mR]}, así que el tránsito también mueve ${HT[mR]}.`
      :` Your current solar return, the ${R.year} one, has this year's Ascendant in ${SG[R.ascSign]}: a tone of ${ASCQ.en[R.ascSign]}. Its Sun falls in house ${ROM[R.sunH]} of the return, ${HT[R.sunH]}, and Virgo, where Mars walks, falls in its house ${ROM[mR]}, so the transit also stirs ${HT[mR]}.`;
    if(Z&&Z.sr.year!==R.year)t+=es?` Desde tu anticumpleaños, el ${fd(R.end)}, toma el relevo tu retorno de ${Z.sr.year}, con Ascendente en ${SG[Z.sr.ascSign]}: ${ASCQ.es[Z.sr.ascSign]}.`:` From your anti-birthday on ${fd(R.end)}, your ${Z.sr.year} return takes over, with its Ascendant in ${SG[Z.sr.ascSign]}: ${ASCQ.en[Z.sr.ascSign]}.`;
    else if(Z&&Z.sr.overlap)t+=es?` En la recta final de la temporada ya se está gestando tu retorno de ${Z.sr.next.year}, con Ascendente en ${SG[Z.sr.next.ascSign]}, que entra en vigor el ${fd(Z.sr.end)}.`:` In the final stretch of the season your ${Z.sr.next.year} return is already taking shape, with its Ascendant in ${SG[Z.sr.next.ascSign]}, taking effect on ${fd(Z.sr.end)}.`;
    S.push({p:9.6,t});}
  // 2. los tres tiempos en tu carta
  S.push({p:8,t:es?`Avanzar, del 25 de noviembre al 10 de enero: Marte arranca en tu casa ${ROM[hs]} y empuja proyectos de ${HT[hs]}. Revisar, del 10 de enero al 1 de abril: Marte retrocede${hl!==hr?` hasta tu casa ${ROM[hl]}`:''} y te pide repasar ${HT[hl]}. Integrar, del 1 de abril al 14 de julio: retoma su marcha, vuelve a Virgo el 14 de mayo y cierra entrando en Libra por tu casa ${ROM[hli]}, la de ${HT[hli]}.`:`Move forward, November 25 to January 10: Mars starts in your house ${ROM[hs]} and pushes matters of ${HT[hs]}. Review, January 10 to April 1: Mars moves backward${hl!==hr?` into your house ${ROM[hl]}`:''} and asks you to revisit ${HT[hl]}. Integrate, April 1 to July 14: it moves forward again, returns to Virgo on May 14 and closes by entering Libra through your house ${ROM[hli]}, the house of ${HT[hli]}.`});
  // 3. cruces fuertes de Marte con puntos personales
  const PERS=['Sol','Luna','ASC','MC','Mercurio','Venus','Marte'];
  const SH={es:{conj:'se une a',opp:'se opone a',sq:'tensa'},en:{conj:'joins',opp:'opposes',sq:'squares'}}[L];
  const g={};D.events.filter(e=>e.kind==='asp'&&e.t==='Marte'&&PERS.includes(e.n)&&['conj','opp','sq'].includes(e.a)).forEach(e=>{const k=e.n+'|'+e.a;(g[k]=g[k]||[]).push(e)});
  const W={Sol:7,Luna:7,ASC:6,MC:6,Marte:5,Venus:4,Mercurio:4},WA={conj:3,opp:2,sq:1};
  const top=Object.keys(g).sort((a,b)=>{const[x,y]=a.split('|'),[u,v]=b.split('|');return (W[u]+WA[v]+g[b].length)-(W[x]+WA[y]+g[a].length)}).slice(0,3);
  if(top.length){const parts=top.map(k=>{const[nn,a]=k.split('|');const ms=join([...new Set(g[k].map(e=>MON(e.date)))]);
      if(nn==='Marte'&&a==='conj')return es?`En ${ms} Marte vuelve a tu Marte natal: es tu retorno de Marte, el arranque de un ciclo de dos años para tu deseo y tu manera de actuar.`:`In ${ms} Mars returns to your natal Mars: your Mars return, the start of a two-year cycle for your desire and the way you act.`;
      return es?`En ${ms} Marte ${SH[a]} tu ${P[nn]} natal y pone en juego ${NA[nn]}.`:`In ${ms} Mars ${SH[a]} your natal ${P[nn]} and puts ${NA[nn]} in play.`});
    parts[0]=parts[0][0].toLowerCase()+parts[0].slice(1);S.push({p:9,t:(es?'Los momentos más intensos: ':'The most intense moments: ')+parts.join(' ')})}
  // 4. de fondo: planetas lentos
  const SL=['Plutón','Neptuno','Urano','Saturno','Júpiter'];const seen=new Set();const byT={};
  D.events.filter(e=>e.kind==='asp'&&SL.includes(e.t)&&['Sol','Luna','ASC','MC'].includes(e.n)&&['conj','opp','sq'].includes(e.a)).forEach(e=>{const k=e.t+e.n;if(seen.has(k))return;seen.add(k);(byT[e.t]=byT[e.t]||[]).push(`${NA[e.n]} (${MON(e.date)})`)});
  const bg=SL.filter(t=>byT[t]).slice(0,2).map(t=>`${TR[t]} ${join(byT[t].slice(0,2))}.`);
  if(bg.length)S.push({p:6,t:(es?'De fondo, el cielo lento también se mueve en tu carta. ':'In the background, the slow planets are also moving in your chart. ')+bg.join(' ')});
  // 5. eclipses
  const ecl=D.events.filter(e=>e.kind==='luna'&&e.ecl);
  if(ecl.length){const parts=ecl.map(e=>{let s=es?`el ${e.ecl==='sol'?'solar':'lunar'} del ${+e.date.slice(8)} de ${MON(e.date)} cae en tu casa ${ROM[e.h]}`:`the ${e.ecl==='sol'?'solar':'lunar'} one on ${MON(e.date)} ${+e.date.slice(8)} falls in your house ${ROM[e.h]}`;
      for(const k of ['Sol','Luna','ASC','MC','Mercurio','Venus','Marte','Júpiter','Saturno','Nodo']){if(!n[k])continue;const d=Math.abs(((e.lon-n[k].lon+540)%360)-180);if(d<=4||Math.abs(d-180)<=4){s+=es?`, ${d<=4?'sobre':'frente a'} tu ${P[k]} natal`:`, ${d<=4?'on':'opposite'} your natal ${P[k]}`;break}}return s});
    S.push({p:7,t:(es?'Los eclipses aceleran capítulos: ':'Eclipses speed up chapters: ')+join(parts)+(es?'. Ahí algo puede abrirse o cerrarse rápido.':'. Something there may open or close quickly.')})}
  // 6. temporada parecida
  if(best){const y=best.a.slice(0,4),y2=best.e.slice(0,4);const yr=y===y2?y:`${y}-${y2.slice(2)}`;const born=birthISO>=best.a&&birthISO<=best.e;
    S.push({p:5,t:born?(es?'Naciste durante una temporada de Marte en Virgo muy parecida a esta: es un regreso a tu origen y a la manera en que aprendiste a actuar.':'You were born during a Mars in Virgo season very similar to this one: it is a return to your origins and to the way you learned to act.'):(es?`La vez que Marte hizo un camino más parecido en tu vida fue en ${yr}. Recordar qué vivías entonces te da pistas de lo que puede volver ahora.`:`The time Mars took the most similar path in your life was ${yr}. Remembering what you lived then gives you clues about what may come back now.`)})}
  // 7. cierre
  S.push({p:9.5,t:(es?'Por tanto, la temporada te invita a ':'So this season invites you to ')+ACT[L][hv]+(LY&&LY.a?(es?`, con la mirada puesta en ${PROFT[L][LY.a.prof.house]}, que es el tema de tu año`:`, keeping an eye on ${PROFT[L][LY.a.prof.house]}, the theme of your year`):'')+(es?'. Tu mejor aliado es el método: rutinas claras, pasos pequeños y cuidado del cuerpo.':'. Your best ally is method: clear routines, small steps and care for your body.')});
  const out=S.slice();const len=a=>a.map(x=>x.t).join(' ').length;
  while(len(out)>3000){let mi=0;out.forEach((x,i)=>{if(x.p<out[mi].p)mi=i});out.splice(mi,1)}
  return out.map(x=>x.t);
}

// temporadas pasadas de Marte en Virgo y la más parecida

// temporada más parecida, calculada sobre la carta de la persona
function similar(birthISO,wins,natal,cusps,TK,cur,curLons){
  const E=root.KEngine;if(!E)return null;
  const sep=(a,b)=>Math.abs(((a-b+540)%360)-180);
  const PTS=['Sol','Luna','Mercurio','Venus','Marte','Júpiter','Saturno','ASC','MC'].filter(k=>natal[k]);
  const AA={conj:0,opp:180,sq:90,tri:120};
  const hitsOf=lons=>{const S=new Set();PTS.forEach(k=>{const L0=natal[k].lon;for(const a in AA){if(lons.some(l=>Math.abs(sep(l,L0)-AA[a])<=1))S.add(k+'|'+a)}});return S};
  const lonsW=w=>{const o=[];const e=Date.parse(w.e+'T12:00:00Z');for(let t=Date.parse(w.a+'T12:00:00Z');t<=e;t+=864e5)o.push(E.bodyLon(TK,new Date(t)));return o};
  const mid=w=>new Date((Date.parse(w.a+'T12:00:00Z')+Date.parse(w.e+'T12:00:00Z'))/2);
  const SL=['Júpiter','Saturno','Urano','Neptuno','Plutón'];
  const ctx=t=>{const o={};SL.forEach(k=>o[k]=houseOf(cusps,E.bodyLon(k,t)));return o};
  const [by,bm,bd]=birthISO.split('-').map(Number);
  const prof=t=>{const y=t.getUTCFullYear(),m=t.getUTCMonth()+1,d=t.getUTCDate();const age=Math.max(0,y-by-((m<bm||(m===bm&&d<bd))?1:0));return age%12+1};
  const stHits=(rl,dl)=>{const o=new Set();PTS.forEach(k=>{[rl,dl].forEach(x=>{if(x==null)return;[0,90,180].forEach(A=>{if(Math.abs(sep(x,natal[k].lon)-A)<=2.5)o.add(k)})})});return o};
  const cS=hitsOf(curLons),cm=mid(cur),cC=ctx(cm),cP=prof(cm),cSt=stHits(cur.rl,cur.dl);
  const pool=wins.filter(w=>w.e>birthISO&&(cur.r?w.r:(TK!=='Mercurio'||!w.r)));
  let best=null;
  (pool.length?pool:wins.filter(w=>w.e>birthISO)).forEach(w=>{const wm=mid(w),S=hitsOf(lonsW(w)),C=ctx(wm),Pf=prof(wm),St=stHits(w.rl,w.dl);
    const inter=[...S].filter(x=>cS.has(x)),uni=new Set([...S,...cS]).size||1;
    const same=['Júpiter','Saturno'].filter(k=>C[k]===cC[k]);const stS=[...St].filter(k=>cSt.has(k));
    let sc=8*inter.length/uni+2*stS.length+(same.includes('Saturno')?2:0)+(same.includes('Júpiter')?1.5:0)+(Pf===cP?2:0);
    if(!best||sc>best.sc+1e-9||(Math.abs(sc-best.sc)<1e-9&&w.a>best.w.a))best={w,sc,shared:[...new Set(inter.map(x=>x.split('|')[0]))],stShared:stS,same,prof:Pf===cP?cP:0,hsat:C['Saturno'],hjup:C['Júpiter']}});
  return best}
function seasons(birthISO,ST){
  const doy=ds=>{const d=new Date(ds+'T12:00:00Z');return Math.round((d-Date.UTC(d.getUTCFullYear(),0,1))/864e5)};
  const cd=(a,b)=>{const x=Math.abs(doy(a)-doy(b));return Math.min(x,365-x)};
  const cur={a:'2026-11-25',rd:'2027-01-10',rl:160.43,back:'2027-02-21',dd:'2027-04-01',dl:140.93,ret:'2027-05-14',e:'2027-07-15'};
  const life=ST.wins.filter(w=>w.e>birthISO);
  let best=null,bs=1e9;
  life.forEach(w=>{ if(!w.r)return; let s=cd(w.a,cur.a)+cd(w.rd,cur.rd)+Math.abs(w.rl-cur.rl)*2+cd(w.dd,cur.dd)+cd(w.e,cur.e); s+=w.leo?0:60; if(s<bs){bs=s;best=w} });
  return {life,best};
}
const api={ASCQ,PROFT,summaryT,summaryM,summaryV,similar,addPassDates,tipOther,summary,build,seasons,fmt,houseOf,interp,PNAME,GLYPH,SIGNS,ROM,SG,MES};
if(typeof module!=='undefined')module.exports=api; else root.KApp=api;
})(typeof window!=='undefined'?window:globalThis);
