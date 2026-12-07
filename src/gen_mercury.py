import swisseph as swe, json, datetime as dt
swe.set_ephe_path('/home/claude/ephe')
ME=swe.MERCURY
def lon(j,p=ME): r=swe.calc_ut(j,p)[0]; return r[0]%360, r[3]
def ymd0(j): y,m,d,h=swe.revjul(j); return f"{y}-{m:02d}-{d:02d}"
def ymd(j): return ymd0(j-0.25)
def norm(x): return (x+180)%360-180
def ref(f,a,b):
    fa=f(a)
    for _ in range(40):
        m=(a+b)/2; fm=f(m)
        if (fa<=0)==(fm<=0): a,fa=m,fm
        else: b=m
    return (a+b)/2
# windows since 1915
j=swe.julday(1915,1,1); j1=swe.julday(2026,11,1)
ins=[]; inside=False; st=[]
pl,ps=lon(j)
while j<j1:
    j2=j+0.25; l,s=lon(j2)
    a=8<=int(pl//30)%12<=8; b=int(l//30)==8
    if b!=(int(pl//30)==8):
        bd=240 if 7 in (int(pl//30),int(l//30)) else 270
        jx=ref(lambda x: norm(lon(x)[0]-bd),j,j2) if lon(j)[0]<lon(j2)[0] or abs(lon(j)[0]-lon(j2)[0])>300 else ref(lambda x: -norm(lon(x)[0]-bd),j,j2)
        if b: ins.append(('in',jx,int(pl//30)))
        else: ins.append(('out',jx,int(l//30)))
    if (ps>0)!=(s>0):
        jh=ref(lambda x: lon(x)[1],j,j2); st.append((jh,'R' if s<0 else 'D',lon(jh)[0]))
    j,pl,ps=j2,l,s
# merge: group in/out events with gaps < 45 days
segs=[];cur=None
for k,(t,jj,sg) in enumerate(ins):
    if t=='in':
        if cur and jj-cur['last']<45: cur['ev'].append(('in',jj,sg))
        else:
            cur={'ev':[('in',jj,sg)],'last':jj}; segs.append(cur)
    elif cur: cur['ev'].append(('out',jj,sg)); cur['last']=jj
wins=[]
for sgm in segs:
    ev=sgm['ev']
    if ev[-1][0]!='out': continue
    a=ev[0][1]; e=ev[-1][1]
    w={'a':ymd(a),'e':ymd(e),'from':ev[0][2]}
    sts=[x for x in st if a-1<=x[0]<=e+1]
    rr=[x for x in sts if x[1]=='R']; dd=[x for x in sts if x[1]=='D']
    w['r']=1 if rr else 0
    if rr: w['rd']=ymd(rr[0][0]); w['rl']=round(rr[0][2],2)
    if dd: w['dd']=ymd(dd[0][0]); w['dl']=round(dd[0][2],2)
    w['sco']=1 if any(x[0]=='out' and x[2]==7 for x in ev[:-1]) else 0
    if w['sco']:
        bk=[x for x in ev if x[0]=='out' and x[2]==7][0][1]; w['back']=ymd(bk)
        rt=[x for x in ev if x[0]=='in' and x[1]>bk]; 
        if rt: w['ret']=ymd(rt[0][1])
    w['cap']=1 if any(x[0]=='out' and x[2]==9 for x in ev[:-1]) else 0
    w['rx']=1 if sts else 0
    wins.append(w)
print(len(wins)); print(wins[-6:])
# days and gen for current window
T0=dt.datetime(2026,11,26,12); T1=dt.datetime(2027,1,5,12)
P=[swe.SUN,swe.MOON,swe.MERCURY,swe.VENUS,swe.MARS,swe.JUPITER,swe.SATURN,swe.URANUS,swe.NEPTUNE,swe.PLUTO,swe.TRUE_NODE]
def jd(d): return swe.julday(d.year,d.month,d.day,d.hour)
days=[];d=T0
while d<=T1:
    jj=jd(d); row=[d.strftime('%Y-%m-%d')]
    for p in P:
        l,s=lon(jj,p); row.append([round(l,2),1 if s<0 else 0])
    days.append(row); d+=dt.timedelta(days=1)
gen=[]; ja,jb=jd(T0),jd(T1+dt.timedelta(days=1))
j=ja; pl,ps=lon(j)
while j<jb:
    j2=j+0.05; l,s=lon(j2)
    if int(pl//30)!=int(l//30):
        jh=ref(lambda x: norm(lon(x)[0]-int(l//30)*30) if s>0 else -norm(lon(x)[0]-int(pl//30)*30), j,j2)
        gen.append({'date':ymd(jh),'kind':'ingress','lon':round(lon(jh)[0],3),'sign':int(l//30)})
    if (ps>0)!=(s>0):
        jh=ref(lambda x: lon(x)[1],j,j2); gen.append({'date':ymd(jh),'kind':'station','lon':round(lon(jh)[0],3),'dir':'R' if s<0 else 'D'})
    j,pl,ps=j2,l,s
f=lambda x: norm(lon(x,swe.MOON)[0]-lon(x,swe.SUN)[0])
j=ja;pv=f(j)
while j<jb:
    j2=j+0.1;c=f(j2)
    if pv<0<=c: jh=ref(f,j,j2);gen.append({'date':ymd(jh),'kind':'luna','lon':round(lon(jh,swe.MOON)[0],3),'ph':'new','ecl':None})
    g1,g2=norm(pv-180),norm(c-180)
    if g1<0<=g2 and abs(g1)<20: jh=ref(lambda x: norm(f(x)-180),j,j2);gen.append({'date':ymd(jh),'kind':'luna','lon':round(lon(jh,swe.MOON)[0],3),'ph':'full','ecl':None})
    j,pv=j2,c
gen.sort(key=lambda g:g['date'])
print(gen)
json.dump({'days':days,'gen':gen,'wins':wins},open('static_mercury.json','w'),ensure_ascii=False,separators=(',',':'))
