// ---- capas (natal · retorno solar + profección · progresiones · tránsitos) ----
const SRC='#f0a6c8', PRC='#b9a7ff';
const PROFT={es:['','identidad y comienzos','dinero y recursos','comunicación y entorno','hogar y raíces','creatividad y romance','trabajo y rutina','pareja y asociaciones','transformación y bienes compartidos','viajes, estudios y filosofía','carrera y reputación','amistades y proyectos','retiro e introspección'],
 en:['','identity and beginnings','money and resources','communication and surroundings','home and roots','creativity and romance','work and routine','partnership and associations','transformation and shared resources','travel, study and philosophy','career and reputation','friendships and projects','retreat and introspection']};

let LY={sr:false,prog:false,tr:true,ve:false};const VEC='#7fd8b4',VE_END='2027-01-07';try{const v=JSON.parse(localStorage.getItem('kb-capas')||'null');if(v)LY=Object.assign(LY,v)}catch(e){}
const FEM=['Luna','Venus'];
const LT={es:{h:'Capas',on:n=>n==1?'1 activa':n+' activas',natal:'Carta natal',base:'base',sr:'Retorno solar + profección',prog:'Progresiones',tr:'Marte en Virgo',ve:'Venus en Escorpio',pick:'Tránsito (elige uno)',lve:'Venus en Escorpio',veEye:'Tránsito · Venus en Escorpio',veH:'Venus en tu carta',
  lsr:'Retorno solar',lprog:'Progresadas',prof:'Año de profección',
  srEye:'Retorno solar',srH:'Tu año solar',profEye:'Profección anual',profH:'El tema de tu año',progEye:'Progresiones secundarias',progH:'Tu reloj interno',
  angN:{ASC:'Ascendente',IC:'Fondo del Cielo',DC:'Descendente',MC:'Medio Cielo'},yr:'año',lord:'regente del año',house:'casa',srCity:'Ciudad de tu cumpleaños',same:'la de tu nacimiento',chg:'Cambiar',useBirth:'Usar mi ciudad de nacimiento',ph:'Escribe y elige de la lista'},
 en:{h:'Layers',on:n=>n+' on',natal:'Natal chart',base:'base',sr:'Solar return + profection',prog:'Progressions',tr:'Mars in Virgo',ve:'Venus in Scorpio',pick:'Transit (choose one)',lve:'Venus in Scorpio',veEye:'Transit · Venus in Scorpio',veH:'Venus in your chart',
  lsr:'Solar return',lprog:'Progressed',prof:'Profection year',
  srEye:'Solar return',srH:'Your solar year',profEye:'Annual profection',profH:'The theme of your year',progEye:'Secondary progressions',progH:'Your inner clock',
  angN:{ASC:'Ascendant',IC:'IC',DC:'Descendant',MC:'Midheaven'},yr:'year',lord:'lord of the year',house:'house',srCity:'City of your birthday',same:'your birth city',chg:'Change',useBirth:'Use my birth city',ph:'Type and pick from the list'}};
function sector(a,b,r1,r2){const [x1,y1]=xy(a,r2),[x2,y2]=xy(b,r2),[x3,y3]=xy(b,r1),[x4,y4]=xy(a,r1);return `M${x1} ${y1} A${r2} ${r2} 0 0 0 ${x2} ${y2} L${x3} ${y3} A${r1} ${r1} 0 0 1 ${x4} ${y4} Z`}
function lyData(ds){return window.KLY?window.KLY.at(ds):null}
function ringGlyphs(items,r1,r2,col,gap,size,op){op=op==null?1:op;
  spread(items,gap).forEach(o=>{const [a,b]=xy(o.lon,r2),[c,d]=xy(o.lon,r2-7);el('line',{x1:a,y1:b,x2:c,y2:d,stroke:col,'stroke-width':1.4,opacity:op},gDyn);
    const [x,y]=xy(o.dl,(r1+r2)/2-2);const t=txt(gDyn,x,y,o.g,{'font-size':o.small?size*.62:size,fill:col,class:o.small?'num':'',opacity:op});
    el('title',{},t).textContent=o.tt})}
