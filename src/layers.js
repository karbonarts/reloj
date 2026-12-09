// Capas: retorno solar + profección anual, progresiones secundarias (Karbonarts)
(function(root){
const E=root.KEngine||(typeof require!=='undefined'?require('./engine.js'):null);
const D2R=Math.PI/180,R2D=180/Math.PI,n360=x=>((x%360)+360)%360;
const sep=(a,b)=>Math.abs(((a-b+540)%360)-180);
const RULER=['Marte','Venus','Mercurio','Luna','Sol','Mercurio','Venus','Marte','Júpiter','Saturno','Saturno','Júpiter'];
const ANG={conj:0,opp:180,sq:90,tri:120,sext:60};
const YEAR=365.2422*864e5;
function houseOf(c,l){for(let i=0;i<12;i++){const a=c[i],b=c[(i+1)%12];if(n360(l-a)<n360(b-a))return i+1}return 12}
// momento exacto en que el Sol vuelve a su grado natal, cerca del cumpleaños de ese año
function srMoment(sun,birth,year){
  let t=Date.UTC(year,birth.getUTCMonth(),birth.getUTCDate(),birth.getUTCHours(),birth.getUTCMinutes());
  for(let i=0;i<8;i++){const d=((sun-E.bodyLon('Sol',new Date(t))+540)%360)-180;t+=d/0.98565*864e5;if(Math.abs(d)<1e-5)break}
  return new Date(t)}
function ascFromMc(mc,eps,lat){
  const e=eps*D2R,f=lat*D2R;const ramc=Math.atan2(Math.sin(mc*D2R)*Math.cos(e),Math.cos(mc*D2R));
  return n360(Math.atan2(Math.cos(ramc),-(Math.sin(ramc)*Math.cos(e)+Math.tan(f)*Math.sin(e)))*R2D)}
function angOf(R){const angs=[['ASC',R.cusps[0]],['IC',R.cusps[3]],['DC',R.cusps[6]],['MC',R.cusps[9]]];const out=[];
  ['Sol','Luna','Mercurio','Venus','Marte','Júpiter','Saturno','Urano','Neptuno','Plutón'].forEach(k=>{angs.forEach(([a,l])=>{if(sep(R.natal[k].lon,l)<=8)out.push({k,a})})});return out}
function make(ctx){
  // ctx: birthUtc, lat, lon, srLat, srLon, natal, cusps, tabs
  const B=ctx.birthUtc, N=ctx.natal, sunN=N.Sol.lon, srC={}, antiC={};
  function antiOf(year){if(antiC[year])return antiC[year];let lo=sr(year).utc.getTime(),hi=sr(year+1).utc.getTime();
    for(let i=0;i<40;i++){const m=(lo+hi)/2;if(n360(E.bodyLon('Sol',new Date(m))-sunN)<180)lo=m;else hi=m}return antiC[year]=new Date(hi)}
  function sr(year){if(!srC[year]){const u=srMoment(sunN,B,year);const o=ctx.srFor&&ctx.srFor(year);const r=E.natal(u,o?o[0]:ctx.srLat,o?o[1]:ctx.srLon,ctx.tabs);srC[year]={utc:u,natal:r.natal,cusps:r.cusps}}return srC[year]}
  function at(ds){
    const now=new Date(ds+'T12:00:00Z');
    let y=now.getUTCFullYear();if(sr(y).utc>now)y--;
    // y = año del último cumpleaños; cada retorno actúa de su anticumpleaños al siguiente anticumpleaños
    const A=antiOf(y), overlap=now<A;
    const act=overlap?y-1:y;
    const R=sr(act), Rn=sr(act+1), start=antiOf(act), end=antiOf(act+1);
    const w=overlap?(now-Rn.utc)/(end-Rn.utc):0;
    const pack=X=>({utc:X.utc,natal:X.natal,cusps:X.cusps,sunH:X.natal.Sol.h,ascSign:Math.floor(X.cusps[0]/30),ascNatH:houseOf(ctx.cusps,X.cusps[0]),angular:angOf(X)});
    const age=y-B.getUTCFullYear();
    // profección anual (signos enteros desde el Ascendente natal)
    const ascS=Math.floor(N.ASC.lon/30), pS=(ascS+age)%12, lord=RULER[pS];
    const prof={age,house:age%12+1,sign:pS,lord,lordNat:N[lord],lordSR:R.natal[lord],ascSign:ascS};
    const srOut=Object.assign(pack(R),{start,end,overlap,w,year:act,next:Object.assign(pack(Rn),{year:act+1,start:end})});
    // progresiones secundarias: un día después del nacimiento por cada año de vida
    const yrs=(now-B)/YEAR, pu=new Date(B.getTime()+yrs*864e5);
    const P=E.natal(pu,ctx.lat,ctx.lon,ctx.tabs).natal;
    const arc=n360(P.Sol.lon-sunN), pmc=n360(N.MC.lon+arc), pasc=ascFromMc(pmc,E.obliquity(pu),ctx.lat);
    const pr={}; ['Sol','Luna','Mercurio','Venus','Marte'].forEach(k=>pr[k]={lon:P[k].lon,r:P[k].r,h:houseOf(ctx.cusps,P[k].lon)});
    pr.ASC={lon:pasc,h:1};pr.MC={lon:pmc,h:10};
    // fecha del próximo cambio de signo de la Luna progresada (~1° por mes)
    const mLon=P.Luna.lon, nextSign=(Math.floor(mLon/30)+1)%12;
    let lo=0,hi=2.6;const ml=f=>E.bodyLon('Luna',new Date(B.getTime()+(yrs+f)*864e5));
    for(let i=0;i<30;i++){const m=(lo+hi)/2;if(n360(ml(m)-mLon)<n360(nextSign*30-mLon))lo=m;else hi=m}
    const moonNext=new Date(now.getTime()+hi*YEAR).toISOString().slice(0,10);
    const asp=[];['Sol','Luna','Mercurio','Venus','Marte','ASC','MC'].forEach(k=>{Object.keys(N).forEach(n=>{if(n==='Lilith')return;if(k===n&&k!=='Luna')return;
      const d=sep(pr[k].lon,N[n].lon);for(const a in ANG){const o=Math.abs(d-ANG[a]);if(o<=(k==='Luna'?1:1)){asp.push({k,n,a,o})}}})});
    asp.sort((a,b)=>a.o-b.o);
    return {sr:srOut,prof,prog:{p:pr,arc,moonSign:Math.floor(mLon/30),moonNext,moonNextSign:nextSign,asp:asp.slice(0,4)}}}
  let LR=null;function firstLR(){if(LR)return LR;const mN=N.Luna.lon;let t=B.getTime()+27.3*864e5;
    for(let i=0;i<10;i++){const d=((mN-E.bodyLon('Luna',new Date(t))+540)%360)-180;t+=d/13.176*864e5;if(Math.abs(d)<1e-5)break}
    const u=new Date(t);const r=E.natal(u,ctx.lat,ctx.lon,ctx.tabs);return LR={utc:u,natal:r.natal,cusps:r.cusps,ascSign:Math.floor(r.cusps[0]/30),mcSign:Math.floor(r.cusps[9]/30),ascNatH:houseOf(ctx.cusps,r.cusps[0]),angular:angOf(r)}}
  let PC=null;function progConj(maxAge){if(PC)return PC;maxAge=maxAge||90;const K=['Sol','Luna','Mercurio','Venus','Marte','Júpiter','Saturno','Urano','Neptuno','Plutón'].filter(k=>N[k]);
    const Y=365.2422*864e5,b=B.getTime(),s50=1-Math.pow(.5,1/.8),out=[];const nm=x=>((x+540)%360)-180;
    const at=f=>new Date(b+f*Y);
    K.filter(p=>!['Urano','Neptuno','Plutón'].includes(p)).forEach(p=>{const st=p==='Luna'?0.02:0.1;const xs=[],ls=[];for(let f=0;f<=maxAge+1e-9;f+=st){xs.push(f);ls.push(E.bodyLon(p,new Date(b+f*864e5)))}
      K.forEach(n=>{const L0=N[n].lon;const d=ls.map(l=>nm(l-L0)),a=d.map(Math.abs);
        const cr=(i,th)=>xs[i-1]+(a[i-1]-th)/((a[i-1]-a[i])||1e-9)*st;
        let i=0;while(i<a.length){if(a[i]>1){i++;continue}let j=i;while(j<a.length&&a[j]<=1)j++;
          let mi=i;for(let k=i;k<j;k++)if(a[k]<a[mi])mi=k;
          const ex=[];for(let k=i+1;k<j;k++)if((d[k-1]<0)!==(d[k]<0)&&Math.abs(d[k-1])<1&&Math.abs(d[k])<1)ex.push(xs[k-1]+Math.abs(d[k-1])/(Math.abs(d[k-1])+Math.abs(d[k]))*st);
          const born=i===0;
          if(!(born&&(p===n||(mi===0&&!ex.length)))){
            const fEn=born?0:cr(i,1),fEx=j<a.length?xs[j-1]+(1-a[j-1])/((a[j]-a[j-1])||1e-9)*st:null;
            let fA=null,fD=null;for(let k=Math.max(i,1);k<=mi;k++)if(a[k-1]>s50&&a[k]<=s50){fA=cr(k,s50);break}
            for(let k=mi+1;k<j;k++)if(a[k-1]<=s50&&a[k]>s50){fD=xs[k-1]+(s50-a[k-1])/((a[k]-a[k-1])||1e-9)*st}
            const fx=ex.length?ex:[xs[mi]];
            out.push({p,n,lon:L0,h:N[n].h,born,enter:at(fEn),a50:fA!=null?at(fA):null,exact:fx.map(at),d50:fD!=null?at(fD):null,exit:fEx!=null?at(fEx):null,min:a[mi],pr:p,f0:fEn,f1:fEx})}
          i=j}})});
    out.sort((x,y)=>x.exact[0]-y.exact[0]);
    const now=(Date.now()-b)/Y;out.forEach(e=>{const f=now;const l1=E.bodyLon(e.p,new Date(b+f*864e5)),l2=E.bodyLon(e.p,new Date(b+(f+.02)*864e5));const s1=Math.abs(nm(l1-e.lon)),s2=Math.abs(nm(l2-e.lon));e.nowSep=s1;e.app=s2<s1});
    return PC=out}
  // ---- progresiones terciarias (Troinski): 1 día después del nacimiento = 1 mes lunar de vida ----
  const LMo=27.321582;const nmT=x=>((x+540)%360)-180;
  function lrN(n){const mN=N.Luna.lon;let t=B.getTime()+LMo*n*864e5;for(let i=0;i<14;i++){const d=nmT(mN-E.bodyLon('Luna',new Date(t)));t+=d/13.176*864e5;if(Math.abs(d)<1e-5)break}return new Date(t)}
  const TC={};function tlr(n){if(TC[n])return TC[n];const u=lrN(n);const r=E.natal(u,ctx.lat,ctx.lon,ctx.tabs);const life=new Date(B.getTime()+(u.getTime()-B.getTime())*LMo);
    return TC[n]={n,utc:u,life,natal:r.natal,cusps:r.cusps,ascSign:Math.floor(r.cusps[0]/30),mcSign:Math.floor(r.cusps[9]/30),ascNatH:houseOf(ctx.cusps,r.cusps[0]),angular:angOf(r)}}
  function tlrAt(date){const t=date.getTime?date.getTime():date;if(t<tlr(1).life.getTime())return 0;let n=Math.max(1,Math.floor((t-B.getTime())/LMo/(LMo*864e5)));while(n>1&&tlr(n).life.getTime()>t)n--;while(tlr(n+1).life.getTime()<=t)n++;return n}
  const ephOf=t=>new Date(B.getTime()+(t-B.getTime())/LMo);
  const TCJ={};function tertConj(t0,t1){const key=t0+'|'+t1;if(TCJ[key])return TCJ[key];const K=['Sol','Luna','Mercurio','Venus','Marte','Júpiter','Saturno','Urano','Neptuno','Plutón'].filter(k=>N[k]);const out=[];
    ['Sol','Luna','Mercurio','Venus','Marte'].forEach(p=>{const st=(p==='Luna'?2:7)*864e5;const xs=[],ls=[];for(let t=t0;t<=t1;t+=st){xs.push(t);ls.push(E.bodyLon(p,ephOf(t)))}
      K.forEach(n=>{const L0=N[n].lon;const d=ls.map(l=>nmT(l-L0)),a=d.map(Math.abs);let i=0;
        while(i<a.length){if(a[i]>1){i++;continue}let j=i;while(j<a.length&&a[j]<=1)j++;
          let mi=i;for(let k=i;k<j;k++)if(a[k]<a[mi])mi=k;const ex=[];for(let k=i+1;k<j;k++)if((d[k-1]<0)!==(d[k]<0))ex.push(xs[k-1]+Math.abs(d[k-1])/(Math.abs(d[k-1])+Math.abs(d[k]))*st);
          const en=i>0?xs[i-1]+(a[i-1]-1)/((a[i-1]-a[i])||1e-9)*st:null,exi=j<a.length?xs[j-1]+(1-a[j-1])/((a[j]-a[j-1])||1e-9)*st:null;
          if(ex.length||(i>0&&j<a.length))out.push({p,n,lon:L0,h:N[n].h,enter:en!=null?new Date(en):null,exact:(ex.length?ex:[xs[mi]]).map(x=>new Date(x)),exit:exi!=null?new Date(exi):null});i=j}})});
    out.sort((x,y)=>x.exact[0]-y.exact[0]);return TCJ[key]=out}
  function srYear(y){const X=sr(y);return {year:y,utc:X.utc,asc:X.cusps[0],ascSign:Math.floor(X.cusps[0]/30),ascNatH:houseOf(ctx.cusps,X.cusps[0]),sunH:X.natal.Sol.h,start:antiOf(y),end:antiOf(y+1)}}
  const RLC={};function rlAt(date){const t=date.getTime?date.getTime():date;let n=Math.max(1,Math.floor((t-B.getTime())/(LMo*864e5)));
    while(lrN(n).getTime()>t)n--;while(lrN(n+1).getTime()<=t)n++;if(RLC[n])return RLC[n];
    const u=lrN(n),nx=lrN(n+1),y=u.getUTCFullYear(),key='L'+u.toISOString().slice(0,10).replace(/-/g,''),loc=(ctx.srFor&&ctx.srFor(key))||[ctx.lat,ctx.lon];
    const r=E.natal(u,loc[0],loc[1],ctx.tabs);return RLC[n]={n,key,utc:u,next:nx,natal:r.natal,cusps:r.cusps,ascSign:Math.floor(r.cusps[0]/30),moonH:houseOf(r.cusps,r.natal.Luna.lon),ascNatH:houseOf(ctx.cusps,r.cusps[0]),angular:angOf(r),year:y}}
  let RLA=null;function rlArchive(){if(RLA)return RLA;const now=Date.now(),out=[];for(let n=1;n<2000;n++){const u=lrN(n);if(u.getTime()>now)break;const key='L'+u.toISOString().slice(0,10).replace(/-/g,''),loc=(ctx.srFor&&ctx.srFor(key))||[ctx.lat,ctx.lon];
    let asc;try{asc=E.houses(root.Astronomy.MakeTime(u),loc[0],loc[1]).asc}catch(e){asc=E.natal(u,loc[0],loc[1],ctx.tabs).ASC.lon}out.push({n,utc:u,sg:Math.floor(asc/30)})}return RLA=out}
  return {at,houseIn:houseOf,firstLR,rlAt,rlArchive,progConj,srYear,tlr,tlrAt,tertConj,tertPos:(k,t)=>E.bodyLon(k,ephOf(t))}}
const api={make,RULER};
if(typeof module!=='undefined')module.exports=api;else root.KLayers=api;
})(typeof window!=='undefined'?window:globalThis);
