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
DIALOG = '<dialog id="sdlg" class="sdlg"><button class="x" aria-label="cerrar">×</button><div id="summ"></div></dialog>\n'