function drawDyn(i){
  gDyn.innerHTML='';gH.innerHTML='';const p=days[i].p,ds=days[i].d;
  NP.forEach(n=>{const h=document.getElementById('halo-'+n);if(h){h.setAttribute('stroke','none');h.setAttribute('fill','none');h.removeAttribute('class');h.removeAttribute('stroke-dasharray')}});
  const X=(LY.sr||LY.prog)?lyData(ds):null;const on={sr:LY.sr&&X,prog:LY.prog&&X,tr:true};
  let r=236;const S={};if(on.sr){const wd=X.sr.overlap?64:50;S.sr=[r-wd,r];r-=wd}if(on.prog){S.prog=[r-48,r];r-=48}if(on.tr){S.tr=[r-60,r];r-=60}
  const RC=r;
  Object.values(S).forEach(([a])=>el('circle',{cx:C,cy:C,r:a,fill:'none',stroke:'rgba(169,207,224,.3)','stroke-width':1},gDyn));
  D.cusps.forEach((c,k)=>{const ang=[0,3,6,9].includes(k);const [x1,y1]=xy(c,RC),[x2,y2]=xy(c,236);el('line',{x1,y1,x2,y2,stroke:ang?'rgba(245,215,110,.55)':'rgba(232,229,218,.13)','stroke-width':ang?1.4:1},gDyn)});
  if(on.sr){const pr=X.prof;
    el('path',{d:sector(pr.sign*30,pr.sign*30+30,322,354),fill:'rgba(245,215,110,.28)'},gH);
    const h=document.getElementById('halo-'+pr.lord);if(h){h.setAttribute('stroke','#f5d76e');h.setAttribute('stroke-width',2);h.setAttribute('stroke-dasharray','4 3');h.setAttribute('fill','rgba(245,215,110,.12)')}
    const [a,b]=S.sr;el('circle',{cx:C,cy:C,r:(a+b)/2,fill:'none',stroke:SRC,'stroke-opacity':.12,'stroke-width':b-a},gDyn);
    const srIt=(Q,lab)=>{const it=['Sol','Luna','Mercurio','Venus','Marte','Júpiter','Saturno','Urano','Neptuno','Plutón'].map(k=>({lon:Q.natal[k].lon,g:GL[k]+VS,tt:lab+': '+PN[L][k]+' '+fmt(Q.natal[k].lon)}));
      it.push({lon:Q.cusps[0],g:'AC',small:1,tt:lab+': ASC '+fmt(Q.cusps[0])},{lon:Q.cusps[9],g:'MC',small:1,tt:lab+': MC '+fmt(Q.cusps[9])});return it};
    const Rs=X.sr,yl=Q=>Q.year;
    const angL=(Q,r1,r2,op)=>[Q.cusps[0],Q.cusps[9]].forEach(l=>{const [x1,y1]=xy(l,r1),[x2,y2]=xy(l,r2);el('line',{x1,y1,x2,y2,stroke:SRC,'stroke-width':2,opacity:op},gDyn)});
    if(!Rs.overlap){angL(Rs,a,b,1);ringGlyphs(srIt(Rs,LT[L].lsr+' '+yl(Rs)),a,b,SRC,10,16)}
    else{const m=(a+b)/2,wN=Rs.w,opN=.4+.6*wN,opO=1-.6*wN;
      el('circle',{cx:C,cy:C,r:m,fill:'none',stroke:SRC,'stroke-opacity':.25,'stroke-dasharray':'3 4'},gDyn);
      angL(Rs.next,m,b,opN);ringGlyphs(srIt(Rs.next,LT[L].lsr+' '+yl(Rs.next)),m,b,SRC,10,14,opN);
      angL(Rs,a,m,opO);ringGlyphs(srIt(Rs,LT[L].lsr+' '+yl(Rs)),a,m,'#d98fb0',10,14,opO)}}
  if(on.prog){const [a,b]=S.prog;const P=X.prog.p;el('circle',{cx:C,cy:C,r:(a+b)/2,fill:'none',stroke:PRC,'stroke-opacity':.12,'stroke-width':b-a},gDyn);
    const it=['Sol','Luna','Mercurio','Venus','Marte'].map(k=>({lon:P[k].lon,g:GL[k]+VS,tt:LT[L].lprog+': '+PN[L][k]+' '+fmt(P[k].lon)}));
    it.push({lon:P.ASC.lon,g:'AC',small:1,tt:LT[L].lprog+': ASC '+fmt(P.ASC.lon)},{lon:P.MC.lon,g:'MC',small:1,tt:LT[L].lprog+': MC '+fmt(P.MC.lon)});
    ringGlyphs(it,a,b,PRC,11,16)}
  const act=active(i);
  if(on.tr){const [ri]=S.tr;const mh=houseOf(p[TK][0]);
    const FOC={[TK]:TKC};
    el('path',{d:wedge(mh,ri,322),fill:TK=='Venus'?'rgba(127,216,180,.10)':'rgba(255,122,92,.11)'},gH);
    act.forEach(x=>{const close=1-x.o/x.orb;const col=COL[x.a];const isF=!!FOC[x.k];
      if(isF){el('path',{d:wedge(D.natal[x.n].h,258,322),fill:col,opacity:(.05+.2*close).toFixed(3)},gH);
        const h=document.getElementById('halo-'+x.n);if(h){h.setAttribute('stroke',x.k=='Venus'?VEC:col);h.setAttribute('stroke-width',1.5+2*close);h.setAttribute('fill',col);h.setAttribute('fill-opacity',(.08+.25*close).toFixed(2));if(x.k=='Venus')h.setAttribute('stroke-dasharray','5 3');if(x.o<=1)h.setAttribute('class','pulse')}}
      if(!isF&&x.o>x.orb*.6)return;
      const [x1,y1]=xy(p[x.k][0],ri-2),[x2,y2]=xy(D.natal[x.n].lon,ri-2);
      el('line',{x1,y1,x2,y2,stroke:col,'stroke-width':isF?(1+3*close):1.2,opacity:(isF?.25+.75*close:.6).toFixed(2),'stroke-dasharray':(x.a=='tri'||x.a=='sext')?'6 5':'',filter:isF&&x.o<=1.5?'url(#glow)':''},gDyn)});
    const items=TP.concat('Luna').map(k=>({k,lon:p[k][0],r:p[k][1]}));const sm=ri<150;
    spread(items,sm?10:8.5).forEach(o=>{const fc=FOC[o.k];const col=fc||(o.k=='Marte'?'#ff7a5c':'#a9cfe0');
      const [a,b]=xy(o.lon,ri),[c,d]=xy(o.lon,ri+10);el('line',{x1:a,y1:b,x2:c,y2:d,stroke:col,'stroke-width':1.6},gDyn);
      if(fc){const fa=act.find(x=>x.k==o.k);const [hx,hy]=xy(o.dl,ri+31);const ring=fa?COL[fa.a]:fc;
        el('circle',{cx:hx,cy:hy,r:sm?15:19,fill:o.k=='Venus'?'rgba(127,216,180,.16)':'rgba(255,122,92,.18)',stroke:ring,'stroke-width':fa?2.5:1,filter:fa&&fa.o<=1.5?'url(#glow)':'',class:fa&&fa.o<=1?'pulse':''},gDyn)}
      const [x,y]=xy(o.dl,ri+31);const t=txt(gDyn,x,y,GL[o.k]+VS,{'font-size':fc?(sm?19:23):(sm?15:18),fill:col});
      if(o.r&&o.k!='Nodo'&&o.k!='Luna'){const [rx,ry]=xy(o.dl,ri+52);txt(gDyn,rx,ry,'℞',{'font-size':sm?8:10,fill:col,class:'num'})}
      el('title',{},t).textContent=PN[L][o.k]+' '+fmt(o.lon)+(o.r?' ℞':'')});
    const f=Math.max(.6,Math.min(1,RC/176));const ck=TK,cc=TKC,chh=houseOf(p[ck][0]);
    txt(gDyn,C,C-30*f,ck=='Marte'?(L=='es'?'MARTE':'MARS'):'VENUS',{'font-size':13*f,fill:'#a9b3a8',class:'num','letter-spacing':3*f});
    txt(gDyn,C,C,fmt(p[ck][0])+(p[ck][1]?' ℞':''),{'font-size':22*f,fill:cc,class:'num'});
    txt(gDyn,C,C+28*f,(L=='es'?'casa ':'house ')+ROM[chh],{'font-size':14*f,fill:'#e8e5da',class:'num'});
    if(f>.9)txt(gDyn,C,C+48,HT[L][chh],{'font-size':10.5,fill:'#a9b3a8',class:'num'});
  } else if(X){const f=Math.max(.6,Math.min(1,RC/176));
    txt(gDyn,C,C-28*f,(L=='es'?'AÑO DE CASA':'HOUSE YEAR'),{'font-size':12*f,fill:'#a9b3a8',class:'num','letter-spacing':3*f});
    txt(gDyn,C,C+2*f,ROM[X.prof.house]+' · '+SIGNS[L][X.prof.sign],{'font-size':24*f,fill:'#f5d76e',class:'num'});
    txt(gDyn,C,C+30*f,GL[X.prof.lord]+VS+' '+PN[L][X.prof.lord],{'font-size':14*f,fill:'#e8e5da'})}
  renderLayers(ds,X,p[TK][0]);
  return act}
function lyLegend(){let s='';if(LY.sr)s+=`<span><i style="background:${SRC}"></i>${LT[L].lsr}</span><span><i style="background:rgba(245,215,110,.55);border-radius:2px"></i>${LT[L].prof}</span>`;if(LY.prog)s+=`<span><i style="background:${PRC}"></i>${LT[L].lprog}</span>`;return s}
function renderCapas(){const box=document.getElementById('capas');if(!box)return;const T=LT[L];const n=2+(LY.sr?1:0)+(LY.prog?1:0);const wasOpen=box.open;
  const row=(k,c,lab,dis)=>`<label class="cap"><input type="checkbox" data-ly="${k}"${k=='natal'||LY[k]?' checked':''}${dis?' disabled':''}><i style="background:${c}"></i><span>${lab}</span>${dis?`<small>${T.base}</small>`:''}</label>`;
  const rad=(k,c,lab)=>`<label class="cap"><input type="radio" name="ktr" value="${k}"${TK==k?' checked':''}><i style="background:${c}"></i><span>${lab}</span></label>`;
  box.innerHTML=`<summary><span>${T.h}</span><small>${T.on(n)}</small></summary><div class="capbody">${row('natal','#f5d76e',T.natal,1)}${row('sr',SRC,T.sr)}${row('prog',PRC,T.prog)}<div class="caph">${T.pick}</div>${rad('Venus',VEC,T.ve)}${rad('Marte','#ff7a5c',T.tr)}</div>`;
  box.open=wasOpen;
  box.querySelectorAll('input[name=ktr]').forEach(x=>x.onchange=()=>{try{sessionStorage.setItem('ktr',x.value)}catch(e){}location.reload()});
  box.querySelectorAll('input[data-ly]').forEach(x=>x.onchange=()=>{if(x.dataset.ly=='natal')return;LY[x.dataset.ly]=x.checked;try{localStorage.setItem('kb-capas',JSON.stringify(LY))}catch(e){}renderCapas();drawTrack();update()})}
