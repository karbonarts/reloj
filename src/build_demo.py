# -*- coding: utf-8 -*-
# Construye el demo público a partir del reloj de Daniel
import json, re
src = open('/home/claude/daniel/template.html').read()
def rep(a, b, s, n=1):
    assert s.count(a) >= 1, a[:80]
    return s.replace(a, b) if n == 0 else s.replace(a, b, n)

s = src
s = rep('<html lang="en">', '<html lang="es-MX">', s)
s = rep('<title>Mars in Virgo in the chart of __NAME__</title>', '<title>Reloj de tránsitos | Karbonarts</title>\n<meta name="description" content="Descubre cómo los tránsitos tocan tu carta natal, día por día: Marte en Virgo, Venus en Escorpio, Mercurio en Sagitario, tu retorno solar, profecciones y progresiones.">', s)
s = rep('<meta name="robots" content="noindex">\n', '', s)
# encabezado con nombre y datos dinámicos + idiomas
s = rep('  <div class="brand"><span data-t="h1"></span> · __NAME__<small>__BIRTH__</small></div>',
        '  <div class="brand"><span data-t="h1"></span><span id="whoName"></span><small id="whoData"></small></div>\n  <div class="tb-r"><button class="edit" id="bEdit" hidden></button><div class="langs"><button data-l="es">ES</button><button data-l="en">EN</button></div></div>', s)
# formulario antes de las pestañas
FORM = open('/home/claude/demo/form.html').read()
s = rep('<nav class="tabs" id="tabs">', FORM + '\n<nav class="tabs" id="tabs" hidden>', s)
s = rep('<main>', '<main id="app" hidden>', s)
s = rep('</main>', '''<section class="cta" id="cta"></section>
</main>
<footer class="foot"><span id="footTxt"></span></footer>''', s)
# el script del reloj se vuelve una función boot(D)
s = rep('<script>\n{\nconst D = __DATA__;', '<script>\nfunction boot(D){', s)
s = rep("let L='en';", "let L=window.KL||'es';", s)
s = rep("function setLang(l){L=l;", "function setLang(l){L=l;window.KL=l;document.documentElement.lang=l=='es'?'es-MX':'en';", s)
s = rep("setLang('en');showView();", "window.KsetLang=setLang;setLang(L);showView();", s)

# sección mes por mes bloqueada (de paga): solo nombres de mes + recuadro de pago; los resúmenes no entran al DOM
OLD_M = s[s.index('function renderMonths(){'):s.index("document.getElementById('months').addEventListener")]
NEW_M = OLD_M.replace('function renderMonths(){','function renderMonthsFull(){',1) + """function renderMonths(){if(window.KUnlocked&&window.KUnlocked())return renderMonthsFull();const box=document.getElementById('months');
  box.innerHTML=`<div class="lockedm">${Object.keys(D.months).map(m=>`<div class="lm"><span>${esc(D.months[m][L].title)}</span><i aria-hidden="true">🔒</i></div>`).join('')}</div><div class="paywall" id="paywall"></div>`;if(window.KrenderPay)window.KrenderPay()}
window.KrenderMonths=renderMonths;
"""
s = rep(OLD_M, NEW_M, s)
s = rep("tlP:'Un resumen por mes. Abre cada uno para ver sus 5 tránsitos clave con su significado; toca uno para llevar el reloj a esa fecha.'", "tlP:'En la versión completa, cada mes trae un resumen en lenguaje sencillo y sus 5 tránsitos clave con su\\u00a0significado.'", s)
s = rep("tlP:'A summary for each month. Open one to see its 5 key transits with their meaning; tap one to move the clock to that date.'", "tlP:'In the full version, each month comes with a plain-language summary and its 5 key transits with their\\u00a0meaning.'", s)

