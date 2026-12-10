# Cambios compartidos entre el demo y la página de Daniel
def chips_cols(t, rep):
    old_start = "  document.getElementById('live').innerHTML=lv.length?lv.map((x,j)=>{"
    i = t.index(old_start); j = t.index("join(''):`<p class=\"empty\">${UI[L].none}</p>`;", i) + len("join(''):`<p class=\"empty\">${UI[L].none}</p>`;")
    new = """  const chipH=(x,j)=>{const c=COL[x.a];const st=status(x,ds);
    return `<button class="chip${x.o<=1?' ex':''}" style="--c:${c}" data-j="${j}"><span class="g">${GL[x.k]+VS} ${AG[x.a]+VS} ${GL[x.n]+VS}</span><span class="ct">${esc(UI[L].live(PN[L][x.k],UI[L].asp[x.a],PN[L][x.n]))}</span><small>${dm(x.o)} · ${st}</small><span class="batrow">${bat(x)}</span></button>`};
  const GOOD=['conj','tri','sext'];const gi=lv.map((x,j)=>[x,j]).filter(([x])=>GOOD.includes(x.a)),bi=lv.map((x,j)=>[x,j]).filter(([x])=>!GOOD.includes(x.a));
  const CH=L=='es'?['Aspectos favorables','Aspectos retadores','Ninguno hoy']:['Supportive aspects','Challenging aspects','None today'];
  const cell=(a)=>a?chipH(a[0],a[1]):'<div class="lgap"></div>';let rows=`<h4 class="lh">${CH[0]}</h4><h4 class="lh">${CH[1]}</h4>`;
  if(!gi.length)rows+=`<p class="lnone">${CH[2]}</p>`+(bi.length?cell(bi[0]):`<p class="lnone">${CH[2]}</p>`);
  else if(!bi.length)rows+=cell(gi[0])+`<p class="lnone">${CH[2]}</p>`;
  else rows+=cell(gi[0])+cell(bi[0]);
  for(let r=1;r<Math.max(gi.length,bi.length);r++)rows+=cell(gi[r])+cell(bi[r]);
  document.getElementById('live').innerHTML=lv.length?rows:`<p class="empty">${UI[L].none}</p>`;"""
    return t[:i] + new + t[j:]