function profWheel(pr){const W=300,c=150,RUL=window.KLayers.RULER;const P=(r,deg)=>[c+r*Math.cos(deg*Math.PI/180),c-r*Math.sin(deg*Math.PI/180)];
  const arc=(r1,r2,d1,d2)=>{const [a,b]=P(r2,d1),[e,f]=P(r2,d2),[g,h]=P(r1,d2),[i,j]=P(r1,d1);return `M${a} ${b} A${r2} ${r2} 0 0 0 ${e} ${f} L${g} ${h} A${r1} ${r1} 0 0 1 ${i} ${j} Z`};
  const base=pr.age-pr.age%12;let g='';
  for(let k=1;k<=12;k++){const d1=180+(k-1)*30,d2=d1+30,dm=d1+15,sg=(pr.ascSign+k-1)%12,cur=k==pr.house;
    g+=`<path d="${arc(34,146,d1,d2)}" fill="${cur?'rgba(245,215,110,.22)':'rgba(7,16,13,.4)'}" stroke="rgba(201,164,92,.35)"/>`;
    let [x,y]=P(130,dm);g+=`<text x="${x}" y="${y}" fill="${cur?'#f5d76e':'#c9a45c'}" font-size="15" text-anchor="middle" dominant-baseline="central">${SG[sg]+VS}</text>`;
    [x,y]=P(103,dm);g+=`<text x="${x}" y="${y}" fill="${cur?'#f5d76e':'#e8e5da'}" font-size="11" text-anchor="middle" dominant-baseline="central" class="num">${ROM[k]}</text>`;
    [x,y]=P(84,dm);g+=`<text x="${x}" y="${y}" fill="${cur?'#f5d76e':'#a9b3a8'}" font-size="13" text-anchor="middle" dominant-baseline="central">${GL[RUL[sg]]+VS}</text>`;
    [x,y]=P(60,dm);g+=`<text x="${x}" y="${y}" fill="${cur?'#f5d76e':'#a9b3a8'}" font-size="${cur?13:10.5}" font-weight="${cur?600:400}" text-anchor="middle" dominant-baseline="central" class="num">${base+k-1}</text>`}
  [146,116,92,72,34].forEach(r=>g+=`<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="rgba(201,164,92,.3)"/>`);
  g+=`<text x="${c}" y="${c}" fill="#f5d76e" font-size="11" text-anchor="middle" dominant-baseline="central" class="num">AC</text>`;
  return `<svg class="profw" viewBox="0 0 ${W} ${W}" role="img" aria-label="${L=='es'?'Rueda de profecciones':'Profection wheel'}">${g}</svg>`}
// ---- lectura profunda del retorno solar ----
const SRASC={es:[
 'Un año con Ascendente en Aries te pide arrancar, tomar la iniciativa y mostrarte sin pedir permiso. El reto es la impaciencia: no todo se resuelve empujando.',
 'Un año con Ascendente en Tauro te pide bajar el ritmo, cuidar el cuerpo y construir algo que dure. El reto es la resistencia al cambio: aferrarte a lo conocido cuando ya pide moverse.',
 'Un año con Ascendente en Géminis se vive en movimiento: conversaciones, trayectos, aprendizajes y muchas puertas abiertas a la vez. Te vuelves más curioso, más ágil y más sociable. El reto es la dispersión: elegir qué conversación seguir y qué proyecto terminar.',
 'Un año con Ascendente en Cáncer pone al frente lo emocional, la casa y la familia; te muestras más sensible y protector. El reto es no encerrarte ni cargar con el ánimo de todos.',
 'Un año con Ascendente en Leo te pone en el escenario: más visible, más creativo y con ganas de que se note lo que haces. El reto es no depender del aplauso.',
 'Un año con Ascendente en Virgo te pide orden, oficio y cuidado del cuerpo; mejoras procesos y afinas detalles. El reto es la autoexigencia.',
 'Un año con Ascendente en Libra gira alrededor de los vínculos, la estética y los acuerdos; te muestras más diplomático. El reto es no perderte por complacer.',
 'Un año con Ascendente en Escorpio es intenso y transformador: vas a fondo, sueltas lo que ya no es tuyo. El reto es el control.',
 'Un año con Ascendente en Sagitario abre horizontes: viajes, estudios, fe y ganas de expandirte. El reto es prometer de más.',
 'Un año con Ascendente en Capricornio pide estructura, metas claras y responsabilidad; te ven más serio y capaz. El reto es la rigidez y el cansancio.',
 'Un año con Ascendente en Acuario te empuja a la libertad, a lo nuevo y a tu comunidad; rompes moldes. El reto es la distancia emocional.',
 'Un año con Ascendente en Piscis es sensible, intuitivo y creativo; te vuelves más permeable. El reto son los límites y la claridad.'],
en:['A year with an Aries Ascendant asks you to start, take the initiative and show up without asking permission. The challenge is impatience: not everything is solved by pushing.',
 'A year with a Taurus Ascendant asks you to slow down, care for your body and build something that lasts. The challenge is resisting change.',
 'A year with a Gemini Ascendant is lived in motion: conversations, short trips, learning and many doors open at once. You become more curious, quicker and more social. The challenge is scattering: choosing which conversation to follow and which project to finish.',
 'A year with a Cancer Ascendant puts emotions, home and family up front; you show up more sensitive and protective. The challenge is not shutting yourself in or carrying everyone\'s mood.',
 'A year with a Leo Ascendant puts you on stage: more visible, more creative and eager for your work to be seen. The challenge is not depending on applause.',
 'A year with a Virgo Ascendant asks for order, craft and care for the body; you improve processes and refine details. The challenge is self-demand.',
 'A year with a Libra Ascendant revolves around bonds, beauty and agreements; you show up more diplomatic. The challenge is not losing yourself to please.',
 'A year with a Scorpio Ascendant is intense and transforming: you go deep and let go of what is no longer yours. The challenge is control.',
 'A year with a Sagittarius Ascendant opens horizons: travel, study, faith and the urge to expand. The challenge is over-promising.',
 'A year with a Capricorn Ascendant asks for structure, clear goals and responsibility; people see you as serious and capable. The challenge is rigidity and fatigue.',
 'A year with an Aquarius Ascendant pushes you toward freedom, the new and your community; you break moulds. The challenge is emotional distance.',
 'A year with a Pisces Ascendant is sensitive, intuitive and creative; you become more permeable. The challenge is boundaries and clarity.']};
const SRMC={es:['iniciar algo propio y liderar','construir algo estable y rentable','comunicar, enseñar, escribir o vender ideas','cuidar, nutrir y crear un espacio seguro para otros','brillar con tu talento y tu creatividad','perfeccionar tu oficio y ser útil','asociarte, mediar y crear belleza','transformar, investigar y tomar el poder de tu camino','enseñar, viajar y abrir mercados más amplios','consolidar tu autoridad y asumir más responsabilidad','innovar, trabajar en red y pensar en el futuro','crear desde la intuición, el arte o el servicio'],
 en:['start something of your own and lead','build something stable and profitable','communicate, teach, write or sell ideas','care, nourish and make a safe space for others','shine with your talent and creativity','perfect your craft and be useful','partner, mediate and create beauty','transform, research and take charge of your path','teach, travel and open wider markets','consolidate your authority and take on more responsibility','innovate, network and think about the future','create from intuition, art or service']};
