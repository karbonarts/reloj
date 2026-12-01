# Cambios compartidos entre el demo y la página de Daniel
def chips_cols(t, rep):
    old_start = "  document.getElementById('live').innerHTML=lv.length?lv.map((x,j)=>{"
    i = t.index(old_start); j = t.index("join(''):`<p class=\"empty\">${UI[L].none}</p>`;", i) + len("join(''):`<p class=\"empty\">${UI[L].none}</p>`;")
    new = """  const chipH=(x,j)=>{const c=COL[x.a];const st=status(x,ds);
    return `<button class="chip${x.o<=1?' ex':''}" style="--c:${c}" data-j="${j}"><span class="g">${GL[x.k]+VS} ${AG[x.a]+VS} ${GL[x.n]+VS}</span><span class="ct">${esc(UI[L].live(PN[L][x.k],UI[L].asp[x.a],PN[L][x.n]))}</span><small>${dm(x.o)} · ${st}</small><span class="batrow">${bat(x)}</span></button>`};
  const GOOD=['conj','tri','sext'];const gi=lv.map((x,j)=>[x,j]).filter(([x])=>GOOD.includes(x.a)),bi=lv.map((x,j)=>[x,j]).filter(([x])=>!GOOD.includes(x.a));
  const CH=L=='es'?['Aspectos favorables','Aspectos retadores','Ninguno hoy']:['Supportive aspects','Challenging aspects','None today'];
  document.getElementById('live').innerHTML=lv.length?`<div class="lcol"><h4>${CH[0]}</h4>${gi.length?gi.map(([x,j])=>chipH(x,j)).join(''):`<p class="lnone">${CH[2]}</p>`}</div><div class="lcol"><h4>${CH[1]}</h4>${bi.length?bi.map(([x,j])=>chipH(x,j)).join(''):`<p class="lnone">${CH[2]}</p>`}</div>`:`<p class="empty">${UI[L].none}</p>`;"""
    return t[:i] + new + t[j:]

CSS = '''
.live{display:grid!important;grid-template-columns:1fr 1fr;gap:10px;overflow:visible!important;scroll-snap-type:none;align-items:start}
.live .empty{grid-column:1/-1}
.lcol{display:flex;flex-direction:column;gap:8px;min-width:0}
.lcol h4{font-family:"Space Grotesk",sans-serif;font-size:.66rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:500;margin:0 0 2px;text-align:center}
.lcol .chip{width:100%}
.lnone{font-family:"Space Grotesk",sans-serif;font-size:.74rem;color:var(--muted);text-align:center;padding:10px 0;border:1px dashed var(--line);border-radius:14px}
.sdlg{--c:var(--natal)}
.sdlg .eye{display:block;font-family:"Space Grotesk",sans-serif;font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}
.sdlg h2{font-size:clamp(1.4rem,4.6vw,1.9rem);color:var(--natal);font-weight:400;margin:.25em 30px .5em 0}
.sdlg p{line-height:1.6;font-size:.98rem}
.sdlg .sgo{display:block;margin:1.2em auto 0;font-family:"Space Grotesk",sans-serif;font-weight:500;background:var(--natal);color:#14110a;border:0;border-radius:999px;padding:12px 24px;min-height:46px;cursor:pointer}
.sdlg{max-height:calc(100svh - 40px);overflow:auto}
.sumrow{display:flex;justify-content:center;margin:4px 0 -4px}
.bsumm{font-family:"Space Grotesk",sans-serif;font-size:.72rem;background:transparent;border:1px solid var(--natal);color:var(--natal);padding:6px 11px;border-radius:999px;cursor:pointer;white-space:nowrap}
'''
DIALOG_OLD = '<dialog id="sdlg" class="sdlg"><button class="x" aria-label="cerrar">×</button><div id="summ"></div></dialog>\n'

def three_tabs(t, rep):
    t = rep('<button data-v="reloj"></button><button data-v="historia"></button></nav>', '<button data-v="resumen"></button><button data-v="reloj"></button><button data-v="historia"></button></nav>', t)
    t = rep(' <div id="v-reloj">\n', ' <div id="v-resumen" hidden><section class="resumen" id="summ"></section></div>\n <div id="v-reloj">\n', t)
    t = rep("let VIEW=(location.hash=='#historia')?'historia':'reloj';", "const VMAP={'#historia':'historia','#reloj':'reloj','#resumen':'resumen'};let VIEW=VMAP[location.hash]||'resumen';", t)
    t = rep("function showView(){const v=VIEW;", "function showView(){const v=VIEW;document.getElementById('v-resumen').hidden=v!='resumen';", t)
    t = rep("VIEW=b.dataset.v;try{if(VIEW=='historia'){if(location.hash!='#historia')location.hash='historia'}else if(location.hash=='#historia')location.hash='reloj'}catch(e){}", "VIEW=b.dataset.v;try{if(location.hash!='#'+VIEW)location.hash=VIEW}catch(e){}", t)
    t = rep("VIEW=(location.hash=='#historia')?'historia':'reloj';showView()", "VIEW=VMAP[location.hash]||'resumen';showView()", t)
    t = rep("t[0].textContent=H.tab1;t[1].textContent=H.tab2;", "t[0].textContent=L=='es'?'Resumen':'Summary';t[1].textContent=H.tab1;t[2].textContent=H.tab2;", t)
    t = rep('function update(){const i=+slider.value', """function renderSumm(){const ps=window.KSUMM?window.KSUMM(L):D.summary[L];const S=L=='es'?['Tu temporada en resumen','Marte en Virgo en tu carta','Ver mi reloj']:['Your season at a glance','Mars in Virgo in your chart','See my clock'];
  const box=document.getElementById('summ');if(!box||!ps)return;box.innerHTML=`<span class="eye">${S[0]}</span><h2 class="sec">${S[1]}</h2>${ps.map(p=>`<p>${esc(p)}</p>`).join('')}<button type="button" class="sgo">${S[2]}</button>`;
  box.querySelector('.sgo').onclick=()=>document.querySelector('#tabs button[data-v=reloj]').click()}
function update(){const i=+slider.value""", t)
    return t