CSS = '''
.live{display:grid!important;grid-template-columns:1fr 1fr;gap:10px;overflow:visible!important;scroll-snap-type:none;align-items:start}
.live .empty{grid-column:1/-1}
.live{align-items:stretch!important}
.live .lh{font-family:"Roboto Flex","LEM Pro",sans-serif;font-size:.66rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:500;margin:0 0 -2px;text-align:center}
.live>.chip{width:100%;height:100%;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-start;align-items:flex-start;text-align:left}
.live .lnone{align-self:start}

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

DIARIO_JS = '// ===== Diario en el servidor de Karbonarts =====\nconst DAPI=window.KAPI||\'https://karbonarts.com/reloj-api/api.php\',DCLOCK=\'marte-virgo-2026\',AVISO=\'https://karbonarts.com/aviso-de-privacidad/\';\nconst DT={es:{eye:\'Mi diario\',h:\'¿Qué te sucedió este día o cómo te gustaría recordarlo?\',ph:\'Escribe aquí. Se guarda solo.\',saving:\'Guardando…\',saved:\'Guardado ✓\',err:\'No se pudo guardar. Revisa tu conexión; lo intentaré de nuevo.\',see:\'Ver todo mi diario\',\n  intro:\'Guarda lo que vives en cada día del tránsito. Tus notas se guardan cifradas en el servidor de Karbonarts y puedes verlas desde cualquier aparato.\',\n  create:\'Crear mi diario\',have:\'Ya tengo diario\',coupon:\'Tu cupón\',pass:\'Contraseña (mínimo 8 caracteres)\',pass2:\'Repite la contraseña\',\n  c1:\'Confirmo que tengo 18 años o más. He leído el <a href="\'+AVISO+\'" target="_blank" rel="noopener">aviso de privacidad</a> y autorizo que mis notas, que pueden contener datos personales sensibles, se guarden en el servidor de Karbonarts para poder consultarlas desde cualquier dispositivo.\',\n  c2:\'Opcional: autorizo que mis notas y mi carta natal se analicen, con apoyo de herramientas de inteligencia artificial, para elaborar predicciones personales más precisas. Puedo retirar esta autorización cuando quiera.\',\n  goCreate:\'Crear mi diario\',goLogin:\'Entrar a mi diario\',email:\'Tu correo (solo para recuperar tu contraseña)\',forgotQ:\'¿Olvidaste tu contraseña?\',forgotH:\'Te enviaremos un enlace a tu correo para elegir una contraseña nueva.\',forgotGo:\'Enviarme el enlace\',back:\'← Volver\',forgotOk:\'Si ese cupón tiene un diario con correo, te enviamos un enlace. Revisa también tu carpeta de spam. El enlace sirve durante 1 hora.\',emailH:\'Correo para recuperar tu contraseña\',emailNone:\'Todavía no tienes correo de recuperación.\',emailSave:\'Guardar correo\',emailOk:\'Correo guardado.\',emailNew:\'Nuevo correo (solo si quieres cambiarlo)\',sq:\'¿Recuerdas qué pasó en estas fechas?\',sph:\'Escribe aquí. Se guarda solo.\',sopen:\'Abre tu diario para escribir aquí →\',sListH:\'Mis temporadas pasadas\',sOpen:\'Ver en Temporadas →\',\n  e:{coupon:\'Ese cupón no es válido.\',exists:\'Ese cupón ya tiene un diario. Entra con tu contraseña en "Ya tengo diario".\',password:\'La contraseña debe tener al menos 8 caracteres.\',email:\'Escribe un correo válido.\',match:\'Las contraseñas no coinciden.\',consent:\'Para crear tu diario necesitas marcar la casilla de aceptación.\',adult:\'Para crear tu diario necesitas marcar la casilla de aceptación.\',login:\'Cupón o contraseña incorrectos.\',too_many:\'Demasiados intentos. Espera 15 minutos y vuelve a intentar.\',net:\'No hay conexión con el servidor. Intenta de nuevo en un momento.\'},\n  \n  listH:\'Mi diario\',listLead:\'Todas tus notas de esta temporada, con el tránsito principal de cada día. Toca una para verla en el reloj.\',empty:\'Todavía no tienes notas. Ve al Reloj, elige un día y escribe debajo de sus tránsitos.\',\n  noMain:\'Sin tránsito fuerte ese día\',open:\'Abrir en el reloj\',\n  settings:\'Ajustes de mi diario\',dl:\'Descargar mi diario\',ai:\'Autorizo el análisis con inteligencia artificial para predicciones más precisas\',logout:\'Cerrar sesión en este aparato\',del:\'Borrar mi diario y mi cuenta\',\n  delWarn:\'Esto borra todas tus notas para siempre. Escribe tu contraseña para confirmar.\',delGo:\'Sí, borrar todo\',cancel:\'Cancelar\',bye:\'Tu diario y tu cuenta se borraron.\',fileH:\'Mi diario · Marte en Virgo 2026-2027\'},\n en:{eye:\'My journal\',h:\'What happened to you on this day, or how would you like to remember it?\',ph:\'Write here. It saves on its own.\',saving:\'Saving…\',saved:\'Saved ✓\',err:\'Could not save. Check your connection; I will try again.\',see:\'See my whole journal\',\n  intro:\'Keep what you live on each day of the transit. Your notes are stored encrypted on the Karbonarts server and you can see them from any device.\',\n  create:\'Create my journal\',have:\'I already have a journal\',coupon:\'Your coupon\',pass:\'Password (at least 8 characters)\',pass2:\'Repeat the password\',\n  c1:\'I confirm I am 18 or older. I have read the <a href="\'+AVISO+\'" target="_blank" rel="noopener">privacy notice</a> and I authorize my notes, which may contain sensitive personal data, to be stored on the Karbonarts server so I can see them from any device.\',\n  c2:\'Optional: I authorize my notes and my birth chart to be analysed, with the help of artificial intelligence tools, to produce more precise personal predictions. I can withdraw this whenever I want.\',\n  goCreate:\'Create my journal\',goLogin:\'Open my journal\',email:\'Your email (only to recover your password)\',forgotQ:\'Forgot your password?\',forgotH:\'We will send a link to your email so you can choose a new password.\',forgotGo:\'Send me the link\',back:\'← Back\',forgotOk:\'If that coupon has a journal with an email, we sent you a link. Check your spam folder too. The link works for 1 hour.\',emailH:\'Email to recover your password\',emailNone:\'You do not have a recovery email yet.\',emailSave:\'Save email\',emailOk:\'Email saved.\',emailNew:\'New email (only if you want to change it)\',sq:\'Do you remember what happened in these dates?\',sph:\'Write here. It saves on its own.\',sopen:\'Open your journal to write here →\',sListH:\'My past seasons\',sOpen:\'See in Seasons →\',\n  e:{coupon:\'That coupon is not valid.\',exists:\'That coupon already has a journal. Log in with your password under "I already have a journal".\',password:\'The password must have at least 8 characters.\',email:\'Enter a valid email.\',match:\'The passwords do not match.\',consent:\'To create your journal you need to tick the consent box.\',adult:\'To create your journal you need to tick the consent box.\',login:\'Wrong coupon or password.\',too_many:\'Too many attempts. Wait 15 minutes and try again.\',net:\'No connection with the server. Try again in a moment.\'},\n  \n  listH:\'My journal\',listLead:\'All your notes from this season, with the main transit of each day. Tap one to see it on the clock.\',empty:\'You have no notes yet. Go to the Clock, choose a day and write below its transits.\',\n  noMain:\'No strong transit that day\',open:\'Open on the clock\',\n  settings:\'Journal settings\',dl:\'Download my journal\',ai:\'I authorize artificial intelligence analysis for more precise predictions\',logout:\'Log out on this device\',del:\'Delete my journal and my account\',\n  delWarn:\'This deletes all your notes forever. Type your password to confirm.\',delGo:\'Yes, delete everything\',cancel:\'Cancel\',bye:\'Your journal and your account were deleted.\',fileH:\'My journal · Mars in Virgo 2026-2027\'}};\nlet DTOK=null,DAI=false;try{DTOK=localStorage.getItem(\'kb-diario-tok\');DAI=localStorage.getItem(\'kb-diario-ai\')===\'1\'}catch(e){}\nlet DSEAS={},DSTIM={},DNOTES=null,DREF=null,DTIMER=null,DPEND=null,DMODE=\'create\',DMSG=\'\',DMSGOK=false,DEMAIL=null;\nasync function dapi(a,method,body){const h={};if(body)h[\'Content-Type\']=\'application/json\';if(DTOK)h[\'Authorization\']=\'Bearer \'+DTOK;\n  let r;try{r=await fetch(DAPI+\'?a=\'+a+(method===\'GET\'&&body?\'\':\'\'),{method,headers:h,body:body&&method!==\'GET\'?JSON.stringify(body):undefined})}catch(e){return {error:\'net\'}}\n  let j={};try{j=await r.json()}catch(e){j={error:\'net\'}}\n  if(r.status===401&&a!==\'login\'&&a!==\'delete_account\'){dOut()}\n  return j}\nfunction dSetTok(t,ai){DTOK=t;DAI=!!ai;try{localStorage.setItem(\'kb-diario-tok\',t);localStorage.setItem(\'kb-diario-ai\',ai?\'1\':\'0\')}catch(e){}}\nfunction dOut(){DTOK=null;DNOTES=null;DSEAS={};try{localStorage.removeItem(\'kb-diario-tok\')}catch(e){}renderDBox(true);renderDList();if(typeof renderLife===\'function\')renderLife()}\nasync function dLoad(){if(!DTOK)return;const j=await fetch(DAPI+\'?a=notes&clock=\'+DCLOCK,{headers:{\'Authorization\':\'Bearer \'+DTOK}}).then(r=>r.status===401?(dOut(),null):r.json()).catch(()=>null);\n  const me=await dapi(\'me\',\'GET\');if(me&&me.email!==undefined){DEMAIL=me.email;DAI=!!me.consent_ai}\n  if(!j||!j.notes)return;DNOTES={};DSEAS={};j.notes.forEach(n=>{if(n.kind===\'dia\')DNOTES[n.ref]=n.text;else if(n.kind===\'temporada\')DSEAS[n.ref]=n.text});renderDBox(true);renderDList();if(typeof renderLife===\'function\')renderLife()}\nfunction dCoupon(){try{return localStorage.getItem(\'kb-cup-code\')||\'\'}catch(e){return \'\'}}\nfunction authHTML(){const T=DT[L];const c=esc(dCoupon());\n  if(DMODE==\'forgot\')return `<p class="dintro">${T.forgotH}</p><label class="dfld"><span>${T.coupon}</span><input type="text" class="dc" value="${c}" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>\n  <p class="dmsg${DMSGOK?\' ok\':\'\'}">${esc(DMSG)}</p><button type="button" class="dgo">${T.forgotGo}</button><button type="button" class="dlink" data-m="login">${T.back}</button>`;\n  return `<div class="dtabs"><button type="button" data-m="create" class="${DMODE==\'create\'?\'on\':\'\'}">${T.create}</button><button type="button" data-m="login" class="${DMODE==\'login\'?\'on\':\'\'}">${T.have}</button></div>\n  <p class="dintro">${T.intro}</p>\n  <label class="dfld"><span>${T.coupon}</span><input type="text" class="dc" value="${c}" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>\n  ${DMODE==\'create\'?`<label class="dfld"><span>${T.email}</span><input type="email" class="de" autocomplete="email" inputmode="email"></label>`:\'\'}\n  <label class="dfld"><span>${T.pass}</span><input type="password" class="dp" autocomplete="${DMODE==\'create\'?\'new-password\':\'current-password\'}"></label>\n  ${DMODE==\'create\'?`<label class="dfld"><span>${T.pass2}</span><input type="password" class="dp2" autocomplete="new-password"></label>\n  <label class="dchk"><input type="checkbox" class="dk1"><span>${T.c1}</span></label><label class="dchk"><input type="checkbox" class="dk2"><span>${T.c2}</span></label>`:\'\'}\n  <p class="dmsg${DMSGOK?\' ok\':\'\'}">${esc(DMSG)}</p><button type="button" class="dgo">${DMODE==\'create\'?T.goCreate:T.goLogin}</button>${DMODE==\'login\'?`<button type="button" class="dlink" data-m="forgot">${T.forgotQ}</button>`:\'\'}`}\nfunction wireAuth(box){const T=DT[L];\n  box.querySelectorAll(\'.dtabs button,.dlink\').forEach(b=>b.onclick=()=>{DMODE=b.dataset.m;DMSG=\'\';DMSGOK=false;renderDBox(true);renderDList()});\n  box.querySelector(\'.dgo\').onclick=async()=>{const q=s=>box.querySelector(s);const coupon=q(\'.dc\').value;const m=q(\'.dmsg\');m.className=\'dmsg\';\n    if(DMODE==\'forgot\'){q(\'.dgo\').disabled=true;m.textContent=\'…\';const j=await dapi(\'forgot\',\'POST\',{coupon,lang:L});q(\'.dgo\').disabled=false;\n      if(j.ok){m.textContent=T.forgotOk;m.className=\'dmsg ok\'}else m.textContent=T.e[j.error]||T.e.net;return}\n    const pass=q(\'.dp\').value;\n    if(DMODE==\'create\'){const em=q(\'.de\').value.trim();if(!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(em)){m.textContent=T.e.email;return}if(pass.length<8){m.textContent=T.e.password;return}if(pass!==q(\'.dp2\').value){m.textContent=T.e.match;return}if(!q(\'.dk1\').checked){m.textContent=T.e.consent;return}}\n    q(\'.dgo\').disabled=true;m.textContent=\'…\';\n    const j=await dapi(DMODE==\'create\'?\'register\':\'login\',\'POST\',DMODE==\'create\'?{coupon,email:q(\'.de\').value.trim(),password:pass,consent_store:true,adult:true,consent_ai:q(\'.dk2\').checked}:{coupon,password:pass});\n    q(\'.dgo\').disabled=false;\n    if(j.token){try{localStorage.setItem(\'kb-cup-code\',coupon.toUpperCase())}catch(e){}dSetTok(j.token,j.consent_ai);DMSG=\'\';DNOTES={};renderDBox(true);renderDList();dLoad()}\n    else{m.textContent=T.e[j.error]||T.e.net}};\n  box.querySelectorAll(\'input\').forEach(i=>i.addEventListener(\'keydown\',e=>{if(e.key===\'Enter\'){e.preventDefault();box.querySelector(\'.dgo\').click()}}))}\nfunction dFlush(){if(DPEND){clearTimeout(DTIMER);const p=DPEND;DPEND=null;dSave(p.ref,p.text)}}\nasync function dSave(ref,text){const st=document.querySelector(\'#dbox .dst\');if(st)st.textContent=DT[L].saving;\n  const j=await dapi(\'save\',\'POST\',{clock:DCLOCK,kind:\'dia\',ref,text});\n  const st2=document.querySelector(\'#dbox .dst\');\n  if(j.ok){if(DNOTES){if(text.trim())DNOTES[ref]=text.trim();else delete DNOTES[ref]}if(st2&&DREF===ref)st2.textContent=DT[L].saved;renderDList()}\n  else if(DTOK){if(st2)st2.textContent=DT[L].err;DPEND={ref,text};DTIMER=setTimeout(dFlush,8000)}}\nfunction renderDBox(force){const box=document.getElementById(\'dbox\');if(!box)return;const T=DT[L];const ds=days[+slider.value].d;\n  if(!DTOK){if(force||!box.querySelector(\'.dgo\')){box.innerHTML=`<span class="eye">${T.eye}</span><h2 class="sec">${T.h}</h2>`+authHTML();wireAuth(box)}return}\n  if(force||!box.querySelector(\'textarea\')){dFlush();box.innerHTML=`<span class="eye">${T.eye} · <span class="dday"></span></span><h2 class="sec">${T.h}</h2><textarea rows="4" placeholder="${T.ph}"></textarea><div class="drow"><span class="dst"></span><button type="button" class="dsee">${T.see} →</button></div>`;\n    const ta=box.querySelector(\'textarea\');ta.addEventListener(\'input\',()=>{const st=box.querySelector(\'.dst\');st.textContent=\'\';DPEND={ref:DREF,text:ta.value};clearTimeout(DTIMER);DTIMER=setTimeout(dFlush,900)});\n    ta.addEventListener(\'blur\',dFlush);box.querySelector(\'.dsee\').onclick=()=>document.querySelector(\'#tabs button[data-v=diario]\').click();DREF=null}\n  if(DREF!==ds){dFlush();DREF=ds;box.querySelector(\'.dday\').textContent=dLong(ds);const ta=box.querySelector(\'textarea\');ta.value=DNOTES?(DNOTES[ds]||\'\'):\'\';ta.disabled=!DNOTES;box.querySelector(\'.dst\').textContent=\'\'}}\nfunction mainAsp(i){if(i<0)return null;return active(i).filter(x=>x.k==\'Marte\'||x.o<=x.orb*.6)[0]||null}\nfunction renderDList(){const box=document.getElementById(\'dlist\');if(!box)return;const T=DT[L];\n  if(!DTOK){box.innerHTML=`<span class="eye">${T.eye}</span><h2 class="sec">${T.listH}</h2>`+authHTML();wireAuth(box);return}\n  const refs=DNOTES?Object.keys(DNOTES).sort():[];\n  const items=refs.map(r=>{const i=dayIndex(r);const a=mainAsp(i);const c=a?COL[a.a]:\'var(--line)\';\n    return `<article class="dent" style="--c:${c}" data-i="${i}"><div class="dmeta"><b>${esc(dLong(r))}</b>${a?`<span class="dasp"><span class="g">${GL[a.k]+VS}${AG[a.a]+VS}${GL[a.n]+VS}</span> ${esc(UI[L].live(PN[L][a.k],UI[L].asp[a.a],PN[L][a.n]))}</span>`:`<span class="dasp muted">${T.noMain}</span>`}</div><p>${esc(DNOTES[r])}</p><button type="button" class="dopen">${T.open} →</button></article>`}).join(\'\');\n  box.innerHTML=`<span class="eye">${T.eye}</span><h2 class="sec">${T.listH}</h2><p class="lead">${T.listLead}</p>${DNOTES?(items||`<p class="dempty">${T.empty}</p>`):\'<p class="dempty">…</p>\'}\n  ${Object.keys(DSEAS).length?`<h3 class="dsh">${T.sListH}</h3>`+Object.keys(DSEAS).sort().map(r=>`<article class="dent" style="--c:var(--gold)"><div class="dmeta"><b>${esc(r.replace(\'-\',\'–\'))}</b></div><p>${esc(DSEAS[r])}</p><button type="button" class="dsopen">${T.sOpen}</button></article>`).join(\'\'):\'\'}\n  <details class="dset"><summary>${T.settings}</summary>\n   <div class="demail"><span class="dfldh">${T.emailH}</span><p class="dem">${DEMAIL?esc(DEMAIL):T.emailNone}</p><div class="drow2"><input type="email" class="dnewem" inputmode="email" autocomplete="email" placeholder="${T.emailNew}"><button type="button" class="dsetem">${T.emailSave}</button></div><p class="dmsg demmsg"></p></div>\n   <button type="button" class="ddl">${T.dl}</button>\n   <label class="dchk"><input type="checkbox" class="dai" ${DAI?\'checked\':\'\'}><span>${T.ai}</span></label>\n   <button type="button" class="dlo">${T.logout}</button>\n   <button type="button" class="ddel">${T.del}</button>\n   <div class="ddelbox" hidden><p>${T.delWarn}</p><input type="password" class="ddp"><div class="drow"><button type="button" class="ddelgo">${T.delGo}</button><button type="button" class="ddelno">${T.cancel}</button></div><p class="dmsg"></p></div>\n  </details>`;\n  box.querySelectorAll(\'.dopen\').forEach(b=>b.onclick=()=>{const i=+b.closest(\'.dent\').dataset.i;if(i>=0){document.querySelector(\'#tabs button[data-v=reloj]\').click();go(i);setTimeout(()=>document.getElementById(\'dbox\').scrollIntoView({behavior:\'smooth\',block:\'center\'}),150)}});\n  box.querySelectorAll(\'.dsopen\').forEach(b=>b.onclick=()=>document.querySelector(\'#tabs button[data-v=historia]\').click());\n  box.querySelector(\'.ddl\').onclick=()=>{const lines=[T.fileH,\'\'];refs.forEach(r=>{const a=mainAsp(dayIndex(r));lines.push(dLong(r)+(a?\' · \'+UI[L].live(PN[L][a.k],UI[L].asp[a.a],PN[L][a.n]):\'\'));lines.push(DNOTES[r]);lines.push(\'\')});Object.keys(DSEAS).sort().forEach(r=>{lines.push(T.sListH+\' · \'+r.replace(\'-\',\'–\'));lines.push(DSEAS[r]);lines.push(\'\')});\n    const url=URL.createObjectURL(new Blob([lines.join(\'\\n\')],{type:\'text/plain;charset=utf-8\'}));const aEl=document.createElement(\'a\');aEl.href=url;aEl.download=\'mi-diario-marte-en-virgo.txt\';document.body.appendChild(aEl);aEl.click();aEl.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)};\n  box.querySelector(\'.dai\').onchange=async e=>{const v=e.target.checked;const j=await dapi(\'consent\',\'POST\',{consent_ai:v});if(j.ok){DAI=v;try{localStorage.setItem(\'kb-diario-ai\',v?\'1\':\'0\')}catch(_){}}else e.target.checked=!v};\n  box.querySelector(\'.dsetem\').onclick=async()=>{const v=box.querySelector(\'.dnewem\').value.trim();const m=box.querySelector(\'.demmsg\');m.className=\'dmsg demmsg\';\n    const j=await dapi(\'set_email\',\'POST\',{email:v});if(j.ok){DEMAIL=j.email;box.querySelector(\'.dem\').textContent=j.email;box.querySelector(\'.dnewem\').value=\'\';m.textContent=T.emailOk;m.className=\'dmsg demmsg ok\'}else m.textContent=T.e[j.error]||T.e.net};\n  box.querySelector(\'.dlo\').onclick=async()=>{dFlush();await dapi(\'logout\',\'POST\',{});dOut()};\n  box.querySelector(\'.ddel\').onclick=()=>{box.querySelector(\'.ddelbox\').hidden=false};\n  box.querySelector(\'.ddelno\').onclick=()=>{box.querySelector(\'.ddelbox\').hidden=true};\n  box.querySelector(\'.ddelgo\').onclick=async()=>{const j=await dapi(\'delete_account\',\'POST\',{password:box.querySelector(\'.ddp\').value});const m=box.querySelector(\'.ddelbox .dmsg\');\n    if(j.ok){DMSG=T.bye;dOut()}else m.textContent=T.e[j.error]||T.e.net}}\n\nfunction sRef(y){return String(y).replace(/[^0-9A-Za-z]+/g,\'-\').replace(/^-|-$/g,\'\').slice(0,20)}\nfunction seasonBox(y){const T=DT[L];const ref=sRef(y);\n  if(!DTOK)return `<div class="sjx"><label>${T.sq}</label><button type="button" class="sjgo">${T.sopen}</button></div>`;\n  return `<div class="sjx"><label>${T.sq}</label><textarea class="sj" data-ref="${esc(ref)}" rows="2" placeholder="${T.sph}">${esc(DSEAS[ref]||\'\')}</textarea><span class="sjst" data-ref="${esc(ref)}"></span></div>`}\nasync function sSave(ref,text){const sts=document.querySelectorAll(\'.sjst[data-ref="\'+ref+\'"]\');sts.forEach(x=>x.textContent=DT[L].saving);\n  const j=await dapi(\'save\',\'POST\',{clock:DCLOCK,kind:\'temporada\',ref,text});\n  if(j.ok){if(text.trim())DSEAS[ref]=text.trim();else delete DSEAS[ref];sts.forEach(x=>x.textContent=DT[L].saved);\n    document.querySelectorAll(\'.sj[data-ref="\'+ref+\'"]\').forEach(t=>{if(t!==document.activeElement)t.value=text});renderDList()}\n  else sts.forEach(x=>x.textContent=DT[L].err)}\ndocument.addEventListener(\'input\',e=>{const t=e.target;if(!t.classList||!t.classList.contains(\'sj\'))return;const ref=t.dataset.ref;\n  document.querySelectorAll(\'.sjst[data-ref="\'+ref+\'"]\').forEach(x=>x.textContent=\'\');clearTimeout(DSTIM[ref]);DSTIM[ref]=setTimeout(()=>sSave(ref,t.value),900)});\ndocument.addEventListener(\'focusout\',e=>{const t=e.target;if(!t.classList||!t.classList.contains(\'sj\'))return;const ref=t.dataset.ref;if(DSTIM[ref]){clearTimeout(DSTIM[ref]);DSTIM[ref]=null;sSave(ref,t.value)}});\ndocument.addEventListener(\'click\',e=>{if(e.target.closest&&e.target.closest(\'.sjgo\'))document.querySelector(\'#tabs button[data-v=diario]\').click()});\n'

def diario_server(t, rep):
    # Diario guardado en el servidor de Karbonarts: caja por día en el Reloj y pestaña "Mi diario"
    t = rep('<button data-v="historia"></button></nav>', '<button data-v="historia"></button><button data-v="diario"></button></nav>', t)
    t = rep(' <section class="infosec">', ' <section class="dbox" id="dbox"></section>\n <section class="infosec">', t)
    t = rep(' <div id="v-historia" hidden>', ' <div id="v-diario" hidden><section class="dlist" id="dlist"></section></div>\n <div id="v-historia" hidden>', t)
    t = rep("const VMAP={'#historia':'historia','#reloj':'reloj','#resumen':'resumen'};", "const VMAP={'#historia':'historia','#reloj':'reloj','#resumen':'resumen','#diario':'diario'};", t)
    t = rep("function showView(){const v=VIEW;", "function showView(){const v=VIEW;document.getElementById('v-diario').hidden=v!='diario';if(v=='diario')renderDList();", t)
    t = rep("t[2].textContent=H.tab2;", "t[2].textContent=H.tab2;if(t[3])t[3].textContent=L=='es'?'Mi diario':'My journal';", t)
    t = rep('function update(){const i=+slider.value', DIARIO_JS + '\nfunction update(){const i=+slider.value', t)
    t = rep("  document.getElementById('date').textContent=dLong(ds);todayUI(i);", "  document.getElementById('date').textContent=dLong(ds);todayUI(i);renderDBox(false);", t)
    t = rep('drawStatic();drawTrack();update();', 'drawStatic();drawTrack();update();renderDBox(true);renderDList();if(DTOK&&!DNOTES)dLoad();', t)
    t = rep("${note?`<em>${esc(note)}</em>`:''}</span></div>`;", "${note?`<em>${esc(note)}</em>`:''}${seasonBox(r.y)}</span></div>`;", t)
    return t

DIARIO_CSS = '\n#tabs button{padding-left:4px!important;padding-right:4px!important;font-size:.82rem}\n.dbox,.dlist{max-width:680px;margin:28px auto 8px;padding:20px 18px;border:1px solid rgba(245,215,110,.28);border-radius:20px;background:linear-gradient(160deg,rgba(245,215,110,.05),rgba(7,16,13,.4))}\n.dlist{margin-top:5svh;border:0;background:none;padding:0 4px}\n.dbox .eye,.dlist .eye{display:block;font-family:"Space Grotesk",sans-serif;font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}\n.dbox h2{font-size:clamp(1.2rem,4.2vw,1.55rem);color:var(--natal);margin:.3em 0 .6em}\n.dbox textarea{width:100%;box-sizing:border-box;resize:vertical;min-height:110px;font:1rem/1.6 "Lora",serif;color:var(--ink);background:rgba(7,16,13,.65);border:1px solid var(--line);border-radius:14px;padding:12px 14px}\n.dbox textarea:focus{outline:none;border-color:var(--natal)}\n.drow{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px;flex-wrap:wrap}\n.dst{font-family:"Space Grotesk",sans-serif;font-size:.78rem;color:var(--muted)}\n.dsee,.dopen{background:none;border:0;color:var(--natal);font-family:"Space Grotesk",sans-serif;font-size:.82rem;cursor:pointer;padding:6px 0;text-decoration:underline;text-underline-offset:3px}\n.dtabs{display:flex;gap:6px;margin:.2em 0 .9em}\n.dtabs button{flex:1;font-family:"Space Grotesk",sans-serif;font-size:.8rem;background:transparent;border:1px solid var(--line);color:var(--muted);border-radius:999px;padding:9px 8px;cursor:pointer}\n.dtabs button.on{border-color:var(--natal);color:var(--natal)}\n.dintro{font-size:.92rem;color:var(--muted);margin:0 0 .9em}\n.dfld{display:block;margin-bottom:10px}\n.dfld span{display:block;font-family:"Space Grotesk",sans-serif;font-size:.72rem;color:var(--muted);margin-bottom:4px}\n.dfld input{width:100%;box-sizing:border-box;font:16px "Space Grotesk",sans-serif;color:var(--ink);background:rgba(7,16,13,.65);border:1px solid var(--line);border-radius:12px;padding:11px 13px}\n.dc{text-transform:uppercase;letter-spacing:.05em}\n.dchk{display:flex;gap:10px;align-items:flex-start;font-size:.84rem;line-height:1.5;margin:10px 0;cursor:pointer}\n.dchk input{margin-top:4px;flex:none;width:18px;height:18px;accent-color:#c9a45c}\n.dchk a{color:var(--natal)}\n.dmsg{font-family:"Space Grotesk",sans-serif;font-size:.8rem;color:#ff8a7a;min-height:1em;margin:.4em 0}\n.dgo,.ddelgo{display:block;width:100%;font-family:"Space Grotesk",sans-serif;font-weight:500;background:var(--natal);color:#14110a;border:0;border-radius:999px;padding:13px 20px;min-height:48px;cursor:pointer;margin-top:6px}\n.dgo:disabled{opacity:.6}\n.dforgot{font-size:.78rem;color:var(--muted);text-align:center;margin-top:.8em}\n.dent{border-left:3px solid var(--c);padding:10px 0 10px 14px;margin:0 0 18px}\n.dmeta{display:flex;flex-direction:column;gap:2px;margin-bottom:6px}\n.dmeta b{color:var(--gold);font-weight:600}\n.dasp{font-family:"Space Grotesk",sans-serif;font-size:.78rem;color:var(--c)}\n.dasp.muted{color:var(--muted)}\n.dent p{white-space:pre-wrap;margin:0 0 4px;line-height:1.6}\n.dempty{color:var(--muted);font-size:.95rem}\n.dset{margin-top:28px;border-top:1px solid var(--line);padding-top:14px}\n.dset summary{font-family:"Space Grotesk",sans-serif;font-size:.82rem;color:var(--muted);cursor:pointer}\n.dset>button{display:block;margin:12px 0 0;background:none;border:1px solid var(--line);color:var(--ink);font-family:"Space Grotesk",sans-serif;font-size:.82rem;border-radius:999px;padding:9px 16px;cursor:pointer}\n.dset .ddel{color:#ff8a7a;border-color:rgba(255,138,122,.4)}\n.ddelbox{margin-top:12px;padding:12px;border:1px solid rgba(255,138,122,.4);border-radius:12px}\n.ddelbox input{width:100%;box-sizing:border-box;font:16px "Space Grotesk",sans-serif;color:var(--ink);background:rgba(7,16,13,.65);border:1px solid var(--line);border-radius:10px;padding:9px 12px;margin:6px 0}\n.ddelgo{background:#ff8a7a;width:auto;display:inline-block;margin-right:8px}\n.ddelno{background:none;border:0;color:var(--muted);cursor:pointer;font-family:"Space Grotesk",sans-serif}\n\n.dmsg.ok{color:#5fd4a8}\n.dlink{display:block;margin:12px auto 0;background:none;border:0;color:var(--natal);font-family:"Space Grotesk",sans-serif;font-size:.82rem;cursor:pointer;text-decoration:underline;text-underline-offset:3px}\n.demail{margin-top:14px}\n.dfldh{display:block;font-family:"Space Grotesk",sans-serif;font-size:.72rem;color:var(--muted)}\n.dem{margin:.2em 0 .5em;font-size:.95rem}\n.drow2{display:flex;gap:8px}\n.drow2 input{flex:1;min-width:0;font:16px "Space Grotesk",sans-serif;color:var(--ink);background:rgba(7,16,13,.65);border:1px solid var(--line);border-radius:10px;padding:9px 12px}\n.drow2 button{flex:none;background:none;border:1px solid var(--natal);color:var(--natal);font-family:"Space Grotesk",sans-serif;font-size:.8rem;border-radius:999px;padding:8px 14px;cursor:pointer}\n\n.sjx{margin-top:8px}\n.sjx label{display:block;font-family:"Space Grotesk",sans-serif;font-size:.72rem;color:var(--gold);margin-bottom:4px}\n.sj{width:100%;box-sizing:border-box;resize:vertical;font:16px/1.5 "Lora",serif;color:var(--ink);background:rgba(7,16,13,.6);border:1px solid var(--line);border-radius:10px;padding:8px 10px;min-height:44px}\n.sj:focus{outline:none;border-color:var(--natal)}\n.sjst{display:block;font-family:"Space Grotesk",sans-serif;font-size:.72rem;color:var(--muted);min-height:1em;margin-top:2px}\n.sjgo{background:none;border:0;padding:2px 0;color:var(--natal);font-family:"Space Grotesk",sans-serif;font-size:.8rem;cursor:pointer;text-decoration:underline;text-underline-offset:3px}\n.dsh{font-weight:400;color:var(--natal);font-size:1.15rem;margin:1.6em 0 .8em}\n.dsopen{background:none;border:0;color:var(--natal);font-family:"Space Grotesk",sans-serif;font-size:.82rem;cursor:pointer;padding:6px 0;text-decoration:underline;text-underline-offset:3px}\n'


# ---- Tipografía mexicana (Unna / Jicaleta / LEDS Text / LEM Pro / Roboto Flex) ----
FONT_FILES = [('LEDS Text','LEDS-Regular.woff',400,'normal','woff'),('LEDS Text','LEDS-RegularItalic.woff',400,'italic','woff'),
 ('LEDS Text','LEDS-Medium.woff',500,'normal','woff'),('LEDS Text','LEDS-MediumItalic.woff',500,'italic','woff'),
 ('LEM Pro','LEMProRegular.woff',400,'normal','woff'),('LEM Pro','LEMProMedium.woff',500,'normal','woff'),
 ('LEM Pro','LEMProRegularItalic.woff',400,'italic','woff'),('Jicaleta','Jicaleta-Regular.woff2',400,'normal','woff2')]
SUBT = 'h3,.date,details.inf summary,details.hc summary b,.match h3,.life h3.sub,.lrow b,.natalgrid span'
DATA = '.ui,.wheel .num,.when,.eye,.keys,.legend,.pct,.mstat,.help,.natalgrid em,.natalgrid small,.todaym span,.lcol h4,.infbody h4,.hcbody h4,.brand small,footer,.foot,.life ol li::before,.lrow small,details.month summary .n'
def fonts(s, base='fonts/', embed=False):
    import re, base64
    s = re.sub(r'https://fonts\.googleapis\.com/css2\?[^"\']*',
        'https://fonts.googleapis.com/css2?family=Unna:ital,wght@0,400;0,700;1,400&family=Roboto+Flex:opsz,wdth,wght@8..144,75..125,300..600&family=Noto+Sans+Symbols&family=Noto+Sans+Symbols+2&display=swap', s, count=1)
    s = s.replace('"Fraunces"', '"Unna"').replace('"Lora"', '"LEDS Text"').replace('"Space Grotesk"', '"LEM Pro"')
    ff = ''
    for fam, fn, w, st, fmt in FONT_FILES:
        if embed:
            src = 'data:font/%s;base64,%s' % (fmt, base64.b64encode(open('/home/claude/demo/fonts/'+fn,'rb').read()).decode())
        else:
            src = base + fn
        ff += '@font-face{font-family:"%s";src:url(%s) format("%s");font-weight:%d;font-style:%s;font-display:swap}\n' % (fam, src, fmt, w, st)
    css = ff + ('body,textarea,input{font-feature-settings:"onum"}\nh1,h2,.brand{font-family:"Unna",Georgia,serif;font-weight:400}\n'
        + SUBT + '{font-family:"Jicaleta","Unna",serif;font-weight:400;font-style:normal}\n'
        + DATA + '{font-family:"Roboto Flex","LEM Pro",sans-serif;font-variation-settings:"wdth" 88}\n'
        + '.tabs button{letter-spacing:0;padding-left:4px;padding-right:4px;font-size:.76rem}\n')
    return s.replace('</style>', css + '</style>', 1)


# ---- Capas: retorno solar + profección, progresiones, tránsitos ----
LAYERS_CSS = '''
.srhist{margin-top:3em}
.cybat{margin:4px 0 10px}.cyrow{display:flex;align-items:center;gap:8px;font-family:"Roboto Flex",sans-serif}.cyrow b{color:var(--c);font-weight:600}.cyrow small{color:#a9b3a8;font-size:.75rem}
.bat-lg{width:64px!important;height:22px!important}
.pgprev{border-left:2px solid var(--c);padding:2px 0 2px 10px;margin:8px 0}.pgprev p{margin:.3em 0}.pgcmp{color:#a9b3a8;font-size:.9em}
.pgintro{border-bottom:1px solid rgba(232,229,218,.12);padding-bottom:6px;margin-bottom:10px}
.srmore{display:block;margin:14px auto 0;background:none;border:1px solid rgba(217,143,176,.5);border-radius:999px;color:#d98fb0;font-family:"Roboto Flex",sans-serif;font-size:.85rem;padding:8px 18px;cursor:pointer}.tlrcard .srmore{color:#b8e36a;border-color:rgba(184,227,106,.5)}.srmore[hidden],.srh[hidden]{display:none}
.srnote{margin-top:8px}
.srhcity{display:block;font-family:"Roboto Flex",sans-serif;font-size:.74rem;color:#a9b3a8;margin-bottom:2px}.srhcity b{color:#e8e5da;font-weight:500}.srhcity small{display:inline!important;margin:0!important}
.srhc,.srhreset{background:none;border:0;padding:0 2px;color:#d98fb0;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.srhbox{display:flex;flex-direction:column;gap:4px;margin:6px 0}.srhbox[hidden]{display:none}
.srhin{font:16px "Roboto Flex",sans-serif;color:#e8e5da;background:rgba(7,16,13,.65);border:1px solid rgba(232,229,218,.2);border-radius:10px;padding:8px 10px}
.srhsug{display:flex;flex-direction:column}.srhsug button{text-align:left;background:none;border:0;border-bottom:1px solid rgba(232,229,218,.08);color:#e8e5da;font:inherit;padding:6px 2px;cursor:pointer}
.srrank{list-style:none;padding:0;margin:.6em 0 1.2em;display:flex;flex-direction:column;gap:6px}
.srrank li{display:grid;grid-template-columns:1.6em 1.6em 6.6em 2.6em 1fr;align-items:center;gap:6px;font-family:"Roboto Flex",sans-serif;font-size:.95rem}
.srrank li::before{content:none!important;display:none!important}.srrank li{padding-left:0!important}
.srrank li.zero{opacity:.45}.rkn{color:var(--gold);text-align:right}.rkg{color:#f5d76e;font-size:1.1rem}.rkc{color:#a9b3a8}
.rkb{height:6px;border-radius:3px;background:rgba(232,229,218,.08)}.rkb i{display:block;height:100%;border-radius:3px;background:#d98fb0}
.srlist{display:flex;flex-direction:column}
.srh{display:grid;grid-template-columns:3.4em 1fr;gap:10px;padding:10px 0;border-bottom:1px solid rgba(232,229,218,.1)}
.srh b{font-family:"LEDS Text","Roboto Flex",sans-serif;color:var(--gold);font-weight:400}
.srh em{font-style:normal;color:#e8e5da}.srh small{display:block;font-family:"Roboto Flex",sans-serif;font-size:.74rem;color:#a9b3a8;margin-top:2px}
.srh i{font-style:normal;color:#d98fb0}.srh-cur{background:rgba(217,143,176,.07)}.srh-next{opacity:.75}
.lydata{font-family:"Roboto Flex",sans-serif;font-size:.78rem;color:#a9b3a8;border-bottom:1px solid rgba(232,229,218,.12);padding-bottom:8px}
.pglist{display:flex;flex-direction:column;gap:8px;margin-top:10px}.pglist[hidden]{display:none}
.pgtog{display:block;width:100%;margin:12px 0 0;background:none;border:1px solid color-mix(in srgb,var(--c) 50%,transparent);border-radius:999px;color:var(--c);font-family:"Roboto Flex",sans-serif;font-size:.85rem;padding:8px 14px;cursor:pointer}
.pgi{border:1px solid rgba(232,229,218,.14);border-radius:10px;padding:8px 10px;background:rgba(7,16,13,.35)}
.pgi[open]{border-color:color-mix(in srgb,var(--c) 55%,transparent)}
.pgi summary{cursor:pointer;list-style:none;display:grid;grid-template-columns:3.2em 1fr;gap:2px 8px;align-items:baseline}
.pgi summary::-webkit-details-marker{display:none}
.pgy{font-family:"LEDS Text","Roboto Flex",sans-serif;color:var(--c);font-size:1rem;grid-row:span 2}
.pgt{font-size:.95rem;line-height:1.3}.pgt b{color:var(--c);font-weight:400;margin-right:4px}
.pgs{grid-column:2;font-family:"Roboto Flex",sans-serif;font-size:.62rem;letter-spacing:.16em;text-transform:uppercase;color:#a9b3a8}
.pg-now .pgs{color:var(--c)}.pg-past summary{opacity:.8}
.pgnow{grid-column:2;display:flex;align-items:center;gap:6px;font-family:"Roboto Flex",sans-serif;font-size:.72rem;color:#e8e5da}
.pgtl{display:flex;flex-direction:column;gap:5px;margin:10px 0 4px}
.pgr{display:grid;grid-template-columns:40px 1fr;gap:0 8px;align-items:center;font-family:"Roboto Flex",sans-serif;font-size:.74rem;color:#a9b3a8}
.pgr b{grid-column:2;font-weight:500;color:#e8e5da;font-size:.8rem}.pgr .bat{grid-row:span 2}
.pgyr{border-top:1px solid rgba(232,229,218,.1);padding-top:8px}
.pgnote{display:block;margin-top:8px}.pgnote>span:first-child{display:block;font-family:"Roboto Flex",sans-serif;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:var(--c);margin-bottom:4px}
.pgnote textarea{width:100%;box-sizing:border-box;background:rgba(0,0,0,.25);border:1px solid rgba(232,229,218,.2);border-radius:8px;color:#e8e5da;font:inherit;font-size:.92rem;padding:8px;resize:vertical}
.capas{margin:0 auto 8px;max-width:520px;border:1px solid rgba(201,164,92,.35);border-radius:14px;background:rgba(7,16,13,.55)}
.capas summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:11px 16px;font-family:"LEM Pro",sans-serif;font-size:.86rem;color:var(--gold,#c9a45c)}
.capas summary::-webkit-details-marker{display:none}
.capas summary small{font-family:"Roboto Flex",sans-serif;font-size:.66rem;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.capas summary::after{content:"▾";margin-left:10px;color:var(--muted)}
.capas[open] summary::after{content:"▴"}
.capbody{display:flex;flex-direction:column;padding:2px 10px 10px}
.cap{display:flex;align-items:center;gap:10px;padding:9px 6px;font-family:"LEM Pro",sans-serif;font-size:.86rem;color:var(--ink,#e8e5da);border-top:1px solid rgba(232,229,218,.07);min-height:44px;box-sizing:border-box}
.cap input{width:18px;height:18px;accent-color:#c9a45c;margin:0}
.cap i{width:9px;height:9px;border-radius:50%;flex:none}
.cap small{margin-left:auto;font-family:"Roboto Flex",sans-serif;font-size:.62rem;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.lyinfo{display:flex;flex-direction:column;gap:12px;margin:14px 0 4px}
.lycard{border:1px solid color-mix(in srgb,var(--c) 45%,transparent);border-left:3px solid var(--c);border-radius:14px;padding:14px 16px;background:rgba(7,16,13,.5)}
.lycard .eye{display:block;font-family:"Roboto Flex",sans-serif;font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--c)}
.lycard h3{margin:.25em 0 .35em;font-family:"Jicaleta","Unna",serif;font-weight:400;font-size:1.2rem;color:var(--ink,#e8e5da)}
.lycard p{margin:0;font-family:"LEDS Text",serif;font-size:1rem;line-height:1.55;font-feature-settings:"onum"}
.lycard .adv{color:#c9a45c}
.lycard p+p{margin-top:.6em}
.lysub{display:block;font-family:"Jicaleta","Unna",serif;font-size:1.02rem;color:var(--c);margin-bottom:.15em}
.lpath{margin:.2em 0 .6em;padding-left:1.1em;font-family:"LEDS Text",serif;font-size:.95rem;line-height:1.5;font-feature-settings:"onum"}
.lpath li{margin:.15em 0}
.lycard b{font-weight:500;color:var(--ink,#e8e5da)}
.xfade{display:flex;align-items:center;gap:10px;margin:.2em 0 .7em;font-family:"Roboto Flex",sans-serif;font-size:.7rem;letter-spacing:.12em;color:var(--muted)}
.xbar{flex:1;height:6px;border-radius:3px;background:rgba(217,143,176,.25);overflow:hidden}
.xbar i{display:block;height:100%;background:linear-gradient(90deg,#d98fb0,#f0a6c8)}
.caph{font-family:"Roboto Flex",sans-serif;font-size:.62rem;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);padding:12px 6px 2px;border-top:1px solid rgba(232,229,218,.07)}
.cap input[type=radio]{accent-color:#c9a45c}
.srcity{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:.1em 0 .7em;font-family:"LEM Pro",sans-serif;font-size:.82rem;color:var(--muted)}
.srcity b{color:var(--ink,#e8e5da);font-weight:500}
.srchg,.srbirth{font-family:"LEM Pro",sans-serif;font-size:.8rem;background:none;border:1px solid rgba(240,166,200,.5);color:#f0a6c8;border-radius:999px;padding:7px 14px;min-height:36px;cursor:pointer}
.srbox{flex-basis:100%;display:flex;flex-direction:column;gap:6px}
.srin{font:16px "LEM Pro",sans-serif;background:rgba(7,16,13,.7);border:1px solid rgba(201,164,92,.4);border-radius:10px;color:var(--ink,#e8e5da);padding:10px 12px}
.srsug{display:flex;flex-direction:column}
.srsug button{text-align:left;background:none;border:0;border-bottom:1px solid rgba(232,229,218,.08);color:var(--ink,#e8e5da);font:.9rem "LEM Pro",sans-serif;padding:10px 4px;min-height:44px;cursor:pointer}
.srbirth{align-self:flex-start}
.profw{display:block;width:100%;max-width:260px;margin:.4em auto .8em}
'''
def layers(s, rep):
    s = rep('   <div class="wheelwrap">', '   <details class="capas" id="capas"></details>\n   <div class="wheelwrap">', s)
    s = rep('   <div class="legend" id="legend"></div>', '   <div class="legend" id="legend"></div>\n   <div class="lyinfo" id="lyinfo"></div>', s)
    s = rep('[322,258,236,176].forEach', '[322,258,236].forEach', s)
    s = rep('xy(c,176),[x2,y2]=xy(c,ang?354:322)', 'xy(c,236),[x2,y2]=xy(c,ang?354:322)', s)
    a = s.index('function drawDyn(i){'); b = s.index('const dObj=')
    s = s[:a] + open('/home/claude/demo/layers_tpl.js').read() + '\n' + s[b:]
    s = rep(".map(a=>`<span><i style=\"background:${COL[a]}\"></i>${AG[a]+VS} ${UI[L].asp[a]}</span>`).join('')}",
            ".map(a=>`<span><i style=\"background:${COL[a]}\"></i>${AG[a]+VS} ${UI[L].asp[a]}</span>`).join('')+lyLegend()}", s)
    s = rep("window.KsetLang=setLang;setLang(L);showView();", "window.KsetLang=setLang;setLang(L);renderCapas();showView();", s)
    s = rep("function setLang(l){L=l;", "function setLang(l){L=l;setTimeout(renderCapas,0);", s)
    return s.replace('</style>', LAYERS_CSS + '</style>', 1)


# ---- Tránsito elegible: Marte en Virgo o Venus en Escorpio ----
TK_JS = r'''
const TK=window.KTK||'Marte',TCF=window.TCFG&&window.TCFG[TK],TKC=TCF?TCF.col:TK=='Venus'?'#7fd8b4':TK=='Mercurio'?'#8ec5ff':'#ff7a5c',TKR=TCF?'rgba('+TCF.rgba+',.45)':TK=='Venus'?'rgba(127,216,180,.45)':TK=='Mercurio'?'rgba(142,197,255,.45)':'rgba(255,122,92,.45)';
if(TK!='Marte'){document.documentElement.style.setProperty('--mars',TKC);}
if(TCF){const SW=(o,f)=>{for(const k in o){if(typeof o[k]=='string')o[k]=f(o[k]);else if(o[k]&&typeof o[k]=='object'&&!Array.isArray(o[k]))SW(o[k],f)}};
  SW(UI.es,t=>t.replace('Marte en Virgo',TCF.name.es).replace(/Marte retrógrado/g,TK+' retrógrado').replace(/Marte/g,TK));
  SW(UI.en,t=>t.replace('Mars in Virgo',TCF.name.en).replace(/Mars/g,TK=='Júpiter'?'Jupiter':'Saturn'))}
if(TK=='Mercurio'){const SW=(o,f)=>{for(const k in o){if(typeof o[k]=='string')o[k]=f(o[k]);else if(o[k]&&typeof o[k]=='object'&&!Array.isArray(o[k]))SW(o[k],f)}};
  SW(UI.es,t=>t.replace('Marte en Virgo','Mercurio en Sagitario').replace(/Marte/g,'Mercurio'));
  SW(UI.en,t=>t.replace('Mars in Virgo','Mercury in Sagittarius').replace(/Mars/g,'Mercury'))}
if(TK=='Venus'){const SW=(o,f)=>{for(const k in o){if(typeof o[k]=='string')o[k]=f(o[k]);else if(o[k]&&typeof o[k]=='object'&&!Array.isArray(o[k]))SW(o[k],f)}};
  SW(UI.es,t=>t.replace('Marte en Virgo','Venus en Escorpio').replace(/Marte retrógrado/g,'Venus retrógrada').replace(/Marte retro/g,'Venus retro').replace(/Marte/g,'Venus'));
  SW(UI.en,t=>t.replace('Mars in Virgo','Venus in Scorpio').replace(/Mars/g,'Venus'))}
'''
def transit_mode(s, rep):
    s = rep("const SIGNS={es:", TK_JS + "const SIGNS={es:", s)
    s = rep("const ORB=k=>k=='Marte'?10:", "const ORB=k=>k==TK?(TK=='Marte'?10:8):", s)
    s = rep("return out.sort((x,y)=>(y.k=='Marte')-(x.k=='Marte')||", "return out.sort((x,y)=>(y.k==TK)-(x.k==TK)||", s)
    s = rep("e.t=='Marte'?'#ff7a5c':'#c9a45c'}", "e.t==TK?TKC:'#c9a45c'}", s)
    s = rep("  const mh=houseOf(p.Marte[0]);\n  document.getElementById('mstat').innerHTML=`<b>♂${VS} ${fmt(p.Marte[0])}${p.Marte[1]?' ℞':''}</b> · ${UI[L].house} ${ROM[mh]}`;",
            "  const mh=houseOf(p[TK][0]);\n  document.getElementById('mstat').innerHTML=`<b>${GL[TK]}${VS} ${fmt(p[TK][0])}${p[TK][1]?' ℞':''}</b> · ${UI[L].house} ${ROM[mh]}`;", s)
    s = rep("const lv=act.filter(x=>x.k=='Marte'||", "const lv=act.filter(x=>x.k==TK||", s)
    s = rep("const tm=act.find(x=>(x.k=='Marte'&&x.o<=1.5)", "const tm=act.find(x=>(x.k==TK&&x.o<=1.5)", s)
    s = rep("const st=D.events.filter(e=>e.kind=='station'&&e.t=='Marte').map(e=>e.date);", "const st=D.events.filter(e=>e.kind=='station'&&e.t==TK).map(e=>e.date);", s)
    s = rep("b.style.background='rgba(255,122,92,.45)';tr.insertBefore(b,slider)}", "b.style.background=TKR;tr.insertBefore(b,slider)}", s)
    s = rep("D.events.filter(e=>(e.t=='Marte'&&e.kind=='asp'&&e.a!='sext')", "D.events.filter(e=>(e.t==TK&&e.kind=='asp'&&e.a!='sext')", s)
    s = rep('<span><i style="background:rgba(255,122,92,.6)"></i>${UI[L].retro}</span>', '<span><i style="background:${TKR}"></i>${UI[L].retro}</span>', s)
    s = rep("const wt=SLOW.includes(x.k)||x.k=='Marte'?1:.65;", "const wt=SLOW.includes(x.k)||x.k==TK?1:.65;", s)
    s = rep("const lv=act.filter(x=>x.k==TK||x.o<=x.orb*.6).slice(0,5);", "const RK=x=>(x.k==TK?1000:0)+pila(x)*(x.app||x.o<=1?1:.5);const lvA=act.filter(x=>x.k==TK||x.o<=x.orb*.6).sort((a,b)=>RK(b)-RK(a));const lv=lvA.filter(x=>x.k==TK).slice(0,5).concat(lvA.filter(x=>x.k!=TK).slice(0,3));", s)
    s = rep("const tm=act.find(x=>(x.k==TK&&x.o<=1.5)||(SLOW.includes(x.k)&&x.o<=.5));", "const GR=x=>pila(x)*(x.app||x.o<=1?1:.5);const tm=act.filter(x=>SLOW.includes(x.k)&&x.k!='Nodo').sort((a,b)=>GR(b)-GR(a))[0];const tlab=document.getElementById('tlab');", s)
    s = rep("toast.classList.add('on');toast.onclick=()=>openLive(tm,findEvent(tm.k,tm.n,tm.a,ds))}", "toast.classList.add('on');toast.onclick=()=>openLive(tm,findEvent(tm.k,tm.n,tm.a,ds));if(tlab){tlab.textContent=L=='es'?'Tránsito general más relevante':'Most relevant general transit';tlab.hidden=false}}", s)
    s = rep("toast.classList.add('on');toast.onclick=()=>openEv(exEv)}", "toast.classList.add('on');toast.onclick=()=>openEv(exEv);if(tlab){tlab.textContent=L=='es'?'Evento del día':'Event of the day';tlab.hidden=false}}", s)
    s = rep("  else toast.classList.remove('on');", "  else{toast.classList.remove('on');if(tlab)tlab.hidden=true}", s)
    s = rep('<div class="toastrow"><button class="toast" id="toast"></button></div>', '<div class="toastrow"><span class="tlab" id="tlab" hidden></span><button class="toast" id="toast"></button></div>', s)
    s = s.replace('</style>', '.toastrow{flex-direction:column;align-items:center;gap:6px}.tlab{font-family:"Roboto Flex",sans-serif;font-size:.64rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold,#c9a45c)}</style>', 1)
    s = rep("'Marte en Virgo en tu carta','Ver mi reloj']:['Your season at a glance','Mars in Virgo in your chart','See my clock']", "TCF?TCF.name.es+' en tu carta':TK=='Venus'?'Venus en Escorpio en tu carta':TK=='Mercurio'?'Mercurio en Sagitario en tu carta':'Marte en Virgo en tu carta','Ver mi reloj']:['Your season at a glance',TK=='Venus'?'Venus in Scorpio in your chart':TCF?TCF.name.en+' in your chart':TK=='Mercurio'?'Mercury in Sagittarius in your chart':'Mars in Virgo in your chart','See my clock']", s)
    s = s.replace('Cada rayita es un día', 'Cada raya es un día')
    s = rep("function sRef(y){return String(y)", "function sRef(y){return (window.KTK=='Venus'?'v-':window.KTK=='Mercurio'?'m-':window.KTK=='Júpiter'?'j-':window.KTK=='Saturno'?'s-':'')+String(y)", s)
    s = rep("fill:s==5?'#ff7a5c':'#c9a45c'", "fill:s==(TCF?TCF.sign:TK=='Venus'?7:TK=='Mercurio'?8:5)?TKC:'#c9a45c'", s)
    s = rep("if(f=='mars')return e.t=='Marte';", "if(f=='mars')return e.t==TK;", s)
    return s


# ---- Vista previa al compartir (Open Graph) ----
OG = '''<meta property="og:type" content="website">
<meta property="og:site_name" content="Karbonarts">
<meta property="og:title" content="Tu reloj de tránsitos | Karbonarts">
<meta property="og:description" content="Mira día por día cómo el cielo cruza tu carta natal: Marte en Virgo, Venus en Escorpio, Mercurio en Sagitario, tu retorno solar y más.">
<meta property="og:url" content="https://reloj.karbonarts.com/">
<meta property="og:image" content="https://reloj.karbonarts.com/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Rueda astral del reloj de tránsitos de Karbonarts">
<meta property="og:locale" content="es_MX">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tu reloj de tránsitos | Karbonarts">
<meta name="twitter:description" content="Mira día por día cómo el cielo cruza tu carta natal.">
<meta name="twitter:image" content="https://reloj.karbonarts.com/og.jpg">
'''
def og_meta(s):
    if 'og:image' in s: return s
    return s.replace('<meta name="theme-color" content="#07100d">', '<meta name="theme-color" content="#07100d">\n' + OG, 1)
