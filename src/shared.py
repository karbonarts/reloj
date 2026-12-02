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
function tipHTML(s){return esc(s).replace(/((?:Por tanto, |So (?=[a-z]))[\\s\\S]*?)(?=( Por su movimiento| Como el planeta| Because of its retrograde| Since the planet|$))/,'<span class="tip">$1</span>')}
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

def fix_to(t, rep):
    return rep("${esc(r.a)} to ${esc(r.e)}", "${esc(r.a)} ${L=='es'?'a':'to'} ${esc(r.e)}", t)

def diary(t, rep):
    # diario personal en cada temporada pasada (se guarda solo en el navegador)
    t = rep("${note?`<em>${esc(note)}</em>`:''}</span></div>`;", "${note?`<em>${esc(note)}</em>`:''}${jrHTML(r.y)}</span></div>`;", t)
    t = fix_to(t, rep)
    t = rep("   <h3 class=\"sub\">${esc(F.long)}</h3>", "   <h3 class=\"sub\">${esc(F.long)}</h3><p class=\"jnote\">${esc(JT[L].note)}</p>", t)
    t = rep("function renderLife(){", """const JT={es:{q:'¿Recuerdas qué pasó en estas fechas?',ph:'Escribe y pulsa Enter para guardar',note:'✎ Tu diario: anota lo que recuerdes de cada temporada. Se guarda solo en este teléfono o computadora, nadie más lo ve y queda aquí cuando vuelvas.',del:'Borrar',saved:'Guardado'},
  en:{q:'Do you remember what happened in these dates?',ph:'Type and press Enter to save',note:'✎ Your journal: note what you remember from each season. It is saved only on this phone or computer, nobody else sees it, and it stays here when you come back.',del:'Delete',saved:'Saved'}};
const JKEY='kb-diario:'+(window.KPERSON||document.title);
function jLoad(){try{return JSON.parse(localStorage.getItem(JKEY)||'{}')}catch(e){return {}}}
function jSave(o){try{localStorage.setItem(JKEY,JSON.stringify(o));return true}catch(e){return false}}
function jEntries(k){const o=jLoad();return (o[k]||[]).map((x,i)=>`<li><span>${esc(x.t)}</span><button type="button" class="jdel" data-k="${esc(k)}" data-i="${i}" aria-label="${JT[L].del}">×</button></li>`).join('')}
function jrHTML(k){return `<div class="jr" data-k="${esc(k)}"><label>${JT[L].q}</label><ul>${jEntries(k)}</ul><textarea rows="1" placeholder="${JT[L].ph}"></textarea></div>`}
function jRefresh(k){document.querySelectorAll('.jr').forEach(b=>{if(b.dataset.k===k)b.querySelector('ul').innerHTML=jEntries(k)})}
document.addEventListener('keydown',ev=>{const ta=ev.target;if(ev.key!=='Enter'||ev.shiftKey||!ta.closest||!ta.closest('.jr'))return;ev.preventDefault();const v=ta.value.trim();if(!v)return;
  const k=ta.closest('.jr').dataset.k;const o=jLoad();(o[k]=o[k]||[]).push({t:v,d:new Date().toISOString().slice(0,10)});jSave(o);ta.value='';jRefresh(k)});
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('.jdel');if(!b)return;const k=b.dataset.k,i=+b.dataset.i;const o=jLoad();if(o[k]){o[k].splice(i,1);if(!o[k].length)delete o[k];jSave(o);jRefresh(k)}});
function renderLife(){""", t)
    return t

CSS += """
.jnote{font-size:.86rem;color:var(--natal);opacity:.85;margin:.2em 0 .8em}
.jr{margin-top:8px}
.jr label{display:block;font-family:"Space Grotesk",sans-serif;font-size:.72rem;color:var(--gold);margin-bottom:4px}
.jr ul{list-style:none;margin:0 0 6px;padding:0}
.jr li{display:flex;gap:8px;align-items:flex-start;justify-content:space-between;font-size:.9rem;line-height:1.45;padding:6px 10px;margin-bottom:4px;border-left:2px solid var(--gold);background:rgba(201,164,92,.07);border-radius:0 8px 8px 0;white-space:pre-wrap}
.jdel{flex:none;background:none;border:0;color:var(--muted);font-size:1rem;cursor:pointer;line-height:1;padding:0 2px}
.jr textarea{width:100%;box-sizing:border-box;resize:vertical;font-family:"Lora",serif;font-size:16px;color:var(--ink);background:rgba(7,16,13,.6);border:1px solid var(--line);border-radius:10px;padding:8px 10px;min-height:40px}
.jr textarea::placeholder{color:rgba(232,226,210,.38);font-size:.85rem}
"""