const PLK={es:{Sol:'tu identidad y propósito',Luna:'tus emociones y necesidades',Mercurio:'tus ideas, tu palabra y lo que aprendes',Venus:'los afectos, el placer y el dinero',Marte:'tu impulso, tu deseo y tus batallas',Júpiter:'el crecimiento y las oportunidades',Saturno:'la responsabilidad, los límites y la madurez',Urano:'los cambios súbitos y la libertad',Neptuno:'la sensibilidad, los sueños y la confusión',Plutón:'la transformación y el poder'},
 en:{Sol:'your identity and purpose',Luna:'your emotions and needs',Mercurio:'your ideas, your words and what you learn',Venus:'affection, pleasure and money',Marte:'your drive, your desire and your battles',Júpiter:'growth and opportunity',Saturno:'responsibility, limits and maturity',Urano:'sudden change and freedom',Neptuno:'sensitivity, dreams and confusion',Plutón:'transformation and power'}};
const ANGQ={es:{ASC:'se vuelve parte de cómo te muestras y de tu cuerpo',MC:'se juega en público, en tu carrera, tu reputación y tus metas',DC:'llega a través de tu pareja, socios y personas clave',IC:'se vive en casa, con la familia y en tu mundo privado'},
 en:{ASC:'becomes part of how you show up and of your body',MC:'plays out in public, in your career, your reputation and your goals',DC:'arrives through your partner, associates and key people',IC:'is lived at home, with family and in your private world'}};
function marsHits(R,B){B=B||'Marte';const pts=[['ASC',R.cusps[0]],['MC',R.cusps[9]],['Sol',R.natal.Sol.lon],['Luna',R.natal.Luna.lon]];const AA={conj:0,opp:180,sq:90};const out=[];
  pts.forEach(([k,l])=>{for(const a in AA){let best=null;days.forEach((d,i)=>{const s=Math.abs(((d.p[B][0]-l+540)%360)-180);const o=Math.abs(s-AA[a]);if(o<=1){if(!best||o<best.o)best={k,a,o,d:d.d};}else if(best&&o>1.5){out.push(best);best=null}});if(best)out.push(best)}});
  return out.sort((x,y)=>x.d<y.d?-1:1)}
function srDeep(R,es,T,H,P,SG2,cityS,detail){const L2=es?'es':'en';let o='';const sub=t=>`<span class="lysub">${t}</span>`;
  const mcS=Math.floor(R.cusps[9]/30),mcNat=window.KLY.houseIn(D.cusps,R.cusps[9]);
  o+=`<p>${sub(es?'El tono del año':'The tone of the year')}${SRASC[L2][R.ascSign]} ${es?`Este Ascendente cae sobre tu casa ${ROM[R.ascNatH]} natal, así que este año te presentas desde el terreno de ${H[R.ascNatH]}.`:`This Ascendant falls on your natal house ${ROM[R.ascNatH]}, so this year you show up from the ground of ${H[R.ascNatH]}.`}</p>`;
  o+=`<p>${sub(es?'La meta del año':'The goal of the year')}${es?`El nuevo Medio Cielo del año está en ${SG2[mcS]} y cae en tu casa ${ROM[mcNat]} natal: tu meta pública este periodo es ${SRMC.es[mcS]}, y toca el terreno de ${H[mcNat]}. El Sol del retorno está en la casa ${ROM[R.sunH]}, la de ${H[R.sunH]}: ahí se concentra lo que este año viene a iluminar.`:`This year's new Midheaven is in ${SG2[mcS]} and falls in your natal house ${ROM[mcNat]}: your public goal this period is to ${SRMC.en[mcS]}, and it touches the ground of ${H[mcNat]}. The return Sun is in house ${ROM[R.sunH]}, ${H[R.sunH]}: that is what this year comes to light up.`}</p>`;
  if(R.angular.length){const by={};R.angular.forEach(x=>(by[x.a]=by[x.a]||[]).push(x.k));
    const jn=a=>a.length>1?a.slice(0,-1).join(', ')+(es?' y ':' and ')+a[a.length-1]:a[0];
    const parts=Object.keys(by).map(a=>{const ks=by[a];return es?(ks.length>1?`${jn(ks.map(k=>`${P[k]} (${PLK.es[k]})`))} están en el ${T.angN[a]} del retorno: todo eso ${ANGQ.es[a]}`:`${P[ks[0]]} está en el ${T.angN[a]} del retorno: ${PLK.es[ks[0]]} ${ANGQ.es[a]}`):(ks.length>1?`${jn(ks.map(k=>`${P[k]} (${PLK.en[k]})`))} sit on the return's ${T.angN[a]}: all of that ${ANGQ.en[a].replace(/^becomes/,'becomes').replace(/^plays/,'plays').replace(/^arrives/,'arrives').replace(/^is lived/,'is lived')}`:`${P[ks[0]]} sits on the return's ${T.angN[a]}: ${PLK.en[ks[0]]} ${ANGQ.en[a]}`)});
    o+=`<p>${sub(es?'Lo que más pesa':'What weighs most')}${parts.join('. ')}.${es?' Los planetas en ángulos marcan el año entero.':' Planets on the angles mark the whole year.'}</p>`}
  if(detail){const sh=R.natal.Saturno.h,mh=R.natal.Marte.h;
    o+=`<p>${sub(es?'Los nuevos retos':'New challenges')}${es?`Saturno en la casa ${ROM[sh]} del retorno marca dónde toca madurar y poner límites: ${H[sh]}. Lo que construyas ahí con paciencia se queda. El Marte de tu retorno está en ${SG2[Math.floor(R.natal.Marte.lon/30)]}, en la casa ${ROM[mh]}: ahí está tu fuerza de acción del año, y también donde es más fácil chocar.`:`Saturn in house ${ROM[sh]} of the return shows where you need to mature and set limits: ${H[sh]}. What you build there patiently will last. Your return Mars is in ${SG2[Math.floor(R.natal.Marte.lon/30)]}, in house ${ROM[mh]}: that is your drive for the year, and also where clashes come easiest.`}</p>`;
    const RG=TK=='Venus'?[210,225,239.9]:[150,165,179.9],TKS={es:TK=='Venus'?'Venus en Escorpio':'Marte en Virgo',en:TK=='Venus'?'Venus in Scorpio':'Mars in Virgo'};const nh=[...new Set(RG.map(l=>houseOf(l)))],rh=[...new Set(RG.map(l=>window.KLY.houseIn(R.cusps,l)))];
    const lst=a=>a.map(h=>ROM[h]).join(es?' y ':' and '),tops=a=>a.map(h=>H[h]).join(es?' y de ':' and ');
    const art=k=>k=='ASC'?'Ascendente':k=='MC'?'Medio Cielo':P[k],fem=k=>k=='Luna';const hits=marsHits(R,TK).slice(0,4).map(x=>es?`${dFull(x.d)}: ${PN.es[TK]} ${x.a=='conj'?'se une '+(fem(x.k)?'a la ':'al '):x.a=='opp'?'se opone '+(fem(x.k)?'a la ':'al '):'tensa '+(fem(x.k)?'la ':'el ')}${art(x.k)} de tu retorno`:`${dFull(x.d)}: ${PN.en[TK]} ${({conj:'joins',opp:'opposes',sq:'squares'})[x.a]} your return ${x.k=='ASC'?'Ascendant':x.k=='MC'?'Midheaven':P[x.k]}`);
    o+=`<p>${sub(es?TKS.es+' dentro de tu año':TKS.en+' inside your year')}${es?`${TKS.es} trabaja en ${nh.length>1?'tus casas':'tu casa'} ${lst(nh)} ${nh.length>1?'natales, las':'natal, la'} de ${tops(nh)}, y al mismo tiempo en ${rh.length>1?'las casas':'la casa'} ${lst(rh)} de tu retorno, ${rh.length>1?'las':'la'} de ${tops(rh)}. Es decir: lo que el tránsito mueve en ${H[nh[0]]} se juega este año a través de ${H[rh[0]]}. Con un retorno de Ascendente en ${SG2[R.ascSign]}, ${TK=='Venus'?'Escorpio te pide llevar ese deseo a lo profundo, con honestidad.':'Virgo te pide aterrizar ese impulso en pasos concretos.'}${TK=='Venus'?(Math.floor(D.natal.Venus.lon/30)==7?' Como naciste con Venus en Escorpio, este tránsito toca tu propio terreno: es momento de reencontrarte con tu manera de amar.':'')+(Math.floor(R.natal.Venus.lon/30)==7?' Y la Venus de tu retorno también está en Escorpio, así que el tránsito subraya lo que amas y valoras todo el año.':''):''}${TK=='Marte'&&D.natal.Marte&&Math.floor(D.natal.Marte.lon/30)==5?' Como naciste con Marte en Virgo, esta temporada es además tu retorno de Marte: el arranque de un nuevo ciclo de dos años para tu forma de actuar.':''}${TK=='Marte'&&Math.floor(R.natal.Marte.lon/30)==5?' Y el Marte de tu propio retorno también está en Virgo, así que el tránsito subraya la manera de actuar que marca todo tu año.':''}`:`${TKS.en} works in your natal ${nh.length>1?'houses':'house'} ${lst(nh)}, ${tops(nh)}, and at the same time in ${rh.length>1?'houses':'house'} ${lst(rh)} of your return, ${tops(rh)}. In other words, what the transit stirs in ${H[nh[0]]} plays out this year through ${H[rh[0]]}. With a ${SG2[R.ascSign]} Ascendant return, ${TK=='Venus'?'Scorpio asks you to take that desire deep, with honesty.':'Virgo asks you to ground that drive in concrete steps.'}${TK=='Venus'?(Math.floor(D.natal.Venus.lon/30)==7?' Since you were born with Venus in Scorpio, this transit touches your own ground: a time to meet your way of loving again.':'')+(Math.floor(R.natal.Venus.lon/30)==7?' And your return Venus is in Scorpio too, so the transit underlines what you love and value all year.':''):''}${TK=='Marte'&&D.natal.Marte&&Math.floor(D.natal.Marte.lon/30)==5?' Since you were born with Mars in Virgo, this season is also your Mars return: the start of a new two-year cycle for the way you act.':''}${TK=='Marte'&&Math.floor(R.natal.Marte.lon/30)==5?' And your own return Mars is in Virgo too, so the transit underlines the way of acting that marks your whole year.':''}`}${hits.length?(es?` Fechas en que ${PN.es[TK]} toca los puntos de tu retorno: `:` Dates when ${PN.en[TK]} touches the points of your return: `)+hits.join('; ')+'.':''}</p>`}
  return o}