import sys;sys.path.insert(0,'/home/claude/demo');import shared
s = shared.three_tabs(s, rep)
s = shared.today_and_tips(s, rep)
s = shared.fix_to(s, rep)  # diario por temporada en pausa
s = shared.diario_server(s, rep)
import prog_diary
s = prog_diary.prog_diary(s, rep)
s = prog_diary.sr_hist(s, rep)
s = prog_diary.sr_server(s, rep)
s = prog_diary.diary_layers(s, rep)
s = prog_diary.diary_sr(s, rep)
s = prog_diary.diary_export(s, rep)
s = prog_diary.diary_n(s, rep)
s = prog_diary.diary_l(s, rep)
s = prog_diary.diary_tlr(s, rep)
s = prog_diary.diary_q(s, rep)
FAV = '<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-192.png" sizes="192x192" type="image/png"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="apple-touch-icon" href="/apple-touch-icon.png">'
assert s.count('</title>') == 1
s = s.replace('</title>', '</title>' + FAV, 1)
s = rep('drawStatic();drawTrack();update();', 'renderSumm();drawStatic();drawTrack();update();', s)
# leyenda de colores justo debajo del mandala
s = rep('   <p class="help" id="chipHelp"></p>\n   <div class="legend" id="legend"></div>\n', '   <p class="help" id="chipHelp"></p>\n', s)
s = rep('   </div>\n   <div class="toastrow">', '   </div>\n   <div class="legend" id="legend"></div>\n   <div class="toastrow">', s)
# pila de intensidad: qué tanto te mueve hoy cada aspecto
s = rep('function update(){const i=+slider.value', """const WN={Sol:1,Luna:1,ASC:1,MC:1,Mercurio:.85,Venus:.85,Marte:.85,'Júpiter':.7,Saturno:.7,Urano:.6,Neptuno:.6,'Plutón':.6,Nodo:.6,'Quirón':.55,Lilith:.55};
const WA_={conj:1,opp:.95,sq:.9,tri:.75,sext:.6};
function pila(x){const c=Math.max(0,1-x.o/x.orb);const wt=SLOW.includes(x.k)||x.k=='Marte'?1:.65;return Math.max(1,Math.min(100,Math.round(100*Math.pow(c,.8)*(WN[x.n]||.6)*wt*WA_[x.a])))}
function bat(x){const v=pila(x);return `<span class="bat" title="${v}%"><i style="width:${v}%"></i></span><b class="pct">${v}%</b>`}
function update(){const i=+slider.value""", s)
s = rep('<small>${dm(x.o)} · ${st}</small><span class="meter" style="width:${Math.round((1-x.o/x.orb)*100)}%"></span>', '<small>${dm(x.o)} · ${st}</small><span class="batrow">${bat(x)}</span>', s)
s = rep('<small style="color:var(--muted)">· ${status(tm,ds)}</small>', '<small style="color:var(--muted)">· ${status(tm,ds)}</small><span class="batrow">${bat(tm)}</span>', s)
s = rep("chipHelp:'Cada ficha es un aspecto activo hoy. La barra de color se llena conforme el aspecto se acerca a su perfeccionamiento. Tócala para leer qué significa.'",
        "chipHelp:'Cada ficha es un aspecto activo hoy. La pila muestra qué tanto te mueve: se llena conforme el aspecto se acerca a su perfeccionamiento y según qué tan importante es el punto de tu carta que toca. Tócala para leer qué significa.'", s)
s = rep("chipHelp:'Each chip is an aspect active today. The colour bar fills as the aspect approaches perfection. Tap it to read what it means.'",
        "chipHelp:'Each chip is an aspect active today. The battery shows how strongly it moves you: it fills as the aspect approaches perfection and according to how important the point it touches in your chart is. Tap it to read what it means.'", s)
s = shared.chips_cols(s, rep)
CSS2 = shared.CSS + shared.DIARIO_CSS
# interpretación también en los aspectos que no llegan a exactos
s = rep("  if(x.r)t+=' '+T.retro[L];\n", "  if(window.KApp&&KApp.interp)t+=' '+KApp.interp(x.k,x.n,x.a,hn,L);\n  if(x.r)t+=' '+T.retro[L];\n", s)
# el bloque termina con '}' antes de </script>: lo dejamos como cierre de boot
CSS = open('/home/claude/demo/form.css').read()+"\n#v-historia section.hist:not(.life){display:none}"
s = rep('<p class="second">${esc(F.match.second)}</p>', '${F.match.second?`<p class="second">${esc(F.match.second)}</p>`:\'\'}', s)
s = rep('</style>', CSS + CSS2 + '\n</style>', s)
s = shared.layers(s, rep)
s = shared.transit_mode(s, rep)
s = shared.fonts(s)
s = shared.og_meta(s)
LIB = open('/home/claude/demo/node_modules/astronomy-engine/astronomy.browser.min.js').read()
ENG = open('/home/claude/demo/engine.js').read() + '\n' + open('/home/claude/demo/layers.js').read()
APP = open('/home/claude/demo/app.js').read()
UIJS = open('/home/claude/demo/venus_texts.js').read() + '\n' + open('/home/claude/demo/mercury_texts.js').read() + '\n' + open('/home/claude/demo/slow_texts.js').read() + '\n' + open('/home/claude/demo/prog_texts.js').read() + '\n' + open('/home/claude/demo/ui.js').read()
def J(path):
    return open(path).read().replace('</', '<\\/')
data = '<script>window.KTABS=%s;window.KST=%s;window.KSTV=%s;window.KSTM=%s;window.KSTJ=%s;window.KSTS=%s;window.KTX=%s;window.KCITIES=%s;</script>' % (
    J('/home/claude/demo/tabs.json'), J('/home/claude/demo/static.json'), J('/home/claude/venus/static_venus.json'), J('/home/claude/mercury/static_mercury.json'), J('/home/claude/slow/static_jupiter.json'), J('/home/claude/slow/static_saturn.json'), J('/home/claude/demo/texts.json'), J('/home/claude/demo/cities.json'))
s = rep('</body>', '<script>%s</script>\n<script>%s</script>\n<script>%s</script>\n%s\n<script>%s</script>\n</body>' % (LIB, ENG, APP, data, UIJS), s)
s = rep('</body>', '<script>%s</script>\n</body>' % open('/home/claude/demo/ux.js').read(), s)
s = rep('</body>', '<script>%s</script>\n</body>' % open('/home/claude/demo/taller.js').read(), s)
s = rep('</style>', open('/home/claude/demo/taller.css').read() + '\n</style>', s)
s = rep('</style>', open('/home/claude/demo/ux.css').read() + '\n</style>', s)
s = s.replace('</title>', '</title><link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#07100d"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Reloj">', 1)
assert '—' not in s.replace(LIB, '')
import re as _re
s = _re.sub(r'<article class="dent" style="--c:(#[0-9a-f]{6}|var\(--gold\))">', lambda m: '<article class="dent" style="--c:%s" data-ref="${r}">' % m.group(1), s)
open('/home/claude/demo/index.html', 'w').write(s)
print(len(s) // 1024, 'KB')
