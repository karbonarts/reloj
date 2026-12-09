# Separa las notas de progresiones (ref p-...) en "Mi diario"
def prog_diary(t, rep):
    a = "${Object.keys(DSEAS).length?`<h3 class=\"dsh\">${T.sListH}</h3>`+Object.keys(DSEAS).sort().map("
    t = rep(a, "${Object.keys(DSEAS).filter(r=>!/^[pcrtqln]-/.test(r)).length?`<h3 class=\"dsh\">${T.sListH}</h3>`+Object.keys(DSEAS).filter(r=>!/^[pcrtqln]-/.test(r)).sort().map(", t)
    b = "<button type=\"button\" class=\"dsopen\">${T.sOpen}</button></article>`).join(''):''}"
    t = rep(b, b + """
  ${Object.keys(DSEAS).filter(r=>r.startsWith('p-')).length?`<h3 class="dsh">${L=='es'?'Mis progresiones':'My progressions'}</h3>`+Object.keys(DSEAS).filter(r=>r.startsWith('p-')).sort((x,y)=>x.slice(-8)<y.slice(-8)?-1:1).map(r=>{const [,a,b,d]=r.split('-');const PC={So:'Sol',Lu:'Luna',Me:'Mercurio',Ve:'Venus',Ma:'Marte',Ju:'Júpiter',Sa:'Saturno',Ur:'Urano',Ne:'Neptuno',Pl:'Plutón'};return `<article class="dent" style="--c:#b9a7ff"><div class="dmeta"><b>${GL[PC[a]]+VS} ☌ ${GL[PC[b]]+VS} · ${esc(dLong(d.slice(0,4)+'-'+d.slice(4,6)+'-'+d.slice(6)))}</b><span class="dasp">${esc(L=='es'?`${PN.es[PC[a]]} ${['Luna','Venus'].includes(PC[a])?'progresada':'progresado'} en conjunción con tu ${PN.es[PC[b]]} natal`:`Progressed ${PN.en[PC[a]]} conjunct your natal ${PN.en[PC[b]]}`)}</span></div><p>${esc(DSEAS[r])}</p></article>`}).join(''):''}""", t)
    return t

def sr_hist(t, rep):
    t = rep('<p class="lead" style="margin-top:1em">${esc(F.close)}</p>`}', '<p class="lead" style="margin-top:1em">${esc(F.close)}</p>`;if(typeof renderLifeL===\'function\')renderLifeL()}', t)
    return t

def sr_server(t, rep):
    t = rep("else if(n.kind==='temporada')DSEAS[n.ref]=n.text});", "else if(n.kind==='temporada')DSEAS[n.ref]=n.text});if(window.KsrFromServer)window.KsrFromServer();try{update()}catch(e){}", t)
    return t

def diary_layers(t, rep):
    a = "${DNOTES?(items||`<p class=\"dempty\">${T.empty}</p>`):'<p class=\"dempty\">…</p>'}"
    t = rep(a, "${LY.tr!==false?(DNOTES?(items||`<p class=\"dempty\">${T.empty}</p>`):'<p class=\"dempty\">…</p>'):''}${LY.tr===false&&!LY.prog&&!LY.sr?`<p class=\"dempty\">${L=='es'?'Activa los tránsitos, el retorno solar o las progresiones en Capas para ver aquí sus notas.':'Turn on transits, the solar return or progressions in Layers to see their notes here.'}</p>`:''}", t)
    t = rep("${Object.keys(DSEAS).filter(r=>!/^[pcrtqln]-/.test(r)).length?", "${LY.tr!==false&&Object.keys(DSEAS).filter(r=>!/^[pcrtqln]-/.test(r)).length?", t)
    t = rep("${Object.keys(DSEAS).filter(r=>r.startsWith('p-')).length?", "${LY.prog&&Object.keys(DSEAS).filter(r=>r.startsWith('p-')).length?", t)
    return t

def diary_sr(t, rep):
    a = "${LY.prog&&Object.keys(DSEAS).filter(r=>r.startsWith('p-')).length?"
    t = rep(a, """${LY.sr&&Object.keys(DSEAS).filter(r=>r.startsWith('r-')).length?`<h3 class="dsh">${L=='es'?'Mis años de retorno solar':'My solar return years'}</h3>`+Object.keys(DSEAS).filter(r=>r.startsWith('r-')).sort().reverse().map(r=>`<article class="dent" style="--c:#d98fb0"><div class="dmeta"><b>${L=='es'?'Retorno solar':'Solar return'} ${r.slice(2)}${(()=>{try{const Q=window.KLY.srYear(+r.slice(2));return ' · '+(L=='es'?'Ascendente ':'Ascendant ')+SIGNS[L][Q.ascSign]}catch(e){return ''}})()}</b></div><p>${esc(DSEAS[r])}</p></article>`).join(''):''}"""+a, t)
    return t

def diary_export(t, rep):
    a = ".ddl').onclick=()=>{const lines=[T.fileH,''];"
    i = t.find(a); assert i > 0 and t.count(a) == 1
    end_mark = "lines.push(DSEAS[r]);lines.push('')});"
    j = t.find(end_mark, i); assert j > 0
    t = t[:i] + ".ddl').onclick=()=>{const lines=KexpLines(refs);" + t[j+len(end_mark):]
    t = rep("aEl.download='mi-diario-marte-en-virgo.txt';", "aEl.download='mi-diario-karbonarts.txt';", t)
    return t