function venusCard(ds,es,T,H,P,SG2){const pt=t=>`<span class="adv">${t}</span>`;const sub=t=>`<span class="lysub">${t}</span>`;
  const uniq=a=>[...new Set(a)],lst=a=>a.map(h=>ROM[h]).join(es?' y ':' and '),tops=a=>a.map(h=>H[h]).join(es?' y de ':' and ');
  const hs=uniq([202,210,217.9].map(l=>houseOf(l))),h2=uniq([210,225,239.9].map(l=>houseOf(l)));
  const nv=D.natal.Venus,nvS=Math.floor(nv.lon/30),mh=houseOf(165);
  const i0=0,i1=days.findIndex(d=>d.d>'2027-01-07');
  const KEYS=['Sol','Luna','Mercurio','Venus','Marte','Júpiter','Saturno','ASC','MC'],AA={conj:0,opp:180,sq:90,tri:120,sext:60};const hits=[];
  if(i0>=0)KEYS.forEach(k=>{if(!D.natal[k])return;const l=D.natal[k].lon;for(const a in AA){let best=null;for(let i=i0;i<(i1<0?days.length:i1);i++){const v=days[i].p.Venus[0];const o=Math.abs(Math.abs(((v-l+540)%360)-180)-AA[a]);if(o<=1&&(!best||o<best.o))best={k,a,o,d:days[i].d}}if(best)hits.push(best)}});
  hits.sort((x,y)=>x.d<y.d?-1:1);
  const VERB={es:{conj:'se une a',opp:'se opone a',sq:'tensa',tri:'fluye con',sext:'apoya a'},en:{conj:'joins',opp:'opposes',sq:'squares',tri:'flows with',sext:'supports'}}[es?'es':'en'];
  const nm=k=>k=='ASC'?(es?'tu Ascendente':'your Ascendant'):k=='MC'?(es?'tu Medio Cielo':'your Midheaven'):(es?'tu '+P[k]+' natal':'your natal '+P[k]);
  const hl=hits.slice(0,4).map(x=>`${dFull(x.d)}: Venus ${VERB[x.a]} ${nm(x.k)}`);
  const now=ds>='2026-12-04'&&ds<='2027-01-07',vh=houseOf((days[+slider.value]||days[0]).p.Venus[0]);
  let o='';
  o+=`<p>${es?`Venus volvió a Escorpio el 4 de diciembre y se queda hasta el 7 de enero. Es su segunda visita: la primera fue del 10 de septiembre al 25 de octubre, y entre ambas hizo una retro del 3 de octubre al 13 de noviembre, del grado 8 de Escorpio al 22 de Libra. Sale de la postsombra el 15 de diciembre.`:`Venus returned to Scorpio on December 4 and stays until January 7. It is its second visit: the first ran from September 10 to October 25, and in between it went retrograde from October 3 to November 13, from 8° Scorpio back to 22° Libra. It leaves the post-shadow on December 15.`}</p>`;
  o+=`<p>${sub(es?'Dónde cae en tu carta':'Where it lands in your chart')}${es?`El tramo de la sombra (22° de Libra a 8° de Escorpio) cae en ${hs.length>1?'tus casas':'tu casa'} ${lst(hs)}, ${hs.length>1?'las':'la'} de ${tops(hs)}: ahí se revisó lo que amas y lo que vales desde septiembre. En esta segunda visita Venus recorre ${h2.length>1?'tus casas':'tu casa'} ${lst(h2)}, ${h2.length>1?'las':'la'} de ${tops(h2)}.${now?` Hoy está en tu casa ${ROM[vh]}.`:''} Tu Venus natal está en ${SG2[nvS]}, en tu casa ${ROM[nv.h]}: es tu manera de amar y de valorar lo que tienes.`:`The shadow stretch (22° Libra to 8° Scorpio) falls in your ${hs.length>1?'houses':'house'} ${lst(hs)}, ${tops(hs)}: that is where what you love and what you are worth has been reviewed since September. In this second visit Venus moves through your ${h2.length>1?'houses':'house'} ${lst(h2)}, ${tops(h2)}.${now?` Today it is in your house ${ROM[vh]}.`:''} Your natal Venus is in ${SG2[nvS]}, in your house ${ROM[nv.h]}: your way of loving and valuing what you have.`}</p>`;
  o+=`<p>${sub(es?'Su regente: Marte en Virgo':'Its ruler: Mars in Virgo')}${es?`Escorpio lo rige Marte, que ahora camina por Virgo en tu casa ${ROM[mh]}, la de ${H[mh]}. Esta Venus nos invita a volver a amar algo apasionante y a soltar sombras de poder, de obsesión o de poca autoestima; en tu carta, lo que deseas en ${h2.map(h=>H[h]).join(' y en ')} se concreta a través de ${H[mh]}.`:`Scorpio is ruled by Mars, now walking through Virgo in your house ${ROM[mh]}, ${H[mh]}. This Venus invites us to love something passionate again and to release shadows of power, obsession or low self-worth; in your chart, what you desire in ${h2.map(h=>H[h]).join(' and in ')} takes shape through ${H[mh]}.`}</p>`;
  if(hl.length)o+=`<p>${sub(es?'Fechas que tocan tu carta':'Dates that touch your chart')}${hl.join('; ')}.</p>`;
  o+=`<p>${pt(es?`Por tanto, intenciona un vínculo o un proyecto que te apasione de verdad en ${H[h2[0]]}, y date el valor que mereces.`:`So set an intention for a bond or a project that truly moves you in ${H[h2[0]]}, and give yourself the worth you deserve.`)}</p>`;
  return `<article class="lycard" style="--c:${VEC}"><span class="eye">${T.veEye}</span><h3>${T.veH}</h3>${o}</article>`}
