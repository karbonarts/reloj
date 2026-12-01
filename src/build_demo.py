# -*- coding: utf-8 -*-
# Construye el demo público a partir del reloj de Daniel
import json, re
src = open('/home/claude/daniel/template.html').read()
def rep(a, b, s, n=1):
    assert s.count(a) >= 1, a[:80]
    return s.replace(a, b) if n == 0 else s.replace(a, b, n)

s = src
s = rep('<html lang="en">', '<html lang="es-MX">', s)
s = rep('<title>Mars in Virgo in the chart of __NAME__</title>', '<title>Tu reloj de Marte en Virgo | Karbonarts</title>\n<meta name="description" content="Pon tus datos de nacimiento y mira cómo Marte en Virgo 2026-2027 cruza tu carta natal, día por día.">', s)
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
# el bloque termina con '}' antes de </script>: lo dejamos como cierre de boot
CSS = open('/home/claude/demo/form.css').read()+"\n#v-historia section.hist:not(.life){display:none}"
s = rep('<p class="second">${esc(F.match.second)}</p>', '${F.match.second?`<p class="second">${esc(F.match.second)}</p>`:\'\'}', s)
s = rep('</style>', CSS + '\n</style>', s)
LIB = open('/home/claude/demo/node_modules/astronomy-engine/astronomy.browser.min.js').read()
ENG = open('/home/claude/demo/engine.js').read()
APP = open('/home/claude/demo/app.js').read()
UIJS = open('/home/claude/demo/ui.js').read()
def J(path):
    return open(path).read().replace('</', '<\\/')
data = '<script>window.KTABS=%s;window.KST=%s;window.KTX=%s;window.KCITIES=%s;</script>' % (
    J('/home/claude/demo/tabs.json'), J('/home/claude/demo/static.json'), J('/home/claude/demo/texts.json'), J('/home/claude/demo/cities.json'))
s = rep('</body>', '<script>%s</script>\n<script>%s</script>\n<script>%s</script>\n%s\n<script>%s</script>\n</body>' % (LIB, ENG, APP, data, UIJS), s)
assert '—' not in s.replace(LIB, '')
open('/home/claude/demo/index.html', 'w').write(s)
print(len(s) // 1024, 'KB')