CSS += """
.resumen{max-width:680px;margin:5svh auto 0;padding:0 4px}
.resumen .eye{display:block;font-family:"Space Grotesk",sans-serif;font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}
.resumen h2{color:var(--natal);margin:.3em 0 .7em}
.resumen p{line-height:1.7;margin:0 0 1.05em;font-size:1.02rem}
.resumen .sgo{display:block;margin:1.6em auto 0;font-family:"Space Grotesk",sans-serif;font-weight:500;background:var(--natal);color:#14110a;border:0;border-radius:999px;padding:13px 28px;min-height:48px;cursor:pointer}
#tabs button{flex:1;max-width:220px}
"""

def today_and_tips(t, rep):
    # botón "Hoy" y marca de hoy sobre la línea de tiempo
    t = rep('<div class="mstat" id="mstat"></div></div>', '<div class="mstat" id="mstat"></div><button type="button" class="btoday" id="bToday" hidden></button></div>', t)
    t = rep('function update(){const i=+slider.value', """const KTODAY=new Date().toLocaleDateString('en-CA',{timeZone:'America/Mexico_City'});
function todayUI(i){const TI=dayIndex(KTODAY);const tr=document.getElementById('track');let m=tr.querySelector('.todaym');
  if(TI>=0&&!m){m=document.createElement('div');m.className='todaym';m.innerHTML='<i></i><span></span>';tr.appendChild(m)}
  if(m){m.style.left=(TI/(days.length-1)*100)+'%';m.querySelector('span').textContent=L=='es'?'hoy':'today'}
  const b=document.getElementById('bToday');b.hidden=!(TI>=0&&i!==TI);b.textContent=L=='es'?'↺ Volver a hoy':'↺ Back to today';b.onclick=()=>go(TI)}
function tipHTML(s){return esc(s).replace(/((?:Por tanto, |So this |So it is )[\\s\\S]*?)(?=( Por su movimiento| Como el planeta| Because of its retrograde| Since the planet|$))/,'<span class="tip">$1</span>')}
function update(){const i=+slider.value""", t)
    t = rep("  document.getElementById('date').textContent=dLong(ds);", "  document.getElementById('date').textContent=dLong(ds);todayUI(i);", t)
    # consejos en dorado
    t = rep('<h3>${esc(t.title)}</h3><p>${esc(t.text)}</p>', '<h3>${esc(t.title)}</h3><p>${tipHTML(t.text)}</p>', t)
    t = rep("document.getElementById('dText').textContent=e[L].text;", "document.getElementById('dText').innerHTML=tipHTML(e[L].text);", t)
    t = rep("document.getElementById('dText').textContent=near?e[L].text:liveText(x);", "document.getElementById('dText').innerHTML=tipHTML(near?e[L].text:liveText(x));", t)
    t = rep("${ps.map(p=>`<p>${esc(p)}</p>`).join('')}", "${ps.map(p=>`<p>${tipHTML(p)}</p>`).join('')}", t)
    return t

CSS += """
.tip{color:var(--gold)}
.track{margin-top:18px!important}
.todaym{position:absolute;top:-13px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;pointer-events:none;z-index:1}
.todaym span{order:-1;font-family:"Space Grotesk",sans-serif;font-size:.58rem;letter-spacing:.12em;text-transform:uppercase;color:var(--natal);line-height:1;margin-bottom:2px}
.todaym i{width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid var(--natal)}
.btoday{display:inline-block;margin-top:5px;font-family:"Space Grotesk",sans-serif;font-size:.7rem;background:transparent;border:1px solid var(--natal);color:var(--natal);padding:4px 11px;border-radius:999px;cursor:pointer}
.barrow .btoday{display:inline-flex;align-items:center;justify-content:center;width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;flex:none;margin:5px auto 0;font-family:"Space Grotesk",sans-serif;font-size:.7rem;line-height:1.2;white-space:nowrap;background:transparent;border:1px solid var(--natal);color:var(--natal);padding:4px 11px;border-radius:999px}
.barrow .btoday[hidden]{display:none}
"""
