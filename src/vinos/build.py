# Arma /vinos/index.html (Taller privado: viñedos y festivales). Uso: python3 src/vinos/festivales.py && python3 src/vinos/build.py
import json,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(os.path.dirname(H))
T=open(H+'/tpl.html').read()
J=lambda p:open(H+'/'+p).read().replace('</','<\\/')
T=T.replace('__VIN__',J('vinedos.json')).replace('__FES__',J('festivales.json')).replace('__PREF__',J('prefill.enc.json'))
open(R+'/vinos/index.html','w').write(T)
print(len(T)//1024,'KB')
