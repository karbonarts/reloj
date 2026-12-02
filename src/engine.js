// Motor de carta natal (tropical, Placidus) sobre astronomy-engine
(function(root){
const A = root.Astronomy || (typeof require!=='undefined' ? require('astronomy-engine') : null);
const D2R=Math.PI/180, R2D=180/Math.PI;
const n360=x=>((x%360)+360)%360;
const BODIES={Sol:'Sun',Luna:'Moon',Mercurio:'Mercury',Venus:'Venus',Marte:'Mars','Júpiter':'Jupiter',Saturno:'Saturn',Urano:'Uranus',Neptuno:'Neptune','Plutón':'Pluto'};

// hora local + zona IANA -> Date UTC (maneja horario de verano histórico vía Intl)
function zonedToUtc(y,mo,d,h,mi,tz){
  let guess=Date.UTC(y,mo-1,d,h,mi);
  for(let i=0;i<3;i++){
    const off=tzOffsetMin(new Date(guess),tz);
    const next=Date.UTC(y,mo-1,d,h,mi)-off*60000;
    if(next===guess)break; guess=next;
  }
  return new Date(guess);
}
function tzOffsetMin(date,tz){
  const f=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});
  const p={};f.formatToParts(date).forEach(x=>p[x.type]=x.value);
  const asUtc=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute,+p.second);
  return Math.round((asUtc-date.getTime())/60000);
}
function eclLon(body,t){
  if(body==='Sun') return A.SunPosition(t).elon;
  if(body==='Moon') return A.EclipticGeoMoon(t).lon;
  const v=A.GeoVector(body,t,true); return A.Ecliptic(v).elon;
}
function speed(body,t){ const t2=t.AddDays(0.5); let d=eclLon(body,t2)-eclLon(body,t); d=((d+540)%360)-180; return d; }
function julianCent(t){ return t.tt/36525; }
function trueNode(t){
  const T=julianCent(t);
  const om=125.04452-1934.136261*T+0.0020708*T*T+T*T*T/450000;
  const D=297.8501921+445267.1114034*T, M=357.5291092+35999.0502909*T, F=93.2720950+483202.0175233*T, Lp=218.3164477+481267.88123421*T;
  const s=x=>Math.sin(x*D2R);
  return n360(om-1.4979*s(2*(D-F))-0.1500*s(M)-0.1226*s(2*D)+0.1176*s(2*F)-0.0801*s(2*(Lp-F)));
}
function meanLilith(t){
  const T=julianCent(t);
  return n360(83.3532465+4069.0137287*T-0.0103200*T*T-T*T*T/80053+180);
}
function obliquity(t){ const T=julianCent(t); return 23.4392911-0.0130042*T-1.64e-7*T*T+5.04e-7*T*T*T; }
function lonFromRa(ra,eps){ return n360(Math.atan2(Math.sin(ra*D2R),Math.cos(ra*D2R)*Math.cos(eps*D2R))*R2D); }
function decOfLon(l,eps){ return Math.asin(Math.sin(eps*D2R)*Math.sin(l*D2R))*R2D; }
function houses(t,lat,lon){
  const eps=obliquity(t);
  const ramc=n360(A.SiderealTime(t)*15+lon);
  const mc=lonFromRa(ramc,eps);
  const e=eps*D2R,f=lat*D2R,r=ramc*D2R;
  let asc=n360(Math.atan2(Math.cos(r),-(Math.sin(r)*Math.cos(e)+Math.tan(f)*Math.sin(e)))*R2D);
  const sda=dec=>{const x=-Math.tan(f)*Math.tan(dec*D2R);return Math.acos(Math.max(-1,Math.min(1,x)))*R2D};
  function cusp(fn){ let ra=ramc+90; for(let i=0;i<50;i++){const l=lonFromRa(ra,eps);const nr=fn(sda(decOfLon(l,eps)));if(Math.abs(nr-ra)<1e-7){ra=nr;break}ra=nr} return lonFromRa(ra,eps); }
  const c11=cusp(s=>ramc+s/3), c12=cusp(s=>ramc+2*s/3);
  const c2=cusp(s=>ramc+60+2*s/3), c3=cusp(s=>ramc+120+s/3);
  const c=[asc,c2,c3,n360(mc+180),n360(c11+180),n360(c12+180),n360(asc+180),n360(c2+180),n360(c3+180),mc,c11,c12];
  return {cusps:c,asc,mc};
}
// tablas diarias codificadas (Nodo verdadero, Lilith media, Quirón) desde 1920-01-01 0h UT
const DEC={};
function decode(tabs,k){
  if(DEC[k])return DEC[k]; const t=tabs[k]; const a=new Int32Array(t.s.length+1); a[0]=t.v0;
  for(let i=0;i<t.s.length;i++) a[i+1]=(a[i]+t.s.charCodeAt(i)-40+t.lo+21600)%21600;
  return DEC[k]=a;
}
function fromTab(tabs,k,utc){
  if(!tabs||!tabs[k])return null; const a=decode(tabs,k);
  const x=(utc.getTime()-Date.UTC(tabs.y0[0],tabs.y0[1]-1,tabs.y0[2]))/864e5;
  const i=Math.floor(x),fr=x-i; if(i<0||i>=a.length-1)return null;
  let d=((a[i+1]-a[i]+32400)%21600)-10800; return n360((a[i]+d*fr)/60);
}
function natal(utc,lat,lon,tabs){
  const t=A.MakeTime(utc); const out={};
  for(const k in BODIES){ out[k]={lon:n360(eclLon(BODIES[k],t)),r:k!=='Sol'&&k!=='Luna'&&speed(BODIES[k],t)<0}; }
  const nd=fromTab(tabs,'Nodo',utc); out.Nodo={lon:nd!=null?nd:trueNode(t),r:false};
  const ch=fromTab(tabs,'Quirón',utc); if(ch!=null) out['Quirón']={lon:ch,r:false};
  const li=fromTab(tabs,'Lilith',utc); out.Lilith={lon:li!=null?li:meanLilith(t),r:false};
  const h=houses(t,lat,lon); out.ASC={lon:h.asc,r:false}; out.MC={lon:h.mc,r:false};
  const houseOf=l=>{for(let i=0;i<12;i++){const a=h.cusps[i],b=h.cusps[(i+1)%12];if(n360(l-a)<n360(b-a))return i+1}return 12};
  for(const k in out) out[k].h=houseOf(out[k].lon);
  return {natal:out,cusps:h.cusps};
}
function bodyLon(k,utc){return n360(eclLon(BODIES[k],A.MakeTime(utc)))}
const api={zonedToUtc,tzOffsetMin,natal,houses,bodyLon,obliquity:utc=>obliquity(A.MakeTime(utc))};
if(typeof module!=='undefined')module.exports=api; else root.KEngine=api;
})(typeof window!=='undefined'?window:globalThis);