def diary_tlr(t, rep):
    a = "${LY.prog&&Object.keys(DSEAS).filter(r=>r.startsWith('p-')).length?"
    t = rep(a, """${LY.tlr&&window.KMASTER&&Object.keys(DSEAS).filter(r=>/^t-\\d+$/.test(r)).length?`<h3 class="dsh">${L=='es'?'Mis capítulos terciarios':'My tertiary chapters'}</h3>`+Object.keys(DSEAS).filter(r=>/^t-\\d+$/.test(r)).sort((x,y)=>+y.slice(2)-+x.slice(2)).map(r=>`<article class="dent" style="--c:#b8e36a"><div class="dmeta"><b>TLR ${r.slice(2)}${(()=>{try{return ' · '+(L=='es'?'Ascendente ':'Ascendant ')+SIGNS[L][window.KLY.tlr(+r.slice(2)).ascSign]}catch(e){return ''}})()}</b></div><p>${esc(DSEAS[r])}</p></article>`).join(''):''}"""+a, t)
    return t

def diary_q(t, rep):
    a = "${LY.prog&&Object.keys(DSEAS).filter(r=>r.startsWith('p-')).length?"
    t = rep(a, """${LY.tlr&&window.KMASTER&&Object.keys(DSEAS).filter(r=>r.startsWith('q-')).length?`<h3 class="dsh">${L=='es'?'Mis fechas terciarias':'My tertiary dates'}</h3>`+Object.keys(DSEAS).filter(r=>r.startsWith('q-')).sort((x,y)=>x.slice(-8)<y.slice(-8)?1:-1).map(r=>{const [,a,b,d]=r.split('-');const PC={So:'Sol',Lu:'Luna',Me:'Mercurio',Ve:'Venus',Ma:'Marte',Ju:'Júpiter',Sa:'Saturno',Ur:'Urano',Ne:'Neptuno',Pl:'Plutón'};return `<article class="dent" style="--c:#b8e36a"><div class="dmeta"><b>${GL[PC[a]]+VS} ☌ ${GL[PC[b]]+VS} · ${esc(dLong(d.slice(0,4)+'-'+d.slice(4,6)+'-'+d.slice(6)))}</b><span class="dasp">${esc(L=='es'?`${PN.es[PC[a]]} ${['Luna','Venus'].includes(PC[a])?'terciaria':'terciario'} en conjunción con tu ${PN.es[PC[b]]} natal`:`Tertiary ${PN.en[PC[a]]} conjunct your natal ${PN.en[PC[b]]}`)}</span></div><p>${esc(DSEAS[r])}</p></article>`}).join(''):''}"""+a, t)
    return t

def diary_l(t, rep):
    a = "${LY.prog&&Object.keys(DSEAS).filter(r=>r.startsWith('p-')).length?"
    t = rep(a, """${LY.sr&&Object.keys(DSEAS).filter(r=>r.startsWith('l-')).length?`<h3 class="dsh">${L=='es'?'Regente del año':'Ruler of the year'}</h3>`+Object.keys(DSEAS).filter(r=>r.startsWith('l-')).sort((x,y)=>x.slice(-8)<y.slice(-8)?1:-1).map(r=>{const [,a,d]=r.split('-');const PC={So:'Sol',Lu:'Luna',Me:'Mercurio',Ve:'Venus',Ma:'Marte',Ju:'Júpiter',Sa:'Saturno'};return `<article class="dent" style="--c:#e8b6d0"><div class="dmeta"><b>${GL[PC[a]]+VS} · ${esc(dLong(d.slice(0,4)+'-'+d.slice(4,6)+'-'+d.slice(6)))}</b><span class="dasp">${esc(L=='es'?`Etapa de ${PN.es[PC[a]]}, regente de tu año`:`${PN.en[PC[a]]} stage, ruler of your year`)}</span></div><p>${esc(DSEAS[r])}</p></article>`}).join(''):''}"""+a, t)
    return t

def diary_n(t, rep):
    a = "${LY.prog&&Object.keys(DSEAS).filter(r=>r.startsWith('p-')).length?"
    t = rep(a, """${LY.rl&&Object.keys(DSEAS).filter(r=>r.startsWith('n-')).length?`<h3 class="dsh">${L=='es'?'Retornos lunares':'Lunar returns'}</h3>`+Object.keys(DSEAS).filter(r=>r.startsWith('n-')).sort((x,y)=>x<y?1:-1).map(r=>{const d=r.slice(2);return `<article class="dent" style="--c:#e6c3a0"><div class="dmeta"><b>☽︎ · ${esc(dLong(d.slice(0,4)+'-'+d.slice(4,6)+'-'+d.slice(6)))}</b><span class="dasp">${esc(L=='es'?'Retorno lunar':'Lunar return')}</span></div><p>${esc(DSEAS[r])}</p></article>`}).join(''):''}"""+a, t)
    return t