// ---- regente del Ascendente del retorno (regente del año) ----
const RUL2={0:['Marte'],1:['Venus'],2:['Mercurio'],3:['Luna'],4:['Sol'],5:['Mercurio'],6:['Venus'],7:['Marte','Plutón'],8:['Júpiter'],9:['Saturno'],10:['Saturno','Urano'],11:['Júpiter','Neptuno']};
const PBIO={es:{Sol:'El Sol es tu centro: identidad, vitalidad y propósito. Donde brilla, ahí quieres ser visto.',Luna:'La Luna es tu mundo emocional: necesidades, memoria, hogar y cuidado. Marca cómo te sientes seguro.',Mercurio:'Mercurio es la mente y la palabra: cómo piensas, aprendes, hablas, negocias y te mueves en tu entorno.',Venus:'Venus es el amor, el placer, la belleza y el valor: lo que te atrae, cómo te vinculas y cuánto crees que vales.',Marte:'Marte es la acción y el deseo: tu impulso, tu coraje, cómo defiendes lo que quieres y cómo manejas el enojo.',Júpiter:'Júpiter es la expansión: oportunidades, crecimiento, fe, estudios y viajes. Donde está, la vida se abre.',Saturno:'Saturno es la estructura: responsabilidad, límites, tiempo y madurez. Lo que construyes con él, se queda.',Urano:'Urano es el cambio súbito: libertad, innovación y rupturas que despiertan.',Neptuno:'Neptuno es lo sutil: sueños, intuición, arte y espiritualidad, y también la confusión.',Plutón:'Plutón es la transformación profunda: poder, crisis y renacimiento.'},
 en:{Sol:'The Sun is your center: identity, vitality and purpose. Where it shines, you want to be seen.',Luna:'The Moon is your emotional world: needs, memory, home and care. It shows how you feel safe.',Mercurio:'Mercury is mind and word: how you think, learn, speak, negotiate and move around your surroundings.',Venus:'Venus is love, pleasure, beauty and worth: what attracts you, how you bond and how much you believe you are worth.',Marte:'Mars is action and desire: your drive, your courage, how you defend what you want and how you handle anger.',Júpiter:'Jupiter is expansion: opportunities, growth, faith, study and travel. Where it sits, life opens up.',Saturno:'Saturn is structure: responsibility, limits, time and maturity. What you build with it lasts.',Urano:'Uranus is sudden change: freedom, innovation and awakening breaks.',Neptuno:'Neptune is the subtle: dreams, intuition, art and spirituality, and also confusion.',Plutón:'Pluto is deep transformation: power, crisis and rebirth.'}};
const PATHC={};
function lordPath(k,a,b){const key=k+a.getTime();if(PATHC[key])return PATHC[key];const E=window.KEngine,out=[];if(!E)return out;
  let t=a.getTime(),end=b.getTime(),prev=E.bodyLon(k,new Date(t)),pd=null;
  for(t+=864e5;t<=end;t+=864e5){const l=E.bodyLon(k,new Date(t));const d=((l-prev+540)%360)-180;
    if(Math.floor(l/30)!==Math.floor(prev/30))out.push({t:'ing',d:new Date(t),s:Math.floor((d>=0?l:prev)/30)==Math.floor(l/30)?Math.floor(l/30):Math.floor(l/30),lon:l,back:d<0});
    if(pd!==null&&(pd<0)!==(d<0))out.push({t:d<0?'R':'D',d:new Date(t-864e5),lon:prev});
    pd=d;prev=l}
  return PATHC[key]=out}
function lordCard(R,es,T,H,P,SG2){const pt=t=>`<span class="adv">${t}</span>`,sub=t=>`<span class="lysub">${t}</span>`;
  const ks=RUL2[R.ascSign];let o='';const fm=d=>dWhen(d);const fem=k=>['Luna','Venus'].includes(k);
  o+=`<p>${es?`Tu retorno de ${R.year} tiene el Ascendente en ${SG2[R.ascSign]}, así que ${ks.length>1?`los regentes de tu año son ${P[ks[0]]} y ${P[ks[1]]}`:`${fem(ks[0])?'la regente':'el regente'} de tu año es ${P[ks[0]]}`}. ${ks.length>1?'Son los planetas que llevan':'Es el planeta que lleva'} el timón de este periodo, del ${fm(R.start)} al ${fm(R.end)}.`:`Your ${R.year} return has its Ascendant in ${SG2[R.ascSign]}, so ${ks.length>1?`the rulers of your year are ${P[ks[0]]} and ${P[ks[1]]}`:`the ruler of your year is ${P[ks[0]]}`}. ${ks.length>1?'They are the planets':'It is the planet'} at the helm of this period, from ${fm(R.start)} to ${fm(R.end)}.`}</p>`;
  ks.forEach(k=>{const rs=R.natal[k],nn=D.natal[k];if(!rs||!nn)return;
    const rsS=Math.floor(rs.lon/30),nS=Math.floor(nn.lon/30),rsNat=houseOf(rs.lon);
    const sp=Math.abs(((rs.lon-nn.lon+540)%360)-180);const AS=[['conj',0],['sext',60],['sq',90],['tri',120],['opp',180]].find(([a,v])=>Math.abs(sp-v)<=6);
    let rel=es?`En tu retorno, ${P[k]} está en ${SG2[rsS]}, en la casa ${ROM[rs.h]} del año (${H[rs.h]})${rs.r?', y retrógrad'+(fem(k)?'a':'o'):''}; cae sobre tu casa ${ROM[rsNat]} natal. En tu carta de nacimiento está en ${SG2[nS]}, en tu casa ${ROM[nn.h]}.`:`In your return, ${P[k]} is in ${SG2[rsS]}, in house ${ROM[rs.h]} of the year (${H[rs.h]})${rs.r?', and retrograde':''}; it falls on your natal house ${ROM[rsNat]}. In your birth chart it is in ${SG2[nS]}, in your house ${ROM[nn.h]}.`;
    rel+=AS?(es?` Los dos ${P[k]} hacen ${UI[L].asp[AS[0]]}: ${['conj','tri','sext'].includes(AS[0])?'el año habla tu mismo idioma, y lo que eres de origen te ayuda':'el año te pide ajustar la manera en que usas esta energía desde siempre'}.`:` The two ${P[k]}s make a ${UI[L].asp[AS[0]]}: ${['conj','tri','sext'].includes(AS[0])?'the year speaks your own language, and who you are at heart helps you':'the year asks you to adjust the way you have always used this energy'}.`):(rsS===nS?(es?' Está en el mismo signo que en tu carta natal: el año refuerza tu manera natural de vivir esta energía.':' It is in the same sign as in your natal chart: the year reinforces your natural way of living this energy.'):(es?` Cambia de terreno: de ${SG2[nS]} pasa a ${SG2[rsS]}, así que este año lo vives de una forma distinta a la de siempre.`:` It changes ground: from ${SG2[nS]} to ${SG2[rsS]}, so this year you live it differently than usual.`));
    let path='';
    if(k==='Luna')path=es?'La Luna recorre todo el zodiaco cada mes, así que este año pon atención a tus lunas nuevas y llenas, y a los días en que la Luna pasa por tu casa del retorno.':'The Moon goes around the whole zodiac every month, so this year pay attention to your new and full moons, and to the days the Moon crosses your return house.';
    else{const ev=lordPath(k,R.start,R.end);const sgOf=l=>SG2[Math.floor(l/30)];
      const lines=ev.filter(e=>k!=='Sol'||e.t!=='ing').map(e=>e.t==='ing'?(es?`${fm(e.d)}: ${e.back?'regresa a':'entra a'} ${sgOf(e.lon)}, en tu casa ${ROM[houseOf(e.lon)]}`:`${fm(e.d)}: ${e.back?'goes back to':'enters'} ${sgOf(e.lon)}, in your house ${ROM[houseOf(e.lon)]}`):e.t==='R'?(es?`${fm(e.d)}: se pone retrógrad${fem(k)?'a':'o'} en ${Math.floor(e.lon%30)}° de ${sgOf(e.lon)}`:`${fm(e.d)}: turns retrograde at ${Math.floor(e.lon%30)}° ${sgOf(e.lon)}`):(es?`${fm(e.d)}: retoma su paso directo en ${Math.floor(e.lon%30)}° de ${sgOf(e.lon)}`:`${fm(e.d)}: turns direct at ${Math.floor(e.lon%30)}° ${sgOf(e.lon)}`));
      const nR=ev.filter(e=>e.t==='R').length;
      path=(k==='Sol'?(es?'El Sol recorre los doce signos a lo largo del año; tus meses clave son los que pasa por tu casa del retorno. ':'The Sun moves through all twelve signs over the year; your key months are when it crosses your return house. '):'')+
        (k!=='Sol'?(nR?(es?`Este año se pone retrógrad${fem(k)?'a':'o'} ${nR===1?'una vez':nR+' veces'}: momentos para revisar los temas que gobierna.`:`This year it turns retrograde ${nR===1?'once':nR+' times'}: moments to review the themes it rules.`):(es?'Este año no se pone retrógrad'+(fem(k)?'a':'o')+': su energía avanza sin pausas.':'This year it does not turn retrograde: its energy moves forward without pauses.')):'')+
        (lines.length?`</p><ul class="lpath">${lines.map(x=>`<li>${x}</li>`).join('')}</ul><p>`:'')}
    o+=`<p>${sub(P[k])}${PBIO[es?'es':'en'][k]} ${rel}</p><p>${sub(es?`El paso de ${P[k]} durante tu año`:`${P[k]}'s path through your year`)}${path}</p>`});
  o+=`<p>${pt(es?`Por tanto, cada vez que ${ks.map(k=>P[k]).join(es?' o ':' or ')} se mueva en el cielo, tu año lo resiente: sus estaciones y cambios de signo son tus fechas para revisar y decidir.`:`So whenever ${ks.map(k=>P[k]).join(' or ')} moves in the sky, your year feels it: its stations and sign changes are your dates to review and decide.`)}</p>`;
  return `<article class="lycard" style="--c:#e8b6d0"><span class="eye">${es?'Regente del año · retorno solar':'Ruler of the year · solar return'}</span><h3>${es?(ks.length>1?`${P[ks[0]]} y ${P[ks[1]]}, regentes de tu año`:`${P[ks[0]]}, ${fem(ks[0])?'regente':'regente'} de tu año`):(ks.length>1?`${P[ks[0]]} and ${P[ks[1]]}, rulers of your year`:`${P[ks[0]]}, ruler of your year`)}</h3>${o.replace(/<p><\/p>/g,'')}</article>`}

function dWhen(d){let ds=d.toISOString().slice(0,10);try{if(window.KSRTZ)ds=d.toLocaleDateString('en-CA',{timeZone:window.KSRTZ})}catch(e){}return dFull(ds)}
function renderLayers(ds,X,mlon){const box=document.getElementById('lyinfo');if(!box)return;if(!LY.sr&&!LY.prog&&TK!='Venus'){box.innerHTML='';return}
  const T=LT[L],H=HT[L],P=PN[L],SG2=SIGNS[L],es=L=='es';let out='';
  const pt=(t)=>`<span class="adv">${t}</span>`;
  if(LY.sr&&X){const R=X.sr,pr=X.prof,city=window.KSRCITY||'',cityS=city.split(',')[0];const ln=pr.lordNat,mh=window.KLY.houseIn(R.cusps,mlon);
    const ang=R.angular.map(x=>es?`${P[x.k]} está en el ${T.angN[x.a]} del retorno`:`${P[x.k]} sits on the return's ${T.angN[x.a]}`);
    const one=(Q,es)=>es?`Ascendente del año en ${SG2[Q.ascSign]}, sobre tu casa ${ROM[Q.ascNatH]} natal, y Sol en la casa ${ROM[Q.sunH]} del año, la de ${H[Q.sunH]}`:`Ascendant of the year in ${SG2[Q.ascSign]}, over your natal house ${ROM[Q.ascNatH]}, and Sun in house ${ROM[Q.sunH]} of the year, ${H[Q.sunH]}`;
    const angs=Q=>{const v=Q.angular.map(x=>es?`${P[x.k]} en el ${T.angN[x.a]}`:`${P[x.k]} on the ${T.angN[x.a]}`);return v.length>1?v.slice(0,-1).join(', ')+(es?' y ':' and ')+v[v.length-1]:v.join('')};
    let srTxt,eyeY,bar='';const N2=R.next,y0=R.year,y1=N2.year;
    if(!R.overlap){eyeY=`${y0}`;
      srTxt=(es?`Tu retorno solar de ${y0}, trazado en tu cumpleaños del ${dWhen(R.utc)}${cityS?' en '+cityS:''}, está activo desde tu anticumpleaños, el ${dWhen(R.start)}, hasta el ${dWhen(R.end)}.`:`Your ${y0} solar return, cast on your birthday of ${dWhen(R.utc)}${cityS?' in '+cityS:''}, is active from your anti-birthday on ${dWhen(R.start)} until ${dWhen(R.end)}.`)+'</p>'+srDeep(R,es,T,H,P,SG2,cityS,true)
        +'<p>'+(es?`Tu retorno de ${y1} se traza en tu cumpleaños del ${dWhen(N2.utc)} y entra en vigor en tu siguiente anticumpleaños. `:`Your ${y1} return is cast on your birthday of ${dWhen(N2.utc)} and takes effect at your next anti-birthday. `)
        +pt(es?`Por tanto, este periodo rinde más cuando le das tiempo y presencia a ${H[R.sunH]}, sin perder de vista ${H[R.natal.Saturno.h]}, que es donde está el trabajo de fondo.`:`So this period pays off most when you give time and presence to ${H[R.sunH]}, without losing sight of ${H[R.natal.Saturno.h]}, where the deeper work is.`)}
    else{const pc=Math.round(R.w*100);eyeY=`${y0} → ${y1}`;
      bar=`<div class="xfade"><span>${y0}</span><div class="xbar"><i style="width:${pc}%"></i></div><span>${y1}</span></div>`;
      srTxt=es?`Estás en temporada de traslape. Tu retorno de ${y0} sigue activo hasta tu anticumpleaños, el ${dWhen(R.end)}. El de ${y1} ya quedó trazado en tu cumpleaños del ${dWhen(N2.utc)} y va tomando fuerza: lleva ${pc}% del camino.</p><p><b>El que sigue activo (${y0}).</b></p>${srDeep(R,1,T,H,P,SG2,cityS,true)}<p><b>El que se está gestando (${y1}, activo desde el ${dWhen(R.end)}):</b> ${one(N2,1)}${N2.angular.length?'; con '+angs(N2):''}. ${pt(`Por tanto, cierra con calma lo de ${H[R.sunH]} mientras le haces espacio a ${H[N2.sunH]}, que es lo que viene.`)}`
        :`You are in an overlap season. Your ${y0} return stays active until your anti-birthday on ${dWhen(R.end)}. The ${y1} one was cast on your birthday of ${dWhen(N2.utc)} and is gaining strength: it is ${pc}% of the way in.</p><p><b>Still active (${y0}).</b></p>${srDeep(R,0,T,H,P,SG2,cityS,true)}<p><b>Taking shape (${y1}, active from ${dWhen(R.end)}):</b> ${one(N2,0)}${N2.angular.length?'; with '+angs(N2):''}. ${pt(`So close what belongs to ${H[R.sunH]} calmly while you make room for ${H[N2.sunH]}, which is what is coming.`)}`}
    const ascTag=R.overlap?`${es?'Asc.':'Asc.'} ${SG2[R.ascSign]} → ${SG2[N2.ascSign]}`:`${es?'Ascendente':'Ascendant'} ${SG2[R.ascSign]}`;
    out+=`<article class="lycard" style="--c:${SRC}"><span class="eye">${T.srEye} · ${eyeY} · ${ascTag}</span><h3>${T.srH}</h3><div class="srcity"><span>${T.srCity}: <b>${esc(city)}</b>${window.KSRSAME?` <small>(${T.same})</small>`:''}</span><button type="button" class="srchg">${T.chg}</button><div class="srbox" hidden><input type="text" class="srin" placeholder="${T.ph}" autocomplete="off"><div class="srsug"></div>${window.KSRSAME?'':`<button type="button" class="srbirth">${T.useBirth}</button>`}</div></div>${bar}<p>${srTxt}</p></article>`;
    const PF=PROFT[es?'es':'en'],ages=[0,1,2,3,4,5,6].map(c=>pr.house-1+12*c).join(', ');
    const profTxt=es?`Tienes ${pr.age} años: es tu año de casa ${ROM[pr.house]}, la de ${PF[pr.house]}. En tu carta esa casa cae en ${SG2[pr.sign]}. La casa ${ROM[pr.house]} se activa a los ${ages} años. El regente del año es ${P[pr.lord]}, que en tu carta natal está en ${SG2[Math.floor(ln.lon/30)]}, en tu casa ${ROM[ln.h]}. ${pt(`Por tanto, ${PF[pr.house]} marcan el tono de este año, y cada vez que ${P[pr.lord]} se mueva en el cielo lo vas a sentir más de cerca.`)}`
      :`You are ${pr.age}: this is your house ${ROM[pr.house]} year, ${PF[pr.house]}. In your chart that house falls in ${SG2[pr.sign]}. House ${ROM[pr.house]} activates at ages ${ages}. The lord of the year is ${P[pr.lord]}, which in your natal chart is in ${SG2[Math.floor(ln.lon/30)]}, in your house ${ROM[ln.h]}. ${pt(`So ${PF[pr.house]} set the tone of this year, and whenever ${P[pr.lord]} moves in the sky you will feel it more closely.`)}`;
    out+=lordCard(R,es,T,H,P,SG2);
    out+=`<article class="lycard" style="--c:#f5d76e"><span class="eye">${T.profEye}</span><h3>${T.profH}</h3>${profWheel(pr)}<p>${profTxt}</p></article>`}
  if(LY.prog&&X){const G=X.prog,ps=G.p;const art=k=>es?(FEM.includes(k)?`tu ${P[k]} progresada`:`tu ${P[k]} progresado`):`your progressed ${P[k]}`;
    const asp=G.asp.filter(x=>x.k!=x.n).slice(0,2).map(x=>es?`${art(x.k)} hace ${UI[L].asp[x.a]} con tu ${P[x.n]} natal (a ${dm(x.o)})`:`${art(x.k)} makes a ${UI[L].asp[x.a]} to your natal ${P[x.n]} (${dm(x.o)} away)`);
    const mH=ps.Luna.h;
    const t=es?`Tu Sol progresado está en ${fmt(ps.Sol.lon)}, en tu casa ${ROM[ps.Sol.h]}, la de ${H[ps.Sol.h]}: es hacia donde madura tu identidad estos años. Tu Luna progresada recorre ${SG2[G.moonSign]} en tu casa ${ROM[mH]} y entra a ${SG2[G.moonNextSign]} hacia el ${dFull(G.moonNext)}.${asp.length?' Ahora mismo '+asp.join(', y ')+'.':''} ${pt(`Por tanto, tu necesidad emocional de esta etapa pasa por ${H[mH]}; ahí vale la pena poner atención y cuidado.`)}`
      :`Your progressed Sun is at ${fmt(ps.Sol.lon)}, in your house ${ROM[ps.Sol.h]}, ${H[ps.Sol.h]}: that is where your identity is maturing these years. Your progressed Moon is moving through ${SG2[G.moonSign]} in your house ${ROM[mH]} and enters ${SG2[G.moonNextSign]} around ${dFull(G.moonNext)}.${asp.length?' Right now '+asp.join(', and ')+'.':''} ${pt(`So your emotional need in this stage runs through ${H[mH]}; that is where attention and care pay off.`)}`;
    out+=`<article class="lycard" style="--c:${PRC}"><span class="eye">${T.progEye}</span><h3>${T.progH}</h3><p>${t}</p></article>`}
  if(TK=='Venus')out=venusCard(ds,es,T,H,P,SG2)+out;
  box.innerHTML=out;
  const sc=box.querySelector('.srcity');if(sc){const bx=sc.querySelector('.srbox'),inp=sc.querySelector('.srin'),sg=sc.querySelector('.srsug');
    sc.querySelector('.srchg').onclick=()=>{bx.hidden=!bx.hidden;if(!bx.hidden)inp.focus()};
    inp.oninput=()=>{const r=window.KcitySearch(inp.value);sg.innerHTML=r.map(x=>`<button type="button" data-i="${x.i}">${esc(x.l)}</button>`).join('')};
    sg.onclick=e=>{const b=e.target.closest('button');if(b)window.KsetSRCity(+b.dataset.i)};
    const bb=sc.querySelector('.srbirth');if(bb)bb.onclick=()=>window.KsetSRCity(null)}}
window.KredrawLayers=()=>update();
